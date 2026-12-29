/** Lớp 4 đầy đủ: bài sinh từ content-rust (lop04.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop04 as source } from "./lop04.ts";
import { lop4BieuThucChu, lop4ChiaHet, lop4KiemDem } from "./lopNew04.ts";
import { chenBai, themChuong } from "./lopNewShared.ts";
import { chiaHaiChuSo, congTruPhanSo, dienTich4, giayTheKi, nhanHaiChuSo, quyDong, tinhChat, tongHieu, yenTaTan } from "./lopThem04.ts";
import { binhHanhThoi4, lamTron4, noiBai, phanSoCuaSo4 } from "./lopMoi1_5.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Biểu đồ cột rời chương trung bình cộng để đứng cùng bài kiểm đếm.
const bieuDoCot = source.chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === "bieu-do-cot-4");
if (!bieuDoCot) throw new Error("Lớp 4 thiếu bài bieu-do-cot-4");

const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "thong-ke-4"
    ? { ...chapter, title: "Trung bình cộng", titleEn: "Averages", lessons: chapter.lessons.filter((lesson) => lesson !== bieuDoCot) }
    : chapter),
};

const duLieu = chuong("du-lieu-4", "Kiểm đếm và biểu đồ cột", [lop4KiemDem, bieuDoCot], "Tallies and bar charts");
const withData = themChuong(
  themChuong(themChuong(base, lop4ChiaHet, "lop-trieu"), lop4BieuThucChu, "chia-het-4"), duLieu, "goc-duong");

const phepTinh = chuong("bon-phep-tinh", "Bốn phép tính với số tự nhiên", [nhanHaiChuSo, chiaHaiChuSo, tinhChat, tongHieu], "The four operations on whole numbers");
const doLuong = chuong("do-luong-4", "Đo khối lượng, thời gian và diện tích", [yenTaTan, giayTheKi, dienTich4], "Measuring mass, time and area");
const withFractions = chenBai(chenBai(withData, quyDong, { after: "phan-bang" }), congTruPhanSo, { after: "quy-dong" });
const old: GradeBook = themChuong(themChuong(withFractions, phepTinh, "lop-trieu"), doLuong, "phan-so");

export const lop04: GradeBook = noiBai(old, [
  ["lop-trieu", lamTron4],
  ["goc-duong", binhHanhThoi4, ["Góc, hai đường thẳng, hình bình hành và hình thoi", "Angles, lines, parallelograms and rhombuses"]],
  ["kinh-te-4", phanSoCuaSo4],
]);
