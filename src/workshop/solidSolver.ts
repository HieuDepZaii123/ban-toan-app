/**
 * Bộ giải hình chóp và lăng trụ cho bài nâng cao lớp 11, 12. Hình được gắn vào hệ trục (phương pháp
 * tọa độ hóa, chuẩn hóa a = 1), rồi mọi câu hỏi khoảng cách và góc được tính bằng véctơ. Kết quả
 * được nhận dạng về dạng chính xác như a√6/3 khi có thể.
 */
import { NOTES } from "./solidNotes.ts";
import { reasoner, type Goal, type Reasoner } from "./solidReasoning.ts";
import { num } from "./triangleSolver.ts";
import { circumsphere, type Sphere } from "./solidSphere.ts";

export type P3 = { x: number; y: number; z: number };
const EPS = 1e-9;
const RAD = Math.PI / 180;
const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const add = (p: P3, q: P3): P3 => ({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z });
const mul = (p: P3, k: number): P3 => ({ x: p.x * k, y: p.y * k, z: p.z * k });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const P = (x: number, y: number, z: number): P3 => ({ x, y, z });

/* ---------- Nhận dạng số đúng: p√q / r ---------- */

const SQUAREFREE = Array.from({ length: 400 }, (_, i) => i + 1).filter((n) => {
  for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false;
  return true;
});

/** Tìm x = p√q / r với r ≤ 60, q không chính phương, p nguyên dương nhỏ. */
export function exact(x: number): { p: number; q: number; r: number } | null {
  const v = Math.abs(x);
  if (v < EPS) return { p: 0, q: 1, r: 1 };
  for (let r = 1; r <= 60; r++) {
    for (const q of SQUAREFREE) {
      const p = (v * r) / Math.sqrt(q);
      const rp = Math.round(p);
      if (rp >= 1 && rp <= 2000 && Math.abs(p - rp) < 1e-7 * Math.max(1, p)) {
        let g = gcd(rp, r);
        return { p: rp / g, q, r: r / g };
      }
    }
  }
  return null;
}
function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Viết số bằng KaTeX ở dạng đúng nếu được, ngược lại là số thập phân. */
export function tex(x: number): string {
  const e = exact(x);
  const sign = x < -EPS ? "-" : "";
  if (!e) return `${sign}${num(Math.abs(x))}`;
  if (e.p === 0) return "0";
  const root = e.q === 1 ? "" : `\\sqrt{${e.q}}`;
  const top = e.q === 1 ? String(e.p) : e.p === 1 ? root : `${e.p}${root}`;
  return e.r === 1 ? `${sign}${top}` : `${sign}\\frac{${top}}{${e.r}}`;
}

/** Số kèm đơn vị a^k khi đang tính theo a. */
export function texA(x: number, power: number, symbolic: boolean): string {
  if (!symbolic || power === 0) return tex(x);
  const unit = power === 1 ? "a" : `a^${power}`;
  const e = exact(x);
  if (!e) return `${num(x)}${unit}`;
  if (e.p === 0) return "0";
  const sign = x < -EPS ? "-" : "";
  const top = `${e.p === 1 ? "" : e.p}${unit}${e.q === 1 ? "" : `\\sqrt{${e.q}}`}`;
  return e.r === 1 ? `${sign}${top}` : `${sign}\\frac{${top}}{${e.r}}`;
}

/** Bản chữ thường (ngoài KaTeX) cho ô kết quả. */
export function plain(x: number, power: number, symbolic: boolean): string {
  const e = exact(x);
  const unit = symbolic && power ? (power === 1 ? "a" : power === 2 ? "a²" : "a³") : "";
  if (!e) return `≈ ${String(Number(x.toFixed(3))).replace(".", ",")}${unit}`;
  if (e.p === 0) return "0";
  const root = e.q === 1 ? "" : `√${e.q}`;
  let top = `${e.p === 1 && (unit || root) ? "" : e.p}${unit}${root}`;
  if (!top) top = "1";
  return e.r === 1 ? top : `${top}/${e.r}`;
}

/** Như plain, nhưng nhân với π và đặt π ngay sau hệ số: 3πa²√2/4. */
export function plainPi(x: number, power: number, symbolic: boolean): string {
  const e = exact(x);
  const unit = symbolic && power ? (power === 1 ? "a" : power === 2 ? "a²" : "a³") : "";
  if (!e) return `≈ ${String(Number((x * Math.PI).toFixed(3))).replace(".", ",")}${unit}`;
  if (e.p === 0) return "0";
  const top = `${e.p === 1 ? "" : e.p}π${unit}${e.q === 1 ? "" : `√${e.q}`}`;
  return e.r === 1 ? top : `${top}/${e.r}`;
}

/* ---------- Đọc độ dài và góc người dùng nhập ---------- */

/** Đọc "a", "2a", "a√3/2", "√2", "1,5" … thành số (đơn vị a = scale). */
export function parseLength(raw: string, scale: number): number {
  let s = raw.trim().replace(/,/g, ".").replace(/\s+/g, "").replace(/sqrt/gi, "√").replace(/[×·]/g, "*");
  if (!s) return Number.NaN;
  s = s.replace(/a/gi, "A");
  let i = 0;
  const peek = () => s[i];
  function expr(): number {
    let v = term();
    while (peek() === "+" || peek() === "-") v = s[i++] === "+" ? v + term() : v - term();
    return v;
  }
  function term(): number {
    let v = factor();
    for (;;) {
      const c = peek();
      if (c === "*") {
        i++;
        v *= factor();
      } else if (c === "/") {
        i++;
        v /= factor();
      }
      else if (c !== undefined && /[0-9.√(A]/.test(c)) v *= factor();
      else return v;
    }
  }
  function factor(): number {
    const c = peek();
    if (c === "-") return i++, -factor();
    if (c === "√") return i++, Math.sqrt(factor());
    if (c === "A") return i++, scale;
    if (c === "(") {
      i++;
      const v = expr();
      if (s[i++] !== ")") throw new Error("ngoặc");
      return v;
    }
    const m = /^\d*\.?\d+/.exec(s.slice(i));
    if (m) return (i += m[0].length), Number(m[0]);
    throw new Error("ký tự lạ");
  }
  try {
    const v = expr();
    return i === s.length && Number.isFinite(v) ? v : Number.NaN;
  } catch {
    return Number.NaN;
  }
}

/* ---------- Các hình ---------- */

export type Field = { key: string; label: string; kind: "len" | "deg"; init: string };
export type Mode = { id: string; label: string; field: Field };
export type Built = {
  P: Record<string, P3>;
  faces: string[][];
  inner: [string, string][];
  base: string[];
  pyramid: boolean;
  height: number;
  baseArea: number;
  steps: string[];
  /** Điểm dựng thêm cho giả thiết (như trung điểm I), không phải đỉnh của khối. */
  helpers?: Record<string, P3>;
};
export type ShapeDef = {
  id: string;
  name: string;
  title: string;
  fields: Field[];
  modes: Mode[];
  aux: string;
  questions: string[];
  build(v: Record<string, number>, mode: string, symbolic: boolean): Built | string;
};

const lenField = (key: string, label: string, init: string): Field => ({ key, label, kind: "len", init });
const degField = (key: string, label: string, init: string): Field => ({ key, label, kind: "deg", init });
const tanD = (d: number) => Math.tan(d * RAD);
const okAngle = (d: number) => d > 0 && d < 90;

function coords(P: Record<string, P3>, names: string[], symbolic: boolean): string {
  return `$${names.map((n) => `${n}(${texA(P[n]!.x, 1, symbolic)};\\ ${texA(P[n]!.y, 1, symbolic)};\\ ${texA(P[n]!.z, 1, symbolic)})`).join(",\\ ")}$`;
}

export const SHAPES: ShapeDef[] = [
  {
    id: "chop-deu-4",
    name: "Chóp tứ giác đều",
    title: "Hình chóp tứ giác đều S.ABCD, đáy ABCD là hình vuông cạnh a, O là tâm đáy.",
    fields: [lenField("a", "Cạnh đáy AB", "a")],
    modes: [
      { id: "edge-angle", label: "Góc giữa cạnh bên và đáy", field: degField("phi", "Góc (SA, đáy)", "60") },
      { id: "face-angle", label: "Góc giữa mặt bên và đáy", field: degField("phi", "Góc ((SCD), đáy)", "60") },
      { id: "side", label: "Cạnh bên", field: lenField("b", "Cạnh bên SA", "a√2") },
      { id: "height", label: "Chiều cao", field: lenField("h", "Chiều cao SO", "a") },
    ],
    aux: "M: trung điểm SC",
    questions: ["d(O, (SCD))", "d(A, (SCD))", "d(AB, SC)", "d(BD, SC)", "góc(SA, (ABCD))", "góc((SCD), (ABCD))", "góc((SAB), (SCD))", "d(M, (SAB))"],
    build(v, mode, symbolic) {
      const a = v.a!;
      const steps: string[] = [];
      let h: number;
      const half = (a * Math.SQRT2) / 2;
      if (mode === "edge-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = half * tanD(v.phi!);
        steps.push(`$SO \\perp (ABCD)$ nên góc giữa $SA$ và đáy là $\\widehat{SAO} = ${num(v.phi!)}^\\circ$. Với $AO = \\frac{AC}{2} = ${texA(half, 1, symbolic)}$: $SO = AO\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "face-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = (a / 2) * tanD(v.phi!);
        steps.push(`Gọi $I$ là trung điểm $CD$: $OI \\perp CD$, $SI \\perp CD$, nên góc giữa $(SCD)$ và đáy là $\\widehat{SIO} = ${num(v.phi!)}^\\circ$. Với $OI = \\frac{a}{2}$: $SO = OI\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "side") {
        if (!(v.b! > half + EPS)) return "Cạnh bên phải dài hơn nửa đường chéo đáy.";
        h = Math.sqrt(v.b! ** 2 - half ** 2);
        steps.push(`$AO = \\frac{AC}{2} = ${texA(half, 1, symbolic)}$, nên $SO = \\sqrt{SA^2 - AO^2} = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "Chiều cao phải dương.";
        h = v.h!;
      }
      const Pt = { A: P(0, 0, 0), B: P(a, 0, 0), C: P(a, a, 0), D: P(0, a, 0), O: P(a / 2, a / 2, 0), S: P(a / 2, a / 2, h) };
      steps.unshift(`Gắn hệ trục: ${coords(Pt, ["A", "B", "C", "D", "O"], symbolic)}.`);
      steps.push(`Đỉnh $S(${texA(a / 2, 1, symbolic)};\\ ${texA(a / 2, 1, symbolic)};\\ ${texA(h, 1, symbolic)})$.`);
      return { P: Pt, faces: [["A", "B", "C", "D"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "D"], ["S", "D", "A"]], inner: [["S", "O"], ["A", "C"], ["B", "D"]], base: ["A", "B", "C", "D"], pyramid: true, height: h, baseArea: a * a, steps, helpers: { I: P(a / 2, a, 0) } };
    },
  },
  {
    id: "chop-deu-3",
    name: "Chóp tam giác đều",
    title: "Hình chóp tam giác đều S.ABC, đáy ABC đều cạnh a, O là tâm đáy.",
    fields: [lenField("a", "Cạnh đáy AB", "a")],
    modes: [
      { id: "side", label: "Cạnh bên", field: lenField("b", "Cạnh bên SA", "2a") },
      { id: "edge-angle", label: "Góc giữa cạnh bên và đáy", field: degField("phi", "Góc (SA, đáy)", "60") },
      { id: "face-angle", label: "Góc giữa mặt bên và đáy", field: degField("phi", "Góc ((SBC), đáy)", "60") },
      { id: "height", label: "Chiều cao", field: lenField("h", "Chiều cao SO", "a") },
    ],
    aux: "M: trung điểm SA",
    questions: ["d(A, (SBC))", "d(O, (SBC))", "d(SA, BC)", "d(M, (SBC))", "góc(SA, (ABC))", "góc((SBC), (ABC))", "góc((SAB), (SBC))"],
    build(v, mode, symbolic) {
      const a = v.a!;
      const R = a / Math.sqrt(3);
      const r = a / (2 * Math.sqrt(3));
      const steps: string[] = [];
      let h: number;
      if (mode === "edge-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = R * tanD(v.phi!);
        steps.push(`Góc giữa $SA$ và đáy là $\\widehat{SAO} = ${num(v.phi!)}^\\circ$, $AO = \\frac{a\\sqrt3}{3}$, nên $SO = AO\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "face-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = r * tanD(v.phi!);
        steps.push(`Gọi $M$ là trung điểm $BC$: góc giữa $(SBC)$ và đáy là $\\widehat{SMO} = ${num(v.phi!)}^\\circ$, $OM = \\frac{a\\sqrt3}{6}$, nên $SO = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "side") {
        if (!(v.b! > R + EPS)) return "Cạnh bên phải dài hơn bán kính đường tròn ngoại tiếp đáy.";
        h = Math.sqrt(v.b! ** 2 - R * R);
        steps.push(`$AO = \\frac{a\\sqrt3}{3}$, nên $SO = \\sqrt{SA^2 - AO^2} = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "Chiều cao phải dương.";
        h = v.h!;
      }
      const t = (a * Math.sqrt(3)) / 2;
      const Pt = { A: P(0, 0, 0), B: P(a, 0, 0), C: P(a / 2, t, 0), O: P(a / 2, t / 3, 0), S: P(a / 2, t / 3, h) };
      steps.unshift(`Gắn hệ trục: ${coords(Pt, ["A", "B", "C", "O"], symbolic)}.`);
      steps.push(`Đỉnh $S(${texA(a / 2, 1, symbolic)};\\ ${texA(t / 3, 1, symbolic)};\\ ${texA(h, 1, symbolic)})$.`);
      return { P: Pt, faces: [["A", "B", "C"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "A"]], inner: [["S", "O"]], base: ["A", "B", "C"], pyramid: true, height: h, baseArea: (a * a * Math.sqrt(3)) / 4, steps, helpers: { I: P((3 * a) / 4, t / 2, 0) } };
    },
  },
  {
    id: "chop-vuong-hcn",
    name: "Chóp có SA ⊥ đáy chữ nhật",
    title: "Hình chóp S.ABCD, đáy ABCD là hình chữ nhật, SA vuông góc với đáy.",
    fields: [lenField("a", "Cạnh AB", "a"), lenField("b", "Cạnh AD", "a√3")],
    modes: [
      { id: "sc-angle", label: "Góc giữa SC và đáy", field: degField("phi", "Góc (SC, đáy)", "45") },
      { id: "face-angle", label: "Góc giữa (SBC) và đáy", field: degField("phi", "Góc ((SBC), đáy)", "60") },
      { id: "height", label: "Độ dài SA", field: lenField("h", "SA", "a√2") },
    ],
    aux: "M: trung điểm SD",
    questions: ["d(A, (SBC))", "d(A, (SCD))", "d(B, (SCD))", "d(A, (SBD))", "d(AB, SC)", "d(SB, AC)", "góc(SC, (ABCD))", "góc(SC, (SAB))", "góc((SBD), (ABCD))", "d(M, (SAC))"],
    build(v, mode, symbolic) {
      const a = v.a!, b = v.b!;
      const steps: string[] = [];
      let h: number;
      if (mode === "sc-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        const ac = Math.hypot(a, b);
        h = ac * tanD(v.phi!);
        steps.push(`$SA \\perp (ABCD)$ nên góc giữa $SC$ và đáy là $\\widehat{SCA} = ${num(v.phi!)}^\\circ$, $AC = ${texA(ac, 1, symbolic)}$, nên $SA = AC\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "face-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = a * tanD(v.phi!);
        steps.push(`$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp SB$; góc giữa $(SBC)$ và đáy là $\\widehat{SBA} = ${num(v.phi!)}^\\circ$, nên $SA = AB\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "SA phải dương.";
        h = v.h!;
      }
      const Pt = { A: P(0, 0, 0), B: P(a, 0, 0), C: P(a, b, 0), D: P(0, b, 0), S: P(0, 0, h) };
      steps.unshift(`Gắn hệ trục gốc $A$, $Ax$ theo $AB$, $Ay$ theo $AD$, $Az$ theo $AS$: ${coords(Pt, ["A", "B", "C", "D", "S"], symbolic)}.`);
      return { P: Pt, faces: [["A", "B", "C", "D"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "D"], ["S", "D", "A"]], inner: [], base: ["A", "B", "C", "D"], pyramid: true, height: h, baseArea: a * b, steps };
    },
  },
  {
    id: "chop-vuong-tg",
    name: "Chóp có SA ⊥ đáy tam giác vuông",
    title: "Hình chóp S.ABC, đáy ABC vuông tại B, SA vuông góc với đáy.",
    fields: [lenField("a", "Cạnh AB", "a"), lenField("b", "Cạnh BC", "a√3")],
    modes: [
      { id: "sc-angle", label: "Góc giữa SC và đáy", field: degField("phi", "Góc (SC, đáy)", "45") },
      { id: "face-angle", label: "Góc giữa (SBC) và đáy", field: degField("phi", "Góc ((SBC), đáy)", "60") },
      { id: "height", label: "Độ dài SA", field: lenField("h", "SA", "a") },
    ],
    aux: "M: trung điểm AC\nH: hình chiếu A lên SB",
    questions: ["d(A, (SBC))", "d(M, (SBC))", "d(AB, SC)", "góc(SC, (ABC))", "góc(SC, (SAB))", "góc((SBC), (ABC))", "góc((SAC), (SBC))", "d(H, (SAC))"],
    build(v, mode, symbolic) {
      const a = v.a!, b = v.b!;
      const steps: string[] = [];
      let h: number;
      if (mode === "sc-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        const ac = Math.hypot(a, b);
        h = ac * tanD(v.phi!);
        steps.push(`Góc giữa $SC$ và đáy là $\\widehat{SCA} = ${num(v.phi!)}^\\circ$, $AC = ${texA(ac, 1, symbolic)}$, nên $SA = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "face-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = a * tanD(v.phi!);
        steps.push(`$BC \\perp (SAB)$ nên góc giữa $(SBC)$ và đáy là $\\widehat{SBA} = ${num(v.phi!)}^\\circ$, nên $SA = AB\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "SA phải dương.";
        h = v.h!;
      }
      const Pt = { A: P(0, 0, 0), B: P(a, 0, 0), C: P(a, b, 0), S: P(0, 0, h) };
      steps.unshift(`Gắn hệ trục gốc $A$, $Ax$ theo $AB$, $Az$ theo $AS$ (đáy vuông tại $B$ nên $BC \\parallel Ay$): ${coords(Pt, ["A", "B", "C", "S"], symbolic)}.`);
      return { P: Pt, faces: [["A", "B", "C"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "A"]], inner: [], base: ["A", "B", "C"], pyramid: true, height: h, baseArea: (a * b) / 2, steps };
    },
  },
  {
    id: "lang-tru-deu-3",
    name: "Lăng trụ tam giác đều",
    title: "Lăng trụ tam giác đều ABC.A'B'C', đáy là tam giác đều cạnh a.",
    fields: [lenField("a", "Cạnh đáy AB", "a")],
    modes: [
      { id: "height", label: "Cạnh bên", field: lenField("h", "AA'", "a√3") },
      { id: "line-angle", label: "Góc giữa A'B và đáy", field: degField("phi", "Góc (A'B, đáy)", "60") },
      { id: "face-angle", label: "Góc giữa (A'BC) và đáy", field: degField("phi", "Góc ((A'BC), đáy)", "45") },
    ],
    aux: "M: trung điểm CC'",
    questions: ["d(A, (A'BC))", "d(AB, A'C)", "d(AA', BC)", "d(B'C, AI)", "d(M, (A'BC))", "góc(A'C, (ABC))", "góc(A'C, (ABB'A'))", "góc((A'BC), (ABC))", "góc(AB', BC')"],
    build(v, mode, symbolic) {
      const a = v.a!;
      const steps: string[] = [];
      let h: number;
      if (mode === "line-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        h = a * tanD(v.phi!);
        steps.push(`$AA' \\perp (ABC)$ nên góc giữa $A'B$ và đáy là $\\widehat{A'BA} = ${num(v.phi!)}^\\circ$, nên $AA' = AB\\tan ${num(v.phi!)}^\\circ = ${texA(h, 1, symbolic)}$.`);
      } else if (mode === "face-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        const am = (a * Math.sqrt(3)) / 2;
        h = am * tanD(v.phi!);
        steps.push(`Gọi $M$ là trung điểm $BC$: $BC \\perp AM$, $BC \\perp A'M$, nên góc giữa $(A'BC)$ và đáy là $\\widehat{A'MA} = ${num(v.phi!)}^\\circ$, $AM = \\frac{a\\sqrt3}{2}$, nên $AA' = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "Cạnh bên phải dương.";
        h = v.h!;
      }
      const t = (a * Math.sqrt(3)) / 2;
      const A = P(0, 0, 0), B = P(a, 0, 0), C = P(a / 2, t, 0);
      const up = P(0, 0, h);
      const Pt = { A, B, C, "A'": add(A, up), "B'": add(B, up), "C'": add(C, up) };
      steps.unshift(`Gắn hệ trục: ${coords(Pt, ["A", "B", "C", "A'"], symbolic)}; $B'$, $C'$ có cao độ bằng $A'$.`);
      return { P: Pt, faces: [["A", "B", "C"], ["A'", "B'", "C'"], ["A", "B", "B'", "A'"], ["B", "C", "C'", "B'"], ["C", "A", "A'", "C'"]], inner: [], base: ["A", "B", "C"], pyramid: false, height: h, baseArea: (a * a * Math.sqrt(3)) / 4, steps, helpers: { I: P((3 * a) / 4, t / 2, 0) } };
    },
  },
  {
    id: "hop",
    name: "Hộp chữ nhật, lập phương",
    title: "Hình hộp chữ nhật ABCD.A'B'C'D' (lập phương khi ba cạnh bằng nhau).",
    fields: [lenField("a", "AB", "a"), lenField("b", "AD", "a")],
    modes: [
      { id: "height", label: "Cạnh bên", field: lenField("h", "AA'", "a") },
      { id: "diag-angle", label: "Góc giữa A'C và đáy", field: degField("phi", "Góc (A'C, đáy)", "45") },
    ],
    aux: "M: trung điểm CC'",
    questions: ["d(A, (A'BD))", "d(BD, A'C')", "d(AB', BC')", "d(A'B, B'D)", "góc(A'C, (ABCD))", "góc((A'BD), (ABCD))", "góc(AB', BC')", "góc((A'BD), (C'BD))", "d(M, (A'BD))"],
    build(v, mode, symbolic) {
      const a = v.a!, b = v.b!;
      const steps: string[] = [];
      let h: number;
      if (mode === "diag-angle") {
        if (!okAngle(v.phi!)) return "Góc phải lớn hơn 0° và nhỏ hơn 90°.";
        const ac = Math.hypot(a, b);
        h = ac * tanD(v.phi!);
        steps.push(`Góc giữa $A'C$ và đáy là $\\widehat{A'CA} = ${num(v.phi!)}^\\circ$, $AC = ${texA(ac, 1, symbolic)}$, nên $AA' = ${texA(h, 1, symbolic)}$.`);
      } else {
        if (!(v.h! > 0)) return "Cạnh bên phải dương.";
        h = v.h!;
      }
      const up = P(0, 0, h);
      const A = P(0, 0, 0), B = P(a, 0, 0), C = P(a, b, 0), D = P(0, b, 0);
      const Pt = { A, B, C, D, "A'": add(A, up), "B'": add(B, up), "C'": add(C, up), "D'": add(D, up) };
      steps.unshift(`Gắn hệ trục gốc $A$ theo ba cạnh $AB$, $AD$, $AA'$: ${coords(Pt, ["B", "D", "A'", "C'"], symbolic)}.`);
      return {
        helpers: { O: P(a / 2, b / 2, 0) },
        P: Pt,
        faces: [["A", "B", "C", "D"], ["A'", "B'", "C'", "D'"], ["A", "B", "B'", "A'"], ["B", "C", "C'", "B'"], ["C", "D", "D'", "C'"], ["D", "A", "A'", "D'"]],
        inner: [],
        base: ["A", "B", "C", "D"],
        pyramid: false,
        height: h,
        baseArea: a * b,
        steps,
      };
    },
  },
];

/* ---------- Điểm phụ ---------- */

const NAME = /[A-Z]'?/g;
export const names = (s: string) => s.replace(/[’′`´]/g, "'").toUpperCase().match(NAME) ?? [];

function planeOf(Pt: Record<string, P3>, ns: string[]): { p: P3; n: P3 } | string {
  const pts = ns.map((n) => Pt[n]!);
  for (let i = 1; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) {
      const n = cross(sub(pts[i]!, pts[0]!), sub(pts[j]!, pts[0]!));
      if (len(n) > 1e-7) {
        for (const q of pts) if (Math.abs(dot(n, sub(q, pts[0]!))) > 1e-6 * len(n)) return `Các điểm ${ns.join(", ")} không cùng nằm trên một mặt phẳng.`;
        return { p: pts[0]!, n };
      }
    }
  return `Các điểm ${ns.join(", ")} thẳng hàng, không xác định mặt phẳng.`;
}

/** Thêm điểm phụ: "M: trung điểm SC", "G: trọng tâm SAB", "H: hình chiếu A lên (SBC)" hoặc "lên SB". */
export function addAux(Pt: Record<string, P3>, text: string): { P: Record<string, P3>; notes: string[]; error?: string } {
  const out = { ...Pt };
  const notes: string[] = [];
  for (const raw of text.split(/[\n;]+/)) {
    const line = raw.replace(/[’′`´]/g, "'").trim();
    if (!line) continue;
    const head = /^([A-Z]'?)\s*[:=]?\s*(.*)$/.exec(line);
    if (!head) return { P: out, notes, error: `Không đọc được dòng "${line}". Viết như "M: trung điểm SC".` };
    const name = head[1]!;
    const rest = head[2]!;
    if (Pt[name]) return { P: out, notes, error: `Điểm ${name} đã có trong hình, hãy đặt tên khác.` };
    const lower = rest.toLowerCase();
    // Điểm chia đoạn theo tỉ số: "M: trên SC, SM = 2MC" (SM = k·MC) hoặc "M: SM = 1/3 SC" (SM = k·SC).
    if (rest.includes("=")) {
      const comma = rest.indexOf(",");
      const eq = (comma >= 0 && !rest.slice(0, comma).includes("=") ? rest.slice(comma + 1) : rest).replace(/\s+/g, "").toUpperCase();
      const n = name.replace("'", "\\'");
      const P = `([A-Z]'?)`;
      const K = `(\\d+(?:[.,]\\d+)?(?:\\/\\d+(?:[.,]\\d+)?)?)?`;
      const toK = (s: string | undefined) => {
        if (!s) return 1;
        const [p, q] = s.replace(/,/g, ".").split("/");
        return Number(p) / (q === undefined ? 1 : Number(q));
      };
      const parts = new RegExp(`^${P}${n}=${K}${n}${P}$`).exec(eq);
      const whole = new RegExp(`^${P}${n}=${K}${P}${P}$`).exec(eq);
      let A: string | undefined, B: string | undefined, t = Number.NaN, note = "";
      if (parts) {
        const k = toK(parts[2]);
        [A, B, t] = [parts[1], parts[3], k / (1 + k)];
        note = `$${name}$ nằm trên $${A}${B}$ với $${A}${name} = ${(parts[2] ?? "").replace(",", "{,}")}${name}${B}$.`;
      } else if (whole && whole[3] === whole[1]) {
        [A, B, t] = [whole[1], whole[4], toK(whole[2])];
        note = `$${name}$ nằm trên $${A}${B}$ với $${A}${name} = ${(whole[2] ?? "").replace(",", "{,}")}${A}${B}$.`;
      }
      if (!A || !B || !(t > 0) || !Number.isFinite(t))
        return { P: out, notes, error: `Viết điểm chia đoạn như "${name}: trên SC, S${name} = 2${name}C" hoặc "${name}: S${name} = 1/3 SC".` };
      const missing = [A, B].find((p) => !out[p]);
      if (missing) return { P: out, notes, error: `Chưa có điểm ${missing}.` };
      out[name] = add(out[A]!, mul(sub(out[B]!, out[A]!), t));
      notes.push(note);
      continue;
    }
    if (/chiếu|chieu/.test(lower)) {
      const m = /^(.*?)(?:lên|len|xuống|xuong|trên|tren)\s*(.*)$/i.exec(rest.replace(/hình chiếu|hinh chieu|chiếu|chieu/gi, "").trim());
      const from = names(m?.[1] ?? "");
      const target = m?.[2] ?? "";
      const tn = names(target);
      if (from.length !== 1 || tn.length < 2) return { P: out, notes, error: `Viết hình chiếu như "H: hình chiếu A lên (SBC)" hoặc "H: hình chiếu A lên SB".` };
      const missing = [...from, ...tn].find((n) => !out[n]);
      if (missing) return { P: out, notes, error: `Chưa có điểm ${missing}.` };
      const X = out[from[0]!]!;
      if (/\(/.test(target) || tn.length >= 3) {
        const pl = planeOf(out, tn);
        if (typeof pl === "string") return { P: out, notes, error: pl };
        const t = dot(pl.n, sub(X, pl.p)) / dot(pl.n, pl.n);
        out[name] = sub(X, mul(pl.n, t));
        notes.push(`$${name}$ là hình chiếu của $${from[0]}$ lên $(${tn.join("")})$.`);
      } else {
        const A = out[tn[0]!]!, u = sub(out[tn[1]!]!, A);
        out[name] = add(A, mul(u, dot(sub(X, A), u) / dot(u, u)));
        notes.push(`$${name}$ là hình chiếu của $${from[0]}$ lên $${tn.join("")}$.`);
      }
      continue;
    }
    const ns = names(rest.replace(/trung điểm|trung diem|trọng tâm|trong tam|tâm|tam/gi, ""));
    const missing = ns.find((n) => !out[n]);
    if (missing) return { P: out, notes, error: `Chưa có điểm ${missing}.` };
    if (ns.length === 2) {
      out[name] = mul(add(out[ns[0]!]!, out[ns[1]!]!), 0.5);
      notes.push(`$${name}$ là trung điểm $${ns.join("")}$.`);
    } else if (ns.length >= 3) {
      out[name] = mul(ns.reduce((s, n) => add(s, out[n]!), P(0, 0, 0)), 1 / ns.length);
      notes.push(`$${name}$ là trọng tâm của $${ns.join("")}$.`);
    } else return { P: out, notes, error: `Không hiểu điểm ${name}. Viết như "M: trung điểm SC" hoặc "G: trọng tâm SAB".` };
  }
  return { P: out, notes };
}

/* ---------- Câu hỏi khoảng cách và góc ---------- */

type Arg = { kind: "point" | "line" | "plane"; ns: string[] };
export type Answer = { query: string; label: string; value: string; steps: string[]; marks: Arg[]; synthetic?: string[]; extra?: Record<string, P3> };

function splitArgs(s: string): string[] | null {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")") depth--;
    else if (s[i] === "," && depth === 0) return [s.slice(0, i), s.slice(i + 1)];
  }
  return null;
}

function readArg(raw: string): Arg | string {
  const t = raw.trim();
  const ns = names(t);
  if (/^\(.*\)$/.test(t) || ns.length >= 3) return ns.length >= 3 ? { kind: "plane", ns } : `Mặt phẳng ${t} cần ít nhất ba điểm.`;
  if (ns.length === 1) return { kind: "point", ns };
  if (ns.length === 2) return { kind: "line", ns };
  return `Không đọc được "${t}".`;
}

const vecTex = (u: P3) => `(${tex(u.x)};\\ ${tex(u.y)};\\ ${tex(u.z)})`;
const arrow = (ns: string[]) => `\\overrightarrow{${ns.join("")}}`;

/** Cách viết thường của sin, cos, tan theo dạng đúng đơn giản nhất. */
function angleTex(deg: number): string {
  const opts: [string, number][] = [["\\cos", Math.cos(deg * RAD)], ["\\sin", Math.sin(deg * RAD)]];
  if (deg < 89.999) opts.push(["\\tan", Math.tan(deg * RAD)]);
  let best: string | null = null, score = Infinity;
  for (const [f, v] of opts) {
    const e = exact(v);
    if (e && e.p > 0 && e.p * e.q * e.r < score) {
      score = e.p * e.q * e.r;
      best = `${f}\\varphi = ${tex(v)}`;
    }
  }
  return best ? `${best}` : "";
}
const nice = (deg: number) => {
  const r = Math.round(deg);
  return Math.abs(deg - r) < 1e-6 ? String(r) : String(Number(deg.toFixed(2))).replace(".", ",");
};

export function answer(Pt: Record<string, P3>, query: string, symbolic: boolean, r?: Reasoner): Answer | string {
  const res = coordAnswer(Pt, query, symbolic);
  if (typeof res === "string" || !r) return res;
  const [x, y] = res.marks as [Arg, Arg];
  let goal: Goal | null = null;
  const isAngle = res.label.startsWith("góc");
  if (!isAngle && x.kind === "point" && y.kind === "plane") goal = { kind: "dist-point-plane", point: x.ns[0]!, plane: y.ns };
  else if (!isAngle && y.kind === "point" && x.kind === "plane") goal = { kind: "dist-point-plane", point: y.ns[0]!, plane: x.ns };
  else if (!isAngle && x.kind === "line" && y.kind === "line") goal = { kind: "dist-line-line", a: x.ns, b: y.ns };
  else if (isAngle && x.kind === "line" && y.kind === "plane") goal = { kind: "angle-line-plane", line: x.ns, plane: y.ns };
  else if (isAngle && y.kind === "line" && x.kind === "plane") goal = { kind: "angle-line-plane", line: y.ns, plane: x.ns };
  else if (isAngle && x.kind === "plane" && y.kind === "plane") goal = { kind: "angle-plane-plane", a: x.ns, b: y.ns };
  const syn = goal ? r.prove(goal) : null;
  if (!syn) return res;
  // Vẽ thêm giao tuyến, đường vuông góc vừa dựng và hình chiếu để thấy lời giải trên hình.
  const marks = [...res.marks, ...syn.lines.map((ns) => ({ kind: "line" as const, ns }))];
  return { ...res, marks, synthetic: syn.steps, extra: syn.extra };
}

function coordAnswer(Pt: Record<string, P3>, query: string, symbolic: boolean): Answer | string {
  const q = query.replace(/[’′`´]/g, "'").trim();
  const m = /^(d|kc|khoảng cách|khoang cach|góc|goc|angle)\s*\((.*)\)\s*$/i.exec(q);
  if (!m) return `Không đọc được "${q}". Viết như d(A, (SBC)), d(AB, SC), góc(SC, (ABCD)) hoặc góc((SBC), (ABCD)).`;
  const isAngle = /^(góc|goc|angle)$/i.test(m[1]!);
  const parts = splitArgs(m[2]!);
  if (!parts) return `Câu "${q}" cần hai đối tượng, cách nhau bằng dấu phẩy.`;
  const x = readArg(parts[0]!), y = readArg(parts[1]!);
  if (typeof x === "string") return x;
  if (typeof y === "string") return y;
  const missing = [...x.ns, ...y.ns].find((n) => !Pt[n]);
  if (missing) return `Hình chưa có điểm ${missing}. Thêm nó ở ô Điểm phụ, ví dụ "${missing}: trung điểm SC".`;
  const all = [...new Set([...x.ns, ...y.ns])];
  const steps = [`Tọa độ${symbolic ? " (chọn $a = 1$, kết quả nhân với $a$)" : ""}: $${all.map((n) => `${n}(${tex(Pt[n]!.x)};\\ ${tex(Pt[n]!.y)};\\ ${tex(Pt[n]!.z)})`).join(",\\ ")}$.`];
  const marks = [x, y];
  const lineOf = (a: Arg) => {
    const A = Pt[a.ns[0]!]!, u = sub(Pt[a.ns[1]!]!, A);
    return { A, u };
  };
  const planeTex = (a: Arg, pl: { n: P3 }) => {
    steps.push(`Véctơ pháp tuyến của $(${a.ns.join("")})$: $\\vec n = [${arrow([a.ns[0]!, a.ns[1]!])}, ${arrow([a.ns[0]!, a.ns[2]!])}] = ${vecTex(pl.n)}$.`);
  };
  const lineCheck = (a: Arg) => (len(lineOf(a).u) < EPS ? `Hai điểm ${a.ns.join(", ")} trùng nhau.` : null);
  for (const a of [x, y]) if (a.kind === "line") {
    const bad = lineCheck(a);
    if (bad) return bad;
  }

  if (!isAngle) {
    const label = `d(${[x, y].map((a) => (a.kind === "plane" ? `(${a.ns.join("")})` : a.ns.join(""))).join(", ")})`;
    const done = (d: number, formula: string): Answer => {
      steps.push(`${formula} = ${texA(d, 1, symbolic)}$.`);
      return { query: q, label, value: plain(d, 1, symbolic), steps, marks };
    };
    const [u, w] = x.kind === "plane" && y.kind !== "plane" ? [y, x] : x.kind === "line" && y.kind === "point" ? [y, x] : [x, y];
    if (u.kind === "point" && w.kind === "point") return done(len(sub(Pt[u.ns[0]!]!, Pt[w.ns[0]!]!)), `$${u.ns[0]}${w.ns[0]} = |${arrow([u.ns[0]!, w.ns[0]!])}|`);
    if (u.kind === "point" && w.kind === "line") {
      const { A, u: dir } = lineOf(w);
      const c = cross(sub(Pt[u.ns[0]!]!, A), dir);
      steps.push(`$[${arrow([w.ns[0]!, u.ns[0]!])}, ${arrow(w.ns)}] = ${vecTex(c)}$.`);
      return done(len(c) / len(dir), `$d = \\frac{|[${arrow([w.ns[0]!, u.ns[0]!])}, ${arrow(w.ns)}]|}{${w.ns.join("")}}`);
    }
    if (u.kind === "point" && w.kind === "plane") {
      const pl = planeOf(Pt, w.ns);
      if (typeof pl === "string") return pl;
      planeTex(w, pl);
      const val = Math.abs(dot(pl.n, sub(Pt[u.ns[0]!]!, pl.p))) / len(pl.n);
      return done(val, `$d = \\frac{|\\vec n\\cdot ${arrow([w.ns[0]!, u.ns[0]!])}|}{|\\vec n|}`);
    }
    if (u.kind === "line" && w.kind === "line") {
      const l1 = lineOf(u), l2 = lineOf(w);
      const c = cross(l1.u, l2.u);
      if (len(c) < 1e-9 * len(l1.u) * len(l2.u)) {
        steps.push(`$${u.ns.join("")} \\parallel ${w.ns.join("")}$ nên khoảng cách bằng khoảng cách từ $${u.ns[0]}$ đến $${w.ns.join("")}$.`);
        const c2 = cross(sub(l1.A, l2.A), l2.u);
        return done(len(c2) / len(l2.u), `$d = \\frac{|[${arrow([w.ns[0]!, u.ns[0]!])}, ${arrow(w.ns)}]|}{${w.ns.join("")}}`);
      }
      const mix = dot(c, sub(l2.A, l1.A));
      steps.push(`$[${arrow(u.ns)}, ${arrow(w.ns)}] = ${vecTex(c)}$, $${arrow([u.ns[0]!, w.ns[0]!])} = ${vecTex(sub(l2.A, l1.A))}$.`);
      if (Math.abs(mix) < 1e-9) steps.push(`Tích hỗn hợp bằng 0: hai đường thẳng cắt nhau, khoảng cách bằng 0.`);
      return done(Math.abs(mix) / len(c), `$d(${u.ns.join("")}, ${w.ns.join("")}) = \\frac{|[${arrow(u.ns)}, ${arrow(w.ns)}]\\cdot ${arrow([u.ns[0]!, w.ns[0]!])}|}{|[${arrow(u.ns)}, ${arrow(w.ns)}]|}`);
    }
    if (u.kind === "line" && w.kind === "plane") {
      const pl = planeOf(Pt, w.ns);
      if (typeof pl === "string") return pl;
      planeTex(w, pl);
      const { A, u: dir } = lineOf(u);
      if (Math.abs(dot(pl.n, dir)) > 1e-9 * len(pl.n) * len(dir)) {
        steps.push(`$\\vec n\\cdot ${arrow(u.ns)} \\ne 0$: đường thẳng cắt mặt phẳng nên khoảng cách bằng 0.`);
        return done(0, `$d`);
      }
      steps.push(`$${u.ns.join("")} \\parallel (${w.ns.join("")})$ nên khoảng cách bằng khoảng cách từ $${u.ns[0]}$ đến mặt phẳng.`);
      return done(Math.abs(dot(pl.n, sub(A, pl.p))) / len(pl.n), `$d = \\frac{|\\vec n\\cdot ${arrow([w.ns[0]!, u.ns[0]!])}|}{|\\vec n|}`);
    }
    if (u.kind === "plane" && w.kind === "plane") {
      const p1 = planeOf(Pt, u.ns), p2 = planeOf(Pt, w.ns);
      if (typeof p1 === "string") return p1;
      if (typeof p2 === "string") return p2;
      planeTex(u, p1);
      if (len(cross(p1.n, p2.n)) > 1e-9 * len(p1.n) * len(p2.n)) {
        steps.push(`Hai mặt phẳng cắt nhau nên khoảng cách bằng 0.`);
        return done(0, `$d`);
      }
      steps.push(`Hai mặt phẳng song song nên khoảng cách bằng khoảng cách từ $${w.ns[0]}$ đến $(${u.ns.join("")})$.`);
      return done(Math.abs(dot(p1.n, sub(p2.p, p1.p))) / len(p1.n), `$d = \\frac{|\\vec n\\cdot ${arrow([u.ns[0]!, w.ns[0]!])}|}{|\\vec n|}`);
    }
    return `Chưa hỗ trợ câu "${q}".`;
  }

  const label = `góc(${[x, y].map((a) => (a.kind === "plane" ? `(${a.ns.join("")})` : a.ns.join(""))).join(", ")})`;
  const finish = (deg: number, formula: string): Answer => {
    const trig = angleTex(deg);
    steps.push(`${formula}, nên $\\varphi ${Math.abs(deg - Math.round(deg)) < 1e-6 ? "=" : "\\approx"} ${nice(deg).replace(",", "{,}")}^\\circ$${trig ? ` ($${trig}$)` : ""}.`);
    return { query: q, label, value: `${nice(deg)}°`, steps, marks };
  };
  const [u, w] = x.kind === "plane" && y.kind === "line" ? [y, x] : [x, y];
  if (u.kind === "point" || w.kind === "point") return "Góc chỉ tính giữa đường thẳng và mặt phẳng.";
  if (u.kind === "line" && w.kind === "line") {
    const a = lineOf(u).u, b = lineOf(w).u;
    const c = Math.min(1, Math.abs(dot(a, b)) / (len(a) * len(b)));
    steps.push(`$${arrow(u.ns)} = ${vecTex(a)}$, $${arrow(w.ns)} = ${vecTex(b)}$.`);
    return finish(Math.acos(c) / RAD, `$\\cos\\varphi = \\frac{|${arrow(u.ns)}\\cdot ${arrow(w.ns)}|}{${u.ns.join("")}\\cdot ${w.ns.join("")}} = ${tex(c)}$`);
  }
  if (u.kind === "line" && w.kind === "plane") {
    const pl = planeOf(Pt, w.ns);
    if (typeof pl === "string") return pl;
    planeTex(w, pl);
    const dir = lineOf(u).u;
    steps.push(`$${arrow(u.ns)} = ${vecTex(dir)}$.`);
    const s = Math.min(1, Math.abs(dot(dir, pl.n)) / (len(dir) * len(pl.n)));
    return finish(Math.asin(s) / RAD, `$\\sin\\varphi = \\frac{|\\vec n\\cdot ${arrow(u.ns)}|}{|\\vec n|\\cdot ${u.ns.join("")}} = ${tex(s)}$`);
  }
  const p1 = planeOf(Pt, u.ns), p2 = planeOf(Pt, w.ns);
  if (typeof p1 === "string") return p1;
  if (typeof p2 === "string") return p2;
  steps.push(`$\\vec n_1 = ${vecTex(p1.n)}$ là pháp tuyến của $(${u.ns.join("")})$, $\\vec n_2 = ${vecTex(p2.n)}$ là pháp tuyến của $(${w.ns.join("")})$.`);
  const c = Math.min(1, Math.abs(dot(p1.n, p2.n)) / (len(p1.n) * len(p2.n)));
  return finish(Math.acos(c) / RAD, `$\\cos\\varphi = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\cdot|\\vec n_2|} = ${tex(c)}$`);
}

/* ---------- Thể tích, diện tích ---------- */

function polyArea(pts: P3[]): number {
  let s = P(0, 0, 0);
  for (let i = 1; i + 1 < pts.length; i++) s = add(s, cross(sub(pts[i]!, pts[0]!), sub(pts[i + 1]!, pts[0]!)));
  return len(s) / 2;
}

export type Solved = {
  built: Built;
  P: Record<string, P3>;
  facts: { label: string; value: string }[];
  steps: string[];
  answers: (Answer | { query: string; error: string })[];
  derived: string[];
  /** Mặt cầu ngoại tiếp, hoặc lời giải thích vì sao khối không có. */
  sphere: Sphere | string;
};

export function solveSolid(shapeId: string, raw: Record<string, string>, mode: string, unit: string, aux: string, queries: string): { ok: true; solved: Solved } | { ok: false; message: string } {
  const shape = SHAPES.find((s) => s.id === shapeId);
  if (!shape) return { ok: false, message: "Chưa chọn hình." };
  const unitText = unit.trim();
  const symbolic = unitText === "" || /^a$/i.test(unitText);
  const scale = symbolic ? 1 : parseLength(unitText, 1);
  if (!(scale > 0)) return { ok: false, message: "Giá trị của $a$ phải là số dương, hoặc để chữ a." };
  const md = shape.modes.find((m) => m.id === mode) ?? shape.modes[0]!;
  const vals: Record<string, number> = {};
  for (const f of [...shape.fields, md.field]) {
    const text = raw[f.key] ?? f.init;
    const v = f.kind === "deg" ? Number(text.replace(",", ".")) : parseLength(text, scale);
    if (!Number.isFinite(v) || v <= 0) return { ok: false, message: `Ô "${f.label}" chưa đúng. ${f.kind === "deg" ? "Nhập số đo góc bằng độ." : "Nhập độ dài như a, 2a, a√3 hoặc a√3/2."}` };
    vals[f.key] = v;
  }
  const built = shape.build(vals, md.id, symbolic);
  if (typeof built === "string") return { ok: false, message: built };
  const withAux = addAux({ ...built.P, ...built.helpers }, aux);
  if (withAux.error) return { ok: false, message: withAux.error };
  const volume = built.pyramid ? (built.baseArea * built.height) / 3 : built.baseArea * built.height;
  const lateral = built.faces.filter((f) => f.join() !== built.base.join() && !(!built.pyramid && f.length === built.base.length && f.every((n) => n.endsWith("'")))).reduce((s, f) => s + polyArea(f.map((n) => built.P[n]!)), 0);
  const total = built.faces.reduce((s, f) => s + polyArea(f.map((n) => built.P[n]!)), 0);
  const steps = [
    ...built.steps,
    `Diện tích đáy $S = ${texA(built.baseArea, 2, symbolic)}$, chiều cao $h = ${texA(built.height, 1, symbolic)}$.`,
    built.pyramid
      ? `Thể tích: $V = \\frac{1}{3}S\\cdot h = ${texA(volume, 3, symbolic)}$.`
      : `Thể tích: $V = S\\cdot h = ${texA(volume, 3, symbolic)}$.`,
    ...withAux.notes,
  ];
  const facts = [
    { label: "Chiều cao", value: plain(built.height, 1, symbolic) },
    { label: "Thể tích", value: plain(volume, 3, symbolic) },
    { label: "Diện tích xung quanh", value: plain(lateral, 2, symbolic) },
    { label: "Diện tích toàn phần", value: exact(total) || !exact(lateral) || !exact(total - lateral) ? plain(total, 2, symbolic) : `${plain(total - lateral, 2, symbolic)} + ${plain(lateral, 2, symbolic)}` },
  ];
  const sphere = circumsphere(shapeId, built, withAux.P, (x, power) => texA(x, power, symbolic));
  if (typeof sphere !== "string")
    facts.push(
      { label: "Bán kính mặt cầu ngoại tiếp", value: plain(sphere.R, 1, symbolic) },
      { label: "Diện tích mặt cầu", value: plainPi(4 * sphere.R ** 2, 2, symbolic) },
      { label: "Thể tích khối cầu", value: plainPi((4 * sphere.R ** 3) / 3, 3, symbolic) },
    );
  const notes = NOTES[shapeId];
  // Đáy hình hộp là hình vuông khi AB = AD: thêm hệ quả hai đường chéo vuông góc.
  const square = shapeId === "hop" && Math.abs(vals.a! - vals.b!) < 1e-9 ? ["AC⊥BD", "A'C'⊥B'D'"] : [];
  const r = notes ? reasoner(withAux.P, built.faces, [...notes.facts, ...square], { len: (x) => texA(x, 1, symbolic), area: (x) => texA(x, 2, symbolic), num: tex }) : undefined;
  const answers = queries
    .split(/[\n;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((qq) => {
      const a = answer(withAux.P, qq, symbolic, r);
      return typeof a === "string" ? { query: qq, error: a } : a;
    });
  return { ok: true, solved: { built, P: withAux.P, facts, steps, answers, derived: r?.facts() ?? [], sphere } };
}
