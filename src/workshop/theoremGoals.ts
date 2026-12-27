import { ninePoints } from "./plane.ts";
import type { Named } from "./linkedFigures.ts";

export const newGoals = {
  ceva: ["Ceva · ba đường đồng quy", "Ceva · concurrent cevians"],
  menelaus: ["Menelaus · ba điểm thẳng hàng", "Menelaus · collinear points"],
  stewart: ["Định lý Stewart", "Stewart’s theorem"],
  ptolemy: ["Định lý Ptolemy", "Ptolemy’s theorem"],
  angle: ["Góc định hướng bằng nhau", "Equal directed angles"],
  pythagoras: ["Định lý Pythagore", "Pythagorean theorem"],
  median: ["Trung tuyến và hệ thức Apollonius", "Median and Apollonius’ theorem"],
  parallelogram: ["Đẳng thức hình bình hành", "Parallelogram law"],
  ratio: ["Tỉ số phân giác", "Angle bisector ratio"],
  product: ["Tích độ dài từ một điểm", "Products of distances from a point"],
  tangent: ["Tiếp tuyến tại một điểm", "Tangent at a point"],
  equalArea: ["Hai tam giác cùng diện tích", "Equal triangle areas"],
  similar: ["Hai tam giác đồng dạng", "Similar triangles"],
  congruent: ["Hai tam giác bằng nhau", "Congruent triangles"],
  concurrent: ["Ba đường thẳng đồng quy", "Concurrent lines"],
  thales: ["Thales · góc chắn nửa đường tròn", "Thales · angle in a semicircle"],
  isosceles: ["Tam giác cân · hai góc đáy", "Isosceles triangle · base angles"],
  midsegment: ["Đường trung bình tam giác", "Triangle midsegment"],
  perpBisector: ["Trung trực · cách đều hai đầu", "Perpendicular bisector · equidistant"],
  equalChords: ["Hai dây bằng nhau cách đều tâm", "Equal chords are equidistant from the center"],
  twoTangents: ["Hai tiếp tuyến từ một điểm", "Two tangents from one point"],
  polar: ["Đường cực và dây tiếp điểm", "Polar and chord of contact"],
  inverse: ["Hai điểm nghịch đảo", "Inverse points"],
  leibniz: ["Hệ thức Leibniz về trọng tâm", "Leibniz’s centroid identity"],
  euler: ["Đường thẳng Euler", "Euler line"],
  ninePoint: ["Đường tròn chín điểm", "Nine-point circle"],
} as const;
export type NewGoal = keyof typeof newGoals;
export function extended(k: string): k is NewGoal {
  return Object.hasOwn(newGoals, k);
}

// Each path refers to indices in the user's selection, not fixed point names.
export const diagrams = {
  ceva: ["0120", "03", "14", "25"],
  menelaus: ["0120", "345", "05", "15", "13", "23", "24", "04"],
  stewart: ["0120", "03", "13", "23"],
  ptolemy: ["01230", "02", "13"],
  angle: ["012", "345", "02", "35"],
  pythagoras: ["102", "12"],
  median: ["0120", "03"],
  parallelogram: ["01230", "02", "13"],
  ratio: ["0120", "13"],
  product: ["102", "304"],
  tangent: ["02", "23"],
  equalArea: ["0120", "3453"],
  similar: ["0120", "3453"],
  congruent: ["0120", "3453"],
  concurrent: ["01", "23", "45"],
  thales: ["0120", "03", "13", "23"],
  isosceles: ["0120"],
  midsegment: ["0120", "34", "03", "04"],
  perpBisector: ["12", "03", "13", "23"],
  equalChords: ["12", "34", "01", "02", "03", "04"],
  twoTangents: ["324", "304", "02"],
  polar: ["324", "34", "02", "304"],
  inverse: ["01", "02", "03"],
  leibniz: ["0120", "04", "14", "24", "34"],
  euler: ["0120", "345"],
  ninePoint: ["0120", "34"],
} as const;

export const guidance = {
  ceva: [
    "Chọn ba đỉnh tam giác. Ở ba ô sau, chọn lần lượt một điểm trên đường chứa cạnh đối diện mỗi đỉnh. Tránh các đỉnh và trường hợp ba đường nối song song.",
    "Choose three triangle vertices, then a nonvertex point on each opposite side line in the same order. Parallel cevians are excluded.",
  ],
  menelaus: [
    "Chọn ba đỉnh tam giác. Ở ba ô sau, chọn lần lượt giao điểm của một đường cắt với cạnh đối diện mỗi đỉnh hoặc phần kéo dài. Đường cắt không được đi qua đỉnh.",
    "Choose three triangle vertices, then the intersections of a transversal with their opposite side lines, in order. Avoid the vertices.",
  ],
  stewart: [
    "Chọn đỉnh, hai đầu đáy rồi một điểm khác trên đường thẳng chứa đáy. Chiều dương đi từ điểm thứ hai đến điểm thứ ba.",
    "Choose the apex, the two base endpoints, then another point on the base line. Orient the base from the second point to the third.",
  ],
  ptolemy: [
    "Chọn bốn điểm bất kỳ. Thứ tự chọn quyết định tích độ dài nằm ở vế trái. Để xét tứ giác nội tiếp, hãy đi theo thứ tự quanh hình.",
    "Choose any four points. Their order determines the product on the left. To test a cyclic quadrilateral, follow its boundary.",
  ],
  angle: [
    "Chọn hai bộ ba điểm không thẳng hàng. Điểm giữa mỗi bộ là đỉnh góc. Hai góc định hướng được xem là bằng nhau nếu chênh nhau một bội của 180°.",
    "Choose two noncollinear triples. The middle point of each triple is the vertex. Compare directed angles modulo 180°.",
  ],
  pythagoras: [
    "Chọn A, B, C tạo thành tam giác. Góc cần kiểm tra ở A.",
    "Choose a triangle A, B, C. The tested angle is at A.",
  ],
  median: [
    "Chọn tam giác A, B, C rồi trung điểm M của BC.",
    "Choose triangle A, B, C and the midpoint M of BC.",
  ],
  parallelogram: ["Chọn bốn đỉnh theo thứ tự quanh hình.", "Choose four vertices in boundary order."],
  ratio: [
    "Chọn tam giác A, B, C rồi điểm D. Kiểm tra AD/DC = AB/BC. Để suy ra phân giác trong, D phải nằm giữa A và C.",
    "Choose triangle A, B, C and point D. The ratio AD/DC = AB/BC implies an internal bisector only if D lies between A and C.",
  ],
  product: [
    "Chọn điểm gốc, rồi hai cặp đầu mút. Chọn cùng một điểm ở hai ô cuối để lấy bình phương độ dài.",
    "Choose the common point followed by two pairs of endpoints. Repeat the last point to test a squared length.",
  ],
  tangent: [
    "Chọn tâm O, điểm R xác định bán kính, tiếp điểm T và điểm P khác T trên đường cần xét.",
    "Choose center O, radius point R, contact point T and another point P on the tested line.",
  ],
  equalArea: [
    "Chọn hai tam giác không suy biến ABC và DEF. Có thể dùng chung đỉnh.",
    "Choose two nondegenerate triangles ABC and DEF. Vertices may be shared.",
  ],
  similar: [
    "Chọn hai tam giác theo thứ tự tương ứng A ↔ D, B ↔ E, C ↔ F.",
    "Match the vertices of two triangles in order A ↔ D, B ↔ E, C ↔ F.",
  ],
  congruent: [
    "Chọn hai tam giác theo thứ tự tương ứng A ↔ D, B ↔ E, C ↔ F.",
    "Match the vertices of two triangles in order A ↔ D, B ↔ E, C ↔ F.",
  ],
  concurrent: [
    "Ghép các điểm 1–2, 3–4 và 5–6 thành ba đường thẳng. Mỗi cặp đường phải có một giao điểm duy nhất.",
    "Use points 1–2, 3–4 and 5–6 to define the lines. Each pair of lines must have a unique intersection.",
  ],
  twoTangents: [
    "Chọn tâm O, điểm R trên đường tròn, điểm P ở ngoài rồi hai tiếp điểm phân biệt T, U.",
    "Choose center O, radius point R, exterior point P and distinct contact points T, U.",
  ],
  polar: [
    "Chọn tâm O, điểm R trên đường tròn, điểm P ở ngoài, hai tiếp điểm T, U rồi trung điểm H của TU.",
    "Choose center O, radius point R, exterior point P, contact points T, U and midpoint H of TU.",
  ],
  inverse: [
    "Chọn tâm O, điểm R xác định bán kính, điểm P khác O rồi ảnh Q trên cùng tia OP. Điểm trên đường tròn là ảnh của chính nó.",
    "Choose center O, radius point R, a point P other than O and its image Q on ray OP. The circle’s points are fixed.",
  ],
  leibniz: [
    "Chọn tam giác ABC, trọng tâm G rồi điểm P tùy ý. P có thể trùng G hoặc một đỉnh.",
    "Choose triangle ABC, its centroid G and any point P. P may coincide with G or a vertex.",
  ],
  euler: [
    "Chọn tam giác ABC, tâm ngoại tiếp O, trọng tâm G rồi trực tâm H. Tam giác đều có ba tâm trùng nhau nên không xác định một đường duy nhất.",
    "Choose triangle ABC, circumcenter O, centroid G and orthocenter H. In an equilateral triangle the three centers coincide and do not specify a unique line.",
  ],
  ninePoint: [
    "Chọn tam giác ABC, tâm ngoại tiếp O, trực tâm H rồi trung điểm N của OH. Các chấm nhỏ đánh dấu chín điểm, có thể trùng nhau.",
    "Choose triangle ABC, circumcenter O, orthocenter H and midpoint N of OH. Small dots mark the nine points, some of which may coincide.",
  ],
  thales: [
    "Chọn hai đầu đường kính A, B, điểm C nằm trên đường tròn và trung điểm M của AB. Khi M là trung điểm AB và MA = MC, góc ACB vuông.",
    "Choose diameter endpoints A, B, a point C on the circle and the midpoint M of AB. When M is the midpoint of AB and MA = MC, angle ACB is right.",
  ],
  isosceles: [
    "Chọn đỉnh cân A trước, rồi hai đỉnh đáy B, C. Kiểm tra AB = AC và hai góc đáy B, C bằng nhau.",
    "Choose the apex A first, then the base vertices B, C. Check AB = AC and the equal base angles at B and C.",
  ],
  midsegment: [
    "Chọn tam giác A, B, C rồi trung điểm M của AB và trung điểm N của AC. Khi đó MN ∥ BC và 2MN = BC.",
    "Choose triangle A, B, C, the midpoint M of AB and the midpoint N of AC. Then MN ∥ BC and 2MN = BC.",
  ],
  perpBisector: [
    "Chọn điểm P, hai đầu đoạn AB rồi trung điểm M của AB. Nếu M là trung điểm AB và PM ⟂ AB thì PA = PB.",
    "Choose a point P, segment endpoints A, B and the midpoint M of AB. If M is the midpoint of AB and PM ⟂ AB, then PA = PB.",
  ],
  equalChords: [
    "Chọn tâm O rồi hai dây phân biệt AB và CD. Khi bốn điểm cùng thuộc đường tròn tâm O và AB = CD, hai dây cách đều O.",
    "Choose center O then two distinct chords AB and CD. When all four points lie on the circle centered at O and AB = CD, both chords are equally distant from O.",
  ],
} as const;
export const goalSizes = {
  ceva: 6,
  menelaus: 6,
  stewart: 4,
  ptolemy: 4,
  angle: 6,
  pythagoras: 3,
  median: 4,
  parallelogram: 4,
  ratio: 4,
  product: 5,
  tangent: 4,
  equalArea: 6,
  similar: 6,
  congruent: 6,
  concurrent: 6,
  thales: 4,
  isosceles: 3,
  midsegment: 5,
  perpBisector: 4,
  equalChords: 5,
  twoTangents: 5,
  polar: 6,
  inverse: 4,
  leibniz: 5,
  euler: 6,
  ninePoint: 6,
} as const;

export const reasons = {
  ceva: [
    "Kiểm tra vị trí trên ba đường chứa cạnh và sự đồng quy hữu hạn. Theo Ceva, ba tỉ số có hướng nhân lại bằng 1.",
    "Check side incidences and finite concurrency. By Ceva the product of signed ratios is 1.",
  ],
  menelaus: [
    "Kiểm tra vị trí trên ba đường chứa cạnh và sự thẳng hàng của ba giao điểm. Theo Menelaus, tích các tỉ số có hướng bằng −1.",
    "Check the three side incidences and collinearity of the intersections. By Menelaus the signed product is −1.",
  ],
  stewart: [
    "Kiểm tra điểm thứ tư thuộc đường thẳng đáy. Đặt t là phần có hướng của đáy tính từ đỉnh thứ hai. Khai triển bình phương độ dài đến điểm chia theo t.",
    "Check incidence with the base line. Write the fourth point at signed fraction t along the base and expand the squared distance from the apex.",
  ],
  ptolemy: [
    "Với thứ tự lồi đã chọn, chứng minh đồng viên bằng định thức rồi áp dụng Ptolemy. Tích hai đường chéo bằng tổng hai tích cạnh đối.",
    "For the selected convex order, establish concyclicity by a determinant and apply Ptolemy. The diagonal product equals the sum of opposite side products.",
  ],
  angle: [
    "Dùng định thức và tích vô hướng để kiểm tra sin của hiệu hai góc bằng 0. Hai góc có thể lệch nhau 180°.",
    "Use cross and dot products to test whether the sine of the difference vanishes. The angles may differ by 180°.",
  ],
  pythagoras: [
    "Khai triển bình phương độ dài cạnh đối diện. Hiệu hai vế bằng hai lần tích vô hướng của hai cạnh xuất phát từ đỉnh đầu.",
    "Expand the squared opposite side. The difference is twice the dot product at the first vertex.",
  ],
  median: [
    "Kiểm tra trung điểm M của BC. Khai triển |AM + MB|² và |AM − MB|² theo vectơ rồi cộng lại để khử tích chéo.",
    "Check M is the midpoint of BC. Add the expansions of |AM + MB|² and |AM − MB|² to cancel the cross terms.",
  ],
  parallelogram: [
    "Hai đường chéo có cùng trung điểm. Bình phương độ dài tổng và hiệu hai vectơ cạnh kề rồi cộng lại để khử tích chéo.",
    "The diagonals must bisect each other. Adding the squared lengths of the sum and difference of adjacent side vectors cancels the cross terms.",
  ],
  ratio: [
    "Các độ dài đều dương. Nhân chéo rồi bình phương để kiểm tra tỉ số.",
    "All lengths are positive. Cross-multiply and square to test the ratio.",
  ],
  product: [
    "Hai tích đều dương nên có thể so sánh bình phương. Đẳng thức này tự nó chưa xác nhận các điểm thẳng hàng.",
    "The positive products can be compared by squaring. The identity alone does not establish collinearity.",
  ],
  tangent: [
    "Tiếp điểm phải thuộc đường tròn và đường thẳng phải vuông góc với bán kính tại tiếp điểm.",
    "The point must lie on the circle and the line must be perpendicular to its radius there.",
  ],
  equalArea: [
    "Trị tuyệt đối của định thức hai vectơ cạnh bằng hai lần diện tích. Bình phương để bỏ dấu do thứ tự đỉnh.",
    "The absolute determinant is twice the area. Squaring removes the orientation sign.",
  ],
  similar: [
    "Đối chiếu ba tỉ số cạnh tương ứng bằng cách nhân chéo các bình phương độ dài.",
    "Cross-multiply the squared lengths to compare all three side ratios.",
  ],
  congruent: [
    "So sánh bình phương ba cặp cạnh tương ứng theo trường hợp cạnh – cạnh – cạnh.",
    "Compare all three corresponding squared lengths by the SSS criterion.",
  ],
  concurrent: [
    "Ba đường đôi một không song song và không trùng nhau. Giao điểm của hai đường đầu phải thuộc đường thứ ba.",
    "The lines are pairwise nonparallel and distinct. The intersection of the first two must lie on the third.",
  ],
  twoTangents: [
    "Hai bán kính vuông góc với các tiếp tuyến tại T và U. Theo Pythagore, PT² = OP² − OT² = OP² − OU² = PU². Hai độ dài dương nên PT = PU.",
    "The radii are perpendicular to the tangents at T and U. Pythagoras gives PT² = OP² − OT² = OP² − OU² = PU². Both lengths are positive, so PT = PU.",
  ],
  polar: [
    "O và P đều cách đều T, U nên OP là trung trực của TU. H là chân đường cao từ T trong tam giác OTP vuông tại T. Hai tam giác OHT và OTP đồng dạng, suy ra OH·OP = OT².",
    "Both O and P are equidistant from T and U, so OP bisects TU at right angles. H is the foot of the altitude from T in right triangle OTP. Similarity of OHT and OTP gives OH·OP = OT².",
  ],
  inverse: [
    "Vì OP và OR khác 0, công thức →OQ = (OR²/OP²)·→OP có hệ số dương. Q nằm trên tia OP và OP·OQ = OR². Đổi vai P và Q cho lại điểm ban đầu.",
    "OP and OR are nonzero, so →OQ = (OR²/OP²)·→OP has a positive scale factor. Q lies on ray OP with OP·OQ = OR². Interchanging P and Q recovers the original point.",
  ],
  leibniz: [
    "Khai triển |→PG + →GA|² và hai bình phương tương tự. Các tích chéo triệt tiêu vì →GA + →GB + →GC = 0. Cũng từ tổng này suy ra AB² + BC² + CA² = 3(GA² + GB² + GC²).",
    "Expand |→PG + →GA|² and the two analogous squares. The cross terms cancel since →GA + →GB + →GC = 0. The same sum gives AB² + BC² + CA² = 3(GA² + GB² + GC²).",
  ],
  euler: [
    "Lấy O làm gốc, gọi a, b, c là ba vectơ đỉnh. Điểm có vectơ h = a + b + c là trực tâm vì (h − a)·(b − c) = |b|² − |c|² = 0 và tương tự ở B, C. Trọng tâm có vectơ h/3.",
    "With O as origin, let a, b, c be the vertex vectors. The point h = a + b + c is the orthocenter since (h − a)·(b − c) = |b|² − |c|² = 0 and likewise at B and C. The centroid vector is h/3.",
  ],
  ninePoint: [
    "Lấy O làm gốc, h = a + b + c và n = h/2. Trung điểm BC và AH có vectơ so với N lần lượt là −a/2 và a/2. Chúng là hai đầu đường kính. Chân đường cao từ A cũng nằm trên đường tròn này vì AH ⟂ BC khi A khác H. Nếu A = H, dùng đường qua A vuông góc BC. Đổi vòng các đỉnh được chín điểm.",
    "With O as origin, h = a + b + c and n = h/2. Relative to N, the midpoints of BC and AH have vectors −a/2 and a/2. They are opposite ends of a diameter. The foot from A lies on this circle because the altitude through A and H is perpendicular to BC, even when A = H. Cycle the vertices to obtain all nine points.",
  ],
  thales: [
    "Vì M là trung điểm AB nên →MB = −→MA. Khai triển cho →CA·→CB = (→CM + →MA)·(→CM − →MA) = CM² − MA² = 0. Hai vectơ khác 0 nên góc ACB vuông.",
    "As M bisects AB, →MB = −→MA. Thus →CA·→CB = (→CM + →MA)·(→CM − →MA) = CM² − MA² = 0. The two nonzero vectors form a right angle at C.",
  ],
  isosceles: [
    "So sánh △ABC với △ACB. Hai cạnh bên bằng nhau và cạnh đáy chung, nên hai tam giác bằng nhau theo cạnh – cạnh – cạnh. Hai góc ở đáy tương ứng bằng nhau.",
    "Compare △ABC and △ACB. Equal legs and the shared base give SSS congruence. Corresponding base angles are equal.",
  ],
  midsegment: [
    "Hai công thức trung điểm cho 2→MN = (A + C) − (A + B) = →BC. Tam giác không suy biến nên hai đường phân biệt. Lấy độ dài được 2MN = BC.",
    "The midpoint formulas give 2→MN = (A + C) − (A + B) = →BC. The nondegenerate triangle keeps the two lines distinct. Taking lengths gives 2MN = BC.",
  ],
  perpBisector: [
    "MA = MB và PM ⟂ AB. Áp dụng Pythagore trong hai tam giác vuông tại M được PA² = PM² + MA² = PM² + MB² = PB². Độ dài không âm nên PA = PB.",
    "MA = MB and PM ⟂ AB. Pythagoras gives PA² = PM² + MA² = PM² + MB² = PB². The lengths are nonnegative, so PA = PB.",
  ],
  equalChords: [
    "Với dây dài l của đường tròn bán kính R, hình chiếu của tâm lên dây là trung điểm. Bình phương khoảng cách là R² − l²/4, kể cả khi dây là đường kính. Hai dây bằng nhau cho cùng một khoảng cách.",
    "The center projects to the midpoint of a chord of length l. The squared distance is R² − l²/4, including zero for a diameter. Equal chords on the same circle give equal distances.",
  ],
} as const;

export type GoalMeasurement = {
  goal: string;
  formula: string;
  error: number;
  signedRatios?: number[];
};

export function measureGoal(k: NewGoal, pts: Named[]): GoalMeasurement | null {
  if (pts.length !== goalSizes[k]) return null;
  const [a, b, c, d, e, f] = pts.map((p) => p.name) as [string, string, string, string, string, string];
  const vec = (i: number, j: number) => ({ x: pts[j]!.x - pts[i]!.x, y: pts[j]!.y - pts[i]!.y });
  const len = (i: number, j: number) => {
    const v = vec(i, j);
    return Math.hypot(v.x, v.y);
  };
  const cross = (u: ReturnType<typeof vec>, v: ReturnType<typeof vec>) => u.x * v.y - u.y * v.x;
  const rel = (x: number, y: number) => Math.abs(x - y) / (x + y);
  const tri = (i: number) => cross(vec(i, i + 1), vec(i, i + 2));
  const eps = 1e-9;
  const scale = Math.max(1, ...pts.map((_, i) => len(0, i)));
  const positive = (i: number, j: number) => len(i, j) > eps * scale;
  const triangle = (i: number) =>
    positive(i, i + 1) &&
    positive(i, i + 2) &&
    positive(i + 1, i + 2) &&
    Math.abs(tri(i)) > eps * len(i, i + 1) * len(i, i + 2);
  const result = (goal: string, formula: string, error: number) =>
    Number.isFinite(error) ? { goal, formula, error: Math.abs(error) } : null;
  const identity = (eq: string, err: number) => result(eq, eq, err);
  if (k === "concurrent") {
    const u = vec(0, 1),
      v = vec(2, 3),
      w = vec(4, 5);
    if (
      !positive(0, 1) ||
      !positive(2, 3) ||
      !positive(4, 5) ||
      Math.abs(cross(u, v)) <= eps * len(0, 1) * len(2, 3) ||
      Math.abs(cross(u, w)) <= eps * len(0, 1) * len(4, 5) ||
      Math.abs(cross(v, w)) <= eps * len(2, 3) * len(4, 5)
    )
      return null;
    const t = cross(vec(0, 2), v) / cross(u, v);
    const ex = vec(4, 0);
    const residual = cross({ x: ex.x + t * u.x, y: ex.y + t * u.y }, w);
    return result(`${a}${b} ∩ ${c}${d} ∩ ${e}${f} ≠ ∅`, "det(ℓ₁, ℓ₂, ℓ₃) = 0", residual / (scale * len(4, 5)));
  }
  if (k === "product") {
    if (![1, 2, 3, 4].every((i) => positive(0, i))) return null;
    return identity(`${a}${b}·${a}${c} = ${a}${d}·${a}${e}`, rel(len(0, 1) * len(0, 2), len(0, 3) * len(0, 4)));
  }
  if (k === "tangent") {
    if (!positive(0, 1) || !positive(0, 2) || !positive(2, 3)) return null;
    const u = vec(0, 2),
      v = vec(2, 3);
    const rule = (b === c ? "" : `${a}${b} = ${a}${c}, `) + `${a}${c} ⟂ ${c}${d}`;
    return identity(
      rule,
      Math.max(rel(len(0, 1), len(0, 2)), Math.abs(u.x * v.x + u.y * v.y) / (len(0, 2) * len(2, 3))),
    );
  }
  const dot = (x: ReturnType<typeof vec>, y: ReturnType<typeof vec>) => x.x * y.x + x.y * y.y;
  const inverseError = (i: number) => {
    const u = vec(0, 2), v = vec(0, i);
    const product = len(0, 2) * len(0, i), r2 = len(0, 1) ** 2;
    return Math.max(Math.abs(cross(u, v)) / product, Math.abs(dot(u, v) - r2) / (product + r2));
  };
  if (k === "inverse") {
    if (![1, 2, 3].every(i => positive(0, i))) return null;
    return result(
      `${a}${c}·${a}${d} = ${a}${b}²`,
      `→${a}${d} = (${a}${b}²/${a}${c}²)·→${a}${c}`,
      inverseError(3),
    );
  }
  if (k === "twoTangents" || k === "polar") {
    const r = len(0, 1), op = len(0, 2);
    if (!positive(0, 1) || op - r <= eps * op || !positive(3, 4) ||
        ![3, 4].every(i => positive(0, i) && positive(2, i))) return null;
    const tangent = (i: number) => Math.max(
      rel(len(0, i), r),
      Math.abs(dot(vec(0, i), vec(i, 2))) / (len(0, i) * len(i, 2)),
    );
    const err = Math.max(tangent(3), tangent(4), rel(len(2, 3), len(2, 4)));
    if (k === "twoTangents") return result(
      `${c}${d} = ${c}${e}`,
      `${c}${d}² = ${c}${e}² = ${a}${c}² − ${a}${b}²`,
      err,
    );
    if (!positive(0, 5)) return null;
    const t = vec(5, 3), u = vec(5, 4);
    return result(
      `${d}${e} ⟂ ${a}${c}, ${a}${f}·${a}${c} = ${a}${b}²`,
      `2${f} = ${d} + ${e}, →${a}${f} = (${a}${b}²/${a}${c}²)·→${a}${c}`,
      Math.max(err, Math.hypot(t.x + u.x, t.y + u.y) / len(3, 4),
        Math.abs(dot(vec(3, 4), vec(0, 2))) / (len(3, 4) * op), inverseError(5)),
    );
  }
  // A diameter is a valid chord. The center and a chord's endpoints
  // need not span a triangle, and the two chords may share one endpoint.
  if (k === "equalChords") {
    if (![1, 2, 3, 4].every(i => positive(0, i)) || !positive(1, 2) || !positive(3, 4)) return null;
    if ((!positive(1, 3) && !positive(2, 4)) || (!positive(1, 4) && !positive(2, 3))) return null;
    const h = (i: number, j: number) => Math.abs(cross(vec(0, i), vec(0, j))) / len(i, j);
    return result(
      `d(${a}, ${b}${c}) = d(${a}, ${d}${e})`,
      `${b}${c} = ${d}${e}, ${a}${b} = ${a}${c} = ${a}${d} = ${a}${e}`,
      Math.max(
        ...[2, 3, 4].map(i => rel(len(0, 1), len(0, i))),
        rel(len(1, 2), len(3, 4)),
        Math.abs(h(1, 2) - h(3, 4)) / len(0, 1),
      ),
    );
  }
  if (!triangle(0)) return null;
  const ab = len(0, 1),
    ac = len(0, 2),
    bc = len(1, 2);
  const centroidError = (i: number) => {
    const u = vec(i, 0), v = vec(i, 1), w = vec(i, 2);
    return Math.hypot(u.x + v.x + w.x, u.y + v.y + w.y) / Math.max(ab, ac, bc);
  };
  if (k === "leibniz") {
    const sum = len(4, 0) ** 2 + len(4, 1) ** 2 + len(4, 2) ** 2;
    return result(
      `${e}${a}² + ${e}${b}² + ${e}${c}² = 3${e}${d}² + (${a}${b}² + ${b}${c}² + ${c}${a}²)/3`,
      `3${d} = ${a} + ${b} + ${c}`,
      Math.max(centroidError(3), rel(sum, 3 * len(4, 3) ** 2 + (ab ** 2 + bc ** 2 + ac ** 2) / 3)),
    );
  }
  if (k === "euler" || k === "ninePoint") {
    if (![0, 1, 2].every(i => positive(3, i))) return null;
    const h = k === "euler" ? 5 : 4;
    const oa = vec(3, 0), ob = vec(3, 1), oc = vec(3, 2), oh = vec(3, h);
    const radius = len(3, 0);
    const err = Math.max(rel(radius, len(3, 1)), rel(radius, len(3, 2)),
      Math.hypot(oa.x + ob.x + oc.x - oh.x, oa.y + ob.y + oc.y - oh.y) / radius);
    if (k === "euler") {
      if (!positive(3, h) || !positive(3, 4) || !positive(4, h)) return null;
      const og = vec(3, 4);
      return result(
        `→${d}${f} = 3→${d}${e}`,
        `${d}${a} = ${d}${b} = ${d}${c}, 3${e} = ${a} + ${b} + ${c}, ${f} = 3${e} − 2${d}`,
        Math.max(err, centroidError(4), Math.hypot(oh.x - 3 * og.x, oh.y - 3 * og.y) / radius),
      );
    }
    const on = vec(3, 5);
    const nine = ninePoints(pts[0]!, pts[1]!, pts[2]!, pts[4]!);
    return result(
      `N₉ = ${f}, R₉ = ${d}${a}/2`,
      `${d}${a} = ${d}${b} = ${d}${c}, ${e} = ${a} + ${b} + ${c} − 2${d}, 2${f} = ${d} + ${e}`,
      Math.max(err, Math.hypot(oh.x - 2 * on.x, oh.y - 2 * on.y) / radius,
        ...nine.map(p => rel(2 * Math.hypot(p.x - pts[5]!.x, p.y - pts[5]!.y), radius))),
    );
  }
  if (k === "thales") {
    if (!positive(0, 3) || !positive(1, 3) || !positive(2, 3)) return null;
    const mid = { x: (pts[0]!.x + pts[1]!.x) / 2, y: (pts[0]!.y + pts[1]!.y) / 2 };
    const ca = vec(2, 0),
      cb = vec(2, 1);
    return result(
      `∠${a}${c}${b} = 90°`,
      `2${d} = ${a} + ${b}, ${d}${a} = ${d}${c}`,
      Math.max(
        Math.hypot(pts[3]!.x - mid.x, pts[3]!.y - mid.y) / scale,
        rel(len(3, 0), len(3, 2)),
        Math.abs(ca.x * cb.x + ca.y * cb.y) / (len(2, 0) * len(2, 1)),
      ),
    );
  }
  if (k === "isosceles") {
    const turn = (i: number, j: number, l: number) =>
      Math.atan2(cross(vec(i, j), vec(i, l)), vec(i, j).x * vec(i, l).x + vec(i, j).y * vec(i, l).y);
    return result(
      `${a}${b} = ${a}${c} ⇒ ∠${b} = ∠${c}`,
      `${a}${b}² − ${a}${c}² = 0`,
      Math.max(rel(ab, ac), Math.abs(Math.cos(turn(1, 0, 2)) - Math.cos(turn(2, 0, 1)))),
    );
  }
  if (k === "midsegment") {
    if (!positive(0, 3) || !positive(1, 3) || !positive(0, 4) || !positive(2, 4) || !positive(3, 4))
      return null;
    const mid = (i: number, j: number, at: number) =>
      Math.hypot(2 * pts[at]!.x - pts[i]!.x - pts[j]!.x, 2 * pts[at]!.y - pts[i]!.y - pts[j]!.y) /
      (2 * scale);
    const mn = vec(3, 4),
      line = vec(1, 2);
    return result(
      `${d}${e} ∥ ${b}${c}, 2${d}${e} = ${b}${c}`,
      `det(${d}${e}, ${b}${c}) = 0, 4${d}${e}² − ${b}${c}² = 0`,
      Math.max(
        mid(0, 1, 3),
        mid(0, 2, 4),
        Math.abs(cross(mn, line)) / (len(3, 4) * len(1, 2)),
        rel(2 * len(3, 4), len(1, 2)),
      ),
    );
  }
  if (k === "perpBisector") {
    if (!positive(1, 2) || !positive(0, 1) || !positive(0, 2) || !positive(0, 3)) return null;
    const pm = vec(3, 0),
      base = vec(1, 2);
    return result(
      `${a}${b} = ${a}${c}`,
      `2${d} = ${b} + ${c}, ${a}${d} ⟂ ${b}${c}`,
      Math.max(
        Math.hypot(2 * pts[3]!.x - pts[1]!.x - pts[2]!.x, 2 * pts[3]!.y - pts[1]!.y - pts[2]!.y) /
          (2 * scale),
        Math.abs(pm.x * base.x + pm.y * base.y) / (len(3, 0) * len(1, 2)),
        rel(len(0, 1), len(0, 2)),
      ),
    );
  }
  if (k === "angle") {
    if (!triangle(3)) return null;
    const turn = (i: number) => {
      const u = vec(i + 1, i),
        v = vec(i + 1, i + 2);
      return Math.atan2(cross(u, v), u.x * v.x + u.y * v.y);
    };
    return result(`∠${a}${b}${c} ≡ ∠${d}${e}${f} (mod 180°)`, "sin(α − β) = 0", Math.sin(turn(0) - turn(3)));
  }
  if (k === "ptolemy") {
    const turns = [0, 1, 2, 3].map((i) => {
      const j = (i + 1) % 4,
        n = (i + 2) % 4;
      return cross(vec(i, j), vec(j, n)) / (len(i, j) * len(j, n));
    });
    if (!turns.every((t) => t > eps) && !turns.every((t) => t < -eps)) return null;
    const u = vec(0, 1),
      v = vec(0, 2),
      w = vec(0, 3);
    const terms = [ab ** 2 * cross(v, w), -(ac ** 2) * cross(u, w), len(0, 3) ** 2 * cross(u, v)];
    const cyclic = Math.abs(terms.reduce((x, y) => x + y, 0)) / terms.reduce((x, y) => x + Math.abs(y), 0);
    return result(
      `${a}${c}·${b}${d} = ${a}${b}·${c}${d} + ${a}${d}·${b}${c}`,
      "det([x, y, x²+y², 1]) = 0",
      Math.max(cyclic, rel(ac * len(1, 3), ab * len(2, 3) + len(0, 3) * bc)),
    );
  }
  if (k === "stewart" || k === "ceva" || k === "menelaus") {
    // Signed distances on a common oriented axis. A point off the axis
    // must fail even if its projection satisfies the ratio identity.
    const split = (i: number, j: number, h: number) => {
      const u = vec(i, j),
        v = vec(i, h),
        w = vec(h, j);
      const dot = (z: typeof u) => (u.x * z.x + u.y * z.y) / len(i, j);
      const left = dot(v),
        right = dot(w);
      if (Math.min(Math.abs(left), Math.abs(right)) <= eps * scale) return null;
      return { left, right, err: Math.abs(cross(u, v)) / (len(i, j) * Math.min(len(i, h), len(h, j))) };
    };
    const x = split(1, 2, 3);
    if (!x) return null;
    if (k === "stewart") {
      const m = x.left,
        n = x.right;
      const terms = [ac ** 2 * m, ab ** 2 * n, -bc * len(0, 3) ** 2, -bc * m * n];
      return result(
        `${a}${c}²·${b}${d} + ${a}${b}²·${d}${c} = ${b}${c}·(${a}${d}² + ${b}${d}·${d}${c})`,
        `t = ${b}${d}/${b}${c}, ${a}${d}² = (1−t)${a}${b}² + t${a}${c}² − t(1−t)${b}${c}²`,
        Math.max(
          x.err,
          Math.abs(terms.reduce((a, b) => a + b, 0)) / terms.reduce((a, b) => a + Math.abs(b), 0),
        ),
      );
    }
    if ([3, 4, 5].some((i) => [0, 1, 2].some((j) => !positive(i, j)))) return null;
    const y = split(2, 0, 4),
      z = split(0, 1, 5);
    if (!y || !z) return null;
    const l = x.left * y.left * z.left,
      r = x.right * y.right * z.right;
    const ceva = k === "ceva";
    const incidence = ceva
      ? measureGoal("concurrent", [pts[0]!, pts[3]!, pts[1]!, pts[4]!, pts[2]!, pts[5]!])?.error
      : triangleLineError();
    function triangleLineError() {
      if (!positive(3, 4) || !positive(4, 5) || !positive(3, 5)) return;
      return Math.abs(tri(3)) / (len(3, 4) * len(3, 5));
    }
    if (incidence === undefined) return null;
    const equation = `${b}${d}/${d}${c} · ${c}${e}/${e}${a} · ${a}${f}/${f}${b} = ${ceva ? "1" : "−1"}`;
    const measured: GoalMeasurement | null = result(
      equation,
      ceva ? `det(${a}${d}, ${b}${e}, ${c}${f}) = 0` : `det(→${d}${e}, →${d}${f}) = 0`,
      Math.max(x.err, y.err, z.err, incidence, Math.abs(ceva ? l - r : l + r) / (Math.abs(l) + Math.abs(r))),
    );
    // Projection onto an unrelated line does not define a signed side ratio.
    if (measured && Math.max(x.err, y.err, z.err) <= eps) {
      measured.signedRatios = [x, y, z].map(({ left, right }) => left / right);
    }
    return measured;
  }
  if (k === "pythagoras") return identity(`${a}${b}² + ${a}${c}² = ${b}${c}²`, rel(ab ** 2 + ac ** 2, bc ** 2));
  if (k === "median") {
    if (!positive(0, 3) || !positive(1, 3) || !positive(2, 3)) return null;
    const u = vec(3, 1),
      v = vec(3, 2);
    return result(
      `2${d} = ${b} + ${c}, ${a}${b}² + ${a}${c}² = 2${a}${d}² + ${b}${c}²/2`,
      `2(${a}${b}² + ${a}${c}²) = 4${a}${d}² + ${b}${c}²`,
      Math.max(
        Math.hypot(u.x + v.x, u.y + v.y) / bc,
        rel(2 * (ab ** 2 + ac ** 2), 4 * len(0, 3) ** 2 + bc ** 2),
      ),
    );
  }
  if (k === "ratio") {
    if (!positive(0, 3) || !positive(2, 3)) return null;
    return result(
      `${a}${d}/${d}${c} = ${a}${b}/${b}${c}`,
      `${a}${d}·${b}${c} = ${d}${c}·${a}${b}`,
      rel(len(0, 3) * bc, len(2, 3) * ab),
    );
  }
  if (k === "parallelogram") {
    if (![0, 1, 2].every((i) => positive(i, 3))) return null;
    const u = vec(0, 1),
      v = vec(2, 3);
    return result(
      `${a}${c}² + ${b}${d}² = 2(${a}${b}² + ${a}${d}²)`,
      `${a} + ${c} = ${b} + ${d}`,
      Math.max(
        Math.hypot(u.x + v.x, u.y + v.y) / scale,
        rel(ac ** 2 + len(1, 3) ** 2, 2 * (ab ** 2 + len(0, 3) ** 2)),
      ),
    );
  }
  if (!triangle(3)) return null;
  const left = "△" + a + b + c,
    right = "△" + d + e + f;
  if (k === "equalArea")
    return result(`S(${left}) = S(${right})`, "det₁² = det₂²", rel(Math.abs(tri(0)), Math.abs(tri(3))));
  const de = len(3, 4),
    df = len(3, 5),
    ef = len(4, 5);
  if (k === "similar")
    return result(
      `${left} ∼ ${right}`,
      `${a}${b}/${d}${e} = ${a}${c}/${d}${f} = ${b}${c}/${e}${f}`,
      Math.max(rel(ab * df, ac * de), rel(ab * ef, bc * de)),
    );
  return result(
    `${left} ≅ ${right}`,
    `${a}${b} = ${d}${e}, ${a}${c} = ${d}${f}, ${b}${c} = ${e}${f}`,
    Math.max(rel(ab, de), rel(ac, df), rel(bc, ef)),
  );
}
