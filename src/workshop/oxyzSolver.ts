/**
 * Tọa độ trong không gian Oxyz (lớp 12): từ tọa độ hai đến bốn điểm, tìm véctơ, độ dài, phương trình
 * tham số của đường thẳng, phương trình mặt phẳng qua ba điểm, diện tích tam giác, thể tích tứ diện,
 * khoảng cách từ điểm đến mặt phẳng, hình chiếu vuông góc và góc giữa đường thẳng với mặt phẳng.
 */
import { num } from "./triangleSolver.ts";

export type P3 = { x: number; y: number; z: number };
export type OxyzGiven = { A?: P3; B?: P3; C?: P3; D?: P3 };
export type Plane = { a: number; b: number; c: number; d: number };
export type OxyzSolved = {
  A: P3;
  B: P3;
  C?: P3;
  D?: P3;
  plane?: Plane;
  foot?: P3;
  coplanar: boolean;
  collinear: boolean;
  facts: { label: string; value: string }[];
  steps: string[];
};
export type OxyzResult = { ok: true; solved: OxyzSolved } | { ok: false; message: string };

const EPS = 1e-9;
const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
const vec = (u: P3) => `(${num(u.x)};\\ ${num(u.y)};\\ ${num(u.z)})`;

/** Một dòng của phương trình tham số: "2 - 2t", "3t", "0". */
function param(start: number, k: number): string {
  const coef = Math.abs(Math.abs(k) - 1) < EPS ? "" : num(Math.abs(k));
  if (Math.abs(k) < EPS) return num(start);
  if (Math.abs(start) < EPS) return `${k < 0 ? "-" : ""}${coef}t`;
  return `${num(start)} ${k < 0 ? "-" : "+"} ${coef}t`;
}

/** Số hiển thị ngoài KaTeX. */
export function show(x: number): string {
  const r = Number(x.toFixed(2));
  return String(Object.is(r, -0) ? 0 : r).replace(".", ",");
}
const plain = (p: P3) => `(${show(p.x)}; ${show(p.y)}; ${show(p.z)})`;

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Rút gọn véctơ pháp tuyến khi các thành phần là số nguyên, để thành phần khác 0 đầu tiên dương. */
export function reduce(n: P3): P3 {
  let { x, y, z } = n;
  if ([x, y, z].every((v) => Math.abs(v - Math.round(v)) < 1e-9)) {
    [x, y, z] = [x, y, z].map(Math.round) as [number, number, number];
    const g = gcd(gcd(x, y), z) || 1;
    x /= g;
    y /= g;
    z /= g;
  }
  const first = [x, y, z].find((v) => Math.abs(v) > EPS) ?? 1;
  if (first < 0) [x, y, z] = [-x, -y, -z];
  return { x: x + 0, y: y + 0, z: z + 0 };
}

/** Viết a x + b y + c z + d = 0 gọn, bỏ hệ số 1 và số hạng 0. */
export function formatPlane({ a, b, c, d }: Plane): string {
  const parts: string[] = [];
  const add = (k: number, v: string) => {
    if (Math.abs(k) < EPS) return;
    const size = Math.abs(k);
    const coef = v && Math.abs(size - 1) < EPS ? "" : num(size);
    if (!parts.length) parts.push(`${k < 0 ? "-" : ""}${coef}${v}`);
    else parts.push(`${k < 0 ? "-" : "+"} ${coef}${v}`);
  };
  add(a, "x");
  add(b, "y");
  add(c, "z");
  add(d, "");
  return `${parts.join(" ") || "0"} = 0`;
}

export function solveOxyz(given: OxyzGiven): OxyzResult {
  const { A, B, C, D } = given;
  for (const p of [A, B, C, D]) {
    if (p && ![p.x, p.y, p.z].every(Number.isFinite)) return { ok: false, message: "Tọa độ phải là số, đủ cả $x$, $y$, $z$." };
  }
  if (!A || !B) return { ok: false, message: "Cần nhập đủ tọa độ hai điểm $A$ và $B$." };
  if (D && !C) return { ok: false, message: "Nhập điểm $C$ trước khi nhập điểm $D$." };
  const u = sub(B, A);
  if (len(u) < EPS) return { ok: false, message: "Hai điểm $A$ và $B$ trùng nhau." };
  const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, z: (A.z + B.z) / 2 };
  const steps = [
    `$\\overrightarrow{AB} = ${vec(u)}$, nên $AB = \\sqrt{${par(u.x)}^2 + ${par(u.y)}^2 + ${par(u.z)}^2} = \\sqrt{${num(dot(u, u))}} \\approx ${num(len(u))}$.`,
    `Trung điểm $M$ của $AB$: $M = ${vec(M)}$.`,
    `Đường thẳng $AB$ qua $A$, véctơ chỉ phương $\\overrightarrow{AB}$: $\\begin{cases} x = ${param(A.x, u.x)} \\\\ y = ${param(A.y, u.y)} \\\\ z = ${param(A.z, u.z)} \\end{cases}$ $(t \\in \\mathbb{R})$.`,
  ];
  const facts = [
    { label: "AB", value: show(len(u)) },
    { label: "Trung điểm M", value: plain(M) },
  ];
  const base = { A, B, coplanar: false, collinear: false, facts, steps };
  if (!C) return { ok: true, solved: base };

  const v = sub(C, A);
  const raw = cross(u, v);
  if (len(raw) < EPS * Math.max(1, len(u) * len(v))) {
    steps.push(`$[\\overrightarrow{AB}, \\overrightarrow{AC}] = \\vec 0$, nên $A$, $B$, $C$ thẳng hàng và không xác định một mặt phẳng.`);
    return { ok: true, solved: { ...base, C, collinear: true, facts: [...facts, { label: "A, B, C", value: "thẳng hàng" }] } };
  }
  const n = reduce(raw);
  const plane = { a: n.x, b: n.y, c: n.z, d: -(n.x * A.x + n.y * A.y + n.z * A.z) };
  const area = len(raw) / 2;
  const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3, z: (A.z + B.z + C.z) / 3 };
  steps.push(
    `$\\overrightarrow{AC} = ${vec(v)}$. Tích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}] = ${vec(raw)}$.`,
    `Mặt phẳng $(ABC)$ nhận $\\vec n = ${vec(n)}$ làm véctơ pháp tuyến và đi qua $A$: $(ABC):\\ ${formatPlane(plane)}$.`,
    `Diện tích tam giác: $S_{ABC} = \\frac{1}{2}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right| = \\frac{1}{2}\\sqrt{${num(dot(raw, raw))}} \\approx ${num(area)}$.`,
    `Trọng tâm: $G = ${vec(G)}$.`,
  );
  facts.push(
    { label: "Mặt phẳng (ABC)", value: formatPlane(plane) },
    { label: "Diện tích ABC", value: show(area) },
    { label: "Trọng tâm G", value: plain(G) },
  );
  if (!D) return { ok: true, solved: { ...base, C, plane, facts, steps } };

  const w = sub(D, A);
  const mixed = dot(raw, w);
  const volume = Math.abs(mixed) / 6;
  const nn = dot(n, n);
  const signed = n.x * D.x + n.y * D.y + n.z * D.z + plane.d;
  const distance = Math.abs(signed) / Math.sqrt(nn);
  const t = signed / nn;
  const foot = { x: D.x - t * n.x, y: D.y - t * n.y, z: D.z - t * n.z };
  steps.push(
    `$\\overrightarrow{AD} = ${vec(w)}$. Tích hỗn hợp $[\\overrightarrow{AB}, \\overrightarrow{AC}]\\cdot\\overrightarrow{AD} = ${num(mixed)}$.`,
  );
  if (Math.abs(mixed) < EPS * Math.max(1, len(raw) * len(w))) {
    steps.push(`Tích hỗn hợp bằng 0, nên $D$ nằm trong mặt phẳng $(ABC)$: bốn điểm đồng phẳng, không tạo thành tứ diện.`);
    return { ok: true, solved: { ...base, C, D, plane, coplanar: true, facts: [...facts, { label: "A, B, C, D", value: "đồng phẳng" }], steps } };
  }
  const angle = (Math.asin(Math.min(1, Math.abs(dot(n, w)) / (Math.sqrt(nn) * len(w)))) * 180) / Math.PI;
  steps.push(
    `Thể tích tứ diện: $V_{ABCD} = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\cdot\\overrightarrow{AD}\\right| = \\frac{${num(Math.abs(mixed))}}{6} \\approx ${num(volume)}$.`,
    `Khoảng cách từ $D$ đến $(ABC)$: $d = \\frac{|${num(n.x)}\\cdot ${par(D.x)} + ${par(n.y)}\\cdot ${par(D.y)} + ${par(n.z)}\\cdot ${par(D.z)} + ${par(plane.d)}|}{\\sqrt{${num(nn)}}} \\approx ${num(distance)}$. Kiểm tra: $\\frac{1}{3}\\cdot S_{ABC}\\cdot d \\approx ${num((area * distance) / 3)} = V$.`,
    `Hình chiếu vuông góc của $D$ trên $(ABC)$: $H = D - t\\vec n$ với $t = ${num(t, 4)}$, nên $H = ${vec(foot)}$.`,
    `Góc giữa $AD$ và $(ABC)$: $\\sin\\varphi = \\frac{|\\vec n\\cdot\\overrightarrow{AD}|}{|\\vec n|\\cdot AD}$, nên $\\varphi \\approx ${num(angle)}^\\circ$.`,
  );
  facts.push(
    { label: "Thể tích ABCD", value: show(volume) },
    { label: "d(D, (ABC))", value: show(distance) },
    { label: "Hình chiếu H của D", value: plain(foot) },
    { label: "Góc (AD, (ABC))", value: `${show(angle)}°` },
  );
  return { ok: true, solved: { ...base, C, D, plane, foot, facts, steps } };
}

export const OXYZ_PRESETS: { label: string; given: OxyzGiven }[] = [
  { label: "Tứ diện vuông", given: { A: { x: 2, y: 0, z: 0 }, B: { x: 0, y: 3, z: 0 }, C: { x: 0, y: 0, z: 4 }, D: { x: 0, y: 0, z: 0 } } },
  { label: "Tứ diện bất kỳ", given: { A: { x: 1, y: 0, z: 1 }, B: { x: 2, y: 1, z: 2 }, C: { x: 1, y: -1, z: 1 }, D: { x: 4, y: 5, z: -5 } } },
  { label: "Mặt phẳng qua ba điểm", given: { A: { x: 1, y: 2, z: 3 }, B: { x: 2, y: 0, z: 1 }, C: { x: -1, y: 1, z: 2 } } },
  { label: "Hai điểm", given: { A: { x: 1, y: -2, z: 3 }, B: { x: 3, y: 2, z: -1 } } },
];
