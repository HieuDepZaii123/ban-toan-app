/**
 * A small, safe evaluator for school expressions written by learners:
 * numbers, one variable, + - * / ^, implicit products (2x, x(x-4)),
 * sqrt, ln, log (base 10) and log2..log9. No eval, no other names.
 * Returns NaN outside the domain (division by zero, sqrt of a negative, log of a non-positive).
 */

type Tok = { k: "n"; v: number } | { k: "id"; v: string } | { k: "op"; v: string };

const FUNCS = /^(sqrt|ln|log[2-9]?|lg)/;

function lex(src: string): Tok[] | null {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i]!;
    if (c === " ") { i++; continue; }
    const num = /^\d+(?:\.\d+)?/.exec(src.slice(i));
    if (num) { out.push({ k: "n", v: Number(num[0]) }); i += num[0].length; continue; }
    const fn = FUNCS.exec(src.slice(i));
    if (fn) { out.push({ k: "id", v: fn[1]! }); i += fn[1]!.length; continue; }
    if (/[a-z]/.test(c)) { out.push({ k: "id", v: c }); i++; continue; }
    if ("+-*/^()".includes(c)) { out.push({ k: "op", v: c }); i++; continue; }
    return null;
  }
  return out;
}

/** Evaluate `src` with the variable set to `x`. Unknown names or bad syntax give NaN. */
export function evaluate(src: string, x?: number, name = "x"): number {
  const lexed = lex(src);
  if (!lexed || lexed.length === 0) return NaN;
  const toks: Tok[] = lexed;
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => { const t = peek(); return t?.k === "op" && t.v === v; };

  function expr(): number {
    let v = term();
    while (isOp("+") || isOp("-")) {
      const op = (toks[p++] as { v: string }).v;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function term(): number {
    let v = unary();
    for (;;) {
      if (isOp("*") || isOp("/")) {
        const op = (toks[p++] as { v: string }).v;
        const r = unary();
        v = op === "*" ? v * r : r === 0 ? NaN : v / r;
        continue;
      }
      const t = peek();
      // Implicit product: 2x, 3(x+1), x(x-4), 2sqrt(3).
      if (t && (t.k === "n" || t.k === "id" || (t.k === "op" && t.v === "("))) { v = v * power(); continue; }
      return v;
    }
  }
  function unary(): number {
    if (isOp("-")) { p++; return -unary(); }
    if (isOp("+")) { p++; return unary(); }
    return power();
  }
  function power(): number {
    const base = atom();
    if (isOp("^")) { p++; const e = unary(); return Math.pow(base, e); }
    return base;
  }
  function atom(): number {
    const t = toks[p++];
    if (!t) return NaN;
    if (t.k === "n") return t.v;
    if (t.k === "op" && t.v === "(") { const v = expr(); if (!isOp(")")) return NaN; p++; return v; }
    if (t.k === "id") {
      if (t.v === name) return x ?? NaN;
      if (!FUNCS.test(t.v)) return NaN;
      const arg = isOp("(") ? (p++, (() => { const v = expr(); if (!isOp(")")) return NaN; p++; return v; })()) : power();
      if (t.v === "sqrt") return arg < 0 ? NaN : Math.sqrt(arg);
      if (arg <= 0) return NaN;
      if (t.v === "ln") return Math.log(arg);
      if (t.v === "log" || t.v === "lg") return Math.log10(arg);
      if (t.v.startsWith("log")) return Math.log(arg) / Math.log(Number(t.v.slice(3)));
    }
    return NaN;
  }
  const v = expr();
  return p === toks.length ? v : NaN;
}

export function close(a: number, b: number): boolean {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
}
