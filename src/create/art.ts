/**
 * Vẽ bằng toán: ba họ đường cong cho người học tự tạo hình. Mỗi họ đi kèm một quy luật đếm
 * (số cánh hoa, số vòng trước khi khép lại) để người học đoán trước rồi nhìn hình kiểm lại.
 */
export type ArtKind = "rose" | "spiro" | "lissajous";

export type ArtParams = {
  rose: { k: number };
  spiro: { R: number; r: number; d: number };
  lissajous: { a: number; b: number; phase: number };
};

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/** Hoa hồng r = cos(kθ), k nguyên dương: k lẻ cho k cánh, k chẵn cho 2k cánh. */
export function rosePetals(k: number): number {
  return k % 2 === 1 ? k : 2 * k;
}

/** Đường hypotrochoid (bánh xe nhỏ bán kính r lăn trong vòng lớn R): số vòng quay trước khi khép lại. */
export function spiroTurns(R: number, r: number): number {
  return r / gcd(R, r);
}

/** Số "đỉnh" (múi) của hình spirograph. */
export function spiroLobes(R: number, r: number): number {
  return R / gcd(R, r);
}

type Pt = [number, number];

function points(kind: ArtKind, p: ArtParams): Pt[] {
  const out: Pt[] = [];
  if (kind === "rose") {
    const { k } = p.rose;
    // θ từ 0 đến π đủ cho k lẻ, cần 2π cho k chẵn.
    const end = k % 2 === 1 ? Math.PI : 2 * Math.PI;
    const n = 720;
    for (let i = 0; i <= n; i++) {
      const th = (end * i) / n;
      const r = Math.cos(k * th);
      out.push([r * Math.cos(th), r * Math.sin(th)]);
    }
    return out;
  }
  if (kind === "spiro") {
    const { R, r, d } = p.spiro;
    const end = 2 * Math.PI * spiroTurns(R, r);
    const n = Math.min(6000, 400 * spiroTurns(R, r));
    const scale = R - r + d || 1;
    for (let i = 0; i <= n; i++) {
      const t = (end * i) / n;
      const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
      const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
      out.push([x / scale, y / scale]);
    }
    return out;
  }
  const { a, b, phase } = p.lissajous;
  const n = 1600;
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    out.push([Math.sin(a * t + (phase * Math.PI) / 180), Math.sin(b * t)]);
  }
  return out;
}

/** Đường SVG trong hộp 200 × 200, tâm ở giữa. */
export function artPath(kind: ArtKind, p: ArtParams): string {
  return points(kind, p)
    .map(([x, y], i) => `${i ? "L" : "M"}${(100 + 92 * x).toFixed(2)} ${(100 - 92 * y).toFixed(2)}`)
    .join("");
}

/** Tệp SVG đứng riêng để tải về (màu cố định vì tệp rời không có biến màu của trang). */
export function artSvg(kind: ArtKind, p: ArtParams, color = "#b5532a"): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="800" height="800"><rect width="200" height="200" fill="#fffdf8"/><path d="${artPath(kind, p)}" fill="none" stroke="${color}" stroke-width="0.8" stroke-linejoin="round"/></svg>`;
}
