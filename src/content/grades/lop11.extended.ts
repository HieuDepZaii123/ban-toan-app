/**
 * Lớp 11 đầy đủ: các bài sinh từ content-rust (lop11.ts) cùng các bài bổ sung chuyển từ PR #29,
 * xếp thành chương 2 đến 4 bài. Bài nào đã có trong lop11.ts thì giữ bản của main.
 */
import { lop11 as source } from "./lop11.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { daySoThucTe11, gocNghiengThucTe11 } from "./lopMoi10_12.ts";
import type { GradeBook, GradeChapter, GradeLesson } from "./types.ts";
import * as m0 from "./lop1011extra.ts";
import * as m1 from "./lop1011extra2.ts";
import * as m2 from "./lop11extra3.ts";
import * as m3 from "./lop11extra4.ts";
import * as m4 from "./lop11extra5.ts";
import * as m5 from "./lop11extra6.ts";
import * as m6 from "./lop11extra7.ts";
import * as m7 from "./lop11gockg.ts";

const titlesEn: Record<string, string> = {
  "pt-asin-bcos": "Equations of the form a sin x + b cos x = c",
  "pt-bac-hai-lg": "Quadratic equations in a trigonometric function",
  "nghiem-trong-khoang": "Solutions of trigonometric equations in an interval",
  "gtln-lg": "Maximum and minimum of trigonometric expressions",
  "day-so-tq": "Sequences: general term, recurrence and monotonicity",
  "tong-cap-so": "Sums of arithmetic and geometric progressions and savings problems",
  "pt-mu-an-phu": "Exponential equations with a substitution",
  "bpt-log-dk": "Logarithmic inequalities and conditions",
  "ung-dung-mu-log": "Applications: compound interest and growth",
  "so-sanh-mu-log": "Comparing powers and logarithms",
  "vi-tri-tuong-doi-kg": "Relative positions of lines and planes",
  "giao-tuyen": "The line of intersection of two planes",
  "thiet-dien": "Cross-sections of solids",
  "hinh-chop-deu": "Regular pyramids and regular prisms",
  "phep-chieu-ss": "Parallel projection and its properties",
  "hinh-hop-11": "The rectangular box: diagonal, volume, area",
  "thales-kg": "Thales' theorem in space",
  "thiet-dien-ss": "Sections parallel to the base: area and volume ratios",
  "ty-so-the-tich": "The ratio of volumes of two pyramids with a common apex",
  "goc-hai-dt-cheo": "The angle between two skew lines",
  "goc-duong-mat-11": "The angle between a line and a plane: orthogonal projection",
  "goc-nhi-dien-11": "Perpendicular planes and the dihedral angle",
  "the-tich-goc": "Volume of a pyramid from an angle",
  "vdc-hinh-kg-11": "Combined space geometry: volume, angle and distance in one problem",
  "ung-dung-kg-11": "Real-world problems: pyramid roofs and guy wires",
  "kc-diem-mp": "Distance from a point to a plane",
  "kc-diem-duong": "Distance from a point to a line",
  "kc-song-song-kg": "Distance between a line and a parallel plane, and between parallel planes",
  "kc-cheo-nhau": "Distance between two skew lines",
};

const pool = new Map<string, GradeLesson>();
for (const chapter of source.chapters) for (const item of chapter.lessons) pool.set(item.id, item);
const original = new Set(pool.keys());
const extra = new Map<string, GradeLesson>();
function add(item: GradeLesson) {
  if (original.has(item.id) || !(item.id in titlesEn)) return;
  const seen = extra.get(item.id);
  if (seen && seen !== item) throw new Error("Bài lớp 11 bị trùng: " + item.id);
  extra.set(item.id, item);
}
for (const mod of [m0, m1, m2, m3, m4, m5, m6, m7] as Record<string, unknown>[]) {
  for (const value of Object.values(mod)) {
    if (!value || typeof value !== "object") continue;
    if ("lessons" in value) for (const item of (value as GradeChapter).lessons) add(item);
    else if ("drills" in value) add(value as GradeLesson);
  }
}
for (const id of Object.keys(titlesEn)) if (!extra.has(id)) throw new Error("Thiếu bài lớp 11: " + id);

function lesson(id: string): GradeLesson {
  const item = pool.get(id) ?? extra.get(id);
  if (!item) throw new Error("Không có bài lớp 11: " + id);
  return original.has(id) ? item : { ...item, titleEn: titlesEn[id] };
}

const plan: [id: string, title: string | null, titleEn: string | null, lessons: string[] | null][] = [
  ["luong-giac", null, null, null],
  ["pt-lg-nc", "Phương trình lượng giác nâng cao", "Advanced trigonometric equations", ["pt-asin-bcos", "pt-bac-hai-lg", "nghiem-trong-khoang", "gtln-lg"]],
  ["day-so", null, null, null],
  ["day-so-nc", "Dãy số tổng quát và tổng cấp số", "General sequences and sums of progressions", ["day-so-tq", "tong-cap-so"]],
  ["gioi-han", null, null, null],
  ["mu-log", null, null, null],
  ["mu-log-nc", "Mũ và logarit nâng cao", "Advanced exponents and logarithms", ["pt-mu-an-phu", "bpt-log-dk", "ung-dung-mu-log", "so-sanh-mu-log"]],
  ["dao-ham", null, null, null],
  ["dai-cuong-kg-11", "Đại cương hình học không gian", "Foundations of solid geometry", ["vi-tri-tuong-doi-kg", "giao-tuyen", "thiet-dien", "hinh-chop-deu"]],
  ["khong-gian", null, null, null],
  ["song-song-kg-11", "Phép chiếu song song, hình hộp và Ta-lét", "Parallel projection, parallelepipeds and Thales", ["phep-chieu-ss", "hinh-hop-11", "thales-kg", "thiet-dien-ss"]],
  ["goc-kg-11", "Góc trong không gian", "Angles in space", ["goc-hai-dt-cheo", "goc-duong-mat-11", "goc-nhi-dien-11"]],
  ["the-tich-kg-11", "Thể tích, tỉ số thể tích và bài toán thực tế", "Volume, volume ratios and real problems", ["the-tich-goc", "ty-so-the-tich", "vdc-hinh-kg-11", "ung-dung-kg-11"]],
  ["khoang-cach-11", "Khoảng cách trong không gian", "Distance in space", ["kc-diem-mp", "kc-diem-duong", "kc-song-song-kg", "kc-cheo-nhau"]],
  ["tk-11", null, null, null],
  ["xs-11", null, null, null],
];
const appended: Record<string, string[]> = {};

const chapters: GradeChapter[] = plan.map(([id, title, titleEn, ids]) => {
  const base = source.chapters.find((chapter) => chapter.id === id);
  const name = title ?? base?.title;
  if (!name) throw new Error("Chương lớp 11 thiếu tên: " + id);
  const english = titleEn ?? base?.titleEn;
  const list = ids ?? [...(base?.lessons.map((item) => item.id) ?? []), ...(appended[id] ?? [])];
  return { id, title: name, ...(english ? { titleEn: english } : {}), lessons: list.map(lesson) };
});

const placed = new Set(chapters.flatMap((chapter) => chapter.lessons.map((item) => item.id)));
for (const id of [...original, ...extra.keys()]) {
  if (!placed.has(id)) throw new Error("Bài lớp 11 chưa được xếp vào chương: " + id);
}

export const lop11: GradeBook = noiBai({ ...source, chapters }, [
  ["day-so-nc", daySoThucTe11, ["Dãy số tổng quát, tổng cấp số và ứng dụng", "General sequences, sums of progressions and applications"]],
  ["goc-kg-11", gocNghiengThucTe11],
]);
