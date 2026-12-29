import type { Lang } from "./math.ts";

/** What Bàn Toán keeps in this browser, grouped so a learner can see it at a glance. */
export type DataGroup = "study" | "chat" | "premium" | "device" | "prefs";

export const DATA_GROUPS: readonly DataGroup[] = ["study", "chat", "premium", "device", "prefs"];

export type GroupSummary = { group: DataGroup; items: number; bytes: number };

const STUDY = /^(ban-toan|ban-toan-(progress|grade-done|misses|review-v\d+|warmup-v\d+|daily|thi2025-v\d+|thpt-v\d+|lop-practice-v\d+|checks|geo-quiz|shared-drill|drill-at|learn-v\d+|room|discover|soan-v\d+|calc-history|calc-registers|calc-ans|calc-plot)|ban-toan\.recall\.v\d+|ban-toan:ke-toan:books|bt-(notes-pad|today-plan|curve))$/;
const CHAT = /^ban-toan-chat/;
const PREMIUM = /^(ban-toan-(license|premium.*|aff-.*|ref.*)|bt-access-token)$/;
const DEVICE = /^ban-toan-(device|drill-id|visitor)$/;

export function groupOf(key: string): DataGroup | null {
  if (!key.startsWith("ban-toan") && !key.startsWith("bt-")) return null;
  if (CHAT.test(key)) return "chat";
  if (PREMIUM.test(key)) return "premium";
  if (DEVICE.test(key)) return "device";
  if (STUDY.test(key)) return "study";
  return "prefs";
}

/** Sizes count UTF-16 code units of key and value, as browsers do toward the storage quota. */
export function summarizeDeviceData(storage: Pick<Storage, "length" | "key" | "getItem">): GroupSummary[] {
  const totals = new Map<DataGroup, GroupSummary>();
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key === null) continue;
    const group = groupOf(key);
    if (!group) continue;
    const value = storage.getItem(key) ?? "";
    const row = totals.get(group) ?? { group, items: 0, bytes: 0 };
    row.items += 1;
    row.bytes += (key.length + value.length) * 2;
    totals.set(group, row);
  }
  return DATA_GROUPS.flatMap((group) => {
    const row = totals.get(group);
    return row ? [row] : [];
  });
}

export function formatSize(bytes: number, lang: Lang): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  const text = kb < 10 ? kb.toFixed(1) : String(Math.round(kb));
  return `${lang === "vi" ? text.replace(".", ",") : text} KB`;
}
