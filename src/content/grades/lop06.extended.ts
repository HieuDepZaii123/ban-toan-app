/** Lớp 6 đầy đủ: bài sinh từ content-rust (lop06.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop06 as source } from "./lop06.ts";
import { lop6DoiXungTam, lop6HinhPhang, lop6TapHop } from "./lopNew06.ts";
import { chenBai, themChuong } from "./lopNewShared.ts";
import { congTruPhanSo6, nhanChiaPhanSo6, tinhNhanh } from "./lopThem06.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { timSoBietPhan6, uclnBcnnThucTe6 } from "./lopMoi6_9.ts";
import type { GradeBook, GradeChapter } from "./types.ts";

const hinhPhang: GradeChapter = {
  ...lop6HinhPhang,
  title: "Các hình phẳng thường gặp và đối xứng tâm",
  titleEn: "Common plane shapes and central symmetry",
  lessons: [...lop6HinhPhang.lessons, lop6DoiXungTam],
};

const withShapes = themChuong(source, hinhPhang, "ti-so-pt");
const withOperations = chenBai(chenBai(chenBai(withShapes, tinhNhanh, { after: "thu-tu-tinh" }),
  congTruPhanSo6, { after: "phan-am" }), nhanChiaPhanSo6, { after: "cong-tru-phan-so-6" });

// Tập hợp mở đầu lớp 6 vì các bài sau dùng kí hiệu tập hợp.
const old: GradeBook = {
  ...withOperations,
  chapters: [lop6TapHop, ...withOperations.chapters.map((chapter) => chapter.id === "phan-so"
    ? { ...chapter, title: "Phân số và hỗn số", titleEn: "Fractions and mixed numbers" }
    : chapter)],
};

export const lop06: GradeBook = noiBai(old, [
  ["chia-het", uclnBcnnThucTe6],
  ["ti-so-pt", timSoBietPhan6, ["Tỉ số phần trăm và bài toán tìm một số", "Percentages and finding a number from its fraction"]],
]);
