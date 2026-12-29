import type { SupabaseClient } from "@supabase/supabase-js";
import { deviceId } from "./device.ts";
import { drillSyncOn } from "./drillSync.ts";

const url = import.meta.env.VITE_SUPABASE_URL || "https://npohzccvejgonxvoaibc.supabase.co";
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5wb2h6Y2N2ZWpnb254dm9haWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4ODY0ODksImV4cCI6MjEwOTQ2MjQ4OX0.66JH_ZJJsg5ZXsUmzSp0ucHZ_XsIL4tpypjnE9s3vKE";

/**
 * Client công khai, chỉ khóa anon; khóa quản trị không được vào bundle này.
 * SDK (~210 KB) chỉ tải ở lần ghi đầu tiên, nên mở trang Đề luyện không phải chờ nó.
 */
let client: Promise<SupabaseClient> | null = null;
function supabase(): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) => createClient(url, anonKey));
  return client;
}

/** Ghi tiến độ luyện nếu bảng anon cho phép. Lỗi mạng hay lỗi tải SDK không chặn bài. */
export function mirrorDrill(picks: Record<string, number>, index: number): void {
  // The learner can keep shared-drill picks on this device only (Chính sách › Dữ liệu của tôi).
  if (!drillSyncOn()) return;
  const id = deviceId();
  // With no per-browser ID there is no private row to update.
  if (!id) return;
  supabase()
    .then((db) => {
      // The learner may turn backup off while the SDK is loading.
      if (!drillSyncOn()) return;
      return db.from("ban_toan_drill").upsert({
        device_id: id,
        picks,
        at: index,
        updated_at: new Date().toISOString(),
      });
    })
    .then(() => undefined, () => undefined);
}
