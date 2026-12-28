/**
 * Phương trình trong không gian Oxyz cho bài thi THPT: đọc điểm, mặt phẳng, đường thẳng, mặt cầu
 * viết như trong sách (hoặc dựng từ dữ kiện "qua A vuông góc (P)"…), rồi trả lời các câu hỏi khoảng
 * cách, góc, giao, hình chiếu, đối xứng, vị trí tương đối và tiếp diện, kèm lời giải từng bước.
 */
import { exact } from "./solidSolver.ts";

export type V3 = { x: number; y: number; z: number };
export type Obj =
  | { kind: "point"; name: string; p: V3 }
  | { kind: "plane"; name: string; n: V3; d: number }
  | { kind: "line"; name: string; p: V3; u: V3 }
  | { kind: "sphere"; name: string; c: V3; R: number };
export type Defined = { obj: Obj; text: string; steps: string[] };
export type EqAnswer = { query: string; label: string; value: string; steps: string[]; extra: Obj[] };

const EPS = 1e-9;
const v = (x: number, y: number, z: number): V3 => ({ x, y, z });
const add = (a: V3, b: V3) => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: V3, b: V3) => v(a.x - b.x, a.y - b.y, a.z - b.z);
const mul = (a: V3, k: number) => v(a.x * k, a.y * k, a.z * k);
const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: V3, b: V3) => v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const len = (a: V3) => Math.hypot(a.x, a.y, a.z);
const zero = (a: V3) => len(a) < EPS;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));

/* ---------- Số đẹp ---------- */

/** Phân số p/q với q ≤ max, hoặc null. */
export function frac(x: number, max = 60): [number, number] | null {
  for (let q = 1; q <= max; q++) {
    const p = Math.round(x * q);
    if (Math.abs(x * q - p) < 1e-9 * Math.max(1, Math.abs(x * q))) return [p, q];
  }
  return null;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/** Số viết bằng KaTeX: số nguyên, phân số, căn thức, hoặc thập phân. */
export function tn(x: number): string {
  if (Math.abs(x) < EPS) return "0";
  const sign = x < 0 ? "-" : "";
  const f = frac(Math.abs(x));
  if (f) return f[1] === 1 ? `${sign}${f[0]}` : `${sign}\\frac{${f[0]}}{${f[1]}}`;
  const e = exact(x);
  if (e) {
    const top = `${e.p === 1 ? "" : e.p}\\sqrt{${e.q}}`;
    return e.r === 1 ? `${sign}${top}` : `${sign}\\frac{${top}}{${e.r}}`;
  }
  return `${sign}${String(Number(Math.abs(x).toFixed(3))).replace(".", "{,}")}`;
}
/** Bản chữ thường cho ô kết quả. */
export function pn(x: number): string {
  if (Math.abs(x) < EPS) return "0";
  const sign = x < 0 ? "−" : "";
  const f = frac(Math.abs(x));
  if (f) return f[1] === 1 ? `${sign}${f[0]}` : `${sign}${f[0]}/${f[1]}`;
  const e = exact(x);
  if (e) return `${sign}${e.p === 1 ? "" : e.p}√${e.q}${e.r === 1 ? "" : `/${e.r}`}`;
  return `≈ ${sign}${String(Number(Math.abs(x).toFixed(3))).replace(".", ",")}`;
}
/** Số dạng r0 + r1 với r0 hữu tỉ và r1 là căn thức, như 6 + 4√2 (KaTeX). */
export function tsurd(r0: number, r1: number): string {
  if (frac(r0 + r1, 1000) || Math.abs(r1) < EPS || !frac(r0, 1000) || !exact(r1)) return tn(r0 + r1);
  if (Math.abs(r0) < EPS) return tn(r1);
  return `${tn(r0)} ${r1 < 0 ? "-" : "+"} ${tn(Math.abs(r1))}`;
}
/** Như tsurd, cho ô kết quả. */
export function psurd(r0: number, r1: number): string {
  if (frac(r0 + r1, 1000) || Math.abs(r1) < EPS || !frac(r0, 1000) || !exact(r1)) return pn(r0 + r1);
  if (Math.abs(r0) < EPS) return pn(r1);
  return `${pn(r0)} ${r1 < 0 ? "−" : "+"} ${pn(Math.abs(r1))}`;
}
/** Viết a·x0 + b·y0 + c·z0 + d với dấu gọn và ngoặc cho số âm. */
function subst(n: V3, p: V3, d: number): string {
  const wrap = (x: number) => (x < -EPS ? `(${tn(x)})` : tn(x));
  let out = "";
  for (const [a, x] of [[n.x, p.x], [n.y, p.y], [n.z, p.z]] as [number, number][]) {
    if (Math.abs(a) < EPS) continue;
    const op = a < 0 ? (out ? " - " : "-") : out ? " + " : "";
    out += `${op}${near(Math.abs(a), 1) ? "" : `${tn(Math.abs(a))}\\cdot `}${wrap(x)}`;
  }
  if (Math.abs(d) > EPS) out += `${d < 0 ? " - " : " + "}${tn(Math.abs(d))}`;
  return out || "0";
}
const tp = (p: V3) => `(${tn(p.x)};\\ ${tn(p.y)};\\ ${tn(p.z)})`;
const pp = (p: V3) => `(${pn(p.x)}; ${pn(p.y)}; ${pn(p.z)})`;

/** Đưa bộ hệ số về số nguyên nhỏ nhất, hệ số khác 0 đầu tiên dương. */
export function integerize(cs: number[]): number[] {
  let den = 1;
  for (const c of cs) {
    const f = frac(c, 1000);
    if (!f) return cs;
    den = (den * f[1]) / gcd(den, f[1]);
  }
  let ints = cs.map((c) => Math.round(c * den));
  const g = ints.reduce((a, b) => gcd(a, b), 0) || 1;
  ints = ints.map((c) => c / g);
  const first = ints.find((c) => c !== 0) ?? 1;
  return first < 0 ? ints.map((c) => -c) : ints;
}
/** Véctơ chỉ phương hoặc pháp tuyến viết gọn bằng số nguyên. */
function nice(u: V3): V3 {
  const [x, y, z] = integerize([u.x, u.y, u.z]);
  return v(x!, y!, z!);
}
export function term(c: number, name: string, first: boolean): string {
  if (Math.abs(c) < EPS) return "";
  const sign = c < 0 ? (first ? "-" : " - ") : first ? "" : " + ";
  const a = Math.abs(c);
  const coef = name && near(a, 1) ? "" : tn(a);
  return `${sign}${coef}${name}`;
}
/** Phương trình mặt phẳng dạng ax + by + cz + d = 0. */
export function planeTex(n: V3, d: number): string {
  const [a, b, c, e] = integerize([n.x, n.y, n.z, d]);
  let s = "";
  for (const [k, name] of [[a!, "x"], [b!, "y"], [c!, "z"], [e!, ""]] as [number, string][]) s += term(k, name, s === "");
  return `${s || "0"} = 0`;
}
export const plainEq = (t: string) => t.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2").replace(/\\sqrt\{(\d+)\}/g, "√$1").replace(/\{,\}/g, ",").replace(/-/g, "−");
/** Phương trình chính tắc (hoặc tham số nếu có thành phần 0). */
export function lineTex(p: V3, u0: V3): string {
  const u = nice(u0);
  const comps: [string, number, number][] = [["x", p.x, u.x], ["y", p.y, u.y], ["z", p.z, u.z]];
  if (comps.some((c) => Math.abs(c[2]) < EPS)) return `\\begin{cases} ${comps.map(([n, a, b]) => `${n} = ${tn(a)}${term(b, "t", Math.abs(a) < EPS)}`).join(" \\\\ ")} \\end{cases}`;
  return comps.map(([n, a, b]) => `\\frac{${n}${a < 0 ? ` + ${tn(-a)}` : Math.abs(a) < EPS ? "" : ` - ${tn(a)}`}}{${tn(b)}}`).join(" = ");
}
function linePlain(p: V3, u0: V3): string {
  const u = nice(u0);
  return `qua ${pp(p)}, chỉ phương (${pn(u.x)}; ${pn(u.y)}; ${pn(u.z)})`;
}
export function sphereTex(c: V3, R: number): string {
  const part = (n: string, a: number) => (Math.abs(a) < EPS ? `${n}^2` : `(${n} ${a < 0 ? "+" : "-"} ${tn(Math.abs(a))})^2`);
  return `${part("x", c.x)} + ${part("y", c.y)} + ${part("z", c.z)} = ${tn(R * R)}`;
}

/* ---------- Đọc biểu thức đa thức bậc ≤ 2 ---------- */

export type Poly = Map<string, number>;
const key = (vars: string) => [...vars].sort().join("");
function padd(a: Poly, b: Poly, k = 1): Poly {
  const r = new Map(a);
  for (const [m, c] of b) r.set(m, (r.get(m) ?? 0) + k * c);
  return r;
}
function pmul(a: Poly, b: Poly): Poly {
  const r: Poly = new Map();
  for (const [m1, c1] of a) for (const [m2, c2] of b) r.set(key(m1 + m2), (r.get(key(m1 + m2)) ?? 0) + c1 * c2);
  return r;
}
export const constOf = (p: Poly): number | null => ([...p].every(([m, c]) => m === "" || Math.abs(c) < EPS) ? (p.get("") ?? 0) : null);

export function parsePoly(src: string, vars: string): Poly {
  const s = src.replace(/[−–]/g, "-").replace(/[·×]/g, "*").replace(/²/g, "^2").replace(/\s+/g, "").replace(/(\d),(\d)/g, "$1.$2");
  let i = 0;
  const fail = (): never => {
    throw new Error(`Không đọc được "${src.trim()}" ở chỗ "${s.slice(i, i + 6) || "cuối"}".`);
  };
  const expr = (): Poly => {
    let r: Poly = new Map();
    let sign = 1;
    if (s[i] === "+" || s[i] === "-") {
      sign = s[i] === "-" ? -1 : 1;
      i++;
    }
    r = padd(r, termP(), sign);
    while (s[i] === "+" || s[i] === "-") {
      const k = s[i] === "-" ? -1 : 1;
      i++;
      r = padd(r, termP(), k);
    }
    return r;
  };
  const termP = (): Poly => {
    let r = factor();
    for (;;) {
      if (s[i] === "*") {
        i++;
        r = pmul(r, factor());
      } else if (s[i] === "/") {
        i++;
        const d = constOf(factor());
        if (d === null || Math.abs(d) < EPS) fail();
        r = pmul(r, new Map([["", 1 / d!]]));
      } else if (i < s.length && (s[i] === "(" || vars.includes(s[i]!) || /[0-9.]/.test(s[i]!))) r = pmul(r, factor());
      else return r;
    }
  };
  const factor = (): Poly => {
    let b = primary();
    if (s[i] === "^") {
      i++;
      const m = /^\d+/.exec(s.slice(i));
      if (!m) fail();
      i += m![0].length;
      const e = Number(m![0]);
      if (e > 2) fail();
      let r: Poly = new Map([["", 1]]);
      for (let k = 0; k < e; k++) r = pmul(r, b);
      b = r;
    }
    return b;
  };
  const primary = (): Poly => {
    const c = s[i];
    if (c === "(") {
      i++;
      const r = expr();
      if (s[i] !== ")") fail();
      i++;
      return r;
    }
    if (c && vars.includes(c)) {
      i++;
      return new Map([[c, 1]]);
    }
    const m = /^\d*\.?\d+/.exec(s.slice(i));
    if (!m) fail();
    i += m![0].length;
    return new Map([["", Number(m![0])]]);
  };
  const r = expr();
  if (i < s.length) fail();
  return r;
}
export function parseEquation(src: string, vars: string): Poly {
  const parts = src.split("=");
  if (parts.length !== 2) throw new Error(`Phương trình "${src.trim()}" cần đúng một dấu "=".`);
  return padd(parsePoly(parts[0]!, vars), parsePoly(parts[1]!, vars), -1);
}

/* ---------- Đọc định nghĩa ---------- */

const PT = /^([A-Z][A-Za-z0-9']*)\s*\(\s*([^;,)]+)[;,]\s*([^;,)]+)[;,]\s*([^;,)]+)\)$/;
const num = (s: string) => {
  const x = constOf(parsePoly(s, ""));
  if (x === null || !Number.isFinite(x)) throw new Error(`"${s}" không phải là số.`);
  return x;
};
const bare = (s: string) => s.trim().replace(/^\(\s*/, "").replace(/\s*\)$/, "").trim();

export function parseDefs(text: string): { defs: Defined[]; errors: string[] } {
  const defs: Defined[] = [];
  const errors: string[] = [];
  const find = (raw: string): Obj | undefined => {
    const n = bare(raw);
    return defs.find((d) => d.obj.name === n)?.obj;
  };
  const point = (raw: string): V3 => {
    const o = find(raw);
    if (!o || o.kind !== "point") throw new Error(`Chưa có điểm ${bare(raw)}.`);
    return o.p;
  };
  for (const rawLine of text.split(/\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    try {
      const pm = PT.exec(line.replace(/\s+/g, " "));
      if (pm) {
        defs.push({ obj: { kind: "point", name: pm[1]!, p: v(num(pm[2]!), num(pm[3]!), num(pm[4]!)) }, text: line, steps: [] });
        continue;
      }
      const m = /^(\(\s*[A-Za-zαβΔ][\w']*\s*\)|[A-Za-zαβΔ][\w']*)\s*:\s*(.+)$/u.exec(line);
      if (!m) throw new Error(`Không hiểu dòng "${line}". Viết như A(1; 2; 3), (P): x + 2y - 2z + 3 = 0, d: x = 1 + 2t, y = t, z = 2 - t.`);
      const paren = m[1]!.startsWith("(");
      const name = bare(m[1]!);
      const body = m[2]!.trim().replace(/−/g, "-");
      const low = body.toLowerCase().normalize("NFC");
      const steps: string[] = [];
      let obj: Obj;
      const refs = [...body.matchAll(/\(?\s*([A-Za-zαβΔ][\w']*)\s*\)?/gu)].map((x) => x[1]!);
      const qua = /^qua\s+/.test(low);
      if (qua || /^(tâm|tam|đường kính|duong kinh|trung trực|trung truc)\b/.test(low)) {
        // Tên điểm có thể viết liền như AB, A'B: tách ra khi cả cụm không phải tên đã có.
        const pts = [...body.matchAll(/[A-Z][A-Za-z0-9']*/g)].flatMap((x) => (find(x[0])?.kind === "point" ? [x[0]] : [...x[0].matchAll(/[A-Z]'?/g)].map((y) => y[0]))).filter((n) => find(n)?.kind === "point");
        const perp = /vuông góc|vuong goc|⊥/.test(low);
        const par = /song song|\/\/|∥/.test(low);
        const target = refs.map((r) => find(r)).find((o) => o && o.kind !== "point");
        if (/^(trung trực|trung truc)/.test(low)) {
          if (pts.length < 2) throw new Error("Mặt phẳng trung trực cần hai điểm, ví dụ: trung trực AB.");
          const A = point(pts[0]!), B = point(pts[1]!);
          const I = mul(add(A, B), 0.5), n = sub(B, A);
          obj = { kind: "plane", name, n, d: -dot(n, I) };
          steps.push(`Mặt phẳng trung trực của $${pts[0]}${pts[1]}$ đi qua trung điểm $I${tp(I)}$ và nhận $\\overrightarrow{${pts[0]}${pts[1]}} = ${tp(n)}$ làm pháp tuyến.`);
        } else if (/^(tâm|tam)/.test(low)) {
          const I = point(pts[0] ?? "");
          let R: number;
          const r = /(bán kính|ban kinh|r\s*=)\s*([^,]+)$/i.exec(body);
          if (r) {
            R = num(r[2]!.replace(/^=/, ""));
            steps.push(`Tâm $${pts[0]}${tp(I)}$, bán kính $R = ${tn(R)}$.`);
          } else if (pts[1]) {
            R = len(sub(point(pts[1]), I));
            steps.push(`Mặt cầu đi qua $${pts[1]}$ nên $R = ${pts[0]}${pts[1]} = ${tn(R)}$.`);
          } else if (target && target.kind === "plane") {
            R = Math.abs(dot(target.n, I) + target.d) / len(target.n);
            steps.push(`Mặt cầu tiếp xúc $(${target.name})$ nên $R = d(${pts[0]}, (${target.name})) = \\frac{|${subst(target.n, I, target.d)}|}{\\sqrt{${tn(dot(target.n, target.n))}}} = ${tn(R)}$.`);
          } else if (target && target.kind === "line") {
            R = len(cross(sub(I, target.p), target.u)) / len(target.u);
            steps.push(`Mặt cầu tiếp xúc $${target.name}$ nên $R = d(${pts[0]}, ${target.name}) = ${tn(R)}$.`);
          } else throw new Error(`Mặt cầu tâm ${pts[0] ?? "?"} cần thêm bán kính, một điểm nó đi qua, hoặc mặt phẳng nó tiếp xúc.`);
          if (!(R > EPS)) throw new Error("Bán kính phải dương.");
          obj = { kind: "sphere", name, c: I, R };
        } else if (/^(đường kính|duong kinh)/.test(low)) {
          if (pts.length < 2) throw new Error("Mặt cầu đường kính cần hai điểm, ví dụ: đường kính AB.");
          const A = point(pts[0]!), B = point(pts[1]!);
          const I = mul(add(A, B), 0.5);
          obj = { kind: "sphere", name, c: I, R: len(sub(B, A)) / 2 };
          steps.push(`Tâm là trung điểm $I${tp(I)}$ của $${pts[0]}${pts[1]}$, bán kính $R = \\frac{${pts[0]}${pts[1]}}{2} = ${tn(len(sub(B, A)) / 2)}$.`);
        } else if (paren) {
          // Mặt phẳng dựng từ dữ kiện.
          const A = point(pts[0] ?? "");
          let n: V3;
          if (pts.length >= 3 && !perp && !par) {
            const B = point(pts[1]!), C = point(pts[2]!);
            n = cross(sub(B, A), sub(C, A));
            if (zero(n)) throw new Error(`Ba điểm ${pts.slice(0, 3).join(", ")} thẳng hàng, không xác định mặt phẳng.`);
            steps.push(`$\\vec n = [\\overrightarrow{${pts[0]}${pts[1]}}, \\overrightarrow{${pts[0]}${pts[2]}}] = ${tp(n)}$.`);
          } else if (perp && target?.kind === "line") {
            n = target.u;
            steps.push(`Mặt phẳng vuông góc với $${target.name}$ nên nhận chỉ phương $\\vec u = ${tp(nice(n))}$ của $${target.name}$ làm pháp tuyến.`);
          } else if (par && target?.kind === "plane") {
            n = target.n;
            steps.push(`Mặt phẳng song song $(${target.name})$ nên có cùng pháp tuyến $\\vec n = ${tp(nice(n))}$.`);
          } else if (pts.length >= 2 && target?.kind === "plane" && perp) {
            const B = point(pts[1]!);
            n = cross(sub(B, A), target.n);
            if (zero(n)) throw new Error(`Đường ${pts[0]}${pts[1]} vuông góc với (${target.name}), có vô số mặt phẳng thỏa mãn.`);
            steps.push(`Mặt phẳng chứa $${pts[0]}${pts[1]}$ và vuông góc $(${target.name})$: $\\vec n = [\\overrightarrow{${pts[0]}${pts[1]}}, \\vec n_{${target.name}}] = ${tp(n)}$.`);
          } else if (target?.kind === "line" && !perp) {
            n = cross(sub(target.p, A), target.u);
            if (zero(n)) throw new Error(`Điểm ${pts[0]} nằm trên ${target.name}, có vô số mặt phẳng thỏa mãn.`);
            steps.push(`Mặt phẳng chứa $${target.name}$ và đi qua $${pts[0]}$: lấy $M${tp(target.p)} \\in ${target.name}$, $\\vec n = [\\overrightarrow{${pts[0]}M}, \\vec u] = ${tp(n)}$.`);
          } else throw new Error(`Chưa dựng được mặt phẳng "${body}". Thử: qua A, B, C; qua A vuông góc d; qua A song song (Q); qua A, B vuông góc (Q); qua A chứa d; trung trực AB.`);
          obj = { kind: "plane", name, n, d: -dot(n, A) };
          steps.push(`Mặt phẳng qua $${pts[0]}${tp(A)}$ có pháp tuyến $${tp(nice(n))}$.`);
        } else {
          // Đường thẳng dựng từ dữ kiện.
          const A = point(pts[0] ?? "");
          let u: V3;
          if (pts.length >= 2 && !perp && !par) {
            u = sub(point(pts[1]!), A);
            if (zero(u)) throw new Error("Hai điểm trùng nhau.");
            steps.push(`$\\vec u = \\overrightarrow{${pts[0]}${pts[1]}} = ${tp(u)}$.`);
          } else if (perp && target?.kind === "plane") {
            u = target.n;
            steps.push(`Đường thẳng vuông góc $(${target.name})$ nên nhận pháp tuyến $${tp(nice(u))}$ làm chỉ phương.`);
          } else if (par && target?.kind === "line") {
            u = target.u;
            steps.push(`Đường thẳng song song $${target.name}$ nên có cùng chỉ phương $${tp(nice(u))}$.`);
          } else throw new Error(`Chưa dựng được đường thẳng "${body}". Thử: qua A, B; qua A vuông góc (P); qua A song song d.`);
          obj = { kind: "line", name, p: A, u };
        }
      } else if (/[xyz]/.test(body.replace(/[^a-z]/gi, "")) && /t/.test(body) && /,|;/.test(body) && !paren) {
        // Tham số: x = .., y = .., z = ..
        const parts = body.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
        const got: Record<string, Poly> = {};
        for (const part of parts) {
          const mm = /^([xyz])\s*=\s*(.+)$/.exec(part);
          if (!mm) throw new Error(`Không hiểu "${part}". Viết như x = 1 + 2t.`);
          got[mm[1]!] = parsePoly(mm[2]!, "t");
        }
        if (!got.x || !got.y || !got.z) throw new Error("Phương trình tham số cần đủ x, y, z.");
        const P0 = v(got.x.get("") ?? 0, got.y.get("") ?? 0, got.z.get("") ?? 0);
        const u = v(got.x.get("t") ?? 0, got.y.get("t") ?? 0, got.z.get("t") ?? 0);
        if (zero(u)) throw new Error("Véctơ chỉ phương không được bằng 0.");
        obj = { kind: "line", name, p: P0, u };
      } else if ((body.match(/=/g) ?? []).length === 2 && !paren) {
        // Chính tắc: (x - a)/u = (y - b)/v = (z - c)/w
        const parts = body.split("=");
        const P0: Record<string, number> = {}, U: Record<string, number> = {};
        for (const part of parts) {
          const p = parsePoly(part, "xyz");
          const vs = ["x", "y", "z"].filter((n) => Math.abs(p.get(n) ?? 0) > EPS);
          if (vs.length !== 1 || [...p.keys()].some((k) => k.length > 1)) throw new Error(`Không hiểu "${part.trim()}" trong phương trình chính tắc.`);
          const n = vs[0]!, k = p.get(n)!;
          U[n] = 1 / k;
          P0[n] = -(p.get("") ?? 0) / k;
        }
        if (U.x === undefined || U.y === undefined || U.z === undefined) throw new Error("Phương trình chính tắc cần đủ ba phần theo x, y, z.");
        obj = { kind: "line", name, p: v(P0.x!, P0.y!, P0.z!), u: v(U.x, U.y, U.z) };
      } else {
        const eq = parseEquation(body, "xyz");
        if ([...eq.keys()].some((k) => k.length === 2 && k[0] !== k[1] && Math.abs(eq.get(k)!) > EPS)) throw new Error(`"${body}" có tích xy, yz hoặc zx nên không phải mặt cầu.`);
        const k2 = eq.get("xx") ?? 0;
        if (Math.abs(k2) > EPS || Math.abs(eq.get("yy") ?? 0) > EPS || Math.abs(eq.get("zz") ?? 0) > EPS) {
          if (!near(k2, eq.get("yy") ?? 0) || !near(k2, eq.get("zz") ?? 0)) throw new Error(`Hệ số của x², y², z² trong "${body}" phải bằng nhau mới là mặt cầu.`);
          const c = v(-(eq.get("x") ?? 0) / (2 * k2), -(eq.get("y") ?? 0) / (2 * k2), -(eq.get("z") ?? 0) / (2 * k2));
          const R2 = dot(c, c) - (eq.get("") ?? 0) / k2;
          if (!(R2 > EPS)) throw new Error(`"${body}" có $a^2 + b^2 + c^2 - d \\le 0$ nên không phải phương trình mặt cầu.`);
          obj = { kind: "sphere", name, c, R: Math.sqrt(R2) };
          steps.push(`Đưa về dạng $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$: tâm $I${tp(c)}$, $R = \\sqrt{a^2 + b^2 + c^2 - d} = ${tn(Math.sqrt(R2))}$.`);
        } else {
          const n = v(eq.get("x") ?? 0, eq.get("y") ?? 0, eq.get("z") ?? 0);
          if (zero(n)) throw new Error(`"${body}" không có x, y, z nên không phải mặt phẳng.`);
          obj = { kind: "plane", name, n, d: eq.get("") ?? 0 };
        }
      }
      if (defs.some((d) => d.obj.name === name)) throw new Error(`Tên ${name} đã dùng ở dòng trước.`);
      defs.push({ obj, text: line, steps });
    } catch (e) {
      errors.push((e as Error).message);
    }
  }
  return { defs, errors };
}

/** Phương trình chuẩn của một đối tượng, để hiện cạnh tên. */
export function describe(o: Obj): { tex: string; plain: string } {
  if (o.kind === "point") return { tex: `${o.name}${tp(o.p)}`, plain: `${o.name}${pp(o.p)}` };
  if (o.kind === "plane") {
    const t = planeTex(o.n, o.d);
    return { tex: `(${o.name}): ${t}`, plain: `(${o.name}): ${plainEq(t)}` };
  }
  if (o.kind === "line") return { tex: `${o.name}: ${lineTex(o.p, o.u)}`, plain: `${o.name}: ${linePlain(o.p, o.u)}` };
  const t = sphereTex(o.c, o.R);
  return { tex: `(${o.name}): ${t}`, plain: `(${o.name}): ${plainEq(t)}` };
}

/* ---------- Trả lời câu hỏi ---------- */

const nm = (o: Obj) => (o.kind === "plane" || o.kind === "sphere" ? `(${o.name})` : o.name);
const footPlane = (P: V3, n: V3, d: number) => sub(P, mul(n, (dot(n, P) + d) / dot(n, n)));
const footLine = (P: V3, A: V3, u: V3) => add(A, mul(u, dot(sub(P, A), u) / dot(u, u)));
const degTex = (deg: number) => (near(deg, Math.round(deg)) ? `${Math.round(deg)}^\\circ` : `\\approx ${String(Number(deg.toFixed(2))).replace(".", "{,}")}^\\circ`);
const degPlain = (deg: number) => (near(deg, Math.round(deg)) ? `${Math.round(deg)}°` : `≈ ${String(Number(deg.toFixed(2))).replace(".", ",")}°`);

/** Cực trị khi điểm M chạy trên mặt phẳng hoặc đường thẳng: MA + MB, |MA − MB|, tổng bình phương có hệ số, độ dài tổng vectơ. */
function extremum(defs: Defined[], fn: string, expr0: string, target0: string, q: string): EqAnswer | string {
  const isMax = /^(max|gtln)$/.test(fn);
  const expr = expr0.replace(/\s+/g, "").replace(/²/g, "^2").replace(/[−–]/g, "-").replace(/[·*]/g, "");
  const T = defs.find((d) => d.obj.name === bare(target0.replace(/^\s*[A-Z]\s*(∈|thuộc|thuoc)\s*/u, "")))?.obj;
  if (!T) return `Chưa có ${bare(target0)}. Thêm mặt phẳng hoặc đường thẳng chứa điểm di động ở ô dữ kiện trước đã.`;
  if (T.kind !== "plane" && T.kind !== "line") return "Điểm di động phải nằm trên một mặt phẳng hoặc một đường thẳng.";
  const mv = /[A-Z]/.exec(expr)?.[0];
  if (!mv) return `Không đọc được biểu thức "${expr0.trim()}". Viết như MA + MB, |MA - MB|, MA^2 + 2MB^2 hoặc |MA + MB + MC|.`;
  if (defs.some((d) => d.obj.name === mv)) return `${mv} đã là một điểm cố định trong dữ kiện. Dùng một chữ khác cho điểm di động.`;
  const pt = (name: string) => {
    const o = defs.find((d) => d.obj.name === name)?.obj;
    return o && o.kind === "point" ? o.p : undefined;
  };
  const steps: string[] = [];
  const extra: Obj[] = [];
  const where = T.kind === "plane" ? `(${T.name})` : T.name;
  const done = (label: string, value: string): EqAnswer => ({ query: q, label, value, steps, extra });
  const side = (P: V3) => (T.kind === "plane" ? dot(T.n, P) + T.d : 0);
  const foot = (P: V3) => (T.kind === "plane" ? footPlane(P, T.n, T.d) : footLine(P, T.p, T.u));

  const pair = new RegExp(`^(\\|?)${mv}([A-Z]\\d*'?)([+-])${mv}([A-Z]\\d*'?)(\\|?)$`).exec(expr);
  const distSum = pair && !pair[1] && !pair[5] && pair[3] === "+";
  const distDiff = pair && pair[1] === "|" && pair[5] === "|" && pair[3] === "-" && isMax;
  if (distSum || distDiff) {
    const [nA, nB] = [pair![2]!, pair![4]!];
    const A = pt(nA), B = pt(nB);
    if (!A || !B) return `Chưa có điểm ${!A ? nA : nB}.`;
    if (T.kind !== "plane") return "Bài này mới hỗ trợ khi điểm di động nằm trên một mặt phẳng.";
    if (distSum && isMax) return `${mv}${nA} + ${mv}${nB} không có giá trị lớn nhất khi ${mv} chạy trên cả mặt phẳng.`;
    if (!distSum && !isMax) return `|${mv}${nA} − ${mv}${nB}| nhỏ nhất bằng 0, tại mọi điểm cách đều ${nA} và ${nB} trên ${where}.`;
    const sA = side(A), sB = side(B);
    steps.push(`Thay tọa độ vào vế trái của $${where}$: tại $${nA}$ được $${tn(sA)}$, tại $${nB}$ được $${tn(sB)}$.`);
    const label = distSum ? `min(${mv}${nA} + ${mv}${nB}), ${mv} ∈ ${where}` : `max |${mv}${nA} − ${mv}${nB}|, ${mv} ∈ ${where}`;
    const sameSide = sA * sB > 0;
    let X = A, xName = nA;
    if (distSum === sameSide && Math.abs(sA) > EPS && Math.abs(sB) > EPS) {
      X = sub(mul(foot(A), 2), A);
      xName = `${nA}'`;
      extra.push({ kind: "point", name: xName, p: X });
      steps.push(
        distSum
          ? `Hai số cùng dấu nên $${nA}, ${nB}$ nằm cùng phía với $${where}$. Lấy $${nA}'${tp(X)}$ đối xứng với $${nA}$ qua $${where}$, khi đó $${mv}${nA} = ${mv}${nA}'$ với mọi $${mv} \\in ${where}$, và $${nA}', ${nB}$ nằm khác phía.`
          : `Hai số trái dấu nên $${nA}, ${nB}$ nằm khác phía với $${where}$. Lấy $${nA}'${tp(X)}$ đối xứng với $${nA}$ qua $${where}$, khi đó $${mv}${nA} = ${mv}${nA}'$ với mọi $${mv} \\in ${where}$, và $${nA}', ${nB}$ nằm cùng phía.`,
      );
    } else if (Math.abs(sA) > EPS && Math.abs(sB) > EPS) {
      steps.push(distSum ? `Hai số trái dấu nên $${nA}, ${nB}$ nằm khác phía với $${where}$.` : `Hai số cùng dấu nên $${nA}, ${nB}$ nằm cùng phía với $${where}$.`);
    }
    const sX = side(X);
    if (!distSum && near(sX, sB)) return `${xName}${nB} song song với ${where}, nên |${mv}${nA} − ${mv}${nB}| không đạt giá trị lớn nhất.`;
    const t = Math.abs(sX - sB) < EPS ? 0 : sX / (sX - sB);
    const M = add(X, mul(sub(B, X), t));
    const best = len(sub(B, X));
    steps.push(
      distSum
        ? `Ta có $${mv}${xName} + ${mv}${nB} \\ge ${xName}${nB}$, dấu bằng khi $${mv}$ là giao điểm của đoạn $${xName}${nB}$ với $${where}$.`
        : `Ta có $|${mv}${xName} - ${mv}${nB}| \\le ${xName}${nB}$, dấu bằng khi $${mv}$ là giao điểm của đường thẳng $${xName}${nB}$ với $${where}$.`,
    );
    steps.push(`Đường thẳng $${xName}${nB}$ cắt $${where}$ tại $${mv}${tp(M)}$, và $${xName}${nB} = ${tn(best)}$.`);
    extra.push({ kind: "point", name: mv, p: M });
    return done(label, `${pn(best)}, tại ${mv}${pp(M)}`);
  }

  const vec = /^\|(.+)\|$/.exec(expr);
  const body = vec ? vec[1]! : expr;
  const re = new RegExp(`([+-]?)(\\d+(?:[.,]\\d+)?)?${mv}([A-Z]\\d*'?)${vec ? "" : "\\^2"}`, "g");
  const terms = [...body.matchAll(re)];
  if (!terms.length || terms.map((m) => m[0]).join("") !== body)
    return `Không đọc được biểu thức "${expr0.trim()}". Viết như MA + MB, |MA - MB|, MA^2 + 2MB^2 hoặc |MA + MB + MC|.`;
  const parts: { k: number; name: string; p: V3 }[] = [];
  for (const m of terms) {
    const p = pt(m[3]!);
    if (!p) return `Chưa có điểm ${m[3]}.`;
    parts.push({ k: (m[1] === "-" ? -1 : 1) * (m[2] ? Number(m[2].replace(",", ".")) : 1), name: m[3]!, p });
  }
  const K = parts.reduce((s, x) => s + x.k, 0);
  if (Math.abs(K) < EPS) return "Tổng các hệ số bằng 0 nên không dựng được điểm I. Bài dạng này cần tổng hệ số khác 0.";
  if (vec && isMax) return "Độ dài này không có giá trị lớn nhất khi điểm chạy trên cả mặt phẳng hoặc đường thẳng.";
  if (!vec && (K > 0) === isMax) return `Tổng hệ số bằng ${pn(K)} nên biểu thức chỉ có giá trị ${K > 0 ? "nhỏ nhất" : "lớn nhất"}.`;
  const I = parts.reduce((s, x) => add(s, mul(x.p, x.k / K)), v(0, 0, 0));
  const kt = (k: number, first: boolean) => `${k < 0 ? (first ? "-" : " - ") : first ? "" : " + "}${Math.abs(k) === 1 ? "" : tn(Math.abs(k))}`;
  const plus = (x: number) => (x < -EPS ? ` - ${tn(-x)}` : ` + ${tn(x)}`);
  const sumVec = (P: string) => parts.map((x, i) => `${kt(x.k, i === 0)}\\overrightarrow{${P}${x.name}}`).join("");
  steps.push(`Gọi $I$ là điểm thỏa $${sumVec("I")} = \\vec 0$, tức $I = \\frac{${parts.map((x, i) => `${kt(x.k, i === 0)}${x.name}`).join("")}}{${tn(K)}} = ${tp(I)}$.`);
  extra.push({ kind: "point", name: "I", p: I });
  const H = foot(I);
  const dI = len(sub(I, H));
  extra.push({ kind: "point", name: mv, p: H });
  const label = `${isMax ? "max" : "min"}(${expr0.trim()}), ${mv} ∈ ${where}`;
  if (vec) {
    steps.push(`Khi đó $${sumVec(mv)} = ${tn(K)}\\overrightarrow{${mv}I}$, nên biểu thức bằng $${tn(Math.abs(K))} \\cdot ${mv}I$.`);
    steps.push(`$${mv}I$ nhỏ nhất khi $${mv}$ là hình chiếu của $I$ lên $${where}$: $${mv}${tp(H)}$, $${mv}I = ${tn(dI)}$.`);
    const best = Math.abs(K) * dI;
    return done(label, `${pn(best)}, tại ${mv}${pp(H)}`);
  }
  const rest = parts.reduce((s, x) => s + x.k * dot(sub(x.p, I), sub(x.p, I)), 0);
  steps.push(`Tách $\\overrightarrow{${mv}X} = \\overrightarrow{${mv}I} + \\overrightarrow{IX}$ cho từng điểm, các tích chéo triệt tiêu nên biểu thức bằng $${tn(K)}\\,${mv}I^2 + (${parts.map((x, i) => `${kt(x.k, i === 0)}I${x.name}^2`).join("")}) = ${tn(K)}\\,${mv}I^2${plus(rest)}$.`);
  steps.push(`Phần sau không đổi, nên biểu thức ${K > 0 ? "nhỏ nhất" : "lớn nhất"} khi $${mv}I$ nhỏ nhất, tức $${mv}$ là hình chiếu của $I$ lên $${where}$: $${mv}${tp(H)}$, $${mv}I = ${tn(dI)}$.`);
  const best = K * dI * dI + rest;
  steps.push(`Giá trị ${K > 0 ? "nhỏ nhất" : "lớn nhất"} là $${tn(K)} \\cdot \\left(${tn(dI)}\\right)^2${plus(rest)} = ${tn(best)}$.`);
  return done(label, `${pn(best)}, tại ${mv}${pp(H)}`);
}

export function ask(defs: Defined[], query: string): EqAnswer | string {
  const q = query.replace(/[’′`´]/g, "'").trim();
  const m = /^([^(]+?)\s*\((.*)\)\s*$/u.exec(q);
  if (!m) return `Không đọc được câu "${q}". Viết như d(A, (P)), góc(d, (P)), giao(d, (P)), chiếu(A, (P)), đối xứng(A, d), vị trí((S), (P)), tiếp diện((S), M), min(MA + MB, (P)).`;
  const fn = m[1]!.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();
  const args: string[] = [];
  let depth = 0, cur = "";
  for (const ch of m[2]!) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      args.push(cur);
      cur = "";
    } else cur += ch;
  }
  args.push(cur);
  if (/^(min|max|gtnn|gtln)$/.test(fn)) {
    if (args.length !== 2) return `Viết như min(MA + MB, (P)): biểu thức, dấu phẩy, rồi mặt phẳng hoặc đường thẳng chứa M.`;
    return extremum(defs, fn === "gtnn" ? "min" : fn, args[0]!, args[1]!, q);
  }
  if (args.length !== 2) return `Câu "${q}" cần đúng hai đối tượng, cách nhau bằng dấu phẩy.`;
  const objs = args.map((a) => defs.find((d) => d.obj.name === bare(a))?.obj);
  const miss = args.find((_, i) => !objs[i]);
  if (miss !== undefined) return `Chưa có ${bare(miss)}. Thêm nó ở ô dữ kiện trước đã.`;
  const [X, Y] = objs as [Obj, Obj];
  const steps: string[] = [];
  const extra: Obj[] = [];
  const done = (label: string, value: string): EqAnswer => ({ query: q, label, value, steps, extra });
  const kinds = `${X.kind}-${Y.kind}`;
  const swap = (a: string, b: string) => kinds === `${b}-${a}`;
  const [A, B] = swap("point", "plane") || swap("point", "line") || swap("line", "plane") || swap("plane", "sphere") || swap("line", "sphere") || swap("point", "sphere") ? [Y, X] : [X, Y];

  if (/^(d|kc|khoảng cách|khoang cach)$/.test(fn)) {
    const label = `d(${nm(A)}, ${nm(B)})`;
    if (A.kind === "point" && B.kind === "point") {
      const r = len(sub(A.p, B.p));
      steps.push(`$${A.name}${B.name} = \\sqrt{${tn((B.p.x - A.p.x) ** 2)} + ${tn((B.p.y - A.p.y) ** 2)} + ${tn((B.p.z - A.p.z) ** 2)}} = ${tn(r)}$.`);
      return done(label, pn(r));
    }
    if ((A.kind === "point" && B.kind === "plane")) {
      const t = dot(B.n, A.p) + B.d, r = Math.abs(t) / len(B.n);
      steps.push(`$d = \\frac{|${subst(B.n, A.p, B.d)}|}{\\sqrt{${tn(dot(B.n, B.n))}}} = \\frac{${tn(Math.abs(t))}}{${tn(len(B.n))}} = ${tn(r)}$.`);
      extra.push({ kind: "point", name: "H", p: footPlane(A.p, B.n, B.d) });
      return done(label, pn(r));
    }
    if ((A.kind === "point" && B.kind === "line")) {
      const c = cross(sub(A.p, B.p), B.u), r = len(c) / len(B.u);
      steps.push(`Lấy $M${tp(B.p)} \\in ${B.name}$: $[\\overrightarrow{M${A.name}}, \\vec u] = ${tp(c)}$, $d = \\frac{|[\\overrightarrow{M${A.name}}, \\vec u]|}{|\\vec u|} = \\frac{${tn(len(c))}}{${tn(len(B.u))}} = ${tn(r)}$.`);
      extra.push({ kind: "point", name: "H", p: footLine(A.p, B.p, B.u) });
      return done(label, pn(r));
    }
    if ((A.kind === "line" && B.kind === "line")) {
      const c = cross(A.u, B.u), w = sub(B.p, A.p);
      if (zero(c)) {
        const r = len(cross(w, A.u)) / len(A.u);
        steps.push(`Hai đường thẳng có chỉ phương cùng phương nên song song (hoặc trùng). $d = d(M_2, ${A.name}) = ${tn(r)}$ với $M_2${tp(B.p)}$.`);
        return done(label, pn(r));
      }
      const r = Math.abs(dot(c, w)) / len(c);
      steps.push(`$[\\vec u_1, \\vec u_2] = ${tp(c)}$, $\\overrightarrow{M_1M_2} = ${tp(w)}$.`, `$d = \\frac{|[\\vec u_1, \\vec u_2]\\cdot \\overrightarrow{M_1M_2}|}{|[\\vec u_1, \\vec u_2]|} = \\frac{${tn(Math.abs(dot(c, w)))}}{${tn(len(c))}} = ${tn(r)}$.`);
      if (r < EPS) steps.push("Khoảng cách bằng 0 nên hai đường thẳng cắt nhau.");
      return done(label, pn(r));
    }
    if ((A.kind === "line" && B.kind === "plane")) {
      if (Math.abs(dot(A.u, B.n)) > EPS) {
        steps.push(`$\\vec u\\cdot\\vec n = ${tn(dot(A.u, B.n))} \\ne 0$: đường thẳng cắt mặt phẳng nên khoảng cách bằng 0.`);
        return done(label, "0");
      }
      const r = Math.abs(dot(B.n, A.p) + B.d) / len(B.n);
      steps.push(`$\\vec u\\cdot\\vec n = 0$ nên $${A.name} \\parallel (${B.name})$ (hoặc nằm trong). $d = d(M, (${B.name}))$ với $M${tp(A.p)}$: $d = ${tn(r)}$.`);
      return done(label, pn(r));
    }
    if ((A.kind === "plane" && B.kind === "plane")) {
      if (!zero(cross(A.n, B.n))) {
        steps.push("Hai pháp tuyến không cùng phương: hai mặt phẳng cắt nhau, khoảng cách bằng 0.");
        return done(label, "0");
      }
      const M = footPlane(v(0, 0, 0), A.n, A.d);
      const r = Math.abs(dot(B.n, M) + B.d) / len(B.n);
      steps.push(`Hai mặt phẳng song song. Lấy $M${tp(M)} \\in (${A.name})$: $d = d(M, (${B.name})) = ${tn(r)}$.`);
      return done(label, pn(r));
    }
    if ((A.kind === "point" && B.kind === "sphere") || (A.kind === "plane" && B.kind === "sphere") || (A.kind === "line" && B.kind === "sphere")) {
      const dc = (A.kind === "point" && B.kind === "sphere") ? len(sub((A as { p: V3 }).p, B.c)) : (A.kind === "plane" && B.kind === "sphere") ? Math.abs(dot((A as { n: V3 }).n, B.c) + (A as { d: number }).d) / len((A as { n: V3 }).n) : len(cross(sub(B.c, (A as { p: V3 }).p), (A as { u: V3 }).u)) / len((A as { u: V3 }).u);
      const r = Math.max(0, (A.kind === "point" && B.kind === "sphere") ? Math.abs(dc - B.R) : dc - B.R);
      steps.push(`Khoảng cách từ tâm $I${tp(B.c)}$ đến $${nm(A)}$ là $${tn(dc)}$, bán kính $R = ${tn(B.R)}$, nên $d = ${(A.kind === "point" && B.kind === "sphere") ? "|IA - R|" : "\\max(0, d(I) - R)"} = ${tn(r)}$.`);
      return done(label, pn(r));
    }
    return `Chưa hỗ trợ khoảng cách giữa ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(góc|goc|angle)$/.test(fn)) {
    const label = `góc(${nm(A)}, ${nm(B)})`;
    if ((A.kind === "line" && B.kind === "line")) {
      const c = Math.abs(dot(A.u, B.u)) / (len(A.u) * len(B.u));
      const deg = (Math.acos(Math.min(1, c)) * 180) / Math.PI;
      steps.push(`$\\cos\\varphi = \\frac{|\\vec u_1\\cdot\\vec u_2|}{|\\vec u_1|\\cdot|\\vec u_2|} = \\frac{${tn(Math.abs(dot(A.u, B.u)))}}{${tn(len(A.u) * len(B.u))}} = ${tn(c)}$, nên $\\varphi ${degTex(deg).startsWith("\\approx") ? "" : "= "}${degTex(deg)}$.`);
      return done(label, degPlain(deg));
    }
    if ((A.kind === "line" && B.kind === "plane")) {
      const s = Math.abs(dot(A.u, B.n)) / (len(A.u) * len(B.n));
      const deg = (Math.asin(Math.min(1, s)) * 180) / Math.PI;
      steps.push(`$\\sin\\varphi = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u|\\cdot|\\vec n|} = \\frac{${tn(Math.abs(dot(A.u, B.n)))}}{${tn(len(A.u) * len(B.n))}} = ${tn(s)}$, nên $\\varphi ${degTex(deg).startsWith("\\approx") ? "" : "= "}${degTex(deg)}$.`);
      return done(label, degPlain(deg));
    }
    if ((A.kind === "plane" && B.kind === "plane")) {
      const c = Math.abs(dot(A.n, B.n)) / (len(A.n) * len(B.n));
      const deg = (Math.acos(Math.min(1, c)) * 180) / Math.PI;
      steps.push(`$\\cos\\varphi = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\cdot|\\vec n_2|} = \\frac{${tn(Math.abs(dot(A.n, B.n)))}}{${tn(len(A.n) * len(B.n))}} = ${tn(c)}$, nên $\\varphi ${degTex(deg).startsWith("\\approx") ? "" : "= "}${degTex(deg)}$.`);
      return done(label, degPlain(deg));
    }
    return "Góc chỉ tính giữa hai đường thẳng, đường thẳng và mặt phẳng, hoặc hai mặt phẳng.";
  }

  if (/^(giao|giao điểm|giao diem|giao tuyến|giao tuyen)$/.test(fn)) {
    const label = `giao(${nm(A)}, ${nm(B)})`;
    if ((A.kind === "line" && B.kind === "plane")) {
      const den = dot(B.n, A.u), top = -(dot(B.n, A.p) + B.d);
      steps.push(`Thay $x = ${tn(A.p.x)}${term(A.u.x, "t", false)},\\ y = ${tn(A.p.y)}${term(A.u.y, "t", false)},\\ z = ${tn(A.p.z)}${term(A.u.z, "t", false)}$ vào phương trình $(${B.name})$: $${term(den, "t", true) || "0t"} ${top <= 0 ? "+" : "-"} ${tn(Math.abs(top))} = 0$.`);
      if (Math.abs(den) < EPS) {
        steps.push(Math.abs(top) < EPS ? "Phương trình đúng với mọi $t$: đường thẳng nằm trong mặt phẳng." : "Phương trình vô nghiệm: đường thẳng song song với mặt phẳng, không có giao điểm.");
        return done(label, Math.abs(top) < EPS ? "đường thẳng nằm trong mặt phẳng" : "không có giao điểm");
      }
      const t = top / den, M = add(A.p, mul(A.u, t));
      steps.push(`$t = ${tn(t)}$, giao điểm $M${tp(M)}$.`);
      extra.push({ kind: "point", name: "M", p: M });
      return done(label, `M${pp(M)}`);
    }
    if ((A.kind === "plane" && B.kind === "plane")) {
      const u = cross(A.n, B.n);
      if (zero(u)) return done(label, "hai mặt phẳng song song hoặc trùng nhau");
      // Điểm chung gần gốc tọa độ nhất.
      const a = A.n, b = B.n, da = -A.d, db = -B.d;
      // Như trong sách: cho một tọa độ bằng 0 rồi giải hệ hai ẩn, chọn cách cho số gọn nhất.
      const tries: { M: V3; axis: string; score: number }[] = [{ M: add(mul(cross(b, u), da / dot(u, u)), mul(cross(u, a), db / dot(u, u))), axis: "", score: 1e9 }];
      for (const ax of ["x", "y", "z"] as const) {
        if (Math.abs(u[ax]) < EPS) continue;
        const [p, q] = (["x", "y", "z"] as const).filter((n) => n !== ax) as [keyof V3, keyof V3];
        const det = a[p] * b[q] - a[q] * b[p];
        if (Math.abs(det) < EPS) continue;
        const M = v(0, 0, 0);
        M[p] = (da * b[q] - db * a[q]) / det;
        M[q] = (a[p] * db - b[p] * da) / det;
        const score = [M.x, M.y, M.z].reduce((t, c) => t + (frac(c, 1000)?.[1] ?? 1000), 0);
        tries.push({ M, axis: ax, score });
      }
      const best = tries.reduce((m, t) => (t.score < m.score ? t : m));
      const M = best.M;
      steps.push(`Chỉ phương của giao tuyến $\\vec u = [\\vec n_1, \\vec n_2] = ${tp(u)}$.`, best.axis ? `Cho $${best.axis} = 0$ rồi giải hệ hai phương trình, được điểm chung $M${tp(M)}$.` : `Giải hệ hai phương trình được một điểm chung $M${tp(M)}$.`, `Giao tuyến: $${lineTex(M, u)}$.`);
      const line: Obj = { kind: "line", name: "Δ", p: M, u };
      extra.push(line);
      return done(label, linePlain(M, u));
    }
    if ((A.kind === "line" && B.kind === "line")) {
      const c = cross(A.u, B.u), w = sub(B.p, A.p);
      if (zero(c)) return done(label, zero(cross(w, A.u)) ? "hai đường thẳng trùng nhau" : "hai đường thẳng song song, không cắt nhau");
      if (Math.abs(dot(c, w)) > EPS * Math.max(1, len(c) * len(w))) {
        steps.push(`$[\\vec u_1, \\vec u_2]\\cdot\\overrightarrow{M_1M_2} = ${tn(dot(c, w))} \\ne 0$: hai đường thẳng chéo nhau.`);
        return done(label, "hai đường thẳng chéo nhau, không cắt nhau");
      }
      const t = dot(cross(w, B.u), c) / dot(c, c), M = add(A.p, mul(A.u, t));
      steps.push(`Tích hỗn hợp bằng 0 và hai chỉ phương không cùng phương nên hai đường thẳng cắt nhau. Giải hệ được giao điểm $M${tp(M)}$.`);
      extra.push({ kind: "point", name: "M", p: M });
      return done(label, `M${pp(M)}`);
    }
    if ((A.kind === "plane" && B.kind === "sphere")) {
      const dist = Math.abs(dot(A.n, B.c) + A.d) / len(A.n);
      steps.push(`$d(I, (${A.name})) = ${tn(dist)}$, $R = ${tn(B.R)}$.`);
      if (dist > B.R + EPS) return done(label, "mặt phẳng không cắt mặt cầu");
      const H = footPlane(B.c, A.n, A.d), r = Math.sqrt(Math.max(0, B.R * B.R - dist * dist));
      if (r < EPS) {
        steps.push(`$d = R$: mặt phẳng tiếp xúc mặt cầu tại $H${tp(H)}$.`);
        extra.push({ kind: "point", name: "H", p: H });
        return done(label, `tiếp xúc tại H${pp(H)}`);
      }
      steps.push(`$d < R$: giao là đường tròn tâm $H${tp(H)}$ (hình chiếu của $I$), bán kính $r = \\sqrt{R^2 - d^2} = ${tn(r)}$.`);
      extra.push({ kind: "point", name: "H", p: H });
      return done(label, `đường tròn tâm H${pp(H)}, bán kính ${pn(r)}`);
    }
    if ((A.kind === "line" && B.kind === "sphere")) {
      const w = sub(A.p, B.c), a2 = dot(A.u, A.u), b1 = 2 * dot(A.u, w), c0 = dot(w, w) - B.R * B.R, D = b1 * b1 - 4 * a2 * c0;
      steps.push(`Thay phương trình tham số của $${A.name}$ vào $(${B.name})$: $${tn(a2)}t^2 ${b1 < 0 ? "-" : "+"} ${tn(Math.abs(b1))}t ${c0 < 0 ? "-" : "+"} ${tn(Math.abs(c0))} = 0$, $\\Delta = ${tn(D)}$.`);
      if (D < -EPS) return done(label, "không có giao điểm");
      const ts = D < EPS ? [-b1 / (2 * a2)] : [(-b1 - Math.sqrt(D)) / (2 * a2), (-b1 + Math.sqrt(D)) / (2 * a2)];
      const pts = ts.map((t) => add(A.p, mul(A.u, t)));
      pts.forEach((p, i) => extra.push({ kind: "point", name: pts.length === 1 ? "M" : `M${i + 1}`, p }));
      steps.push(pts.length === 1 ? `Nghiệm kép: đường thẳng tiếp xúc mặt cầu tại $M${tp(pts[0]!)}$.` : `Hai giao điểm $M_1${tp(pts[0]!)}$, $M_2${tp(pts[1]!)}$.`);
      return done(label, pts.map((p, i) => `${pts.length === 1 ? "M" : `M${i + 1}`}${pp(p)}`).join(", "));
    }
    return `Chưa hỗ trợ giao của ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(chiếu|chieu|hc|hình chiếu|hinh chieu)$/.test(fn) || /^(đối xứng|doi xung|đx|dx)$/.test(fn)) {
    const sym = /^(đối xứng|doi xung|đx|dx)$/.test(fn);
    if (A.kind !== "point") return "Câu này cần một điểm và một mặt phẳng hoặc đường thẳng.";
    let H: V3;
    if (B.kind === "plane") {
      const t = -(dot(B.n, A.p) + B.d) / dot(B.n, B.n);
      H = add(A.p, mul(B.n, t));
      steps.push(`Đường thẳng qua $${A.name}$ vuông góc $(${B.name})$: $x = ${tn(A.p.x)}${term(B.n.x, "t", false)},\\ y = ${tn(A.p.y)}${term(B.n.y, "t", false)},\\ z = ${tn(A.p.z)}${term(B.n.z, "t", false)}$. Thay vào $(${B.name})$ được $t = ${tn(t)}$, hình chiếu $H${tp(H)}$.`);
    } else if (B.kind === "line") {
      const t = dot(sub(A.p, B.p), B.u) / dot(B.u, B.u);
      H = add(B.p, mul(B.u, t));
      steps.push(`$H \\in ${B.name}$ nên $H = M + t\\vec u$. Điều kiện $\\overrightarrow{${A.name}H} \\perp \\vec u$ cho $t = ${tn(t)}$, nên $H${tp(H)}$.`);
    } else return "Hình chiếu và đối xứng chỉ tính lên mặt phẳng hoặc đường thẳng.";
    extra.push({ kind: "point", name: "H", p: H });
    if (!sym) return done(`chiếu(${A.name}, ${nm(B)})`, `H${pp(H)}`);
    const A2 = sub(mul(H, 2), A.p);
    steps.push(`$H$ là trung điểm của $${A.name}${A.name}'$ nên $${A.name}' = 2H - ${A.name} = ${tp(A2)}$.`);
    extra.push({ kind: "point", name: `${A.name}'`, p: A2 });
    return done(`đối xứng(${A.name}, ${nm(B)})`, `${A.name}'${pp(A2)}`);
  }

  if (/^(vị trí|vi tri|vt)$/.test(fn)) {
    const label = `vị trí(${nm(A)}, ${nm(B)})`;
    if ((A.kind === "line" && B.kind === "line")) {
      const c = cross(A.u, B.u), w = sub(B.p, A.p);
      steps.push(`$[\\vec u_1, \\vec u_2] = ${tp(c)}$, $\\overrightarrow{M_1M_2} = ${tp(w)}$.`);
      if (zero(c)) return done(label, zero(cross(w, A.u)) ? "trùng nhau" : "song song");
      return done(label, Math.abs(dot(c, w)) < EPS * Math.max(1, len(c) * len(w)) ? "cắt nhau" : "chéo nhau");
    }
    if ((A.kind === "line" && B.kind === "plane")) {
      const s = dot(A.u, B.n), on = Math.abs(dot(B.n, A.p) + B.d) < EPS;
      steps.push(`$\\vec u\\cdot\\vec n = ${tn(s)}$${Math.abs(s) < EPS ? `, điểm $M${tp(A.p)}$ ${on ? "thuộc" : "không thuộc"} $(${B.name})$` : ""}.`);
      if (Math.abs(s) > EPS) return done(label, zero(cross(A.u, B.n)) ? "vuông góc" : "cắt nhau");
      return done(label, on ? "đường thẳng nằm trong mặt phẳng" : "song song");
    }
    if ((A.kind === "plane" && B.kind === "plane")) {
      if (!zero(cross(A.n, B.n))) return done(label, Math.abs(dot(A.n, B.n)) < EPS ? "vuông góc" : "cắt nhau");
      const M = footPlane(v(0, 0, 0), A.n, A.d);
      return done(label, Math.abs(dot(B.n, M) + B.d) < EPS ? "trùng nhau" : "song song");
    }
    if ((A.kind === "plane" && B.kind === "sphere") || (A.kind === "line" && B.kind === "sphere")) {
      const dist = (A.kind === "plane" && B.kind === "sphere") ? Math.abs(dot((A as { n: V3 }).n, B.c) + (A as { d: number }).d) / len((A as { n: V3 }).n) : len(cross(sub(B.c, (A as { p: V3 }).p), (A as { u: V3 }).u)) / len((A as { u: V3 }).u);
      steps.push(`Khoảng cách từ tâm $I$ đến $${nm(A)}$ là $${tn(dist)}$, so với $R = ${tn(B.R)}$.`);
      return done(label, near(dist, B.R) ? "tiếp xúc" : dist < B.R ? "cắt nhau" : "không cắt nhau");
    }
    if ((A.kind === "point" && B.kind === "sphere") || (A.kind === "point" && B.kind === "plane") || (A.kind === "point" && B.kind === "line")) {
      const ok = (A.kind === "point" && B.kind === "sphere") ? len(sub((A as { p: V3 }).p, B.c)) - B.R : (A.kind === "point" && B.kind === "plane") ? dot((B as { n: V3 }).n, (A as { p: V3 }).p) + (B as { d: number }).d : len(cross(sub((A as { p: V3 }).p, (B as { p: V3 }).p), (B as { u: V3 }).u));
      if ((A.kind === "point" && B.kind === "sphere")) return done(label, near(ok, 0) ? "điểm nằm trên mặt cầu" : ok < 0 ? "điểm nằm trong mặt cầu" : "điểm nằm ngoài mặt cầu");
      return done(label, Math.abs(ok) < EPS ? "điểm thuộc" : "điểm không thuộc");
    }
    return `Chưa hỗ trợ vị trí của ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(tiếp diện|tiep dien|tiếp xúc|tiep xuc)$/.test(fn)) {
    const S = [X, Y].find((o) => o.kind === "sphere") as Extract<Obj, { kind: "sphere" }> | undefined;
    const M = [X, Y].find((o) => o.kind === "point") as Extract<Obj, { kind: "point" }> | undefined;
    if (!S || !M) return "Tiếp diện cần một mặt cầu và một điểm trên nó.";
    if (!near(len(sub(M.p, S.c)), S.R)) return `Điểm ${M.name} không nằm trên mặt cầu (${S.name}).`;
    const n = sub(M.p, S.c);
    steps.push(`Tiếp diện tại $${M.name}$ vuông góc bán kính $I${M.name}$, nhận $\\overrightarrow{I${M.name}} = ${tp(n)}$ làm pháp tuyến: $${planeTex(n, -dot(n, M.p))}$.`);
    extra.push({ kind: "plane", name: "α", n, d: -dot(n, M.p) });
    return done(`tiếp diện(${nm(S)}, ${M.name})`, plainEq(planeTex(n, -dot(n, M.p))));
  }

  return `Chưa hiểu câu hỏi "${fn}". Dùng: d, góc, giao, chiếu, đối xứng, vị trí, tiếp diện.`;
}

export const EQ_PRESETS: { label: string; defs: string; questions: string }[] = [
  {
    label: "Đường thẳng và mặt phẳng",
    defs: "A(1; 2; 3)\n(P): x + 2y - 2z + 3 = 0\nd: (x - 1)/2 = (y + 1)/1 = (z - 2)/(-1)",
    questions: "d(A, (P))\nchiếu(A, (P))\nđối xứng(A, (P))\ngiao(d, (P))\ngóc(d, (P))\nd(A, d)",
  },
  {
    label: "Mặt cầu",
    defs: "(S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0\n(P): 2x - y + 2z - 3 = 0\nM(1; 2; 3)\nΔ: x = 1 + t, y = -2 + 2t, z = 3 - 2t",
    questions: "vị trí((S), (P))\ngiao((S), (P))\ngiao(Δ, (S))\nvị trí(M, (S))",
  },
  {
    label: "Dựng từ dữ kiện",
    defs: "A(1; 0; 2)\nB(3; 2; 0)\nC(0; 1; 1)\n(Q): qua A, B, C\nd: qua A vuông góc (Q)\n(R): trung trực AB\n(S): tâm A tiếp xúc (R)",
    questions: "giao(d, (R))\ngóc((Q), (R))\nvị trí(B, (S))",
  },
  {
    label: "Cực trị",
    defs: "A(1; 2; -1)\nB(3; 1; -2)\nC(2; -2; 1)\n(P): x - y + 2z = 0\nd: x = 1 + t, y = 2 - t, z = 2t",
    questions: "min(MA + MB, (P))\nmax(|MA - MB|, (P))\nmin(MA^2 + MB^2, (P))\nmin(|MA + MB + MC|, (P))\nmin(MA^2 + 2MB^2, d)",
  },
  {
    label: "Hai đường thẳng",
    defs: "d1: x = 1 + t, y = 2 - t, z = 3t\nd2: (x - 2)/1 = (y + 1)/2 = (z - 1)/(-1)",
    questions: "vị trí(d1, d2)\nd(d1, d2)\ngóc(d1, d2)",
  },
];
