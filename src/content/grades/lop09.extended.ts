/** Lớp 9 đầy đủ: bài sinh từ content-rust (lop09.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop09 as source } from "./lop09.ts";
import { lop9DaGiacDeu, trucCanMau, viTriDuongThangDuongTron, viTriHaiDuongTron } from "./lopNew09.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook, GradeChapter } from "./types.ts";

/** Bài mới xen vào đúng chỗ trong chương đã có. */
function themBaiMoi(chapter: GradeChapter): GradeChapter {
  if (chapter.id === "can") return { ...chapter, lessons: [...chapter.lessons, trucCanMau] };
  if (chapter.id !== "tron") return chapter;
  // Vị trí tương đối đứng trước tiếp tuyến, hai đường tròn đứng ngay sau tiếp tuyến.
  return {
    ...chapter,
    lessons: chapter.lessons.flatMap((lesson) => lesson.id === "tiep-tuyen"
      ? [viTriDuongThangDuongTron, lesson, viTriHaiDuongTron]
      : [lesson]),
  };
}

export const lop09: GradeBook = themChuong(
  { ...source, chapters: source.chapters.map(themBaiMoi) }, lop9DaGiacDeu, "tron");
