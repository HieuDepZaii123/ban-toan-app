/** Đếm lượt dùng ẩn danh: chỉ nhận trường đã định, không lưu gì khác, bảng tổng hợp sau ADMIN_TOKEN. */
import assert from "node:assert/strict";
import { cleanEvent, usageApi } from "../server/usage/usage.ts";
import { closeTestClients, testClient } from "./testDb.ts";

const db = testClient();
let now = 1_800_000_000_000;
const ADMIN = "token-quan-tri-du-dai-123456";
const api = usageApi(db, { now: () => now, adminToken: ADMIN });
const post = (body: unknown, headers: Record<string, string> = {}) =>
  api(new Request("https://ban-toan.test/api/usage", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }));
const SESSION = "abcdefgh12345678";

// Lọc từng sự kiện.
assert.deepEqual(cleanEvent({ event: "visit", path: "/t/ham-so?x=1", session: SESSION, lang: "vi" })?.path, "/t", "only the first path segment is kept");
assert.equal(cleanEvent({ event: "visit", path: "/thi-thu", email: "a@b.c" }), null, "an unknown field rejects the event");
assert.equal(cleanEvent({ event: "feature", feature: "something-else" }), null, "unknown features are refused");
assert.equal(cleanEvent({ event: "wtp", amount: 12345 }), null, "only the listed price answers are accepted");
assert.equal(cleanEvent({ event: "plan_pick", tier: "free", plan: "month" }), null, "a pick needs a paid tier");
assert.equal(cleanEvent({ event: "checkout", tier: "plus", plan: "year", method: "bank" })?.method, "bank");
assert.equal(cleanEvent({ event: "visit", path: "/x", tier: "gold" })?.tier, null, "an unknown tier is dropped");

// Ghi và đọc tổng hợp.
const saved = await post({ events: [
  { event: "visit", path: "/nang-cap", session: SESSION, lang: "vi" },
  { event: "plan_view", tier: "free", session: SESSION },
  { event: "plan_pick", tier: "plus", plan: "month", session: SESSION },
  { event: "plan_interest", tier: "pro", session: SESSION },
  { event: "checkout", tier: "plus", plan: "month", method: "bank", session: SESSION },
  { event: "wtp", amount: 50000, session: SESSION },
  { event: "feature", feature: "exam", tier: "free", session: SESSION },
  { event: "visit", path: "/thi-thu", password: "x" },
] });
assert.equal(saved.status, 200);
assert.equal(((await saved.json()) as { saved: number }).saved, 7, "the event with an extra field is dropped");
const columns = (await db.query<{ column_name: string }>("SELECT column_name FROM information_schema.columns WHERE table_name = 'usage_events'")).rows.map((row) => row.column_name).sort();
assert.deepEqual(columns, ["amount", "at", "day", "event", "feature", "id", "lang", "method", "path", "plan", "session", "tier"], "no column for names, emails, IP or text");
const rls = await db.query<{ relrowsecurity: boolean }>("SELECT relrowsecurity FROM pg_class WHERE relname = 'usage_events'");
assert.equal(rls.rows[0]?.relrowsecurity, true, "RLS is on");
assert.equal((await post({ event: "visit", path: "/" }, { "sec-fetch-site": "cross-site" })).status, 403, "other sites cannot post");
assert.equal((await post({ events: [] })).status, 400);

const get = (token?: string) => api(new Request("https://ban-toan.test/api/usage/summary?days=7", { headers: token ? { authorization: `Bearer ${token}` } : {} }));
assert.equal((await get()).status, 401, "the summary needs ADMIN_TOKEN");
assert.equal((await get("sai")).status, 401);
const summary = (await (await get(ADMIN)).json()) as Record<string, { n: number; amount?: number; tier?: string; event?: string }[]>;
assert.equal(summary.willingToPay?.[0]?.amount, 50000);
assert.ok(summary.funnel?.some((row) => row.tier === "pro" && row.event === "plan_interest" && row.n === 1), "interest in an unreleased tier is counted");
const view = await db.query<{ n: number }>("SELECT n FROM usage_pay_interest WHERE event = 'wtp'");
assert.equal(Number(view.rows[0]?.n), 1, "the SQL view reads the same counts");

// Giữ tối đa 365 ngày.
now += 366 * 86_400_000;
await post({ event: "visit", path: "/", session: "zzzzzzzz99999999" });
const left = await db.query<{ n: number }>("SELECT COUNT(*) AS n FROM usage_events");
assert.equal(Number(left.rows[0]?.n), 1, "old events are deleted");

await closeTestClients();
console.log("usage ok");
