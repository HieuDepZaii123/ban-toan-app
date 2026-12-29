/** /api/learn, chạy chung hàm /api/chat qua ?do=learn để giữ giới hạn 12 hàm của Vercel Hobby. */
import { sharedClient } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";
import { LEARN_MAX_BYTES, learnApi } from "./learn/learn.ts";

let handle: ReturnType<typeof learnApi> | undefined;

export const adaptLearn = nodeHandler(
  async (request) => {
    const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
    // Chưa có database thì nhận rồi bỏ, để trình duyệt không giữ hộp thư đi mãi.
    if (!url) return Response.json({ ok: true, saved: 0 }, { status: 202 });
    return (handle ??= learnApi(sharedClient(url), { now: Date.now }))(request);
  },
  { name: "learn", maxBytes: LEARN_MAX_BYTES },
);
