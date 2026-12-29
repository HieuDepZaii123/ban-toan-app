import { t } from "../lib/text.ts";
import type { Level } from "./mastery.ts";

export function levelText(level: Level, lang: "vi" | "en"): string {
  return {
    new: t(lang, "Chưa làm", "Not started"),
    learning: t(lang, "Đang học", "Learning"),
    close: t(lang, "Gần vững", "Almost there"),
    mastered: t(lang, "Vững", "Mastered"),
  }[level];
}
