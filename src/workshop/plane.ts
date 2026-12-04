export type Pt = { x: number; y: number };

export function midpoint(a: Pt, b: Pt): Pt {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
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
  const den = ux * ux + uy * uy;
  if (den < 1e-9) return [];
  const radius = Math.hypot(r.x - o.x, r.y - o.y);
  const fx = a.x - o.x;
  const fy = a.y - o.y;
  const q = 2 * (fx * ux + fy * uy);
  const c = fx * fx + fy * fy - radius * radius;
  const disc = q * q - 4 * den * c;
  if (disc < 0) return [];
  const root = Math.sqrt(disc);
  return [(-q - root) / (2 * den), (-q + root) / (2 * den)].map((s) => ({ x: a.x + s * ux, y: a.y + s * uy }));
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
