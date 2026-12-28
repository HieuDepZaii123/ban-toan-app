/**
 * Ứng dụng tích phân (lớp 12): diện tích hình phẳng giới hạn bởi hai đồ thị đa thức và thể tích khối tròn
 * xoay khi quay hình đó quanh trục Ox, tính đúng bằng nguyên hàm, kèm lời giải từng bước.
 */
import { frac, pn, tn, tsurd } from "./spaceEquations.ts";

/** Đa thức một biến: hệ số theo bậc tăng dần. */
export type P = number[];
const EPS = 1e-9;

const trim = (p: P): P => {
  const r = [...p];
  while (r.length > 1 && Math.abs(r[r.length - 1]!) < EPS) r.pop();
  return r.length ? r : [0];
};
export const padd = (a: P, b: P, k = 1): P => trim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] ?? 0) + k * (b[i] ?? 0)));
export const pmul = (a: P, b: P): P => {
  const r = new Array<number>(a.length + b.length - 1).fill(0);
  a.forEach((x, i) => b.forEach((y, j) => (r[i + j]! += x * y)));
  return trim(r);
};
export const peval = (p: P, x: number) => p.reduceRight((s, c) => s * x + c, 0);
const anti = (p: P): P => [0, ...p.map((c, i) => c / (i + 1))];
const deg = (p: P) => trim(p).length - 1;

/** Đọc đa thức theo x: số, x, + − * / (cho hằng số), ^ số mũ nguyên, ngoặc, nhân ngầm như 2x hay 3(x+1). */
export function parseP(src: string): P {
  const s = src.replace(/[−–]/g, "-").replace(/[·×]/g, "*").replace(/²/g, "^2").replace(/³/g, "^3").replace(/\s+/g, "").replace(/(\d),(\d)/g, "$1.$2").replace(/^y=/, "");
  let i = 0;
  const fail = (): never => {
    throw new Error(`Chưa đọc được "${src.trim()}" ở chỗ "${s.slice(i, i + 6) || "cuối"}". Viết đa thức theo x, ví dụ x^2 - 2x + 1.`);
  };
  if (!s) fail();
  const expr = (): P => {
    let r: P = [0];
    let sign = 1;
    if (s[i] === "+" || s[i] === "-") sign = s[i++] === "-" ? -1 : 1;
    r = padd(r, term(), sign);
    while (s[i] === "+" || s[i] === "-") {
      const k = s[i++] === "-" ? -1 : 1;
      r = padd(r, term(), k);
    }
    return r;
  };
  const term = (): P => {
    let r = power();
    for (;;) {
      if (s[i] === "*") {
        i++;
        r = pmul(r, power());
      } else if (s[i] === "/") {
        i++;
        const d = power();
        if (deg(d) > 0 || Math.abs(d[0]!) < EPS) fail();
        r = r.map((c) => c / d[0]!);
      } else if (i < s.length && (s[i] === "(" || s[i] === "x" || /[0-9.]/.test(s[i]!))) r = pmul(r, power());
      else return r;
    }
  };
  const power = (): P => {
    const b = primary();
    if (s[i] !== "^") return b;
    i++;
    const m = /^\d+/.exec(s.slice(i));
    if (!m || Number(m[0]) > 8) fail();
    i += m![0].length;
    let r: P = [1];
    for (let k = 0; k < Number(m![0]); k++) r = pmul(r, b);
    return r;
  };
  const primary = (): P => {
    if (s[i] === "(") {
      i++;
      const r = expr();
      if (s[i] !== ")") fail();
      i++;
      return r;
    }
    if (s[i] === "x") {
      i++;
      return [0, 1];
    }
    const m = /^\d*\.?\d+/.exec(s.slice(i));
    if (!m) fail();
    i += m![0].length;
    return [Number(m![0])];
  };
  const r = expr();
  if (i < s.length) fail();
  return r;
}

/** Đa thức viết bằng KaTeX. */
export function ptex(p: P, v = "x"): string {
  const t = trim(p);
  const parts: string[] = [];
  for (let i = t.length - 1; i >= 0; i--) {
    const c = t[i]!;
    if (Math.abs(c) < EPS) continue;
    const a = Math.abs(c);
    const coef = i > 0 && Math.abs(a - 1) < EPS ? "" : tn(a);
    const mono = i === 0 ? "" : i === 1 ? v : `${v}^{${i}}`;
    parts.push(`${c < 0 ? (parts.length ? " - " : "-") : parts.length ? " + " : ""}${coef}${mono}`);
  }
  return parts.join("") || "0";
}

/** Nghiệm thực, tăng dần; bậc 1, 2 viết đúng, bậc cao hơn tìm số. */
export function roots(p: P): { x: number; tex: string }[] {
  const t = trim(p);
  const d = t.length - 1;
  if (d <= 0) return [];
  if (d === 1) return [{ x: -t[0]! / t[1]!, tex: tn(-t[0]! / t[1]!) }];
  if (d === 2) {
    const [c, b, a] = t as [number, number, number];
    const D = b * b - 4 * a * c;
    if (D < -EPS) return [];
    const h = -b / (2 * a);
    if (Math.abs(D) < EPS) return [{ x: h, tex: tn(h) }];
    const r = Math.sqrt(D) / (2 * Math.abs(a));
    return [
      { x: h - r, tex: tsurd(h, -r) },
      { x: h + r, tex: tsurd(h, r) },
    ];
  }
  // Bậc cao: giới hạn Cauchy rồi chia nhỏ và chia đôi.
  const lead = t[d]!;
  const bound = 1 + Math.max(...t.slice(0, d).map((c) => Math.abs(c / lead)));
  const out: number[] = [];
  const N = 4000;
  let x0 = -bound, f0 = peval(t, x0);
  for (let k = 1; k <= N; k++) {
    const x1 = -bound + (2 * bound * k) / N, f1 = peval(t, x1);
    if (Math.abs(f0) < 1e-12) out.push(x0);
    else if (f0 * f1 < 0) {
      let lo = x0, hi = x1;
      for (let it = 0; it < 200; it++) {
        const mid = (lo + hi) / 2;
        if (peval(t, lo) * peval(t, mid) <= 0) hi = mid;
        else lo = mid;
      }
      out.push((lo + hi) / 2);
    }
    x0 = x1;
    f0 = f1;
  }
  if (Math.abs(f0) < 1e-12) out.push(x0);
  const uniq = out.sort((a, b) => a - b).filter((x, i, a) => i === 0 || Math.abs(x - a[i - 1]!) > 1e-7);
  return uniq.map((x) => {
    const r = Math.round(x * 1e6) / 1e6;
    const x2 = Math.abs(peval(t, Math.round(x)) ) < 1e-9 ? Math.round(x) : r;
    return { x: x2 + 0, tex: tn(x2) };
  });
}

export type Piece = { a: number; b: number; sign: 1 | -1 };
export type Region = {
  f: P;
  g: P;
  a: number;
  b: number;
  aTex: string;
  bTex: string;
  area: number;
  areaText: string;
  areaTex: string;
  volume: number;
  volumeText: string;
  volumeTex: string;
  steps: string[];
  volumeSteps: string[];
};

/** ∫ của p trên [a, b] bằng nguyên hàm. */
const integrate = (p: P, a: number, b: number) => {
  const F = anti(p);
  return peval(F, b) - peval(F, a);
};
/** Số hữu tỉ mẫu lớn (tích phân của đa thức trên cận hữu tỉ); nếu không thì như tn, pn. */
const rq = (x: number, rational: boolean) => (rational ? frac(x, 100000) : null);
const qt = (x: number, rational: boolean) => {
  const f = rq(x, rational);
  return f && f[1] > 60 ? `${x < 0 ? "-" : ""}\\frac{${Math.abs(f[0])}}{${f[1]}}` : tn(x);
};
const qp = (x: number, rational: boolean) => {
  const f = rq(x, rational);
  return f && f[1] > 60 ? `${x < 0 ? "−" : ""}${Math.abs(f[0])}/${f[1]}` : pn(x);
};
/** kπ, số π đặt ở tử. */
const piTex = (k: number, rational: boolean) => {
  if (Math.abs(k) < EPS) return "0";
  const t = qt(k, rational);
  if (t.includes("{,}")) return `${t}\\pi`;
  const m = /^(-?)\\frac\{(.+)\}\{(\d+)\}$/.exec(t);
  if (m) return `${m[1]}\\frac{${m[2] === "1" ? "" : m[2]}\\pi}{${m[3]}}`;
  return t === "1" ? "\\pi" : `${t}\\pi`;
};
const piText = (k: number, rational: boolean) => {
  const t = qp(k, rational);
  if (t.startsWith("≈")) return `≈ ${String(Number((k * Math.PI).toFixed(3))).replace(".", ",")}`;
  const m = /^(.*)\/(\d+)$/.exec(t);
  if (m) return `${m[1] === "1" ? "" : m[1]}π/${m[2]}`;
  return t === "1" ? "π" : `${t}π`;
};

/** Hình phẳng giữa y = f(x), y = g(x) và hai đường x = a, x = b (bỏ trống thì lấy hai giao điểm ngoài cùng). */
export function region(fText: string, gText: string, aText: string, bText: string): Region | string {
  let f: P, g: P;
  try {
    f = parseP(fText);
    g = parseP(gText.trim() || "0");
  } catch (e) {
    return (e as Error).message;
  }
  const h = padd(f, g, -1);
  if (deg(h) <= 0 && Math.abs(h[0]!) < EPS) return "Hai đồ thị trùng nhau, không tạo thành hình phẳng.";
  const gZero = deg(g) === 0 && Math.abs(g[0]!) < EPS;
  const steps: string[] = [];
  const rs = roots(h);
  const eq = gZero ? `${ptex(h)} = 0` : `${ptex(f)} = ${ptex(g)} \\iff ${ptex(h)} = 0`;
  if (rs.length) steps.push(`Hoành độ giao điểm: $${eq} \\iff ${rs.map((r) => `x = ${r.tex}`).join(" \\lor ")}$.`);
  else steps.push(`Phương trình $${gZero ? `${ptex(h)} = 0` : `${ptex(f)} = ${ptex(g)}`}$ vô nghiệm: hai đồ thị không cắt nhau.`);
  let a: number, b: number, aTex: string, bTex: string;
  if (aText.trim() || bText.trim()) {
    const ra = readBound(aText), rb = readBound(bText);
    if (ra === null || rb === null) return "Nhập cả hai cận dưới dạng số, ví dụ 0 và 2, hoặc bỏ trống cả hai để dùng giao điểm.";
    [a, b] = ra <= rb ? [ra, rb] : [rb, ra];
    [aTex, bTex] = [tn(a), tn(b)];
    if (b - a < EPS) return "Hai cận trùng nhau.";
  } else {
    if (rs.length < 2) return "Hai đồ thị cắt nhau ít hơn hai điểm, nên hình chưa kín. Nhập thêm hai cận x = a, x = b.";
    a = rs[0]!.x;
    b = rs[rs.length - 1]!.x;
    aTex = rs[0]!.tex;
    bTex = rs[rs.length - 1]!.tex;
  }
  // Diện tích: chia tại nghiệm của f − g nằm trong (a; b).
  const cutsS = [a, ...rs.map((r) => r.x).filter((x) => x > a + 1e-9 && x < b - 1e-9), b];
  const texAt = (x: number) => (Math.abs(x - a) < 1e-12 ? aTex : Math.abs(x - b) < 1e-12 ? bTex : (rs.find((r) => Math.abs(r.x - x) < 1e-12)?.tex ?? tn(x)));
  // Các cận và hệ số đều hữu tỉ thì mọi tích phân đều hữu tỉ: viết đúng phân số.
  const rational = cutsS.every((x) => frac(x, 60) !== null) && [...f, ...g].every((c) => frac(c, 60) !== null);
  let S = 0;
  const pieces: string[] = [];
  const vals: number[] = [];
  for (let i = 0; i + 1 < cutsS.length; i++) {
    const [u, w] = [cutsS[i]!, cutsS[i + 1]!];
    const val = Math.abs(integrate(h, u, w));
    S += val;
    vals.push(val);
    pieces.push(`\\left|\\int_{${texAt(u)}}^{${texAt(w)}} (${ptex(h)})\\,dx\\right|`);
  }
  const inner = gZero ? ptex(h) : `${ptex(f)} - (${ptex(g)})`;
  steps.push(`$S = \\int_{${aTex}}^{${bTex}} \\left|${inner}\\right| dx${gZero ? "" : ` = \\int_{${aTex}}^{${bTex}} \\left|${ptex(h)}\\right| dx`}$.`);
  steps.push(`Nguyên hàm của $${ptex(h)}$ là $F(x) = ${ptex(anti(h))}$.`);
  if (pieces.length > 1) steps.push(`Biểu thức đổi dấu tại các nghiệm bên trong, nên tách: $S = ${pieces.join(" + ")} = ${vals.map((x) => qt(x, rational)).join(" + ")}$.`);
  steps.push(`$S = ${qt(S, rational)}$${qt(S, rational).includes("{,}") ? " (gần đúng)" : ""}.`);
  // Thể tích quanh Ox: trên mỗi đoạn, nếu f, g cùng dấu thì π∫|f² − g²|, khác dấu thì π∫max(f², g²).
  const f2 = pmul(f, f), g2 = pmul(g, g), d2 = padd(f2, g2, -1);
  const cutsV = [a, ...[...roots(h), ...roots(padd(f, g)), ...roots(f), ...roots(g)].map((r) => r.x).filter((x) => x > a + 1e-9 && x < b - 1e-9), b]
    .sort((x, y) => x - y)
    .filter((x, i, arr) => i === 0 || x - arr[i - 1]! > 1e-9);
  let Vk = 0;
  let crosses = false;
  for (let i = 0; i + 1 < cutsV.length; i++) {
    const [u, w] = [cutsV[i]!, cutsV[i + 1]!];
    const m = (u + w) / 2;
    if (peval(f, m) * peval(g, m) >= 0) Vk += Math.abs(integrate(d2, u, w));
    else {
      crosses = true;
      Vk += integrate(peval(f2, m) >= peval(g2, m) ? f2 : g2, u, w);
    }
  }
  const volumeSteps = crosses
    ? [
        "Hình nằm ở cả hai phía trục Ox. Khi quay, phần dưới trục chồng lên phần trên, nên trên mỗi đoạn lấy đường xa trục hơn: $V = \\pi\\int \\max\\left(f^2, g^2\\right) dx$.",
        `$V = ${piTex(Vk, rational)}$.`,
      ]
    : gZero
      ? [`Quay hình quanh trục Ox: $V = \\pi\\int_{${aTex}}^{${bTex}} f^2(x)\\,dx$ với $f^2 = ${ptex(f2)}$.`, `$V = ${piTex(Vk, rational)}$.`]
      : [
        `Hai đồ thị cùng phía trục Ox trên $[${aTex};\\ ${bTex}]$, nên $V = \\pi\\int_{${aTex}}^{${bTex}} \\left|f^2(x) - g^2(x)\\right| dx$ với $f^2 - g^2 = ${ptex(d2)}$.`,
        `$V = ${piTex(Vk, rational)}$${qp(Vk, rational).startsWith("≈") ? ` \\approx ${tn(Number((Vk * Math.PI).toFixed(3)))}` : ""}.`,
      ];
  return {
    f, g, a, b, aTex, bTex,
    area: S, areaText: qp(S, rational), areaTex: qt(S, rational),
    volume: Vk * Math.PI, volumeText: piText(Vk, rational), volumeTex: piTex(Vk, rational),
    steps, volumeSteps,
  };
}

function readBound(raw: string): number | null {
  const s = raw.trim().replace(/[−–]/g, "-").replace(",", ".");
  if (!s) return null;
  const m = /^(-?\d+(?:\.\d+)?)(?:\/(\d+))?$/.exec(s);
  return m ? Number(m[1]) / (m[2] ? Number(m[2]) : 1) : null;
}

export const AREA_PRESETS: { label: string; f: string; g: string; a: string; b: string }[] = [
  { label: "Parabol và đường thẳng", f: "x^2", g: "x + 2", a: "", b: "" },
  { label: "Parabol và trục hoành", f: "x^2 - 2x", g: "0", a: "", b: "" },
  { label: "Hai parabol", f: "x^2", g: "2x", a: "", b: "" },
  { label: "Bậc ba, hai mảnh", f: "x^3 - x", g: "0", a: "", b: "" },
  { label: "Có cận x = a, x = b", f: "x^2 + 1", g: "0", a: "0", b: "3" },
];
