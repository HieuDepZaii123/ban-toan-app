export type Pt = { x: number; y: number };

export function midpoint(a: Pt, b: Pt): Pt {
  return { x: a.x / 2 + b.x / 2, y: a.y / 2 + b.y / 2 };
}

/** Chân đường vuông góc từ C xuống đường thẳng AB. */
export function foot(a: Pt, b: Pt, c: Pt): Pt {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const den = vx * vx + vy * vy;
  const t = den === 0 ? 0 : ((c.x - a.x) * vx + (c.y - a.y) * vy) / den;
  return { x: a.x + t * vx, y: a.y + t * vy };
}

/** Điểm D để CD song song và bằng AB, tức D = C + (B - A). */
export function translate(a: Pt, b: Pt, c: Pt): Pt {
  return { x: c.x + b.x - a.x, y: c.y + b.y - a.y };
}

/** Giao của hai đường thẳng AB và CD; trả về null nếu song song hoặc trùng nhau. */
export function intersectLines(a: Pt, b: Pt, c: Pt, d: Pt): Pt | null {
  const ux = b.x - a.x;
  const uy = b.y - a.y;
  const vx = d.x - c.x;
  const vy = d.y - c.y;
  const den = ux * vy - uy * vx;
  if (Math.abs(den) < 1e-9) return null;
  const wx = c.x - a.x;
  const wy = c.y - a.y;
  const s = (wx * vy - wy * vx) / den;
  return { x: a.x + s * ux, y: a.y + s * uy };
}

/** Giao điểm của đường thẳng AB với đường tròn tâm O, bán kính qua R. */
export function lineCircle(a: Pt, b: Pt, o: Pt, r: Pt): Pt[] {
  const ux = b.x - a.x;
  const uy = b.y - a.y;
  // Use the signed distance from the center, not a discriminant with
  // two large nearly equal terms. Keep P first in the direction A → B.
  const len = Math.hypot(ux, uy);
  const radius = Math.hypot(r.x - o.x, r.y - o.y);
  if (![len, radius].every(x => Number.isFinite(x) && x >= 1e-8)) return [];
  const nx = -uy / len, ny = ux / len;
  const distance = (a.x - o.x) * nx + (a.y - o.y) * ny;
  const height = Math.abs(distance);
  const tol = 16 * Number.EPSILON * Math.max(height, radius);
  if (!Number.isFinite(distance) || height > radius + tol) return [];
  const h = { x: o.x + nx * distance, y: o.y + ny * distance };
  if (Math.abs(radius - height) <= tol) return [h];
  const offset = radius * Math.sqrt(((radius - height) / radius) * (1 + height / radius));
  return [-offset, offset].map(t => ({ x: h.x + t * ny, y: h.y - t * nx }));
}

/** Chân đường cực H và hai tiếp điểm T, U từ P nằm ngoài (O, OR). */
export function contactPoints(o: Pt, r: Pt, p: Pt) {
  const dx = p.x - o.x, dy = p.y - o.y;
  const radius = Math.hypot(r.x - o.x, r.y - o.y), d = Math.hypot(dx, dy);
  if (!(radius >= 1e-8 && d - radius > 1e-9 * d)) return null;
  const H = inversePoint(o, r, p);
  if (!H) return null;
  const offset = (radius / d) * Math.sqrt(((d - radius) / d) * (1 + radius / d));
  return {
    T: { x: H.x + dy * offset, y: H.y - dx * offset },
    U: { x: H.x - dy * offset, y: H.y + dx * offset },
    H,
  };
}

/** Ảnh của P qua phép nghịch đảo tâm O, bán kính OR. */
export function inversePoint(o: Pt, r: Pt, p: Pt) {
  const dx = p.x - o.x, dy = p.y - o.y;
  const radius = Math.hypot(r.x - o.x, r.y - o.y), d = Math.hypot(dx, dy);
  if (![radius, d].every(x => Number.isFinite(x) && x >= 1e-8)) return null;
  const length = radius * (radius / d);
  const x = o.x + (dx / d) * length, y = o.y + (dy / d) * length;
  if (!Number.isFinite(x) || !Number.isFinite(y) || (x === o.x && y === o.y)) return null;
  return { x, y };
}

/** Work relative to A so translating the diagram preserves small distances. */
export function triangleCenters(a: Pt, b: Pt, c: Pt) {
  // Normalize the triangle before evaluating products of three coordinates.
  const scale = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y), Math.abs(c.x - a.x), Math.abs(c.y - a.y));
  if (!(scale > 0 && Number.isFinite(scale))) return null;
  const x = (b.x - a.x) / scale, y = (b.y - a.y) / scale;
  const u = (c.x - a.x) / scale, v = (c.y - a.y) / scale;
  const det = x * v - y * u;
  const ab = Math.hypot(x, y), ac = Math.hypot(u, v), bc = Math.hypot(x - u, y - v);
  if (Math.min(ab, ac, bc) * scale < 1e-8 || Math.abs(det) <= 1e-9 * Math.max(ab * ac, ab * bc, ac * bc)) return null;
  const ox = ((x*x + y*y) * v - (u*u + v*v) * y) / (2 * det);
  const oy = ((u*u + v*v) * x - (x*x + y*y) * u) / (2 * det);
  const map = (vx: number, vy: number) => ({ x: a.x + scale * vx, y: a.y + scale * vy });
  const O = map(ox, oy);
  const G = map((x + u) / 3, (y + v) / 3);
  const H = map(x + u - 2 * ox, y + v - 2 * oy);
  if (![O, G, H].every(p => Number.isFinite(p.x) && Number.isFinite(p.y))) return null;
  return { O, G, H, N: midpoint(O, H) };
}

export function ninePoints(a: Pt, b: Pt, c: Pt, h: Pt) {
  return [midpoint(b, c), midpoint(c, a), midpoint(a, b),
    midpoint(a, h), midpoint(b, h), midpoint(c, h),
    foot(b, c, a), foot(c, a, b), foot(a, b, c)];
}

/** Giao điểm của hai đường tròn (A, AB) và (C, CD). */
export function circleCircle(a: Pt, b: Pt, c: Pt, d: Pt): Pt[] {
  const ux = c.x - a.x;
  const uy = c.y - a.y;
  const dist = Math.hypot(ux, uy);
  const r1 = Math.hypot(b.x - a.x, b.y - a.y);
  const r2 = Math.hypot(d.x - c.x, d.y - c.y);
  if (![dist, r1, r2].every(v => Number.isFinite(v) && v >= 1e-8)) return [];
  const sum = r1 + r2, diff = Math.abs(r1 - r2);
  const tol = 8 * Number.EPSILON * Math.max(dist, sum);
  if (dist > sum + tol || dist < diff - tol) return [];
  const along = (dist + (r1 - r2) * sum / dist) / 2;
  const hx = a.x + along * (ux / dist);
  const hy = a.y + along * (uy / dist);
  if (Math.abs(dist - sum) <= tol || Math.abs(dist - diff) <= tol) return [{ x: hx, y: hy }];
  // Heron's factored formula avoids subtracting almost equal squares.
  const h = Math.sqrt((sum - dist) * (sum + dist) * (dist - diff) * (dist + diff)) / (2 * dist);
  const dx = h * (uy / dist), dy = h * (ux / dist);
  return [{ x: hx + dx, y: hy - dy }, { x: hx - dx, y: hy + dy }];
}

/** Điểm P để đường qua P vuông góc AB, dùng dựng trung trực. */
export function perpendicularDirection(a: Pt, b: Pt, p: Pt): Pt {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  return { x: p.x - vy, y: p.y + vx };
}

/** Hướng phân giác trong tại đỉnh B của góc ABC. */
export function angleBisectorDirection(a: Pt, b: Pt, c: Pt): Pt | null {
  const ua = Math.hypot(a.x - b.x, a.y - b.y);
  const uc = Math.hypot(c.x - b.x, c.y - b.y);
  if (ua < 1e-9 || uc < 1e-9) return null;
  const dx = (a.x - b.x) / ua + (c.x - b.x) / uc;
  const dy = (a.y - b.y) / ua + (c.y - b.y) / uc;
  if (Math.hypot(dx, dy) < 1e-9) return null;
  return { x: b.x + dx, y: b.y + dy };
}

/** Góc ABC tính bằng độ, nằm trong [0, 180]. */
export function angleAt(a: Pt, b: Pt, c: Pt): number {
  const ux = a.x - b.x;
  const uy = a.y - b.y;
  const vx = c.x - b.x;
  const vy = c.y - b.y;
  const den = Math.hypot(ux, uy) * Math.hypot(vx, vy);
  if (den < 1e-9) return NaN;
  const cos = Math.max(-1, Math.min(1, (ux * vx + uy * vy) / den));
  return (Math.acos(cos) * 180) / Math.PI;
}

/** Biến đổi hình dạng: tịnh tiến, xoay quanh gốc hoặc phóng tỉ lệ. */
export function transformPoint(p: Pt, kind: "dich" | "xoay" | "tile", value: number): Pt {
  if (kind === "dich") return { x: p.x + value * 24, y: p.y };
  if (kind === "tile") return { x: p.x * value, y: p.y * value };
  const rad = (value * Math.PI) / 180;
  return { x: p.x * Math.cos(rad) - p.y * Math.sin(rad), y: p.x * Math.sin(rad) + p.y * Math.cos(rad) };
}

/** Đỉnh parabol y = ax² + bx + c và giá trị cực trị. */
export function vertex(a: number, b: number, c: number): { x: number; y: number } | null {
  if (Math.abs(a) < 1e-9) return null;
  const xv = -b / (2 * a);
  return { x: xv, y: a * xv * xv + b * xv + c };
}

/** Nghiệm thực của ax² + bx + c = 0, kể cả trường hợp bậc nhất. */
export function solveQuadratic(a: number, b: number, c: number): number[] {
  if (Math.abs(a) < 1e-9) return Math.abs(b) < 1e-9 ? [] : [-c / b];
  const disc = b * b - 4 * a * c;
  if (disc < -1e-9) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const first = (-b - root) / (2 * a);
  const second = (-b + root) / (2 * a);
  return Math.abs(first - second) < 1e-9 ? [first] : [first, second];
}

export function nearIndex(points: Pt[], x: number, y: number, radius: number): number {
  let best = -1;
  let dist = radius;
  points.forEach((point, index) => {
    const d = Math.hypot(point.x - x, point.y - y);
    if (d < dist) {
      dist = d;
      best = index;
    }
  });
  return best;
}
