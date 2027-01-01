import type { FinanceLang } from "./cashflow.ts";

const amounts: Record<FinanceLang, Intl.NumberFormat> = {
  vi: new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }),
};
const percents: Record<FinanceLang, Intl.NumberFormat> = {
  vi: new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }),
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }),
};

export const fmtAmount = (lang: FinanceLang, value: number): string => amounts[lang].format(value || 0);
export const fmtDelta = (lang: FinanceLang, value: number): string => `${value > 0 ? "+" : ""}${fmtAmount(lang, value)}`;
export const fmtShare = (lang: FinanceLang, ratio: number): string => `${percents[lang].format(ratio * 100 || 0)}%`;
export const fmtFixed = (lang: FinanceLang, value: number): string => percents[lang].format(value || 0);

/** Parses while the reader is still typing: a trailing "," or "." is not yet an error. */
export function liveParse(text: string, parse: (value: string) => number): number {
  const trimmed = text.trim();
  return parse(/[.,]$/.test(trimmed) ? trimmed.slice(0, -1) : trimmed);
}
