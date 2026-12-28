/** Lớp 9 đầy đủ: bài sinh từ content-rust (lop09.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop09 as source } from "./lop09.ts";
import { lop9DaGiacDeu, trucCanMau, viTriDuongThangDuongTron, viTriHaiDuongTron } from "./lopNew09.ts";
import { chenBai, themBai, themChuong } from "./lopNewShared.ts";
import { canBacBa, doDaiCung, dongNuoc, khongGianMau9, laiSuat, on10Hinh, on10LapHe, on10RutGon, on10ViEt, ptMau, ptTich, tuGiacNoiTiep } from "./lopThem09.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { lapPtBacHai9, ungDungLg9 } from "./lopMoi6_9.ts";
import type { GradeBook, GradeChapter } from "./types.ts";
import { chuong } from "./types.ts";

/** Bài mới xen vào đúng chỗ trong chương đã có. */
function themBaiMoi(chapter: GradeChapter): GradeChapter {
  if (chapter.id === "can") return { ...chapter, title: "Căn bậc hai và căn bậc ba", titleEn: "Square roots and cube roots", lessons: [...chapter.lessons, trucCanMau, canBacBa] };
  if (chapter.id !== "tron") return chapter;
  // Vị trí tương đối đứng trước tiếp tuyến, hai đường tròn đứng ngay sau tiếp tuyến.
  return {
    ...chapter,
    lessons: chapter.lessons.flatMap((lesson) => lesson.id === "tiep-tuyen"
      ? [viTriDuongThangDuongTron, lesson, viTriHaiDuongTron]
      : [lesson]),
  };
}

const quyVeBacNhat = chuong("pt-quy-ve-bac-nhat", "Phương trình quy về phương trình bậc nhất", [ptTich, ptMau], "Equations that reduce to linear equations");
const noiTiepVaCung = chuong("tu-giac-noi-tiep-9", "Tứ giác nội tiếp, độ dài cung và hình quạt", [tuGiacNoiTiep, doDaiCung], "Cyclic quadrilaterals, arc length and sectors");
const onVao10 = chuong("on-vao-10", "Ôn thi vào lớp 10", [on10RutGon, on10ViEt, on10LapHe, on10Hinh], "Preparing for the grade 10 entrance exam");

const themVao: [GradeChapter, string][] = [
  [quyVeBacNhat, "ham-b2"],
  [lop9DaGiacDeu, "tron"],
  [noiTiepVaCung, "tron"],
  [onVao10, "kinh-te-9"],
];

const withChapters = themVao.reduce(
  (book, [chapter, afterId]) => themChuong(book, chapter, afterId),
  { ...source, chapters: source.chapters.map(themBaiMoi) } as GradeBook,
);
const withLessons = chenBai(chenBai(withChapters, dongNuoc, { after: "he-the" }), laiSuat, { after: "he-gia-ve" });

const old: GradeBook = themBai(withLessons, "tan-so", khongGianMau9, "Tần số tương đối và xác suất", "Relative frequency and probability");

export const lop09: GradeBook = noiBai(old, [
  ["pt-b2", lapPtBacHai9],
  ["lg-vuong", ungDungLg9, ["Tỉ số lượng giác của góc nhọn và ứng dụng", "Trigonometric ratios of acute angles and their uses"]],
]);
