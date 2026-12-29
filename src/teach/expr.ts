import { compileCurve } from "../calc/evaluate.ts";
import type { Param, ParamName } from "./model.ts";

/** Tên hàm và hằng máy tính Bàn Toán hiểu; mọi chuỗi chữ khác được tách thành từng chữ nhân nhau. */
const WORDS = ["sqrt", "cbrt", "asin", "acos", "atan", "sin", "cos", "tan", "abs", "ln", "log", "exp", "pi"];
const LETTERS = new Set(["x", "a", "b", "c", "d", "m", "e"]);

/**
 * Cho giáo viên gõ như trên giấy: "2x", "ax^2 + bx + c", "x(x-1)", "2sin(x)" thành phép nhân rõ ràng
 * mà máy tính của Bàn Toán đọc được. Trả null khi có chữ lạ.
 */
export function normalizeExpr(source: string): string | null {
  const text = source.replace(/·|×/g, "*").replace(/−/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
  if (!text) return null;
  type Tok = { k: "num" | "word" | "var" | "open" | "close" | "op"; v: string };
  const toks: Tok[] = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i] ?? "";
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < text.length && /[0-9.]/.test(text[j] ?? "")) j += 1;
      toks.push({ k: "num", v: text.slice(i, j) });
      i = j;
      continue;
    }
    if (/[a-zA-Zπ]/.test(ch)) {
      let j = i;
      while (j < text.length && /[a-zA-Zπ]/.test(text[j] ?? "")) j += 1;
      let run = text.slice(i, j).toLowerCase().replace(/π/g, "pi");
      while (run) {
        const word = WORDS.find((w) => run.startsWith(w));
        if (word) {
          toks.push({ k: word === "pi" ? "var" : "word", v: word });
          run = run.slice(word.length);
          continue;
        }
        const first = run.charAt(0);
        if (!LETTERS.has(first)) return null;
        toks.push({ k: "var", v: first });
        run = run.slice(1);
      }
      i = j;
      continue;
    }
    if (ch === "(") toks.push({ k: "open", v: ch });
    else if (ch === ")") toks.push({ k: "close", v: ch });
    else if ("+-*/^!%".includes(ch)) toks.push({ k: "op", v: ch });
    else return null;
    i += 1;
  }
  let out = "";
  let prev: Tok | null = null;
  for (const tok of toks) {
    const endsValue = prev && (prev.k === "num" || prev.k === "var" || prev.k === "close" || (prev.k === "op" && prev.v === "!"));
    const startsValue = tok.k === "num" || tok.k === "var" || tok.k === "word" || tok.k === "open";
    if (endsValue && startsValue) out += "*";
    out += tok.v;
    prev = tok;
  }
  return out;
}

/** Máy tính dùng a làm biến, còn b, c, d, m đi qua các ô nhớ B, C, D, M. */
export function compileWithParams(source: string, values: Partial<Record<ParamName, number>>): ((x: number) => number) | null {
  const normal = normalizeExpr(source);
  if (normal === null) return null;
  const curve = compileCurve(normal, "rad", { B: values.b ?? 0, C: values.c ?? 0, D: values.d ?? 0, M: values.m ?? 0 });
  if (!curve) return null;
  const a = values.a ?? 0;
  return (x: number) => curve(x, a);
}

export function paramValues(params: readonly Param[], override: Partial<Record<ParamName, number>> = {}): Record<ParamName, number> {
  const out: Record<ParamName, number> = { a: 0, b: 0, c: 0, d: 0, m: 0 };
  for (const p of params) out[p.name] = override[p.name] ?? p.value;
  return out;
}

/** Tham số xuất hiện trong biểu thức, để biết cần thanh trượt nào. */
export function paramsUsed(exprs: readonly string[]): ParamName[] {
  const used = new Set<ParamName>();
  for (const source of exprs) {
    const normal = normalizeExpr(source);
    if (!normal) continue;
    for (const name of ["a", "b", "c", "d", "m"] as const) if (new RegExp(`(^|[^a-z])${name}([^a-z]|$)`).test(normal)) used.add(name);
  }
  return [...used];
}

/** Thay giá trị tham số vào biểu thức để in: "a*x^2" với a = 2 thành "2*x^2" (số âm có ngoặc). */
export function substitute(source: string, values: Partial<Record<ParamName, number>>): string {
  const normal = normalizeExpr(source);
  if (!normal) return source;
  return normal.replace(/(^|[^a-z])([abcdm])(?![a-z])/g, (_all, lead: string, name: ParamName) => {
    const value = values[name] ?? 0;
    const text = String(Number(value.toPrecision(10)));
    return lead + (value < 0 ? `(${text})` : text);
  });
}
