/** Lớp 6 đầy đủ: bài sinh từ content-rust (lop06.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop06 as source } from "./lop06.ts";
import { lop6DoiXungTam, lop6HinhPhang, lop6TapHop } from "./lopNew06.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook, GradeChapter } from "./types.ts";

const hinhPhang: GradeChapter = {
  ...lop6HinhPhang,
  title: "Các hình phẳng thường gặp và đối xứng tâm",
  titleEn: "Common plane shapes and central symmetry",
  lessons: [...lop6HinhPhang.lessons, lop6DoiXungTam],
};

// Tập hợp mở đầu lớp 6 vì các bài sau dùng kí hiệu tập hợp.
const book = themChuong(source, hinhPhang, "ti-so-pt");
export const lop06: GradeBook = { ...book, chapters: [lop6TapHop, ...book.chapters] };
