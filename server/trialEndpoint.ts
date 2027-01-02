/** /api/trial, chạy chung hàm /api/chat qua ?do=trial để giữ giới hạn 12 hàm của Vercel Hobby. */
import { sharedClient } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";
import { payEnv } from "./pay/env.ts";
import { storeFor } from "./pay/store.ts";
import { pgQuota } from "./chat/limit.ts";
import { clientIp } from "./chat/handlers.ts";
import { supabaseVerifier } from "./account/account.ts";
import { supabasePublic } from "./accountEndpoint.ts";
import { TRIAL_MAX_BYTES, trialApi } from "./trial/trial.ts";

let handle: ReturnType<typeof trialApi> | undefined;

function integer(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export const adaptTrial = nodeHandler(
  async (request) => {
    const dbUrl = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
    // Không có database thì không giữ được lượt thử: trình duyệt ẩn nút dùng thử.
    if (!dbUrl) return Response.json({ ready: false, error: "unavailable" }, { status: 503 });
    if (!handle) {
      const db = sharedClient(dbUrl);
      const pub = supabasePublic(process.env);
      handle = trialApi(db, {
        now: Date.now,
        quota: pgQuota(db),
        networkDaily: integer(process.env.TRIAL_NETWORK_DAILY, 30),
        verify: supabaseVerifier(pub.url, pub.anonKey),
        store: () => storeFor(payEnv()),
        clientIp,
      });
    }
    return handle(request);
  },
  { name: "trial", maxBytes: TRIAL_MAX_BYTES },
);
