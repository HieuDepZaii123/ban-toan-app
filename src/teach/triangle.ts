import type { Pt } from "./model.ts";

const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]];
const dist = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);
export const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

/** Chân đường vuông góc hạ từ p xuống đường thẳng qua a, b. */
export function foot(p: Pt, a: Pt, b: Pt): Pt {
  const d = sub(b, a);
  const len = d[0] * d[0] + d[1] * d[1];
  if (len === 0) return a;
  const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / len;
  return [a[0] + t * d[0], a[1] + t * d[1]];
}

/** Số đo của tam giác ABC: cạnh a = BC, b = CA, c = AB; góc tính bằng độ. */
export function measure([A, B, C]: readonly [Pt, Pt, Pt]) {
  const a = dist(B, C), b = dist(C, A), c = dist(A, B);
  const area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
  const angle = (opp: number, s1: number, s2: number) => (s1 && s2 ? (Math.acos(Math.max(-1, Math.min(1, (s1 * s1 + s2 * s2 - opp * opp) / (2 * s1 * s2)))) * 180) / Math.PI : 0);
  return { a, b, c, A: angle(a, b, c), B: angle(b, c, a), C: angle(c, a, b), area, perimeter: a + b + c };
}

/** Trọng tâm, trực tâm, tâm ngoại tiếp, tâm nội tiếp và các bán kính. Null khi ba điểm thẳng hàng. */
export function centers(tri: readonly [Pt, Pt, Pt]) {
  const [A, B, C] = tri;
  const m = measure(tri);
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  if (Math.abs(d) < 1e-9) return null;
  const sq = (p: Pt) => p[0] * p[0] + p[1] * p[1];
  const O: Pt = [
    (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / d,
    (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / d,
  ];
  const G: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const H: Pt = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]];
  const per = m.perimeter;
  const I: Pt = [(m.a * A[0] + m.b * B[0] + m.c * C[0]) / per, (m.a * A[1] + m.b * B[1] + m.c * C[1]) / per];
  return { O, G, H, I, R: dist(O, A), r: (2 * m.area) / per };
}

/** Chân đường phân giác từ đỉnh p, cắt cạnh đối qua q1, q2 (chia theo tỉ lệ hai cạnh kề). */
export function bisectorFoot(p: Pt, q1: Pt, q2: Pt): Pt {
  const s1 = dist(p, q1), s2 = dist(p, q2);
  const t = s1 + s2 === 0 ? 0.5 : s1 / (s1 + s2);
  return [q1[0] + t * (q2[0] - q1[0]), q1[1] + t * (q2[1] - q1[1])];
}
