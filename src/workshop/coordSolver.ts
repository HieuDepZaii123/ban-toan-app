/**
 * Hình học tọa độ Oxy: từ tọa độ hai hoặc ba điểm, tìm độ dài, trung điểm, véctơ, phương trình đường
 * thẳng và, khi có ba điểm, diện tích, góc, trọng tâm, trực tâm, tâm và bán kính đường tròn ngoại tiếp,
 * khoảng cách từ C đến AB cùng chân đường vuông góc. Lời giải viết bằng KaTeX, số kiểu Việt Nam.
 */
import { foot, triangleCenters, type Pt } from "./plane.ts";
import { num } from "./triangleSolver.ts";

export type CoordGiven = { A?: Pt; B?: Pt; C?: Pt };
export type Line = { a: number; b: number; c: number };
export type CoordSolved = {
  A: Pt;
  B: Pt;
  C?: Pt;
  AB: number;
  M: Pt;
  line: Line;
  /** Khi có C: */
  triangle?: {
    area: number;
    perimeter: number;
    angles: [number, number, number];
    G: Pt;
    H: Pt;
    O: Pt;
    R: number;
    distance: number;
    footC: Pt;
    BC: number;
    CA: number;
  };
  collinear: boolean;
  facts: { label: string; value: string }[];
  steps: string[];
};
export type CoordResult = { ok: true; solved: CoordSolved } | { ok: false; message: string };

const EPS = 1e-9;
const dist = (p: Pt, q: Pt) => Math.hypot(q.x - p.x, q.y - p.y);
const pt = (p: Pt) => `(${num(p.x)};\\ ${num(p.y)})`;
/** Số âm trong tích hay lũy thừa cần ngoặc: $(-2)^2$, $4\cdot(-2)$. */
const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
const plain = (p: Pt) => `(${show(p.x)}; ${show(p.y)})`;

/** Số hiển thị ngoài KaTeX: làm tròn 2 chữ số, dấu phẩy thập phân. */
export function show(x: number): string {
  const rounded = Number(x.toFixed(2));
  return String(Object.is(rounded, -0) ? 0 : rounded).replace(".", ",");
}

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Đường thẳng qua P, Q dạng ax + by + c = 0, rút gọn khi các hệ số là số nguyên. */
export function lineThrough(p: Pt, q: Pt): Line {
  let a = q.y - p.y, b = p.x - q.x, c = -(a * p.x + b * p.y);
  if ([a, b, c].every((v) => Math.abs(v - Math.round(v)) < 1e-9)) {
    [a, b, c] = [a, b, c].map(Math.round) as [number, number, number];
    const g = gcd(gcd(a, b), c) || 1;
    a /= g;
    b /= g;
    c /= g;
  }
  if (a < 0 || (a === 0 && b < 0)) [a, b, c] = [-a, -b, -c];
  return { a: a + 0, b: b + 0, c: c + 0 };
}

/** Viết ax + by + c = 0 gọn: bỏ hệ số 1, bỏ số hạng 0, dấu trừ đúng chỗ. */
export function formatLine({ a, b, c }: Line): string {
  const terms: string[] = [];
  const term = (k: number, v: string) => {
    if (Math.abs(k) < EPS) return;
    const sign = k < 0 ? "-" : terms.length ? "+" : "";
    const size = Math.abs(k);
    const coef = v && Math.abs(size - 1) < EPS ? "" : num(size);
    terms.push(`${sign}${terms.length && sign ? " " : ""}${coef}${v}`);
  };
  term(a, "x");
  term(b, "y");
  term(c, "");
  return `${terms.join(" ").replace(/^\+ ?/, "") || "0"} = 0`;
}

function angleAt(p: Pt, q: Pt, r: Pt): number {
  const ux = q.x - p.x, uy = q.y - p.y, vx = r.x - p.x, vy = r.y - p.y;
  const cos = (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy));
  return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI;
}

export function solveCoord(given: CoordGiven): CoordResult {
  const { A, B, C } = given;
  for (const p of [A, B, C]) {
    if (p && !(Number.isFinite(p.x) && Number.isFinite(p.y))) return { ok: false, message: "Tọa độ phải là số." };
  }
  if (!A || !B) return { ok: false, message: "Cần nhập đủ tọa độ hai điểm $A$ và $B$." };
  if (dist(A, B) < EPS) return { ok: false, message: "Hai điểm $A$ và $B$ trùng nhau." };

  const u = { x: B.x - A.x, y: B.y - A.y };
  const AB = dist(A, B);
  const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const line = lineThrough(A, B);
  const steps = [
    `Véctơ $\\overrightarrow{AB} = (x_B - x_A;\\ y_B - y_A) = ${pt(u)}$.`,
    `Độ dài: $AB = \\sqrt{${par(u.x)}^2 + ${par(u.y)}^2} = \\sqrt{${num(u.x * u.x + u.y * u.y)}} \\approx ${num(AB)}$.`,
    `Trung điểm: $M = \\left(\\frac{x_A + x_B}{2};\\ \\frac{y_A + y_B}{2}\\right) = ${pt(M)}$.`,
    `Đường thẳng $AB$ có véctơ pháp tuyến $\\vec n = (${num(line.a)};\\ ${num(line.b)})$ vuông góc với $\\overrightarrow{AB}$, nên $AB:\\ ${formatLine(line)}$.`,
  ];
  if (Math.abs(line.b) > EPS) steps.push(`Hệ số góc: $k = -\\frac{a}{b} = ${num(-line.a / line.b)}$.`);
  const facts = [
    { label: "AB", value: show(AB) },
    { label: "Trung điểm M", value: plain(M) },
    { label: "Đường thẳng AB", value: formatLine(line).replace(/\\,/g, "") },
  ];
  if (!C) return { ok: true, solved: { A, B, AB, M, line, collinear: false, facts, steps } };

  const cross = (B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y);
  if (Math.abs(cross) < EPS * Math.max(1, AB * dist(A, C))) {
    steps.push(`$\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương (định thức bằng 0), nên $A$, $B$, $C$ thẳng hàng và không tạo thành tam giác.`);
    return { ok: true, solved: { A, B, C, AB, M, line, collinear: true, facts: [...facts, { label: "A, B, C", value: "thẳng hàng" }], steps } };
  }
  const area = Math.abs(cross) / 2;
  const BC = dist(B, C), CA = dist(C, A);
  const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const centres = triangleCenters(A, B, C)!;
  const O = centres.O, H = centres.H;
  const R = dist(O, A);
  const distance = Math.abs(line.a * C.x + line.b * C.y + line.c) / Math.hypot(line.a, line.b);
  const footC = foot(A, B, C);
  const angles: [number, number, number] = [angleAt(A, B, C), angleAt(B, C, A), 0];
  angles[2] = 180 - angles[0] - angles[1];
  const v = { x: C.x - A.x, y: C.y - A.y };
  steps.push(
    `Diện tích: $S = \\frac{1}{2}\\left|(x_B - x_A)(y_C - y_A) - (x_C - x_A)(y_B - y_A)\\right| = \\frac{1}{2}\\left|${par(u.x)}\\cdot ${par(v.y)} - ${par(v.x)}\\cdot ${par(u.y)}\\right| = ${num(area)}$.`,
    `Trọng tâm: $G = \\left(\\frac{x_A + x_B + x_C}{3};\\ \\frac{y_A + y_B + y_C}{3}\\right) = ${pt(G)}$.`,
    `Khoảng cách từ $C$ đến $AB$: $d = \\frac{|a x_C + b y_C + c|}{\\sqrt{a^2 + b^2}} = \\frac{|${num(line.a * C.x + line.b * C.y + line.c)}|}{\\sqrt{${num(line.a ** 2 + line.b ** 2)}}} \\approx ${num(distance)}$; chân đường vuông góc $K = ${pt(footC)}$. Kiểm tra: $\\frac{1}{2}\\cdot AB\\cdot d = ${num(0.5 * AB * distance)}$.`,
    `Góc $A$: $\\cos A = \\frac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB\\cdot AC} = \\frac{${num(u.x * v.x + u.y * v.y)}}{${num(AB)}\\cdot ${num(CA)}}$, nên $A \\approx ${num(angles[0])}^\\circ$. Tương tự $B \\approx ${num(angles[1])}^\\circ$, $C \\approx ${num(angles[2])}^\\circ$.`,
    `Tâm đường tròn ngoại tiếp $I$ cách đều ba đỉnh ($IA = IB = IC$): giải hệ hai phương trình đường trung trực được $I = ${pt(O)}$, bán kính $R = IA \\approx ${num(R)}$.`,
    `Trực tâm: $H = ${pt(H)}$ (thỏa $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ và $\\overrightarrow{BH}\\cdot\\overrightarrow{CA} = 0$).`,
  );
  return {
    ok: true,
    solved: {
      A,
      B,
      C,
      AB,
      M,
      line,
      collinear: false,
      triangle: { area, perimeter: AB + BC + CA, angles, G, H, O, R, distance, footC, BC, CA },
      facts: [
        ...facts,
        { label: "Diện tích ABC", value: show(area) },
        { label: "Chu vi", value: show(AB + BC + CA) },
        { label: "Trọng tâm G", value: plain(G) },
        { label: "Tâm ngoại tiếp I", value: plain(O) },
        { label: "Bán kính R", value: show(R) },
        { label: "Trực tâm H", value: plain(H) },
        { label: "d(C, AB)", value: show(distance) },
      ],
      steps,
    },
  };
}

export const COORD_PRESETS: { label: string; given: CoordGiven }[] = [
  { label: "Tam giác vuông", given: { A: { x: 1, y: 1 }, B: { x: 5, y: 1 }, C: { x: 1, y: 4 } } },
  { label: "Tam giác bất kỳ", given: { A: { x: -2, y: 1 }, B: { x: 4, y: -1 }, C: { x: 2, y: 5 } } },
  { label: "Hai điểm", given: { A: { x: 1, y: 2 }, B: { x: 3, y: -4 } } },
  { label: "Ba điểm thẳng hàng", given: { A: { x: 0, y: 0 }, B: { x: 2, y: 1 }, C: { x: 6, y: 3 } } },
];
