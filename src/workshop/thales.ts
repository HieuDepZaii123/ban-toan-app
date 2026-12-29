/**
 * Định lí Ta-lét và tam giác đồng dạng (Toán 8). Hai bộ giải dùng chung một cách làm:
 * từ các số đã cho, lặp lại các quy tắc (cộng đoạn thẳng, tỉ số Ta-lét, tỉ số đồng dạng,
 * công thức Heron) cho tới khi không tìm thêm được gì, ghi lại từng bước bằng KaTeX.
 * Số đã cho mâu thuẫn nhau thì báo lỗi; riêng $\frac{AD}{AB} \ne \frac{AE}{AC}$ thì dùng
 * định lí Ta-lét đảo để kết luận $DE$ không song song $BC$.
 */
import { eq, value } from "./exactForm.ts";

export type ThalesKey = "AD" | "DB" | "AB" | "AE" | "EC" | "AC" | "DE" | "BC" | "k";
export type SimilarKey = "AB" | "BC" | "CA" | "A1B1" | "B1C1" | "C1A1" | "k" | "P" | "P1" | "S" | "S1";
export type Known<K extends string> = Partial<Record<K, number>>;
export type Propagated<K extends string> =
  | { ok: true; values: Known<K>; steps: string[]; missing: K[] }
  | { ok: false; message: string };

type Rule<K extends string> = (v: Known<K>) => { key: K; value: number; step: string } | { conflict: string } | null;

const close = (x: number, y: number) => Math.abs(x - y) <= 1e-7 * Math.max(1, Math.abs(x), Math.abs(y));

function run<K extends string>(keys: readonly K[], given: Known<K>, rules: Rule<K>[], check: (v: Known<K>) => string | null): Propagated<K> {
  for (const k of keys) {
    const x = given[k];
    if (x !== undefined && (!Number.isFinite(x) || x <= 0)) return { ok: false, message: "Mỗi số đã nhập phải là số dương." };
  }
  if (!keys.some((k) => given[k] !== undefined)) return { ok: false, message: "Nhập các số đã biết trong đề." };
  const v: Known<K> = { ...given };
  const steps: string[] = [];
  for (let guard = 0; guard < 50; guard++) {
    let changed = false;
    for (const rule of rules) {
      const out = rule(v);
      if (!out) continue;
      if ("conflict" in out) return { ok: false, message: out.conflict };
      if (!(out.value > 0) || !Number.isFinite(out.value)) return { ok: false, message: `Các số đã cho không tạo được hình: ${out.step}` };
      v[out.key] = out.value;
      steps.push(out.step);
      changed = true;
      const bad = check(v);
      if (bad) return { ok: false, message: bad };
    }
    if (!changed) break;
  }
  const bad = check(v);
  if (bad) return { ok: false, message: bad };
  return { ok: true, values: v, steps, missing: keys.filter((k) => v[k] === undefined) };
}

/** $whole = x + y$: biết hai suy ra số thứ ba; biết cả ba thì kiểm tra. */
function sum<K extends string>(whole: K, x: K, y: K, tex: Record<K, string>): Rule<K> {
  return (v) => {
    const W = v[whole], X = v[x], Y = v[y];
    if (W !== undefined && X !== undefined && Y !== undefined) {
      return close(W, X + Y) ? null : { conflict: `Mâu thuẫn: $${tex[whole]} = ${value(W)}$ nhưng $${tex[x]} + ${tex[y]} = ${value(X + Y)}$.` };
    }
    if (X !== undefined && Y !== undefined) return { key: whole, value: X + Y, step: `$${tex[whole]} = ${tex[x]} + ${tex[y]} = ${value(X)} + ${value(Y)} ${eq(X + Y)}$.` };
    if (W !== undefined && X !== undefined) return { key: y, value: W - X, step: `$${tex[y]} = ${tex[whole]} - ${tex[x]} = ${value(W)} - ${value(X)} ${eq(W - X)}$.` };
    if (W !== undefined && Y !== undefined) return { key: x, value: W - Y, step: `$${tex[x]} = ${tex[whole]} - ${tex[y]} = ${value(W)} - ${value(Y)} ${eq(W - Y)}$.` };
    return null;
  };
}

/**
 * $part = f(k)\cdot base$. Biết hai trong ba ($part$, $base$, $k$) thì suy ra số còn lại.
 * `why` là lí do (định lí) in ở bước suy ra $k$.
 */
function ratio<K extends string>(part: K, base: K, f: { tex: string; of: (k: number) => number; inv: (r: number) => number }, why: string, tex: Record<K, string>, conflict?: (mine: number, k: number) => string): Rule<K> {
  const kk = "k" as K;
  return (v) => {
    const P = v[part], B = v[base], k = v[kk];
    if (P !== undefined && B !== undefined) {
      const fromPair = f.inv(P / B);
      if (k !== undefined) return close(k, fromPair) ? null : { conflict: conflict ? conflict(fromPair, k) : `Mâu thuẫn: $\\frac{${tex[part]}}{${tex[base]}} = ${value(P / B)}$ không khớp tỉ số $k = ${value(k)}$.` };
      return { key: kk, value: fromPair, step: `${why} $${f.tex} = \\frac{${tex[part]}}{${tex[base]}} = \\frac{${value(P)}}{${value(B)}}$, nên $k ${eq(fromPair)}$.` };
    }
    if (k === undefined) return null;
    const m = f.of(k);
    if (B !== undefined) return { key: part, value: m * B, step: `$${tex[part]} = ${f.tex}\\cdot ${tex[base]} = ${value(m)}\\cdot ${value(B)} ${eq(m * B)}$.` };
    if (P !== undefined) return { key: base, value: P / m, step: `$${tex[base]} = \\frac{${tex[part]}}{${f.tex}} = ${value(P)} : ${value(m)} ${eq(P / m)}$.` };
    return null;
  };
}

const K = { tex: "k", of: (k: number) => k, inv: (r: number) => r };
const ONE_MINUS = { tex: "(1 - k)", of: (k: number) => 1 - k, inv: (r: number) => 1 - r };
const SQUARE = { tex: "k^2", of: (k: number) => k * k, inv: (r: number) => Math.sqrt(r) };

export const THALES_KEYS: readonly ThalesKey[] = ["AD", "DB", "AB", "AE", "EC", "AC", "DE", "BC", "k"];
const TT: Record<ThalesKey, string> = { AD: "AD", DB: "DB", AB: "AB", AE: "AE", EC: "EC", AC: "AC", DE: "DE", BC: "BC", k: "k" };

/** Tam giác $ABC$, $D$ thuộc cạnh $AB$, $E$ thuộc cạnh $AC$, $DE \parallel BC$; $k = \frac{AD}{AB}$. */
export function solveThales(given: Known<ThalesKey>): Propagated<ThalesKey> {
  const why = "Vì $DE \\parallel BC$, theo định lí Ta-lét và hệ quả: $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} = k$.";
  const converse = (mine: number, k: number) =>
    `Theo định lí Ta-lét đảo, $DE \\parallel BC$ khi và chỉ khi $\\frac{AD}{AB} = \\frac{AE}{AC}$. Ở đây hai tỉ số là $${value(k)}$ và $${value(mine)}$, khác nhau, nên với các số này $DE$ không song song với $BC$.`;
  const rules: Rule<ThalesKey>[] = [
    sum("AB", "AD", "DB", TT),
    sum("AC", "AE", "EC", TT),
    ratio("AD", "AB", K, why, TT, converse),
    ratio("AE", "AC", K, why, TT, converse),
    ratio("DB", "AB", ONE_MINUS, why + " Do đó $\\frac{DB}{AB} = 1 - k$:", TT, converse),
    ratio("EC", "AC", ONE_MINUS, why + " Do đó $\\frac{EC}{AC} = 1 - k$:", TT, converse),
    ratio("DE", "BC", K, why + " Theo hệ quả:", TT),
  ];
  return run(THALES_KEYS, given, rules, (v) => {
    if (v.k !== undefined && v.k >= 1) return "$D$ nằm trên cạnh $AB$ (khác $B$) nên $k = \\frac{AD}{AB}$ phải nhỏ hơn $1$.";
    return null;
  });
}

export const SIMILAR_KEYS: readonly SimilarKey[] = ["AB", "BC", "CA", "A1B1", "B1C1", "C1A1", "k", "P", "P1", "S", "S1"];
const ST: Record<SimilarKey, string> = {
  AB: "AB", BC: "BC", CA: "CA", A1B1: "A'B'", B1C1: "B'C'", C1A1: "C'A'", k: "k", P: "P", P1: "P'", S: "S", S1: "S'",
};

function heron(v: Known<SimilarKey>, sides: [SimilarKey, SimilarKey, SimilarKey], area: SimilarKey): Rule<SimilarKey> {
  return () => {
    const [x, y, z] = sides.map((s) => v[s]);
    if (x === undefined || y === undefined || z === undefined) return null;
    const p = (x + y + z) / 2, S = Math.sqrt(Math.max(0, p * (p - x) * (p - y) * (p - z)));
    const known = v[area];
    if (known !== undefined) return close(known, S) ? null : { conflict: `Mâu thuẫn: $${ST[area]} = ${value(known)}$ nhưng ba cạnh cho diện tích $${eq(S).replace(/^= /, "")}$ theo công thức Heron.` };
    const names = sides.map((s) => ST[s]);
    return { key: area, value: S, step: `Công thức Heron với nửa chu vi $p = \\frac{${names.join(" + ")}}{2} = ${value(p)}$: $${ST[area]} = \\sqrt{p(p - ${names[0]})(p - ${names[1]})(p - ${names[2]})} ${eq(S)}$.` };
  };
}

function triangleOk(v: Known<SimilarKey>, sides: [SimilarKey, SimilarKey, SimilarKey]): string | null {
  const [x, y, z] = sides.map((s) => v[s]);
  if (x === undefined || y === undefined || z === undefined) return null;
  const m = Math.max(x, y, z);
  if (m >= x + y + z - m - 1e-9) return `Ba độ dài $${sides.map((s) => ST[s]).join(", ")}$ không thỏa bất đẳng thức tam giác: cạnh lớn nhất phải nhỏ hơn tổng hai cạnh kia.`;
  return null;
}

/** $\triangle A'B'C' \sim \triangle ABC$ theo tỉ số $k = \frac{A'B'}{AB}$. */
export function solveSimilar(given: Known<SimilarKey>): Propagated<SimilarKey> {
  const why = "Vì $\\triangle A'B'C' \\sim \\triangle ABC$ nên các cạnh tương ứng tỉ lệ: $\\frac{A'B'}{AB} = \\frac{B'C'}{BC} = \\frac{C'A'}{CA} = k$.";
  // Heron cần đọc trạng thái mới nhất, nên bọc lại để luôn nhận v hiện tại.
  const rules: Rule<SimilarKey>[] = [
    ratio("A1B1", "AB", K, why, ST),
    ratio("B1C1", "BC", K, why, ST),
    ratio("C1A1", "CA", K, why, ST),
    ratio("P1", "P", K, "Tỉ số chu vi bằng tỉ số đồng dạng:", ST),
    ratio("S1", "S", SQUARE, "Tỉ số diện tích bằng bình phương tỉ số đồng dạng:", ST),
    (v) => sum3("P", ["AB", "BC", "CA"], v),
    (v) => sum3("P1", ["A1B1", "B1C1", "C1A1"], v),
    (v) => heron(v, ["AB", "BC", "CA"], "S")(v),
    (v) => heron(v, ["A1B1", "B1C1", "C1A1"], "S1")(v),
  ];
  return run(SIMILAR_KEYS, given, rules, (v) => triangleOk(v, ["AB", "BC", "CA"]) ?? triangleOk(v, ["A1B1", "B1C1", "C1A1"]));
}

/** Chu vi bằng tổng ba cạnh: biết bốn trong bốn số thì kiểm tra, biết ba thì suy ra số còn lại. */
function sum3(whole: SimilarKey, parts: [SimilarKey, SimilarKey, SimilarKey], v: Known<SimilarKey>): ReturnType<Rule<SimilarKey>> {
  const W = v[whole];
  const known = parts.filter((p) => v[p] !== undefined);
  const total = known.reduce((s, p) => s + v[p]!, 0);
  const names = parts.map((p) => ST[p]).join(" + ");
  if (known.length === 3) {
    if (W === undefined) return { key: whole, value: total, step: `$${ST[whole]} = ${names} = ${parts.map((p) => value(v[p]!)).join(" + ")} ${eq(total)}$.` };
    return close(W, total) ? null : { conflict: `Mâu thuẫn: $${ST[whole]} = ${value(W)}$ nhưng $${names} = ${value(total)}$.` };
  }
  if (known.length === 2 && W !== undefined) {
    const miss = parts.find((p) => v[p] === undefined)!;
    return { key: miss, value: W - total, step: `$${ST[miss]} = ${ST[whole]} - ${known.map((p) => ST[p]).join(" - ")} = ${value(W)} - ${known.map((p) => value(v[p]!)).join(" - ")} ${eq(W - total)}$.` };
  }
  return null;
}

export const THALES_TEX = TT;
export const SIMILAR_TEX = ST;

export const THALES_PRESETS: { label: string; given: Known<ThalesKey> }[] = [
  { label: "AD = 4, DB = 2, AE = 5", given: { AD: 4, DB: 2, AE: 5 } },
  { label: "AD = 3, AB = 9, BC = 12", given: { AD: 3, AB: 9, BC: 12 } },
  { label: "DB = 2, EC = 3, AE = 6", given: { DB: 2, EC: 3, AE: 6 } },
  { label: "Ta-lét đảo: 2, 3, 4, 5", given: { AD: 2, DB: 3, AE: 4, EC: 5 } },
];
export const SIMILAR_PRESETS: { label: string; given: Known<SimilarKey> }[] = [
  { label: "Cạnh 3, 4, 5 và A'B' = 6", given: { AB: 3, BC: 4, CA: 5, A1B1: 6 } },
  { label: "k = 2/3, S' = 12", given: { k: 2 / 3, S1: 12 } },
  { label: "Chu vi 24 và 36, AB = 6", given: { P: 24, P1: 36, AB: 6 } },
];
