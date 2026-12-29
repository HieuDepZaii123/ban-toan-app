/**
 * Viết một số dương ở dạng đúng khi nhận ra được: số nguyên, phân số, hoặc căn bậc hai của một
 * phân số (ví dụ $\frac{3\sqrt3}{2}$). Không nhận ra thì trả về số gần đúng hai chữ số thập phân,
 * kèm dấu $\approx$ ở hàm {@link eq}. Dùng cho lời giải KaTeX của các bộ giải hình học lớp 8–9.
 */
import { num } from "./triangleSolver.ts";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

function close(x: number, y: number): boolean {
  return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
}

/** Tách $n = k^2 m$ với $m$ không có ước chính phương. */
function squareFree(n: number): [number, number] {
  let k = 1, m = n;
  for (let p = 2; p * p <= m; p++) {
    while (m % (p * p) === 0) { m /= p * p; k *= p; }
  }
  return [k, m];
}

/** Dạng đúng của $x$ trong KaTeX, hoặc null nếu không tìm được dạng gọn. */
export function exact(x: number): string | null {
  if (!Number.isFinite(x)) return null;
  if (x < 0) {
    const inner = exact(-x);
    return inner === null ? null : `-${inner}`;
  }
  if (close(x, Math.round(x))) return String(Math.round(x));
  for (let d = 2; d <= 24; d++) {
    const n = Math.round(x * d);
    if (close(x * d, n) && gcd(n, d) === 1) return `\\frac{${n}}{${d}}`;
  }
  const sq = x * x;
  for (let d = 1; d <= 36; d++) {
    const n = Math.round(sq * d);
    if (n <= 0 || n > 1e6 || !close(sq * d, n)) continue;
    // x = √(n/d) = √(n·d)/d
    const [k, m] = squareFree(n * d);
    if (m === 1) continue;
    const g = gcd(k, d);
    const top = k / g === 1 ? `\\sqrt{${m}}` : `${k / g}\\sqrt{${m}}`;
    return d / g === 1 ? top : `\\frac{${top}}{${d / g}}`;
  }
  return null;
}

/** Giá trị để in: dạng đúng nếu có, không thì số gần đúng. */
export function value(x: number): string {
  return exact(x) ?? num(x);
}

/** "= dạng đúng" hoặc "\approx số gần đúng", kèm số gần đúng sau dạng căn. */
export function eq(x: number): string {
  const e = exact(x);
  if (e === null) return `\\approx ${num(x)}`;
  return e.includes("sqrt") ? `= ${e} \\approx ${num(x)}` : `= ${e}`;
}

/** Số in ra ô kết quả: hai chữ số thập phân, dấu phẩy. */
export function show(x: number): string {
  return String(Number(x.toFixed(2))).replace(".", ",");
}
