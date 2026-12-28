/**
 * Giải tứ giác đặc biệt: hình vuông, hình chữ nhật, hình thoi, hình bình hành, hình thang cân, hình thang
 * và hình thang vuông.
 * Mỗi hình nhận vài số đo quen thuộc, tìm các số đo còn lại, chu vi, diện tích, kèm lời giải
 * từng bước (KaTeX) và tọa độ bốn đỉnh A, B, C, D để vẽ. Góc tính bằng độ.
 */
import type { Pt } from "./plane.ts";
import { num } from "./triangleSolver.ts";

export type QuadKind = "vuong" | "chu-nhat" | "thoi" | "binh-hanh" | "thang-can" | "thang" | "thang-vuong";
export type QuadField = { key: string; vi: string; en: string };
export type QuadSolved = { facts: { label: string; value: number; unit?: string }[]; steps: string[]; points: [Pt, Pt, Pt, Pt] };
export type QuadResult = { ok: true; solved: QuadSolved } | { ok: false; message: string };
export type QuadShape = {
  kind: QuadKind;
  vi: string;
  en: string;
  hint: string;
  fields: QuadField[];
  example: Record<string, number>;
  solve: (v: Record<string, number | undefined>) => QuadResult;
};

const RAD = Math.PI / 180;
const deg = (x: number) => `${num(x)}^\\circ`;
const fail = (message: string): QuadResult => ({ ok: false, message });

function count(v: Record<string, number | undefined>, keys: string[]): number {
  return keys.filter((k) => v[k] !== undefined).length;
}

function checkPositive(v: Record<string, number | undefined>): string | null {
  for (const value of Object.values(v)) {
    if (value !== undefined && !(Number.isFinite(value) && value > 0)) return "Mỗi số đã nhập phải là số dương.";
  }
  return null;
}

/** Hình bình hành ABCD với AB nằm ngang dài a, AD dài b, góc A bằng alpha. */
function parallelogram(a: number, b: number, alpha: number): [Pt, Pt, Pt, Pt] {
  const dx = b * Math.cos(alpha * RAD), dy = b * Math.sin(alpha * RAD);
  return [{ x: 0, y: 0 }, { x: a, y: 0 }, { x: a + dx, y: dy }, { x: dx, y: dy }];
}

const square: QuadShape = {
  kind: "vuong",
  vi: "Hình vuông",
  en: "Square",
  hint: "Nhập cạnh hoặc đường chéo.",
  fields: [
    { key: "a", vi: "Cạnh a", en: "Side a" },
    { key: "d", vi: "Đường chéo d", en: "Diagonal d" },
  ],
  example: { a: 5 },
  solve(v) {
    if (count(v, ["a", "d"]) !== 1) return fail("Nhập đúng một số: cạnh hoặc đường chéo.");
    const steps: string[] = [];
    let a = v.a;
    if (a === undefined) {
      a = v.d! / Math.SQRT2;
      steps.push(`Đường chéo hình vuông bằng cạnh nhân $\\sqrt{2}$, nên $a = \\frac{d}{\\sqrt{2}} = \\frac{${num(v.d!)}}{\\sqrt{2}} \\approx ${num(a)}$.`);
    }
    const d = a * Math.SQRT2;
    if (v.d === undefined) steps.push(`Đường chéo: $d = a\\sqrt{2} \\approx ${num(d)}$ (định lí Pythagore trong tam giác vuông cân).`);
    steps.push(`Chu vi: $P = 4a \\approx ${num(4 * a)}$. Diện tích: $S = a^2 \\approx ${num(a * a)}$ hoặc $S = \\frac{d^2}{2}$.`);
    return {
      ok: true,
      solved: {
        facts: [{ label: "Cạnh", value: a }, { label: "Đường chéo", value: d }, { label: "Chu vi", value: 4 * a }, { label: "Diện tích", value: a * a }],
        steps,
        points: parallelogram(a, a, 90),
      },
    };
  },
};

const rectangle: QuadShape = {
  kind: "chu-nhat",
  vi: "Hình chữ nhật",
  en: "Rectangle",
  hint: "Nhập hai trong ba số: chiều dài, chiều rộng, đường chéo.",
  fields: [
    { key: "a", vi: "Chiều dài a", en: "Length a" },
    { key: "b", vi: "Chiều rộng b", en: "Width b" },
    { key: "d", vi: "Đường chéo d", en: "Diagonal d" },
  ],
  example: { a: 8, d: 10 },
  solve(v) {
    if (count(v, ["a", "b", "d"]) !== 2) return fail("Nhập đúng hai trong ba số: chiều dài, chiều rộng, đường chéo.");
    const steps: string[] = [];
    let { a, b } = v;
    const known = v.d;
    if (known !== undefined) {
      const side = a ?? b!;
      if (side >= known) return fail(`Đường chéo phải dài hơn mỗi cạnh: $d = ${num(known)} \\le ${num(side)}$.`);
      const other = Math.sqrt(known * known - side * side);
      steps.push(`Định lí Pythagore trong tam giác vuông tạo bởi hai cạnh và đường chéo: cạnh còn lại $= \\sqrt{d^2 - ${num(side)}^2} = \\sqrt{${num(known * known)} - ${num(side * side)}} \\approx ${num(other)}$.`);
      if (a === undefined) a = other;
      else b = other;
    }
    const d = known ?? Math.hypot(a!, b!);
    if (known === undefined) steps.push(`Đường chéo: $d = \\sqrt{a^2 + b^2} = \\sqrt{${num(a! * a!)} + ${num(b! * b!)}} \\approx ${num(d)}$.`);
    const P = 2 * (a! + b!), S = a! * b!;
    steps.push(`Chu vi: $P = 2(a + b) \\approx ${num(P)}$. Diện tích: $S = ab \\approx ${num(S)}$.`);
    return {
      ok: true,
      solved: {
        facts: [{ label: "Chiều dài", value: a! }, { label: "Chiều rộng", value: b! }, { label: "Đường chéo", value: d }, { label: "Chu vi", value: P }, { label: "Diện tích", value: S }],
        steps,
        points: parallelogram(a!, b!, 90),
      },
    };
  },
};

const rhombus: QuadShape = {
  kind: "thoi",
  vi: "Hình thoi",
  en: "Rhombus",
  hint: "Nhập hai số: cạnh và góc, cạnh và một đường chéo, hoặc hai đường chéo.",
  fields: [
    { key: "a", vi: "Cạnh a", en: "Side a" },
    { key: "alpha", vi: "Góc A (độ)", en: "Angle A (°)" },
    { key: "d1", vi: "Đường chéo AC", en: "Diagonal AC" },
    { key: "d2", vi: "Đường chéo BD", en: "Diagonal BD" },
  ],
  example: { d1: 8, d2: 6 },
  solve(v) {
    if (count(v, ["a", "alpha", "d1", "d2"]) !== 2) return fail("Nhập đúng hai số.");
    if (v.alpha !== undefined && v.alpha >= 180) return fail("Góc của hình thoi phải nhỏ hơn $180^\\circ$.");
    const steps: string[] = [];
    let { a, alpha, d1, d2 } = v;
    if (alpha !== undefined && a === undefined) {
      // Đường chéo AC nằm trên phân giác góc A, BD nằm trên phân giác góc B.
      a = d1 !== undefined ? d1 / (2 * Math.cos((alpha / 2) * RAD)) : d2! / (2 * Math.sin((alpha / 2) * RAD));
      steps.push(
        d1 !== undefined
          ? `Đường chéo $AC$ là phân giác góc $A$: $AC = 2a\\cos\\frac{A}{2}$, nên $a = \\frac{${num(d1)}}{2\\cos ${deg(alpha / 2)}} \\approx ${num(a)}$.`
          : `Đường chéo $BD$ vuông góc với $AC$ tại trung điểm: $BD = 2a\\sin\\frac{A}{2}$, nên $a = \\frac{${num(d2!)}}{2\\sin ${deg(alpha / 2)}} \\approx ${num(a)}$.`,
      );
      d1 = undefined;
      d2 = undefined;
    }
    if (a !== undefined && alpha !== undefined) {
      // Đường chéo AC đi qua đỉnh A, nên nằm trên phân giác góc A.
      d1 = 2 * a * Math.cos((alpha / 2) * RAD);
      d2 = 2 * a * Math.sin((alpha / 2) * RAD);
      steps.push(`Hai đường chéo vuông góc tại trung điểm và là phân giác các góc: $AC = 2a\\cos\\frac{A}{2} \\approx ${num(d1)}$, $BD = 2a\\sin\\frac{A}{2} \\approx ${num(d2)}$.`);
    } else if (a !== undefined) {
      const known = d1 ?? d2!;
      if (known >= 2 * a) return fail(`Mỗi đường chéo phải ngắn hơn hai lần cạnh: $${num(known)} \\ge ${num(2 * a)}$.`);
      const other = 2 * Math.sqrt(a * a - (known / 2) ** 2);
      steps.push(`Hai đường chéo vuông góc tại trung điểm, nên nửa đường chéo kia $= \\sqrt{a^2 - \\left(\\frac{${num(known)}}{2}\\right)^2}$; đường chéo còn lại $\\approx ${num(other)}$.`);
      if (d1 === undefined) d1 = other;
      else d2 = other;
    } else {
      a = Math.hypot(d1! / 2, d2! / 2);
      steps.push(`Hai đường chéo vuông góc tại trung điểm: $a = \\sqrt{\\left(\\frac{AC}{2}\\right)^2 + \\left(\\frac{BD}{2}\\right)^2} = \\sqrt{${num((d1! / 2) ** 2)} + ${num((d2! / 2) ** 2)}} \\approx ${num(a)}$.`);
    }
    alpha ??= (2 * Math.atan2(d2! / 2, d1! / 2)) / RAD;
    if (v.alpha === undefined) steps.push(`Góc A: $\\tan\\frac{A}{2} = \\frac{BD}{AC}$, nên $A \\approx ${deg(alpha)}$ và $B = 180^\\circ - A \\approx ${deg(180 - alpha)}$.`);
    const S = (d1! * d2!) / 2;
    steps.push(`Chu vi: $P = 4a \\approx ${num(4 * a)}$. Diện tích: $S = \\frac{AC \\cdot BD}{2} \\approx ${num(S)}$.`);
    return {
      ok: true,
      solved: {
        facts: [
          { label: "Cạnh", value: a },
          { label: "Góc A", value: alpha, unit: "°" },
          { label: "Góc B", value: 180 - alpha, unit: "°" },
          { label: "AC", value: d1! },
          { label: "BD", value: d2! },
          { label: "Chu vi", value: 4 * a },
          { label: "Diện tích", value: S },
        ],
        steps,
        points: parallelogram(a, a, alpha),
      },
    };
  },
};

const parallel: QuadShape = {
  kind: "binh-hanh",
  vi: "Hình bình hành",
  en: "Parallelogram",
  hint: "Nhập hai cạnh kề và góc xen giữa.",
  fields: [
    { key: "a", vi: "Cạnh AB", en: "Side AB" },
    { key: "b", vi: "Cạnh AD", en: "Side AD" },
    { key: "alpha", vi: "Góc A (độ)", en: "Angle A (°)" },
  ],
  example: { a: 7, b: 4, alpha: 60 },
  solve(v) {
    if (count(v, ["a", "b", "alpha"]) !== 3) return fail("Nhập đủ hai cạnh kề và góc xen giữa.");
    const { a, b, alpha } = v as { a: number; b: number; alpha: number };
    if (alpha >= 180) return fail("Góc của hình bình hành phải nhỏ hơn $180^\\circ$.");
    const c = Math.cos(alpha * RAD), s = Math.sin(alpha * RAD);
    const bd = Math.sqrt(a * a + b * b - 2 * a * b * c);
    const ac = Math.sqrt(a * a + b * b + 2 * a * b * c);
    const h = b * s, S = a * h;
    return {
      ok: true,
      solved: {
        facts: [
          { label: "Góc B", value: 180 - alpha, unit: "°" },
          { label: "Chiều cao từ D", value: h },
          { label: "AC", value: ac },
          { label: "BD", value: bd },
          { label: "Chu vi", value: 2 * (a + b) },
          { label: "Diện tích", value: S },
        ],
        steps: [
          `Hai góc kề một cạnh bù nhau: $B = 180^\\circ - A = ${deg(180 - alpha)}$.`,
          `Chiều cao hạ từ $D$ xuống $AB$: $h = AD\\sin A = ${num(b)}\\sin ${deg(alpha)} \\approx ${num(h)}$.`,
          `Diện tích: $S = AB\\cdot h \\approx ${num(S)}$.`,
          `Định lí côsin trong tam giác $ABD$: $BD^2 = AB^2 + AD^2 - 2\\cdot AB\\cdot AD\\cos A$, nên $BD \\approx ${num(bd)}$.`,
          `Trong tam giác $ABC$, góc $B$ bù với $A$: $AC^2 = AB^2 + AD^2 + 2\\cdot AB\\cdot AD\\cos A$, nên $AC \\approx ${num(ac)}$.`,
        ],
        points: parallelogram(a, b, alpha),
      },
    };
  },
};

const trapezoid: QuadShape = {
  kind: "thang-can",
  vi: "Hình thang cân",
  en: "Isosceles trapezoid",
  hint: "Nhập đáy lớn, đáy nhỏ và một trong hai: chiều cao hoặc cạnh bên.",
  fields: [
    { key: "a", vi: "Đáy lớn AB", en: "Long base AB" },
    { key: "b", vi: "Đáy nhỏ CD", en: "Short base CD" },
    { key: "h", vi: "Chiều cao h", en: "Height h" },
    { key: "c", vi: "Cạnh bên", en: "Leg" },
  ],
  example: { a: 10, b: 4, h: 4 },
  solve(v) {
    if (v.a === undefined || v.b === undefined || count(v, ["h", "c"]) !== 1) return fail("Nhập đáy lớn, đáy nhỏ và đúng một trong hai: chiều cao hoặc cạnh bên.");
    const { a, b } = v as { a: number; b: number };
    if (b >= a) return fail("Đáy nhỏ phải ngắn hơn đáy lớn.");
    const x = (a - b) / 2;
    const steps = [`Hạ hai đường cao từ $C$ và $D$: mỗi phần thừa ở đáy lớn dài $\\frac{AB - CD}{2} = ${num(x)}$.`];
    let h = v.h, c = v.c;
    if (h === undefined) {
      if (c! <= x) return fail(`Cạnh bên phải dài hơn phần thừa $${num(x)}$ ở đáy lớn.`);
      h = Math.sqrt(c! * c! - x * x);
      steps.push(`Định lí Pythagore: $h = \\sqrt{c^2 - ${num(x)}^2} \\approx ${num(h)}$.`);
    } else {
      c = Math.hypot(h, x);
      steps.push(`Định lí Pythagore: cạnh bên $= \\sqrt{h^2 + ${num(x)}^2} \\approx ${num(c)}$.`);
    }
    const angle = Math.atan2(h, x) / RAD;
    const diag = Math.hypot(h, (a + b) / 2);
    const S = ((a + b) * h) / 2;
    steps.push(
      `Góc ở đáy lớn: $\\tan A = \\frac{h}{${num(x)}}$, nên $A = B \\approx ${deg(angle)}$; góc ở đáy nhỏ $\\approx ${deg(180 - angle)}$.`,
      `Đường chéo: $AC = BD = \\sqrt{h^2 + \\left(\\frac{AB + CD}{2}\\right)^2} \\approx ${num(diag)}$.`,
      `Diện tích: $S = \\frac{(AB + CD)h}{2} \\approx ${num(S)}$. Chu vi: $P = AB + CD + 2c \\approx ${num(a + b + 2 * c!)}$.`,
    );
    return {
      ok: true,
      solved: {
        facts: [
          { label: "Chiều cao", value: h },
          { label: "Cạnh bên", value: c! },
          { label: "Góc A", value: angle, unit: "°" },
          { label: "Đường chéo", value: diag },
          { label: "Chu vi", value: a + b + 2 * c! },
          { label: "Diện tích", value: S },
        ],
        steps,
        points: [{ x: 0, y: 0 }, { x: a, y: 0 }, { x: a - x, y: h }, { x: x, y: h }],
      },
    };
  },
};

/** Các số đo chung của hình thang ABCD (AB ∥ CD) khi đã biết tọa độ bốn đỉnh. */
function trapezoidFacts(a: number, b: number, h: number, D: Pt, C: Pt, steps: string[]): QuadResult {
  const A = { x: 0, y: 0 }, B = { x: a, y: 0 };
  const AD = Math.hypot(D.x, D.y), BC = Math.hypot(C.x - a, C.y);
  const angA = Math.atan2(h, D.x) / RAD, angB = Math.atan2(h, a - C.x) / RAD;
  const AC = Math.hypot(C.x, C.y), BD = Math.hypot(D.x - a, D.y);
  const S = ((a + b) * h) / 2;
  steps.push(
    `Góc ở đáy: $\\widehat{A} \\approx ${deg(angA)}$, $\\widehat{B} \\approx ${deg(angB)}$; hai góc kề một cạnh bên bù nhau nên $\\widehat{D} \\approx ${deg(180 - angA)}$, $\\widehat{C} \\approx ${deg(180 - angB)}$.`,
    `Đường chéo: $AC \\approx ${num(AC)}$, $BD \\approx ${num(BD)}$. Đường trung bình: $\\frac{AB + CD}{2} = ${num((a + b) / 2)}$.`,
    `Diện tích: $S = \\frac{(AB + CD)h}{2} = \\frac{(${num(a)} + ${num(b)})\\cdot ${num(h)}}{2} \\approx ${num(S)}$. Chu vi: $P \\approx ${num(a + b + AD + BC)}$.`,
  );
  return {
    ok: true,
    solved: {
      facts: [
        { label: "Chiều cao", value: h },
        { label: "AD", value: AD },
        { label: "BC", value: BC },
        { label: "Góc A", value: angA, unit: "°" },
        { label: "Góc B", value: angB, unit: "°" },
        { label: "AC", value: AC },
        { label: "BD", value: BD },
        { label: "Đường trung bình", value: (a + b) / 2 },
        { label: "Chu vi", value: a + b + AD + BC },
        { label: "Diện tích", value: S },
      ],
      steps,
      points: [A, B, C, D],
    },
  };
}

const anyTrapezoid: QuadShape = {
  kind: "thang",
  vi: "Hình thang",
  en: "Trapezoid",
  hint: "AB ∥ CD, AB là đáy lớn. Nhập hai đáy và hai trong bốn số đo: chiều cao, cạnh bên AD, cạnh bên BC, góc A.",
  fields: [
    { key: "a", vi: "Đáy lớn AB", en: "Long base AB" },
    { key: "b", vi: "Đáy nhỏ CD", en: "Short base CD" },
    { key: "h", vi: "Chiều cao h", en: "Height h" },
    { key: "c", vi: "Cạnh bên AD", en: "Leg AD" },
    { key: "d", vi: "Cạnh bên BC", en: "Leg BC" },
    { key: "alpha", vi: "Góc A (độ)", en: "Angle A (°)" },
  ],
  example: { a: 12, b: 5, c: 5, d: 6 },
  solve(v) {
    if (v.a === undefined || v.b === undefined || count(v, ["h", "c", "d", "alpha"]) !== 2) {
      return fail("Nhập hai đáy và đúng hai trong bốn số đo: chiều cao, cạnh bên $AD$, cạnh bên $BC$, góc $A$.");
    }
    const { a, b } = v as { a: number; b: number };
    if (b >= a) return fail("Đáy nhỏ phải ngắn hơn đáy lớn.");
    const e = a - b;
    // D = (x, h), C = (a − y, h) với x + y = a − b; x âm khi góc A tù.
    let x: number, h: number;
    const steps = [`Hạ $DH \\perp AB$, $CK \\perp AB$. Đặt $AH = x$, $KB = y$ thì $x + y = AB - CD = ${num(e)}$ và $DH = CK = h$.`];
    if (v.c !== undefined && v.d !== undefined) {
      const c = v.c, d = v.d;
      x = (e + (c * c - d * d) / e) / 2;
      h = Math.sqrt(c * c - x * x);
      if (!(c * c - x * x > 1e-12)) return fail(`Không có hình thang với hai cạnh bên $${num(c)}$ và $${num(d)}$: tam giác tạo bởi hai cạnh bên và đoạn $${num(e)}$ không tồn tại.`);
      steps.push(`$h^2 = AD^2 - x^2 = BC^2 - y^2$, nên $x - y = \\frac{AD^2 - BC^2}{x + y} = ${num((c * c - d * d) / e)}$, suy ra $x = ${num(x)}$, $y = ${num(e - x)}$.`,
        `Định lí Pythagore: $h = \\sqrt{AD^2 - x^2} \\approx ${num(h)}$.`);
    } else if (v.h !== undefined && v.alpha !== undefined) {
      if (v.alpha >= 180) return fail("Góc $A$ phải nhỏ hơn $180^\\circ$.");
      h = v.h; x = h / Math.tan(v.alpha * RAD);
      steps.push(`Tam giác vuông $AHD$: $x = \\frac{h}{\\tan A} = ${num(x)}$${v.alpha > 90 ? " (âm vì góc A tù, H nằm ngoài đoạn AB)" : ""}.`);
    } else if (v.c !== undefined && v.alpha !== undefined) {
      if (v.alpha >= 180) return fail("Góc $A$ phải nhỏ hơn $180^\\circ$.");
      x = v.c * Math.cos(v.alpha * RAD); h = v.c * Math.sin(v.alpha * RAD);
      steps.push(`Tam giác vuông $AHD$: $h = AD\\sin A \\approx ${num(h)}$, $x = AD\\cos A \\approx ${num(x)}$.`);
    } else if (v.h !== undefined && (v.c !== undefined || v.d !== undefined)) {
      h = v.h;
      const leg = (v.c ?? v.d)!;
      if (leg <= h) return fail("Cạnh bên phải dài hơn chiều cao.");
      const p = Math.sqrt(leg * leg - h * h);
      x = v.c !== undefined ? p : e - p;
      steps.push(`Định lí Pythagore: $${v.c !== undefined ? "x" : "y"} = \\sqrt{${v.c !== undefined ? "AD" : "BC"}^2 - h^2} \\approx ${num(p)}$ (xem góc ${v.c !== undefined ? "A" : "B"} nhọn).`);
    } else {
      return fail("Với cạnh bên $BC$ và góc $A$, hãy nhập thêm chiều cao hoặc cạnh bên $AD$ thay cho một trong hai.");
    }
    const y = e - x;
    if (!(h > 0)) return fail("Chiều cao phải dương.");
    if (v.c === undefined || v.d === undefined) steps.push(`Định lí Pythagore: $AD = \\sqrt{x^2 + h^2} \\approx ${num(Math.hypot(x, h))}$, $BC = \\sqrt{y^2 + h^2} \\approx ${num(Math.hypot(y, h))}$.`);
    return trapezoidFacts(a, b, h, { x, y: h }, { x: a - y, y: h }, steps);
  },
};

const rightTrapezoid: QuadShape = {
  kind: "thang-vuong",
  vi: "Hình thang vuông",
  en: "Right trapezoid",
  hint: "Vuông tại A và D, AB ∥ CD, AB là đáy lớn. Nhập hai đáy và một trong hai: chiều cao AD hoặc cạnh bên BC.",
  fields: [
    { key: "a", vi: "Đáy lớn AB", en: "Long base AB" },
    { key: "b", vi: "Đáy nhỏ CD", en: "Short base CD" },
    { key: "h", vi: "Chiều cao AD", en: "Height AD" },
    { key: "c", vi: "Cạnh bên BC", en: "Slanted leg BC" },
  ],
  example: { a: 9, b: 5, h: 3 },
  solve(v) {
    if (v.a === undefined || v.b === undefined || count(v, ["h", "c"]) !== 1) return fail("Nhập hai đáy và đúng một trong hai: chiều cao $AD$ hoặc cạnh bên $BC$.");
    const { a, b } = v as { a: number; b: number };
    if (b >= a) return fail("Đáy nhỏ phải ngắn hơn đáy lớn.");
    const e = a - b;
    const steps = [`Hạ $CK \\perp AB$: $ADCK$ là hình chữ nhật nên $AK = CD$, $KB = AB - CD = ${num(e)}$ và $CK = AD$.`];
    let h = v.h;
    if (h === undefined) {
      if (v.c! <= e) return fail(`Cạnh bên $BC$ phải dài hơn $KB = ${num(e)}$.`);
      h = Math.sqrt(v.c! * v.c! - e * e);
      steps.push(`Định lí Pythagore trong tam giác vuông $CKB$: $AD = CK = \\sqrt{BC^2 - KB^2} \\approx ${num(h)}$.`);
    } else {
      steps.push(`Định lí Pythagore trong tam giác vuông $CKB$: $BC = \\sqrt{h^2 + KB^2} \\approx ${num(Math.hypot(h, e))}$.`);
    }
    return trapezoidFacts(a, b, h, { x: 0, y: h }, { x: b, y: h }, steps);
  },
};

export const QUAD_SHAPES: QuadShape[] = [square, rectangle, rhombus, parallel, trapezoid, anyTrapezoid, rightTrapezoid];

export function solveQuad(kind: QuadKind, values: Record<string, number | undefined>): QuadResult {
  const shape = QUAD_SHAPES.find((s) => s.kind === kind);
  if (!shape) return fail("Chưa có hình này.");
  const bad = checkPositive(values);
  if (bad) return fail(bad);
  return shape.solve(values);
}
