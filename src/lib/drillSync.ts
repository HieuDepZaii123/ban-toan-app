/**
 * Gửi bản sao đáp án của trang Luyện chung (/luyen) lên Supabase. Mặc định TẮT: không có gì rời máy
 * cho tới khi người học tự bật ở trang Chính sách. Trình duyệt bật Do Not Track hoặc Global Privacy
 * Control thì không gửi dù đã bật. Thư viện Supabase chỉ tải khi thật sự gửi.
 */
export const DRILL_SYNC_KEY = "ban-toan-drill-sync";

export function drillSyncBlocked(): boolean {
  const nav = typeof navigator === "undefined" ? undefined : (navigator as Navigator & { globalPrivacyControl?: boolean });
  return nav?.doNotTrack === "1" || nav?.globalPrivacyControl === true;
}

export function drillSyncOn(): boolean {
  try {
    return localStorage.getItem(DRILL_SYNC_KEY) === "on" && !drillSyncBlocked();
  } catch {
    return false;
  }
}

export function setDrillSync(on: boolean): void {
  try {
    if (on) localStorage.setItem(DRILL_SYNC_KEY, "on");
    else localStorage.removeItem(DRILL_SYNC_KEY);
  } catch {
    /* storage blocked: drillSyncOn() already reads that as off */
  }
}

export function syncDrill(picks: Record<string, number>, index: number): void {
  if (!drillSyncOn()) return;
  void import("./supabase.ts").then((mod) => mod.mirrorDrill(picks, index)).catch(() => undefined);
}
