/**
 * Giải bài về dây cung, cung và hình quạt: từ hai đại lượng đã biết trong bốn đại lượng
 * bán kính R, góc ở tâm α, dây AB và khoảng cách d từ tâm đến dây, tìm phần còn lại cùng độ dài cung,
 * diện tích hình quạt và hình viên phân. Góc tính bằng độ; cung là cung AB chắn góc ở tâm α.
 */
import { num } from "./triangleSolver.ts";

export type CircleGiven = { R?: number; alpha?: number; chord?: number; d?: number };
export type CircleSolved = {
  R: number;
  alpha: number;
  chord: number;
  /** Khoảng cách có dấu: âm khi góc ở tâm lớn hơn 180°, tức tâm nằm trong hình viên phân. */
  d: number;
  arc: number;
  sector: number;
  triangle: number;
  segment: number;
  circumference: number;
  area: number;
  steps: string[];
};
export type CircleResult = { ok: true; solved: CircleSolved } | { ok: false; message: string };

const RAD = Math.PI / 180;
const deg = (x: number) => `${num(x)}^\\circ`;

function valid(v: number | undefined): v is number {
  return typeof v === "number" && Number.isFinite(v) && v > 0;
}

export function solveCircle(given: CircleGiven): CircleResult {
  const keys = (["R", "alpha", "chord", "d"] as const).filter((k) => given[k] !== undefined);
  for (const k of keys) {
    if (!valid(given[k])) return { ok: false, message: "Mỗi số đã nhập phải là số dương." };
  }
  if (keys.length !== 2) return { ok: false, message: "Cần nhập đúng hai trong bốn đại lượng: $R$, $\\alpha$, dây $AB$, khoảng cách $d$." };
  if (given.alpha !== undefined && given.alpha >= 360) return { ok: false, message: "Góc ở tâm phải nhỏ hơn $360^\\circ$." };

  const steps: string[] = [];
  let R = given.R;
  let alpha = given.alpha;
  const { chord, d } = given;

  if (R === undefined) {
    if (chord !== undefined && d !== undefined) {
      R = Math.sqrt(d * d + (chord / 2) ** 2);
      steps.push(`Đường vuông góc từ tâm chia đôi dây, nên $R = \\sqrt{d^2 + \\left(\\frac{AB}{2}\\right)^2} = \\sqrt{${num(d * d)} + ${num((chord / 2) ** 2)}} \\approx ${num(R)}$.`);
    } else if (alpha !== undefined && chord !== undefined) {
      R = chord / (2 * Math.sin((alpha / 2) * RAD));
      steps.push(`Trong tam giác cân $OAB$: $AB = 2R\\sin\\frac{\\alpha}{2}$, nên $R = \\frac{${num(chord)}}{2\\sin ${deg(alpha / 2)}} \\approx ${num(R)}$.`);
    } else if (alpha !== undefined && d !== undefined) {
      if (alpha >= 180) return { ok: false, message: "Với góc ở tâm từ $180^\\circ$ trở lên, khoảng cách $d$ không xác định được bán kính. Hãy nhập $R$ hoặc dây $AB$." };
      R = d / Math.cos((alpha / 2) * RAD);
      steps.push(`Trong tam giác vuông tạo bởi tâm, trung điểm dây và một đầu dây: $d = R\\cos\\frac{\\alpha}{2}$, nên $R = \\frac{${num(d)}}{\\cos ${deg(alpha / 2)}} \\approx ${num(R)}$.`);
    }
  }
  if (R === undefined) return { ok: false, message: "Chưa đủ dữ kiện." };

  if (alpha === undefined) {
    if (chord !== undefined) {
      if (chord > 2 * R * (1 + 1e-12)) return { ok: false, message: `Dây cung không dài hơn đường kính: $AB = ${num(chord)} > 2R = ${num(2 * R)}$.` };
      alpha = (2 * Math.asin(Math.min(1, chord / (2 * R)))) / RAD;
      steps.push(`$\\sin\\frac{\\alpha}{2} = \\frac{AB}{2R} = \\frac{${num(chord)}}{${num(2 * R)}}$, nên $\\alpha \\approx ${deg(alpha)}$ (cung nhỏ $AB$).`);
    } else if (d !== undefined) {
      if (d >= R) return { ok: false, message: `Khoảng cách từ tâm đến dây phải nhỏ hơn bán kính: $d = ${num(d)} \\ge R = ${num(R)}$.` };
      alpha = (2 * Math.acos(d / R)) / RAD;
      steps.push(`$\\cos\\frac{\\alpha}{2} = \\frac{d}{R} = \\frac{${num(d)}}{${num(R)}}$, nên $\\alpha \\approx ${deg(alpha)}$ (cung nhỏ $AB$).`);
    }
  }
  if (alpha === undefined) return { ok: false, message: "Chưa đủ dữ kiện." };

  const half = (alpha / 2) * RAD;
  const chordOut = chord ?? 2 * R * Math.sin(half);
  const dOut = d ?? R * Math.cos(half);
  if (chord === undefined) steps.push(`Dây cung: $AB = 2R\\sin\\frac{\\alpha}{2} = 2\\cdot ${num(R)}\\cdot\\sin ${deg(alpha / 2)} \\approx ${num(chordOut)}$.`);
  if (d === undefined) {
    const where = dOut < 0 ? " (tâm nằm trong hình viên phân vì $\\alpha > 180^\\circ$)" : "";
    steps.push(`Khoảng cách từ tâm đến dây: $d = \\left|R\\cos\\frac{\\alpha}{2}\\right| \\approx ${num(Math.abs(dOut))}$${where}.`);
  }
  const arc = (Math.PI * R * alpha) / 180;
  const sector = (Math.PI * R * R * alpha) / 360;
  const triangle = 0.5 * R * R * Math.sin(alpha * RAD);
  const segment = sector - triangle;
  steps.push(
    `Độ dài cung: $\\ell = \\frac{\\pi R \\alpha}{180} = \\frac{\\pi\\cdot ${num(R)}\\cdot ${num(alpha)}}{180} \\approx ${num(arc)}$.`,
    `Diện tích hình quạt: $S_q = \\frac{\\pi R^2 \\alpha}{360} \\approx ${num(sector)}$.`,
    triangle >= 0
      ? `Diện tích tam giác $OAB$: $\\frac{1}{2}R^2\\sin\\alpha \\approx ${num(triangle)}$.`
      : `Vì $\\alpha > 180^\\circ$, tam giác $OAB$ nằm ngoài hình quạt: $\\frac{1}{2}R^2\\sin\\alpha \\approx ${num(triangle)}$ mang dấu âm, nên trừ đi là cộng thêm $${num(-triangle)}$.`,
    `Diện tích hình viên phân: $S_q - \\frac{1}{2}R^2\\sin\\alpha \\approx ${num(segment)}$.`,
  );
  return {
    ok: true,
    solved: { R, alpha, chord: chordOut, d: dOut, arc, sector, triangle, segment, circumference: 2 * Math.PI * R, area: Math.PI * R * R, steps },
  };
}

export const CIRCLE_PRESETS: { label: string; given: CircleGiven }[] = [
  { label: "Bán kính và góc ở tâm", given: { R: 6, alpha: 60 } },
  { label: "Dây cung và khoảng cách", given: { chord: 8, d: 3 } },
  { label: "Bán kính và dây cung", given: { R: 10, chord: 12 } },
  { label: "Góc ở tâm lớn hơn 180°", given: { R: 5, alpha: 240 } },
];
