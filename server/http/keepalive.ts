import { timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { sharedClient, type SqlQuery } from "../db/sql.ts";

/**
 * Keeps the Supabase project awake. Supabase's Free plan pauses a project after about a week
 * without database activity, and a paused project made the main deploys fail on Dec 24, 2026.
 * A daily Vercel Cron (vercel.json "crons") calls GET /api/keepalive, which runs one cheap query.
 *
 * If CRON_SECRET is set in the project's environment, Vercel sends it as
 * `Authorization: Bearer <CRON_SECRET>` and any other caller gets 401. Without it the route
 * still only runs `select 1`, through the same small shared pool as the rest of the API.
 * The response never carries database, environment or error details.
 */
export type KeepaliveDeps = {
  env?: NodeJS.ProcessEnv;
  /** Test hook. Production opens the shared Postgres pool from DATABASE_URL or POSTGRES_URL. */
  db?: (connectionString: string) => SqlQuery;
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};

function send(res: ServerResponse, status: number, body: Record<string, string>, extra: Record<string, string> = {}): void {
  res.writeHead(status, { ...HEADERS, ...extra });
  res.end(JSON.stringify(body));
}

function authorized(header: string | undefined, secret: string): boolean {
  if (!secret) return true;
  const given = Buffer.from(header ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function keepaliveHandler(req: IncomingMessage, res: ServerResponse, deps: KeepaliveDeps = {}): Promise<void> {
  const env = deps.env ?? process.env;
  if ((req.method ?? "GET") !== "GET") {
    send(res, 405, { error: "method_not_allowed" }, { Allow: "GET" });
    return;
  }
  if (!authorized(req.headers.authorization, env.CRON_SECRET?.trim() ?? "")) {
    send(res, 401, { error: "unauthorized" });
    return;
  }
  const url = env.DATABASE_URL?.trim() || env.POSTGRES_URL?.trim() || "";
  if (!url) {
    console.error("[keepalive] no DATABASE_URL or POSTGRES_URL");
    send(res, 503, { status: "unavailable" });
    return;
  }
  try {
    await (deps.db ?? sharedClient)(url).query("select 1 as ok");
    send(res, 200, { status: "ok" });
  } catch (error) {
    console.error("[keepalive] query failed:", (error as { code?: string }).code ?? "unknown");
    send(res, 503, { status: "unavailable" });
  }
}
