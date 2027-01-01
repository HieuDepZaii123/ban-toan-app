/**
 * Đo mức sử dụng và nhu cầu trả phí, ẩn danh.
 *
 * Trình duyệt gửi vài loại sự kiện đã định sẵn (vào trang nào, dùng tính năng nào, xem gói nào, bấm mua
 * gói nào, trả lời «sẵn sàng trả bao nhiêu»). Không lưu tên, email, địa chỉ mạng, trình duyệt hay chữ
 * người dùng gõ. `session` là mã ngẫu nhiên của một tab (sessionStorage), mất khi đóng tab, chỉ để đếm
 * số lượt ghé khác nhau. Sự kiện cũ hơn KEEP_DAYS ngày bị xóa.
 *
 * Người dùng tắt được ở trang Chính sách; trình duyệt bật Do Not Track hay Global Privacy Control
 * thì không gửi gì (src/lib/usage.ts). Máy chủ không biết ai đã tắt, nên kiểm tra nằm ở trình duyệt.
 */
import type { SqlClient } from "../db/sql.ts";
import { num } from "../db/sql.ts";
import { ensureSchema } from "../db/schema.ts";
import { TIER_IDS } from "../../src/premium/tiers.ts";

export const USAGE_MAX_BYTES = 8 * 1024;
export const KEEP_DAYS = 365;
const DAY = 86_400_000;

export const USAGE_EVENTS = ["visit", "feature", "plan_view", "plan_pick", "plan_interest", "checkout", "wtp"] as const;
export type UsageEventName = (typeof USAGE_EVENTS)[number];

/** Tính năng được đếm. Thêm tên mới ở đây và ở src/lib/usage.ts. */
export const USAGE_FEATURES = [
  "exam", "exam-print", "review", "study-pack", "tutor", "tutor-full", "photo", "check", "classroom", "assignment", "lesson", "practice", "faded", "mix", "cards", "path",
] as const;

/** Mức trả lời cho câu «bạn sẵn sàng trả tối đa bao nhiêu mỗi tháng» (đồng). 0 là «không trả». */
export const WTP_BUCKETS = [0, 20000, 50000, 80000, 120000, 200000] as const;

const LANGS = ["vi", "en", "fr", "ja"] as const;
const PLANS = ["month", "year"] as const;
const METHODS = ["wallet", "qr", "bank", "crypto"] as const;
const TIERS_OR_FREE = ["free", ...TIER_IDS] as const;

export type UsageRow = {
  event: UsageEventName;
  path: string | null;
  feature: string | null;
  tier: string | null;
  plan: string | null;
  method: string | null;
  amount: number | null;
  session: string | null;
  lang: string | null;
};

function pick<T extends string>(value: unknown, allowed: readonly T[]): T | null {
  return typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : null;
}

/** Chỉ giữ đoạn đầu của đường dẫn (/thi-thu, /t), không giữ mã bài hay tham số. */
function pathOf(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const head = value.split(/[?#]/)[0]!.split("/")[1] ?? "";
  return /^[a-z0-9-]{0,40}$/.test(head) ? `/${head}` : null;
}

/** Một sự kiện từ trình duyệt, đã lọc. Trả null nếu có trường lạ hoặc thiếu trường bắt buộc. */
export function cleanEvent(input: unknown): UsageRow | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const known = new Set(["event", "path", "feature", "tier", "plan", "method", "amount", "session", "lang"]);
  if (Object.keys(raw).some((key) => !known.has(key))) return null;
  const event = pick(raw.event, USAGE_EVENTS);
  if (!event) return null;
  const session = typeof raw.session === "string" && /^[A-Za-z0-9_-]{8,32}$/.test(raw.session) ? raw.session : null;
  const row: UsageRow = {
    event,
    path: event === "visit" ? pathOf(raw.path) : null,
    feature: event === "feature" ? pick(raw.feature, USAGE_FEATURES) : null,
    tier: pick(raw.tier, TIERS_OR_FREE),
    plan: pick(raw.plan, PLANS),
    method: event === "checkout" ? pick(raw.method, METHODS) : null,
    amount: event === "wtp" && typeof raw.amount === "number" && (WTP_BUCKETS as readonly number[]).includes(raw.amount) ? raw.amount : null,
    session,
    lang: pick(raw.lang, LANGS),
  };
  if (event === "visit" && !row.path) return null;
  if (event === "feature" && !row.feature) return null;
  if ((event === "plan_pick" || event === "plan_interest" || event === "checkout") && (!row.tier || row.tier === "free")) return null;
  if (event === "wtp" && row.amount === null) return null;
  return row;
}

type Env = { now: () => number; adminToken: string };

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

function bearerOk(request: Request, expected: string): boolean {
  const got = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? "";
  if (!expected || got.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i += 1) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

/** Giới hạn trong bộ nhớ của tiến trình: đủ chặn một tab gửi dồn, không cần lưu địa chỉ mạng. */
const PER_SESSION_HOUR = 120;
const PER_REQUEST = 20;

export function usageApi(db: SqlClient, env: Env) {
  const counts = new Map<string, { hour: number; n: number }>();
  let lastPrune = 0;

  function allowed(session: string | null, add: number, now: number): boolean {
    const key = session ?? "-";
    const hour = Math.floor(now / 3_600_000);
    const current = counts.get(key);
    const n = current && current.hour === hour ? current.n : 0;
    if (key !== "-" && n + add > PER_SESSION_HOUR) return false;
    if (counts.size > 50_000) counts.clear();
    counts.set(key, { hour, n: n + add });
    return true;
  }

  async function record(request: Request): Promise<Response> {
    const site = request.headers.get("sec-fetch-site");
    if (site && site !== "same-origin" && site !== "none") return json(403, { error: "origin" });
    let body: unknown;
    try {
      body = JSON.parse(await request.text());
    } catch {
      return json(400, { error: "json" });
    }
    const list = Array.isArray((body as { events?: unknown })?.events) ? (body as { events: unknown[] }).events : [body];
    if (list.length === 0 || list.length > PER_REQUEST) return json(400, { error: "events" });
    const rows = list.map(cleanEvent).filter((row): row is UsageRow => row !== null);
    if (rows.length === 0) return json(400, { error: "event" });
    const now = env.now();
    if (!allowed(rows[0]!.session, rows.length, now)) return json(429, { error: "rate" });
    await ensureSchema(db);
    const day = new Date(now).toISOString().slice(0, 10);
    for (const row of rows) {
      await db.query(
        `INSERT INTO usage_events (at, day, event, path, feature, tier, plan, method, amount, session, lang)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [now, day, row.event, row.path, row.feature, row.tier, row.plan, row.method, row.amount, row.session, row.lang],
      );
    }
    if (now - lastPrune > 3_600_000) {
      lastPrune = now;
      await db.query("DELETE FROM usage_events WHERE at < $1", [now - KEEP_DAYS * DAY]);
    }
    return json(200, { ok: true, saved: rows.length });
  }

  /** Bảng tổng hợp cho chủ app, sau ADMIN_TOKEN. Chỉ số đếm, không có dòng sự kiện nào. */
  async function summary(request: Request, url: URL): Promise<Response> {
    if (!bearerOk(request, env.adminToken)) return json(401, { error: "admin" });
    await ensureSchema(db);
    const days = Math.min(Math.max(Number(url.searchParams.get("days")) || 30, 1), KEEP_DAYS);
    const since = env.now() - days * DAY;
    const rows = async (text: string) => (await db.query<Record<string, unknown>>(text, [since])).rows.map((row) => {
      const out: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(row)) out[key] = key === "n" || key === "sessions" || key === "amount" ? num(value) : value;
      return out;
    });
    return json(200, {
      days,
      visitsByDay: await rows("SELECT day, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions FROM usage_events WHERE event = 'visit' AND at >= $1 GROUP BY day ORDER BY day"),
      pages: await rows("SELECT path, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions FROM usage_events WHERE event = 'visit' AND at >= $1 GROUP BY path ORDER BY n DESC LIMIT 40"),
      features: await rows("SELECT feature, tier, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions FROM usage_events WHERE event = 'feature' AND at >= $1 GROUP BY feature, tier ORDER BY n DESC"),
      funnel: await rows("SELECT tier, event, plan, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions FROM usage_events WHERE event IN ('plan_view', 'plan_pick', 'plan_interest', 'checkout') AND at >= $1 GROUP BY tier, event, plan ORDER BY tier, event, plan"),
      checkoutMethods: await rows("SELECT tier, method, COUNT(*) AS n FROM usage_events WHERE event = 'checkout' AND at >= $1 GROUP BY tier, method ORDER BY n DESC"),
      willingToPay: await rows("SELECT amount, COUNT(*) AS n FROM usage_events WHERE event = 'wtp' AND at >= $1 GROUP BY amount ORDER BY amount"),
    });
  }

  return async function handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    const isSummary = path === "/api/usage/summary" || url.searchParams.get("view") === "summary";
    if (isSummary && request.method === "GET") return summary(request, url);
    if (!isSummary && request.method === "POST") return record(request);
    return json(405, { error: "method" });
  };
}
