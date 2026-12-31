/**
 * Dùng thử 7 ngày, không cần thẻ, không cần email, không bao giờ tự trừ tiền.
 *
 * Máy bấm «Dùng thử» nhận một mã `bt_trial_…`. Mã đi qua đúng chỗ mã gói vẫn đi (/api/premium/status,
 * trợ lý, chấm bài), nên mọi tính năng của gói được thử mở ra mà không phải sửa từng chỗ. Hết 7 ngày, mã
 * thôi mở gói; mọi bài đã làm vẫn nằm trên máy.
 *
 * Chặn lạm dụng: mỗi máy (mã ngẫu nhiên của trình duyệt, chỉ giữ bản băm) thử một lần; mỗi mạng tối đa
 * `networkDaily` lần bắt đầu mỗi ngày (đủ rộng cho cả lớp dùng chung Wi-Fi trường); mỗi tài khoản thử
 * một lần khi đã đăng nhập.
 *
 * Đo: bảng trials giữ lúc thử, gói thử và đơn đã mua sau đó; view trial_funnel đếm theo ngày.
 */
import { createHash, randomBytes } from "node:crypto";
import type { SqlClient } from "../db/sql.ts";
import { isUniqueViolation, num, numOrNull, sharedClient } from "../db/sql.ts";
import { ensureSchema } from "../db/schema.ts";
import type { Quota } from "../chat/limit.ts";
import { licenseHash, type PayStore } from "../pay/store.ts";
import type { AuthUser } from "../account/account.ts";
import { isTrialKey, TRIAL_DAYS, TRIAL_PREFIX, trialTierOf } from "../../src/premium/trialKey.ts";
import type { TierId } from "../../src/premium/tiers.ts";

const DAY = 86_400_000;
export const TRIAL_MS = TRIAL_DAYS * DAY;
export const TRIAL_MAX_BYTES = 2 * 1024;
const DEVICE = /^[A-Za-z0-9-]{8,64}$/;

export type Trial = { tier: TierId; startedAt: number; endsAt: number; active: boolean; userId: string | null; converted: boolean };

export function deviceHash(device: string): string {
  return createHash("sha256").update(`bt-trial-device:${device}`).digest("hex");
}

/** Khóa đếm theo mạng: chỉ bản băm, không lưu địa chỉ mạng. */
export function networkKey(ip: string): string {
  return `trial:${createHash("sha256").update(`bt-trial-net:${ip}`).digest("hex").slice(0, 24)}`;
}

type Row = { tier: string; started_at: unknown; ends_at: unknown; user_id: string | null; converted_at: unknown };

function toTrial(row: Row | undefined, now: number): Trial | null {
  const tier = trialTierOf(row?.tier);
  if (!row || !tier) return null;
  const startedAt = num(row.started_at);
  const endsAt = num(row.ends_at);
  return { tier, startedAt, endsAt, active: startedAt <= now && now < endsAt, userId: row.user_id, converted: numOrNull(row.converted_at) !== null };
}

/** Lượt thử đứng sau một mã, còn hạn hay đã hết. Mã lạ là null. */
export async function trialOfKey(db: SqlClient, key: string, now: number): Promise<Trial | null> {
  if (!isTrialKey(key)) return null;
  await ensureSchema(db);
  const row = await db.query<Row>("SELECT tier, started_at, ends_at, user_id, converted_at FROM trials WHERE key_hash = $1", [licenseHash(key)]);
  return toTrial(row.rows[0], now);
}

/** Như trialOfKey nhưng tự mở database; không có Postgres thì không có lượt thử nào. */
export async function sharedTrialOfKey(databaseUrl: string, key: string, now: number): Promise<Trial | null> {
  return databaseUrl && isTrialKey(key) ? trialOfKey(sharedClient(databaseUrl), key, now) : null;
}

/** Lượt thử còn hạn đã gắn vào tài khoản (server/account/passes.ts đọc cùng với các gói đã mua). */
export async function activeTrialOfUser(db: SqlClient, userId: string, now: number): Promise<(Trial & { keyHash: string }) | null> {
  await ensureSchema(db);
  const row = await db.query<Row & { key_hash: string }>(
    "SELECT tier, started_at, ends_at, user_id, converted_at, key_hash FROM trials WHERE user_id = $1 AND started_at <= $2 AND ends_at > $2",
    [userId, now],
  );
  const found = toTrial(row.rows[0], now);
  return found ? { ...found, keyHash: row.rows[0]!.key_hash } : null;
}

export type LinkTrial = { ok: true } | { ok: false; error: "key" | "linked_elsewhere" | "used" };

/** Gắn lượt thử của máy này vào tài khoản. Mỗi tài khoản một lượt thử. */
export async function linkTrial(db: SqlClient, userId: string, key: string): Promise<LinkTrial> {
  if (!isTrialKey(key)) return { ok: false, error: "key" };
  await ensureSchema(db);
  const hash = licenseHash(key);
  const row = await db.query<{ user_id: string | null }>("SELECT user_id FROM trials WHERE key_hash = $1", [hash]);
  if (row.rows.length === 0) return { ok: false, error: "key" };
  const owner = row.rows[0]!.user_id;
  if (owner === userId) return { ok: true };
  if (owner !== null) return { ok: false, error: "linked_elsewhere" };
  try {
    const done = await db.query("UPDATE trials SET user_id = $1 WHERE key_hash = $2 AND user_id IS NULL", [userId, hash]);
    return done.rowCount > 0 ? { ok: true } : { ok: false, error: "linked_elsewhere" };
  } catch (error) {
    if (isUniqueViolation(error)) return { ok: false, error: "used" };
    throw error;
  }
}

export async function trialLinkedTo(db: SqlClient, userId: string, key: string): Promise<{ linked: boolean; tier: TierId | null }> {
  if (!isTrialKey(key)) return { linked: false, tier: null };
  await ensureSchema(db);
  const row = await db.query<{ user_id: string | null; tier: string }>("SELECT user_id, tier FROM trials WHERE key_hash = $1", [licenseHash(key)]);
  const found = row.rows[0];
  return { linked: found?.user_id === userId, tier: trialTierOf(found?.tier) };
}

/** Xóa dữ liệu tài khoản: bỏ liên kết, giữ dòng thử của máy để máy đó không thử lại được. */
export async function forgetTrialUser(db: SqlClient, userId: string): Promise<void> {
  await ensureSchema(db);
  await db.query("UPDATE trials SET user_id = NULL WHERE user_id = $1", [userId]);
}

export type TrialEnv = {
  now: () => number;
  quota: Quota;
  /** Lần bắt đầu thử tối đa mỗi mạng mỗi ngày. */
  networkDaily: number;
  /** Đọc người dùng từ access token Supabase, khi trình duyệt đang đăng nhập. */
  verify: (token: string) => Promise<AuthUser | null>;
  store: () => PayStore;
  clientIp: (request: Request) => string;
};

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export function trialApi(db: SqlClient, env: TrialEnv) {
  function sameSite(request: Request): boolean {
    const site = request.headers.get("sec-fetch-site");
    return !site || site === "same-origin" || site === "none";
  }

  async function user(request: Request): Promise<AuthUser | null | "bad"> {
    const header = request.headers.get("authorization");
    if (!header) return null;
    const token = header.match(/^Bearer\s+([A-Za-z0-9._-]{20,4096})$/)?.[1];
    if (!token) return "bad";
    return (await env.verify(token)) ?? "bad";
  }

  async function start(request: Request, body: Record<string, unknown>): Promise<Response> {
    const tier = trialTierOf(body.tier);
    if (!tier) return json(400, { error: "tier" });
    const device = typeof body.device === "string" ? body.device : "";
    if (!DEVICE.test(device)) return json(400, { error: "device" });
    // Nhãn nguồn do link quảng bá đặt (?nguon=tiktok). Lạ hay trống thì bỏ, không bao giờ chặn việc thử.
    const source = typeof body.source === "string" && /^[a-z0-9-]{1,24}$/.test(body.source) ? body.source : null;
    const who = await user(request);
    if (who === "bad") return json(401, { error: "auth" });
    await ensureSchema(db);
    const now = env.now();
    const used = { error: "used", message: "Máy này hoặc tài khoản này đã dùng thử rồi. / This device or account has already had a trial." };
    const dHash = deviceHash(device);
    if ((await db.query("SELECT 1 FROM trials WHERE device_hash = $1", [dHash])).rows.length > 0) return json(409, used);
    if (who && (await db.query("SELECT 1 FROM trials WHERE user_id = $1", [who.id])).rows.length > 0) return json(409, used);
    const net = networkKey(env.clientIp(request));
    const claim = await env.quota.claim([{ key: net, windowMs: DAY, max: env.networkDaily }], now);
    if (!claim.ok) return json(429, { error: "network", message: "Mạng này đã mở nhiều lượt thử hôm nay. Thử lại ngày mai. / Too many trials from this network today. Try again tomorrow." });
    const key = TRIAL_PREFIX + randomBytes(32).toString("base64url");
    const endsAt = now + TRIAL_MS;
    try {
      await db.query(
        "INSERT INTO trials (key_hash, tier, device_hash, user_id, source, started_at, ends_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        [licenseHash(key), tier, dHash, who ? who.id : null, source, now, endsAt],
      );
    } catch (error) {
      await env.quota.release([net], now);
      if (isUniqueViolation(error)) return json(409, used);
      throw error;
    }
    return json(200, { key, tier, startedAt: now, endsAt, days: TRIAL_DAYS });
  }

  /**
   * Máy đang thử vừa kích hoạt một mã đã trả tiền: ghi lượt thử này là đã mua. Máy chủ tự kiểm tra
   * mã mua là đơn đã trả, nên trình duyệt không khai man được số người mua.
   */
  async function convert(body: Record<string, unknown>): Promise<Response> {
    const trialKey = typeof body.trialKey === "string" ? body.trialKey.trim() : "";
    const paidKey = typeof body.key === "string" ? body.key.trim() : "";
    if (!isTrialKey(trialKey) || !/^bt_[A-Za-z0-9_-]{16,128}$/.test(paidKey) || isTrialKey(paidKey)) return json(400, { error: "key" });
    const order = await env.store().getByLicense(licenseHash(paidKey));
    if (!order || order.status !== "paid" || order.paidAt === null) return json(404, { error: "order" });
    await ensureSchema(db);
    const done = await db.query(
      `UPDATE trials SET converted_order = $1, converted_tier = $2, converted_at = $3
       WHERE key_hash = $4 AND converted_at IS NULL AND started_at <= $5`,
      [order.orderId, order.tier, env.now(), licenseHash(trialKey), order.paidAt],
    );
    return json(200, { ok: true, recorded: done.rowCount > 0 });
  }

  return async function handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const action = url.searchParams.get("action") ?? "";
    if (action === "config" && request.method === "GET") return json(200, { ready: true, days: TRIAL_DAYS, tiers: ["pro", "teacher"] });
    if (!sameSite(request)) return json(403, { error: "origin" });
    if (request.method !== "POST") return json(405, { error: "method" });
    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(await request.text()) as unknown;
      body = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
    } catch {
      return json(400, { error: "json" });
    }
    if (action === "start") return start(request, body);
    if (action === "convert") return convert(body);
    return json(404, { error: "not_found" });
  };
}
