/**
 * Đăng ký nhận tin: chỉ lưu khi có dấu đồng ý, không nhận học sinh dưới 18 tuổi, hủy bằng mã riêng,
 * và danh sách xuất ra chỉ gồm người chưa hủy. Chạy trên PGlite.
 * Run with: tsx scripts/newsletter.test.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import chatEndpoint from "../api/chat.ts";
import { createQuota } from "../server/chat/limit.ts";
import { activeSubscribers, removeSubscriber, subscribersCsv, unsubscribeUrl } from "../server/news/list.ts";
import { handleNewsletter, isNewsletter, NEWS_LIMIT, newToken, normalizeEmail, type NewsDeps } from "../server/news/newsletter.ts";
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
  return (await client.query<Row>("SELECT * FROM newsletter_subscribers ORDER BY email")).rows.map((row) => ({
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

/* ---------- danh sách xuất ra chỉ gồm người chưa hủy ---------- */
let active = await activeSubscribers(client, ORIGIN);
assert.deepEqual(active.map((row) => row.email), ["teacher@school.edu.vn"]);
assert.equal(active[0]!.unsubscribeUrl, unsubscribeUrl(ORIGIN, "tok0000000000000000000000000000000000000003"));
assert.equal(tokenFrom(new URL(active[0]!.unsubscribeUrl).search), "tok0000000000000000000000000000000000000003");
assert.equal(tokenFrom("?t=bad"), "");
const csv = subscribersCsv([...active, { ...active[0]!, email: "=cmd()@x.vn" }]);
assert.equal(csv.split("\n")[0], "email,role,source,consent_version,consented_at,unsubscribe_url");
assert.ok(csv.includes(`"teacher@school.edu.vn","teacher","web","${NEWS_CONSENT_VERSION}"`));
assert.ok(csv.includes(`"'=cmd()@x.vn"`), "ô bắt đầu bằng = không thành công thức");
/* Đăng ký lại sau khi hủy là một lần đồng ý mới. */
await call(good, {}, { now: () => NOW + 50_000 });
const back = (await rows()).find((row) => row.email === "me@example.vn");
assert.equal(back?.unsubscribed_at, null);
assert.equal(back?.consented_at, NOW + 50_000);
active = await activeSubscribers(client, ORIGIN);
assert.equal(active.length, 2);
/* Xóa hẳn theo yêu cầu. */
assert.equal(await removeSubscriber(client, " ME@example.vn "), true);
assert.equal(await removeSubscriber(client, "me@example.vn"), false);
assert.deepEqual((await rows()).map((row) => row.email), ["teacher@school.edu.vn"]);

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
