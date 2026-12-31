/** Dùng thử 7 ngày: mỗi máy một lần, giới hạn theo mạng, mở đúng gói, tự hết hạn, gắn tài khoản, đếm người mua. */
import assert from "node:assert/strict";
import { accountApi } from "../server/account/account.ts";
import { planOfPass } from "../server/account/passes.ts";
import { createQuota } from "../server/chat/limit.ts";
import { payEnv } from "../server/pay/env.ts";
import { handlePremium } from "../server/pay/handlers.ts";
import { pgStore } from "../server/pay/pgStore.ts";
import type { OrderRow } from "../server/pay/store.ts";
import { networkKey, TRIAL_MS, trialApi, trialOfKey } from "../server/trial/trial.ts";
import { isTrialKey } from "../src/premium/trialKey.ts";
import { closeTestClients, testClient } from "./testDb.ts";

const db = testClient();
const store = pgStore(db);
let NOW = 1_800_000_000_000;
const A = { id: "11111111-1111-4111-8111-111111111111", email: "a@example.com" };
const B = { id: "22222222-2222-4222-8222-222222222222", email: "b@example.com" };
const TOKENS: Record<string, typeof A> = { "token-of-user-a-0000000000": A, "token-of-user-b-0000000000": B };
const verify = async (token: string) => TOKENS[token] ?? null;
let ip = "203.0.113.7";
const api = trialApi(db, { now: () => NOW, quota: createQuota(), networkDaily: 3, verify, store: () => store, clientIp: () => ip });
const account = accountApi(db, { now: () => NOW, supabaseUrl: "https://demo.supabase.co", supabaseAnonKey: "anon", verify, store: () => store });

const post = (action: string, body: unknown, headers: Record<string, string> = {}) =>
  api(new Request(`https://ban-toan.test/api/trial?action=${action}`, {
    method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body),
  }));
const accountCall = (action: string, token: string, body?: unknown) =>
  account(new Request(`https://ban-toan.test/api/account${action ? `?action=${action}` : ""}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: body === undefined ? undefined : JSON.stringify(body),
  }));
const payTest = { ...payEnv({}), now: () => NOW, store, trialPlan: (key: string, now: number) => trialOfKey(db, key, now) };
const status = async (key: string) => (await handlePremium(new Request("https://ban-toan.test/api/premium/status", { headers: { authorization: `Bearer ${key}` } }), payTest)).json();

type Started = { key: string; tier: string; startedAt: number; endsAt: number; days: number };

// Cấu hình công khai.
assert.deepEqual(await (await api(new Request("https://ban-toan.test/api/trial?action=config"))).json(), { ready: true, days: 7, tiers: ["pro", "teacher"] });

// Dữ liệu sai: không bắt đầu.
assert.equal((await post("start", { tier: "premium", device: "device-aaaa-0001" })).status, 400, "only Pro or Teacher can be tried");
assert.equal((await post("start", { tier: "pro", device: "x" })).status, 400, "device id required");
assert.equal((await post("start", { tier: "pro", device: "device-aaaa-0001" }, { "sec-fetch-site": "cross-site" })).status, 403);
assert.equal((await post("start", { tier: "pro", device: "device-aaaa-0001" }, { authorization: "Bearer token-unknown-000000000000" })).status, 401);

// Bắt đầu thử Pro.
const res = await post("start", { tier: "pro", device: "device-aaaa-0001", source: "tiktok" });
assert.equal(res.status, 200);
const first = (await res.json()) as Started;
assert.ok(isTrialKey(first.key));
assert.equal(first.tier, "pro");
assert.equal(first.endsAt - first.startedAt, TRIAL_MS);
assert.equal(TRIAL_MS, 7 * 86_400_000);

// Database chỉ giữ bản băm: không có mã thử, mã máy hay địa chỉ mạng dạng rõ.
const stored = JSON.stringify((await db.query("SELECT * FROM trials")).rows);
assert.ok(!stored.includes(first.key) && !stored.includes("device-aaaa-0001") && !stored.includes(ip), "only hashes are stored");
assert.ok(!networkKey(ip).includes(ip));

// Mã thử mở Pro ở /api/premium/status, như mã đã mua.
assert.deepEqual(await status(first.key), { active: true, premiumUntil: first.endsAt, tier: "pro", trial: true });
assert.deepEqual(await status("bt_trial_" + "x".repeat(43)), { active: false }, "unknown trial key");

// Nguồn chiến dịch được lưu; nhãn lạ bị bỏ, không chặn việc thử.
assert.equal((await db.query<{ source: string | null }>("SELECT source FROM trials")).rows[0]?.source, "tiktok");

// Cùng máy không thử lại được, kể cả đổi gói.
assert.equal((await post("start", { tier: "pro", device: "device-aaaa-0001" })).status, 409);
assert.equal((await post("start", { tier: "teacher", device: "device-aaaa-0001" })).status, 409);

// Giới hạn theo mạng: tối đa 3 lượt bắt đầu mỗi ngày ở test (một lượt bị từ chối vì máy cũ không tính).
assert.equal((await post("start", { tier: "teacher", device: "device-bbbb-0002", source: "Giáo viên!<x>" })).status, 200);
assert.equal((await post("start", { tier: "pro", device: "device-cccc-0003" })).status, 200);
const capped = await post("start", { tier: "pro", device: "device-dddd-0004" });
assert.equal(capped.status, 429, "network cap");
ip = "198.51.100.9";
assert.equal((await post("start", { tier: "pro", device: "device-dddd-0004" })).status, 200, "another network is fine");

// Đang đăng nhập: lượt thử gắn vào tài khoản; tài khoản không thử lần hai từ máy khác.
ip = "192.0.2.1";
const signed = (await (await post("start", { tier: "pro", device: "device-eeee-0005" }, { authorization: "Bearer token-of-user-b-0000000000" })).json()) as Started;
assert.ok(isTrialKey(signed.key));
assert.equal((await post("start", { tier: "pro", device: "device-ffff-0006" }, { authorization: "Bearer token-of-user-b-0000000000" })).status, 409, "one trial per account");
const bView = (await (await accountCall("", "token-of-user-b-0000000000")).json()) as { tier: string; entitlements: { source: string }[] };
assert.equal(bView.tier, "pro");
assert.equal(bView.entitlements[0]?.source, "trial");

// Chưa đăng nhập lúc thử, sau gắn vào tài khoản: máy khác đăng nhập cũng dùng tiếp, chung hạn.
assert.deepEqual(await (await accountCall("check-key", "token-of-user-a-0000000000", { key: first.key })).json(), { linked: false, tier: "pro" });
assert.equal((await accountCall("link-key", "token-of-user-a-0000000000", { key: first.key })).status, 200);
assert.deepEqual(await (await accountCall("check-key", "token-of-user-a-0000000000", { key: first.key })).json(), { linked: true, tier: "pro" });
assert.equal((await accountCall("link-key", "token-of-user-b-0000000000", { key: first.key })).status, 409, "a trial key belongs to one account");
const pass = (await (await accountCall("pass", "token-of-user-a-0000000000", {})).json()) as { key: string; tier: string; premiumUntil: number };
assert.equal(pass.tier, "pro");
assert.equal(pass.premiumUntil, first.endsAt);
assert.equal((await planOfPass(db, pass.key, NOW))?.tier, "pro");
// Tài khoản B đã có lượt thử: không gắn thêm lượt thử thứ hai.
const other = (await (await post("start", { tier: "pro", device: "device-gggg-0007" })).json()) as Started;
const second = await accountCall("link-key", "token-of-user-b-0000000000", { key: other.key });
assert.equal(second.status, 409);
assert.equal(((await second.json()) as { error: string }).error, "trial_used");

// Mua trong lúc thử (ngày thứ 4): máy chủ chỉ ghi khi mã mua là đơn đã trả.
NOW += 3 * 86_400_000;
const base: OrderRow = {
  orderId: "ord-t1", requestId: "r-t1", email: "a@example.com", plan: "month", tier: "pro", method: "bank", amount: 69_000,
  transferCode: "BTTRIA0001", status: "pending", createdAt: NOW, expiresAt: NOW + 15 * 60_000,
  paidAt: null, momoTransId: null, licenseKey: null, licenseHash: null, payUrl: "", deeplink: "", qrCodeUrl: "",
  cryptoChain: null, cryptoAsset: null, cryptoUnits: null, cryptoRate: null, cryptoSuffix: null, cryptoSource: null, cryptoTx: null,
  refCode: null, refBps: null,
};
await store.insertOrder(base);
assert.equal((await post("convert", { trialKey: first.key, key: "bt_" + "n".repeat(40) })).status, 404, "an unpaid or unknown key is not a sale");
const paid = await store.markPaid("ord-t1", NOW, 69_000, null, "bank", "tx-t1");
assert.ok(paid.ok && paid.licenseKey);
const paidKey = paid.ok ? paid.licenseKey! : "";
assert.equal((await post("convert", { trialKey: first.key, key: first.key })).status, 400, "a trial key is not a sale");
assert.deepEqual(await (await post("convert", { trialKey: first.key, key: paidKey })).json(), { ok: true, recorded: true });
assert.deepEqual(await (await post("convert", { trialKey: first.key, key: paidKey })).json(), { ok: true, recorded: false }, "counted once");
const funnel = (await db.query<{ tier: string; started: unknown; converted: unknown; converted_during_trial: unknown }>("SELECT tier, SUM(started) AS started, SUM(converted) AS converted, SUM(converted_during_trial) AS converted_during_trial FROM trial_funnel GROUP BY tier ORDER BY tier")).rows;
assert.deepEqual(funnel.map((row) => [row.tier, Number(row.started), Number(row.converted), Number(row.converted_during_trial)]), [["pro", 5, 1, 1], ["teacher", 1, 0, 0]]);

const bySource = (await db.query<{ source: string; tier: string; started: unknown; converted: unknown; conversion_pct: unknown }>("SELECT source, tier, started, converted, conversion_pct FROM trial_by_source ORDER BY source, tier")).rows;
assert.deepEqual(bySource.map((row) => [row.source, row.tier, Number(row.started), Number(row.converted), Number(row.conversion_pct)]), [["tiktok", "pro", 1, 1, 100], ["truc-tiep", "pro", 4, 0, 0], ["truc-tiep", "teacher", 1, 0, 0]]);

// Ngày thứ 7: mã thử thôi mở gói, trạng thái vẫn nói đó là lượt thử đã hết; không có gì bị trừ tiền.
NOW = first.endsAt;
assert.deepEqual(await status(first.key), { active: false, premiumUntil: first.endsAt, tier: "pro", trial: true });
assert.equal((await trialOfKey(db, first.key, NOW))?.active, false);
assert.equal(await planOfPass(db, pass.key, NOW), null, "the account's trial ends too");
// Hết thử cũng không thử lại được trên máy đó.
assert.equal((await post("start", { tier: "pro", device: "device-aaaa-0001" })).status, 409);

// Xóa dữ liệu tài khoản: bỏ liên kết lượt thử, máy đó vẫn không thử lại được.
assert.equal((await accountCall("forget", "token-of-user-a-0000000000", {})).status, 200);
assert.equal((await db.query("SELECT 1 FROM trials WHERE user_id = $1", [A.id])).rows.length, 0);
assert.equal((await post("start", { tier: "pro", device: "device-aaaa-0001" })).status, 409);

await closeTestClients();
console.log("trial ok");
