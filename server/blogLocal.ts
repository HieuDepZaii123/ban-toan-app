/** Blog cho máy chạy dev: PGlite ngoài thư mục web, tách hẳn khỏi dữ liệu thật. */
import { homedir } from "node:os";
import { join } from "node:path";
import { blogApi } from "./blog.ts";
import { BLOG_MAX_BYTES } from "./blogEndpoint.ts";
import type { SqlClient, SqlQuery } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";

async function connect() {
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite(process.env.BLOG_LOCAL_DIR || join(homedir(), ".ban-toan-blog"), {
    parsers: { 20: (value: string) => Number(value) },
  });
  const wrap = (target: Pick<typeof db, "query">): SqlQuery => ({
    async query<T>(sql: string, params?: readonly unknown[]) {
      const r = await target.query<T>(sql, params?.slice());
      return { rows: r.rows, rowCount: r.affectedRows ?? r.rows.length };
    },
  });
  const client: SqlClient = {
    ...wrap(db),
    transaction: (fn) => db.transaction((tx) => fn(wrap(tx))),
    close: () => db.close(),
  };
  return blogApi(client);
}

let pending: ReturnType<typeof connect> | undefined;
export const localBlog = nodeHandler(async (request) => (await (pending ??= connect()))(request), {
  name: "blog",
  maxBytes: BLOG_MAX_BYTES,
});
