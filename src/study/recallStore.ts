// The saved review plan, kept apart from Recall.tsx so the homepage list can read it
// without loading KaTeX.
export type Page = { path: string; title: string; titleEn?: string };
export type Entry = Page & { due: number; note: string };
export const RECALL_KEY = "ban-toan.recall.v1";

export function read(): Entry[] {
  try {
    const rows = JSON.parse(localStorage.getItem(RECALL_KEY) ?? "[]");
    return Array.isArray(rows) ? rows.filter(r => r && typeof r.path === "string" &&
      /^\/(t|kien-thuc\/\d+)\/[\w-]+$/.test(r.path) && typeof r.title === "string" &&
      (!r.titleEn || typeof r.titleEn === "string") && typeof r.note === "string" &&
      Number.isFinite(r.due) && Number.isFinite(new Date(r.due).getTime())) : [];
  } catch { return []; }
}

export function dateLabel(due: number, en: boolean) {
  return new Date(due).toLocaleDateString(en ? "en-GB" : "vi-VN", { day: "numeric", month: "short", year: "numeric" });
}
