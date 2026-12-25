/** Toán phẳng nhỏ dùng cho bộ vẽ hình: điểm, khoảng cách, chân đường vuông góc, các tâm tam giác. */
export type P = { x: number; y: number };

export const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
export const mid = (a: P, b: P): P => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export const lerp = (a: P, b: P, t: number): P => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Chân đường vuông góc hạ từ p xuống đường thẳng ab. */
export function foot(p: P, a: P, b: P): P {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy);
  return { x: a.x + t * dx, y: a.y + t * dy };
}

export function circumcircle(a: P, b: P, c: P): { o: P; r: number } | null {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (Math.abs(d) < 1e-12) return null;
  const a2 = a.x * a.x + a.y * a.y, b2 = b.x * b.x + b.y * b.y, c2 = c.x * c.x + c.y * c.y;
  const o = { x: (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d, y: (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d };
  return { o, r: dist(o, a) };
}

export function incircle(a: P, b: P, c: P): { o: P; r: number } {
  const la = dist(b, c), lb = dist(a, c), lc = dist(a, b);
  const s = la + lb + lc;
  const o = { x: (la * a.x + lb * b.x + lc * c.x) / s, y: (la * a.y + lb * b.y + lc * c.y) / s };
  const half = s / 2;
  const area = Math.sqrt(Math.max(0, half * (half - la) * (half - lb) * (half - lc)));
  return { o, r: area / half };
}

/**
 * Đặt tam giác từ ba cạnh: đỉnh thứ hai nằm trên trục hoành, đỉnh thứ ba ở phía trên.
 * `ab`, `ac`, `bc` là độ dài các cạnh đối diện; trả null khi ba số không lập được tam giác.
 */
export function fromSides(ab: number, ac: number, bc: number): [P, P, P] | null {
  if (!(ab > 0 && ac > 0 && bc > 0) || ab + ac <= bc || ab + bc <= ac || ac + bc <= ab) return null;
  // B ở gốc, C trên trục hoành, A phía trên.
  const x = (ab * ab - ac * ac + bc * bc) / (2 * bc);
  const y = Math.sqrt(Math.max(0, ab * ab - x * x));
  return [{ x, y }, { x: 0, y: 0 }, { x: bc, y: 0 }];
}
