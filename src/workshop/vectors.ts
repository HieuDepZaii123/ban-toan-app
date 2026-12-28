/**
 * Vectơ trong mặt phẳng tọa độ (lớp 10): điểm, vectơ viết như trong sách (2AB − 3AC + u), điểm thỏa một
 * đẳng thức vectơ, trung điểm, trọng tâm, đỉnh thứ tư của hình bình hành; rồi trả lời tọa độ, độ dài,
 * tích vô hướng, góc, cùng phương, thẳng hàng và phân tích vectơ, kèm lời giải từng bước.
 */
import { pn, term, tn } from "./spaceEquations.ts";

export type V2 = { x: number; y: number };
export type Arrow = { from: V2; to: V2; name: string };
export type VecDef = { kind: "point"; name: string; p: V2; steps: string[] } | { kind: "vector"; name: string; v: V2; steps: string[] };
export type VecAnswer = { query: string; label: string; value: string; steps: string[]; points: { name: string; p: V2 }[]; arrows: Arrow[] };

const EPS = 1e-9;
const v = (x: number, y: number): V2 => ({ x, y });
const add = (a: V2, b: V2) => v(a.x + b.x, a.y + b.y);
const sub = (a: V2, b: V2) => v(a.x - b.x, a.y - b.y);
const mul = (a: V2, k: number) => v(a.x * k, a.y * k);
const dot = (a: V2, b: V2) => a.x * b.x + a.y * b.y;
const cross = (a: V2, b: V2) => a.x * b.y - a.y * b.x;
const len = (a: V2) => Math.hypot(a.x, a.y);
/** Số trong phép nhân, lũy thừa: số âm có ngoặc. */
const tf = (x: number) => (x < -EPS ? `(${tn(x)})` : tn(x));
const tp = (p: V2) => `(${tn(p.x)};\\ ${tn(p.y)})`;
const pp = (p: V2) => `(${pn(p.x)}; ${pn(p.y)})`;
const vec = (name: string) => (/^[A-Z]/.test(name) ? `\\overrightarrow{${name}}` : `\\vec{${name}}`);
const POINT = /[A-Z]'?\d?/.source;

/** Số như 2, -3, 1/2, 0,5, -2/3. */
export function readNumber(raw: string): number | null {
  const s = raw.trim().replace(/−/g, "-").replace(",", ".");
  const m = /^([+-]?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(s);
  if (!m) return null;
  const den = m[2] ? Number(m[2]) : 1;
  return den === 0 ? null : Number(m[1]) / den;
}

type Env = { points: Map<string, V2>; vectors: Map<string, V2> };
/** Biểu thức vectơ tuyến tính: c + k·X, với X là điểm chưa biết (nếu có). */
type Lin = { c: V2; k: number };
type Term = { coef: number; name: string };

/** Tách "2AB - 3/2 AC + u - 0" thành các hạng tử. */
export function terms(raw: string): Term[] | string {
  const s = raw.replace(/−/g, "-").replace(/\\vec\{?|\\overrightarrow\{?|\}|→|vec/g, "").replace(/\s+/g, "").replace(/\*|·/g, "");
  if (!s) return "Biểu thức vectơ đang trống.";
  const parts = s.match(/[+-]?[^+-]+/g) ?? [];
  const out: Term[] = [];
  for (const part of parts) {
    const m = new RegExp(`^([+-]?)(\\d+(?:[.,]\\d+)?(?:/\\d+)?)?(${POINT}${POINT}|[a-z]\\d?)?$`).exec(part);
    if (!m || (!m[2] && !m[3])) return `Chưa đọc được "${part}". Viết vectơ như 2AB, -AC, 1/2 BC hoặc u.`;
    const k = (m[1] === "-" ? -1 : 1) * (m[2] ? readNumber(m[2])! : 1);
    if (!m[3]) {
      if (k !== 0) return `"${part}" là một số, chưa phải vectơ. Viết 0 cho vectơ không.`;
      continue;
    }
    out.push({ coef: k, name: m[3] });
  }
  return out;
}

const splitPoints = (name: string) => name.match(new RegExp(POINT, "g")) ?? [];

function linear(ts: Term[], env: Env, unknown: string | null): Lin | string {
  let c = v(0, 0), k = 0;
  for (const t of ts) {
    if (/^[a-z]/.test(t.name)) {
      const u = env.vectors.get(t.name);
      if (!u) return `Chưa có vectơ ${t.name}. Thêm dòng như ${t.name} = (2; -1).`;
      c = add(c, mul(u, t.coef));
      continue;
    }
    const [P, Q] = splitPoints(t.name);
    if (!P || !Q) return `Chưa đọc được vectơ ${t.name}.`;
    // PQ = Q − P
    for (const [name, sign] of [[Q, 1], [P, -1]] as const) {
      if (name === unknown) k += sign * t.coef;
      else {
        const p = env.points.get(name);
        if (!p) return `Chưa có điểm ${name}. Thêm dòng như ${name}(1; 2).`;
        c = add(c, mul(p, sign * t.coef));
      }
    }
  }
  return { c, k };
}

/** Vectơ đã biết từ biểu thức (không có điểm chưa biết). */
export function evalVec(raw: string, env: Env): { v: V2; ts: Term[] } | string {
  const ts = terms(raw);
  if (typeof ts === "string") return ts;
  const l = linear(ts, env, null);
  return typeof l === "string" ? l : { v: l.c, ts };
}

const termTex = (t: Term, first: boolean) => {
  const a = Math.abs(t.coef);
  const coef = a === 1 ? "" : tn(a);
  return `${t.coef < 0 ? "-" : first ? "" : "+"} ${coef}${vec(t.name)}`;
};
const exprTex = (ts: Term[]) => (ts.length ? ts.map((t, i) => termTex(t, i === 0)).join(" ").trim() : "\\vec{0}");

export function parseVecDefs(text: string): { defs: VecDef[]; errors: string[]; env: Env } {
  const env: Env = { points: new Map(), vectors: new Map() };
  const defs: VecDef[] = [];
  const errors: string[] = [];
  for (const rawLine of text.split(/\n+/)) {
    const line = rawLine.trim().replace(/−/g, "-");
    if (!line) continue;
    try {
      const pt = new RegExp(`^(${POINT})\\s*\\(\\s*([^;]+);\\s*([^)]+)\\)$`).exec(line);
      if (pt) {
        const x = readNumber(pt[2]!), y = readNumber(pt[3]!);
        if (x === null || y === null) throw new Error(`Tọa độ của ${pt[1]} chưa đúng, ví dụ ${pt[1]}(1; -2).`);
        const p = v(x, y);
        env.points.set(pt[1]!, p);
        defs.push({ kind: "point", name: pt[1]!, p, steps: [] });
        continue;
      }
      const vv = /^([a-z]\d?)\s*=\s*(.+)$/.exec(line);
      if (vv) {
        const name = vv[1]!, rhs = vv[2]!.trim();
        const coords = /^\(\s*([^;]+);\s*([^)]+)\)$/.exec(rhs);
        let u: V2, steps: string[] = [];
        if (coords) {
          const x = readNumber(coords[1]!), y = readNumber(coords[2]!);
          if (x === null || y === null) throw new Error(`Tọa độ của ${name} chưa đúng, ví dụ ${name} = (2; -1).`);
          u = v(x, y);
        } else {
          const r = evalVec(rhs, env);
          if (typeof r === "string") throw new Error(r);
          u = r.v;
          steps = [`$${vec(name)} = ${exprTex(r.ts)} = ${tp(u)}$.`];
        }
        env.vectors.set(name, u);
        defs.push({ kind: "vector", name, v: u, steps });
        continue;
      }
      const named = new RegExp(`^(${POINT})\\s*:\\s*(.+)$`).exec(line);
      if (!named) throw new Error(`Chưa đọc được "${line}". Viết A(1; 2), u = (2; -1), u = 2AB - AC hoặc M: MA + 2MB = 0.`);
      const X = named[1]!, body = named[2]!.trim();
      const steps: string[] = [];
      let p: V2;
      let m: RegExpExecArray | null;
      if ((m = new RegExp(`^trung\\s*điểm\\s*(${POINT})(${POINT})$`, "i").exec(body))) {
        const A = need(env, m[1]!), B = need(env, m[2]!);
        p = mul(add(A, B), 1 / 2);
        steps.push(`$${X}$ là trung điểm $${m[1]}${m[2]}$: $x_${X} = \\frac{x_${m[1]} + x_${m[2]}}{2}$, $y_${X} = \\frac{y_${m[1]} + y_${m[2]}}{2}$, nên $${X}${tp(p)}$.`);
      } else if ((m = new RegExp(`^trọng\\s*tâm\\s*(?:tam\\s*giác\\s*)?(${POINT})(${POINT})(${POINT})$`, "i").exec(body))) {
        const A = need(env, m[1]!), B = need(env, m[2]!), C = need(env, m[3]!);
        p = mul(add(add(A, B), C), 1 / 3);
        steps.push(`$${X}$ là trọng tâm $${m[1]}${m[2]}${m[3]}$: tọa độ bằng trung bình cộng tọa độ ba đỉnh, nên $${X}${tp(p)}$.`);
      } else if ((m = new RegExp(`^(${POINT})(${POINT})(${POINT})(${POINT})\\s*(?:là\\s*)?hình\\s*bình\\s*hành$`, "i").exec(body))) {
        const names = [m[1]!, m[2]!, m[3]!, m[4]!];
        const at = names.indexOf(X);
        if (at < 0) throw new Error(`${X} phải là một đỉnh của ${names.join("")}.`);
        const [P, Q, R] = [names[(at + 1) % 4]!, names[(at + 2) % 4]!, names[(at + 3) % 4]!];
        p = sub(add(need(env, P), need(env, R)), need(env, Q));
        steps.push(`$${names.join("")}$ là hình bình hành nên $${vec(`${X}${P}`)} = ${vec(`${R}${Q}`)}$, tức $${X} = ${P} + ${R} - ${Q}$, nên $${X}${tp(p)}$.`);
      } else if (body.includes("=")) {
        const [lhs, rhs] = body.split("=") as [string, string];
        const tl = terms(lhs), tr = terms(rhs);
        if (typeof tl === "string") throw new Error(tl);
        if (typeof tr === "string") throw new Error(tr);
        const L = linear(tl, env, X), R = linear(tr, env, X);
        if (typeof L === "string") throw new Error(L);
        if (typeof R === "string") throw new Error(R);
        const k = L.k - R.k;
        if (Math.abs(k) < EPS) throw new Error(`Đẳng thức không chứa ${X} sau khi rút gọn (tổng hệ số bằng 0), nên không xác định được ${X}.`);
        p = mul(sub(R.c, L.c), 1 / k);
        steps.push(`Đẳng thức: $${exprTex(tl)} = ${exprTex(tr)}$. Viết $${vec("PQ")} = Q - P$ cho mỗi vectơ, gom các số hạng chứa $${X}$.`);
        steps.push(`Được $${tn(k)}\\cdot ${X} = ${tp(sub(R.c, L.c))}$, nên $${X} = ${tp(p)}$.`);
      } else throw new Error(`Chưa đọc được "${body}". Dùng: trung điểm AB, trọng tâm ABC, ABCD hình bình hành, hoặc một đẳng thức như MA + 2MB = 0.`);
      p = v(p.x + 0, p.y + 0); // bỏ −0 do phép chia
      env.points.set(X, p);
      defs.push({ kind: "point", name: X, p, steps });
    } catch (e) {
      errors.push((e as Error).message);
    }
  }
  return { defs, errors, env };
}

function need(env: Env, name: string): V2 {
  const p = env.points.get(name);
  if (!p) throw new Error(`Chưa có điểm ${name}. Thêm dòng như ${name}(1; 2) phía trên.`);
  return p;
}

const args = (s: string) => s.split(/[,;]/).map((x) => x.trim()).filter(Boolean);
const deg = (r: number) => (r * 180) / Math.PI;

/** Mũi tên để vẽ một biểu thức: vectơ AB vẽ từ A; vectơ khác vẽ từ gốc. */
function arrowsOf(ts: Term[], env: Env, value: V2, name: string): Arrow[] {
  if (ts.length === 1 && ts[0]!.coef === 1 && /^[A-Z]/.test(ts[0]!.name)) {
    const [P] = splitPoints(ts[0]!.name);
    const from = env.points.get(P!) ?? v(0, 0);
    return [{ from, to: add(from, value), name }];
  }
  return [{ from: v(0, 0), to: value, name }];
}

export function askVec(env: Env, query: string): VecAnswer | string {
  const q = query.trim();
  const m = /^(.+?)\s*\((.*)\)\s*$/.exec(q);
  if (!m) return `Chưa hiểu câu hỏi "${q}". Thử: tọa độ(2AB - AC), độ dài(AB), tích vô hướng(AB, AC), góc(AB, AC), thẳng hàng(A, B, C), cùng phương(u, v), phân tích(u, AB, AC).`;
  const kind = m[1]!.toLowerCase().replace(/\s+/g, " ").trim();
  const xs = args(m[2]!);
  const base = { query: q, label: q, points: [] as { name: string; p: V2 }[] };
  const get = (s: string) => evalVec(s, env);
  if (kind === "tọa độ" || kind === "độ dài") {
    if (xs.length !== 1) return "Cần đúng một vectơ, ví dụ tọa độ(2AB - AC).";
    const r = get(xs[0]!);
    if (typeof r === "string") return r;
    const steps = [`$${exprTex(r.ts)} = ${tp(r.v)}$ (mỗi $${vec("PQ")} = (x_Q - x_P;\\ y_Q - y_P)$).`];
    if (kind === "tọa độ") return { ...base, value: pp(r.v), steps, arrows: arrowsOf(r.ts, env, r.v, xs[0]!) };
    const L = len(r.v);
    steps.push(`Độ dài $\\sqrt{${tf(r.v.x)}^2 + ${tf(r.v.y)}^2} = ${tn(L)}$.`);
    return { ...base, value: pn(L), steps, arrows: arrowsOf(r.ts, env, r.v, xs[0]!) };
  }
  if (kind === "tích vô hướng" || kind === "góc" || kind === "cùng phương") {
    if (xs.length !== 2) return `Cần đúng hai vectơ, ví dụ ${kind}(AB, AC).`;
    const a = get(xs[0]!), b = get(xs[1]!);
    if (typeof a === "string") return a;
    if (typeof b === "string") return b;
    const arrows = [...arrowsOf(a.ts, env, a.v, xs[0]!), ...arrowsOf(b.ts, env, b.v, xs[1]!)];
    const d = dot(a.v, b.v);
    const steps = [`$${exprTex(a.ts)} = ${tp(a.v)}$, $${exprTex(b.ts)} = ${tp(b.v)}$.`];
    if (kind === "cùng phương") {
      const c = cross(a.v, b.v);
      steps.push(`Xét $x_1y_2 - x_2y_1 = ${tf(a.v.x)}\\cdot ${tf(b.v.y)} - ${tf(b.v.x)}\\cdot ${tf(a.v.y)} = ${tn(c)}$.`);
      const same = Math.abs(c) < EPS * Math.max(1, len(a.v) * len(b.v));
      if (same && len(b.v) > EPS) {
        const k = Math.abs(b.v.x) > EPS ? a.v.x / b.v.x : a.v.y / b.v.y;
        steps.push(`Bằng 0 nên hai vectơ cùng phương, và vectơ thứ nhất bằng $${tn(k)}$ lần vectơ thứ hai (${k > 0 ? "cùng hướng" : "ngược hướng"}).`);
        return { ...base, value: `cùng phương, ${k > 0 ? "cùng hướng" : "ngược hướng"}, k = ${pn(k)}`, steps, arrows };
      }
      steps.push(same ? "Một vectơ là vectơ không, nên cùng phương với mọi vectơ." : "Khác 0 nên hai vectơ không cùng phương.");
      return { ...base, value: same ? "cùng phương" : "không cùng phương", steps, arrows };
    }
    steps.push(`Tích vô hướng $= x_1x_2 + y_1y_2 = ${tf(a.v.x)}\\cdot ${tf(b.v.x)} + ${tf(a.v.y)}\\cdot ${tf(b.v.y)} = ${tn(d)}$.`);
    if (kind === "tích vô hướng") return { ...base, value: pn(d), steps, arrows };
    const la = len(a.v), lb = len(b.v);
    if (la < EPS || lb < EPS) return "Có vectơ bằng vectơ không, nên góc không xác định.";
    const cos = d / (la * lb);
    const ang = deg(Math.acos(Math.max(-1, Math.min(1, cos))));
    steps.push(`$\\cos = \\frac{${tn(d)}}{${tf(la)}\\cdot ${tf(lb)}} = ${tn(cos)}$, nên góc $\\approx ${tn(Math.round(ang * 100) / 100)}^\\circ$${Math.abs(d) < EPS ? ": hai vectơ vuông góc" : ""}.`);
    const round = Math.abs(ang - Math.round(ang)) < 1e-6;
    return { ...base, value: `${round ? "" : "≈ "}${String(Math.round(ang * 100) / 100).replace(".", ",")}°`, steps, arrows };
  }
  if (kind === "thẳng hàng") {
    if (xs.length !== 3) return "Cần ba điểm, ví dụ thẳng hàng(A, B, C).";
    const [A, B, C] = xs.map((n) => env.points.get(n));
    if (!A || !B || !C) return `Chưa có đủ ba điểm ${xs.join(", ")}.`;
    const u = sub(B, A), w = sub(C, A);
    const c = cross(u, w);
    const yes = Math.abs(c) < EPS * Math.max(1, len(u) * len(w));
    const steps = [
      `$${vec(`${xs[0]}${xs[1]}`)} = ${tp(u)}$, $${vec(`${xs[0]}${xs[2]}`)} = ${tp(w)}$.`,
      `$${tf(u.x)}\\cdot ${tf(w.y)} - ${tf(w.x)}\\cdot ${tf(u.y)} = ${tn(c)}$${yes ? ", hai vectơ cùng phương nên ba điểm thẳng hàng" : ", khác 0 nên ba điểm không thẳng hàng"}.`,
    ];
    return { ...base, value: yes ? "thẳng hàng" : "không thẳng hàng", steps, arrows: [{ from: A, to: B, name: `${xs[0]}${xs[1]}` }, { from: A, to: C, name: `${xs[0]}${xs[2]}` }] };
  }
  if (kind === "phân tích") {
    if (xs.length !== 3) return "Cần ba vectơ, ví dụ phân tích(u, AB, AC) để viết u = x·AB + y·AC.";
    const [t, a, b] = xs.map(get);
    for (const r of [t, a, b]) if (typeof r === "string") return r;
    const T = (t as { v: V2 }).v, A = (a as { v: V2 }).v, B = (b as { v: V2 }).v;
    const det = cross(A, B);
    if (Math.abs(det) < EPS) return `${xs[1]} và ${xs[2]} cùng phương, nên không phân tích theo hai vectơ này được.`;
    const x = cross(T, B) / det, y = cross(A, T) / det;
    const row = (p: number, q: number) => `${term(p, "x", true)}${term(q, "y", !term(p, "x", true))}` || "0";
    const steps = [
      `Đặt $${vec(xs[0]!)} = x${vec(xs[1]!)} + y${vec(xs[2]!)}$ với $${vec(xs[0]!)} = ${tp(T)}$, $${vec(xs[1]!)} = ${tp(A)}$, $${vec(xs[2]!)} = ${tp(B)}$.`,
      `Hệ $\\begin{cases} ${row(A.x, B.x)} = ${tn(T.x)} \\\\ ${row(A.y, B.y)} = ${tn(T.y)} \\end{cases}$ cho $x = ${tn(x)}$, $y = ${tn(y)}$.`,
    ];
    const ax = arrowsOf((a as { ts: Term[] }).ts, env, A, xs[1]!), bx = arrowsOf((b as { ts: Term[] }).ts, env, B, xs[2]!);
    const part = (c: number, n: string, first: boolean) => {
      const a = Math.abs(c), sign = c < 0 ? (first ? "−" : " − ") : first ? "" : " + ";
      return `${sign}${Math.abs(a - 1) < EPS ? "" : `${pn(a)}·`}${n}`;
    };
    const value = Math.abs(x) < EPS ? part(y, xs[2]!, true) : Math.abs(y) < EPS ? part(x, xs[1]!, true) : `${part(x, xs[1]!, true)}${part(y, xs[2]!, false)}`;
    return { ...base, value: `${xs[0]} = ${value}`, steps, arrows: [...ax, ...bx, { from: v(0, 0), to: T, name: xs[0]! }] };
  }
  return `Chưa có câu hỏi "${kind}". Thử: tọa độ, độ dài, tích vô hướng, góc, cùng phương, thẳng hàng, phân tích.`;
}

export const VEC_PRESETS: { label: string; defs: string; questions: string }[] = [
  {
    label: "Tọa độ và tích vô hướng",
    defs: "A(1; 2)\nB(4; 3)\nC(2; -1)",
    questions: "tọa độ(2AB - 3AC)\nđộ dài(BC)\ntích vô hướng(AB, AC)\ngóc(AB, AC)",
  },
  {
    label: "Điểm thỏa đẳng thức vectơ",
    defs: "A(1; 2)\nB(4; -1)\nC(-2; 8)\nM: MA + 2MB = 0\nN: 2NA - 3NC = AB\nG: trọng tâm ABC\nD: ABCD hình bình hành",
    questions: "tọa độ(GM)\nthẳng hàng(A, M, B)\nthẳng hàng(D, G, M)\nđộ dài(BD)",
  },
  {
    label: "Phân tích vectơ",
    defs: "A(0; 0)\nB(3; 1)\nC(1; 2)\nu = (5; 5)\nv = 2AB - AC\nw = (-6; -2)",
    questions: "phân tích(u, AB, AC)\nphân tích(v, AB, AC)\ncùng phương(AB, w)\ncùng phương(v, AB)",
  },
];
