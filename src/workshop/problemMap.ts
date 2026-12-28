/**
 * Bản đồ dạng bài hình học theo chương trình lớp 8 đến 12: mỗi dạng chỉ tới công cụ Xưởng hình giải được nó
 * và cách gõ đề cho công cụ đó.
 */
import { fold, matchesTerms, searchTerms } from "../lib/text.ts";

type Duo = readonly [string, string];
export type ProblemType = { name: Duo; tool: string; tip: Duo };
export type Chapter = { grade: 8 | 9 | 10 | 11 | 12; name: Duo; types: ProblemType[] };

export const TOOL_NAMES: Record<string, Duo> = {
  "de-bai": ["Từ đề bài: vẽ và chứng minh", "From a problem: draw and prove"],
  "giai-tam-giac": ["Giải tam giác", "Solve a triangle"],
  "tam-giac-vuong": ["Tam giác vuông", "Right triangles"],
  "ta-let": ["Ta-lét và đồng dạng", "Thales and similarity"],
  "da-giac-deu": ["Đa giác đều", "Regular polygons"],
  "day-cung": ["Dây cung và hình quạt", "Chords and sectors"],
  "goc-duong-tron": ["Góc với đường tròn", "Angles and circles"],
  "tu-giac": ["Tứ giác đặc biệt", "Special quadrilaterals"],
  vecto: ["Vectơ", "Vectors"],
  "toa-do": ["Tọa độ Oxy", "Coordinates"],
  "phuong-trinh-oxy": ["Phương trình Oxy", "Equations in the plane"],
  oxyz: ["Tọa độ Oxyz", "Coordinates in space"],
  "phuong-trinh-oxyz": ["Phương trình Oxyz", "Equations in space"],
  "chop-lang-tru": ["Hình chóp, lăng trụ", "Pyramids and prisms"],
  "non-tru-cau": ["Nón, trụ, cầu", "Cones, cylinders, spheres"],
  "tich-phan": ["Tích phân: diện tích, thể tích", "Integrals: area, volume"],
  "ngoai-tiep": ["Đường tròn ngoại tiếp", "Circumcircle"],
  "tam-giac": ["Các tâm tam giác", "Triangle centers"],
  "dinh-ly": ["Định lý", "Theorems"],
  "bien-hinh": ["Ghép phép biến hình", "Compose transformations"],
  "quy-tich": ["Quỹ tích", "Loci"],
  "tron-xoay": ["Khối tròn xoay", "Round solids"],
};

const T = (name: Duo, tool: string, tip: Duo): ProblemType => ({ name, tool, tip });

export const CHAPTERS: Chapter[] = [
  {
    grade: 8,
    name: ["Định lí Pythagore, định lí Ta-lét, tam giác đồng dạng", "Pythagoras, Thales and similar triangles"],
    types: [
      T(["Định lí Pythagore: tìm cạnh tam giác vuông", "Pythagoras: find a side of a right triangle"], "tam-giac-vuong", ["Nhập hai cạnh đã biết, ví dụ AB và AC.", "Enter the two known sides, such as AB and AC."]),
      T(["Định lí Ta-lét, hệ quả: tính đoạn thẳng khi DE ∥ BC", "Thales and its corollary: lengths when DE ∥ BC"], "ta-let", ["Nhập các đoạn đã biết trên AB, AC hoặc DE, BC.", "Enter the known lengths on AB, AC or DE, BC."]),
      T(["Ta-lét đảo: chứng minh hai đường thẳng song song", "Converse of Thales: prove two lines parallel"], "ta-let", ["Nhập đủ AD, DB, AE, EC để so sánh hai tỉ số.", "Enter AD, DB, AE, EC to compare the two ratios."]),
      T(["Hình thang, hình thang cân, hình thang vuông", "Trapezoids: general, isosceles, right"], "tu-giac", ["Chọn loại hình thang, nhập hai đáy và các số đo đã biết.", "Pick the trapezoid, enter both bases and the known values."]),
      T(["Tam giác đồng dạng: cạnh, chu vi, tỉ số diện tích", "Similar triangles: sides, perimeter, area ratio"], "ta-let", ["Chọn Hai tam giác đồng dạng, nhập cạnh hoặc chu vi, diện tích đã biết.", "Pick Similar triangles, then enter known sides, perimeters or areas."]),
    ],
  },
  {
    grade: 9,
    name: ["Chứng minh hình học phẳng", "Plane geometry proofs"],
    types: [
      T(["Chứng minh song song, vuông góc, bằng nhau", "Prove parallel, perpendicular, equal"], "de-bai", ["Gõ đề như trong sách, ví dụ: Cho tam giác ABC, M là trung điểm AB… Chứng minh MN ∥ BC.", "Type the problem in Vietnamese, then what to prove after Chứng minh."]),
      T(["Chứng minh trung điểm, thẳng hàng, hình bình hành", "Prove midpoints, collinearity, parallelograms"], "de-bai", ["Ghi điều cần chứng minh sau chữ Chứng minh, mỗi ý cách nhau bằng chữ và.", "List each claim after Chứng minh, joined by và."]),
      T(["Bốn điểm cùng thuộc một đường tròn", "Four concyclic points"], "de-bai", ["Ví dụ: các đường cao BE và CF cắt nhau tại H. Chứng minh B, C, E, F cùng thuộc một đường tròn.", "Example: altitudes BE and CF meet at H; prove B, C, E, F concyclic."]),
    ],
  },
  {
    grade: 9,
    name: ["Hệ thức lượng trong tam giác vuông", "Right-triangle relations"],
    types: [
      T(["Tính cạnh, đường cao, hình chiếu của tam giác vuông", "Sides, altitude and projections of a right triangle"], "tam-giac-vuong", ["Nhập hai yếu tố bất kì, ví dụ BH và CH, hoặc cạnh huyền và đường cao.", "Enter any two elements, such as BH and CH, or the hypotenuse and altitude."]),
      T(["Tỉ số lượng giác của góc nhọn, giải tam giác vuông", "Trig ratios of an acute angle, solving right triangles"], "tam-giac-vuong", ["Nhập một cạnh và góc B hoặc C; lời giải ghi sin, cos, tan, cot.", "Enter one side and angle B or C; the solution lists sin, cos, tan, cot."]),
    ],
  },
  {
    grade: 9,
    name: ["Đường tròn", "Circles"],
    types: [
      T(["Dây cung, khoảng cách từ tâm đến dây", "Chords and distance from the centre"], "day-cung", ["Nhập bán kính và độ dài dây hoặc góc ở tâm.", "Enter the radius and the chord or central angle."]),
      T(["Độ dài cung, diện tích hình quạt, hình viên phân", "Arc length, sector and segment area"], "day-cung", ["Nhập bán kính và góc ở tâm.", "Enter the radius and the central angle."]),
      T(["Góc nội tiếp, góc ở tâm, góc tạo bởi tiếp tuyến và dây", "Inscribed, central and tangent–chord angles"], "goc-duong-tron", ["Chọn Góc và cung bị chắn, nhập một số đo góc hoặc cung.", "Pick Angles and their arc, enter one angle or arc."]),
      T(["Góc có đỉnh bên trong, bên ngoài đường tròn", "Angles with the vertex inside or outside"], "goc-duong-tron", ["Nhập góc và một cung, hoặc hai cung bị chắn.", "Enter the angle and one arc, or both arcs."]),
      T(["Tứ giác nội tiếp: tính góc, nhận biết", "Cyclic quadrilaterals: angles and the test"], "goc-duong-tron", ["Nhập hai góc kề nhau; nhập hai góc đối để kiểm tra có nội tiếp không.", "Enter two adjacent angles; two opposite angles to test."]),
      T(["Hai tiếp tuyến cắt nhau", "Two tangents from a point"], "goc-duong-tron", ["Nhập hai trong R, OM, MA, góc AMB.", "Enter two of R, OM, MA, angle AMB."]),
      T(["Chứng minh góc nội tiếp, tứ giác nội tiếp trên hình kéo được", "See the theorems hold on a draggable figure"], "dinh-ly", ["Kéo các điểm trên hình để thấy định lí luôn đúng.", "Drag the points to see the theorem hold."]),
      T(["Đường tròn ngoại tiếp, nội tiếp tam giác", "Circumcircle and incircle of a triangle"], "ngoai-tiep", ["Dựng ba điểm, công cụ dựng tâm và bán kính.", "Place three points; the tool builds the centre and radius."]),
      T(["Đa giác đều: cạnh, bán kính, góc, diện tích", "Regular polygons: side, radii, angles, area"], "da-giac-deu", ["Nhập số cạnh và một đại lượng: cạnh, R, r, chu vi hoặc diện tích.", "Enter n and one of side, R, r, perimeter or area."]),
    ],
  },
  {
    grade: 9,
    name: ["Hình trụ, hình nón, hình cầu", "Cylinders, cones, spheres"],
    types: [
      T(["Diện tích xung quanh, toàn phần, thể tích", "Lateral and total area, volume"], "non-tru-cau", ["Chọn hình, nhập bán kính và chiều cao hoặc đường sinh.", "Pick the solid and enter radius and height or slant."]),
      T(["Bài toán thực tế: cốc, bể, mực nước", "Real-life: cups, tanks, water level"], "tron-xoay", ["Kéo mực nước để thấy thể tích đổi theo.", "Drag the water level to watch the volume."]),
    ],
  },
  {
    grade: 10,
    name: ["Hệ thức lượng trong tam giác", "Triangle relations"],
    types: [
      T(["Định lí sin, côsin, giải tam giác", "Laws of sines and cosines"], "giai-tam-giac", ["Nhập ba yếu tố: ba cạnh, hai cạnh một góc, hoặc một cạnh hai góc.", "Enter three elements of the triangle."]),
      T(["Diện tích, bán kính R, r, đường trung tuyến, phân giác", "Area, R, r, medians, bisectors"], "giai-tam-giac", ["Giải tam giác rồi bật các đường đặc biệt trên hình.", "Solve, then switch on the special lines."]),
      T(["Hình bình hành, hình thoi, hình thang cân", "Parallelogram, rhombus, isosceles trapezoid"], "tu-giac", ["Chọn hình và cách cho dữ kiện như trong đề.", "Pick the shape and how the data is given."]),
    ],
  },
  {
    grade: 10,
    name: ["Vectơ và tọa độ trong mặt phẳng", "Vectors and coordinates in the plane"],
    types: [
      T(["Tọa độ vectơ, tổng, hiệu, tích với một số", "Vector coordinates, sums and scalar multiples"], "vecto", ["Gõ A, B, C rồi hỏi tọa độ(2AB - 3AC).", "Enter A, B, C, then ask tọa độ(2AB - 3AC)."]),
      T(["Tìm điểm thỏa đẳng thức vectơ, đỉnh hình bình hành", "Points from a vector equation, parallelogram vertex"], "vecto", ["Gõ M: MA + 2MB = 0 hoặc D: ABCD hình bình hành.", "Type M: MA + 2MB = 0 or D: ABCD hình bình hành."]),
      T(["Ba điểm thẳng hàng, hai vectơ cùng phương, phân tích vectơ", "Collinear points, parallel vectors, decomposition"], "vecto", ["Hỏi thẳng hàng(A, B, C) hoặc phân tích(u, AB, AC).", "Ask thẳng hàng(A, B, C) or phân tích(u, AB, AC)."]),
      T(["Trung điểm, trọng tâm, trực tâm, tâm ngoại tiếp", "Midpoint, centroid, orthocentre, circumcentre"], "toa-do", ["Nhập tọa độ A, B, C.", "Enter the coordinates of A, B, C."]),
      T(["Độ dài, góc giữa hai vectơ, diện tích tam giác", "Lengths, angles between vectors, triangle area"], "toa-do", ["Nhập ba điểm, kết quả có lời giải từng bước.", "Enter three points for step-by-step results."]),
      T(["Ba tâm của tam giác và đường thẳng Euler", "Triangle centres and the Euler line"], "tam-giac", ["Kéo đỉnh để thấy ba tâm luôn thẳng hàng.", "Drag a vertex to see the centres stay collinear."]),
    ],
  },
  {
    grade: 10,
    name: ["Phương trình đường thẳng, đường tròn, ba đường conic", "Lines, circles and conics"],
    types: [
      T(["Viết phương trình đường thẳng qua hai điểm, vuông góc, song song", "Line through two points, perpendicular, parallel"], "phuong-trinh-oxy", ["Gõ: d: qua A, B hoặc Δ: qua A vuông góc d.", "Type d: qua A, B or Δ: qua A vuông góc d."]),
      T(["Khoảng cách, góc, giao điểm, hình chiếu, điểm đối xứng", "Distance, angle, intersection, projection, reflection"], "phuong-trinh-oxy", ["Hỏi d(A, d), góc(d1, d2), chiếu(A, d), đối xứng(A, d).", "Ask d(A, d), góc(d1, d2), chiếu(A, d), đối xứng(A, d)."]),
      T(["Phương trình đường tròn, tâm và bán kính", "Circle equation, centre and radius"], "phuong-trinh-oxy", ["Gõ (C): x^2 + y^2 - 4x + 2y - 4 = 0 hoặc (C): tâm I bán kính 3.", "Type the circle in either form."]),
      T(["Tiếp tuyến của đường tròn tại điểm, qua điểm, song song", "Tangents to a circle"], "phuong-trinh-oxy", ["Hỏi tiếp tuyến((C), M) hoặc tiếp tuyến((C), d).", "Ask tiếp tuyến((C), M) or tiếp tuyến((C), d)."]),
      T(["Elip, hypebol, parabol: tiêu điểm, tâm sai, đường chuẩn", "Ellipse, hyperbola, parabola: foci, eccentricity, directrix"], "phuong-trinh-oxy", ["Gõ (E): x^2/25 + y^2/9 = 1 rồi hỏi yếu tố((E)).", "Type the conic, then ask yếu tố((E))."]),
    ],
  },
  {
    grade: 11,
    name: ["Phép biến hình và quỹ tích", "Transformations and loci"],
    types: [
      T(["Phép tịnh tiến, quay, đối xứng, vị tự và hợp của chúng", "Translations, rotations, reflections, dilations"], "bien-hinh", ["Chọn hai phép và đổi thứ tự để so sánh.", "Pick two maps and swap their order."]),
      T(["Tìm quỹ tích của một điểm", "Find the locus of a point"], "quy-tich", ["Kéo điểm và xem vết để đoán quỹ tích.", "Drag the point and watch its trace."]),
    ],
  },
  {
    grade: 11,
    name: ["Quan hệ song song trong không gian", "Parallelism in space"],
    types: [
      T(["Giao tuyến, thiết diện qua ba điểm", "Intersections and cross-sections through three points"], "chop-lang-tru", ["Chọn hình, thêm điểm phụ như M: trung điểm SC, rồi gõ A, B, M ở mục Thiết diện.", "Pick the solid, add M: trung điểm SC, then type A, B, M under Cross-section."]),
      T(["Tỉ số đoạn thẳng khi mặt phẳng cắt cạnh", "Ratios where a plane cuts an edge"], "chop-lang-tru", ["Mục Thiết diện ghi tỉ số trên từng cạnh bị cắt.", "The cross-section gives the ratio on each cut edge."]),
    ],
  },
  {
    grade: 11,
    name: ["Quan hệ vuông góc, khoảng cách, thể tích", "Perpendicularity, distance, volume"],
    types: [
      T(["Góc giữa đường thẳng và mặt phẳng", "Angle between a line and a plane"], "chop-lang-tru", ["Hỏi góc(SC, (ABCD)).", "Ask góc(SC, (ABCD))."]),
      T(["Góc nhị diện, góc giữa hai mặt phẳng", "Dihedral angles"], "chop-lang-tru", ["Hỏi góc((SBC), (ABCD)).", "Ask góc((SBC), (ABCD))."]),
      T(["Khoảng cách từ điểm đến mặt phẳng", "Distance from a point to a plane"], "chop-lang-tru", ["Hỏi d(A, (SBC)).", "Ask d(A, (SBC))."]),
      T(["Khoảng cách giữa hai đường thẳng chéo nhau", "Distance between skew lines"], "chop-lang-tru", ["Hỏi d(AB, SC).", "Ask d(AB, SC)."]),
      T(["Thể tích khối chóp, lăng trụ, hộp", "Volume of pyramids, prisms, boxes"], "chop-lang-tru", ["Chọn hình và dữ kiện thêm, thể tích hiện ngay.", "Pick the solid and datum; the volume shows at once."]),
    ],
  },
  {
    grade: 12,
    name: ["Tọa độ trong không gian Oxyz", "Coordinates in space"],
    types: [
      T(["Tọa độ vectơ, tích vô hướng, tích có hướng", "Vector coordinates, dot and cross products"], "oxyz", ["Nhập A, B, C, D.", "Enter A, B, C, D."]),
      T(["Diện tích tam giác, thể tích tứ diện bằng tọa độ", "Triangle area and tetrahedron volume by coordinates"], "oxyz", ["Nhập bốn điểm, công cụ tính tích hỗn tạp.", "Enter four points; the tool uses the triple product."]),
    ],
  },
  {
    grade: 12,
    name: ["Phương trình mặt phẳng, đường thẳng, mặt cầu", "Planes, lines and spheres"],
    types: [
      T(["Viết phương trình mặt phẳng qua ba điểm, vuông góc, song song", "Plane through three points, perpendicular, parallel"], "phuong-trinh-oxyz", ["Gõ (P): qua A, B, C hoặc (P): qua A vuông góc d.", "Type (P): qua A, B, C or (P): qua A vuông góc d."]),
      T(["Khoảng cách, góc, giao điểm trong không gian", "Distance, angle, intersection in space"], "phuong-trinh-oxyz", ["Hỏi d(A, (P)), góc(d, (P)), giao(d, (P)).", "Ask d(A, (P)), góc(d, (P)), giao(d, (P))."]),
      T(["Hình chiếu, điểm đối xứng qua mặt phẳng, đường thẳng", "Projection and reflection in space"], "phuong-trinh-oxyz", ["Hỏi chiếu(A, (P)) hoặc đối xứng(A, d).", "Ask chiếu(A, (P)) or đối xứng(A, d)."]),
      T(["Mặt cầu: tâm, bán kính, tiếp diện, giao với mặt phẳng", "Spheres: centre, radius, tangent planes, sections"], "phuong-trinh-oxyz", ["Gõ (S): tâm I tiếp xúc (P) rồi hỏi tiếp diện.", "Type (S): tâm I tiếp xúc (P), then ask for the tangent plane."]),
      T(["Cực trị: điểm M trên mặt phẳng để MA + MB, MA² + MB² nhỏ nhất", "Extremum: point M on a plane minimising MA + MB or MA² + MB²"], "phuong-trinh-oxyz", ["Hỏi min(MA + MB, (P)) hoặc min(MA^2 + 2MB^2, d).", "Ask min(MA + MB, (P)) or min(MA^2 + 2MB^2, d)."]),
    ],
  },
  {
    grade: 12,
    name: ["Mặt cầu ngoại tiếp và khối tròn xoay", "Circumscribed spheres and round solids"],
    types: [
      T(["Mặt cầu ngoại tiếp hình chóp, lăng trụ", "Sphere through every vertex of a pyramid or prism"], "chop-lang-tru", ["Chọn hình, mục Mặt cầu ngoại tiếp dựng tâm theo cách trong sách.", "The circumscribed sphere section builds the centre step by step."]),
      T(["Thiết diện qua trục, qua đỉnh của hình nón, hình trụ", "Axial and apex sections of cones and cylinders"], "non-tru-cau", ["Chọn hình, bật thiết diện qua đỉnh hoặc song song trục.", "Switch on the section through the apex or parallel to the axis."]),
      T(["Nón, trụ, cầu: diện tích và thể tích", "Cones, cylinders, spheres: area and volume"], "non-tru-cau", ["Nhập dữ kiện như trong đề, kể cả góc ở đỉnh.", "Enter the data as given, apex angle included."]),
    ],
  },
];

CHAPTERS.push({
  grade: 12,
  name: ["Ứng dụng tích phân", "Applications of integrals"],
  types: [
    T(["Diện tích hình phẳng giới hạn bởi hai đồ thị", "Area between two graphs"], "tich-phan", ["Nhập f(x), g(x); bỏ trống cận để tự lấy giao điểm.", "Enter f(x), g(x); leave the bounds empty to use the intersections."]),
    T(["Diện tích hình phẳng với đường x = a, x = b", "Area with the lines x = a and x = b"], "tich-phan", ["Nhập f(x), để g = 0, rồi nhập hai cận.", "Enter f(x), keep g = 0, then the bounds."]),
    T(["Thể tích khối tròn xoay khi quay quanh Ox", "Volume of revolution about the x-axis"], "tich-phan", ["Kết quả thể tích hiện cùng diện tích, kèm mặt cắt.", "The volume shows next to the area, with its cross-section."]),
  ],
});

/** Lọc dạng bài theo lớp và từ khóa, bỏ dấu khi so. */
export function filterMap(grade: number | null, query: string): Chapter[] {
  const words = searchTerms(query);
  return CHAPTERS.filter((c) => grade === null || c.grade === grade)
    .map((c) => ({
      ...c,
      types: c.types.filter((p) => {
        const hay = fold([...c.name, ...p.name, ...(TOOL_NAMES[p.tool] ?? []), ...p.tip].join(" "));
        return matchesTerms(hay, words);
      }),
    }))
    .filter((c) => c.types.length > 0);
}
