/**
 * Đa giác đều $n$ cạnh (Toán 9): từ số cạnh $n$ và một trong năm đại lượng cạnh $a$, bán kính
 * đường tròn ngoại tiếp $R$, bán kính đường tròn nội tiếp $r$, chu vi $P$, diện tích $S$, tìm mọi
 * đại lượng còn lại cùng các góc và số đường chéo, kèm lời giải KaTeX.
 * Mọi công thức đều đi qua tam giác cân $OAB$ (tâm $O$, một cạnh $AB$, trung điểm $M$ của $AB$).
 */
import { num } from "./triangleSolver.ts";
import { eq, value } from "./exactForm.ts";

export const POLY_KEYS = ["a", "R", "r", "P", "S"] as const;
export type PolyKey = (typeof POLY_KEYS)[number];
export type PolyGiven = { n?: number } & Partial<Record<PolyKey, number>>;
export type PolySolved = {
  n: number; a: number; R: number; r: number; P: number; S: number;
  central: number; interior: number; angleSum: number; diagonals: number;
  steps: string[];
};
export type PolyResult = { ok: true; solved: PolySolved } | { ok: false; message: string };

const deg = (x: number) => `${num(x)}^\\circ`;
const fail = (message: string): PolyResult => ({ ok: false, message });

/** Giá trị đúng của $\sin$, $\cos$ của $\frac{180^\circ}{n}$ khi sách có bảng: n = 3, 4, 6. */
const TRIG: Record<number, [string, string]> = {
  3: ["\\frac{\\sqrt3}{2}", "\\frac{1}{2}"],
  4: ["\\frac{\\sqrt2}{2}", "\\frac{\\sqrt2}{2}"],
  6: ["\\frac{1}{2}", "\\frac{\\sqrt3}{2}"],
};

export function solvePolygon(given: PolyGiven): PolyResult {
  const n = given.n;
  if (n === undefined) return fail("Nhập số cạnh $n$ của đa giác đều.");
  if (!Number.isInteger(n) || n < 3 || n > 100) return fail("Số cạnh $n$ phải là số nguyên từ $3$ đến $100$.");
  const keys = POLY_KEYS.filter((k) => given[k] !== undefined);
  for (const k of keys) if (!(given[k]! > 0) || !Number.isFinite(given[k]!)) return fail("Mỗi số đã nhập phải là số dương.");
  if (keys.length !== 1) return fail("Ngoài số cạnh $n$, nhập đúng một trong năm đại lượng $a$, $R$, $r$, $P$, $S$.");
  const half = Math.PI / n, s = Math.sin(half), c = Math.cos(half);
  const steps: string[] = [];
  const central = 360 / n, interior = ((n - 2) * 180) / n;
  const sinT = TRIG[n]?.[0] ?? `\\sin ${deg(180 / n)}`, cosT = TRIG[n]?.[1] ?? `\\cos ${deg(180 / n)}`;
  steps.push(
    `Gọi $O$ là tâm, $AB$ là một cạnh, $M$ là trung điểm $AB$. Góc ở tâm $\\widehat{AOB} = \\frac{360^\\circ}{${n}} = ${deg(central)}$, nên $\\widehat{AOM} = ${deg(180 / n)}$.`,
    `Trong tam giác vuông $OMA$: $AM = \\frac{a}{2} = R\\sin ${deg(180 / n)}$ và $OM = r = R\\cos ${deg(180 / n)}$${TRIG[n] ? `, với $\\sin ${deg(180 / n)} = ${sinT}$, $\\cos ${deg(180 / n)} = ${cosT}$` : ""}.`,
  );
  let R: number;
  const key = keys[0]!, x = given[key]!;
  switch (key) {
    case "R": R = x; break;
    case "a": R = x / (2 * s); steps.push(`Từ $a = 2R\\sin ${deg(180 / n)}$: $R = \\frac{${value(x)}}{2\\cdot ${sinT}} ${eq(R)}$.`); break;
    case "r": R = x / c; steps.push(`Từ $r = R\\cos ${deg(180 / n)}$: $R = \\frac{${value(x)}}{${cosT}} ${eq(R)}$.`); break;
    case "P": R = x / n / (2 * s); steps.push(`Cạnh $a = \\frac{P}{n} = \\frac{${value(x)}}{${n}} ${eq(x / n)}$, nên $R = \\frac{a}{2\\sin ${deg(180 / n)}} ${eq(R)}$.`); break;
    case "S": R = Math.sqrt((2 * x) / (n * Math.sin(2 * half))); steps.push(`Đa giác chia thành $${n}$ tam giác cân bằng nhau: $S = ${n}\\cdot \\frac{1}{2}R^2\\sin ${deg(central)}$, nên $R = \\sqrt{\\frac{2S}{${n}\\sin ${deg(central)}}} ${eq(R)}$.`); break;
  }
  const a = 2 * R * s, r = R * c, P = n * a, S = (n * a * r) / 2;
  const out: string[] = [];
  if (key !== "a" && key !== "P") out.push(`$a = 2R\\sin ${deg(180 / n)} ${eq(a)}$`);
  if (key !== "r") out.push(`$r = R\\cos ${deg(180 / n)} ${eq(r)}$`);
  if (key !== "P") out.push(`chu vi $P = ${n}a ${eq(P)}$`);
  if (key !== "S") out.push(`diện tích $S = \\frac{1}{2}P\\cdot r ${eq(S)}$`);
  if (key !== "R") out.push(`bán kính ngoại tiếp $R ${eq(R)}$`);
  steps.push(`Từ đó ${out.join(", ")}.`);
  steps.push(
    `Mỗi góc trong bằng $\\frac{(n - 2)\\cdot 180^\\circ}{n} = \\frac{${n - 2}\\cdot 180^\\circ}{${n}} = ${deg(interior)}$; tổng các góc trong là $${(n - 2) * 180}^\\circ$; số đường chéo $\\frac{n(n - 3)}{2} = ${(n * (n - 3)) / 2}$.`,
  );
  return {
    ok: true,
    solved: { n, a, R, r, P, S, central, interior, angleSum: (n - 2) * 180, diagonals: (n * (n - 3)) / 2, steps },
  };
}

export const POLY_PRESETS: { label: string; given: PolyGiven }[] = [
  { label: "Lục giác đều cạnh 6", given: { n: 6, a: 6 } },
  { label: "Tam giác đều, R = 4", given: { n: 3, R: 4 } },
  { label: "Hình vuông, r = 5", given: { n: 4, r: 5 } },
  { label: "Ngũ giác đều, chu vi 20", given: { n: 5, P: 20 } },
  { label: "Bát giác đều, S = 100", given: { n: 8, S: 100 } },
];
