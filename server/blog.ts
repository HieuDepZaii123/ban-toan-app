import { createHash, randomBytes, randomUUID } from "node:crypto";
import { pgQuota } from "./chat/limit.ts";
import { ensureSchema } from "./db/schema.ts";
import type { SqlClient } from "./db/sql.ts";
import { extra } from "../src/blog/readings.ts";

const seeds = ["xuc-xac", "so-le", "trung-vi", "leo-nui", "luat-72", "hang-rao",
  "pizza", "toc-do", "sinh-nhat", "so-chin", "day-quanh-dat",
  "hop-va-giao", "boi-chung-nho-nhat", "to-hop-chinh-hop", "ky-vong", "tuong-quan", "tich-phan-la-gi",
  "diem-phan-tram", "vecto-do-dich-chuyen", "logarit-la-gi", "doc-lap-xung-khac", "do-lech-chuan", "phan-vi-du",
  "bien-va-an", "ham-so-la-gi", "tri-tuyet-doi", "can-va-du", "gioi-han-la-gi", "dao-ham-la-gi",
  "xet-nghiem-bayes", "gap-giay-mat-trang", "backtest-trend-dao-chieu",
  // Bài viết có sẵn trong src/blog/readings.ts cũng có khung trò chuyện riêng.
  ...extra.map((r) => r.id)];
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const clean = (s: unknown) => (typeof s === "string" ? s.trim() : "");
/** Cookie có thể bị xóa, nên còn chặn đăng hàng loạt theo địa chỉ mạng (chỉ lưu mã băm). */
export const BLOG_LIMIT = { windowMs: 3_600_000, max: 60 };

const clientKey = (req: Request) =>
  "blog:" +
  hash(
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip")?.trim() ||
      "local",
  ).slice(0, 32);

export function blogApi(db: SqlClient) {
  const quota = pgQuota(db);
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
    await ensureSchema(db);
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
    if (!(await quota.claim([{ key: clientKey(req), ...BLOG_LIMIT }], now)).ok) return fail(429);
    const newId = randomUUID();
    const parent = thread && !seeds.includes(thread) ? thread : null;
    await db.query(
      "INSERT INTO bt_blog (id,thread,target,title,body,owner_key,stamp,post_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
      [newId, thread, target, title, body, owner, now, parent],
    );
    return send({ id: newId }, 201);
  };
}
