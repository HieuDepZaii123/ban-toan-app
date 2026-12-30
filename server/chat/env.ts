import { licenseHash, storeFor } from "../pay/store.ts";
import { sharedPlanOfPass } from "../account/passes.ts";
import { isAccountPass } from "../../src/premium/accountPass.ts";
import { isTrialKey } from "../../src/premium/trialKey.ts";
import { sharedTrialOfKey } from "../trial/trial.ts";
import { payEnv } from "../pay/env.ts";
import type { TierId } from "../../src/premium/tiers.ts";
import { demoReply } from "./policy.ts";
import { sharedClient } from "../db/sql.ts";
import { createQuota, pgQuota, type Quota } from "./limit.ts";
import type { ChatEnv, ChatTurn } from "./handlers.ts";
import type { CheckEnv } from "./check.ts";
import { completeLive, hasLiveKey } from "./model.ts";

const DAY = 86_400_000;

function integer(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

/** Gói của một mã còn hạn, hoặc null. */
async function tierNow(license: string, now = Date.now()): Promise<TierId | null> {
  try {
    if (isAccountPass(license)) return (await sharedPlanOfPass(payEnv().databaseUrl, license, now))?.tier ?? null;
    if (isTrialKey(license)) {
      const trial = await sharedTrialOfKey(payEnv().databaseUrl, license, now);
      return trial?.active ? trial.tier : null;
    }
    const order = await storeFor(payEnv()).getByLicense(licenseHash(license));
    if (!order?.paidAt) return null;
    const term = (order.plan === "year" ? 365 : 30) * DAY;
    return now < order.paidAt + term ? order.tier : null;
  } catch {
    return null;
  }
}

/** Mã thiết bị đếm lượt chung với mã gói gốc, nên đăng nhập thêm máy không có thêm lượt. */
async function subjectNow(license: string, now = Date.now()): Promise<string | null> {
  if (!isAccountPass(license)) return null;
  try {
    return (await sharedPlanOfPass(payEnv().databaseUrl, license, now))?.subject ?? null;
  } catch {
    return null;
  }
}

async function premiumNow(license: string, now = Date.now()): Promise<boolean> {
  return (await tierNow(license, now)) !== null;
}

/** Có Postgres thì đếm lượt chung cho mọi instance; không thì đếm trong bộ nhớ của tiến trình. */
function quotaFor(source: NodeJS.ProcessEnv): Quota {
  const url = source.DATABASE_URL?.trim() || source.POSTGRES_URL?.trim() || "";
  return url ? pgQuota(sharedClient(url)) : sharedQuota;
}

export function chatEnv(source: NodeJS.ProcessEnv = process.env, quota: Quota = quotaFor(source)): ChatEnv {
  const live = hasLiveKey(source);
  return {
    now: Date.now,
    mode: live ? "live" : "demo",
    complete: live
      ? (instructions, messages, image) => completeLive(instructions, messages, source, undefined, undefined, image)
      : (_instructions: string, messages: ChatTurn[]) => Promise.resolve(demoReply(messages.at(-1)?.content ?? "")),
    premium: (license) => premiumNow(license),
    tier: (license) => tierNow(license),
    subject: (license) => subjectNow(license),
    // Plus giữ 40 như gói Premium cũ; Pro 60, Premium 100, Teacher như Plus.
    tierDaily: {
      plus: integer(source.CHAT_PREMIUM_DAILY, 40),
      pro: integer(source.CHAT_PRO_DAILY, 60),
      premium: integer(source.CHAT_TOP_DAILY, 100),
      teacher: integer(source.CHAT_PREMIUM_DAILY, 40),
    },
    quota,
    freeDaily: integer(source.CHAT_FREE_DAILY, 8),
    premiumDaily: integer(source.CHAT_PREMIUM_DAILY, 40),
    windowLimit: integer(source.CHAT_WINDOW_LIMIT, 10),
    windowMs: integer(source.CHAT_WINDOW_MS, 10 * 60 * 1000),
    networkDaily: integer(source.CHAT_NETWORK_DAILY, 160),
  };
}

/** Chấm bài dùng chung bộ đếm và mô hình với trợ lý, cộng hạn mức riêng. */
export function checkEnv(source: NodeJS.ProcessEnv = process.env, quota: Quota = quotaFor(source)): CheckEnv {
  return {
    ...chatEnv(source, quota),
    freeChecksWeekly: integer(source.CHECK_FREE_WEEKLY, 3),
    premiumChecksDaily: integer(source.CHECK_PREMIUM_DAILY, 40),
    tierChecksDaily: {
      plus: integer(source.CHECK_PREMIUM_DAILY, 40),
      pro: integer(source.CHECK_PRO_DAILY, 60),
      premium: integer(source.CHECK_TOP_DAILY, 100),
      teacher: integer(source.CHECK_PREMIUM_DAILY, 40),
    },
  };
}

const sharedQuota = createQuota();
