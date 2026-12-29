/** /api/usage, chạy chung hàm /api/chat qua ?do=usage để giữ giới hạn 12 hàm của Vercel Hobby. */
import { sharedClient } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";
import { payEnv } from "./pay/env.ts";
import { USAGE_MAX_BYTES, usageApi } from "./usage/usage.ts";

let handle: ReturnType<typeof usageApi> | undefined;

export const adaptUsage = nodeHandler(
  async (request) => {
    const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
    // Chưa có database thì nhận rồi bỏ, để trình duyệt không thử lại mãi.
    if (!url) return Response.json({ ok: true, saved: 0 }, { status: 202 });
    return (handle ??= usageApi(sharedClient(url), { now: Date.now, adminToken: payEnv().adminToken }))(request);
  },
  { name: "usage", maxBytes: USAGE_MAX_BYTES },
);
