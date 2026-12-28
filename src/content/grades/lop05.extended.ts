/** Lớp 5 đầy đủ: bài sinh từ content-rust (lop05.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop05 as source } from "./lop05.ts";
import { lop5HinhKhoi, lop5KhaiNiemThapPhan } from "./lopNew05.ts";
import { chenBai, themChuong } from "./lopNewShared.ts";
import { chiaThapPhan, chuyenDong2, congTruThapPhan, hieuTi, laiLo, tongTi } from "./lopThem05.ts";
import { donViTheTich5, hinhGhep5, nhanChiaThoiGian5, noiBai } from "./lopMoi1_5.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Bài làm tròn rời chương số thập phân để đứng sau phép chia.
const lamTron = source.chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === "lam-tron");
if (!lamTron) throw new Error("Lớp 5 thiếu bài lam-tron");

// Khái niệm và hàng của số thập phân đứng trước phép cộng, trừ và nhân.
const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "thap-phan"
    ? { ...chapter, lessons: [...lop5KhaiNiemThapPhan, congTruThapPhan, ...chapter.lessons.filter((lesson) => lesson !== lamTron)] }
    : chapter),
};

const chiaLamTron = chuong("chia-lam-tron", "Chia và làm tròn số thập phân", [chiaThapPhan, lamTron], "Dividing and rounding decimals");
const giaiToan = chuong("giai-toan-5", "Tìm hai số theo tổng, hiệu và tỉ số", [tongTi, hieuTi], "Two numbers from a sum, a difference and a ratio");
const withLessons = chenBai(chenBai(themChuong(base, lop5HinhKhoi, "the-tich"), chuyenDong2, { after: "chuyen-dong" }), laiLo, { after: "giam-gia" });
const old: GradeBook = themChuong(themChuong(withLessons, chiaLamTron, "thap-phan"), giaiToan, "ti-so");

export const lop05: GradeBook = noiBai(old, [
  ["dien-tich", hinhGhep5],
  ["the-tich", donViTheTich5, ["Thể tích và đơn vị đo thể tích", "Volume and units of volume"]],
  ["thoi-gian", nhanChiaThoiGian5],
]);
