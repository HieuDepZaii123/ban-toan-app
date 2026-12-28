import { homedir } from "node:os";
import { join } from "node:path";
import { nodeHandler } from "./http/bridge.ts";
import { blogApi } from "./blog.ts";
import type { SqlQuery } from "./db/sql.ts";

// Keep local discussions outside the Vite web root and separate from production.
async function connect() {
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite(process.env.BLOG_LOCAL_DIR || join(homedir(), ".ban-toan-blog"));
  const store: SqlQuery = {
    async query<T>(sql: string, params?: readonly unknown[]) {
      const r = await db.query<T>(sql, params?.slice());
      return { rows: r.rows, rowCount: r.affectedRows ?? r.rows.length };
    },
  };
  return blogApi(store);
}
let pending: ReturnType<typeof connect> | undefined;
export const localBlog = nodeHandler(async (req) => (await (pending ??= connect()))(req), {
  name: "blog",
  maxBytes: 32768,
});
