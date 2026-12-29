/**
 * Tam giác vuông và hệ thức lượng (Toán 8–9): tam giác $ABC$ vuông tại $A$, đường cao $AH$.
 * Từ hai yếu tố đã biết (ít nhất một độ dài) trong $BC, AC, AB, AH, BH, CH$ và góc $B$ hoặc $C$,
 * tìm mọi yếu tố còn lại, tỉ số lượng giác của góc nhọn, kèm lời giải từng bước bằng KaTeX.
 * Quy ước như sách giáo khoa: $a = BC$, $b = AC$, $c = AB$, $h = AH$, $c' = BH$, $b' = CH$.
 */
import { num } from "./triangleSolver.ts";
import { eq, value } from "./exactForm.ts";

export const RIGHT_KEYS = ["a", "b", "c", "h", "p", "q", "B", "C"] as const;
export type RightKey = (typeof RIGHT_KEYS)[number];
export type RightGiven = Partial<Record<RightKey, number>>;
export type RightSolved = {
  a: number; b: number; c: number; h: number; p: number; q: number; B: number; C: number;
  area: number; perimeter: number; R: number; r: number;
  steps: string[];
};
export type RightResult = { ok: true; solutions: RightSolved[] } | { ok: false; message: string };

/** Tên in trên hình và trong lời giải. */
export const RIGHT_NAMES: Record<RightKey, string> = {
  a: "BC", b: "AC", c: "AB", h: "AH", p: "BH", q: "CH", B: "\\widehat{B}", C: "\\widehat{C}",
};

const RAD = Math.PI / 180;
const fail = (message: string): RightResult => ({ ok: false, message });
const sq = (x: number) => x * x;
const deg = (x: number) => `${num(x)}^\\circ`;

/** Bước tìm $BC, AC, AB$ từ hai dữ kiện; trả về một hoặc hai bộ ba (khi cho $BC$ và $AH$). */
type Triple = { a: number; b: number; c: number; steps: string[] };

function fromAngle(B: number, key: Exclude<RightKey, "B" | "C">, L: number): Triple | string {
  const s = Math.sin(B * RAD), c = Math.cos(B * RAD);
  const f: Record<typeof key, [number, string]> = {
    a: [1, ""],
    b: [s, `$AC = BC\\sin B$ nên $BC = \\frac{AC}{\\sin ${deg(B)}}$`],
    c: [c, `$AB = BC\\cos B$ nên $BC = \\frac{AB}{\\cos ${deg(B)}}$`],
    h: [s * c, `$AH = AB\\sin B = BC\\sin B\\cos B$ nên $BC = \\frac{AH}{\\sin ${deg(B)}\\cos ${deg(B)}}$`],
    p: [c * c, `$BH = AB\\cos B = BC\\cos^2 B$ nên $BC = \\frac{BH}{\\cos^2 ${deg(B)}}$`],
    q: [s * s, `$CH = AC\\sin B = BC\\sin^2 B$ nên $BC = \\frac{CH}{\\sin^2 ${deg(B)}}$`],
  };
  const [k, why] = f[key];
  const a = L / k;
  const steps: string[] = [];
  if (key !== "a") steps.push(`${why} $${eq(a)}$.`);
  steps.push(
    `$AC = BC\\sin B = ${value(a)}\\cdot\\sin ${deg(B)} ${eq(a * s)}$, $AB = BC\\cos B ${eq(a * c)}$.`,
  );
  return { a, b: a * s, c: a * c, steps };
}

function fromLengths(x: RightGiven): Triple[] | string {
  const { a, b, c, h, p, q } = x;
  const one = (t: Triple): Triple[] => [t];
  if (b !== undefined && c !== undefined) {
    const A = Math.sqrt(sq(b) + sq(c));
    return one({ a: A, b, c, steps: [`Định lí Pythagore: $BC^2 = AB^2 + AC^2 = ${num(sq(c))} + ${num(sq(b))}$, nên $BC ${eq(A)}$.`] });
  }
  if (a !== undefined && (b !== undefined || c !== undefined)) {
    const leg = (b ?? c)!, name = b !== undefined ? "AC" : "AB", other = b !== undefined ? "AB" : "AC";
    if (leg >= a) return `Cạnh góc vuông phải ngắn hơn cạnh huyền: $${name} = ${num(leg)} \\ge BC = ${num(a)}$.`;
    const o = Math.sqrt(sq(a) - sq(leg));
    const steps = [`Định lí Pythagore: $${other}^2 = BC^2 - ${name}^2 = ${num(sq(a))} - ${num(sq(leg))}$, nên $${other} ${eq(o)}$.`];
    return one(b !== undefined ? { a, b, c: o, steps } : { a, b: o, c: leg, steps });
  }
  if (a !== undefined && h !== undefined) {
    if (h > a / 2 * (1 + 1e-12)) return `Đường cao ứng với cạnh huyền không vượt quá nửa cạnh huyền (trung tuyến $AM = \\frac{BC}{2}$): $AH = ${num(h)} > ${num(a / 2)}$.`;
    const d = Math.sqrt(Math.max(0, sq(a) - 4 * sq(h)));
    const big = (a + d) / 2, small = (a - d) / 2;
    const steps = [
      `$BH + CH = BC = ${value(a)}$ và $BH\\cdot CH = AH^2 = ${value(sq(h))}$, nên $BH$, $CH$ là hai nghiệm của $t^2 - ${value(a)}t + ${value(sq(h))} = 0$: $t ${eq(big)}$ hoặc $t ${eq(small)}$.`,
    ];
    const make = (P: number, Q: number, note: string): Triple => ({
      a, b: Math.sqrt(a * Q), c: Math.sqrt(a * P),
      steps: [...steps, `${note}$AB^2 = BC\\cdot BH$, $AC^2 = BC\\cdot CH$ cho $AB ${eq(Math.sqrt(a * P))}$, $AC ${eq(Math.sqrt(a * Q))}$.`],
    });
    if (d < 1e-9) return one(make(a / 2, a / 2, "Hai nghiệm bằng nhau: tam giác vuông cân, $H$ là trung điểm $BC$. "));
    return [make(big, small, `Chọn $BH ${eq(big)}$, $CH ${eq(small)}$. `), make(small, big, `Chọn $BH ${eq(small)}$, $CH ${eq(big)}$. `)];
  }
  if (a !== undefined && (p !== undefined || q !== undefined)) {
    const proj = (p ?? q)!, near = p !== undefined ? "BH" : "CH", leg = p !== undefined ? "AB" : "AC";
    if (proj >= a) return `Hình chiếu phải ngắn hơn cạnh huyền: $${near} = ${num(proj)} \\ge BC = ${num(a)}$.`;
    const L = Math.sqrt(a * proj), O = Math.sqrt(sq(a) - a * proj);
    const otherLeg = leg === "AB" ? "AC" : "AB";
    const steps = [
      `Hệ thức $${leg}^2 = BC\\cdot ${near} = ${value(a)}\\cdot ${value(proj)}$, nên $${leg} ${eq(L)}$.`,
      `Định lí Pythagore: $${otherLeg} = \\sqrt{BC^2 - ${leg}^2} ${eq(O)}$.`,
    ];
    return one(p !== undefined ? { a, b: O, c: L, steps } : { a, b: L, c: O, steps });
  }
  if (h !== undefined && (b !== undefined || c !== undefined)) {
    const leg = (b ?? c)!, name = b !== undefined ? "AC" : "AB", proj = b !== undefined ? "CH" : "BH";
    if (h >= leg) return `Đường cao $AH$ phải ngắn hơn cạnh góc vuông $${name}$: $${num(h)} \\ge ${num(leg)}$.`;
    const P = Math.sqrt(sq(leg) - sq(h)), A = sq(leg) / P;
    const O = Math.sqrt(sq(A) - sq(leg));
    const steps = [
      `Tam giác vuông $AH${proj[0]}$: $${proj} = \\sqrt{${name}^2 - AH^2} = \\sqrt{${num(sq(leg))} - ${num(sq(h))}} ${eq(P)}$.`,
      `Hệ thức $${name}^2 = BC\\cdot ${proj}$, nên $BC = \\frac{${name}^2}{${proj}} ${eq(A)}$.`,
      `Định lí Pythagore: $${b !== undefined ? "AB" : "AC"} = \\sqrt{BC^2 - ${name}^2} ${eq(O)}$.`,
    ];
    return one(b !== undefined ? { a: A, b: leg, c: O, steps } : { a: A, b: O, c: leg, steps });
  }
  if ((b !== undefined && q !== undefined) || (c !== undefined && p !== undefined)) {
    const leg = (b ?? c)!, proj = (q ?? p)!, name = b !== undefined ? "AC" : "AB", pn = b !== undefined ? "CH" : "BH";
    if (proj >= leg) return `Hình chiếu phải ngắn hơn cạnh góc vuông: $${pn} = ${num(proj)} \\ge ${name} = ${num(leg)}$.`;
    const A = sq(leg) / proj, O = Math.sqrt(sq(A) - sq(leg));
    const steps = [`Hệ thức $${name}^2 = BC\\cdot ${pn}$, nên $BC = \\frac{${name}^2}{${pn}} = \\frac{${value(sq(leg))}}{${value(proj)}} ${eq(A)}$.`,
      `Định lí Pythagore: $${b !== undefined ? "AB" : "AC"} = \\sqrt{BC^2 - ${name}^2} ${eq(O)}$.`];
    return one(b !== undefined ? { a: A, b: leg, c: O, steps } : { a: A, b: O, c: leg, steps });
  }
  if ((b !== undefined && p !== undefined) || (c !== undefined && q !== undefined)) {
    // b² = a(a − p): a² − p·a − b² = 0
    const leg = (b ?? c)!, proj = (p ?? q)!, name = b !== undefined ? "AC" : "AB", near = b !== undefined ? "CH" : "BH";
    const A = (proj + Math.sqrt(sq(proj) + 4 * sq(leg))) / 2, O = Math.sqrt(sq(A) - sq(leg));
    const steps = [`Đặt $BC = x$, thì $${near} = x - ${value(proj)}$. Hệ thức $${name}^2 = BC\\cdot ${near}$ cho $x^2 - ${value(proj)}x - ${value(sq(leg))} = 0$.`,
      `Nghiệm dương: $BC = \\frac{${value(proj)} + \\sqrt{${value(sq(proj))} + 4\\cdot ${value(sq(leg))}}}{2} ${eq(A)}$ (bỏ nghiệm âm).`,
      `Định lí Pythagore: $${b !== undefined ? "AB" : "AC"} = \\sqrt{BC^2 - ${name}^2} ${eq(O)}$.`];
    return one(b !== undefined ? { a: A, b: leg, c: O, steps } : { a: A, b: O, c: leg, steps });
  }
  if (h !== undefined && (p !== undefined || q !== undefined)) {
    const proj = (p ?? q)!, name = p !== undefined ? "BH" : "CH", other = p !== undefined ? "CH" : "BH";
    const O = sq(h) / proj, A = proj + O;
    const P = p !== undefined ? proj : O, Q = p !== undefined ? O : proj;
    return one({ a: A, b: Math.sqrt(A * Q), c: Math.sqrt(A * P), steps: [
      `Hệ thức $AH^2 = BH\\cdot CH$, nên $${other} = \\frac{AH^2}{${name}} = \\frac{${value(sq(h))}}{${value(proj)}} ${eq(O)}$.`,
      `$BC = BH + CH ${eq(A)}$; $AB = \\sqrt{BC\\cdot BH} ${eq(Math.sqrt(A * P))}$, $AC = \\sqrt{BC\\cdot CH} ${eq(Math.sqrt(A * Q))}$.`,
    ] });
  }
  if (p !== undefined && q !== undefined) {
    const A = p + q;
    return one({ a: A, b: Math.sqrt(A * q), c: Math.sqrt(A * p), steps: [
      `$BC = BH + CH = ${value(p)} + ${value(q)} ${eq(A)}$, và $AH = \\sqrt{BH\\cdot CH} ${eq(Math.sqrt(p * q))}$.`,
      `$AB = \\sqrt{BC\\cdot BH} ${eq(Math.sqrt(A * p))}$, $AC = \\sqrt{BC\\cdot CH} ${eq(Math.sqrt(A * q))}$.`,
    ] });
  }
  return "Chưa đủ dữ kiện.";
}

function finish(t: Triple, given: RightGiven): RightSolved {
  const { a, b, c } = t;
  const h = (b * c) / a, p = sq(c) / a, q = sq(b) / a;
  const B = Math.atan2(b, c) / RAD, C = 90 - B;
  const steps = [...t.steps];
  const rest: string[] = [];
  if (given.h === undefined) rest.push(`$AH = \\frac{AB\\cdot AC}{BC} ${eq(h)}$`);
  if (given.p === undefined) rest.push(`$BH = \\frac{AB^2}{BC} ${eq(p)}$`);
  if (given.q === undefined) rest.push(`$CH = \\frac{AC^2}{BC} ${eq(q)}$`);
  if (rest.length) steps.push(`Hệ thức lượng trong tam giác vuông: ${rest.join(", ")}.`);
  steps.push(
    `Tỉ số lượng giác của góc $B$: $\\sin B = \\frac{AC}{BC} ${eq(b / a)}$, $\\cos B = \\frac{AB}{BC} ${eq(c / a)}$, $\\tan B = \\frac{AC}{AB} ${eq(b / c)}$, $\\cot B = \\frac{AB}{AC} ${eq(c / b)}$.`,
    given.B !== undefined || given.C !== undefined
      ? `$\\widehat{B} = ${deg(B)}$, $\\widehat{C} = 90^\\circ - \\widehat{B} = ${deg(C)}$.`
      : `$\\widehat{B} \\approx ${deg(B)}$ (vì $\\tan B ${eq(b / c)}$), $\\widehat{C} = 90^\\circ - \\widehat{B} \\approx ${deg(C)}$. Hai góc phụ nhau nên $\\sin C = \\cos B$, $\\tan C = \\cot B$.`,
    `Diện tích $S = \\frac{1}{2}AB\\cdot AC ${eq((b * c) / 2)}$; trung tuyến $AM = R = \\frac{BC}{2} ${eq(a / 2)}$; bán kính nội tiếp $r = \\frac{AB + AC - BC}{2} ${eq((b + c - a) / 2)}$.`,
    `Kiểm tra: $\\frac{1}{AH^2} = \\frac{1}{AB^2} + \\frac{1}{AC^2}$ và $BC\\cdot AH = AB\\cdot AC ${eq(b * c)}$ đều đúng.`,
  );
  return { a, b, c, h, p, q, B, C, area: (b * c) / 2, perimeter: a + b + c, R: a / 2, r: (b + c - a) / 2, steps };
}

export function solveRight(given: RightGiven): RightResult {
  const keys = RIGHT_KEYS.filter((k) => given[k] !== undefined);
  for (const k of keys) {
    const v = given[k]!;
    if (!Number.isFinite(v) || v <= 0) return fail("Mỗi số đã nhập phải là số dương.");
  }
  if (keys.length !== 2) return fail("Cần nhập đúng hai yếu tố, trong đó có ít nhất một độ dài.");
  const angle = given.B ?? (given.C !== undefined ? 90 - given.C : undefined);
  if (given.B !== undefined && given.C !== undefined) return fail("Hai góc nhọn luôn phụ nhau nên chưa cho biết độ dài nào. Hãy nhập thêm một độ dài thay cho một góc.");
  let triples: Triple[];
  if (angle !== undefined) {
    if (angle <= 0 || angle >= 90) return fail("Góc nhọn phải nằm giữa $0^\\circ$ và $90^\\circ$.");
    const key = keys.find((k) => k !== "B" && k !== "C") as Exclude<RightKey, "B" | "C">;
    const t = fromAngle(angle, key, given[key]!);
    if (typeof t === "string") return fail(t);
    if (given.C !== undefined) t.steps.unshift(`$\\widehat{B} = 90^\\circ - \\widehat{C} = ${deg(angle)}$.`);
    triples = [t];
  } else {
    const t = fromLengths(given);
    if (typeof t === "string") return fail(t);
    triples = t;
  }
  return { ok: true, solutions: triples.map((t) => finish(t, given)) };
}

export const RIGHT_PRESETS: { label: string; given: RightGiven }[] = [
  { label: "Hai cạnh góc vuông 6 và 8", given: { c: 6, b: 8 } },
  { label: "Hai hình chiếu 4 và 9", given: { p: 4, q: 9 } },
  { label: "AB = 6, BH = 3,6", given: { c: 6, p: 3.6 } },
  { label: "Cạnh huyền 10, góc B 30°", given: { a: 10, B: 30 } },
  { label: "Cạnh huyền 25, đường cao 12", given: { a: 25, h: 12 } },
];
