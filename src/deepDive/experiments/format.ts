import { fmt } from "../../lib/format.ts";
import type { Lang } from "../../lib/math.ts";

/** Comma in Vietnamese, point in English, with a true minus sign in both. */
export function num(value: number, lang: Lang, digits = 2): string {
  const text = fmt(value, digits);
  return lang === "en" ? text.replace(",", ".") : text;
}

/** A number for use inside $...$: TeX minus, and a decimal comma with no extra space. */
export function tex(value: number, lang: Lang, digits = 2): string {
  return num(value, lang, digits).replace("−", "-").replace(",", "{,}");
}

/** Whole numbers with thousands separators. */
export function big(value: number, lang: Lang): string {
  return Math.round(value).toLocaleString(lang === "en" ? "en-US" : "vi-VN");
}
