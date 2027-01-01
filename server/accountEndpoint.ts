/** /api/account, chạy chung hàm /api/chat qua ?do=account để giữ giới hạn 12 hàm của Vercel Hobby. */
import { sharedClient } from "./db/sql.ts";
import { nodeHandler } from "./http/bridge.ts";
import { payEnv } from "./pay/env.ts";
import { storeFor } from "./pay/store.ts";
import { ACCOUNT_MAX_BYTES, accountApi, supabaseVerifier } from "./account/account.ts";

let handle: ReturnType<typeof accountApi> | undefined;

/** Dự án Supabase của database (tích hợp Vercel đặt các biến này). Khóa anon là khóa công khai. */
export function supabasePublic(source: NodeJS.ProcessEnv): { url: string; anonKey: string } {
  const url = source.SUPABASE_URL?.trim() || source.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const anonKey = source.SUPABASE_ANON_KEY?.trim() || source.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
    || source.SUPABASE_PUBLISHABLE_KEY?.trim() || source.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() || "";
  return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url.replace(/\/$/, "")) ? { url: url.replace(/\/$/, ""), anonKey } : { url: "", anonKey: "" };
}

export const adaptAccount = nodeHandler(
  async (request) => {
    const dbUrl = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
    if (!dbUrl) return Response.json({ ready: false, error: "unavailable" }, { status: 503 });
    if (!handle) {
      const pub = supabasePublic(process.env);
      handle = accountApi(sharedClient(dbUrl), {
        now: Date.now,
        supabaseUrl: pub.url,
        supabaseAnonKey: pub.anonKey,
        verify: supabaseVerifier(pub.url, pub.anonKey),
        store: () => storeFor(payEnv()),
      });
    }
    return handle(request);
  },
  { name: "account", maxBytes: ACCOUNT_MAX_BYTES },
);
