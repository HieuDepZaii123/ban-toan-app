import type { Lang } from "./math.ts";

export function t(lang: Lang, vi: string, en: string): string {
  return lang === "en" ? en : vi;
}

/** Search ignores diacritics, so "dao ham" finds "Đạo hàm". */
export function fold(input: string): string {
  return input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

/** Split a query into folded words; punctuation never breaks a search. */
export function searchTerms(query: string): string[] {
  return fold(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/** Every word must appear somewhere in the haystack, in any order. */
export function matchesTerms(haystack: string, terms: string[]): boolean {
  if (terms.length === 0) return true;
  const hay = fold(haystack);
  return terms.every((term) => hay.includes(term));
}
