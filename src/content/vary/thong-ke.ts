import type { Question } from "../types.ts";
import { pick } from "../../lib/prng.ts";
import { made, mathDec, questionById, read } from "./stem.ts";
import { fixedVary, parametric, type Vary } from "./types.ts";

type Lang = "vi" | "en";

/** A number inside math: `$6$`, `$6{,}5$` in Vietnamese, `$6.5$` in English. */
function m(n: number, lang: Lang): string {
  return `$${mathDec(n, lang)}$`;
}

/** Datasets chosen so every answer is exact to one decimal and the four choices always differ. */
const MEANS = [[3, 7, 5, 9], [4, 8, 6, 10], [2, 9, 4, 5], [6, 3, 8, 7], [10, 4, 7, 11], [5, 12, 8, 7]] as const;
const MEDIANS = [[7, 2, 9, 4, 6, 3], [8, 1, 5, 10, 3, 6], [12, 4, 7, 2, 9, 5], [11, 3, 6, 1, 8, 10], [9, 15, 4, 7, 12, 2]] as const;
const VARIANCES = [[2, 4, 4, 6, 9], [1, 3, 5, 7, 9], [2, 3, 6, 7, 7], [4, 6, 6, 8, 11], [3, 5, 8, 8, 11]] as const;
const DEVIATIONS = [[2, 4, 4, 4, 5, 5, 7, 9], [2, 2, 8, 8], [1, 1, 7, 7], [10, 10, 14, 14], [3, 3, 3, 7, 7, 7]] as const;
const QUARTILES = [[1, 3, 5, 6, 8, 10, 12, 15], [2, 4, 4, 7, 9, 11, 13, 20], [5, 6, 8, 9, 10, 12, 15, 16], [10, 12, 13, 15, 18, 20, 22, 30]] as const;
const GROUPS = [[2, 5, 8, 5], [3, 7, 6, 4], [1, 4, 10, 5], [4, 6, 6, 4], [2, 8, 6, 4]] as const;

/** Store a list as params v0, v1, … and its length n. */
function asParams(values: readonly number[]): Record<string, number> {
  const out: Record<string, number> = { n: values.length };
  values.forEach((value, index) => { out[`v${index}`] = value; });
  return out;
}

function listOf(params: Record<string, number>): number[] {
  const n = read(params, "n");
  return Array.from({ length: n }, (_, index) => read(params, `v${index}`));
}

const list = (values: readonly number[]): string => `$${values.join(", ")}$`;
const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

export function thongKeVary(questions: readonly Question[]): Vary[] {
  const has = (id: string) => questions.some((question) => question.id === id);
  const q = (id: string) => questionById(questions, id);
  const out: Vary[] = [];
  if (has("thong-ke-trung-binh")) out.push(parametric(q("thong-ke-trung-binh"), (rng) => asParams(pick(rng, MEANS)), (params) => meanStem(q("thong-ke-trung-binh"), params)));
  if (has("thong-ke-trung-vi")) out.push(parametric(q("thong-ke-trung-vi"), (rng) => asParams(pick(rng, MEDIANS)), (params) => medianStem(q("thong-ke-trung-vi"), params)));
  if (has("thong-ke-phuong-sai")) out.push(parametric(q("thong-ke-phuong-sai"), (rng) => asParams(pick(rng, VARIANCES)), (params) => varianceStem(q("thong-ke-phuong-sai"), params)));
  if (has("thong-ke-do-lech-chuan")) out.push(parametric(q("thong-ke-do-lech-chuan"), (rng) => asParams(pick(rng, DEVIATIONS)), (params) => deviationStem(q("thong-ke-do-lech-chuan"), params)));
  if (has("thong-ke-tu-phan-vi")) out.push(parametric(q("thong-ke-tu-phan-vi"), (rng) => asParams(pick(rng, QUARTILES)), (params) => quartileStem(q("thong-ke-tu-phan-vi"), params)));
  if (has("thong-ke-ghep-nhom")) out.push(parametric(q("thong-ke-ghep-nhom"), (rng) => asParams(pick(rng, GROUPS)), (params) => groupStem(q("thong-ke-ghep-nhom"), params)));
  // Câu cố định từ bản trên main: số liệu là một phần của ý câu hỏi.
  for (const id of ["thong-ke-mot", "thong-ke-bang-tan-so", "thong-ke-cong-them", "thong-ke-nhan-len", "thong-ke-ngoai-lai", "thong-ke-thang-do"]) {
    if (has(id)) out.push(fixedVary(q(id)));
  }
  return out;
}

function meanStem(question: Question, params: Record<string, number>) {
  const xs = listOf(params);
  const total = sum(xs);
  const n = xs.length;
  const mean = total / n;
  const top = Math.max(...xs);
  const wrong = `$\\dfrac{${total}}{${n - 1}}$`;
  return made(
    question,
    `Mẫu số liệu: ${list(xs)}. Số trung bình bằng bao nhiêu?`,
    `Data: ${list(xs)}. What is the mean?`,
    [m(mean, "vi"), m(total, "vi"), wrong, m(top, "vi")],
    [m(mean, "en"), m(total, "en"), wrong, m(top, "en")],
    [
      `Tổng: $${xs.join(" + ")} = ${total}$.`,
      `Có $${n}$ giá trị, nên $\\bar x = \\dfrac{${total}}{${n}} = ${mathDec(mean, "vi")}$.`,
      `$${total}$ là tổng, chưa chia. $\\dfrac{${total}}{${n - 1}}$ chia nhầm cho $${n - 1}$. $${top}$ là giá trị lớn nhất.`,
    ],
    [
      `Sum: $${xs.join(" + ")} = ${total}$.`,
      `There are $${n}$ values, so $\\bar x = \\dfrac{${total}}{${n}} = ${mathDec(mean, "en")}$.`,
      `$${total}$ is the sum before dividing. $\\dfrac{${total}}{${n - 1}}$ divides by $${n - 1}$ by mistake. $${top}$ is the largest value.`,
    ],
  );
}

function medianStem(question: Question, params: Record<string, number>) {
  const xs = listOf(params);
  const sorted = [...xs].sort((a, b) => a - b);
  const half = xs.length / 2;
  const low = sorted[half - 1] ?? 0;
  const high = sorted[half] ?? 0;
  const median = (low + high) / 2;
  const rawMid = ((xs[half - 1] ?? 0) + (xs[half] ?? 0)) / 2;
  return made(
    question,
    `Mẫu số liệu: ${list(xs)}. Trung vị bằng bao nhiêu?`,
    `Data: ${list(xs)}. What is the median?`,
    [m(median, "vi"), m(rawMid, "vi"), m(low, "vi"), m(high, "vi")],
    [m(median, "en"), m(rawMid, "en"), m(low, "en"), m(high, "en")],
    [
      `Sắp xếp: ${list(sorted)}.`,
      `Hai số đứng giữa là $${low}$ và $${high}$, nên $M_e = \\dfrac{${low} + ${high}}{2} = ${mathDec(median, "vi")}$.`,
      `$${mathDec(rawMid, "vi")}$ lấy hai số giữa khi chưa sắp xếp. $${low}$ và $${high}$ chỉ là một trong hai số giữa.`,
    ],
    [
      `Sorted: ${list(sorted)}.`,
      `The two middle values are $${low}$ and $${high}$, so $M_e = \\dfrac{${low} + ${high}}{2} = ${mathDec(median, "en")}$.`,
      `$${mathDec(rawMid, "en")}$ takes the middle pair before sorting. $${low}$ and $${high}$ are only one of the two middle values.`,
    ],
    `Sắp xếp tăng dần trước. Có $${xs.length}$ giá trị nên trung vị là trung bình hai số đứng giữa.`,
    `Sort first. There are $${xs.length}$ values, so the median is the mean of the two middle ones.`,
  );
}

/** Mean, deviations, the sum of squared deviations and the mean absolute deviation. */
function spread(xs: readonly number[]) {
  const n = xs.length;
  const mean = sum(xs) / n;
  const devs = xs.map((x) => x - mean);
  const squares = devs.map((d) => d * d);
  const total = sum(squares);
  return { n, mean, devs, squares, total, mad: sum(devs.map(Math.abs)) / n };
}

const signed = (values: readonly number[]): string => values.map((v) => String(v)).join(", ");

function varianceStem(question: Question, params: Record<string, number>) {
  const xs = listOf(params);
  const { n, mean, devs, squares, total, mad } = spread(xs);
  const variance = total / n;
  const sample = total / (n - 1);
  return made(
    question,
    `Mẫu số liệu: ${list(xs)}. Phương sai bằng bao nhiêu?`,
    `Data: ${list(xs)}. What is the variance?`,
    [m(variance, "vi"), m(total, "vi"), m(sample, "vi"), m(mad, "vi")],
    [m(variance, "en"), m(total, "en"), m(sample, "en"), m(mad, "en")],
    [
      `$\\bar x = \\dfrac{${sum(xs)}}{${n}} = ${mean}$. Độ lệch: $${signed(devs)}$.`,
      `Tổng bình phương độ lệch: $${squares.join(" + ")} = ${total}$, nên $s^2 = \\dfrac{${total}}{${n}} = ${mathDec(variance, "vi")}$.`,
      `$${total}$ quên chia cho $n$. $${mathDec(sample, "vi")}$ chia nhầm cho $n - 1 = ${n - 1}$. $${mathDec(mad, "vi")}$ là trung bình các độ lệch tuyệt đối, không phải phương sai.`,
    ],
    [
      `$\\bar x = \\dfrac{${sum(xs)}}{${n}} = ${mean}$. Deviations: $${signed(devs)}$.`,
      `The squared deviations add up to $${squares.join(" + ")} = ${total}$, so $s^2 = \\dfrac{${total}}{${n}} = ${mathDec(variance, "en")}$.`,
      `$${total}$ forgets to divide by $n$. $${mathDec(sample, "en")}$ divides by $n - 1 = ${n - 1}$. $${mathDec(mad, "en")}$ is the mean absolute deviation, not the variance.`,
    ],
  );
}

function deviationStem(question: Question, params: Record<string, number>) {
  const xs = listOf(params);
  const { n, mean, squares, total } = spread(xs);
  const variance = total / n;
  const sd = Math.sqrt(variance);
  const sample = `$\\sqrt{\\dfrac{${total}}{${n - 1}}}$`;
  return made(
    question,
    `Mẫu số liệu: ${list(xs)}. Độ lệch chuẩn bằng bao nhiêu?`,
    `Data: ${list(xs)}. What is the standard deviation?`,
    [m(sd, "vi"), m(variance, "vi"), m(total, "vi"), sample],
    [m(sd, "en"), m(variance, "en"), m(total, "en"), sample],
    [
      `$\\bar x = \\dfrac{${sum(xs)}}{${n}} = ${mean}$. Tổng bình phương độ lệch: $${squares.join(" + ")} = ${total}$.`,
      `$s^2 = \\dfrac{${total}}{${n}} = ${variance}$, nên $s = \\sqrt{${variance}} = ${sd}$.`,
      `$${variance}$ là phương sai, chưa lấy căn. $${total}$ quên chia cho $n$. $\\sqrt{\\dfrac{${total}}{${n - 1}}}$ chia nhầm cho $n - 1$.`,
    ],
    [
      `$\\bar x = \\dfrac{${sum(xs)}}{${n}} = ${mean}$. The squared deviations add up to $${squares.join(" + ")} = ${total}$.`,
      `$s^2 = \\dfrac{${total}}{${n}} = ${variance}$, so $s = \\sqrt{${variance}} = ${sd}$.`,
      `$${variance}$ is the variance, before the square root. $${total}$ forgets to divide by $n$. $\\sqrt{\\dfrac{${total}}{${n - 1}}}$ divides by $n - 1$.`,
    ],
  );
}

/** Quartiles of an even-sized sorted list: medians of the two halves. */
export function quartilesOf(sorted: readonly number[]): { q1: number; q3: number; lower: number[]; upper: number[] } {
  const half = sorted.length / 2;
  const lower = sorted.slice(0, half);
  const upper = sorted.slice(half);
  const mid = (part: readonly number[]) => {
    const k = part.length / 2;
    return part.length % 2 === 0 ? ((part[k - 1] ?? 0) + (part[k] ?? 0)) / 2 : (part[Math.floor(k)] ?? 0);
  };
  return { q1: mid(lower), q3: mid(upper), lower, upper };
}

function quartileStem(question: Question, params: Record<string, number>) {
  const xs = listOf(params);
  const { q1, q3, lower, upper } = quartilesOf(xs);
  const iqr = q3 - q1;
  const range = (xs[xs.length - 1] ?? 0) - (xs[0] ?? 0);
  const pairMid = (part: readonly number[]) => `\\dfrac{${part[1]} + ${part[2]}}{2}`;
  return made(
    question,
    `Mẫu số liệu đã sắp xếp: ${list(xs)}. Khoảng tứ phân vị $\\Delta_Q$ bằng bao nhiêu?`,
    `Sorted data: ${list(xs)}. What is the interquartile range $\\Delta_Q$?`,
    [m(iqr, "vi"), m(range, "vi"), m(q3, "vi"), m(q1, "vi")],
    [m(iqr, "en"), m(range, "en"), m(q3, "en"), m(q1, "en")],
    [
      `Nửa dưới ${list(lower)} có trung vị $Q_1 = ${pairMid(lower)} = ${mathDec(q1, "vi")}$. Nửa trên ${list(upper)} có $Q_3 = ${pairMid(upper)} = ${mathDec(q3, "vi")}$.`,
      `$\\Delta_Q = Q_3 - Q_1 = ${mathDec(q3, "vi")} - ${mathDec(q1, "vi")} = ${mathDec(iqr, "vi")}$.`,
      `$${range}$ là khoảng biến thiên $${xs[xs.length - 1]} - ${xs[0]}$. $${mathDec(q3, "vi")}$ là $Q_3$ và $${mathDec(q1, "vi")}$ là $Q_1$, chưa lấy hiệu.`,
    ],
    [
      `The lower half ${list(lower)} has median $Q_1 = ${pairMid(lower)} = ${mathDec(q1, "en")}$. The upper half ${list(upper)} has $Q_3 = ${pairMid(upper)} = ${mathDec(q3, "en")}$.`,
      `$\\Delta_Q = Q_3 - Q_1 = ${mathDec(q3, "en")} - ${mathDec(q1, "en")} = ${mathDec(iqr, "en")}$.`,
      `$${range}$ is the range $${xs[xs.length - 1]} - ${xs[0]}$. $${mathDec(q3, "en")}$ is $Q_3$ and $${mathDec(q1, "en")}$ is $Q_1$, before subtracting.`,
    ],
  );
}

const BOUNDS = [[0, 10], [10, 20], [20, 30], [30, 40]] as const;

function groupStem(question: Question, params: Record<string, number>) {
  const fs = listOf(params);
  const n = sum(fs);
  const mids = BOUNDS.map(([lo, hi]) => (lo + hi) / 2);
  const weighted = sum(fs.map((f, i) => f * (mids[i] ?? 0)));
  const mean = weighted / n;
  const left = sum(fs.map((f, i) => f * (BOUNDS[i]?.[0] ?? 0))) / n;
  const right = sum(fs.map((f, i) => f * (BOUNDS[i]?.[1] ?? 0))) / n;
  const perGroup = n / fs.length;
  const groupsVi = BOUNDS.map(([lo, hi], i) => `nhóm $[${lo}; ${hi})$ có $${fs[i]}$`).join(", ");
  const groupsEn = BOUNDS.map(([lo, hi], i) => `$[${lo}; ${hi})$ has $${fs[i]}$`).join(", ");
  const terms = fs.map((f, i) => `${f} \\cdot ${mids[i]}`).join(" + ");
  return made(
    question,
    `Mẫu ghép nhóm có $${n}$ giá trị: ${groupsVi}. Số trung bình bằng bao nhiêu?`,
    `Grouped data with $${n}$ values: ${groupsEn}. What is the mean?`,
    [m(mean, "vi"), m(left, "vi"), m(right, "vi"), m(perGroup, "vi")],
    [m(mean, "en"), m(left, "en"), m(right, "en"), m(perGroup, "en")],
    [
      `Giá trị đại diện các nhóm: $${mids.join(", ")}$.`,
      `$\\bar x = \\dfrac{${terms}}{${n}} = \\dfrac{${weighted}}{${n}} = ${mathDec(mean, "vi")}$.`,
      `$${mathDec(left, "vi")}$ dùng đầu mút trái mỗi nhóm, $${mathDec(right, "vi")}$ dùng đầu mút phải. $${mathDec(perGroup, "vi")}$ là trung bình của các tần số $\\dfrac{${n}}{${fs.length}}$.`,
    ],
    [
      `The group midpoints are $${mids.join(", ")}$.`,
      `$\\bar x = \\dfrac{${terms}}{${n}} = \\dfrac{${weighted}}{${n}} = ${mathDec(mean, "en")}$.`,
      `$${mathDec(left, "en")}$ uses each group's left end, $${mathDec(right, "en")}$ its right end. $${mathDec(perGroup, "en")}$ is the mean of the frequencies, $\\dfrac{${n}}{${fs.length}}$.`,
    ],
  );
}
