import type { InterfaceLanguage } from "../ui/interfaceLanguage.ts";
export type FinanceLanguage = InterfaceLanguage;
import frDict from "./finance-fr.json";
import jaDict from "./finance-ja.json";

export function financeText(lang: FinanceLanguage) {
  const dict: Record<string, string> = lang === "fr" ? frDict : jaDict;
  return (vi: string, en: string, fr?: string, ja?: string): string => {
    if (lang === "vi") return vi;
    if (lang === "en") return en;
    const lot = /^Lot (\d+):/.exec(en);
    const key = lot ? en.replace(/^Lot \d+:/, "Lot {i}:") : en;
    const translated = (lang === "fr" ? fr : ja) ?? dict?.[key] ?? en;
    return lot ? translated.replace("{i}", lot[1]!) : translated;
  };
}
