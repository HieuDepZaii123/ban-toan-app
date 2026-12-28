/**
 * Hoa văn đối xứng: một nét vẽ được nhân lên bằng các phép quay quanh tâm, và nếu bật gương thì
 * thêm các phép đối xứng trục. Tập các phép biến đổi đó là nhóm xoay Cₙ (n phần tử) hoặc nhóm
 * nhị diện Dₙ (2n phần tử, n trục đối xứng).
 */

export type Pt = { x: number; y: number };
export type Stroke = { color: string; points: Pt[] };
export type Pattern = { folds: number; mirror: boolean };

export const MIN_FOLDS = 1;
export const MAX_FOLDS = 16;

/** Ảnh của điểm qua phép quay góc `angle` (radian) quanh gốc, sau khi lấy đối xứng qua trục hoành nếu `flip`. */
export function image(p: Pt, angle: number, flip: boolean): Pt {
  const y = flip ? -p.y : p.y;
  const c = Math.cos(angle), s = Math.sin(angle);
  return { x: p.x * c - y * s, y: p.x * s + y * c };
}

/** Mọi phép biến đổi của nhóm, mỗi phép là một cặp (góc quay, có lật hay không). */
export function transforms({ folds, mirror }: Pattern): Array<{ angle: number; flip: boolean }> {
  const n = Math.min(MAX_FOLDS, Math.max(MIN_FOLDS, Math.round(folds)));
  const out: Array<{ angle: number; flip: boolean }> = [];
  for (let k = 0; k < n; k += 1) {
    out.push({ angle: (2 * Math.PI * k) / n, flip: false });
    if (mirror) out.push({ angle: (2 * Math.PI * k) / n, flip: true });
  }
  return out;
}

/** Tên nhóm và các số đo một học sinh có thể kiểm. */
export function describe({ folds, mirror }: Pattern): { group: string; copies: number; axes: number; angle: number } {
  const n = Math.min(MAX_FOLDS, Math.max(MIN_FOLDS, Math.round(folds)));
  return { group: `${mirror ? "D" : "C"}${n}`, copies: mirror ? 2 * n : n, axes: mirror ? n : 0, angle: 360 / n };
}

/** Đường SVG của một nét sau phép biến đổi. */
export function strokePath(points: readonly Pt[], angle: number, flip: boolean): string {
  return points
    .map((p, i) => {
      const q = image(p, angle, flip);
      return `${i === 0 ? "M" : "L"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    })
    .join("");
}

/** Bớt điểm quá gần nhau để nét vẽ nhẹ và mượt. */
export function addPoint(points: readonly Pt[], p: Pt, minGap = 1.2): Pt[] {
  const last = points[points.length - 1];
  if (last && Math.hypot(last.x - p.x, last.y - p.y) < minGap) return [...points];
  return [...points, { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }];
}

export type PatternGoal = { id: string; vi: string; en: string; folds: number; mirror: boolean; noteVi: string; noteEn: string };

/** Các thử thách sáng tác, mỗi cái là một nhóm đối xứng cụ thể. */
export const GOALS: PatternGoal[] = [
  { id: "bong-tuyet", vi: "Bông tuyết", en: "Snowflake", folds: 6, mirror: true, noteVi: "Tinh thể băng có 6 trục đối xứng, nên mọi bông tuyết đều thuộc nhóm D6.", noteEn: "Ice crystals have 6 mirror lines, so every snowflake belongs to D6." },
  { id: "chong-chong", vi: "Chong chóng", en: "Pinwheel", folds: 4, mirror: false, noteVi: "Quay 90° thì trùng, nhưng soi gương thì cánh quay ngược chiều: nhóm C4, không có trục đối xứng.", noteEn: "A 90° turn matches it, but a mirror reverses the blades: group C4, no mirror lines." },
  { id: "sao-nam", vi: "Ngôi sao năm cánh", en: "Five-pointed star", folds: 5, mirror: true, noteVi: "Năm trục đối xứng đi qua mỗi đỉnh sao và tâm: nhóm D5.", noteEn: "Five mirror lines pass through each tip and the centre: group D5." },
  { id: "trong-dong", vi: "Mặt trời trống đồng", en: "Bronze drum sun", folds: 14, mirror: true, noteVi: "Mặt trống đồng Ngọc Lũ có ngôi sao 14 tia ở giữa. Mỗi tia cách nhau 360° : 14 ≈ 25,7°.", noteEn: "The Ngọc Lũ bronze drum has a 14-ray star at its centre. Rays sit 360° ÷ 14 ≈ 25.7° apart." },
  { id: "tam-giac-quay", vi: "Ba cánh quạt", en: "Three-blade fan", folds: 3, mirror: false, noteVi: "Quay 120° thì trùng, không có trục đối xứng: nhóm C3.", noteEn: "A 120° turn matches it, with no mirror lines: group C3." },
];

/** Thử thách đạt khi cài đặt đúng nhóm và đã có ít nhất một nét vẽ không nằm sát tâm. */
export function meetsGoal(goal: PatternGoal, pattern: Pattern, strokes: readonly Stroke[]): boolean {
  const drawn = strokes.some((stroke) => stroke.points.length > 1 && stroke.points.some((p) => Math.hypot(p.x, p.y) > 8));
  return drawn && pattern.folds === goal.folds && pattern.mirror === goal.mirror;
}
