import { createHash, randomBytes, randomUUID } from "node:crypto";
import type { SqlQuery } from "./db/sql.ts";

const seeds = ["xuc-xac", "so-le", "trung-vi"];
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const clean = (s: unknown) => (typeof s === "string" ? s.trim() : "");
const schema = [
  "CREATE TABLE IF NOT EXISTS bt_blog (id text primary key, thread text NOT NULL, post_id text REFERENCES bt_blog(id) ON DELETE CASCADE, target text NOT NULL, title text NOT NULL, body text NOT NULL, owner_key text NOT NULL, stamp bigint NOT NULL, flagged boolean DEFAULT false)",
  "CREATE INDEX IF NOT EXISTS bt_blog_thread ON bt_blog(thread, stamp DESC)",
  "CREATE INDEX IF NOT EXISTS bt_blog_owner ON bt_blog(owner_key, stamp DESC)",
];

export function blogApi(db: SqlQuery) {
  let ready: Promise<void> | undefined;
  async function init() {
    for (const sql of schema) await db.query(sql);
  }
  return async (req: Request) => {
    const url = new URL(req.url);
    const token = /(?:^|;\s*)bt_blog=([a-f0-9]{64})(?:;|$)/.exec(req.headers.get("cookie") ?? "")?.[1];
    const key = token ?? randomBytes(32).toString("hex");
    const owner = hash(key);
    const headers = new Headers({ "Cache-Control": "private, no-store" });
    if (!token)
      headers.set(
        "Set-Cookie",
        "bt_blog=" +
          key +
          "; Path=/api/blog; HttpOnly; SameSite=Strict; Max-Age=31536000" +
          (url.protocol === "https:" ? "; Secure" : ""),
      );
    const send = (data: unknown, status = 200) => Response.json(data, { status, headers });
    const fail = (code: number) => send({ error: code }, code);
    if (req.method !== "GET" && req.method !== "POST") return fail(405);
    if (
      req.method === "POST" &&
      (!token ||
        req.headers.get("origin") !== url.origin ||
        req.headers.get("content-type") !== "application/json")
    )
      return fail(403);
    await (ready ??= init().catch((e) => {
      ready = undefined;
      throw e;
    }));
    const thread = url.searchParams.get("id") ?? "";
    const exists = async (id: string, parent: string) =>
      (await db.query("SELECT id FROM bt_blog WHERE id=$1 AND thread=$2", [id, parent])).rows.length > 0;
    if (thread && !seeds.includes(thread) && (thread.length > 40 || !(await exists(thread, ""))))
      return fail(404);
    if (req.method === "GET") {
      const fields = "id,thread,target,title,body,stamp,owner_key=$1 AS mine,left(owner_key,8) AS author";
      const post =
        thread && !seeds.includes(thread)
          ? (await db.query("SELECT " + fields + " FROM bt_blog WHERE id=$2 AND thread='' ", [owner, thread]))
              .rows[0]
          : null;
      const limit = 30;
      const cursor = url.searchParams.get("before") || null;
      if (cursor && !/^\d{1,15}:[a-f0-9-]{36}$/.test(cursor)) return fail(400);
      const before = cursor ? " AND (stamp,id)<($3,$4)" : "";
      const items = await db.query(
        "SELECT " +
          fields +
          " FROM bt_blog WHERE thread=$2" +
          before +
          " ORDER BY stamp DESC,id DESC LIMIT 31",
        [owner, thread, ...(cursor?.split(":") ?? [])],
      );
      return send({
        post,
        items: items.rows.slice(0, limit),
        more: items.rows.length > limit,
        me: owner.slice(0, 8),
      });
    }
    const data = await req.json().catch(() => null);
    if (!data || typeof data !== "object") return fail(400);
    const id = clean(data.id);
    if (data.action === "report") {
      await db.query("UPDATE bt_blog SET flagged=true WHERE id=$1 AND thread=$2", [id, thread]);
      return send({ ok: true });
    }
    if (data.action === "remove") {
      const removed = await db.query(
        "DELETE FROM bt_blog WHERE id=$1 AND owner_key=$2 AND thread=$3 RETURNING id",
        [id, owner, thread],
      );
      if (!removed.rows.length) return fail(403);
      return send({ ok: true });
    }
    const body = clean(data.body),
      title = thread ? "" : clean(data.title),
      target = clean(data.target);
    if (
      data.action !== "publish" ||
      (!thread && !title) ||
      title.length > 120 ||
      !body ||
      body.length > (thread ? 1200 : 6000) ||
      (target && (!thread || !(await exists(target, thread))))
    )
      return fail(400);
    const now = Date.now();
    const recent = await db.query("SELECT id FROM bt_blog WHERE owner_key=$1 AND stamp>$2 LIMIT 12", [
      owner,
      now - 60000,
    ]);
    if (recent.rows.length >= 12) return fail(429);
    const newId = randomUUID();
    const parent = thread && !seeds.includes(thread) ? thread : null;
    await db.query(
      "INSERT INTO bt_blog (id,thread,target,title,body,owner_key,stamp,post_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
      [newId, thread, target, title, body, owner, now, parent],
    );
    return send({ id: newId }, 201);
  };
}
