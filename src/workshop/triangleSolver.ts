/**
 * Giải tam giác: từ ba yếu tố đã biết (ít nhất một cạnh), tìm mọi cạnh, góc và các đại lượng
 * thường gặp trong bài tập lớp 9–10, kèm lời giải từng bước viết bằng KaTeX.
 * Quy ước: a = BC đối diện góc A, b = CA đối diện góc B, c = AB đối diện góc C. Góc tính bằng độ.
 */

export type Given = { a?: number; b?: number; c?: number; A?: number; B?: number; C?: number };
export type Solved = { a: number; b: number; c: number; A: number; B: number; C: number };
export type CaseName = "SSS" | "SAS" | "GCG" | "SSA";
export type Extras = {
  perimeter: number;
  area: number;
  heights: [number, number, number];
  medians: [number, number, number];
  bisectors: [number, number, number];
  R: number;
  r: number;
  kind: string;
};
export type Solution = Solved & { extras: Extras; steps: string[] };
export type SolveResult =
  | { ok: true; case: CaseName; solutions: Solution[]; note?: string }
  | { ok: false; message: string };

const SIDE = ["a", "b", "c"] as const;
const ANGLE = ["A", "B", "C"] as const;
const RAD = Math.PI / 180;
const EPS = 1e-9;

/** Số kiểu Việt Nam trong KaTeX: làm tròn 2 chữ số, dấu phẩy thập phân. */
export function num(x: number, digits = 2): string {
  const rounded = Number(x.toFixed(digits));
  const text = String(Object.is(rounded, -0) ? 0 : rounded);
  return text.replace(".", "{,}");
}

const deg = (x: number) => `${num(x)}^\\circ`;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);
const acosDeg = (x: number) => Math.acos(Math.min(1, Math.max(-1, x))) / RAD;

function positive(x: number | undefined): x is number {
  return typeof x === "number" && Number.isFinite(x) && x > 0;
}

/** Đọc các ô người học nhập; ô trống bỏ qua, số âm hoặc bằng 0 báo lỗi. */
function read(given: Given): { s: (number | undefined)[]; g: (number | undefined)[] } | string {
  const s = SIDE.map((k) => given[k]);
  const g = ANGLE.map((k) => given[k]);
  for (const [i, v] of s.entries()) if (v !== undefined && !positive(v)) return `Cạnh ${SIDE[i]} phải là số dương.`;
  for (const [i, v] of g.entries()) if (v !== undefined && !(positive(v) && v < 180)) return `Góc ${ANGLE[i]} phải lớn hơn 0° và nhỏ hơn 180°.`;
  return { s, g };
}

function extras(t: Solved): Extras {
  const { a, b, c, A, B, C } = t;
  const p = (a + b + c) / 2;
  const area = 0.5 * b * c * sin(A);
  const sides = [a, b, c];
  const heights = sides.map((x) => (2 * area) / x) as [number, number, number];
  const medians = [
    0.5 * Math.sqrt(2 * b * b + 2 * c * c - a * a),
    0.5 * Math.sqrt(2 * a * a + 2 * c * c - b * b),
    0.5 * Math.sqrt(2 * a * a + 2 * b * b - c * c),
  ] as [number, number, number];
  const bisectors = [
    (2 * b * c * cos(A / 2)) / (b + c),
    (2 * a * c * cos(B / 2)) / (a + c),
    (2 * a * b * cos(C / 2)) / (a + b),
  ] as [number, number, number];
  const big = Math.max(A, B, C);
  const angleKind = Math.abs(big - 90) < 1e-6 ? "vuông" : big > 90 ? "tù" : "nhọn";
  const same = (x: number, y: number) => Math.abs(x - y) <= 1e-9 * Math.max(x, y);
  const equal = same(a, b) && same(b, c);
  const iso = same(a, b) || same(b, c) || same(a, c);
  const kind = equal ? "đều" : iso ? `${angleKind} cân` : angleKind;
  return { perimeter: 2 * p, area, heights, medians, bisectors, R: a / (2 * sin(A)), r: area / p, kind };
}

/** Các bước tính thêm, dùng chung cho mọi trường hợp. */
function extraSteps(t: Solved, x: Extras): string[] {
  return [
    `Diện tích: $S = \\frac{1}{2}bc\\sin A = \\frac{1}{2}\\cdot ${num(t.b)}\\cdot ${num(t.c)}\\cdot\\sin ${deg(t.A)} \\approx ${num(x.area)}$.`,
    `Bán kính đường tròn ngoại tiếp: $R = \\frac{a}{2\\sin A} \\approx ${num(x.R)}$. Nội tiếp: $r = \\frac{S}{p} \\approx ${num(x.r)}$ với $p = \\frac{a+b+c}{2} = ${num(x.perimeter / 2)}$.`,
  ];
}

function finish(s: number[], g: number[], steps: string[]): Solution {
  const t: Solved = { a: s[0]!, b: s[1]!, c: s[2]!, A: g[0]!, B: g[1]!, C: g[2]! };
  const x = extras(t);
  return { ...t, extras: x, steps: [...steps, ...extraSteps(t, x)] };
}

export function solveTriangle(given: Given): SolveResult {
  const input = read(given);
  if (typeof input === "string") return { ok: false, message: input };
  const { s, g } = input;
  const known = [...s, ...g].filter((v) => v !== undefined).length;
  const sides = s.filter((v) => v !== undefined).length;
  if (known < 3) return { ok: false, message: "Cần nhập đúng ba yếu tố, trong đó có ít nhất một cạnh." };
  if (known > 3) return { ok: false, message: "Chỉ nhập ba yếu tố. Bàn Toán tính phần còn lại để bạn so với số còn thừa." };
  if (sides === 0) return { ok: false, message: "Ba góc chỉ cho hình dạng, chưa cho độ lớn. Cần biết ít nhất một cạnh." };

  // Ba cạnh.
  if (sides === 3) {
    const [a, b, c] = s as number[];
    const sorted = [a!, b!, c!].sort((x, y) => x - y);
    if (sorted[0]! + sorted[1]! <= sorted[2]! * (1 + EPS))
      return { ok: false, message: `Không có tam giác: $${num(sorted[0]!)} + ${num(sorted[1]!)} \\le ${num(sorted[2]!)}$, trái với bất đẳng thức tam giác.` };
    const angles = [0, 1, 2].map((i) => {
      const x = s[i]!, y = s[(i + 1) % 3]!, z = s[(i + 2) % 3]!;
      return acosDeg((y * y + z * z - x * x) / (2 * y * z));
    });
    const steps = [0, 1].map((i) => {
      const L = SIDE[i]!, M = SIDE[(i + 1) % 3]!, N = SIDE[(i + 2) % 3]!;
      return `Định lí côsin: $\\cos ${ANGLE[i]} = \\frac{${M}^2 + ${N}^2 - ${L}^2}{2${M}${N}} = \\frac{${num(s[(i + 1) % 3]! ** 2)} + ${num(s[(i + 2) % 3]! ** 2)} - ${num(s[i]! ** 2)}}{${num(2 * s[(i + 1) % 3]! * s[(i + 2) % 3]!)}}$, nên $${ANGLE[i]} \\approx ${deg(angles[i]!)}$.`;
    });
    angles[2] = 180 - angles[0]! - angles[1]!;
    steps.push(`Tổng ba góc bằng $180^\\circ$: $C = 180^\\circ - A - B \\approx ${deg(angles[2])}$.`);
    return { ok: true, case: "SSS", solutions: [finish(s as number[], angles, steps)] };
  }

  // Hai góc và một cạnh: góc thứ ba rồi định lí sin.
  if (sides === 1) {
    const missing = g.findIndex((v) => v === undefined);
    const sum = g.reduce<number>((acc, v) => acc + (v ?? 0), 0);
    if (sum >= 180 - 1e-9) return { ok: false, message: `Không có tam giác: tổng hai góc đã cho là $${deg(sum)}$, không nhỏ hơn $180^\\circ$.` };
    const angles = g.map((v) => v ?? 180 - sum);
    const k = s.findIndex((v) => v !== undefined);
    const ratio = s[k]! / sin(angles[k]!);
    const sidesOut = angles.map((d, i) => (i === k ? s[k]! : ratio * sin(d)));
    const others = [0, 1, 2].filter((i) => i !== k);
    const steps = [
      `Tổng ba góc bằng $180^\\circ$: $${ANGLE[missing]} = 180^\\circ - ${ANGLE.filter((_, i) => i !== missing).join(" - ")} = ${deg(angles[missing]!)}$.`,
      `Định lí sin: $\\frac{${SIDE[k]}}{\\sin ${ANGLE[k]}} = \\frac{${num(s[k]!)}}{\\sin ${deg(angles[k]!)}} \\approx ${num(ratio)} = 2R$.`,
      ...others.map((i) => `$${SIDE[i]} = 2R\\sin ${ANGLE[i]} \\approx ${num(ratio)}\\cdot\\sin ${deg(angles[i]!)} \\approx ${num(sidesOut[i]!)}$.`),
    ];
    return { ok: true, case: "GCG", solutions: [finish(sidesOut, angles, steps)] };
  }

  // Hai cạnh và một góc.
  const k = g.findIndex((v) => v !== undefined);
  const angle = g[k]!;
  if (s[k] === undefined) {
    // Góc xen giữa hai cạnh đã biết.
    const y = s[(k + 1) % 3]!, z = s[(k + 2) % 3]!;
    const x = Math.sqrt(y * y + z * z - 2 * y * z * cos(angle));
    const sidesOut = [0, 1, 2].map((i) => (i === k ? x : s[i]!));
    const angles = [0, 1, 2].map((i) => {
      if (i === k) return angle;
      const p = sidesOut[i]!, q = sidesOut[(i + 1) % 3]!, r = sidesOut[(i + 2) % 3]!;
      return acosDeg((q * q + r * r - p * p) / (2 * q * r));
    });
    const j = (k + 1) % 3, l = (k + 2) % 3;
    angles[l] = 180 - angle - angles[j]!;
    const M = SIDE[j]!, N = SIDE[l]!;
    const steps = [
      `Định lí côsin: $${SIDE[k]}^2 = ${M}^2 + ${N}^2 - 2${M}${N}\\cos ${ANGLE[k]} = ${num(y * y)} + ${num(z * z)} - ${num(2 * y * z)}\\cos ${deg(angle)}$, nên $${SIDE[k]} \\approx ${num(x)}$.`,
      `Định lí côsin cho góc $${ANGLE[j]}$: $\\cos ${ANGLE[j]} = \\frac{${SIDE[k]}^2 + ${N}^2 - ${M}^2}{2${SIDE[k]}${N}}$, nên $${ANGLE[j]} \\approx ${deg(angles[j]!)}$.`,
      `Tổng ba góc bằng $180^\\circ$: $${ANGLE[l]} \\approx ${deg(angles[l]!)}$.`,
    ];
    return { ok: true, case: "SAS", solutions: [finish(sidesOut, angles, steps)] };
  }

  // Góc không xen giữa: có thể có 0, 1 hoặc 2 tam giác.
  const j = s.findIndex((v, i) => v !== undefined && i !== k);
  const opposite = s[k]!, other = s[j]!;
  const sinJ = (other * sin(angle)) / opposite;
  const first = `Định lí sin: $\\sin ${ANGLE[j]} = \\frac{${SIDE[j]}\\sin ${ANGLE[k]}}{${SIDE[k]}} = \\frac{${num(other)}\\cdot\\sin ${deg(angle)}}{${num(opposite)}} \\approx ${num(sinJ, 4)}$.`;
  if (sinJ > 1 + 1e-12) return { ok: false, message: `Không có tam giác: theo định lí sin, $\\sin ${ANGLE[j]} \\approx ${num(sinJ, 4)} > 1$.` };
  const raw = Math.asin(Math.min(1, sinJ)) / RAD;
  // Khi sin bằng 1 (sai số làm tròn), góc là đúng 90° và chỉ có một tam giác.
  const base = Math.abs(raw - 90) < 1e-5 ? 90 : raw;
  const options = [base, 180 - base].filter((d, i) => (i === 0 || Math.abs(d - base) > 1e-6) && d + angle < 180 - 1e-9);
  if (options.length === 0) return { ok: false, message: `Không có tam giác: góc tìm được cộng với $${deg(angle)}$ không nhỏ hơn $180^\\circ$.` };
  const l = 3 - j - k;
  const solutions = options.map((dj, n) => {
    const angles = [0, 0, 0];
    angles[k] = angle;
    angles[j] = dj;
    angles[l] = 180 - angle - dj;
    const sidesOut = [0, 0, 0];
    sidesOut[k] = opposite;
    sidesOut[j] = other;
    sidesOut[l] = (opposite / sin(angle)) * sin(angles[l]!);
    const label = options.length === 2 ? `Trường hợp ${n + 1}: ` : "";
    return finish(sidesOut, angles, [
      first,
      `${label}$${ANGLE[j]} \\approx ${deg(dj)}$${n === 1 ? ` (góc bù $180^\\circ - ${deg(base)}$)` : ""}, nên $${ANGLE[l]} = 180^\\circ - ${ANGLE[k]} - ${ANGLE[j]} \\approx ${deg(angles[l]!)}$.`,
      `Định lí sin: $${SIDE[l]} = \\frac{${SIDE[k]}\\sin ${ANGLE[l]}}{\\sin ${ANGLE[k]}} \\approx ${num(sidesOut[l]!)}$.`,
    ]);
  });
  return {
    ok: true,
    case: "SSA",
    solutions,
    note: solutions.length === 2 ? "Góc đã cho không xen giữa hai cạnh, nên có hai tam giác khác nhau cùng thỏa đề bài." : undefined,
  };
}

/** Tọa độ ba đỉnh để vẽ: B ở gốc, C trên trục hoành, A phía trên. */
export function vertices(t: Solved): { A: { x: number; y: number }; B: { x: number; y: number }; C: { x: number; y: number } } {
  return { B: { x: 0, y: 0 }, C: { x: t.a, y: 0 }, A: { x: t.c * cos(t.B), y: t.c * sin(t.B) } };
}

/** Bài mẫu hay gặp trong sách giáo khoa, mỗi bài là một trường hợp. */
export const TRIANGLE_PRESETS: { label: string; given: Given }[] = [
  { label: "Ba cạnh 3, 4, 5", given: { a: 5, b: 4, c: 3 } },
  { label: "Hai cạnh và góc xen giữa", given: { b: 5, c: 8, A: 60 } },
  { label: "Một cạnh và hai góc", given: { a: 10, B: 45, C: 75 } },
  { label: "Hai nghiệm (góc không xen giữa)", given: { a: 6, b: 8, A: 40 } },
  { label: "Tam giác đều cạnh 6", given: { a: 6, b: 6, c: 6 } },
];
