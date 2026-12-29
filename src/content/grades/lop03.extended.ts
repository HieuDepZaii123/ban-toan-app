/** Lớp 3 đầy đủ: bài sinh từ content-rust (lop03.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop03 as source } from "./lop03.ts";
import { gapGiam, hinhChuNhatVuong, nhietDo } from "./lopNew03.ts";
import { themBai, themChuong } from "./lopNewShared.ts";
import { bangNhan39, rutVeDonVi } from "./lopThem03.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Bài góc vuông rời chương hình để đứng cùng bài hình chữ nhật và hình vuông.
const gocVuong = source.chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === "goc-vuong-3");
if (!gocVuong) throw new Error("Lớp 3 thiếu bài goc-vuong-3");

const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "hinh-3"
    ? { ...chapter, title: "Trung điểm, hình tròn và bảng số liệu", titleEn: "Midpoints, circles and data tables", lessons: chapter.lessons.filter((lesson) => lesson !== gocVuong) }
    : chapter),
};

const gocHinh = chuong("goc-hinh-3", "Góc vuông, hình chữ nhật và hình vuông", [gocVuong, hinhChuNhatVuong], "Right angles, rectangles and squares");
const withRatio = themBai(themChuong(base, gocHinh, "mot-phan"), "mot-phan", gapGiam,
  "Một phần mấy, gấp và giảm một số lần", "Unit fractions, times as many and times as few");
const withTemperature = themBai(withRatio, "dai-luong-3", nhietDo,
  "Khối lượng, dung tích và nhiệt độ", "Mass, capacity and temperature");

const bangNhan = chuong("bang-nhan-3", "Bảng nhân từ 3 đến 9 và bài toán rút về đơn vị", [bangNhan39, rutVeDonVi], "Times tables from 3 to 9 and unit value problems");
export const lop03: GradeBook = themChuong(withTemperature, bangNhan, "so-sanh");
