/**
 * Cầu nối Node ↔ Fetch cho API, nạp .env cho server khi chạy local, và định tuyến /api.
 * Run with: tsx scripts/bridge.test.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { Readable } from "node:stream";
import chatEndpoint from "../api/chat.ts";
import { MAX_IMAGE_CHARS } from "../server/chat/handlers.ts";
import { CHAT_MAX_BYTES } from "../server/chat/nodeAdapter.ts";
import { nodeHandler } from "../server/http/bridge.ts";
import { PAY_MAX_BYTES } from "../server/pay/nodeAdapter.ts";
import { mergeServerEnv, routeFor } from "../server/pay/vitePlugin.ts";

const logged: string[] = [];
const echo = nodeHandler(
  async (request) => {
    const url = new URL(request.url);
    if (url.pathname === "/boom") throw new Error("secret detail");
    const body = request.method === "GET" ? "" : await request.text();
    return Response.json({ method: request.method, origin: url.origin, path: url.pathname, body, auth: request.headers.get("authorization") }, { status: 201, headers: { "x-extra": "1" } });
  },
  { name: "test", maxBytes: 1024, log: (...args) => logged.push(args.join(" ")) },
);

const server = createServer((req, res) => void echo(req, res));
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

try {
  const posted = await fetch(`${base}/api/x?y=1`, { method: "POST", body: '{"a":1}', headers: { authorization: "Bearer t", "x-request-id": "abc" } });
  assert.equal(posted.status, 201);
  assert.equal(posted.headers.get("x-content-type-options"), "nosniff");
  assert.equal(posted.headers.get("cache-control"), "no-store");
  assert.equal(posted.headers.get("referrer-policy"), "no-referrer");
  assert.equal(posted.headers.get("x-extra"), "1");
  assert.equal(posted.headers.get("x-request-id"), "abc", "giữ mã request của proxy");
  assert.deepEqual(await posted.json(), { method: "POST", origin: base, path: "/api/x", body: '{"a":1}', auth: "Bearer t" });

  const forwarded = await fetch(`${base}/api/x`, { headers: { "x-forwarded-host": "bantoan.vn", "x-forwarded-proto": "https" } });
  assert.equal(((await forwarded.json()) as { origin: string }).origin, "https://bantoan.vn");
  assert.match(forwarded.headers.get("x-request-id") ?? "", /^[0-9a-f-]{36}$/, "tự sinh mã request");

  const big = await fetch(`${base}/api/x`, { method: "POST", body: "x".repeat(4096) });
  assert.equal(big.status, 413);
  assert.equal(((await big.json()) as { error: string }).error, "too_large");

  const chunked = await fetch(`${base}/api/x`, {
    method: "POST",
    body: Readable.toWeb(Readable.from([Buffer.alloc(600), Buffer.alloc(600)])) as ReadableStream,
    duplex: "half",
  } as RequestInit);
  assert.equal(chunked.status, 413, "thân không khai độ dài vẫn bị chặn");

  const boom = await fetch(`${base}/boom?note=private-query`, {
    method: "POST", body: "private-body", headers: { "x-request-id": "not an id", authorization: "Bearer private-value" },
  });
  assert.equal(boom.status, 500);
  const boomBody = await boom.text();
  assert.ok(!boomBody.includes("secret detail"), "không lộ chi tiết lỗi");
  assert.equal(JSON.parse(boomBody).error, "server");
  assert.equal(boom.headers.get("content-type"), "application/json; charset=utf-8");
  const requestId = boom.headers.get("x-request-id");
  assert.match(requestId ?? "", /^[0-9a-f-]{36}$/);
  assert.equal(boom.headers.get("x-frame-options"), "DENY");
  assert.equal(boom.headers.get("cache-control"), "no-store");
  assert.deepEqual(logged, [`[test] POST ${requestId} failed`], "chỉ ghi nhóm dịch vụ, phương thức và mã đối chiếu");
} finally {
  await new Promise<void>((resolve) => server.close(() => resolve()));
}

/* Vercel đã đọc sẵn thân vào req.body: stream rỗng nhưng body có giá trị. */
async function preParsed(body: unknown): Promise<{ status: number; text: string }> {
  const req = Object.assign(Readable.from([]), { method: "POST", url: "/api/x", headers: { host: "h" }, body }) as unknown as IncomingMessage;
  let status = 0;
  let text = "";
  const res = {
    statusCode: 0,
    setHeader() {},
    end(chunk: Buffer | string) {
      status = res.statusCode;
      text = String(chunk);
    },
  } as unknown as ServerResponse;
  await echo(req, res);
  return { status, text };
}
assert.equal(JSON.parse((await preParsed({ a: 2 })).text).body, '{"a":2}');
assert.equal(JSON.parse((await preParsed("raw")).text).body, "raw");
assert.equal((await preParsed({ big: "x".repeat(2000) })).status, 413);

/* Giới hạn thật của hai API. */
assert.ok(CHAT_MAX_BYTES >= MAX_IMAGE_CHARS + 8 * 1500 * 4, "chat đủ chỗ cho một ảnh đề bài và 8 lượt UTF-8");
assert.ok(CHAT_MAX_BYTES <= 4 * 1024 * 1024, "dưới giới hạn 4,5 MB của Vercel");
assert.ok(PAY_MAX_BYTES >= 64 * 1024 && PAY_MAX_BYTES < CHAT_MAX_BYTES, "thanh toán không nhận ảnh nên giữ giới hạn nhỏ hơn chat");

/* .env cho server khi chạy local. */
const target: NodeJS.ProcessEnv = { ADMIN_TOKEN: "from-shell" };
const added = mergeServerEnv(target, { ADMIN_TOKEN: "from-file", GROQ_API_KEY: "k", VITE_X: "1" });
assert.equal(target.ADMIN_TOKEN, "from-shell", "biến shell thắng .env");
assert.equal(target.GROQ_API_KEY, "k");
assert.deepEqual(added.sort(), ["GROQ_API_KEY", "VITE_X"]);

/* Định tuyến middleware. */
assert.equal(routeFor("/api/chat")?.prefix, "/api/chat");
assert.equal(routeFor("/api/premium/create")?.prefix, "/api/premium");
assert.equal(routeFor("/api/health")?.prefix, "/api/health");
assert.equal(routeFor("/api/health/extra"), null);
assert.equal(routeFor("/api/healthz"), null);
assert.equal(routeFor("/api/chatty"), null);
assert.equal(routeFor("/luyen-thpt"), null);

/* Vercel dùng chung một hàm nhưng từng đường dẫn vẫn phải giữ bộ kiểm tra riêng. */
const config: { rewrites: { source: string; destination: string }[] } =
  JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const board = config.rewrites.find(({ source }) => source === "/api/board-lean");
assert.ok(board);
assert.equal(board.destination, "/api/chat?do=board-lean");
const health = config.rewrites.find(({ source }) => source === "/api/health");
assert.ok(health);
assert.equal(health.destination, "/api/chat?do=health");
const api = createServer(chatEndpoint);
await new Promise<void>((resolve) => api.listen(0, "127.0.0.1", resolve));
try {
  const origin = `http://127.0.0.1:${(api.address() as AddressInfo).port}`;
  const post = (path: string, body = "{}", from = origin) => fetch(origin + path, {
    method: "POST", headers: { origin: from, "content-type": "application/json" }, body,
  });
  for (const [path, error] of [
    [board.source, "invalid"], [board.destination, "invalid"],
    ["/api/chat", "message"], ["/api/chat?do=check", "problem"],
  ] as const) {
    const response = await post(path);
    assert.equal(response.status, 400, path);
    assert.equal((await response.json() as { error: string }).error, error, path);
  }
  assert.equal((await post(board.destination, "{}", "https://example.org")).status, 403);
  assert.equal((await post(board.destination, "x".repeat(64 * 1024 + 1))).status, 413);

  /* Ảnh đề bài cỡ thật (khoảng 600 KB) đi qua bridge tới bước kiểm tra nội dung, không bị chặn 413. */
  const photo = "data:image/jpeg;base64," + "A".repeat(800_000);
  const withPhoto = await post("/api/chat", JSON.stringify({ messages: [], mode: "solve", image: photo }));
  assert.notEqual(withPhoto.status, 413, "ảnh khoảng 600 KB không bị chặn");
  assert.equal((await withPhoto.json() as { error: string }).error, "message");
  const largest = "data:image/jpeg;base64," + "A".repeat(MAX_IMAGE_CHARS - 40);
  assert.notEqual((await post("/api/chat", JSON.stringify({ messages: [], image: largest }))).status, 413, "ảnh lớn nhất trình duyệt gửi vẫn qua");
  assert.equal((await post("/api/chat", "x".repeat(CHAT_MAX_BYTES + 1))).status, 413, "vẫn chặn thân quá lớn");
} finally {
  await new Promise<void>((resolve) => api.close(() => resolve()));
}

console.log("bridge ok");
