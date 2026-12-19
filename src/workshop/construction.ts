import { midpoint, translate, type Pt } from "./plane.ts";

export type Shape = keyof typeof proofs;
export type Drawing = {
  points: Record<string, Pt>;
  outline: string;
  guides: string[];
  circles: string[];
};

// One symbol per vertex keeps both the diagram and the paths readable. O denotes the centre.
export const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export const maxSides = alphabet.length;
export const anchorCount = (shape: Shape) =>
  shape === "parallel" || shape === "midline" || shape === "centroid" ? 3 : 2;

// Integer triples [u,v,d] encode A + (u AB + v R(AB))/d, R(x,y)=(y,-x).
// The renderer and the symbolic checker must share the same coefficients.
type Offsets = Record<string, [number, number, number]>;
export const offsets: Partial<Record<Shape, Offsets>> = {
  isosceles: { C: [2,3,4], M: [1,0,2] },
  right: { C: [0,3,4], M: [4,3,8] },
  rightIso: { C: [0,1,1], M: [1,1,2] },
  square: { C: [1,1,1], D: [0,1,1], O: [1,1,2] },
  rectangle: { C: [5,3,5], D: [0,3,5], O: [5,3,10] },
  rhombus: { C: [8,4,5], D: [3,4,5], O: [4,2,5], H: [3,0,5] },
  kite: { C: [3,3,2], D: [0,1,1], O: [1,1,2] },
  trapezoid: { C: [4,3,5], D: [1,3,5] },
  rightTrap: { C: [3,3,5], D: [0,3,5], H: [3,0,5] },
};

export function construct(shape: Shape, a: Pt, b: Pt, c?: Pt, sideCount = 7): Drawing | null {
  if (![a, b, ...(c ? [c] : [])].every(p => Number.isFinite(p.x) && Number.isFinite(p.y))) return null;
  const x = b.x - a.x, y = b.y - a.y;
  const length = Math.hypot(x, y);
  if (length < 1e-8) return null;
  const m = midpoint(a, b);
  // Coordinates along AB and its quarter-turn in screen space, in units of AB.
  const at = (u: number, v: number): Pt => ({ x: a.x + u*x + v*y, y: a.y + u*y - v*x });
  const figure = (extra: Record<string, Pt>, outline: string, ...guides: string[]): Drawing =>
    ({ points: { A: a, B: b, ...extra }, outline, guides, circles: [] });
  const extra = Object.fromEntries(Object.entries(offsets[shape] ?? {}).map(
    ([key, [u,v,d]]) => [key, at(u/d, v/d)]
  ));
  switch (shape) {
    case "isosceles": return figure(extra, "ABC", "CM");
    case "right":
    case "rightIso": return figure(extra, "ABC", "AM");
    case "square":
    case "rectangle":
    case "kite":
    case "trapezoid": return figure(extra, "ABCD", "AC", "BD");
    case "rhombus": return figure(extra, "ABCD", "AC", "BD", "HD");
    case "rightTrap": return figure(extra, "ABCD", "CH");
    case "regular":
    case "pentagon":
    case "hexagon":
    case "octagon": {
      const n = shape === "regular" ? sideCount : sides[shape];
      if (!Number.isInteger(n) || n < 3 || n > maxSides) return null;
      const outline = alphabet.slice(0, n);
      const step = 2 * Math.PI / n;
      const vertices: Record<string, Pt> = {};
      let u = 1, v = 0;
      for (let i = 2; i < n; i++) {
        u += Math.cos((i - 1) * step);
        v += Math.sin((i - 1) * step);
        vertices[outline[i]!] = at(u, v);
      }
      vertices.O = at(.5, .5 / Math.tan(step / 2));
      return figure(vertices, outline, "OA", "OB");
    }
  }
  if (shape === "equilateral") {
    const h = Math.sqrt(3) / 2;
    const apex = { x: m.x + h * y, y: m.y - h * x };
    return { points: { A: a, B: b, C: apex, M: m }, outline: "ABC", guides: ["CM"], circles: ["A", "B"] };
  }
  if (!c || Math.abs(x * (c.y - a.y) - y * (c.x - a.x)) < 1e-8 * length) return null;
  if (shape === "centroid") {
    const g = { x: (a.x + b.x + c.x)/3, y: (a.y + b.y + c.y)/3 };
    return figure({ C: c, M: midpoint(b,c), N: midpoint(c,a), P: m, G: g }, "ABC", "AM", "BN", "CP");
  }
  if (shape === "parallel") {
    return { points: { A: a, B: b, C: c, D: translate(b, c, a), O: midpoint(a, c) }, outline: "ABCD", guides: ["AC", "BD"], circles: [] };
  }
  return { points: { A: a, B: b, C: c, M: m, N: midpoint(a, c) }, outline: "ABC", guides: ["MN"], circles: [] };
}

const sides = { pentagon: 5, hexagon: 6, octagon: 8 } as const;

function regular(name: [string, string], n: number) {
  const degrees = (p: number) => p % n === 0 ? String(p / n) : "(" + p + "/" + n + ")";
  const turn = degrees(360), inner = degrees(180 * (n - 2));
  return {
    name,
    build: [`Dựng tam giác cân OAB có đáy AB và góc ở đỉnh O bằng ${turn}°. Quay B quanh O từng bước ${turn}° theo chiều từ A đến B để lấy các đỉnh còn lại. Nối các đỉnh liên tiếp rồi khép kín.`, `Construct an isosceles triangle OAB with base AB and apex angle ${turn}°. Rotate B about O in steps of ${turn}° in the direction from A to B. Connect consecutive vertices and close the polygon.`],
    claim: [`Các đỉnh cùng thuộc đường tròn tâm O. Cả ${n} cạnh bằng nhau và mỗi góc trong bằng ${inner}°.`, `All vertices lie on a circle centred at O. All ${n} sides are equal and each interior angle is ${inner}°.`],
    steps: [
      [`Phép quay giữ nguyên khoảng cách đến O. Sau ${n} bước từ A, tổng góc quay là 360°, nên các đỉnh chia đường tròn thành ${n} cung bằng nhau.`, `Rotation preserves distance from O. After ${n} steps from A the total turn is 360°, dividing the circle into ${n} equal arcs.`],
      ["Các cung bằng nhau trên cùng đường tròn căng các dây bằng nhau. Các dây này là các cạnh của đa giác.", "Equal arcs of one circle have equal chords. These chords are the sides."],
      [`Mỗi tam giác tạo bởi O và hai đỉnh kề nhau có hai góc đáy bằng (180° − ${turn}°)/2. Mỗi góc trong ghép từ hai góc đáy nên bằng ${inner}°.`, `Each triangle formed by O and adjacent vertices has base angles (180° − ${turn}°)/2. Two such angles give an interior angle of ${inner}°.`],
    ],
  } as const;
}

export const regularProof = (n: number) => regular(
  [`Đa giác đều ${n} cạnh`, `Regular ${n}-gon`], n
);

export const proofs = {
  regular: regular(["Tùy chọn số cạnh", "Custom polygon"], 7),
  isosceles: {
    name: ["Tam giác cân", "Isosceles triangle"],
    build: ["Lấy trung điểm M của AB. Trên đường vuông góc với AB tại M, lấy C sao cho CM = 3AB/4. Nối CA, CB.", "Mark midpoint M of AB. On the perpendicular at M choose C with CM = 3AB/4. Draw CA and CB."],
    claim: ["CA = CB, hai góc đáy bằng nhau và CM là phân giác góc ACB.", "CA = CB, the base angles are equal and CM bisects angle ACB."],
    steps: [
      ["AM = BM, CM chung và ∠AMC = ∠BMC = 90°. Hai tam giác AMC và BMC bằng nhau theo cạnh–góc–cạnh.", "AM = BM, CM is shared and ∠AMC = ∠BMC = 90°. Triangles AMC and BMC are congruent by SAS."],
      ["Các cạnh và góc tương ứng bằng nhau nên CA = CB, ∠CAB = ∠CBA và ∠ACM = ∠MCB.", "Corresponding parts give CA = CB, ∠CAB = ∠CBA and ∠ACM = ∠MCB."],
    ],
  },
  right: {
    name: ["Tam giác vuông", "Right triangle"],
    build: ["Tại A dựng AC vuông góc AB với AC = 3AB/4. Nối BC, lấy trung điểm M của BC và nối AM.", "Draw AC perpendicular to AB with AC = 3AB/4. Join BC and connect its midpoint M to A."],
    claim: ["AC, AB, BC tỉ lệ 3 : 4 : 5. M cách đều ba đỉnh.", "AC, AB and BC are in the ratio 3 : 4 : 5. M is equidistant from all three vertices."],
    steps: [
      ["Đặt AB = 4u với u > 0. Theo Pythagore, BC² = (3u)² + (4u)² = 25u², nên BC = 5u.", "Write AB = 4u with u > 0. Pythagoras gives BC² = (3u)² + (4u)² = 25u², hence BC = 5u."],
      ["Trong hệ trục gốc A dọc theo AB và AC, M có tọa độ (2u, 3u/2). Do đó AM² = 25u²/4 nên AM = 5u/2 = BM = CM.", "With origin A and axes along AB and AC, M is (2u, 3u/2). Thus AM² = 25u²/4 and AM = 5u/2 = BM = CM."],
    ],
  },
  rightIso: {
    name: ["Tam giác vuông cân", "Isosceles right triangle"],
    build: ["Tại A dựng AC vuông góc AB và AC = AB. Nối BC rồi nối A với trung điểm M của BC.", "Construct AC perpendicular and equal to AB. Draw BC and join A to its midpoint M."],
    claim: ["Hai góc nhọn bằng 45°, BC = AB√2 và AM vuông góc BC.", "Both acute angles are 45°, BC = AB√2 and AM is perpendicular to BC."],
    steps: [
      ["AB = AC nên hai góc ở B và C bằng nhau. Tổng của chúng là 90°, mỗi góc bằng 45°.", "AB = AC gives equal angles at B and C. They sum to 90°, so each is 45°."],
      ["Theo Pythagore, BC² = 2AB² nên BC = AB√2. A cách đều B và C nên nằm trên đường trung trực của BC đi qua M.", "Pythagoras gives BC² = 2AB², hence BC = AB√2. A is equidistant from B and C, so AM is the perpendicular bisector of BC."],
    ],
  },
  rectangle: {
    name: ["Hình chữ nhật", "Rectangle"],
    build: ["Dựng AD vuông góc AB với AD = 3AB/5. Qua D và B lần lượt kẻ các đường song song AB và AD, cắt nhau ở C. Nối hai đường chéo, gọi giao điểm là O.", "Draw AD perpendicular to AB with AD = 3AB/5. Parallels to AB through D and AD through B meet at C. Let the diagonals meet at O."],
    claim: ["ABCD có bốn góc vuông. O cách đều cả bốn đỉnh.", "ABCD has four right angles. O is equidistant from all four vertices."],
    steps: [
      ["Hai cặp cạnh đối song song và góc A vuông nên cả bốn góc đều vuông. Hai đường chéo của hình bình hành chia đôi nhau tại O.", "Both pairs of opposite sides are parallel and angle A is right, so all four angles are right. Parallelogram diagonals bisect each other at O."],
      ["BC = AD nên AC² = AB² + BC² = AB² + AD² = BD². Hai đường chéo bằng nhau nên bốn nửa đường chéo bằng nhau.", "BC = AD gives AC² = AB² + BC² = AB² + AD² = BD². The diagonals are equal, so their four halves are equal."],
    ],
  },
  rhombus: {
    name: ["Hình thoi", "Rhombus"],
    build: ["Lấy H trên AB với AH = 3AB/5. Dựng HD vuông góc AB và HD = 4AB/5. Hoàn thành hình bình hành ABCD rồi nối hai đường chéo cắt nhau tại O.", "Take H on AB with AH = 3AB/5. Draw HD perpendicular to AB with HD = 4AB/5. Complete parallelogram ABCD and intersect its diagonals at O."],
    claim: ["Bốn cạnh bằng nhau. AC vuông góc BD và chia đôi góc DAB.", "All sides are equal. AC is perpendicular to BD and bisects angle DAB."],
    steps: [
      ["AD² = AH² + HD² = (9 + 16)AB²/25 = AB². Vậy AD = AB. Các cạnh đối của hình bình hành bằng nhau nên bốn cạnh bằng nhau.", "AD² = AH² + HD² = (9 + 16)AB²/25 = AB², so AD = AB. Opposite sides are equal, hence all four are equal."],
      ["A và C cùng cách đều B, D nên AC là trung trực của BD. Hai tam giác DAC và BAC bằng nhau theo cạnh–cạnh–cạnh nên ∠DAC = ∠CAB.", "A and C are each equidistant from B and D, so AC bisects BD perpendicularly. Triangles DAC and BAC are congruent by SSS, giving ∠DAC = ∠CAB."],
    ],
  },
  kite: {
    name: ["Hình diều", "Kite"],
    build: ["Dựng AD vuông góc và bằng AB. Lấy trung điểm O của BD, kéo dài AO qua O đến C sao cho OC = 2AO. Nối BC và CD.", "Draw AD perpendicular and equal to AB. Mark midpoint O of BD. Extend AO beyond O to C with OC = 2AO. Join BC and CD."],
    claim: ["AB = AD, CB = CD. AC là trung trực của BD và chia đôi hai góc ở A và C.", "AB = AD and CB = CD. AC bisects BD perpendicularly and bisects the angles at A and C."],
    steps: [
      ["AB = AD nên A thuộc đường trung trực của BD. Đường này qua O và trùng với AC vì A, O, C thẳng hàng.", "AB = AD puts A on the perpendicular bisector of BD. This line passes through O and coincides with AC."],
      ["C cũng thuộc đường trung trực nên CB = CD. Hai tam giác ABC và ADC bằng nhau theo cạnh–cạnh–cạnh với AC chung, suy ra các cặp góc tương ứng tại A và C bằng nhau.", "C lies on that bisector, so CB = CD. Triangles ABC and ADC are congruent by SSS with AC shared, giving equal corresponding angles at A and C."],
    ],
  },
  trapezoid: {
    name: ["Hình thang cân", "Isosceles trapezoid"],
    build: ["Chia AB thành năm phần bằng nhau. Tại hai điểm chia gần A và B nhất, dựng hai đoạn vuông góc cùng phía dài 3AB/5, có đầu mút D và C. Nối các cạnh và hai đường chéo.", "Divide AB into five equal parts. At the marks nearest A and B erect perpendiculars of length 3AB/5 on the same side to D and C respectively. Draw the sides and diagonals."],
    claim: ["AB ∥ CD, AD = BC, hai góc ở đáy AB bằng nhau và AC = BD.", "AB ∥ CD, AD = BC, the angles at base AB are equal and AC = BD."],
    steps: [
      ["C và D cùng phía và cách đường thẳng AB một khoảng bằng nhau nên CD ∥ AB.", "C and D lie on the same side of AB at equal distances from it, so CD ∥ AB."],
      ["Phép đối xứng qua trung trực AB đổi A thành B và D thành C vì hai điểm chia đối xứng và hai đoạn dựng bằng nhau. Phép đối xứng bảo toàn độ dài và góc nên AD = BC, ∠DAB = ∠CBA và AC = BD.", "Reflection in the perpendicular bisector of AB exchanges A with B and D with C because the marks are symmetric and the perpendiculars equal. Reflection preserves lengths and angles, giving AD = BC, ∠DAB = ∠CBA and AC = BD."],
    ],
  },
  rightTrap: {
    name: ["Hình thang vuông", "Right trapezoid"],
    build: ["Lấy H trên AB sao cho AH = 3AB/5. Từ A và H dựng AD và HC vuông góc AB, cùng phía và cùng dài 3AB/5. Nối DC, CB.", "Choose H on AB with AH = 3AB/5. Erect AD and HC perpendicular to AB on the same side, each of length 3AB/5. Join DC and CB."],
    claim: ["AB ∥ DC, hai góc A và D vuông. Diện tích ABCD bằng 12AB²/25.", "AB ∥ DC and angles A and D are right. The area of ABCD is 12AB²/25."],
    steps: [
      ["AD và HC song song, bằng nhau nên AHCD là hình bình hành có góc vuông. Do đó DC ∥ AB, ∠ADC = 90° và DC = AH.", "AD and HC are parallel and equal, so AHCD is a parallelogram with a right angle. Thus DC ∥ AB, ∠ADC = 90° and DC = AH."],
      ["Đặt AB = 5u. Hình chữ nhật AHCD có diện tích 9u². Tam giác vuông HBC có diện tích 2u × 3u/2 = 3u². Tổng là 12u² = 12AB²/25.", "Let AB = 5u. Rectangle AHCD has area 9u². Right triangle HBC has area 2u × 3u/2 = 3u². Their sum is 12u² = 12AB²/25."],
    ],
  },
  centroid: {
    name: ["Trọng tâm tam giác", "Triangle centroid"],
    build: ["Với ba điểm A, B, C không thẳng hàng, lấy M, N, P lần lượt là trung điểm BC, CA, AB. Nối AM, BN, CP.", "For non-collinear A, B, C, mark M, N, P as the midpoints of BC, CA, AB respectively. Draw AM, BN and CP."],
    claim: ["Ba trung tuyến đồng quy tại G. AG = 2GM, BG = 2GN và CG = 2GP.", "The medians meet at G. AG = 2GM, BG = 2GN and CG = 2GP."],
    steps: [
      ["Trong hệ tọa độ Oxy, gọi a, b, c là các vectơ vị trí của ba đỉnh. Xét G có vectơ vị trí g = (a + b + c)/3.", "In Cartesian coordinates let a, b, c denote the position vectors of the vertices. Define G by its position vector g = (a + b + c)/3."],
      ["Vectơ vị trí của M là m = (b + c)/2. Suy ra g − a = (2/3)(m − a), nên G nằm trên AM và AG = 2GM.", "The position vector of M is m = (b + c)/2. Thus g − a = (2/3)(m − a), placing G on AM with AG = 2GM."],
      ["Đổi vòng A, B, C không làm thay đổi g. Cùng phép tính cho BN và CP cho thấy chính G nằm trên cả hai và chia mỗi đoạn theo tỉ số 2 : 1 kể từ đỉnh.", "Cycling A, B and C leaves g unchanged. Applying the same calculation to BN and CP places the same G on both in the ratio 2 : 1 from the vertex."],
    ],
  },
  pentagon: regular(["Ngũ giác đều", "Regular pentagon"], sides.pentagon),
  hexagon: regular(["Lục giác đều", "Regular hexagon"], sides.hexagon),
  octagon: regular(["Bát giác đều", "Regular octagon"], sides.octagon),
  equilateral: {
    name: ["Tam giác đều", "Equilateral triangle"],
    build: ["Vẽ hai đường tròn tâm A và B cùng bán kính AB. Chọn một giao điểm C, nối CA và CB. Lấy trung điểm M của AB, nối CM.", "Draw circles centred at A and B with radius AB. Join either intersection C to A and B. Join C to the midpoint M of AB."],
    claim: ["AB = BC = CA. Mỗi góc bằng 60°. CM vuông góc AB và chia đôi góc ACB.", "AB = BC = CA. Each angle is 60°. CM is perpendicular to AB and bisects angle ACB."],
    steps: [
      ["C thuộc cả hai đường tròn nên AC = AB và BC = AB theo định nghĩa bán kính.", "C lies on both circles, so AC = AB and BC = AB by the definition of radius."],
      ["Các cạnh bằng nhau có góc đối diện bằng nhau. Tổng ba góc là 180° nên mỗi góc bằng 60°.", "Equal sides face equal angles. The three angles sum to 180°, so each is 60°."],
      ["Hai tam giác ACM và BCM bằng nhau theo cạnh–cạnh–cạnh vì AC = BC, AM = BM và CM chung. Do đó ∠ACM = ∠BCM, còn ∠AMC và ∠BMC bằng nhau và kề bù nên cùng bằng 90°.", "Triangles ACM and BCM are congruent by SSS since AC = BC, AM = BM and CM is shared. Thus ∠ACM = ∠BCM, and the equal supplementary angles AMC and BMC are both 90°."],
    ],
  },
  square: {
    name: ["Hình vuông", "Square"],
    build: ["Dựng AD vuông góc AB tại A, lấy AD = AB. Qua D kẻ đường song song AB, qua B kẻ đường song song AD. Gọi giao điểm là C. Nối AC và BD, cắt nhau tại O.", "Construct AD perpendicular to AB at A with AD = AB. Intersect the parallel to AB through D and the parallel to AD through B at C. Let AC and BD meet at O."],
    claim: ["ABCD là hình vuông. Hai đường chéo bằng nhau, vuông góc và cắt nhau tại trung điểm mỗi đường.", "ABCD is a square. Its diagonals are equal, perpendicular and bisect each other."],
    steps: [
      ["Hai cặp cạnh đối song song nên ABCD là hình bình hành. Vì góc A vuông và AB = AD, cả bốn góc đều vuông và bốn cạnh bằng nhau.", "Both pairs of opposite sides are parallel, giving a parallelogram. Since A is a right angle and AB = AD, all angles are right and all sides equal."],
      ["Theo tính chất hình bình hành, O là trung điểm mỗi đường chéo. Theo Pythagore, AC² = AB² + BC² = AB² + AD² = BD². Hai độ dài dương nên AC = BD.", "Parallelogram diagonals bisect each other at O. By Pythagoras, AC² = AB² + BC² = AB² + AD² = BD². Both lengths are positive, so AC = BD."],
      ["AB = AD và CB = CD nên A và C cùng thuộc đường trung trực của BD. Vậy AC vuông góc BD.", "AB = AD and CB = CD put both A and C on the perpendicular bisector of BD. Hence AC is perpendicular to BD."],
    ],
  },
  parallel: {
    name: ["Hình bình hành", "Parallelogram"],
    build: ["Qua A kẻ đường song song BC, qua C kẻ đường song song AB. Hai đường cắt nhau tại D. Gọi O là giao điểm AC và BD.", "Draw parallels to BC through A and to AB through C. They meet at D. Let AC meet BD at O."],
    claim: ["ABCD là hình bình hành. AB = CD, AD = BC và OA = OC, OB = OD.", "ABCD is a parallelogram. AB = CD, AD = BC and OA = OC, OB = OD."],
    steps: [
      ["Theo cách dựng, AB ∥ CD và AD ∥ BC. Đây là định nghĩa hình bình hành.", "By construction AB ∥ CD and AD ∥ BC, the definition of a parallelogram."],
      ["Do các góc so le trong, ∠BAC = ∠DCA và ∠BCA = ∠DAC. Với AC chung, hai tam giác BAC và DCA bằng nhau theo góc–cạnh–góc. Suy ra AB = CD và BC = AD.", "Alternate interior angles give ∠BAC = ∠DCA and ∠BCA = ∠DAC. With AC shared, triangles BAC and DCA are congruent by ASA. Hence AB = CD and BC = AD."],
      ["Vì AB ∥ CD nên ∠BAO = ∠DCO và ∠ABO = ∠CDO. Kết hợp AB = CD, hai tam giác ABO và CDO bằng nhau theo góc–cạnh–góc. Vậy OA = OC và OB = OD.", "Since AB ∥ CD, ∠BAO = ∠DCO and ∠ABO = ∠CDO. With AB = CD, triangles ABO and CDO are congruent by ASA. Thus OA = OC and OB = OD."],
    ],
  },
  midline: {
    name: ["Đường trung bình", "Triangle midsegment"],
    build: ["Nối A, B, C thành tam giác. Lấy M là trung điểm AB và N là trung điểm AC. Nối MN.", "Join A, B and C. Mark the midpoints M of AB and N of AC. Draw MN."],
    claim: ["MN ∥ BC, MN = BC/2. Diện tích tam giác AMN bằng 1/4 diện tích tam giác ABC.", "MN ∥ BC and MN = BC/2. Triangle AMN has one quarter the area of ABC."],
    steps: [
      ["Theo định nghĩa trung điểm, AM/AB = AN/AC = 1/2. Hai tam giác AMN và ABC có góc A chung nên đồng dạng theo cạnh–góc–cạnh.", "By definition AM/AB = AN/AC = 1/2. With angle A shared, triangles AMN and ABC are similar by SAS."],
      ["Từ đồng dạng, MN/BC = 1/2 và ∠AMN = ∠ABC. Hai góc đồng vị bằng nhau nên MN ∥ BC.", "Similarity gives MN/BC = 1/2 and ∠AMN = ∠ABC. Equal corresponding angles imply MN ∥ BC."],
      ["Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng, nên bằng (1/2)² = 1/4.", "The area ratio of similar triangles is the square of the length ratio, so it is (1/2)² = 1/4."],
    ],
  },
} as const;
