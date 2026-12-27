/** Lớp 5 đầy đủ: bài sinh từ content-rust (lop05.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop05 as source } from "./lop05.ts";
import { lop5HinhKhoi, lop5KhaiNiemThapPhan } from "./lopNew05.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";

// Khái niệm và hàng của số thập phân đứng trước phép nhân và làm tròn.
const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "thap-phan"
    ? { ...chapter, lessons: [...lop5KhaiNiemThapPhan, ...chapter.lessons] }
    : chapter),
};

export const lop05: GradeBook = themChuong(base, lop5HinhKhoi, "the-tich");
