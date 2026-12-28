import type { Lang } from "./math.ts";

// Labels and result types for site search. Kept apart from the search index (search.ts), which
// holds every lesson's text, so the header's search button can load the index only when used.
export const SEARCH_GROUPS = [
  { kind: "topic", vi: "Chuyên đề", en: "Topics" },
  { kind: "simulation", vi: "Mô phỏng", en: "Simulations" },
  { kind: "formula", vi: "Công thức", en: "Formulas" },
  { kind: "lesson", vi: "Bài học theo lớp", en: "Grade lessons" },
  { kind: "method", vi: "Phương pháp giải", en: "Methods" },
  { kind: "science", vi: "Khoa học", en: "Science" },
  { kind: "page", vi: "Trang", en: "Pages" },
] as const;

export type SearchKind = (typeof SEARCH_GROUPS)[number]["kind"];

export const SEARCH_SUGGESTIONS = [
  { vi: "Đạo hàm", en: "Derivative" },
  { vi: "Tích phân", en: "Integral" },
  { vi: "Xác suất", en: "Probability" },
  { vi: "Thống kê", en: "Statistics" },
  { vi: "Cauchy", en: "Cauchy" },
] as const;

export type SearchResult = {
  id: string;
  kind: SearchKind;
  title: string;
  titleEn?: string;
  detail: string;
  detailEn?: string;
  href: string;
  score: number;
};

export function groupLabel(kind: SearchKind, lang: Lang): string {
  const group = SEARCH_GROUPS.find((item) => item.kind === kind);
  return group ? (lang === "en" ? group.en : group.vi) : kind;
}

export function resultTitle(result: Pick<SearchResult, "title" | "titleEn">, lang: Lang): string {
  return lang === "en" ? result.titleEn ?? result.title : result.title;
}

export function resultDetail(result: Pick<SearchResult, "detail" | "detailEn">, lang: Lang): string {
  return lang === "en" ? result.detailEn ?? result.detail : result.detail;
}
