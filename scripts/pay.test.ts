/**
 * Premium payments: MoMo HMAC, VietQR CRC, IPN and bank webhook rules.
 * Run with: tsx scripts/pay.test.ts
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { payEnv, type PayEnv } from "../server/pay/env.ts";
import { licenseHash, storeFor } from "../server/pay/store.ts";
import { handlePremium } from "../server/pay/handlers.ts";
import { CREATE_FIELDS, CREATE_RESPONSE_FIELDS, IPN_FIELDS, hmacSha256, rawSignature, signFields } from "../server/pay/sign.ts";
import { buildVietQr, crc16CcittFalse, decodeVietQr, verifyVietQr } from "../server/pay/vietqr.ts";
import { withTestStore } from "./testDb.ts";

const SECRET = "K951B6PE1waDMi640xX08PD3vg6EkVlz";
const ACCESS = "F8BBA842ECF85";
const fails: string[] = [];

function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const documentedCreate = [
  "accessKey=F8BBA842ECF85",
  "amount=50000",
  "extraData=",
  "ipnUrl=https://momo.vn/ipn",
  "orderId=BANTON1",
  "orderInfo=Ban Toan Premium",
  "partnerCode=MOMO",
  "redirectUrl=https://momo.vn/return",
  "requestId=BANTON1",
  "requestType=captureWallet",
].join("&");

const createValues = {
  accessKey: ACCESS,
  amount: "50000",
  extraData: "",
  ipnUrl: "https://momo.vn/ipn",
  orderId: "BANTON1",
  orderInfo: "Ban Toan Premium",
  partnerCode: "MOMO",
  redirectUrl: "https://momo.vn/return",
  requestId: "BANTON1",
  requestType: "captureWallet",
};

assert(rawSignature(CREATE_FIELDS, createValues) === documentedCreate, "create raw signature drifted from the MoMo field template");
assert(
  hmacSha256(SECRET, documentedCreate) === "2492c67292b427dcd8befced69ae077733a6525dd87f9c75cf7b38052cfc29c6",
  "create HMAC does not match the documented sandbox key",
);
assert(signFields(SECRET, CREATE_FIELDS, createValues) === hmacSha256(SECRET, documentedCreate), "signFields drifted");
assert(crc16CcittFalse("123456789") === "29B1", "CRC-16/CCITT-FALSE check value");

const viet = buildVietQr({
  bin: "970422",
  account: "0881000458086",
  amount: 49000,
  name: "Người dùng mẫu",
  message: "BT12AB34CD",
});
assert(verifyVietQr(viet), "VietQR CRC does not verify");
const decoded = decodeVietQr(viet);
assert(decoded?.bin === "970422", "VietQR BIN");
assert(decoded?.account === "0881000458086", "VietQR account");
assert(decoded?.amount === "49000", "VietQR amount");
assert(decoded?.message === "BT12AB34CD", "VietQR message");
assert(decoded?.service === "QRIBFTTA", "VietQR service");
assert(decoded?.dynamic === true, "VietQR is dynamic");
assert(decoded?.name === "NGUOI DUNG MAU", "VietQR name folded to ASCII");
assert(decodeVietQr(`${viet.slice(0, -1)}0`) === null, "tampered VietQR must fail");

const dir = mkdtempSync(join(tmpdir(), "ban-toan-pay-"));
let clock = 1_700_000_000_000;

async function fakeFetch(_url: string | URL | Request, init?: RequestInit): Promise<Response> {
  const body = JSON.parse(String(init?.body)) as Record<string, string | number>;
  const fields = {
    accessKey: ACCESS,
    amount: String(body.amount),
    extraData: "",
    ipnUrl: String(body.ipnUrl),
    orderId: String(body.orderId),
    orderInfo: String(body.orderInfo),
    partnerCode: "MOMO",
    redirectUrl: String(body.redirectUrl),
    requestId: String(body.requestId),
    requestType: String(body.requestType),
  };
  if (body.signature !== signFields(SECRET, CREATE_FIELDS, fields)) {
    return Response.json({ resultCode: 5, message: "bad sign" });
  }
  const reply = {
    accessKey: ACCESS,
    amount: String(body.amount),
    message: "Success",
    orderId: String(body.orderId),
    partnerCode: "MOMO",
    payUrl: "https://test-payment.momo.vn/pay/demo",
    requestId: String(body.requestId),
    responseTime: "1710000000000",
    resultCode: "0",
  };
  return Response.json({
    ...reply,
    resultCode: 0,
    amount: body.amount,
    deeplink: "momo://pay/demo",
    qrCodeUrl: "https://test-payment.momo.vn/qr/demo",
    signature: signFields(SECRET, CREATE_RESPONSE_FIELDS, reply),
  });
}

const env: PayEnv = withTestStore(payEnv({ PAY_CRYPTO: "1",
  MOMO_PARTNER_CODE: "MOMO",
  MOMO_ACCESS_KEY: ACCESS,
  MOMO_SECRET_KEY: SECRET,
  MOMO_ENDPOINT: "https://test-payment.momo.vn/v2/gateway/api/create",
  PREMIUM_PRICE_MONTH: "49000",
  PREMIUM_PRICE_YEAR: "399000",
  PUBLIC_BASE_URL: "http://pay.local",
  BANK_BIN: "970422",
  BANK_ACCOUNT_NO: "0000000000",
  BANK_ACCOUNT_NAME: "NGUOI DUNG MAU",
  BANK_WEBHOOK_SECRET: "hook-secret",
  ADMIN_TOKEN: "admin-secret",
  PREMIUM_DB_PATH: join(dir, "pay.sqlite"),
}, () => clock, fakeFetch));

// Emulate one browser with a separate HttpOnly receipt per order.
const cookies: string[] = [];
async function post(path: string, body: unknown, headers: Record<string, string> = {}): Promise<{ status: number; json: Record<string, unknown> }> {
  const res = await handlePremium(new Request(`http://pay.local${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie: cookies.join("; "), ...headers },
    body: JSON.stringify(body),
  }), env);
  const cookie = res.headers.get("set-cookie");
  if (cookie) cookies.push(cookie.split(";")[0]!);
  return { status: res.status, json: await res.json() as Record<string, unknown> };
}

async function get(path: string, headers: Record<string, string> = {}): Promise<{ status: number; json: Record<string, unknown> }> {
  const res = await handlePremium(new Request(`http://pay.local${path}`, { headers: { cookie: cookies.join("; "), ...headers } }), env);
  return { status: res.status, json: await res.json() as Record<string, unknown> };
}

function signedIpn(orderId: string, amount: number, resultCode = 0, transId = "9001"): Record<string, unknown> {
  const fields = {
    accessKey: ACCESS,
    amount: String(amount),
    extraData: "",
    message: "Success",
    orderId,
    orderInfo: "Ban Toan Premium thang",
    orderType: "momo_wallet",
    partnerCode: "MOMO",
    payType: "qr",
    requestId: "req-1",
    responseTime: "1710000000000",
    resultCode: String(resultCode),
    transId,
  };
  return { ...fields, amount, resultCode: Number(resultCode), signature: signFields(SECRET, IPN_FIELDS, fields) };
}

const plans = await get("/api/premium/plans");
assert(plans.status === 200, "plans status");
assert(plans.json.lockContent === false, "content lock defaults off");
assert(plans.json.sample === false, "sample price label stays off unless PREMIUM_SAMPLE=1");
assert((plans.json.plans as { amount: number }[])[0]?.amount === 49000, "month price is server config");

const newOrder = { buyer: "adult", email: "reader@example.invalid", method: "bank", plan: "month" };
const createPath = "/api/premium/create";
assert((await post(createPath, newOrder, { origin: "https://other.example" })).status === 403, "check origin without fetch metadata");
assert((await post(createPath, newOrder, { origin: "null" })).status === 403, "reject opaque browser origins");
assert((await post(createPath, newOrder, { "sec-fetch-site": "cross-site" })).status === 403, "refuse cross-site creation");
assert((await post(createPath, newOrder, { "content-type": "text/plain" })).status === 415, "checkout requires JSON");
const tampered = await post("/api/premium/create", { buyer: "adult", email: "hieu@example.com", plan: "month", method: "bank", amount: 1000 });
assert(tampered.status === 200, "bank order created");
assert(tampered.json.amount === 49000, "client amount was ignored");
assert(tampered.json.samplePrices === false, "a configured order is not marked as sample prices");
assert(typeof tampered.json.transferCode === "string", "transfer code");
const bankQr = tampered.json.bank as { qrDataUrl?: string; accountNo?: string; sample?: boolean } | undefined;
assert(bankQr?.qrDataUrl?.startsWith("data:image/png;base64,") === true, "VietQR image");
assert(bankQr?.accountNo === "0000000000", "sample account");
assert(bankQr?.sample === true, "sample bank flag");

const wallet = await post("/api/premium/create", { buyer: "adult", email: "hieu@example.com", plan: "month", method: "wallet" });
assert(wallet.status === 200, `wallet create ${wallet.status} ${JSON.stringify(wallet.json)}`);
assert(wallet.json.payUrl === "https://test-payment.momo.vn/pay/demo", "payUrl");
assert(wallet.json.amount === 49000, "wallet amount");
const orderId = String(wallet.json.orderId);

const store = env.store ?? storeFor(env);
const reserved = await store.getOrder(orderId, clock);
assert(!!reserved?.licenseHash && !reserved.licenseKey, "order reserves a verifier without storing a plaintext key");
assert((await store.getByLicense(reserved?.licenseHash ?? "")) === null, "pending verifier cannot authorize Premium");
assert(!("email" in wallet.json) && wallet.json.licenseKey === null, "create omits email and key");
assert(cookies.length === 2 && cookies[0] !== cookies[1], "orders have independent receipts");
const lookup = `/api/premium/status?orderId=${orderId}`;
assert((await get(lookup, { origin: "http://pay.local" })).status === 200, "a same-origin browser can view its order");
assert((await get(lookup, { origin: "https://other.example" })).status === 403, "a different origin cannot read an order");
const byId = await get(lookup, { cookie: "" });
assert(byId.status === 403 && !("transferCode" in byId.json), "an order number cannot open a payment");
assert((await get(lookup, { cookie: cookies[0]! })).status === 403, "another order's cookie is insufficient");
assert((await get(lookup, { cookie: cookies[1]!.split("=")[0] + "=" + cookies[0]!.split("=")[1] })).status === 403, "receipt is bound to this order");
assert((await get(lookup, { cookie: cookies[1] + "; " + cookies[1] })).status === 403, "ambiguous receipts are not accepted");
assert((await get(lookup, { "sec-fetch-site": "cross-site" })).status === 403, "cross-site reads are denied");
assert((await get(lookup + "&orderId=" + orderId)).status === 403, "ambiguous order ID is not accepted");

const badSign = signedIpn(orderId, 49000);
const sig = String(badSign.signature);
badSign.signature = `${sig.slice(0, -1)}${sig.endsWith("0") ? "1" : "0"}`;
const rejected = await post("/api/premium/ipn", badSign);
assert(rejected.status === 401, `bad signature ${rejected.status}`);
const still = await get(`/api/premium/status?orderId=${orderId}`);
assert(still.json.status === "pending", "bad signature did not pay");

const mismatch = await post("/api/premium/ipn", signedIpn(orderId, 1000));
assert(mismatch.status === 400 && mismatch.json.error === "amount", "amount mismatch");
const stillPending = await get(`/api/premium/status?orderId=${orderId}`);
assert(stillPending.json.status === "pending", "mismatch did not pay");

const paid = await post("/api/premium/ipn", signedIpn(orderId, 49000, 0, "9001"));
assert(paid.status === 200 && paid.json.applied === true, "first IPN applies");
const again = await post("/api/premium/ipn", signedIpn(orderId, 49000, 0, "9001"));
assert(again.status === 200 && again.json.applied === false, "replay IPN does not apply twice");
const otherTrans = await post("/api/premium/ipn", signedIpn(orderId, 49000, 0, "9002"));
assert(otherTrans.json.applied === false, "second transId does not grant again");
const after = await get(`/api/premium/status?orderId=${orderId}`);
assert(after.json.status === "paid" && typeof after.json.licenseKey === "string", "one license");
const license = String(after.json.licenseKey);
const persisted = await store.getOrder(orderId, clock);
assert(!persisted?.licenseKey && persisted?.licenseHash === licenseHash(license), "new paid orders retain only the verifier");
const withheld = await get(lookup, { cookie: "" });
assert(withheld.status === 403 && !("licenseKey" in withheld.json) && !("email" in withheld.json), "no paid data by URL");
assert(!("email" in after.json), "authorized status also omits email");
const active = await get("/api/premium/status", { authorization: "Bearer " + license });
assert(!("email" in active.json) && !("licenseKey" in active.json), "licence check returns no personal data or key");
assert((await get("/api/premium/status?license=obsolete")).status === 400, "reject the old query parameter");
assert((await get(lookup, { authorization: "Bearer " + license })).status === 400, "do not combine credentials");
const savedClock = clock;
clock += 48 * 60 * 60 * 1000;
assert((await get(lookup)).status === 403, "receipt lifetime is also enforced on the server");
assert((await get("/api/premium/status", { authorization: "Bearer " + license })).json.active === true, "receipt expiry leaves the purchased term intact");
clock = savedClock;
assert(active.json.active === true, "license is active");

const code = String(tampered.json.transferCode);
const hook = await post("/api/premium/bank", { content: `CK ${code} tien hoc`, amount: 1000, transactionId: "tx-1" }, { "x-bank-secret": "hook-secret" });
assert(hook.status === 400 && hook.json.error === "amount", "bank amount mismatch");
const unauth = await post("/api/premium/bank", { content: code, amount: 49000, transactionId: "tx-2" }, { "x-bank-secret": "nope" });
assert(unauth.status === 401, "bank secret rejected");
const sepayBase = { gateway: "Vietcombank", transactionDate: "2026-12-26 08:00:00", accountNumber: "0000000000", subAccount: null, code: null, transferType: "in", description: "", accumulated: 0, referenceCode: "FT1" };
const sepayOut = await post("/api/premium/bank", { ...sepayBase, content: code, transferAmount: 49000, transferType: "out", id: 901 }, { authorization: "Apikey hook-secret" });
assert(sepayOut.status === 200 && JSON.stringify(sepayOut.json) === '{"success":true}', "SePay money going out is acknowledged");
const sepayOther = await post("/api/premium/bank", { ...sepayBase, accountNumber: "999888777", content: code, transferAmount: 49000, id: 902 }, { authorization: "Apikey hook-secret" });
assert(JSON.stringify(sepayOther.json) === '{"success":true}', "SePay transfer to another linked account is acknowledged");
const sepayStranger = await post("/api/premium/bank", { ...sepayBase, content: "chuyen tien an trua", transferAmount: 50000, id: 903 }, { authorization: "Apikey hook-secret" });
assert(sepayStranger.status === 200 && sepayStranger.json.success === true, "SePay unrelated incoming transfer is acknowledged");
assert((await get(`/api/premium/status?orderId=${tampered.json.orderId}`)).json.status === "pending", "ignored SePay notices do not pay");
const sepayShort = await post("/api/premium/bank", { ...sepayBase, content: code, transferAmount: 1000, id: 904 }, { authorization: "Apikey hook-secret" });
assert(sepayShort.status === 200 && sepayShort.json.success === false && sepayShort.json.error === "amount", "SePay wrong amount stays a failed delivery");
const sepayBadKey = await post("/api/premium/bank", { ...sepayBase, content: code, transferAmount: 49000, id: 905 }, { authorization: "Apikey nope" });
assert(sepayBadKey.status === 401, "SePay wrong API key rejected");
const sepay = await post("/api/premium/bank", { ...sepayBase, content: `IBFT ${code} tien hoc`, transferAmount: 49000, id: 3 }, { authorization: "Apikey hook-secret" });
assert(sepay.status === 200 && JSON.stringify(sepay.json) === '{"success":true}', "SePay webhook applies and answers exactly {success:true}");
assert((await get(`/api/premium/status?orderId=${tampered.json.orderId}`)).json.status === "paid", "SePay notice pays the order");
const sepayAgain = await post("/api/premium/bank", { ...sepayBase, content: code, transferAmount: 49000, id: 3 }, { authorization: "Apikey hook-secret" });
assert(JSON.stringify(sepayAgain.json) === '{"success":true}', "SePay retry is acknowledged");
const replay = await post("/api/premium/bank", { description: code, amount: 49000, id: "3" }, { "x-bank-secret": "hook-secret" });
assert(replay.status === 200 && replay.json.applied === false, "bank replay does not grant twice");

const anchor = clock;
const fresh = await post("/api/premium/create", { buyer: "adult", email: "hieu@example.com", plan: "year", method: "bank" });
const freshId = String(fresh.json.orderId);
clock = anchor + 16 * 60 * 1000;
const late = await post("/api/premium/confirm", { orderId: freshId }, { authorization: "Bearer admin-secret" });
assert(late.status === 200 && late.json.applied === true, `late bank order still confirms ${late.status}`);
const noAdmin = await post("/api/premium/confirm", { orderId: freshId });
assert(noAdmin.status === 401, "admin token required");

clock = anchor + 1000;
const manual = await post("/api/premium/create", { buyer: "adult", email: "hieu@example.com", plan: "month", method: "bank" });
const allowed = await post("/api/premium/confirm", { orderId: manual.json.orderId }, { authorization: "Bearer admin-secret" });
assert(allowed.status === 200 && allowed.json.applied === true, "admin confirm");
const allowedAgain = await post("/api/premium/confirm", { orderId: manual.json.orderId }, { authorization: "Bearer admin-secret" });
assert(allowedAgain.json.applied === false, "admin confirm is idempotent");

const ret = await handlePremium(new Request("http://pay.local/api/premium/return?orderId=BTDEMO&resultCode=0"), env);
assert(ret.status === 302, "return redirects");
assert(ret.headers.get("location") === "http://pay.local/nang-cap?orderId=BTDEMO", "return keeps order id and drops resultCode");

// Refund: the licence stops working and the order reads as refunded.
{
  const order = await post("/api/premium/create", { buyer: "adult", email: "refund@example.com", plan: "month", method: "bank" });
  const id = String(order.json.orderId);
  const paid = await post("/api/premium/confirm", { orderId: id }, { authorization: "Bearer admin-secret" });
  assert(paid.status === 200, "refund setup: paid");
  const view = await get(`/api/premium/status?orderId=${id}`);
  const key = String(view.json.licenseKey ?? "");
  const auth = { authorization: "Bearer " + key };
  const before = await get("/api/premium/status", auth);
  assert(before.json.active === true, "licence active before refund");
  assert((await post("/api/premium/refund", { orderId: id })).status === 401, "refund needs admin");
  const done = await post("/api/premium/refund", { orderId: id }, { authorization: "Bearer admin-secret" });
  assert(done.status === 200, `refund ${done.status}`);
  const after = await get("/api/premium/status", auth);
  assert(after.json.active === false, "licence inactive after refund");
  const refunded = await get(`/api/premium/status?orderId=${id}`);
  assert(refunded.json.status === "refunded" && refunded.json.licenseKey === null, "do not release a refunded key");
  assert((await post("/api/premium/refund", { orderId: id }, { authorization: "Bearer admin-secret" })).status === 404, "refund is not repeated");
}

// A production deploy must never fall back to MoMo's public sandbox secret or the .env.example placeholders.
// A real receiving account; with the sample account a live deploy refuses bank orders (scripts/pay-open.test.ts).
const prod = withTestStore(payEnv({ PAY_CRYPTO: "1", VERCEL_ENV: "production", ADMIN_TOKEN: "doi-token-admin", BANK_WEBHOOK_SECRET: "short", BANK_ACCOUNT_NO: "1234567890", BANK_ACCOUNT_NAME: "NGUYEN VAN A" }, () => clock));
assert(prod.live && !prod.momoReady, "live deploy without MoMo secret is not MoMo-ready");
assert(prod.adminToken === "" && prod.webhookSecret === "", "placeholder or short secrets are refused when live");
const forged = await handlePremium(new Request("http://pay.local/api/premium/ipn", { method: "POST", body: "{}" }), prod);
assert(forged.status === 503, `ipn refused without a real MoMo secret ${forged.status}`);
const walletProd = await handlePremium(new Request("http://pay.local/api/premium/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ buyer: "adult", email: "a@b.vn", plan: "month", method: "wallet" }) }), prod);
assert(walletProd.status === 503, "wallet order refused without MoMo");
const bankProd = await handlePremium(new Request("http://pay.local/api/premium/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ buyer: "adult", email: "a@b.vn", plan: "month", method: "bank" }) }), prod);
assert(bankProd.status === 200, `bank transfer still works without MoMo ${bankProd.status}`);
const receipt = bankProd.headers.get("set-cookie") ?? "";
assert(receipt.startsWith("__Host-") && ["; Secure", "; HttpOnly", "; SameSite=Lax", "; Path=/;", "; Max-Age=172800"].every(flag => receipt.includes(flag)), "live receipt is secure, host-only, time limited and HttpOnly");
assert(!receipt.includes("Domain=") && bankProd.headers.get("cache-control") === "no-store", "the browser must not cache purchases");
const dev = payEnv({ PAY_CRYPTO: "1", ADMIN_TOKEN: "doi-token-admin" });
assert(!dev.live && dev.momoReady && dev.adminToken === "", "sandbox works locally, placeholders never do");
assert(dev.samplePrices === false, "PREMIUM_SAMPLE defaults off");
assert(payEnv({ PREMIUM_SAMPLE: "1" }).samplePrices === true, "PREMIUM_SAMPLE=1 marks demo prices");
assert(payEnv({ PREMIUM_SAMPLE: "0" }).samplePrices === false, "PREMIUM_SAMPLE=0 stays off");

// Người mua dưới 16 tuổi hoặc không khai thì không tạo được đơn; 16–17 tuổi có cha mẹ đồng ý thì được.
for (const buyer of ["", "child"]) {
  const body: Record<string, unknown> = { email: "tre@example.com", plan: "month", method: "bank" };
  if (buyer) body.buyer = buyer;
  const refused = await post("/api/premium/create", body);
  assert(refused.status === 403 && refused.json.error === "buyer", `buyer "${buyer}" is refused`);
}
{
  const body = { buyer: "teen", email: "teen@example.com", plan: "month", method: "bank" };
  assert((await post("/api/premium/create", body)).status === 200, "a 16-17 year old with consent may buy");
}

// Tiền mã hóa tắt mặc định, và máy chủ chưa có tài khoản thật thì báo là chưa bán.
{
  const plain = withTestStore(payEnv({ PREMIUM_DB_PATH: join(dir, "plain.sqlite") }, () => clock, fakeFetch));
  const listed = await (await handlePremium(new Request("http://pay.local/api/premium/plans"), plain)).json() as Record<string, unknown>;
  assert(!("crypto" in listed), "crypto is not offered unless PAY_CRYPTO=1");
  assert(listed.selling === false && listed.demo === false, "not selling without real accounts");
  const coin = await handlePremium(new Request("http://pay.local/api/premium/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ buyer: "adult", email: "a@b.vn", plan: "month", method: "crypto", chain: "bsc-usdt" }),
  }), plain);
  assert(coin.status === 403, "a crypto order is refused when crypto is off");
}

// Mã Premium chỉ hiện theo mã đơn trong một giờ; sau đó khôi phục bằng mã đơn và email đã mua.
{
  const body = { buyer: "adult", email: "khoi@example.com", plan: "month", method: "wallet" };
  const made = await post("/api/premium/create", body);
  const madeId = String(made.json.orderId);
  await post("/api/premium/ipn", signedIpn(madeId, 49000, 0, "9777"));
  const fresh = await get(`/api/premium/status?orderId=${madeId}`);
  const key = String(fresh.json.licenseKey);
  assert(/^bt_/.test(key), "the key shows right after payment");
  clock += 2 * 60 * 60 * 1000;
  const later = await get(`/api/premium/status?orderId=${madeId}`);
  assert(later.json.licenseKey === null && later.json.keyHidden === true, "the key is hidden from the order id after an hour");
  assert((await post("/api/premium/recover", { orderId: madeId, email: "ai-do@example.com" })).status === 404, "recover needs the buyer's email");
  const noReceipt = await post("/api/premium/recover", { orderId: madeId, email: "khoi@example.com" }, { cookie: "" });
  assert(noReceipt.status === 404 && !noReceipt.json.licenseKey, "recovery still requires the original browser receipt");
  const back = await post("/api/premium/recover", { orderId: madeId, email: "Khoi@Example.com" });
  assert(back.status === 200 && back.json.licenseKey === key, "recover returns the key for order id and email");
  const folded = await post("/api/premium/status?route=recover", { orderId: madeId, email: "Khoi@Example.com" });
  assert(folded.status === 200 && folded.json.licenseKey === key, "recover folded onto the status function still returns the key");
  assert((await post("/api/premium/status", { orderId: madeId, email: "Khoi@Example.com" })).status === 404, "status does not recover without the folded route");
  assert((await get(`/api/premium/status?route=recover&orderId=${madeId}`)).status === 404, "the recover rewrite is not a status lookup");
}

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("pay ok");
