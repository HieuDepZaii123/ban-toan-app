import { t } from "../lib/text.ts";
import type { Level } from "./mastery.ts";

export function levelText(level: Level, lang: "vi" | "en"): string {
  return {
    new: t(lang, "Chưa làm", "Not started"),
    learning: t(lang, "Đang học", "Learning"),
    close: t(lang, "Cần thêm bằng chứng", "More evidence needed"),
    mastered: t(lang, "Đủ luyện tập · chưa xác nhận vận dụng", "Practice-ready · transfer not verified"),
  }[level];
}
