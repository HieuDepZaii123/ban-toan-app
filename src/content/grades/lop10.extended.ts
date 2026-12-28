/**
 * Lớp 10 đầy đủ: các bài sinh từ content-rust (lop10.ts) cùng các bài bổ sung chuyển từ PR #29,
 * xếp thành chương 2 đến 4 bài. Bài nào đã có trong lop10.ts thì giữ bản của main.
 */
import { lop10 as source } from "./lop10.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { doDacThucTe10, duongDiNganNhat10 } from "./lopMoi10_12.ts";
import type { GradeBook, GradeChapter, GradeLesson } from "./types.ts";
import * as m0 from "./lop1011extra.ts";
import * as m1 from "./lop1011extra2.ts";
import * as m2 from "./lop1011extra3.ts";
import * as m3 from "./lop1011extra4.ts";
import * as m4 from "./lop1011extra5.ts";
import * as m5 from "./lop1011extra6.ts";
import * as m6 from "./lop1011extra7.ts";
import * as m7 from "./lop1011extra8.ts";
import * as m8 from "./lop1011extra9.ts";
import * as m9 from "./lop10ungdung.ts";

const titlesEn: Record<string, string> = {
  "menh-de-luong-tu": "Statements with variables, quantifiers and implications",
  "tap-xac-dinh": "Domain of a function",
  "chan-le": "Even and odd functions",
  "tinh-tien-do-thi": "Translating graphs",
  "don-dieu-bac-hai": "Monotonicity of a quadratic function",
  "bpt-tham-so": "Quadratic inequalities: no solution, true for every x and parameters",
  "vdc-bac-hai-10": "Quadratic equations with a parameter: Vieta and root analysis",
  "doanh-thu-b2": "Largest revenue and profit",
  "quy-dao-b2": "Parabolic paths",
  "dinh-li-cosin": "The law of cosines: sides, angles and medians",
  "dien-tich-heron": "Area of a triangle: Heron's formula, inradius and circumradius",
  "quy-tac-vecto-mp": "The triangle and parallelogram rules and the midpoint and centroid relations",
  "toa-do-vt": "Coordinates of a vector and operations",
  "trung-diem-trong-tam": "Midpoint and centroid coordinates",
  "goc-hai-vt": "Dot product and the angle between vectors",
  "dk-song-song-vuong": "Parallel and perpendicular vectors",
  "vi-tri-hai-dt": "Relative position of two lines",
  "goc-hai-dt": "The angle between two lines",
  "kc-hai-song-song": "Distance between two parallel lines",
  "lap-pt-dt": "Writing the equation of a line",
  "vtt-dt-tron": "Relative position of a line and a circle",
  "tiep-tuyen-tron": "Tangents of a circle",
  "hai-duong-tron": "Relative position of two circles",
  "duong-tron-3-diem": "The expanded equation of a circle and the circle through three points",
  "elip-tieu-diem": "Foci, focal length and eccentricity of an ellipse",
  "hypebol-tieu-diem": "Foci, eccentricity and asymptotes of a hyperbola",
  "parabol-chuan": "The focus and directrix of a parabola",
  "lap-pt-conic": "Writing the standard equation of an ellipse, hyperbola or parabola",
  "ung-dung-conic": "Applications of the conics: antennas, whispering rooms and orbits",
  "so-gan-dung-quy-tron": "Accuracy, relative error and rounding of approximations",
  "so-trung-binh": "The mean of a data set",
  "so-ngoai-le": "Outliers",
  "vdc-xs-10": "Classical probability: complementary events and counting problems",
};

const pool = new Map<string, GradeLesson>();
for (const chapter of source.chapters) for (const item of chapter.lessons) pool.set(item.id, item);
const original = new Set(pool.keys());
const extra = new Map<string, GradeLesson>();
function add(item: GradeLesson) {
  if (original.has(item.id) || !(item.id in titlesEn)) return;
  const seen = extra.get(item.id);
  if (seen && seen !== item) throw new Error("Bài lớp 10 bị trùng: " + item.id);
  extra.set(item.id, item);
}
for (const mod of [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9] as Record<string, unknown>[]) {
  for (const value of Object.values(mod)) {
    if (!value || typeof value !== "object") continue;
    if ("lessons" in value) for (const item of (value as GradeChapter).lessons) add(item);
    else if ("drills" in value) add(value as GradeLesson);
  }
}
for (const id of Object.keys(titlesEn)) if (!extra.has(id)) throw new Error("Thiếu bài lớp 10: " + id);

function lesson(id: string): GradeLesson {
  const item = pool.get(id) ?? extra.get(id);
  if (!item) throw new Error("Không có bài lớp 10: " + id);
  return original.has(id) ? item : { ...item, titleEn: titlesEn[id] };
}

const plan: [id: string, title: string | null, titleEn: string | null, lessons: string[] | null][] = [
  ["menh-de", null, null, ["menh-de-bai", "phep-tap", "menh-de-luong-tu"]],
  ["bpt-hai-an", null, null, null],
  ["ham-so-10", "Hàm số và các tính chất", "Functions and their properties", ["tap-xac-dinh", "chan-le", "tinh-tien-do-thi", "don-dieu-bac-hai"]],
  ["ham-bac-hai", null, null, null],
  ["bac-hai-nc", "Bậc hai có tham số và ứng dụng", "Quadratics with a parameter, and applications", ["bpt-tham-so", "vdc-bac-hai-10", "doanh-thu-b2", "quy-dao-b2"]],
  ["luong-giac", null, null, null],
  ["tam-giac-nc", "Định lí côsin và diện tích tam giác", "The cosine rule and the area of a triangle", ["dinh-li-cosin", "dien-tich-heron"]],
  ["vecto", null, null, ["quy-tac-vecto-mp", "tong-hieu", "tich-vh", "hoc-may-tiep-10"]],
  ["vt-toa-do-10", "Tọa độ của vectơ trong mặt phẳng", "Coordinates of vectors in the plane", ["toa-do-vt", "trung-diem-trong-tam", "goc-hai-vt", "dk-song-song-vuong"]],
  ["toa-do", null, null, ["duong-thang", "duong-tron"]],
  ["duong-thang-nc", "Vị trí, góc và khoảng cách của đường thẳng", "Position, angle and distance of lines", ["vi-tri-hai-dt", "goc-hai-dt", "kc-hai-song-song", "lap-pt-dt"]],
  ["duong-tron-nc", "Đường tròn, tiếp tuyến và hai đường tròn", "Circles, tangents and two circles", ["vtt-dt-tron", "tiep-tuyen-tron", "hai-duong-tron", "duong-tron-3-diem"]],
  ["conic-nc", "Elip, hypebol và parabol: tiêu điểm và tâm sai", "Ellipse, hyperbola and parabola: foci and eccentricity", ["ba-conic", "elip-tieu-diem", "hypebol-tieu-diem", "parabol-chuan"]],
  ["conic-ud", "Lập phương trình cônic và ứng dụng", "Writing conic equations, and applications", ["lap-pt-conic", "ung-dung-conic"]],
  ["to-hop", null, null, null],
  ["hinh-khoi-10", null, null, null],
  ["thong-ke", null, null, null],
  ["thong-ke-nc", "Số gần đúng, số trung bình và giá trị ngoại lệ", "Approximations, averages and outliers", ["so-gan-dung-quy-tron", "so-trung-binh", "so-ngoai-le"]],
  ["xs", null, null, null],
];
const appended: Record<string, string[]> = {"xs": ["vdc-xs-10"]};

const chapters: GradeChapter[] = plan.map(([id, title, titleEn, ids]) => {
  const base = source.chapters.find((chapter) => chapter.id === id);
  const name = title ?? base?.title;
  if (!name) throw new Error("Chương lớp 10 thiếu tên: " + id);
  const english = titleEn ?? base?.titleEn;
  const list = ids ?? [...(base?.lessons.map((item) => item.id) ?? []), ...(appended[id] ?? [])];
  return { id, title: name, ...(english ? { titleEn: english } : {}), lessons: list.map(lesson) };
});

const placed = new Set(chapters.flatMap((chapter) => chapter.lessons.map((item) => item.id)));
for (const id of [...original, ...extra.keys()]) {
  if (!placed.has(id)) throw new Error("Bài lớp 10 chưa được xếp vào chương: " + id);
}

export const lop10: GradeBook = noiBai({ ...source, chapters }, [
  ["tam-giac-nc", doDacThucTe10, ["Định lí côsin, diện tích tam giác và đo đạc thực tế", "The cosine rule, triangle area and surveying"]],
  ["toa-do", duongDiNganNhat10],
]);
