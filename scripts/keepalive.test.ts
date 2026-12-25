import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import chatEndpoint from "../api/chat.ts";
import type { SqlQuery } from "../server/db/sql.ts";
import { keepaliveHandler, type KeepaliveDeps } from "../server/http/keepalive.ts";

const queries: { url: string; text: string }[] = [];
let fail = false;
const db = (url: string): SqlQuery => ({
  async query(text) {
    queries.push({ url, text });
    if (fail) throw Object.assign(new Error("connection refused postgres://user:pw@host"), { code: "ECONNREFUSED" });
    return { rows: [], rowCount: 1 } as never;
  },
});

let deps: KeepaliveDeps = {};
const server = createServer((req: IncomingMessage, res: ServerResponse) => void keepaliveHandler(req, res, deps));
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/keepalive`;

try {
  // No secret configured: one cheap query on the app's Postgres URL.
  deps = { env: { POSTGRES_URL: "postgres://pooler/db" }, db };
  let response = await fetch(base);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { status: "ok" });
  assert.deepEqual(queries, [{ url: "postgres://pooler/db", text: "select 1 as ok" }]);

  // DATABASE_URL wins over POSTGRES_URL, as in the rest of the API.
  deps = { env: { DATABASE_URL: "postgres://primary/db", POSTGRES_URL: "postgres://pooler/db" }, db };
  await fetch(base);
  assert.equal(queries.at(-1)?.url, "postgres://primary/db");

  // With CRON_SECRET only Vercel's bearer header passes.
  deps = { env: { POSTGRES_URL: "postgres://pooler/db", CRON_SECRET: "a-long-random-cron-secret" }, db };
  const before = queries.length;
  for (const authorization of [undefined, "Bearer wrong", "a-long-random-cron-secret", "Bearer a-long-random-cron-secre"]) {
    response = await fetch(base, { headers: authorization ? { authorization } : {} });
    assert.equal(response.status, 401, String(authorization));
  }
  assert.equal(queries.length, before, "no query before auth");
  response = await fetch(base, { headers: { authorization: "Bearer a-long-random-cron-secret" } });
  assert.equal(response.status, 200);

  // Only GET.
  for (const method of ["POST", "PUT", "DELETE", "HEAD"]) {
    response = await fetch(base, { method });
    assert.equal(response.status, 405, method);
  }

  // Missing database or failed query: 503 without details.
  deps = { env: {}, db };
  response = await fetch(base);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { status: "unavailable" });
  fail = true;
  deps = { env: { POSTGRES_URL: "postgres://pooler/db" }, db };
  const errors: unknown[][] = [];
  const log = console.error;
  console.error = (...args: unknown[]) => void errors.push(args);
  try {
    response = await fetch(base);
  } finally {
    console.error = log;
  }
  assert.equal(response.status, 503);
  const text = await response.text();
  assert.equal(text, JSON.stringify({ status: "unavailable" }));
  assert.ok(!JSON.stringify(errors).includes("pw@host"), "log carries no connection string");
} finally {
  await new Promise<void>((resolve) => server.close(() => resolve()));
}

/* The shared API function dispatches both paths before reading a body. */
const dispatch = createServer((req, res) => void chatEndpoint(req, res));
await new Promise<void>((resolve) => dispatch.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${(dispatch.address() as AddressInfo).port}`;
const saved = { DATABASE_URL: process.env.DATABASE_URL, POSTGRES_URL: process.env.POSTGRES_URL, CRON_SECRET: process.env.CRON_SECRET };
delete process.env.DATABASE_URL;
delete process.env.POSTGRES_URL;
process.env.CRON_SECRET = "a-long-random-cron-secret";
try {
  for (const path of ["/api/keepalive", "/api/chat?do=keepalive"]) {
    assert.equal((await fetch(origin + path)).status, 401, path);
  }
} finally {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
  await new Promise<void>((resolve) => dispatch.close(() => resolve()));
}

/* vercel.json: a daily cron (Hobby allows once a day) on the rewritten path. */
const config: { crons: { path: string; schedule: string }[]; rewrites: { source: string; destination: string }[] } =
  JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
assert.deepEqual(config.crons, [{ path: "/api/keepalive", schedule: "0 3 * * *" }]);
assert.equal(config.rewrites.find(({ source }) => source === "/api/keepalive")?.destination, "/api/chat?do=keepalive");

console.log("keepalive ok");
