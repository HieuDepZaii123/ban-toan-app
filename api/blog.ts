import { nodeHandler } from "../server/http/bridge.ts";
import { pgClient } from "../server/db/sql.ts";
import { blogApi } from "../server/blog.ts";

let handle: ReturnType<typeof blogApi> | undefined;
export default nodeHandler(
  async (request) => {
    const url = process.env.BLOG_DATABASE_URL || process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) return Response.json({ error: "unavailable" }, { status: 503 });
    return (handle ??= blogApi(pgClient(url)))(request);
  },
  { name: "blog", maxBytes: 32768 },
);
