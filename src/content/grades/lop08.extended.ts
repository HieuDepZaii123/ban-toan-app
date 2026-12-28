/** Lớp 8 đầy đủ: bài sinh từ content-rust (lop08.ts) và các chương bổ sung chuyển từ PR #29. */
import { lop08 as source } from "./lop08.ts";
import { lop8DaThuc, lop8DongDang, lop8DuLieu, lop8PhanThuc, lop8TuGiacDacBiet } from "./lopNew08.ts";
import { themChuong } from "./lopNewShared.ts";
import { duongTrungBinh, lapPt, phanGiac, thales, xsThucNghiem8, xsTiSo } from "./lopThem08.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { matPhangToaDo8, phanTramMuaBan8 } from "./lopMoi6_9.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Phương trình bậc nhất tách khỏi chương hàm số để đứng cùng bài toán có lời văn.
const ptBacNhat = source.chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === "pt-bac-nhat");
if (!ptBacNhat) throw new Error("Lớp 8 thiếu bài pt-bac-nhat");

const phuongTrinh = chuong("pt-bac-nhat-8", "Phương trình bậc nhất và bài toán có lời văn", [ptBacNhat, lapPt], "Linear equations and word problems");
const dinhLiThales = chuong("thales", "Định lí Thalès trong tam giác", [thales, duongTrungBinh, phanGiac], "Thales' theorem in triangles");
const xacSuat = chuong("xac-suat-8", "Xác suất của biến cố", [xsTiSo, xsThucNghiem8], "Probability of an event");

const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "pt-ham"
    ? { ...chapter, title: "Hàm số bậc nhất", titleEn: "Linear functions", lessons: chapter.lessons.filter((lesson) => lesson !== ptBacNhat) }
    : chapter),
};

const sau: [Parameters<typeof themChuong>[1], string][] = [
  [lop8PhanThuc, "dang-thuc"],
  [phuongTrinh, "phan-thuc-8"],
  [dinhLiThales, "pt-ham"],
  [lop8DongDang, "tam-giac"],
  [lop8TuGiacDacBiet, "tu-giac"],
  [lop8DuLieu, "tu-giac-dac-biet-8"],
  [xacSuat, "du-lieu-8"],
];

// Đơn thức và đa thức nhiều biến mở đầu sách, trước các hằng đẳng thức.
const old: GradeBook = sau.reduce(
  (book, [chapter, afterId]) => themChuong(book, chapter, afterId),
  { ...base, chapters: [lop8DaThuc, ...base.chapters] },
);

export const lop08: GradeBook = noiBai(old, [
  ["pt-ham", matPhangToaDo8, ["Mặt phẳng tọa độ và hàm số bậc nhất", "The coordinate plane and linear functions"], "dau"],
  ["kinh-te-8", phanTramMuaBan8],
]);
