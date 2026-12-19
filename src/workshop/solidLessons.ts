import type { SolidKind, SolidParams } from "./solids.ts";

type Pair = [string, string];
type Lesson = {
  name: Pair;
  identify: Pair;
  model: Pair;
  formula: string;
  why: Pair;
  question: Pair;
  answer: Pair;
};

const box: Lesson = {
  name: ["Hình hộp chữ nhật", "Rectangular box"],
  identify: [
    "Sáu mặt chữ nhật, 8 đỉnh, 12 cạnh. Ba cạnh gặp tại một đỉnh đôi một vuông góc. Bốn đường chéo không gian bằng nhau và cắt nhau tại trung điểm mỗi đường.",
    "Six rectangular faces, 8 vertices and 12 edges. Edges meeting at a vertex are mutually perpendicular. The four space diagonals are equal and bisect one another.",
  ],
  model: ["Đáy dài a, rộng b. Chiều cao h.", "Base length a, width b and height h."],
  formula: "V = abh · Sₓq = 2(a+b)h · S = 2(ab+ah+bh)",
  why: [
    "Trải hộp ra sẽ thấy ba cặp mặt bằng nhau. Dùng Pythagore trên đáy rồi dùng tiếp với chiều cao để tìm đường chéo trong hộp.",
    "The net contains three matching pairs of faces. Apply Pythagoras on the base and again with the height to find the space diagonal.",
  ],
  question: [
    "Bể kính không nắp cần bao nhiêu kính nếu bỏ qua độ dày?",
    "How much glass does an open tank need, ignoring thickness?",
  ],
  answer: [
    "Chỉ cộng đáy và bốn mặt bên, được ab + 2(a+b)h.",
    "Count one base and four walls, giving ab + 2(a+b)h.",
  ],
};
export const solidLessons: Record<SolidKind, Lesson> = {
  hop: box,
  prism: box,
  lap: {
    name: ["Hình lập phương", "Cube"],
    identify: [
      "Hình hộp chữ nhật có ba kích thước bằng nhau. Có 6 mặt vuông, 12 cạnh bằng nhau và 8 đỉnh.",
      "A box with three equal dimensions. It has 6 square faces, 12 equal edges and 8 vertices.",
    ],
    model: ["Mọi cạnh đều dài a.", "Every edge has length a."],
    formula: "V = a³ · Sₓq = 4a² · S = 6a²",
    why: [
      "Mỗi mặt là một hình vuông diện tích a². Đường chéo mặt dài a√2, đường chéo xuyên khối dài a√3.",
      "Each face has area a². Face diagonals measure a√2 and space diagonals a√3.",
    ],
    question: [
      "Nếu cạnh tăng gấp đôi, cần gấp mấy lần giấy bọc và chứa được gấp mấy lần?",
      "Double the edge. How do wrapping area and capacity change?",
    ],
    answer: [
      "Diện tích gấp 4 vì 2² = 4. Thể tích gấp 8 vì 2³ = 8.",
      "Area grows fourfold since 2² = 4. Volume grows eightfold since 2³ = 8.",
    ],
  },
  lang: {
    name: ["Hình lăng trụ", "Prism"],
    identify: [
      "Hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song, đáy này là ảnh tịnh tiến của đáy kia. Các mặt bên là hình bình hành. Lăng trụ đứng có cạnh bên vuông góc đáy.",
      "The bases are translated copies of one polygon in parallel planes. Lateral faces are parallelograms. A right prism has lateral edges perpendicular to the bases.",
    ],
    model: [
      "Mẫu đứng có đáy tam giác vuông với hai cạnh góc vuông a, b. B = ab/2, P = a+b+√(a²+b²).",
      "Right prism with a right-triangle base of legs a, b. B = ab/2, P = a+b+√(a²+b²).",
    ],
    formula: "V = Bh · S = 2B + Sₓq",
    why: [
      "Mọi lát cắt song song đáy đều có diện tích B. Với lăng trụ đứng, trải các mặt bên thành hình chữ nhật dài P, rộng h nên Sₓq = Ph.",
      "Every section parallel to the bases has area B. A right prism unfolds into a lateral rectangle of length P and width h, so Sₓq = Ph.",
    ],
    question: [
      "Lăng trụ xiên có dùng chiều dài cạnh bên thay h được không?",
      "Can a slanted lateral edge replace h in an oblique prism?",
    ],
    answer: [
      "Không. h là khoảng cách vuông góc giữa hai mặt đáy. Với lăng trụ xiên, tính riêng diện tích các mặt bên.",
      "No. Use the perpendicular distance between the bases. Sum the individual lateral areas for an oblique prism.",
    ],
  },
  chop: {
    name: ["Hình chóp", "Pyramid"],
    identify: [
      "Một đáy đa giác và một đỉnh ngoài mặt đáy. Các mặt bên là tam giác chung đỉnh. Chóp đều có đáy đều và chân đường cao trùng tâm đáy.",
      "One polygonal base and an apex outside its plane. Triangular faces meet at the apex. A regular pyramid has a regular base with the apex directly above its center.",
    ],
    model: [
      "Mẫu chóp đều đáy vuông cạnh a, chiều cao H = b. Trung đoạn ℓ là đường cao mặt bên, ℓ = √(b² + a²/4).",
      "Square regular pyramid of base edge a and height H = b. The slant height ℓ = √(b² + a²/4) is the altitude of a lateral face.",
    ],
    formula: "V = BH/3 · S = B + Sₓq",
    why: [
      "Thể tích bằng một phần ba lăng trụ cùng diện tích đáy và chiều cao. Với chóp đều, cộng diện tích các tam giác bên được Sₓq = Pℓ/2.",
      "Volume is one third of a prism with equal base area and height. For a regular pyramid, summing the triangular faces gives Sₓq = Pℓ/2.",
    ],
    question: [
      "Lợp mái chóp vuông đều, nên đo từ đỉnh đến tâm đáy hay trung điểm cạnh đáy?",
      "Which distance determines the roof area, apex to base center or apex to a base edge midpoint?",
    ],
    answer: [
      "Đo đến trung điểm cạnh đáy để có ℓ. Diện tích mái bằng 4 × aℓ/2 = 2aℓ. Khoảng cách đến tâm đáy dùng cho thể tích.",
      "Use the edge midpoint to get ℓ. Roof area is 4 × aℓ/2 = 2aℓ. Use the distance to the center for volume.",
    ],
  },
  tu: {
    name: ["Tứ diện đều", "Regular tetrahedron"],
    identify: [
      "Tứ diện là chóp tam giác có 4 đỉnh, 6 cạnh, 4 mặt. Tứ diện đều có cả sáu cạnh bằng nhau và cả bốn mặt là tam giác đều.",
      "A tetrahedron is a triangular pyramid with 4 vertices, 6 edges and 4 faces. A regular one has six equal edges and four equilateral faces.",
    ],
    model: ["Cạnh a. Có thể chọn bất kỳ mặt nào làm đáy.", "Edge a. Any face can serve as the base."],
    formula: "B = a²√3/4 · H = a√6/3 · V = a³√2/12 · S = a²√3",
    why: [
      "Chân đường cao là trọng tâm tam giác đáy, cách một đỉnh đáy a/√3. Theo Pythagore, H² = a² − a²/3. Thay vào BH/3 để tính thể tích.",
      "The altitude meets the base centroid, a/√3 from a base vertex. By Pythagoras H² = a² − a²/3. Substitute in BH/3.",
    ],
    question: [
      "Chóp tam giác đều có luôn là tứ diện đều?",
      "Is every regular triangular pyramid a regular tetrahedron?",
    ],
    answer: [
      "Không. Ba cạnh bên bằng nhau nhưng có thể khác cạnh đáy.",
      "No. The three lateral edges can be equal yet differ from the base edges.",
    ],
  },
  tru: {
    name: ["Hình trụ tròn xoay", "Right circular cylinder"],
    identify: [
      "Hai đáy tròn bằng nhau nằm trên hai mặt phẳng song song. Trục qua hai tâm vuông góc hai đáy.",
      "Two equal circular bases in parallel planes. The axis through their centers is perpendicular to the bases.",
    ],
    model: ["Bán kính r = a, chiều cao H = b.", "Radius r = a, height H = b."],
    formula: "V = πr²H · Sₓq = 2πrH · S = 2πr(H+r)",
    why: [
      "Cắt dọc một đường sinh và trải mặt bên của lon được hình chữ nhật dài bằng chu vi đáy 2πr và rộng H.",
      "Cut the side of a can along a generator. It unrolls to a rectangle with length 2πr and width H.",
    ],
    question: [
      "Tăng gấp đôi bán kính, giữ chiều cao thì nhãn quanh lon và sức chứa thay đổi thế nào?",
      "Double the radius at fixed height. How do label area and capacity change?",
    ],
    answer: ["Diện tích nhãn gấp 2, thể tích gấp 4.", "Label area doubles and capacity quadruples."],
  },
  non: {
    name: ["Hình nón tròn xoay", "Right circular cone"],
    identify: [
      "Đáy tròn và một đỉnh nằm trên đường vuông góc đáy qua tâm. Mặt cắt qua trục là tam giác cân.",
      "A circular base with an apex directly above its center. An axial section is an isosceles triangle.",
    ],
    model: [
      "Bán kính r = a, chiều cao H = b. Đường sinh ℓ = √(r² + H²).",
      "Radius r = a, height H = b. Slant height ℓ = √(r² + H²).",
    ],
    formula: "V = πr²H/3 · Sₓq = πrℓ · S = πr(ℓ+r)",
    why: [
      "Trải mặt bên thành quạt tròn bán kính ℓ, cung dài 2πr. Diện tích quạt bằng nửa tích bán kính quạt và độ dài cung.",
      "Unroll the side to a sector of radius ℓ and arc length 2πr. Its area is half their product.",
    ],
    question: [
      "Làm mũ sinh nhật không đáy cần dùng H hay ℓ để cắt giấy?",
      "Which length sets the paper pattern for a party hat, H or ℓ?",
    ],
    answer: [
      "Dùng ℓ làm bán kính quạt, góc ở tâm bằng 360° × r/ℓ.",
      "Use ℓ as the sector radius and 360° × r/ℓ as its central angle.",
    ],
  },
  cau: {
    name: ["Mặt cầu và khối cầu", "Sphere and ball"],
    identify: [
      "Mặt cầu gồm các điểm cách tâm O đúng r. Khối cầu gồm cả phần bên trong, tức OM ≤ r. Đường kính d = 2r.",
      "The sphere consists of points exactly r from O. The ball includes the interior, OM ≤ r. Diameter d = 2r.",
    ],
    model: [
      "Bán kính r = a. Mặt phẳng qua tâm cắt khối cầu theo một hình tròn lớn.",
      "Radius r = a. A plane through the center cuts the ball in a great disk.",
    ],
    formula: "S = 4πr² · V = 4πr³/3",
    why: [
      "Mặt phẳng cách O một khoảng x < r cắt mặt cầu theo đường tròn bán kính √(r² − x²) theo Pythagore. Khi x = r chỉ có một tiếp điểm. Khi x > r không có điểm chung.",
      "A plane at distance x < r cuts the sphere in a circle of radius √(r² − x²) by Pythagoras. At x = r it is tangent. At x > r there is no intersection.",
    ],
    question: [
      "Quả bóng chiếm bao nhiêu thể tích của hộp trụ vừa khít?",
      "What fraction of a snug cylindrical container does the ball occupy?",
    ],
    answer: [
      "Trụ có bán kính r và chiều cao 2r, thể tích 2πr³. Khối cầu chiếm 2/3.",
      "The cylinder has radius r, height 2r and volume 2πr³. The ball occupies 2/3.",
    ],
  },
};

export function extraMeasure(kind: SolidKind, { a, b, h }: SolidParams): [string, string, number, string] {
  switch (kind) {
    case "chop":
      return ["Trung đoạn", "Slant height", Math.hypot(a / 2, b), "cm"];
    case "tu":
      return ["Chiều cao", "Height", (a * Math.sqrt(6)) / 3, "cm"];
    case "lang":
      return ["Diện tích ba mặt bên", "Area of three lateral faces", (a + b + Math.hypot(a, b)) * h, "cm²"];
    case "lap":
      return ["Đường chéo không gian", "Space diagonal", a * Math.sqrt(3), "cm"];
    case "tru":
      return ["Diện tích nhãn quanh trụ", "Wrap area", 2 * Math.PI * a * b, "cm²"];
    case "non":
      return ["Đường sinh", "Slant height", Math.hypot(a, b), "cm"];
    case "cau":
      return ["Diện tích hình tròn lớn", "Great disk area", Math.PI * a * a, "cm²"];
    default:
      return ["Đường chéo không gian", "Space diagonal", Math.hypot(a, b, h), "cm"];
  }
}

export type CutKind = "half" | "cone" | "square";
export function cutMeasures(kind: CutKind, R: number, r: number, h: number) {
  if (!Number.isFinite(R) || R <= 0) return null;
  if (kind === "half")
    return { side: 2 * Math.PI * R ** 2, total: 3 * Math.PI * R ** 2, volume: (2 * Math.PI * R ** 3) / 3 };
  if (!Number.isFinite(r) || !Number.isFinite(h) || r <= 0 || r >= R || h <= 0) return null;
  const round = kind === "cone",
    k = round ? Math.PI : 1;
  const slant = Math.hypot(h, (R - r) / (round ? 1 : 2));
  const side = (round ? Math.PI : 2) * (R + r) * slant;
  return { side, total: side + k * (R ** 2 + r ** 2), volume: (k * h * (R ** 2 + R * r + r ** 2)) / 3 };
}
