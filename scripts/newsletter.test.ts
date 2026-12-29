/**
 * Đăng ký nhận tin: chỉ lưu khi có dấu đồng ý, không nhận học sinh dưới 18 tuổi, hủy bằng mã riêng,
 * xác nhận email trước khi có thư chào, và danh sách xuất ra chỉ gồm người đã xác nhận, chưa hủy. Chạy trên PGlite.
 * Run with: tsx scripts/newsletter.test.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import chatEndpoint from "../api/chat.ts";
import { createQuota } from "../server/chat/limit.ts";
import { activeSubscribers, removeSubscriber, subscribersCsv, unsubscribeUrl } from "../server/news/list.ts";
import type { Mail, Mailer } from "../server/news/mailer.ts";
import { CONFIRM_RESEND_MS, handleNewsletter, isNewsletter, NEWS_LIMIT, newToken, normalizeEmail, type NewsDeps } from "../server/news/newsletter.ts";
import { routeFor } from "../server/pay/vitePlugin.ts";
import { NEWS_CONSENT_VERSION, NEWS_ROLES, tokenFrom } from "../src/lib/newsletterText.ts";
import { testClient } from "./testDb.ts";

const NOW = 1_800_000_000_000;
const ORIGIN = "https://ban-toan.vercel.app";
const client = testClient();
let tokens = 0;
const token = () => `tok${String(++tokens).padStart(40, "0")}`;
const deps: NewsDeps = { db: client, quota: createQuota(), now: () => NOW, token };

function post(body: unknown, headers: Record<string, string> = {}, ip = "203.0.113.1"): Request {
  return new Request(`${ORIGIN}/api/newsletter`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: ORIGIN, "x-real-ip": ip, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function call(body: unknown, headers: Record<string, string> = {}, over: Partial<NewsDeps> = {}, ip?: string) {
  const response = await handleNewsletter(post(body, headers, ip), { ...deps, ...over });
  return { status: response.status, body: await response.json() as Record<string, unknown> };
}

type Row = { email: string; role: string; source: string; consent_version: string; consented_at: number; unsubscribe_token: string; unsubscribed_at: number | null; created_at: number };
async function rows(): Promise<Row[]> {
  return (await client.query<Row>("SELECT email, role, source, consent_version, consented_at, unsubscribe_token, unsubscribed_at, created_at FROM newsletter_subscribers ORDER BY email")).rows.map((row) => ({
    ...row, consented_at: Number(row.consented_at), created_at: Number(row.created_at), unsubscribed_at: row.unsubscribed_at === null ? null : Number(row.unsubscribed_at),
  }));
}

const good = { action: "subscribe", email: "  Me@Example.VN ", role: "parent", consent: true, source: "phu-huynh" };

/* ---------- email ---------- */
assert.equal(normalizeEmail(" A.B+x@Mail.Example.com "), "a.b+x@mail.example.com");
for (const bad of ["", "a", "a@b", "a b@c.vn", "<a@b.vn>", "a@-b.vn", `${"a".repeat(65)}@b.vn`, 5, null]) {
  assert.equal(normalizeEmail(bad), null, String(bad));
}
assert.match(newToken(), /^[A-Za-z0-9_-]{43}$/);

/* ---------- không có dấu đồng ý thì không lưu ---------- */
for (const consent of [undefined, false, "true", 1]) {
  const result = await call({ ...good, consent });
  assert.equal(result.status, 400, String(consent));
  assert.equal(result.body.error, "consent");
}
/* Không có lựa chọn cho học sinh dưới 18 tuổi, và vai trò lạ bị từ chối. */
assert.deepEqual([...NEWS_ROLES], ["parent", "teacher", "adult"]);
for (const role of ["student", "child", "", undefined]) assert.equal((await call({ ...good, role })).body.error, "role", String(role));
assert.equal((await call({ ...good, email: "nope" })).body.error, "email");
assert.equal((await call({ ...good, action: "other" })).body.error, "action");
assert.equal((await call("not json")).body.error, "body");
assert.equal((await call([1, 2])).body.error, "body");
/* Trang khác không gửi hộ được. */
assert.equal((await call(good, { origin: "https://evil.example" })).status, 403);
assert.equal((await call(good, { "sec-fetch-site": "cross-site" })).status, 403);
assert.equal((await handleNewsletter(new Request(`${ORIGIN}/api/newsletter`), deps)).status, 405);
/* Chưa có Postgres: 503, không lưu đâu khác. */
assert.equal((await call(good, {}, { db: null })).status, 503);
const tablesBefore = (await client.query<{ n: unknown }>("SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_name = 'newsletter_subscribers'")).rows[0];
assert.equal(Number(tablesBefore?.n), 0, "không có bảng nào được tạo trước lượt đăng ký hợp lệ đầu tiên");

/* ---------- đăng ký ---------- */
let result = await call(good);
assert.deepEqual(result, { status: 200, body: { status: "subscribed" } });
let list = await rows();
assert.equal(list.length, 1);
assert.deepEqual(list[0], {
  email: "me@example.vn", role: "parent", source: "phu-huynh", consent_version: NEWS_CONSENT_VERSION,
  consented_at: NOW, unsubscribe_token: "tok0000000000000000000000000000000000000001", unsubscribed_at: null, created_at: NOW,
});
const first = list[0]!.unsubscribe_token;
/* Đăng ký lại trả cùng câu trả lời (không lộ email đã có hay chưa) và giữ mã hủy. */
result = await call({ ...good, role: "teacher", source: "lop-hoc" });
assert.deepEqual(result.body, { status: "subscribed" });
list = await rows();
assert.equal(list.length, 1);
assert.equal(list[0]!.role, "teacher");
assert.equal(list[0]!.unsubscribe_token, first);
/* Nguồn lạ được ghi là "web". */
await call({ ...good, email: "teacher@school.edu.vn", role: "teacher", source: "<script>" });
assert.equal((await rows()).find((row) => row.email === "teacher@school.edu.vn")?.source, "web");

/* ---------- hủy ---------- */
assert.equal((await call({ action: "unsubscribe", token: "short" })).body.error, "token");
assert.equal((await call({ action: "unsubscribe", token: "x".repeat(43) })).status, 404);
result = await call({ action: "unsubscribe", token: first }, {}, { now: () => NOW + 1000 });
assert.deepEqual(result, { status: 200, body: { status: "unsubscribed" } });
assert.equal((await rows()).find((row) => row.email === "me@example.vn")?.unsubscribed_at, NOW + 1000);
/* Hủy lần nữa vẫn được, giữ thời điểm hủy đầu tiên. */
await call({ action: "unsubscribe", token: first }, {}, { now: () => NOW + 9000 });
assert.equal((await rows()).find((row) => row.email === "me@example.vn")?.unsubscribed_at, NOW + 1000);

/* ---------- danh sách xuất ra chỉ gồm người đã xác nhận, chưa hủy ---------- */
assert.deepEqual(await activeSubscribers(client, ORIGIN), [], "chưa ai xác nhận email thì danh sách trống");
const confirmTokenOf = async (email: string) =>
  (await client.query<{ confirm_token: string }>("SELECT confirm_token FROM newsletter_subscribers WHERE email = $1", [email])).rows[0]!.confirm_token;
assert.equal((await call({ action: "confirm", token: await confirmTokenOf("teacher@school.edu.vn") })).body.status, "confirmed");
let active = await activeSubscribers(client, ORIGIN);
assert.deepEqual(active.map((row) => row.email), ["teacher@school.edu.vn"]);
assert.equal(active[0]!.unsubscribeUrl, unsubscribeUrl(ORIGIN, "tok0000000000000000000000000000000000000005"));
assert.equal(tokenFrom(new URL(active[0]!.unsubscribeUrl).search), "tok0000000000000000000000000000000000000005");
assert.equal(tokenFrom("?t=bad"), "");
const csv = subscribersCsv([...active, { ...active[0]!, email: "=cmd()@x.vn" }]);
assert.equal(csv.split("\n")[0], "email,role,source,consent_version,consented_at,confirmed_at,unsubscribe_url");
assert.ok(csv.includes(`"teacher@school.edu.vn","teacher","web","${NEWS_CONSENT_VERSION}"`));
assert.ok(csv.includes(`"'=cmd()@x.vn"`), "ô bắt đầu bằng = không thành công thức");
/* Đăng ký lại sau khi hủy là một lần đồng ý mới. */
await call(good, {}, { now: () => NOW + 50_000 });
const back = (await rows()).find((row) => row.email === "me@example.vn");
assert.equal(back?.unsubscribed_at, null);
assert.equal(back?.consented_at, NOW + 50_000);
assert.equal(await confirmTokenOf("me@example.vn"), "tok0000000000000000000000000000000000000002", "mã xác nhận giữ nguyên khi đăng ký lại");
await call({ action: "confirm", token: await confirmTokenOf("me@example.vn") });
active = await activeSubscribers(client, ORIGIN);
assert.equal(active.length, 2);
/* Xóa hẳn theo yêu cầu. */
assert.equal(await removeSubscriber(client, " ME@example.vn "), true);
assert.equal(await removeSubscriber(client, "me@example.vn"), false);
assert.deepEqual((await rows()).map((row) => row.email), ["teacher@school.edu.vn"]);

/* ---------- thư xác nhận và thư chào ---------- */
const sent: Mail[] = [];
let failNext = false;
const mailer: Mailer = async (mail) => {
  if (failNext) {
    failNext = false;
    throw new Error("provider down");
  }
  sent.push(mail);
};
const SENDER = "Bàn Toán · 0900 000 000 · lienhe@example.vn · 1 Đường Số 1, Hà Nội · https://ban-toan.vercel.app";
const mailDeps: NewsDeps = { ...deps, quota: null, mailer, senderInfo: SENDER, site: "https://ban-toan.vercel.app", log: () => {} };
const mom = { ...good, email: "mom@x.vn", role: "parent" };
const linkIn = (mail: Mail, path: string): string => {
  const found = mail.text.match(new RegExp(`https://ban-toan\\.vercel\\.app${path}\\?t=[A-Za-z0-9_-]{43}`));
  assert.ok(found, `${path} link in mail`);
  return tokenFrom(new URL(found[0]).search);
};
await call(mom, {}, mailDeps);
assert.equal(sent.length, 1);
assert.equal(sent[0]!.to, "mom@x.vn");
assert.equal(sent[0]!.subject, "Xác nhận nhận tin từ Bàn Toán");
const momConfirm = linkIn(sent[0]!, "/xac-nhan-tin");
assert.equal(momConfirm, await confirmTokenOf("mom@x.vn"));
/* Đăng ký lại trong 24 giờ không gửi thêm thư xác nhận; sau 24 giờ thì gửi lại cùng mã. */
await call(mom, {}, { ...mailDeps, now: () => NOW + 3_600_000 });
assert.equal(sent.length, 1);
await call(mom, {}, { ...mailDeps, now: () => NOW + CONFIRM_RESEND_MS });
assert.equal(sent.length, 2);
assert.equal(linkIn(sent[1]!, "/xac-nhan-tin"), momConfirm);
assert.ok(!(await activeSubscribers(client, ORIGIN)).some((row) => row.email === "mom@x.vn"), "chưa xác nhận thì chưa vào danh sách");
/* Mã sai. */
assert.equal((await call({ action: "confirm", token: "short" }, {}, mailDeps)).body.error, "token");
assert.equal((await call({ action: "confirm", token: "y".repeat(43) }, {}, mailDeps)).status, 404);
assert.equal((await call({ action: "confirm", token: momConfirm }, {}, { ...mailDeps, db: null })).status, 503);
/* Xác nhận: một thư chào [QC] theo vai trò, có thông tin người gửi đặt trước phần từ chối. */
assert.deepEqual(await call({ action: "confirm", token: momConfirm }, {}, mailDeps), { status: 200, body: { status: "confirmed" } });
assert.equal(sent.length, 3);
const welcome = sent[2]!;
assert.equal(welcome.to, "mom@x.vn");
assert.equal(welcome.subject, "[QC] Bàn Toán giữ lời giải cho tới khi con tự làm");
assert.ok(welcome.text.startsWith("Chào anh chị,"));
assert.ok(welcome.text.includes("https://ban-toan.vercel.app/phu-huynh"));
const momUnsub = linkIn(welcome, "/huy-nhan-tin");
assert.ok(welcome.text.indexOf(SENDER) > 0 && welcome.text.indexOf(SENDER) < welcome.text.indexOf("/huy-nhan-tin?t="), "thông tin người gửi đứng trước phần từ chối");
assert.equal(welcome.headers?.["List-Unsubscribe"], `<https://ban-toan.vercel.app/huy-nhan-tin?t=${momUnsub}>`);
assert.ok((await activeSubscribers(client, ORIGIN)).some((row) => row.email === "mom@x.vn"));
/* Bấm Xác nhận lần nữa không gửi thêm thư chào. */
assert.equal((await call({ action: "confirm", token: momConfirm }, {}, mailDeps)).status, 200);
assert.equal(sent.length, 3);
/* Thư chào theo vai trò giáo viên và người học từ 18 tuổi. */
for (const [role, subject, path] of [
  ["teacher", "[QC] Giao bài cho cả lớp bằng một đường link", "/lop-hoc"],
  ["adult", "[QC] 20 phút mỗi ngày với Bàn Toán", "/hom-nay"],
] as const) {
  const start: number = sent.length;
  await call({ ...good, email: `${role}@y.vn`, role }, {}, mailDeps);
  await call({ action: "confirm", token: linkIn(sent[start]!, "/xac-nhan-tin") }, {}, mailDeps);
  assert.equal(sent.length, start + 2, role);
  assert.equal(sent[start + 1]!.subject, subject);
  assert.ok(sent[start + 1]!.text.includes(`https://ban-toan.vercel.app${path}`), role);
  assert.ok(sent[start + 1]!.text.includes("Bàn Toán\nKhông chỉ giải được bài toán, mà còn hiểu được Toán học."), role + ": câu định vị dưới chữ ký");
}
/* Chưa điền thông tin người gửi: vẫn xác nhận được nhưng không gửi thư chào. */
let before: number = sent.length;
await call({ ...good, email: "noinfo@y.vn" }, {}, { ...mailDeps, senderInfo: "" });
const noInfo = linkIn(sent[before]!, "/xac-nhan-tin");
assert.equal((await call({ action: "confirm", token: noInfo }, {}, { ...mailDeps, senderInfo: "" })).body.status, "confirmed");
assert.equal(sent.length, before + 1);
/* Người đã hủy rồi mới bấm Xác nhận: không có thư chào. */
before = sent.length;
await call({ ...good, email: "gone@y.vn" }, {}, mailDeps);
const goneConfirm = linkIn(sent[before]!, "/xac-nhan-tin");
const goneUnsub = (await client.query<{ unsubscribe_token: string }>("SELECT unsubscribe_token FROM newsletter_subscribers WHERE email = 'gone@y.vn'")).rows[0]!.unsubscribe_token;
await call({ action: "unsubscribe", token: goneUnsub }, {}, mailDeps);
await call({ action: "confirm", token: goneConfirm }, {}, mailDeps);
assert.equal(sent.length, before + 1);
/* Dịch vụ thư lỗi: đăng ký vẫn thành công, và lần đăng ký sau gửi lại ngay vì chưa ghi là đã gửi. */
before = sent.length;
failNext = true;
assert.equal((await call({ ...good, email: "retry@y.vn" }, {}, mailDeps)).status, 200);
assert.equal(sent.length, before);
await call({ ...good, email: "retry@y.vn" }, {}, mailDeps);
assert.equal(sent.length, before + 1);
/* Thư chào lỗi: bỏ dấu đã gửi, lần bấm sau gửi lại. */
const retryConfirm = linkIn(sent[before]!, "/xac-nhan-tin");
failNext = true;
assert.equal((await call({ action: "confirm", token: retryConfirm }, {}, mailDeps)).status, 200);
assert.equal(sent.length, before + 1);
await call({ action: "confirm", token: retryConfirm }, {}, mailDeps);
assert.equal(sent.length, before + 2);
assert.ok(sent[before + 1]!.subject.startsWith("[QC] "));
/* Không cấu hình dịch vụ thư: không gửi gì. */
before = sent.length;
await call({ ...good, email: "quiet@y.vn" }, {}, { ...mailDeps, mailer: null });
assert.equal(sent.length, before);

/* ---------- giới hạn mỗi địa chỉ mạng ---------- */
const limited: NewsDeps = { ...deps, quota: createQuota() };
for (let i = 0; i < NEWS_LIMIT.max; i++) {
  assert.equal((await call({ ...good, email: `k${i}@x.vn` }, {}, limited, "198.51.100.7")).status, 200);
}
assert.equal((await call({ ...good, email: "k-last@x.vn" }, {}, limited, "198.51.100.7")).status, 429);
assert.equal((await call({ ...good, email: "other@x.vn" }, {}, limited, "198.51.100.8")).status, 200, "địa chỉ khác vẫn đăng ký được");

/* ---------- đường dẫn ---------- */
assert.equal(isNewsletter(new URL("http://x/api/newsletter")), true);
assert.equal(isNewsletter(new URL("http://x/api/chat?do=newsletter")), true);
assert.equal(isNewsletter(new URL("http://x/api/chat")), false);
assert.equal(routeFor("/api/newsletter")?.prefix, "/api/newsletter");
assert.equal(routeFor("/api/chat?do=newsletter")?.prefix, "/api/newsletter");
assert.equal(routeFor("/api/chat")?.prefix, "/api/chat");
const config: { rewrites: { source: string; destination: string }[] } =
  JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
assert.equal(config.rewrites.find(({ source }) => source === "/api/newsletter")?.destination, "/api/chat?do=newsletter");
assert.equal(config.rewrites.find(({ source }) => source === "/huy-nhan-tin")?.destination, "/index.html");
assert.equal(config.rewrites.find(({ source }) => source === "/xac-nhan-tin")?.destination, "/index.html");

/* Hàm chung api/chat.ts chuyển cả hai đường tới ô đăng ký; không có Postgres thì 503. */
const saved = { DATABASE_URL: process.env.DATABASE_URL, POSTGRES_URL: process.env.POSTGRES_URL };
delete process.env.DATABASE_URL;
delete process.env.POSTGRES_URL;
const server = createServer((req, res) => void chatEndpoint(req, res));
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
try {
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  for (const path of ["/api/newsletter", "/api/chat?do=newsletter"]) {
    const response = await fetch(origin + path, { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(good) });
    assert.equal(response.status, 503, path);
    assert.equal((await response.json() as { error: string }).error, "unavailable", path);
  }
  const big = await fetch(origin + "/api/newsletter", { method: "POST", headers: { origin }, body: "x".repeat(5000) });
  assert.equal(big.status, 413);
} finally {
  await new Promise<void>((resolve) => server.close(() => resolve()));
  for (const [key, value] of Object.entries(saved)) if (value !== undefined) process.env[key] = value;
}

console.log("newsletter ok");
