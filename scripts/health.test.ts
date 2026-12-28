import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import chatEndpoint from "../api/chat.ts";
import { healthHandler } from "../server/http/health.ts";
import { routeFor } from "../server/pay/vitePlugin.ts";

const expected = { status: "ok", service: "ban-toan" };

const server = createServer((req, res) => {
  const path = new URL(req.url ?? "/", "http://localhost").pathname;
  if (path === "/api/health" || path === "/api/chat") {
    void chatEndpoint(req, res);
    return;
  }
  healthHandler(req, res);
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

try {
  for (const path of ["/api/health", "/api/chat?do=health", "/api/health?probe=1"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-type"), "application/json; charset=utf-8", path);
    assert.equal(response.headers.get("cache-control"), "no-store", path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(response.headers.get("referrer-policy"), "no-referrer", path);
    assert.equal(response.headers.get("x-frame-options"), "DENY", path);
    assert.deepEqual(await response.json(), expected, path);
  }

  const head = await fetch(`${base}/api/health`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("content-length"), String(Buffer.byteLength(JSON.stringify(expected))));
  assert.equal(await head.text(), "");

  for (const method of ["POST", "PUT", "DELETE"]) {
    const refused = await fetch(`${base}/api/health`, { method });
    assert.equal(refused.status, 405, method);
    assert.equal(refused.headers.get("allow"), "GET, HEAD", method);
    assert.equal(refused.headers.get("cache-control"), "no-store", method);
    const body = await refused.json() as Record<string, unknown>;
    assert.deepEqual(body, { error: "method_not_allowed" });
  }

  const text = JSON.stringify(expected);
  assert.ok(!text.includes("KEY") && !text.includes("TOKEN") && !text.includes("version"));
} finally {
  await new Promise<void>((resolve) => server.close(() => resolve()));
}

/* Middleware and Vercel rewrite must send /api/health to the same handler. */
assert.equal(routeFor("/api/health")?.prefix, "/api/health");
assert.equal(routeFor("/api/health?probe=1")?.prefix, "/api/health");
assert.equal(routeFor("/api/health/extra"), null);
assert.equal(routeFor("/api/healthz"), null);
assert.equal(routeFor("/api/chat")?.prefix, "/api/chat");
assert.equal(routeFor("/api/chat?do=check")?.prefix, "/api/chat");
assert.equal(routeFor("/api/chat?do=health")?.handle, healthHandler);
assert.equal(routeFor("/api/chat?x=1&do=health")?.handle, healthHandler);
assert.equal(routeFor("/api/chat?do=healthz")?.prefix, "/api/chat");
assert.equal(routeFor("/api/chat/extra?do=health")?.prefix, "/api/chat");

const config: { rewrites: { source: string; destination: string }[] } =
  JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const health = config.rewrites.find(({ source }) => source === "/api/health");
assert.ok(health);
assert.equal(health.destination, "/api/chat?do=health");

console.log("health ok");
