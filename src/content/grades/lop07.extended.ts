/** Lớp 7 đầy đủ: bài sinh từ content-rust (lop07.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop07 as source } from "./lop07.ts";
import { lop7DongQuy, lop7PhepTinhDaThuc, lop7QuanHeTamGiac, thuThap } from "./lopNew07.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";

// Thu thập dữ liệu đứng trước các bài đọc biểu đồ.
const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "thong-ke"
    ? { ...chapter, lessons: [thuThap, ...chapter.lessons] }
    : chapter),
};

export const lop07: GradeBook = themChuong(
  themChuong(themChuong(base, lop7PhepTinhDaThuc, "dai-so"), lop7QuanHeTamGiac, "tam-giac"), lop7DongQuy, "quan-he-tam-giac-7");
