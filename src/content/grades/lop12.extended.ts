/**
 * Lớp 12 đầy đủ: các bài sinh từ content-rust (lop12.ts) cùng các bài bổ sung chuyển từ PR #29,
 * xếp thành chương 2 đến 4 bài theo mạch chương trình 2018.
 */
import { lop12 as source } from "./lop12.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { matCauThucTe12, nguyenHamThucTe12 } from "./lopMoi10_12.ts";
import type { GradeBook, GradeChapter, GradeLesson } from "./types.ts";
import * as m0 from "./lop12extra.ts";
import * as m1 from "./lop12extra2.ts";
import * as m2 from "./lop12extra3.ts";
import * as m3 from "./lop12extra4.ts";
import * as m4 from "./lop12extra5.ts";
import * as m5 from "./lop12extra6.ts";
import * as m6 from "./lop12extra7.ts";
import * as m7 from "./lop12extra8.ts";
import * as m8 from "./lop12extra9.ts";
import * as m9 from "./lop12extra10.ts";
import * as m10 from "./lop12extra11.ts";
import * as m11 from "./lop12extra12.ts";
import * as m12 from "./lop12extra13.ts";
import * as m13 from "./lop12extra14.ts";
import * as m14 from "./lop12extra15.ts";
import * as m15 from "./lop12extra16.ts";
import * as m16 from "./lop12vectokg.ts";

const titlesEn: Record<string, string> = {
  "vdc-gtln-tham-so": "Greatest and least values with a parameter on an interval",
  "toi-uu": "Optimisation word problems",
  "tham-so-dd": "A parameter and monotonicity",
  "boi-cuc-tri": "Multiplicity of roots and the number of extrema",
  "nhan-dang-do-thi": "Reading cubic and rational graphs",
  "tuong-giao": "Intersections and the number of roots",
  "tham-so-cuc-tri": "A parameter and the existence of extrema",
  "tiep-tuyen-hs": "Tangent lines to a graph",
  "giao-do-thi-duong-thang": "Intersections and the equation of abscissas",
  "tuong-giao-tham-so": "Intersections with a parameter",
  "tiep-xuc-hai-do-thi": "Two graphs tangent to each other",
  "quy-tac-vecto-kg": "Addition rules for vectors in space",
  "phan-tich-vecto": "Expressing a vector in terms of three non-coplanar vectors",
  "tich-vo-huong-hinh": "The dot product of vectors in a figure",
  "dong-phang-3-vecto": "Three coplanar vectors",
  "chung-minh-vecto-kg": "Proving relations with vectors: collinear, parallel and coplanar",
  "tinh-goc-do-dai-vecto": "Lengths and angles with the dot product in a figure",
  "toa-do-hoa-hinh": "Placing coordinate axes on a figure to find angles and distances",
  "doi-bien-tp": "Integration by substitution",
  "tung-phan-bai": "Integration by parts",
  "van-toc-qd": "Velocity and distance",
  "tp-tuyet-doi": "Integrals with absolute value",
  "tp-chan-le": "Even and odd functions on symmetric intervals",
  "dt-hai-do-thi": "Area between two graphs",
  "tp-huu-ti": "Integrals of rational functions",
  "vdc-tp-tham-so": "Integrals with a parameter and lines that bisect an area",
  "ung-dung-tp-12": "Real-world problems: the area of a parabolic gate and a garden",
  "tinh-tich-co-huong": "Computing the cross product",
  "dien-tich-tam-giac": "Area of a triangle and a parallelogram",
  "the-tich-hon-tap": "Volume of a box, a tetrahedron and coplanar points",
  "mp-qua-ba-diem": "The plane through three points",
  "pt-dt-oxyz": "Parametric and canonical equations of a line",
  "doan-thang-oxyz": "The equation of a segment and dividing points",
  "pt-mp-dang": "Ways to write the equation of a plane",
  "lap-dt-mp": "Building lines and planes from given relations",
  "tich-vo-huong-kg": "The dot product and the angle between vectors in space",
  "goc-hai-dt-kg": "The angle between two lines in space",
  "song-song-vuong-goc-mp": "Parallel and perpendicular planes and the angle between them",
  "duong-mat-quan-he": "A line and a plane: parallel, perpendicular and angle",
  "vtt-hai-dt": "Relative position of two lines",
  "giao-hai-dt": "Intersection of two lines and the condition to meet",
  "duong-cat-hai-dt": "A line meeting two given lines and the common perpendicular",
  "dt-trong-mp": "A line inside a plane and the projection of a line",
  "kc-hai-dt": "Distance between skew lines",
  "hinh-chieu-dx": "Projection and reflection in a plane",
  "mat-cau-tx": "A sphere and a tangent plane",
  "pt-mat-cau-tq": "The expanded equation of a sphere and the sphere through four points",
  "cau-cat-mp-dt": "Planes and lines cutting a sphere",
  "hai-cau-kc-ss": "Two spheres and distances between parallel objects",
  "tiep-dien-cau": "Tangent planes of a sphere",
  "kc-diem-oxyz": "Distances in Oxyz: point to plane, two parallel planes, point to line",
  "mp-cuc-tri-oxyz": "Extremal problems with a plane: using the symmetric point",
  "cuc-tri-hieu-oxyz": "Extremal difference of two distances and the least distance",
  "tong-hop-oxyz": "A combined problem: intercept plane, volume and projection",
  "mp-chua-dt-cuc-tri": "Planes through a line: largest distance and tangency with a parameter",
  "cuc-tri-mat-cau": "Extremal distances with a sphere",
  "vdc-dung-hinh-oxyz": "Building lines and spheres from several conditions",
  "vdc-cuc-tri-binh-phuong": "Extremal sums of squared distances",
  "ung-dung-oxyz-thuc-te": "Real-world problems: radar, drones and flight safety",
  "ung-dung-tk-12": "Real-world problems: comparing two packing machines with grouped data",
  "trung-vi-nhom": "Median of grouped data",
  "phuong-sai-ngan": "The short formula for variance",
  "so-sanh-hai-mau": "Comparing the spread of two samples",
  "bien-doi-mau": "Transforming a sample",
  "ung-dung-xs-12": "Real-world probability: medical tests and two machines",
  "cay-xac-suat": "Tree diagrams and drawing without replacement",
  "cong-thuc-nhan": "The multiplication rule",
  "doc-lap-12": "Independent events",
  "bayes-cay": "Bayes' rule on a tree diagram",
};

const pool = new Map<string, GradeLesson>();
function add(lesson: GradeLesson) {
  if (pool.get(lesson.id) === lesson) return;
  if (pool.has(lesson.id)) throw new Error("Trùng mã bài lớp 12: " + lesson.id);
  pool.set(lesson.id, lesson);
}
for (const chapter of source.chapters) chapter.lessons.forEach(add);
for (const mod of [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15, m16] as Record<string, unknown>[]) {
  for (const value of Object.values(mod)) {
    if (value && typeof value === "object" && "lessons" in value) (value as GradeChapter).lessons.forEach(add);
    else if (value && typeof value === "object" && "drills" in value) add(value as GradeLesson);
  }
}

function lesson(id: string): GradeLesson {
  const found = pool.get(id);
  if (!found) throw new Error("Thiếu bài lớp 12: " + id);
  return found.titleEn || !titlesEn[id] ? found : { ...found, titleEn: titlesEn[id] };
}

/** Mã chương, tên, tên tiếng Anh (null: giữ tên chương sinh từ content-rust) và các bài theo thứ tự. */
const plan: [id: string, title: string | null, titleEn: string | null, lessons: string[]][] = [
  ["khao-sat", null, null, ["cuc-tri", "gtln", "tiem-can", "bbt"]],
  ["ung-dung-dh", "Bài toán thực tế và tham số với đạo hàm", "Real-world problems and parameters with derivatives", ["toi-uu", "tham-so-dd", "boi-cuc-tri", "vdc-gtln-tham-so"]],
  ["do-thi-ham", "Đồ thị hàm số, tương giao và tiếp tuyến", "Graphs, intersections and tangent lines", ["nhan-dang-do-thi", "tuong-giao", "tham-so-cuc-tri", "tiep-tuyen-hs"]],
  ["tuong-giao-12", "Tương giao và tiếp xúc của hai đồ thị", "Intersection and tangency of two graphs", ["giao-do-thi-duong-thang", "tuong-giao-tham-so", "tiep-xuc-hai-do-thi"]],
  ["vecto-kg-12", "Vectơ trong không gian", "Vectors in space", ["quy-tac-vecto-kg", "phan-tich-vecto", "tich-vo-huong-hinh", "dong-phang-3-vecto"]],
  ["vecto-ung-dung-12", "Ứng dụng vectơ trong không gian", "Applications of vectors in space", ["chung-minh-vecto-kg", "tinh-goc-do-dai-vecto", "toa-do-hoa-hinh"]],
  ["tich-phan", null, null, ["nguyen-ham", "tich-phan-bai", "dien-tich", "the-tich-tp"]],
  ["ky-thuat-tp", "Kĩ thuật tính tích phân và chuyển động", "Integration techniques and motion", ["doi-bien-tp", "tung-phan-bai", "van-toc-qd"]],
  ["tp-nang-cao", "Tích phân nâng cao và diện tích", "Advanced integrals and area", ["tp-tuyet-doi", "tp-chan-le", "dt-hai-do-thi"]],
  ["tp-van-dung", "Tích phân hàm hữu tỉ, tích phân có tham số và ứng dụng", "Integrals of rational functions, integrals with a parameter and applications", ["tp-huu-ti", "vdc-tp-tham-so", "ung-dung-tp-12"]],
  ["oxyz", null, null, ["vecto-kg", "mat-phang", "duong-cau", "goc-kc-12"]],
  ["tich-co-huong", "Tích có hướng và ứng dụng", "The cross product and its applications", ["tinh-tich-co-huong", "dien-tich-tam-giac", "the-tich-hon-tap", "mp-qua-ba-diem"]],
  ["pt-oxyz", "Phương trình đường thẳng và mặt phẳng trong Oxyz", "Equations of lines and planes in Oxyz", ["pt-dt-oxyz", "doan-thang-oxyz", "pt-mp-dang", "lap-dt-mp"]],
  ["quan-he-oxyz", "Góc và quan hệ song song, vuông góc trong Oxyz", "Angles, parallelism and perpendicularity in Oxyz", ["tich-vo-huong-kg", "goc-hai-dt-kg", "song-song-vuong-goc-mp", "duong-mat-quan-he"]],
  ["dt-oxyz-nc", "Vị trí tương đối và giao của hai đường thẳng", "Relative position and intersection of two lines", ["vtt-hai-dt", "giao-hai-dt", "duong-cat-hai-dt"]],
  ["dt-oxyz-kc", "Đường thẳng trong mặt phẳng, khoảng cách và hình chiếu", "Lines in a plane, distances and projections", ["dt-trong-mp", "kc-hai-dt", "hinh-chieu-dx"]],
  ["mat-cau-vtt", "Phương trình mặt cầu và giao với mặt phẳng, đường thẳng", "Equations of spheres and their intersections with planes and lines", ["mat-cau-tx", "pt-mat-cau-tq", "cau-cat-mp-dt"]],
  ["mat-cau-nc", "Hai mặt cầu và tiếp diện", "Two spheres and tangent planes", ["hai-cau-kc-ss", "tiep-dien-cau"]],
  ["oxyz-tong-hop", "Oxyz tổng hợp: khoảng cách, cực trị và bài toán nhiều bước", "Oxyz review: distances, extremal problems and multi-step problems", ["kc-diem-oxyz", "mp-cuc-tri-oxyz", "cuc-tri-hieu-oxyz", "tong-hop-oxyz"]],
  ["oxyz-van-dung-cao", "Oxyz vận dụng cao: mặt phẳng chứa đường thẳng và cực trị với mặt cầu", "Advanced Oxyz: planes through a line and extremes with a sphere", ["mp-chua-dt-cuc-tri", "cuc-tri-mat-cau", "vdc-dung-hinh-oxyz"]],
  ["oxyz-thuc-te", "Cực trị tổng bình phương và Oxyz trong thực tế", "Sums of squares and Oxyz in real situations", ["vdc-cuc-tri-binh-phuong", "ung-dung-oxyz-thuc-te"]],
  ["tk-12", null, null, ["khoang-12", "lech-chuan", "hoc-may-12", "trung-vi-nhom"]],
  ["tk-12-nc", "So sánh, biến đổi mẫu số liệu và ứng dụng", "Comparing and transforming samples, with applications", ["phuong-sai-ngan", "so-sanh-hai-mau", "bien-doi-mau", "ung-dung-tk-12"]],
  ["kiem-dinh", "Kiểm định giả thuyết (mở rộng, ngoài chương trình)", "Hypothesis testing (extension, beyond the curriculum)", ["z-test", "t-test", "f-test"]],
  ["xs-12", null, null, ["co-dieu-kien", "toan-phan", "bayes", "hoc-may-tiep-12"]],
  ["xs-12-nc", "Sơ đồ cây, quy tắc nhân và biến cố độc lập", "Tree diagrams, the multiplication rule and independent events", ["cay-xac-suat", "cong-thuc-nhan", "doc-lap-12"]],
  ["xs-12-ud", "Bayes trên sơ đồ cây và ứng dụng", "Bayes on a tree diagram, with applications", ["bayes-cay", "ung-dung-xs-12"]],
];

const chapters: GradeChapter[] = plan.map(([id, title, titleEn, ids]) => {
  const original = source.chapters.find((chapter) => chapter.id === id);
  const name = title ?? original?.title;
  if (!name) throw new Error("Chương lớp 12 thiếu tên: " + id);
  const english = titleEn ?? original?.titleEn;
  return { id, title: name, ...(english ? { titleEn: english } : {}), lessons: ids.map(lesson) };
});

const placed = new Set(chapters.flatMap((chapter) => chapter.lessons.map((item) => item.id)));
for (const id of pool.keys()) {
  if (!placed.has(id)) throw new Error("Bài lớp 12 chưa được xếp vào chương: " + id);
}

export const lop12: GradeBook = noiBai({ ...source, chapters }, [
  ["ky-thuat-tp", nguyenHamThucTe12, ["Kĩ thuật tính tích phân, chuyển động và tốc độ thay đổi", "Integration techniques, motion and rates of change"]],
  ["mat-cau-nc", matCauThucTe12, ["Hai mặt cầu, tiếp diện và mặt cầu trong thực tế", "Two spheres, tangent planes and spheres in real life"]],
]);
