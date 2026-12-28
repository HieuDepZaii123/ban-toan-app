/** /api/blog, chạy chung hàm /api/chat qua ?do=blog để giữ giới hạn 12 hàm của Vercel Hobby. */
import { blogApi } from "./blog.ts";
import { sharedClient } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";

export const BLOG_MAX_BYTES = 32 * 1024;

let handle: ReturnType<typeof blogApi> | undefined;

export const adaptBlog = nodeHandler(
  async (request) => {
    const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
    if (!url) return Response.json({ error: "unavailable" }, { status: 503 });
    return (handle ??= blogApi(sharedClient(url)))(request);
  },
  { name: "blog", maxBytes: BLOG_MAX_BYTES },
);
