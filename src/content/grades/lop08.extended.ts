/** Lớp 8 đầy đủ: bài sinh từ content-rust (lop08.ts) và các chương bổ sung chuyển từ PR #29. */
import { lop08 as source } from "./lop08.ts";
import { lop8DaThuc, lop8DongDang, lop8DuLieu, lop8PhanThuc, lop8TuGiacDacBiet } from "./lopNew08.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";

const sau: [Parameters<typeof themChuong>[1], string][] = [
  [lop8PhanThuc, "dang-thuc"],
  [lop8DongDang, "tam-giac"],
  [lop8TuGiacDacBiet, "tu-giac"],
  [lop8DuLieu, "tu-giac-dac-biet-8"],
];

// Đơn thức và đa thức nhiều biến mở đầu sách, trước các hằng đẳng thức.
export const lop08: GradeBook = sau.reduce(
  (book, [chapter, afterId]) => themChuong(book, chapter, afterId),
  { ...source, chapters: [lop8DaThuc, ...source.chapters] },
);
