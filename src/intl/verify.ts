/** Công cụ nhỏ để test tính lại đáp số bằng số, không chép lại phép biến đổi trong lời giải. */
export function simpson(f: (x: number) => number, a: number, b: number, n = 1000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

/** Đạo hàm số bằng sai phân đối xứng. */
export function slope(f: (x: number) => number, x: number, h = 1e-5): number {
  return (f(x + h) - f(x - h)) / (2 * h);
}

/** Lớn nhất của f trên [a, b] bằng cách dò lưới. */
export function maxOn(f: (x: number) => number, a: number, b: number, steps = 20000): number {
  let m = -Infinity;
  for (let i = 0; i <= steps; i++) m = Math.max(m, f(a + ((b - a) * i) / steps));
  return m;
}

export function choose(n: number, r: number): number {
  let c = 1;
  for (let i = 1; i <= r; i++) c = (c * (n - r + i)) / i;
  return Math.round(c);
}
