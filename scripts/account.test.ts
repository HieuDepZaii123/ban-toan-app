/** Tài khoản: chỉ người có token hợp lệ đọc được dòng của mình, gắn mã gói một lần, lớp chỉ cho Teacher. */
import assert from "node:assert/strict";
import { accountApi, bestTier } from "../server/account/account.ts";
import { MAX_PASSES, planOfPass } from "../server/account/passes.ts";
import { licenseSubject } from "../server/chat/handlers.ts";
import { payEnv } from "../server/pay/env.ts";
import { handlePremium } from "../server/pay/handlers.ts";
import { licenseHash } from "../server/pay/store.ts";
import { isAccountPass } from "../src/premium/accountPass.ts";
import { pgStore } from "../server/pay/pgStore.ts";
import type { OrderRow } from "../server/pay/store.ts";
import { closeTestClients, testClient } from "./testDb.ts";

const db = testClient();
const store = pgStore(db);
const NOW = 1_800_000_000_000;
const A = { id: "11111111-1111-4111-8111-111111111111", email: "a@example.com" };
const B = { id: "22222222-2222-4222-8222-222222222222", email: "b@example.com" };
const TOKENS: Record<string, typeof A> = { "token-of-user-a-0000000000": A, "token-of-user-b-0000000000": B };
const api = accountApi(db, {
  now: () => NOW,
  supabaseUrl: "https://demo.supabase.co",
  supabaseAnonKey: "anon-public",
  verify: async (token) => TOKENS[token] ?? null,
  store: () => store,
});
const call = (action: string, token: string | null, body?: unknown, headers: Record<string, string> = {}) =>
  api(new Request(`https://ban-toan.test/api/account${action ? `?action=${action}` : ""}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  }));

// Cấu hình công khai cho trình duyệt.
assert.deepEqual(await (await call("config", null)).json(), { ready: true, url: "https://demo.supabase.co", anonKey: "anon-public" });

// Không có token, token lạ, site khác: không vào được.
assert.equal((await call("", null)).status, 401);
assert.equal((await call("", "token-unknown-000000000000")).status, 401);
assert.equal((await call("", "token-of-user-a-0000000000", undefined, { "sec-fetch-site": "cross-site" })).status, 403);

// Tài khoản mới: chưa có hồ sơ, chưa có gói.
const fresh = (await (await call("", "token-of-user-a-0000000000")).json()) as { profile: unknown; tier: unknown };
assert.equal(fresh.profile, null);
assert.equal(fresh.tier, null);
assert.equal((await call("role", "token-of-user-a-0000000000", { role: "admin" })).status, 400, "only the three roles");
const teacher = (await (await call("role", "token-of-user-a-0000000000", { role: "teacher" })).json()) as { profile: { role: string } };
assert.equal(teacher.profile.role, "teacher");

// Gắn mã gói đã trả tiền.
const base: OrderRow = {
  orderId: "ord-1", requestId: "r-1", email: "a@example.com", plan: "month", tier: "plus", method: "bank", amount: 49_000,
  transferCode: "BTAAAA0001", status: "pending", createdAt: NOW - 1000, expiresAt: NOW + 15 * 60_000,
  paidAt: null, momoTransId: null, licenseKey: null, licenseHash: null, payUrl: "", deeplink: "", qrCodeUrl: "",
  cryptoChain: null, cryptoAsset: null, cryptoUnits: null, cryptoRate: null, cryptoSuffix: null, cryptoSource: null, cryptoTx: null,
  refCode: null, refBps: null,
};
await store.insertOrder(base);
const paid = await store.markPaid("ord-1", NOW - 500, 49_000, null, "bank", "tx-1");
assert.ok(paid.ok && paid.licenseKey, "test order is paid");
const key = paid.ok ? paid.licenseKey! : "";
assert.equal((await call("link-key", "token-of-user-a-0000000000", { key: "bt_wrongwrongwrongwrong" })).status, 404);
const linked = (await (await call("link-key", "token-of-user-a-0000000000", { key })).json()) as { tier: string; entitlements: { endsAt: number }[] };
assert.equal(linked.tier, "plus", "the old key becomes a Plus entitlement");
assert.equal(linked.entitlements[0]?.endsAt, NOW - 500 + 30 * 86_400_000, "same term as the order");
assert.equal((await call("link-key", "token-of-user-a-0000000000", { key })).status, 200, "linking twice is fine");
assert.equal((await call("link-key", "token-of-user-b-0000000000", { key })).status, 409, "a key links to one account only");
const other = (await (await call("", "token-of-user-b-0000000000")).json()) as { tier: unknown; entitlements: unknown[] };
assert.equal(other.tier, null, "user B sees none of A's plans");
assert.equal(other.entitlements.length, 0);

// Mã thiết bị: máy đăng nhập dùng được gói mà không cần mã gói.
const TOKEN_A = "token-of-user-a-0000000000";
const TOKEN_B = "token-of-user-b-0000000000";
type Pass = { key: string; tier: string; premiumUntil: number };
const newPass = async () => (await (await call("pass", TOKEN_A, {})).json()) as Pass;
const ends = NOW - 500 + 30 * 86_400_000;
const pass = await newPass();
assert.ok(isAccountPass(pass.key));
assert.equal(pass.premiumUntil, ends, "a pass ends with the plan");
assert.equal((await call("pass", TOKEN_B, {})).status, 404, "no plan, no pass");
assert.equal((await call("pass", null, {})).status, 401);
const plan = await planOfPass(db, pass.key, NOW);
assert.deepEqual(plan, { tier: "plus", until: ends, subject: licenseHash(key).slice(0, 32) }, "all devices share the order key's allowance");
assert.equal(await planOfPass(db, pass.key, ends), null, "the pass stops when the plan ends");
assert.equal(await planOfPass(db, `bt_account_${"x".repeat(43)}`, NOW), null);
const stored = (await db.query<{ pass_hash: string }>("SELECT pass_hash FROM account_passes")).rows;
assert.ok(stored.length === 1 && !stored[0]!.pass_hash.includes(pass.key.slice(11)), "only the hash is stored");
assert.equal((await call("link-key", TOKEN_B, { key: pass.key })).status, 404, "a pass cannot be linked like a bought key");
assert.deepEqual(await (await call("check-key", TOKEN_A, { key })).json(), { linked: true, tier: "plus" });
assert.deepEqual(await (await call("check-key", TOKEN_B, { key })).json(), { linked: false, tier: "plus" });
assert.deepEqual(await (await call("check-key", TOKEN_B, { key: pass.key })).json(), { linked: false, tier: null });

// Trạng thái gói (/api/premium/status) nhận mã thiết bị.
const payTest = { ...payEnv({}), now: () => NOW, store, accountPlan: (code: string, now: number) => planOfPass(db, code, now) };
const status = async (code: string) => (await handlePremium(new Request("https://ban-toan.test/api/premium/status", { headers: { authorization: `Bearer ${code}` } }), payTest)).json();
assert.deepEqual(await status(pass.key), { active: true, premiumUntil: ends, tier: "plus" });

// Trợ lý và chấm bài đếm lượt theo gói, không theo từng máy.
const second = await newPass();
const subjectOf = async (code: string) => (await planOfPass(db, code, NOW))?.subject ?? null;
const counted = await Promise.all([pass.key, second.key].map((code) => licenseSubject({ subject: subjectOf }, code)));
assert.equal(new Set([...counted, await licenseSubject({ subject: async () => null }, key)]).size, 1, "two devices and the key itself count together");

// Người khác không thu hồi được mã; đăng xuất ở máy nào thì chỉ máy đó mất.
await call("drop-pass", TOKEN_B, { key: second.key });
assert.ok(await planOfPass(db, second.key, NOW));
await call("drop-pass", TOKEN_A, { key: second.key });
assert.equal(await planOfPass(db, second.key, NOW), null);
assert.ok(await planOfPass(db, pass.key, NOW));

// Quá số máy tối đa thì mã cũ nhất hết hiệu lực.
let latest = pass;
for (let index = 0; index < MAX_PASSES; index += 1) latest = await newPass();
assert.equal(await planOfPass(db, pass.key, NOW), null, "the oldest device is signed out of the plan");
assert.ok(await planOfPass(db, latest.key, NOW));

// Hoàn tiền: mọi máy mất gói ngay, trang Tài khoản cũng không còn hiện gói.
await store.insertOrder({ ...base, orderId: "ord-2", requestId: "r-2", transferCode: "BTAAAA0002", tier: "pro" });
const pro = await store.markPaid("ord-2", NOW - 400, 49_000, null, "bank", "tx-2");
assert.ok(pro.ok && pro.licenseKey);
await call("link-key", TOKEN_A, { key: pro.ok ? pro.licenseKey! : "" });
assert.equal((await planOfPass(db, latest.key, NOW))?.tier, "pro", "a newly linked plan reaches signed-in devices");
await store.refundOrder("ord-2");
assert.equal((await planOfPass(db, latest.key, NOW))?.tier, "plus", "a refunded plan is gone, the other plan stays");
await db.query("UPDATE orders SET status = 'refunded' WHERE order_id = 'ord-1'");
assert.equal(await planOfPass(db, latest.key, NOW), null);
assert.deepEqual(await status(latest.key), { active: false });
assert.equal(((await (await call("", TOKEN_A)).json()) as { tier: unknown }).tier, null);
await db.query("UPDATE orders SET status = 'paid' WHERE order_id = 'ord-1'");

// Lớp chỉ cho gói Teacher.
assert.equal((await call("class", "token-of-user-a-0000000000", { name: "10A1" })).status, 403, "Plus cannot create classes");
await db.query("INSERT INTO entitlements (user_id, tier, source, starts_at, ends_at, created_at) VALUES ($1, 'teacher', 'admin', $2, $3, $2)", [A.id, NOW - 1, NOW + 86_400_000]);
const made = (await (await call("class", "token-of-user-a-0000000000", { name: "10A1" })).json()) as { id: string };
assert.match(made.id, /^L[0-9a-f]{12}$/);
assert.equal((await call("join", "token-of-user-b-0000000000", { classId: made.id })).status, 200);
const list = (await (await call("classes", "token-of-user-a-0000000000")).json()) as { classes: { members: number }[] };
assert.equal(list.classes[0]?.members, 1);
const memberColumns = (await db.query<{ column_name: string }>("SELECT column_name FROM information_schema.columns WHERE table_name = 'class_members' ORDER BY 1")).rows.map((row) => row.column_name);
assert.deepEqual(memberColumns, ["class_id", "joined_at", "user_id"], "no student names on the server");

// Gói cao nhất.
const at = { source: "order" as const, orderId: null, startsAt: 0, endsAt: 1 };
assert.equal(bestTier([{ ...at, tier: "plus" }, { ...at, tier: "premium" }, { ...at, tier: "pro" }]), "premium");
assert.equal(bestTier([{ ...at, tier: "teacher" }]), "teacher");
assert.equal(bestTier([{ ...at, tier: "teacher" }, { ...at, tier: "pro" }]), "pro");
assert.equal(bestTier([{ ...at, tier: "plus" }, { ...at, tier: "teacher" }]), "teacher", "Teacher includes Plus");

// Xóa dữ liệu tài khoản: mã gói vẫn còn dùng được, mã thiết bị thì không.
assert.equal((await call("forget", "token-of-user-a-0000000000", {})).status, 200);
assert.equal(await planOfPass(db, latest.key, NOW), null);
const gone = (await (await call("", "token-of-user-a-0000000000")).json()) as { profile: unknown; entitlements: { source: string }[] };
assert.equal(gone.profile, null);
assert.ok(gone.entitlements.every((item) => item.source === "admin"), "bought entitlements are detached; admin grants stay");
assert.ok(await store.getByLicense((await import("../server/pay/store.ts")).licenseHash(key)), "the key itself still works");

await closeTestClients();
console.log("account ok");
