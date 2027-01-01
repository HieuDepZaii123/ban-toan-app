/**
 * Dùng thử 7 ngày ở trình duyệt (server/trial/trial.ts). Không thẻ, không email, không tự trừ tiền.
 *
 * Bấm «Dùng thử» thì máy nhận mã `bt_trial_…`, lưu đúng chỗ mã gói (license.ts), nên mọi chỗ đang kiểm
 * tra gói tự mở. Máy cũng nhớ gói đã thử và lúc hết hạn, để hết 7 ngày trang Nâng cấp nói rõ điều đó.
 */
import { deviceId } from "../lib/device.ts";
import { savedSource } from "../lib/source.ts";
import { activateLicense, savedLicense } from "./license.ts";
import { isTrialKey, trialTierOf } from "./trialKey.ts";
import type { TierId } from "./tiers.ts";

export const TRIAL_RECORD_KEY = "ban-toan-trial";
export type TrialRecord = { key: string; tier: TierId; endsAt: number; ended?: boolean };

export function trialRecord(): TrialRecord | null {
  try {
    const raw = JSON.parse(localStorage.getItem(TRIAL_RECORD_KEY) || "null") as Partial<TrialRecord> | null;
    const tier = trialTierOf(raw?.tier);
    if (!raw || typeof raw.key !== "string" || !isTrialKey(raw.key) || !tier || typeof raw.endsAt !== "number") return null;
    return { key: raw.key, tier, endsAt: raw.endsAt, ended: raw.ended === true };
  } catch {
    return null;
  }
}

function saveRecord(record: TrialRecord): void {
  try {
    localStorage.setItem(TRIAL_RECORD_KEY, JSON.stringify(record));
  } catch {
    /* storage blocked: the trial still works while the key is in memory */
  }
}

/** Đánh dấu đã báo «hết thử» một lần, để không đếm lại mỗi lần mở trang. */
export function markTrialEndSeen(): void {
  const record = trialRecord();
  if (record && !record.ended) saveRecord({ ...record, ended: true });
}

export type TrialAvailability = { ready: boolean; days: number };

/** Máy chủ có giữ được lượt thử không (cần database). Lỗi mạng hay 503 thì ẩn nút. */
export async function trialAvailability(): Promise<TrialAvailability> {
  try {
    const res = await fetch("/api/trial?action=config", { cache: "no-store", credentials: "omit", redirect: "error" });
    if (!res.ok) return { ready: false, days: 7 };
    const body = (await res.json()) as { ready?: unknown; days?: unknown };
    return { ready: body.ready === true, days: typeof body.days === "number" ? body.days : 7 };
  } catch {
    return { ready: false, days: 7 };
  }
}

export type StartResult = { ok: true; tier: TierId; endsAt: number } | { ok: false; error: "used" | "network" | "busy" | "offline" | "failed"; message?: string };

/**
 * Bắt đầu thử. `accessToken` là token Supabase khi đang đăng nhập: lượt thử gắn luôn vào tài khoản
 * (mỗi tài khoản một lần). Máy đang có mã gói còn hạn thì không cho thử, để không ghi đè mã đã mua.
 */
export async function startTrial(tier: TierId, accessToken?: string): Promise<StartResult> {
  const held = savedLicense();
  if (held && !isTrialKey(held) && typeof (await activateLicense(held)) === "number") return { ok: false, error: "busy" };
  if (trialRecord()) return { ok: false, error: "used" };
  const device = deviceId();
  if (!device) return { ok: false, error: "failed" };
  try {
    const res = await fetch("/api/trial?action=start", {
      method: "POST", cache: "no-store", credentials: "same-origin", redirect: "error",
      headers: { "content-type": "application/json", ...(accessToken ? { authorization: `Bearer ${accessToken}` } : {}) },
      body: JSON.stringify({ tier, device, ...(savedSource() ? { source: savedSource() } : {}) }),
    });
    const body = (await res.json().catch(() => ({}))) as { key?: unknown; tier?: unknown; endsAt?: unknown; error?: unknown; message?: unknown };
    const message = typeof body.message === "string" ? body.message : undefined;
    if (res.status === 409) return { ok: false, error: "used", message };
    if (res.status === 429) return { ok: false, error: "network", message };
    const gotTier = trialTierOf(body.tier);
    if (!res.ok || typeof body.key !== "string" || !isTrialKey(body.key) || !gotTier || typeof body.endsAt !== "number") return { ok: false, error: "failed", message };
    saveRecord({ key: body.key, tier: gotTier, endsAt: body.endsAt });
    const until = await activateLicense(body.key);
    if (typeof until !== "number") return { ok: false, error: until === "offline" ? "offline" : "failed" };
    return { ok: true, tier: gotTier, endsAt: body.endsAt };
  } catch {
    return { ok: false, error: "offline" };
  }
}

/** Máy đã thử vừa kích hoạt mã đã trả tiền. Máy chủ tự kiểm tra mã đó là đơn đã trả. */
export function noteConversion(paidKey: string): void {
  const record = trialRecord();
  if (!record) return;
  void fetch("/api/trial?action=convert", {
    method: "POST", cache: "no-store", credentials: "same-origin", redirect: "error",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ trialKey: record.key, key: paidKey }),
  }).catch(() => undefined);
}

/** Số ngày còn lại, làm tròn lên: còn 3 giờ vẫn là «còn 1 ngày». */
export function daysLeft(endsAt: number, now = Date.now()): number {
  return Math.max(0, Math.ceil((endsAt - now) / 86_400_000));
}
