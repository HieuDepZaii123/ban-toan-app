// Exact school-mathematics solver for plain-text exercises (grades 1–12).
// Strategy: read the goal and the given quantities, build an exact model (BigInt rationals
// or polynomials), compute, then check domain conditions before answering.
// No dynamic code evaluation and no floating-point decisions on exact results.

export type Reply = { hint: string; cue: string; full: string };
const bg = (n: bigint) => (n < 0n ? -n : n);
function gcdB(a: bigint, b: bigint) { a = bg(a); b = bg(b); while (b) [a, b] = [b, a % b]; return a || 1n; }
function isqrt(n: bigint): bigint | null {
  if (n < 0n) return null;
  if (n < 2n) return n;
  let x = n, y = (x + 1n) / 2n;
  while (y < x) { x = y; y = (x + n / x) / 2n; }
  return x * x === n ? x : null;
}

/** Convert a JS number or numeric string to an exact numerator/denominator pair (decimal-safe). */
function numPair(v: bigint | number | string): [bigint, bigint] {
  if (typeof v === "bigint") return [v, 1n];
  if (typeof v === "number") {
    if (!Number.isFinite(v)) throw new RangeError("bad number");
    if (Number.isInteger(v)) return [BigInt(v), 1n];
    v = v.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
  }
  const s = String(v).trim().replace(",", ".");
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(s);
  if (!m) throw new RangeError("bad number");
  const frac = m[3] ?? "";
  return [(m[1] === "-" ? -1n : 1n) * BigInt(m[2]! + frac), 10n ** BigInt(frac.length)];
}

/** Exact rational number. */
export class R {
  n: bigint; d: bigint;
  constructor(n: bigint | number | string, d: bigint | number | string = 1n) {
    const [a, b] = numPair(n), [c, e] = numPair(d);
    let nn = a * e, dd = b * c;
    if (dd === 0n) throw new RangeError("division by zero");
    if (dd < 0n) { nn = -nn; dd = -dd; }
    const g = gcdB(nn, dd);
    this.n = nn / g; this.d = dd / g;
  }
  add(o: R) { return new R(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o: R) { return new R(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o: R) { return new R(this.n * o.n, this.d * o.d); }
  div(o: R) { if (o.n === 0n) throw new RangeError("division by zero"); return new R(this.n * o.d, this.d * o.n); }
  neg() { return new R(-this.n, this.d); }
  inv() { if (this.n === 0n) throw new RangeError("division by zero"); return new R(this.d, this.n); }
  pow(e: number) { if (!Number.isInteger(e) || e < 0 || e > 400) throw new RangeError("exponent"); return new R(this.n ** BigInt(e), this.d ** BigInt(e)); }
  sign() { return this.n === 0n ? 0 : this.n > 0n ? 1 : -1; }
  isInt() { return this.d === 1n; }
  cmp(o: R) { return this.sub(o).sign(); }
  sqrt() { const a = isqrt(this.n), b = isqrt(this.d); return a === null || b === null ? null : new R(a, b); }
  /** Exact decimal string when terminating with at most 8 fractional digits. */
  decimal(): string | null {
    let d = this.d, twos = 0, fives = 0;
    while (d % 2n === 0n) { d /= 2n; twos++; }
    while (d % 5n === 0n) { d /= 5n; fives++; }
    if (d !== 1n) return null;
    const k = Math.max(twos, fives);
    if (k > 8) return null;
    const scaled = (this.n * 10n ** BigInt(k)) / this.d;
    const negative = scaled < 0n;
    const digits = bg(scaled).toString().padStart(k + 1, "0");
    const whole = digits.slice(0, digits.length - k), frac = digits.slice(digits.length - k).replace(/0+$/, "");
    return (negative ? "-" : "") + whole + (frac ? "," + frac : "");
  }
}

export function fmt(r: R, preferDecimal = false): string {
  if (r.d === 1n) return r.n.toString();
  if (preferDecimal) { const dec = r.decimal(); if (dec !== null) return dec; }
  return r.n + "/" + r.d;
}
function out(hint: string, work: string, answer: string): Reply {
  return { hint: hint + " Hãy lập phép tính hoặc phương trình rồi kiểm tra điều kiện trước khi kết luận.", cue: hint + " Kiểm tra lại bước biến đổi và đơn vị của kết quả.", full: hint + "\n" + work + "\nĐáp số: " + answer };
}
function outR(hint: string, work: string, r: R, unit = "", preferDecimal = false): Reply {
  return out(hint, work, fmt(r, preferDecimal) + (unit ? (unit === "%" ? "%" : " " + unit) : ""));
}
function outInt(hint: string, work: string, n: number | bigint, unit = ""): Reply {
  return out(hint, work, n.toString() + (unit ? (unit === "%" ? "%" : " " + unit) : ""));
}
/** Render a decimal from a rational using the comma convention of Vietnamese schools. */
function decStr(r: R, unit = "") { const d = r.decimal(); return (d ?? fmt(r, true)) + (unit ? " " + unit : ""); }

function lex(src: string): string[] {
  const s = src.replace(/²/g, "^2").replace(/³/g, "^3").replace(/−/g, "-").replace(/[×·*]/g, "*").replace(/[÷:]/g, "÷").replace(/\s+/g, "");
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i]!;
    if (/\d/.test(c)) {
      let j = i;
      while (j < s.length && /[\d.,]/.test(s[j]!) && !((s[j] === "," || s[j] === ".") && !/\d/.test(s[j + 1] ?? ""))) j++;
      out.push(s.slice(i, j).replace(",", "."));
      i = j; continue;
    }
    out.push(c); i++;
  }
  return out;
}
function parseDec(t: string): R {
  const m = /^(-?)(\d+)(?:\.(\d*))?$/.exec(t);
  if (!m) throw new RangeError("bad number");
  const sign = m[1] === "-" ? -1n : 1n, digits = m[2]! + (m[3] ?? "");
  return new R(sign * BigInt(digits), 10n ** BigInt((m[3] ?? "").length));
}

/** Exact evaluation of a numeric arithmetic expression. Returns null when not a pure expression. */
export function ratEval(src: string): R | null {
  let tokens: string[];
  try { tokens = lex(src); } catch { return null; }
  if (!tokens.length) return null;
  let i = 0;
  const peek = () => tokens[i];
  function expr(): R { let v = term(); while (peek() === "+" || peek() === "-") { const op = tokens[i++]!; const w = term(); v = op === "+" ? v.add(w) : v.sub(w); } return v; }
  function term(): R {
    let v = fraction();
    for (;;) {
      const t = peek();
      if (t === "*" || t === "÷") { i++; const w = fraction(); v = t === "*" ? v.mul(w) : v.div(w); }
      else if (t === "(" || t === "√" || t === "|" || (t !== undefined && /^[\d.]/.test(t))) { const w = fraction(); v = v.mul(w); }
      else break;
    }
    return v;
  }
  /** a/b is one fraction, so 2/3 ÷ 4/9 = (2/3) ÷ (4/9). */
  function fraction(): R {
    let v = unary();
    while (peek() === "/") { i++; v = v.div(unary()); }
    return v;
  }
  function unary(): R { if (peek() === "-") { i++; return unary().neg(); } if (peek() === "+") { i++; return unary(); } return power(); }
  function power(): R {
    let b = primary();
    while (peek() === "%") { i++; b = b.div(new R(100)); }
    if (peek() === "^") {
      i++;
      let neg = false; if (peek() === "-") { neg = true; i++; }
      const e = primary();
      if (!e.isInt() || bg(e.n) > 400n) throw new RangeError("exponent");
      b = neg ? b.pow(Number(e.n)).inv() : b.pow(Number(e.n));
    }
    return b;
  }
  function primary(): R {
    const t = tokens[i++];
    if (t === undefined) throw new RangeError("unexpected end");
    if (t === "(") { const v = expr(); if (tokens[i++] !== ")") throw new RangeError("paren"); return v; }
    if (t === "|") { const v = expr(); if (tokens[i++] !== "|") throw new RangeError("abs"); return v.sign() < 0 ? v.neg() : v; }
    if (t === "√") {
      let v: R;
      if (peek() === "(") { i++; v = expr(); if (tokens[i++] !== ")") throw new RangeError("sqrt"); }
      else v = primary();
      const r = v.sqrt(); if (!r) throw new RangeError("irrational"); return r;
    }
    if (/^[\d.]+$/.test(t)) return parseDec(t);
    throw new RangeError("token");
  }
  try {
    const v = expr();
    return i === tokens.length ? v : null;
  } catch (e) {
    if (e instanceof RangeError) return null;
    throw e;
  }
}

// ---------- polynomial arithmetic in one variable (exact rational coefficients) ----------
export type Poly = R[];
const ZERO = new R(0), ONE = new R(1);
function trim(p: Poly): Poly { let n = p.length; while (n > 1 && p[n - 1]!.n === 0n) n--; return p.slice(0, n); }
function pAdd(a: Poly, b: Poly): Poly { const n = Math.max(a.length, b.length); return trim(Array.from({ length: n }, (_, i) => (a[i] ?? ZERO).add(b[i] ?? ZERO))); }
function pSub(a: Poly, b: Poly): Poly { const n = Math.max(a.length, b.length); return trim(Array.from({ length: n }, (_, i) => (a[i] ?? ZERO).sub(b[i] ?? ZERO))); }
function pMul(a: Poly, b: Poly): Poly { const r = Array.from({ length: a.length + b.length - 1 }, () => ZERO); for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] = r[i + j]!.add(a[i]!.mul(b[j]!)); return trim(r); }
function pScale(a: Poly, k: R): Poly { return a.map((x) => x.mul(k)); }
function pPow(a: Poly, e: number): Poly { let r: Poly = [ONE]; for (let k = 0; k < e; k++) r = pMul(r, a); return r; }
function pEval(a: Poly, x: R): R { let v = ZERO; for (let i = a.length - 1; i >= 0; i--) v = v.mul(x).add(a[i]!); return v; }
function pDeriv(a: Poly): Poly { if (a.length <= 1) return [ZERO]; return trim(a.slice(1).map((c, i) => c.mul(new R(i + 1)))); }
function pIntegral(a: Poly): Poly { return [ZERO, ...a.map((c, i) => c.div(new R(i + 1)))]; }
function pDeg(a: Poly) { return a.length - 1; }
function pToString(a: Poly, v = "x"): string {
  const parts: string[] = [];
  for (let i = a.length - 1; i >= 0; i--) {
    const c = a[i]!; if (c.n === 0n) continue;
    const neg = c.sign() < 0, ac = neg ? c.neg() : c;
    const coef = ac.d === 1n ? (ac.n === 1n && i > 0 ? "" : ac.n.toString()) : "(" + ac.n + "/" + ac.d + ")";
    const sym = i === 0 ? "" : (i === 1 ? v : v + "^" + i);
    parts.push((parts.length ? (neg ? " - " : " + ") : (neg ? "-" : "")) + coef + sym);
  }
  return parts.join("") || "0";
}

/** Parse a polynomial expression in x. Returns null when the syntax is outside the supported domain. */
export function polyParse(src: string): Poly | null {
  let tokens: string[];
  try { tokens = lex(src.replace(/−/g, "-")); } catch { return null; }
  let i = 0;
  const peek = () => tokens[i];
  function expr(): Poly { let v = term(); while (peek() === "+" || peek() === "-") { const op = tokens[i++]!; const w = term(); v = op === "+" ? pAdd(v, w) : pSub(v, w); } return v; }
  function term(): Poly {
    let v = unary();
    for (;;) {
      const t = peek();
      if (t === "*" || t === "/" || t === "÷") { i++; const w = unary(); if (t === "*") v = pMul(v, w); else { if (pDeg(w) !== 0 || w[0]!.n === 0n) throw new RangeError("div"); v = pScale(v, w[0]!.inv()); } }
      else if (t === "(" || t === "x" || (t !== undefined && /^[\d.]/.test(t))) { const w = unary(); v = pMul(v, w); }
      else break;
    }
    return trim(v);
  }
  function unary(): Poly { if (peek() === "-") { i++; return pScale(unary(), new R(-1)); } if (peek() === "+") { i++; return unary(); } return power(); }
  function power(): Poly {
    let b = primary();
    if (peek() === "^") { i++; let neg = false; if (peek() === "-") { neg = true; i++; } const e = primary(); if (pDeg(e) !== 0 || !e[0]!.isInt() || neg) throw new RangeError("exp"); const n = Number(e[0]!.n); if (n > 30) throw new RangeError("exp"); b = pPow(b, n); }
    return b;
  }
  function primary(): Poly {
    const t = tokens[i++];
    if (t === undefined) throw new RangeError("end");
    if (t === "(") { const v = expr(); if (tokens[i++] !== ")") throw new RangeError("paren"); return v; }
    if (t === "x") return [ZERO, ONE];
    if (/^[\d.]+$/.test(t)) return [parseDec(t)];
    throw new RangeError("token");
  }
  try { const v = expr(); return i === tokens.length ? trim(v) : null; } catch (e) { if (e instanceof RangeError) return null; throw e; }
}

/** Exact quadratic roots (rational only). */
function quadRoots(p: Poly): R[] | null {
  if (pDeg(p) !== 2) return null;
  const [c, b, a] = [p[0]!, p[1]!, p[2]!];
  const delta = b.mul(b).sub(new R(4).mul(a).mul(c));
  if (delta.sign() < 0) return [];
  const s = delta.sqrt(); if (s === null) return null;
  return [b.neg().sub(s).div(a.mul(new R(2))), b.neg().add(s).div(a.mul(new R(2)))].sort((x, y) => x.cmp(y));
}

const VN_DIGIT: Record<string, number> = { "không": 0, "một": 1, "hai": 2, "ba": 3, "bốn": 4, "năm": 5, "sáu": 6, "bảy": 7, "tám": 8, "chín": 9, "tư": 4, "mười": 10 };
// cos of the special angles that give a rational value
const SPECIAL_SIN: Record<number, R> = { 0: new R(1), 60: new R(1, 2), 90: new R(0), 120: new R(-1, 2), 180: new R(-1) };
const SPECIAL_SQRT: Record<number, [number, number]> = { 0: [0, 1], 30: [1, 4], 45: [1, 2], 60: [3, 4], 90: [1, 1], 120: [3, 4], 135: [1, 2], 150: [1, 4] };

/** Coefficients of a linear expression a1·v1 + ... + ak·vk + c. */
function linCoefs(expr: string, vars: string[]): R[] | null {
  const e = expr.replace(/\s+/g, "").replace(/²/g, "^2").replace(/\+-/g, "-");
  const terms = e.replace(/-/g, "+-").split("+").filter(Boolean);
  const coefs: R[] = vars.map(() => ZERO); let c = ZERO;
  for (const t of terms) {
    const m = /^([+-]?\d*(?:[.,]\d+)?)([a-z])$/.exec(t);
    if (m) {
      const idx = vars.indexOf(m[2]!); if (idx < 0) return null;
      let raw = m[1]!; const sign = raw.startsWith("-") ? -1 : 1; raw = raw.replace(/^[+-]/, "");
      const val = raw === "" ? new R(sign) : new R(sign * Number(raw.replace(",", ".")));
      coefs[idx] = coefs[idx]!.add(val); continue;
    }
    if (/^[+-]?\d+(?:[.,]\d+)?$/.test(t)) { c = c.add(new R(Number(t.replace(",", ".")))); continue; }
    return null;
  }
  return [...coefs, c];
}
function simplifyRadStr(r: R): string {
  // exact square root of a positive rational; integer result, or integer × √squarefree
  if (r.n < 0n) return "không xác định";
  let num = r.n, den = r.d; let outN = 1n, outD = 1n;
  for (let p = 2n; p * p <= num; p++) while (num % (p * p) === 0n) { num /= p * p; outN *= p; }
  for (let p = 2n; p * p <= den; p++) while (den % (p * p) === 0n) { den /= p * p; outD *= p; }
  const outside = new R(outN, outD);
  if (num === 1n && den === 1n) return fmt(outside);
  if (outN === 1n && outD === 1n) return "√(" + (num === den ? num.toString() : num + "/" + den) + ")";
  return (outside.d === 1n ? outside.n.toString() : "(" + outside.n + "/" + outside.d + ")") + "√(" + (num === den ? num.toString() : num + "/" + den) + ")";
}
function powBig(base: bigint, exp: bigint): bigint { let r = 1n, b = base, e = exp; while (e > 0n) { if (e & 1n) r *= b; b *= b; e >>= 1n; } return r; }
function logExact(base: number, arg: R): R | null {
  if (base <= 0 || base === 1 || arg.sign() <= 0) return null;
  for (let k = 0; k <= 30; k++) if (new R(powBig(BigInt(base), BigInt(k))).cmp(arg) === 0) return new R(k);
  for (let k = 1; k <= 30; k++) if (new R(1, powBig(BigInt(base), BigInt(k))).cmp(arg) === 0) return new R(-k);
  return null;
}
function countTrig(fn: "sin" | "cos", val: number, k: number): number {
  // solutions on [0; kπ], k a non-negative integer
  let count = 0;
  const push = (x: number) => { if (x >= -1e-12 && x <= k * Math.PI + 1e-12) count++; };
  for (let m = -50; m <= 50; m++) {
    if (fn === "cos") {
      if (val === 0) push(Math.PI / 2 + m * Math.PI);
      else if (val === 1) push(2 * Math.PI * m);
      else if (val === -1) push(Math.PI + 2 * Math.PI * m);
    } else {
      if (val === 0) push(m * Math.PI);
      else if (val === 1) push(Math.PI / 2 + 2 * Math.PI * m);
      else if (val === -1) push(-Math.PI / 2 + 2 * Math.PI * m);
    }
  }
  // double-check boundaries far from floating error
  return count;
}
function fracFrom(s: string): R | null {
  const cleaned = s.replace(/\s+/g, "").replace(/−/g, "-");
  const m = /^(-?)\(?(-?\d+)\)?\/(\d+)$/.exec(cleaned) ?? /^(-?)\(?(-?\d+)\)?\/\(?(\d+)\)?$/.exec(cleaned);
  if (m) { const sign = m[1] === "-" ? -1 : 1; return new R(sign * Number(m[2]), Number(m[3])); }
  if (/^-?\d+(?:[.,]\d+)?$/.test(cleaned)) return new R(Number(cleaned.replace(",", ".")));
  return null;
}

export function schoolMath(raw: string): Reply | undefined {
  let s = raw.normalize("NFC").trim().replace(/\s+/g, " ").replace(/\s*\.\s*$/, "").replace(/[?]$/,"");
  if (!s || s.length > 400) return undefined;
  s = s.replace(/−/g, "-");
  const low = s.toLowerCase();
  try {
    // ======================= 1. Pure arithmetic expressions =======================
    const calc = /^(?:tính giá trị của|tính nhanh|tính tiền|tính)\s*:?\s*(.+)$/i.exec(s);
    if (calc) {
      const body = calc[1]!.replace(/[.]$/,"");
      if (/^[0-9\s+\-*/×÷·:^().,²³%√|]+$/.test(body)) {
        const r = ratEval(body);
        if (r) return outR("Thực hiện đúng thứ tự: ngoặc, lũy thừa, nhân chia, rồi cộng trừ.", body + " = " + fmt(r, body.includes(",")), r, "", body.includes(","));
      }
      if (/^giá trị của /i.test(calc[0]!)) { /* handled below */ }
    }
    // "X bằng" / "X bằng bao nhiêu" with a pure expression X
    const bare = /^(?:giá trị của\s+)?(.+?)\s+bằng(?:\s+bao nhiêu)?$/i.exec(s);
    if (bare) {
      const body = bare[1]!.trim();
      if (/^[0-9()+\-*/×÷·:^.,²³√|]+$/.test(body) && /[+\-*/×÷·:^√|]/.test(body)) {
        const r = ratEval(body);
        if (r) return outR("Tính biểu thức theo thứ tự ưu tiên của phép toán.", body + " = " + fmt(r, body.includes(",")), r, "", body.includes(","));
      }
    }
    // "Giá trị của biểu thức P tại x = v"
    const evalAt = /^(?:giá trị của (?:biểu thức )?|cho (?:hàm số )?)?(.+?)\s+(?:tại|khi)\s*x\s*=\s*(-?\d+(?:[.,]\d+)?)(?:\s*là|\s*bằng)?\s*$/i.exec(s);
    if (evalAt) {
      const expr = evalAt[1]!.replace(/^(?:cho hàm số|hàm số)\s+/i, "");
      const yMatch = /^y\s*=\s*(.+)$/i.exec(expr);
      const poly = polyParse((yMatch ? yMatch[1]! : expr).replace(/^giá trị của biểu thức\s+/i, ""));
      if (poly && (yMatch || /x/.test(expr))) {
        const xv = parseDec(evalAt[2]!.replace(",", "."));
        const val = pEval(poly, xv);
        return outR("Thay giá trị của x vào biểu thức rồi tính theo thứ tự phép toán.", pToString(poly) + " tại x = " + fmt(xv) + " bằng " + fmt(val), val);
      }
    }
    // "Thu gọn ax+bx-cx" and similar polynomial simplification
    const combine = /^(?:thu gọn|rút gọn biểu thức)\s+(.+)$/i.exec(s);
    if (combine && /x/.test(combine[1]!) && !/[√/]/.test(combine[1]!)) {
      const poly = polyParse(combine[1]!);
      if (poly) return out("Nhóm các hạng đồng dạng (cùng phần biến) rồi cộng hệ số.", pToString(poly), pToString(poly));
    }
    // fraction of a quantity: "a/b của c bằng (bao nhiêu)?"
    const fracOf = /^\(?(-?\d+)\)?\s*\/\s*\(?(\d+)\)?\s+của\s+(\d+(?:[.,]\d+)?)\s*(?:bằng(?:\s+bao nhiêu)?)?[?]?$/i.exec(s);
    if (fracOf) {
      const [_, a, b, c] = fracOf; const r = new R(Number(c!.replace(",", "."))).mul(new R(Number(a!), Number(b!)));
      return outR("Lấy số lượng nhân với phân số đã cho.", c + " × " + a + "/" + b + " = " + fmt(r), r);
    }

    // ======================= 2. Equations and algebra =======================
    const eqTry = (expr: string, textForWork?: string): Reply | undefined => {
      const parts = expr.split("=");
      if (parts.length !== 2) return undefined;
      const L = polyParse(parts[0]!), Rr = polyParse(parts[1]!);
      if (!L || !Rr) return undefined;
      const p = pSub(L, Rr); const d = pDeg(p);
      if (d === 1) {
        const root = p[0]!.neg().div(p[1]!);
        if (root.d === 1n) return out("Chuyển hạng chứa x sang một vế, hạng tự do sang vế kia rồi chia cho hệ số của x.", (textForWork ?? pToString(L) + " = " + pToString(Rr)) + " ⇒ x = " + fmt(root), "x = " + fmt(root));
      }
      if (d === 2) {
        const roots = quadRoots(p);
        if (roots) return out("Tính biệt thức Δ = b² − 4ac rồi dùng công thức nghiệm.", pToString(p) + " = 0, Δ = " + fmt(p[1]!.mul(p[1]!).sub(new R(4).mul(p[2]!).mul(p[0]!))), roots.length ? "x = " + roots.map((r) => fmt(r)).join(" hoặc x = ") : "Vô nghiệm");
      }
      return undefined;
    };
    const solve = /^(?:giải|tìm (?:số nguyên )?x,?\s*biết)\s+(?:phương trình\s+)?(.+)$/i.exec(s);
    if (solve) {
      const body = solve[1]!.replace(/[.]$/,"");
      const ans = eqTry(body);
      if (ans) return ans;
    }
    // quadratic facts
    const quadFact = /^(tổng hai nghiệm|tích hai nghiệm|có tích hai nghiệm|biệt thức Δ)\s+của phương trình\s+(.+?)=0\s*(?:là|bằng)?$/i.exec(s);
    if (quadFact) {
      const poly = polyParse(quadFact[2]!.trim());
      if (poly && pDeg(poly) === 2) {
        const [c, b, a] = [poly[0]!, poly[1]!, poly[2]!];
        const kind = quadFact[1]!.toLowerCase();
        if (kind.includes("biệt thức")) { const d = b.mul(b).sub(new R(4).mul(a).mul(c)); return out("Tính Δ = b² − 4ac, giữ đúng dấu của b và c.", "Δ = (" + fmt(b) + ")² − 4·(" + fmt(a) + ")·(" + fmt(c) + ") = " + fmt(d), fmt(d)); }
        if (kind.includes("tổng")) { const t = b.neg().div(a); return out("Theo định lý Viète, tổng hai nghiệm bằng −b/a.", "x₁ + x₂ = −(" + fmt(b) + ")/(" + fmt(a) + ") = " + fmt(t), fmt(t)); }
        const pr = c.div(a); return out("Theo định lý Viète, tích hai nghiệm bằng c/a.", "x₁·x₂ = (" + fmt(c) + ")/(" + fmt(a) + ") = " + fmt(pr), fmt(pr));
      }
    }
    const larger = /^nghiệm lớn hơn của phương trình\s+(.+?)=0(?:\s+là|\s+bằng)?$/i.exec(s);
    if (larger) {
      const poly = polyParse(larger[1]!.trim());
      if (poly) {
        const roots = pDeg(poly) === 2 ? quadRoots(poly) : null;
        if (roots && roots.length) return out("Đưa về dạng tích hoặc dùng công thức nghiệm rồi chọn nghiệm lớn hơn.", pToString(poly) + " = 0 có các nghiệm " + roots.map((r) => fmt(r)).join("; ") + ".", fmt(roots[roots.length - 1]!));
      }
    }
    // 2x2 linear system
    const sys = /^hệ\s+(.+?)\s+có nghiệm\s*\(x;y\)\.?\s*giá trị của x là$/i.exec(s);
    if (sys) {
      const eqs = sys[1]!.split(";").map((e) => e.trim());
      if (eqs.length === 2) {
        const lin = (e: string) => {
          // parse a*x + b*y = c
          const [lhs, rhs] = e.split("=");
          const norm = lhs!.replace(/\s+/g, "").replace(/-/g, "+-");
          let a = 0, b = 0;
          for (const term of norm.split("+")) {
            if (!term) continue;
            if (term.endsWith("x")) a += term === "x" ? 1 : term === "-x" ? -1 : Number(term.slice(0, -1));
            else if (term.endsWith("y")) b += term === "y" ? 1 : term === "-y" ? -1 : Number(term.slice(0, -1));
            else if (/^-?\d+$/.test(term)) b += 0;
            else return null;
          }
          if (!rhs || !/^-?\d+$/.test(rhs.trim())) return null;
          return [a, b, Number(rhs)] as [number, number, number];
        };
        const e1 = lin(eqs[0]!), e2 = lin(eqs[1]!);
        if (e1 && e2) {
          const det = e1[0] * e2[1] - e2[0] * e1[1];
          if (det !== 0) {
            const x = new R(e1[2] * e2[1] - e2[2] * e1[1], det);
            return out("Dùng phương pháp cộng đại số hoặc thế để khử y, giải ra x.", "Hệ số định thức D = " + det + ", x = (" + e1[2] + "·" + e2[1] + " − " + e2[2] + "·" + e1[1] + ")/D.", "x = " + fmt(x));
          }
        }
      }
    }
    // Factor monic quadratic with integer roots
    const factor = /^phân tích\s+(.+?)\s+thành nhân tử$/i.exec(s);
    if (factor) {
      const poly = polyParse(factor[1]!);
      if (poly && pDeg(poly) === 2 && poly[2]!.d === 1n && poly[2]!.n === 1n && poly[1]!.isInt() && poly[0]!.isInt()) {
        const b = Number(poly[1]!.n), c = Number(poly[0]!.n);
        for (let p = -Math.abs(c) - 1; p <= Math.abs(c) + 1; p++) {
          if (p !== 0 && c % p !== 0) continue;
          const q = c / p;
          if (p + q === b) {
            const rootP = -p, rootQ = -q;
            const line = (r: number) => r === 0 ? "x" : r > 0 ? "(x - " + r + ")" : "(x + " + -r + ")";
            const ans = rootP === rootQ ? line(rootP) + "²" : line(rootP) + line(rootQ);
            return out("Tìm hai số có tổng bằng hệ số b và tích bằng hệ số c.", "Tách " + pToString(poly) + " = " + ans + " rồi kiểm tra lại bằng khai triển.", ans);
          }
        }
      }
    }
    // Binomial coefficient: hệ số của x^k trong (x+a)^n
    const binom = /^hệ số của x(?:\^(\d+)|²|³)? trong khai triển \(x\s*([+-])\s*(\d+)\)(?:\^(\d+))? là$/i.exec(s);
    if (binom) {
      const k = binom[1] ? Number(binom[1]) : /^hệ số của x²/.test(low) ? 2 : /^hệ số của x³/.test(low) ? 3 : 1, sign = binom[2] === "-" ? -1 : 1, a = Number(binom[3]), n = binom[4] ? Number(binom[4]) : 1;
      if (k <= n && n <= 30) {
        let c = 1n; for (let j = 1; j <= k; j++) c = c * BigInt(n - j + 1) / BigInt(j);
        const coef = c * BigInt(a) ** BigInt(n - k) * BigInt(sign) ** BigInt(n - k);
        return out("Số hạng chứa x^k trong (x+a)^n có hệ số C(n,k)·a^(n−k).", "C(" + n + "," + k + ")·(" + (sign < 0 ? "-" : "") + a + ")^" + (n - k) + " = " + coef, coef.toString());
      }
    }
    // Rational expression value: (x²-a)/(x-b) at x=v
    const ratio = /^rút gọn rồi tính giá trị của\s+\((.+?)\)\s*\/\s*\((.+?)\)\s+tại\s+x\s*=\s*(-?\d+)$/i.exec(s);
    if (ratio) {
      const num = polyParse(ratio[1]!), den = polyParse(ratio[2]!), xv = new R(Number(ratio[3]));
      if (num && den) {
        const dv = pEval(den, xv);
        if (dv.sign() === 0) return out("Mẫu số bằng 0 nên giá trị không xác định tại điểm này.", "Thay x = " + fmt(xv) + " vào mẫu số được 0.", "Không xác định");
        const v = pEval(num, xv).div(dv);
        return outR("Rút gọn phân thức (nếu mẫu khác 0) rồi thay giá trị x đã cho.", "Tại x = " + fmt(xv) + ": (" + pToString(num) + ")/(" + pToString(den) + ") = " + fmt(v), v);
      }
    }
    // absolute value of an integer and bare powers/products
    const absVal = /^\|\s*(-?\d+)\s*\|(?: bằng)?$/i.exec(s);
    if (absVal) { const n = Math.abs(Number(absVal[1])); return outInt("Giá trị tuyệt đối là khoảng cách từ số đó đến 0 trên trục số, luôn không âm.", "|" + absVal[1] + "| = " + n + ".", n); }
    const barePow = /^([0-9^²³×·:./\s()-]+)\s+bằng$/i.exec(s);
    if (barePow && /[\^×²³:.]/.test(barePow[1]!)) { const r = ratEval(barePow[1]!); if (r) return outR("Thực hiện lũy thừa trước, rồi nhân chia theo thứ tự từ trái sang phải.", barePow[1]!.trim() + " = " + fmt(r) + ".", r); }
    // ======================= 3. Elementary arithmetic & number sense =======================
    const whichBigger = /^số nào lớn hơn[ :,]+(\d+) hay (\d+)\??$/i.exec(s);
    if (whichBigger) {
      const a = Number(whichBigger[1]), b = Number(whichBigger[2]);
      if (a !== b) return out("So sánh hai số theo hàng từ lớn đến bé.", a + " và " + b + ": " + Math.max(a, b) + " lớn hơn.", "Số " + Math.max(a, b));
    }
    const composeNum = /^số gồm\s+(\d+)\s+trăm,?\s+(\d+)\s+chục(?:\s+và\s+(\d+)\s+đơn vị)?\s*(?:là(?:\s+số nào)?|bằng)\s*$/i.exec(s);
    if (composeNum) {
      const n = Number(composeNum[1]) * 100 + Number(composeNum[2]) * 10 + Number(composeNum[3] ?? 0);
      return outInt("Mỗi trăm là 100, mỗi chục là 10, mỗi đơn vị là 1.", composeNum[1] + " trăm + " + composeNum[2] + " chục" + (composeNum[3] ? " + " + composeNum[3] + " đơn vị" : "") + " = " + n + ".", n);
    }
    const compose2 = /^số gồm\s+(\d+)\s+chục(?:\s+và\s+(\d+)\s+đơn vị)?\s*(?:là(?:\s+số nào)?|bằng)\s*$/i.exec(s);
    if (compose2) {
      const n = Number(compose2[1]) * 10 + Number(compose2[2] ?? 0);
      return outInt("Mỗi chục là 10, cộng thêm số đơn vị.", compose2[1] + " chục" + (compose2[2] ? " và " + compose2[2] + " đơn vị" : "") + " = " + n + ".", n);
    }
    const neighbour = /^số liền (sau|trước) của\s+(\d+)\s+là(?:\s+số nào|\s+bao nhiêu)?\??$/i.exec(s);
    if (neighbour) {
      const n = Number(neighbour[2]) + (neighbour[1] === "sau" ? 1 : -1);
      return outInt("Trên tia số, số liền sau hơn 1 đơn vị, số liền trước kém 1 đơn vị.", neighbour[2] + (neighbour[1] === "sau" ? " + 1" : " − 1") + " = " + n + ".", n);
    }
    const clock = /lên xe lúc\s+(\d+)\s+giờ sáng\.?\s+sau\s+(\d+)\s+giờ.*?là mấy giờ\??$/i.exec(low);
    if (clock) {
      const t = Number(clock[1]) + Number(clock[2]);
      return outInt("Cộng số giờ đã đi vào giờ xuất phát.", clock[1] + " giờ + " + clock[2] + " giờ = " + t + " giờ.", t, "giờ");
    }
    // one-step add / subtract stories
    const more = /(?:^có|^[a-zà-ỹ]+ có)\s+(\d+)\s+[^,.]+,?\s+(?:được cho thêm|thêm)\s+(\d+)/i.exec(low);
    if (more && /(bao nhiêu|có tất cả|hỏi còn|còn lại)/.test(low) && !/còn lại/.test(low)) {
      const r = new R(Number(more[1]) + Number(more[2]));
      return outR("Thêm vào nghĩa là dùng phép cộng.", more[1] + " + " + more[2] + " = " + fmt(r) + ".", r);
    }
    const less = /^có\s+(\d+)\s+(.+?),\s*(\d+)\s+\2\s+(?:bị vỡ|bay đi|xuống ao|đã được ăn|đã bán|bị mất).*?còn lại/i.exec(low);
    if (less) {
      const a = Number(less[1]), b = Number(less[3]);
      if (b <= a) return outR("Bớt đi một phần nghĩa là dùng phép trừ.", a + " − " + b + " = " + (a - b) + ".", new R(a - b));
    }
    const groups = /^có\s+(\d+)\s+(túi|hàng|hộp|bó|đĩa|nhóm),?\s+mỗi\s+\2\s+(?:có\s+)?(\d+)\s+(.+?)(?:\.|,)?\s+hỏi có tất cả bao nhiêu/i.exec(low);
    if (groups) {
      const a = Number(groups[1]), b = Number(groups[3]);
      // the unit asked at the end may be shorter than the noun after the second number
      const unit = /bao nhiêu\s+([a-zà-ỹ ]+?)\??$/i.exec(low)?.[1]?.trim() ?? "";
      return outR("Mỗi nhóm có cùng số lượng nên dùng phép nhân.", a + " × " + b + " = " + (a * b) + ".", new R(a * b), unit);
    }
    const share = /^chia đều\s+(\d+)\s+(.+?)\s+vào\s+(\d+)\s+(túi|hộp|đĩa|nhóm|phần).*?(?:một|mỗi)\s+\4\s+có bao nhiêu/i.exec(low);
    if (share) {
      const r = new R(Number(share[1]), Number(share[3]));
      return outR("Chia đều là dùng phép chia.", share[1] + " : " + share[3] + " = " + fmt(r) + ".", r);
    }
    const change = /mua vở giá\s+(\d+)\s+nghìn đồng và bút giá\s+(\d+)\s+nghìn đồng\.?\s+\w+\s+đưa\s+(\d+)\s+nghìn đồng.*?nhận lại bao nhiêu nghìn đồng\??$/i.exec(low);
    if (change) {
      const a = Number(change[1]), b = Number(change[2]), c = Number(change[3]);
      if (a + b <= c) return outR("Tính tổng tiền mua rồi lấy số tiền đưa trừ đi.", "(" + c + " − " + a + " − " + b + ") nghìn đồng = " + (c - a - b) + " nghìn đồng.", new R(c - a - b), "nghìn đồng");
    }
    const grown = /^gấp\s+(\d+)\s+lên\s+(\d+)\s+lần được$/i.exec(low);
    if (grown) return outR("Gấp lên n lần nghĩa là nhân với n.", grown[1] + " × " + grown[2] + " = " + Number(grown[1]) * Number(grown[2]) + ".", new R(Number(grown[1]) * Number(grown[2])));
    const shrunk = /^giảm\s+(\d+)\s+đi\s+(\d+)\s+lần được$/i.exec(low);
    if (shrunk) return outR("Giảm đi n lần nghĩa là chia cho n.", shrunk[1] + " : " + shrunk[2] + " = " + Number(shrunk[1]) / Number(shrunk[2]) + ".", new R(Number(shrunk[1]), Number(shrunk[2])));
    const divRem = /^phép chia\s+(\d+)\s*÷\s*(\d+)\s+có số dư là$/i.exec(s);
    if (divRem) {
      const a = Number(divRem[1]), b = Number(divRem[2]);
      if (b > 0) return outInt("Lấy số lớn nhất nhỏ hơn hoặc bằng số bị chia mà chia hết cho số chia, rồi trừ đi.", a + " = " + Math.floor(a / b) + " × " + b + " + " + (a % b) + ".", a % b);
    }
    const partWord = /^một (nửa|phần ([a-zà-ỹ]+)) của\s+(\d+)\s+(.+?)\s+là bao nhiêu/i.exec(low);
    if (partWord) {
      const div = partWord[1] === "nửa" ? 2 : VN_DIGIT[partWord[2]!];
      if (div) { const r = new R(Number(partWord[3]), div); const unit = /bao nhiêu\s+([a-zà-ỹ ]+?)\??$/i.exec(low)?.[1]?.trim(); return outR("Chia thành " + div + " phần bằng nhau.", partWord[3] + " : " + div + " = " + fmt(r) + ".", r, unit); }
    }
    const polyline = /^đường gấp khúc gồm ba đoạn dài\s+(\d+)\s*cm,?\s*(\d+)\s*cm và\s+(\d+)\s*cm.*?(?:là|bằng)\s*$/i.exec(low);
    if (polyline) { const sum = Number(polyline[1]) + Number(polyline[2]) + Number(polyline[3]); return outInt("Độ dài đường gấp khúc bằng tổng độ dài các đoạn.", polyline[1] + " + " + polyline[2] + " + " + polyline[3] + " = " + sum + " cm.", sum, "cm"); }
    const boxFill = /^số thích hợp điền vào ô trống:\s*□\s*([+-])\s*(\d+)\s*=\s*(-?\d+)$/i.exec(s);
    if (boxFill) {
      const op = boxFill[1]!, a = Number(boxFill[2]), b = Number(boxFill[3]);
      const x = op === "+" ? b - a : b + a;
      return outInt("Gọi số cần tìm là x, chuyển phép cộng thành phép trừ (hoặc ngược lại).", "x " + op + " " + a + " = " + b + " ⇒ x = " + x + ".", x);
    }
    const longestShortest = /^ba sợi dây dài\s+(\d+)\s*cm,?\s*(\d+)\s*cm và\s+(\d+)\s*cm\.?\s*dây dài nhất hơn dây ngắn nhất bao nhiêu cm\??$/i.exec(low);
    if (longestShortest) {
      const a = [Number(longestShortest[1]), Number(longestShortest[2]), Number(longestShortest[3])];
      const diff = Math.max(...a) - Math.min(...a);
      return outInt("Tìm số lớn nhất và số nhỏ nhất rồi trừ đi.", Math.max(...a) + " − " + Math.min(...a) + " = " + diff + " cm.", diff, "cm");
    }
    const courtyard = /^sân hình chữ nhật dài\s+(\d+)\s*m,?\s*rộng\s+(\d+)\s*m\.?\s*mỗi viên gạch phủ kín\s+([\d,.]+)\s*m²\.?\s*đã lát\s+(\d+)\s*viên\.?\s*cần thêm bao nhiêu viên(?: gạch)?(?: để lát kín sân)?\??$/i.exec(low);
    if (courtyard) {
      const area = new R(Number(courtyard[1])).mul(new R(Number(courtyard[2])));
      const tile = parseDec(courtyard[3]!.replace(",", "."));
      const need = area.div(tile);
      if (!need.isInt()) return undefined;
      const added = need.sub(new R(Number(courtyard[4])));
      return outR("Tính diện tích sân, chia cho diện tích một viên để biết tổng số viên, rồi trừ số đã lát.", "Diện tích sân: " + courtyard[1] + " × " + courtyard[2] + " = " + fmt(area) + " m². Tổng số viên: " + fmt(need) + ". Cần thêm: " + fmt(need) + " − " + courtyard[4] + " = " + fmt(added) + " viên.", added, "viên");
    }
    const averageThree = /^trung bình cộng của (?:ba|3) số\s+(-?\d+),\s*(-?\d+)\s+và\s+(-?\d+)\s+là$/i.exec(low);
    if (averageThree) {
      const r = new R(Number(averageThree[1]) + Number(averageThree[2]) + Number(averageThree[3]), 3);
      return outR("Muốn tìm trung bình cộng, lấy tổng chia cho số các số hạng.", "(" + averageThree[1] + " + " + averageThree[2] + " + " + averageThree[3] + ") : 3 = " + fmt(r) + ".", r);
    }
    const sumDiff = /^hai số có tổng\s+(-?\d+)\s+và hiệu\s+(-?\d+)\.?\s*số lớn là$/i.exec(low);
    if (sumDiff) {
      const r = new R(Number(sumDiff[1]) + Number(sumDiff[2]), 2);
      return outR("Số lớn = (tổng + hiệu) : 2.", "(" + sumDiff[1] + " + " + sumDiff[2] + ") : 2 = " + fmt(r) + ".", r);
    }
    const roundThousand = /^làm tròn số\s+(\d+)\s+đến hàng nghìn được$/i.exec(low);
    if (roundThousand) {
      const n = Number(roundThousand[1]); const ans = Math.round(n / 1000) * 1000;
      return outInt("Xét chữ số hàng trăm: từ 5 trở lên thì làm tròn lên, nhỏ hơn 5 thì giữ nguyên hàng nghìn.", n + " có chữ số hàng trăm là " + Math.floor(n / 100) % 10 + " nên làm tròn thành " + ans + ".", ans);
    }
    // unit conversions
    const convert = /^([\d,.]+)\s*([a-zà-ỹ²]+(?:\s+[a-zà-ỹ²]+)?)\s+bằng bao nhiêu\s+([a-zà-ỹ²]+(?:\s+[a-zà-ỹ²]+)?)\??$/i.exec(low);
    if (convert) {
      const factors: Record<string, number> = { "m": 1, "dm": 0.1, "cm": 0.01, "km": 1000, "m²": 1, "dm²": 0.01, "cm²": 0.0001, "km²": 1e6, "ha": 1e4, "tấn": 1, "tạ": 0.1, "yến": 0.01, "kg": 0.001, "g": 1e-6, "thế kỉ": 1, "năm": 100, "ngày": 1, "giờ": 1 / 24, "phút": 1 / 1440, "giây": 1 / 86400 };
      const from = convert[2]!, to = convert[3]!;
      if (factors[from] !== undefined && factors[to] !== undefined && Number.isFinite(factors[from]!) && Number.isFinite(factors[to]!)) {
        const val = parseDec(convert[1]!.replace(",", "."));
        let ratioF: R;
        const map: [string, string, number | string][] = [["m", "cm", 100], ["dm", "cm", 10], ["m", "dm", 10], ["m²", "dm²", 100], ["thế kỉ", "năm", 100], ["tấn", "kg", 1000], ["tạ", "kg", 100], ["yến", "kg", 10], ["giờ", "phút", 60], ["phút", "giây", 60], ["ngày", "giờ", 24], ["km", "m", 1000], ["kg", "g", 1000], ["l", "ml", 1000]];
        const hit = map.find((m) => m[0] === from && m[1] === to);
        if (hit) {
          ratioF = new R(Number(hit[2]));
          const ans = val.mul(ratioF);
          return outR("1 " + from + " = " + hit[2] + " " + to + ", nên nhân số đo với hệ số đổi.", convert[1] + " × " + hit[2] + " = " + fmt(ans) + " " + to + ".", ans, to);
        }
      }
    }
    // ======================= 4. Percentages, proportion, work, dice =======================
    const percentOf = /^(\d+(?:[.,]\d+)?)% của\s+(\d+(?:[.,]\d+)?)\s*(?:bằng bao nhiêu|bằng|là bao nhiêu)?\??$/i.exec(low);
    if (percentOf) {
      const p = new R(percentOf[1]!.replace(",", ".")), a = new R(percentOf[2]!.replace(",", "."));
      const r = a.mul(p).div(new R(100));
      return outR("a% của b bằng b × a : 100.", percentOf[2] + " × " + percentOf[1] + "% = " + fmt(r) + ".", r, "", percentOf[2]!.includes(","));
    }
    const whatPercent = /^(\d+(?:[.,]\d+)?)\s+là bao nhiêu phần trăm của\s+(\d+(?:[.,]\d+)?)\??$/i.exec(low);
    if (whatPercent) {
      const a = new R(whatPercent[1]!.replace(",", ".")), b = new R(whatPercent[2]!.replace(",", "."));
      const r = a.div(b).mul(new R(100));
      return outR("Lấy số thứ nhất chia số thứ hai rồi nhân 100 để đổi ra phần trăm.", whatPercent[1] + " : " + whatPercent[2] + " × 100% = " + fmt(r) + "%.", r, "%");
    }
    const fracNumber = /^\(?(\d+)\)?\s*\/\s*\(?(\d+)\)?\s+của một số bằng\s+(\d+(?:[.,]\d+)?)\.?\s*số đó là$/i.exec(low);
    if (fracNumber) {
      const a = new R(Number(fracNumber[1]), Number(fracNumber[2])), c = new R(fracNumber[3]!.replace(",", "."));
      const r = c.div(a);
      return outR("Gọi số cần tìm là x: (a/b)·x = c nên x = c : (a/b).", fracNumber[3] + " : (" + fracNumber[1] + "/" + fracNumber[2] + ") = " + fmt(r) + ".", r);
    }
    const ratioShare = /^hai số x và y tỉ lệ với\s+(\d+)\s+và\s+(\d+),?\s*biết x\+y=(-?\d+)\.?\s*giá trị của x là$/i.exec(low);
    if (ratioShare) {
      const a = Number(ratioShare[1]), b = Number(ratioShare[2]), total = Number(ratioShare[3]);
      const x = new R(total * a, a + b);
      return outR("Theo tính chất dãy tỉ số bằng nhau: x/a = y/b = (x+y)/(a+b).", "x = " + total + " × " + a + "/(" + a + "+" + b + ") = " + fmt(x) + ".", x);
    }
    const inverseWork = /^(\d+)\s+người làm xong một công việc trong\s+(\d+)\s+ngày\.?\s*với cùng năng suất,?\s+(\d+)\s+người làm xong trong bao nhiêu ngày\??$/i.exec(low);
    if (inverseWork) {
      const a = Number(inverseWork[1]), b = Number(inverseWork[2]), c = Number(inverseWork[3]);
      if (c > 0) { const r = new R(a * b, c); return outR("Tổng lượng công việc là a × b (người·ngày); chia cho số người mới ra số ngày.", a + " × " + b + " : " + c + " = " + fmt(r) + " ngày.", r, "ngày"); }
    }
    const dice = /^gieo một con xúc xắc cân đối\.?\s*xác suất xuất hiện mặt có số chấm\s+(nhỏ hơn|nhỏ hơn hoặc bằng|lớn hơn|lớn hơn hoặc bằng|chia hết cho|chẵn|lẻ|là số nguyên tố)\s*(\d+)?\s*(?:là|bằng)?\??$/i.exec(low);
    if (dice) {
      const kind = dice[1]!, n = Number(dice[2] ?? 0);
      const good = [1, 2, 3, 4, 5, 6].filter((x) => kind === "nhỏ hơn" ? x < n : kind === "nhỏ hơn hoặc bằng" ? x <= n : kind === "lớn hơn" ? x > n : kind === "lớn hơn hoặc bằng" ? x >= n : kind === "chia hết cho" ? n > 0 && x % n === 0 : kind === "chẵn" ? x % 2 === 0 : kind === "lẻ" ? x % 2 === 1 : [2, 3, 5].includes(x));
      const r = new R(good.length, 6);
      return outR("Sáu mặt đồng khả năng; đếm số mặt thỏa điều kiện rồi chia cho 6.", "Các mặt thỏa mãn: {" + good.join(", ") + "}, có " + good.length + " kết quả thuận lợi trên 6.", r);
    }
    // ======================= 5. Geometry (2D/3D) =======================
    const pythHyp = /^tam giác vuông (?:có hai cạnh góc vuông|cạnh góc vuông)\s+(\d+(?:[.,]\d+)?)\s*cm và\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*cạnh huyền(?:\s+dài|\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (pythHyp) {
      const a = parseDec(pythHyp[1]!.replace(",", ".")), b = parseDec(pythHyp[2]!.replace(",", "."));
      const sq = a.mul(a).add(b.mul(b)); const root = sq.sqrt();
      if (root) return outR("Định lý Pythagore: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.", "c = √(" + fmt(a.mul(a)) + " + " + fmt(b.mul(b)) + ") = √" + fmt(sq) + " = " + fmt(root) + " cm.", root, "cm");
    }
    const pythLeg = /^tam giác vuông có cạnh huyền\s+(\d+(?:[.,]\d+)?)\s*cm và một cạnh góc vuông\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*cạnh góc vuông còn lại(?:\s+dài|\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (pythLeg) {
      const c = parseDec(pythLeg[1]!.replace(",", ".")), a = parseDec(pythLeg[2]!.replace(",", "."));
      const sq = c.mul(c).sub(a.mul(a)); if (sq.sign() < 0) return out("Cạnh góc vuông phải nhỏ hơn cạnh huyền.", "Kiểm tra " + fmt(a) + " < " + fmt(c) + ": không thỏa.", "Không tồn tại tam giác");
      const root = sq.sqrt();
      if (root) return outR("Định lý Pythagore: cạnh góc vuông còn lại bằng căn của (cạnh huyền² − cạnh góc vuông²).", "b = √(" + fmt(c.mul(c)) + " − " + fmt(a.mul(a)) + ") = √" + fmt(sq) + " = " + fmt(root) + " cm.", root, "cm");
    }
    const rect = /^hình chữ nhật (?:dài|cạnh)\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*(?:rộng|cạnh)\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*?(?:bao nhiêu|là|bằng)?\s*$/i.exec(low);
    const rect2 = /^hình chữ nhật dài\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*rộng\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích)\s+bằng(?:\s+bao nhiêu)?\??$/i.exec(low);
    const rm = rect ?? rect2;
    if (rm) {
      const a = parseDec(rm[1]!.replace(",", ".")), b = parseDec(rm[2]!.replace(",", "."));
      if (rm[3]!.toLowerCase() === "chu vi") { const r = a.add(b).mul(new R(2)); return outR("Chu vi hình chữ nhật = 2 × (dài + rộng).", "2 × (" + fmt(a) + " + " + fmt(b) + ") = " + fmt(r) + " cm.", r, "cm"); }
      const r = a.mul(b); return outR("Diện tích hình chữ nhật = dài × rộng (cùng đơn vị).", fmt(a) + " × " + fmt(b) + " = " + fmt(r) + " cm².", r, "cm²");
    }
    const square = /^hình vuông cạnh\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*$/i.exec(low);
    if (square) {
      const a = parseDec(square[1]!.replace(",", "."));
      if (square[2]!.toLowerCase() === "chu vi") { const r = a.mul(new R(4)); return outR("Chu vi hình vuông = cạnh × 4.", fmt(a) + " × 4 = " + fmt(r) + " cm.", r, "cm"); }
      const r = a.mul(a); return outR("Diện tích hình vuông = cạnh × cạnh.", fmt(a) + " × " + fmt(a) + " = " + fmt(r) + " cm².", r, "cm²");
    }
    const tri = /^(?:tam giác|một tam giác) (?:có )?đáy\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*(?:chiều )?cao\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*diện tích(?:\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (tri) {
      const a = parseDec(tri[1]!.replace(",", ".")), h = parseDec(tri[2]!.replace(",", "."));
      const r = a.mul(h).div(new R(2)); const d = r.decimal();
      return outR("Diện tích tam giác = (đáy × chiều cao) : 2.", "(" + fmt(a) + " × " + fmt(h) + ") : 2 = " + (d ?? fmt(r)) + " cm².", r, "cm²", d !== null);
    }
    const trap = /^hình thang có hai đáy\s+(\d+(?:[.,]\d+)?)\s*cm và\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*chiều cao\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*diện tích(?:\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (trap) {
      const a = parseDec(trap[1]!.replace(",", ".")), b = parseDec(trap[2]!.replace(",", ".")), h = parseDec(trap[3]!.replace(",", "."));
      const r = a.add(b).mul(h).div(new R(2));
      return outR("Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.", "((" + fmt(a) + " + " + fmt(b) + ") × " + fmt(h) + ") : 2 = " + fmt(r) + " cm².", r, "cm²");
    }
    const boxVol = /^hình hộp chữ nhật dài\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*rộng\s+(\d+(?:[.,]\d+)?)\s*cm,?\s*cao\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*thể tích(?:\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (boxVol) {
      const a = parseDec(boxVol[1]!.replace(",", ".")), b = parseDec(boxVol[2]!.replace(",", ".")), c = parseDec(boxVol[3]!.replace(",", "."));
      const r = a.mul(b).mul(c);
      return outR("Thể tích hình hộp chữ nhật = dài × rộng × cao.", fmt(a) + " × " + fmt(b) + " × " + fmt(c) + " = " + fmt(r) + " cm³.", r, "cm³");
    }
    const cubeVol = /^hình lập phương cạnh\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*thể tích(?:\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (cubeVol) {
      const a = parseDec(cubeVol[1]!.replace(",", ".")); const r = a.mul(a).mul(a);
      return outR("Thể tích hình lập phương = cạnh³.", fmt(a) + "³ = " + fmt(r) + " cm³.", r, "cm³");
    }
    const rhombus = /^hình thoi có hai đường chéo\s+(\d+(?:[.,]\d+)?)\s*cm và\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*diện tích(?:\s+bằng(?:\s+bao nhiêu)?)?\??$/i.exec(low);
    if (rhombus) {
      const a = parseDec(rhombus[1]!.replace(",", ".")), b = parseDec(rhombus[2]!.replace(",", ".")); const r = a.mul(b).div(new R(2));
      return outR("Diện tích hình thoi = tích hai đường chéo : 2.", "(" + fmt(a) + " × " + fmt(b) + ") : 2 = " + fmt(r) + " cm².", r, "cm²");
    }
    const circleDiameter = /^hình tròn có đường kính\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*?(?:pi≈|π≈)\s*([\d,.]+)\)?\s*$/i.exec(low.replace("\\approx", "≈"));
    const circleFromD = circleDiameter ?? /^hình tròn có đường kính\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*?(pi|π)\s*[≈=]\s*([\d,.]+)\)?\s*$/i.exec(low);
    if (circleFromD) {
      const d = parseDec(circleFromD[1]!.replace(",", ".")), pi = parseDec((circleFromD[3] ?? circleFromD[4] ?? "3,14").replace(",", "."));
      if (circleFromD[2]!.toLowerCase() === "chu vi") { const r = d.mul(pi); return outR("Chu vi hình tròn = đường kính × π.", fmt(d) + " × " + fmt(pi) + " = " + decStr(r, "cm") + ".", r, "cm", true); }
      const rad = d.div(new R(2)); const r = rad.mul(rad).mul(pi); return outR("Bán kính = đường kính : 2; diện tích = π × r².", "r = " + fmt(rad) + " cm; S = " + fmt(pi) + " × " + fmt(rad) + "² = " + decStr(r, "cm²") + ".", r, "cm²", true);
    }
    const circlePi = /^hình tròn (?:có )?bán kính\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*có (chu vi|diện tích) bằng$/i.exec(low);
    if (circlePi) {
      const rad = parseDec(circlePi[1]!.replace(",", "."));
      if (circlePi[2]!.toLowerCase() === "chu vi") { const k = rad.mul(new R(2)); return out("Chu vi hình tròn = 2 × π × r.", "Chu vi = 2 × π × " + fmt(rad) + " = " + fmt(k) + "π cm.", fmt(k) + "pi cm"); }
      const k = rad.mul(rad); return out("Diện tích hình tròn = π × r².", "Diện tích = π × " + fmt(rad) + "² = " + fmt(k) + "π cm².", fmt(k) + "pi cm²");
    }
    const circleRadius = /^hình tròn (?:có )?bán kính\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*?(?:pi|π)?\s*(?:≈|=|lấy)\s*([\d,.]+)?\)?\s*$/i.exec(low);
    if (circleRadius) {
      const rad = parseDec(circleRadius[1]!.replace(",", ".")), pi = circleRadius[3] ? parseDec(circleRadius[3].replace(",", ".")) : new R(Math.PI);
      if (circleRadius[2]!.toLowerCase() === "chu vi") { const r = rad.mul(new R(2)).mul(pi); return outR("Chu vi hình tròn = 2 × π × r.", "2 × " + fmt(pi) + " × " + fmt(rad) + " = " + fmt(r) + " cm.", r, "cm"); }
      const r = rad.mul(rad).mul(pi); return outR("Diện tích hình tròn = π × r².", fmt(pi) + " × " + fmt(rad) + "² = " + fmt(r) + " cm².", r, "cm²");
    }
    // angle facts
    const triAB = /^tam giác abc có a\s*=\s*(\d+)\s*°?,?\s*b\s*=\s*(\d+)\s*°?\.?\s*(góc c|góc ngoài tại đỉnh c)(?: bằng)?\s*\??$/i.exec(low);
    const tm = triAB ?? (/^tam giác có hai góc\s+(\d+)\s*°?\s+và\s+(\d+)\s*°?\.?\s*góc thứ ba bằng bao nhiêu\??$/i.exec(low));
    if (tm) {
      const a = Number(tm[1]), b = Number(tm[2]);
      const exterior = /ngoài/.test(low);
      const ans = exterior ? a + b : 180 - a - b;
      return outInt(exterior ? "Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó." : "Tổng ba góc trong một tam giác bằng 180°.", exterior ? a + "° + " + b + "° = " + ans + "°." : "180° − " + a + "° − " + b + "° = " + ans + "°.", ans, "°");
    }
    const quadAngles = /^tứ giác abcd có a\s*=\s*(\d+)\s*°?,?\s*b\s*=\s*(\d+)\s*°?,?\s*c\s*=\s*(\d+)\s*°?\.?\s*góc d(?: bằng)?\s*\??$/i.exec(low);
    if (quadAngles) {
      const d = 360 - Number(quadAngles[1]) - Number(quadAngles[2]) - Number(quadAngles[3]);
      return outInt("Tổng bốn góc trong tứ giác bằng 360°.", "360° − (" + quadAngles[1] + "° + " + quadAngles[2] + "° + " + quadAngles[3] + "°) = " + d + "°.", d, "°");
    }
    const inscribed = /^góc ở tâm chắn cung ab bằng\s+(\d+)\s*°?\.?\s*góc nội tiếp chắn cung ab đó bằng\s*\??$/i.exec(low);
    if (inscribed) {
      const r = new R(Number(inscribed[1]), 2);
      return outR("Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.", inscribed[1] + "° : 2 = " + fmt(r) + "°.", r, "°");
    }
    const midline = /^đường trung bình của tam giác song song với cạnh dài\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*đường trung bình đó dài(?:\s+bao nhiêu)?\s*\??$/i.exec(low);
    if (midline) { const r = parseDec(midline[1]!.replace(",", ".")).div(new R(2)); return outR("Đường trung bình của tam giác bằng nửa cạnh song song với nó.", midline[1] + " : 2 = " + fmt(r) + " cm.", r, "cm"); }
    const trapMid = /^hình thang có hai đáy\s+(\d+(?:[.,]\d+)?)\s*cm và\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*đường trung bình dài(?:\s+bao nhiêu)?\s*\??$/i.exec(low);
    if (trapMid) { const r = parseDec(trapMid[1]!.replace(",", ".")).add(parseDec(trapMid[2]!.replace(",", "."))).div(new R(2)); return outR("Đường trung bình của hình thang bằng nửa tổng hai đáy.", "(" + trapMid[1] + " + " + trapMid[2] + ") : 2 = " + fmt(r) + " cm.", r, "cm"); }
    const rightSide = /^tam giác vuông có cạnh huyền\s+(\d+(?:[.,]\d+)?)\s*cm và một góc nhọn\s+(\d+)\s*°?\.?\s*cạnh đối diện góc\s*(\d+)\s*°?\s*dài(?:\s+bao nhiêu)?\s*\??$/i.exec(low);
    if (rightSide) {
      const hyp = parseDec(rightSide[1]!.replace(",", ".")), ang = Number(rightSide[2]);
      if (ang === Number(rightSide[3]) && SPECIAL_SQRT[ang]) {
        const [num, den] = SPECIAL_SQRT[ang]!;
        const sq = hyp.mul(hyp).mul(new R(num, den));
        const root = sq.sqrt();
        const ans = root ? fmt(root) : (num === 1 ? "(" + fmt(hyp) + "√" + den + ")/" + den : fmt(hyp) + "√" + num + "/" + den);
        return out("Trong tam giác vuông, cạnh đối diện góc α bằng cạnh huyền × sin α.", "sin " + ang + "° = " + (num === 1 ? "1/2" : "√" + num + "/2") + "; cạnh = " + fmt(hyp) + " × " + (num === 1 ? "1/2" : "√" + num + "/2") + " = " + ans + " cm.", ans + " cm");
      }
    }
    const lawCos = /^tam giác abc có ab\s*=\s*(\d+(?:[.,]\d+)?),?\s*ac\s*=\s*(\d+(?:[.,]\d+)?),?\s*a\s*=\s*(\d+)\s*°?\.?\s*độ dài bc(?:\s+bằng)?\s*\??$/i.exec(low);
    if (lawCos) {
      const c1 = parseDec(lawCos[1]!.replace(",", ".")), b1 = parseDec(lawCos[2]!.replace(",", ".")), ang = Number(lawCos[3]);
      if (SPECIAL_SIN[ang]) {
        const sq = b1.mul(b1).add(c1.mul(c1)).sub(new R(2).mul(b1).mul(c1).mul(SPECIAL_SIN[ang]!));
        const root = sq.sqrt();
        return out(root ? "Định lý cosin: BC² = AB² + AC² − 2·AB·AC·cos A." : "Định lý cosin: BC² = AB² + AC² − 2·AB·AC·cos A.", root ? "BC² = " + fmt(sq) + " ⇒ BC = " + fmt(root) + " cm." : "BC² = " + fmt(sq) + ".", root ? fmt(root) + " cm" : "√(" + fmt(sq) + ") cm");
      }
    }
    const cosineC2 = /^tam giác có a\s*=\s*(\d+),?\s*b\s*=\s*(\d+),?\s*c\s*=\s*(\d+)\s*°?\.?\s*khi đó c² bằng$/i.exec(low);
    if (cosineC2) {
      const a = Number(cosineC2[1]), b = Number(cosineC2[2]), ang = Number(cosineC2[3]);
      if (SPECIAL_SIN[ang]) { const c2 = new R(a * a + b * b).sub(new R(2 * a * b).mul(SPECIAL_SIN[ang]!)); return outR("Định lý cosin: c² = a² + b² − 2ab·cos C.", "c² = " + a + "² + " + b + "² − 2·" + a + "·" + b + "·cos " + ang + "° = " + fmt(c2) + ".", c2); }
    }
    // ======================= 6. Number theory, probability, statistics =======================
    const gcdlcm = /^(ưcln|bcnn)\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*(?:bằng|là)?\s*$/i.exec(low);
    if (gcdlcm) {
      const a = BigInt(gcdlcm[2]!), b = BigInt(gcdlcm[3]!); const g = gcdB(a, b);
      const ans = gcdlcm[1] === "ưcln" ? g : a / g * b;
      return out(gcdlcm[1] === "ưcln" ? "Phân tích ra thừa số nguyên tố, lấy tích các thừa số chung với số mũ nhỏ nhất." : "Lấy tích chia cho ƯCLN (hoặc chọn thừa số chung và riêng với số mũ lớn nhất).", gcdlcm[1]!.toUpperCase() + "(" + a + ", " + b + ") = " + ans + ".", ans.toString());
    }
    const meanVar = /^(số trung bình|phương sai) của mẫu số liệu\s+([\d;,.\s-]+?)\s*(?:là|bằng)\s*$/i.exec(low);
    if (meanVar) {
      const xs = meanVar[2]!.replace(/,/g, ".").split(";").map((x) => Number(x.trim())).filter((x) => Number.isFinite(x));
      if (xs.length) {
        const n = xs.length, total = xs.reduce((a, b) => a + b, 0);
        const mean = new R(total, n);
        if (meanVar[1] === "số trung bình") return outR("Số trung bình = tổng các giá trị chia cho số giá trị.", "(" + xs.join(" + ") + ") : " + n + " = " + fmt(mean) + ".", mean);
        const sq = xs.reduce((acc, x) => acc.add(new R(x).sub(mean).pow(2)), ZERO).div(new R(n));
        return outR("Phương sai = trung bình cộng của các bình phương độ lệch so với số trung bình.", "μ = " + fmt(mean) + "; σ² = [" + xs.map((x) => "(" + x + " − " + fmt(mean) + ")²").join(" + ") + "] : " + n + " = " + fmt(sq) + ".", sq);
      }
    }
    const intersectionSum = /^cho a\s*=\s*\{([\d,;\s]+)\},?\s*b\s*=\s*\{([\d,;\s]+)\}\.?\s*tổng các phần tử của a\s*∩\s*b bằng$/i.exec(low);
    if (intersectionSum) {
      const setA = intersectionSum[1]!.split(/[,;\s]+/).filter(Boolean).map(Number), setB = new Set(intersectionSum[2]!.split(/[,;\s]+/).filter(Boolean).map(Number));
      const common = setA.filter((x) => setB.has(x)); const sum = common.reduce((a, b) => a + b, 0);
      return outInt("Phần giao gồm các phần tử có mặt ở cả hai tập hợp.", "A ∩ B = {" + common.join(", ") + "}; tổng = " + sum + ".", sum);
    }
    const inclusion = /^lớp có\s+(\d+)\s+bạn thích .+?,\s*(\d+)\s+bạn thích .+?,\s*trong đó\s+(\d+)\s+bạn thích cả hai\.?\s*mỗi bạn thích ít nhất một trong hai\.?\s*lớp có bao nhiêu bạn\??$/i.exec(low);
    if (inclusion) {
      const a = Number(inclusion[1]), b = Number(inclusion[2]), c = Number(inclusion[3]);
      return outInt("Dùng nguyên lý bù trừ: |A ∪ B| = |A| + |B| − |A ∩ B|.", a + " + " + b + " − " + c + " = " + (a + b - c) + " bạn.", a + b - c, "bạn");
    }
    const chooseFrom = /^có bao nhiêu cách chọn\s+(\d+)\s+(?:bạn|học sinh) từ (?:một nhóm\s+)?(\d+)\s+(?:bạn|học sinh)(?:\s+rồi xếp vào\s+(\d+)\s+vị trí khác nhau)?\??$/i.exec(low);
    if (chooseFrom) {
      const k = Number(chooseFrom[1]), n = Number(chooseFrom[2]), slots = chooseFrom[3] ? Number(chooseFrom[3]) : 0;
      if (n <= 100 && k <= n) {
        let c = 1n; for (let j = 1; j <= k; j++) c = c * BigInt(n - j + 1) / BigInt(j);
        if (slots) {
          if (slots > k) return undefined;
          let p = c; for (let j = 1; j <= slots; j++) p = p * BigInt(k - j + 1);
          return out("Chọn k phần tử không phân biệt thứ tự rồi gán vào các vị trí có phân biệt: C(n,k) × k! = A(n,k).", "C(" + n + "," + k + ") × " + k + "! = " + p + ".", p.toString());
        }
        return out("Không phân biệt thứ tự nên dùng tổ hợp C(n,k).", "C(" + n + "," + k + ") = " + c + ".", c.toString());
      }
    }
    const independent = /^hai biến cố(?: a, b)?(?: độc lập)? với p\(a\)\s*=\s*([\d.,]+)\s*và p\(b\)\s*=\s*([\d.,]+)\.?\s*(?:khi đó )?p\((ab|a∩b|a∪b|a\|b|a\\mid b)\) bằng$/i.exec(low);
    const indep2 = /^hai biến cố độc lập a,? ?b có p\(a\)\s*=\s*(\(?\d+\)?\s*\/\s*\(?\d+\)?|[\d.,]+),?\s*p\(b\)\s*=\s*(\(?\d+\)?\s*\/\s*\(?\d+\)?|[\d.,]+)\.?\s*khi đó p\((ab)\) bằng$/i.exec(low);
    if (independent) {
      const p = new R(independent[1]!.replace(",", ".")), q = new R(independent[2]!.replace(",", "."));
      const ev = independent[3]!.replace(" ", "");
      if (ev === "a∪b") { const r = p.add(q).sub(p.mul(q)); return outR("P(A ∪ B) = P(A) + P(B) − P(A)·P(B) vì A, B độc lập.", "= " + fmt(p) + " + " + fmt(q) + " − " + fmt(p) + "·" + fmt(q) + " = " + fmt(r) + ".", r); }
      if (ev === "a|b" || ev === "a\\midb") { const r = p.mul(q).div(q); return outR("P(A|B) = P(AB)/P(B).", "= P(A) = " + fmt(r) + ".", r); }
      const r = p.mul(q);
      return outR("Hai biến cố độc lập: P(AB) = P(A)·P(B).", fmt(p) + " × " + fmt(q) + " = " + fmt(r) + ".", r);
    }
    if (indep2) {
      const p = fracFrom(indep2[1]!), q = fracFrom(indep2[2]!);
      if (p && q) return outR("Hai biến cố độc lập: P(AB) = P(A)·P(B).", fmt(p) + " × " + fmt(q) + " = " + fmt(p.mul(q)) + ".", p.mul(q));
    }
    const condProb = /^cho p\(b\)\s*=\s*([\d,]+)\s*(?:và|\s*,\s*)p\((?:a∩b|ab)\)\s*=\s*([\d,]+)\.?\s*xác suất p\(a\|b\)(?: bằng)?\s*\??$/i.exec(low.replace(/\\mid/g, "|").replace(/\\cap/g, "∩"));
    if (condProb) {
      const pb = new R(condProb[1]!.replace(",", ".")), pab = new R(condProb[2]!.replace(",", "."));
      if (pb.sign() === 0) return out("Điều kiện P(B) = 0 nên xác suất có điều kiện không xác định.", "P(B) = 0.", "Không xác định");
      const r = pab.div(pb);
      return outR("Công thức xác suất có điều kiện: P(A|B) = P(A∩B)/P(B).", fmt(pab) + " : " + fmt(pb) + " = " + fmt(r) + ".", r);
    }
    // ======================= 7. More primary & middle-school patterns =======================
    const rectAlt = /^hình chữ nhật cạnh\s+(\d+(?:[.,]\d+)?)\s*cm và\s+(\d+(?:[.,]\d+)?)\s*cm\.?\s*(chu vi|diện tích).*$/i.exec(low);
    if (rectAlt) {
      const a = parseDec(rectAlt[1]!.replace(",", ".")), b = parseDec(rectAlt[2]!.replace(",", "."));
      if (rectAlt[3]!.toLowerCase() === "chu vi") { const r = a.add(b).mul(new R(2)); return outR("Chu vi hình chữ nhật = 2 × (dài + rộng).", "2 × (" + fmt(a) + " + " + fmt(b) + ") = " + fmt(r) + " cm.", r, "cm"); }
      const r = a.mul(b); return outR("Diện tích hình chữ nhật = dài × rộng.", fmt(a) + " × " + fmt(b) + " = " + fmt(r) + " cm².", r, "cm²");
    }
    const distanceWord = /^một xe đi với vận tốc\s+(\d+(?:[.,]\d+)?)\s*km\/giờ trong\s+(\d+(?:[.,]\d+)?)\s*giờ\.?\s*quãng đường xe đi được là$/i.exec(low);
    if (distanceWord) {
      const v = parseDec(distanceWord[1]!.replace(",", ".")), t = parseDec(distanceWord[2]!.replace(",", "."));
      const s = v.mul(t); const dec = distanceWord[1]!.includes(",") || distanceWord[2]!.includes(",");
      return outR("Quãng đường = vận tốc × thời gian (cùng đơn vị đo).", fmt(v) + " × " + fmt(t) + " = " + fmt(s, dec) + " km.", s, "km", dec);
    }
    const simpRad = /^rút gọn √\((\d+)\)$/i.exec(low);
    if (simpRad) {
      const n = Number(simpRad[1]); if (n > 0 && n <= 1e7) {
        let outSide = 1, rem = n;
        for (let p = 2; p * p <= rem; p++) while (rem % (p * p) === 0) { outSide *= p; rem /= p * p; }
        const ans = rem === 1 ? String(outSide) : (outSide === 1 ? "√(" + rem + ")" : outSide + "√(" + rem + ")");
        return out("Tách số dưới căn thành thừa số chính phương lớn nhất nhân với phần còn lại.", "√" + n + " = √(" + outSide * outSide + "·" + rem + ") = " + ans + ".", ans);
      }
    }
    const fnValue = /^cho hàm số y\s*=\s*(.+?)\.?\s*khi x\s*=\s*(-?\d+(?:[.,]\d+)?) thì y bằng$/i.exec(s);
    if (fnValue) {
      const poly = polyParse(fnValue[1]!.replace(/²/g, "^2"));
      if (poly) { const xv = parseDec(fnValue[2]!.replace(",", ".")); const y = pEval(poly, xv); return outR("Thay giá trị của x vào công thức hàm số rồi tính.", "y = " + pToString(poly) + " tại x = " + fmt(xv) + " được y = " + fmt(y) + ".", y); }
    }
    const quadAlt = /^phương trình\s+(.+?)\s*=\s*0 có (tích|tổng) hai nghiệm bằng$/i.exec(low);
    if (quadAlt) {
      const poly = polyParse(quadAlt[1]!);
      if (poly && pDeg(poly) === 2) {
        const [c, b, a] = [poly[0]!, poly[1]!, poly[2]!];
        const pr = quadAlt[2] === "tích" ? c.div(a) : b.neg().div(a);
        return out("Dùng định lý Viète cho phương trình bậc hai.", (quadAlt[2] === "tích" ? "Tích hai nghiệm = c/a = " : "Tổng hai nghiệm = −b/a = ") + fmt(pr) + ".", fmt(pr));
      }
    }
    const eq2 = (e: string) => {
      const parts = e.split("="); if (parts.length !== 2) return null;
      const l = linCoefs(parts[0]!, ["x", "y"]), r = linCoefs(parts[1]!, ["x", "y"]); if (!l || !r) return null;
      return [l[0]!.sub(r[0]!), l[1]!.sub(r[1]!), l[2]!.sub(r[2]!)] as [R, R, R];
    };
    const sysAlt = /^hệ\s+(.+?),\s*(.+?)\s+có nghiệm\s*(?:\(x;y\)\.?\s*)?x(?: bằng)?\s*$/i.exec(low);
    const sysCurl = /^hệ\s+(.+?),\s*(.+?)\s+có nghiệm x bằng$/i.exec(low);
    const sysM = sysCurl ?? sysAlt;
    if (sysM) {
      const e1 = eq2(sysM[1]!), e2 = eq2(sysM[2]!);
      if (e1 && e2) {
        // equations are stored as a·x + b·y + c = 0
        const det = e1[0].mul(e2[1]).sub(e2[0].mul(e1[1]));
        if (det.sign() !== 0) { const x = e1[1].mul(e2[2]).sub(e2[1].mul(e1[2])).div(det); return outR("Khử y bằng phương pháp cộng đại số hoặc thế, giải ra x.", "x = (" + fmt(e1[1]) + "·" + fmt(e2[2]) + " − " + fmt(e2[1]) + "·" + fmt(e1[2]) + ") : (" + fmt(det) + ") = " + fmt(x) + ".", x); }
      }
    }
    const combB = (n: number, k: number) => { if (k < 0 || k > n) return 0n; let c = 1n; for (let j = 1; j <= k; j++) c = c * BigInt(n - j + 1) / BigInt(j); return c; };
    const urn = /^hộp có\s+(\d+)\s+bi đỏ và\s+(\d+)\s+bi xanh\.?\s*lấy ngẫu nhiên\s+(\d+)\s+bi\.?\s*xác suất (?:để )?được\s+(.+?)\s+là$/i.exec(low);
    if (urn) {
      const red = Number(urn[1]), blue = Number(urn[2]), draw = Number(urn[3]), ev = urn[4]!;
      const total = combB(red + blue, draw);
      let r = 0, bl = 0;
      if (/^hai bi đỏ$/.test(ev)) { r = 2; bl = 0; } else if (/^hai bi xanh$/.test(ev)) { r = 0; bl = 2; } else if (/^một bi đỏ và một bi xanh$/.test(ev)) { r = 1; bl = 1; } else if (/^bi đỏ$/.test(ev)) { r = 1; bl = 0; } else if (/^ít nhất một bi đỏ$/.test(ev)) { r = -1; }
      if (total > 0n) {
        if (r === -1) { const good = total - combB(blue, draw); return out("Dùng biến cố đối: trừ trường hợp toàn bi xanh khỏi tổng số cách.", "Số cách thuận lợi = C(" + (red + blue) + "," + draw + ") − C(" + blue + "," + draw + ") = " + good + ".", fmt(new R(good, total))); }
        if (r + bl === draw || (r + bl === 2 && draw === 2)) {
          if (r <= red && bl <= blue) { const good = combB(red, r) * combB(blue, bl); return outR("Mỗi nhóm bi cùng cỡ có xác suất như nhau; đếm nhóm thuận lợi chia tổng số nhóm.", "Thuận lợi: C(" + red + "," + r + ") × C(" + blue + "," + bl + ") = " + good + ". Tổng: C(" + (red + blue) + "," + draw + ") = " + total + ".", new R(good, total)); }
        }
      }
    }
    const NUM = "\\d+(?:[.,]\\d+)?(?:\\s*\\/\\s*\\d+)?";
    const cleanLow = low.replace(/\s+/g, " ").replace(/\s*∩\s*/g, "∩").replace(/\s*∪\s*/g, "∪");
    const indepAny = new RegExp("^hai biến cố(?: a,? ?b)?(?: độc lập)?(?: a,? ?b)?(?: độc lập)?(?: với)? p\\(a\\)\\s*=\\s*(" + NUM + ")\\s*(?:và|,)\\s*p\\(b\\)\\s*=\\s*(" + NUM + ")\\.?\\s*(?:xác suất\\s*)?(?:khi đó )?p\\((ab|a∩b|a∪b|a ?\\| ?b)\\)(?: bằng)?\\s*\\??$", "i").exec(cleanLow);
    if (indepAny) {
      const p = fracFrom(indepAny[1]!), q = fracFrom(indepAny[2]!);
      if (p && q) {
        const ev = indepAny[3]!.replace(" ", "");
        if (ev === "a∪b") { const r = p.add(q).sub(p.mul(q)); return outR("P(A ∪ B) = P(A) + P(B) − P(A)P(B) khi A, B độc lập.", fmt(p) + " + " + fmt(q) + " − " + fmt(p.mul(q)) + " = " + fmt(r) + ".", r); }
        const r = p.mul(q);
        return outR("Hai biến cố độc lập: P(AB) = P(A)·P(B).", fmt(p) + " × " + fmt(q) + " = " + fmt(r) + ".", r);
      }
    }
    const condAny = new RegExp("^cho p\\(b\\)\\s*=\\s*(" + NUM + ")\\s*(?:và|,)\\s*p\\((?:a∩ ?b|ab)\\)\\s*=\\s*(" + NUM + ")\\.?\\s*xác suất p\\(a ?\\| ?b\\)(?: bằng)?\\s*\\??$", "i").exec(cleanLow);
    if (condAny) {
      const pb = fracFrom(condAny[1]!), pab = fracFrom(condAny[2]!);
      if (pb && pab) {
        if (pb.sign() === 0) return out("P(B) = 0 nên xác suất có điều kiện không xác định.", "P(B) = 0.", "Không xác định");
        const r = pab.div(pb); return outR("Công thức xác suất có điều kiện P(A|B) = P(A∩B)/P(B).", fmt(pab) + " : " + fmt(pb) + " = " + fmt(r) + ".", r);
      }
    }

    // ======================= 8. Grade 10: vectors, coordinates, circles, parabolas, counting =======================
    const vec = (src: string) => src.split(";").map((x) => parseDecNum(x.trim()));
    const parseDecNum = (x: string) => new R(Number(x.replace(",", ".")));
    const vecNorm = /^cho vt (\w+)\s*=\s*\(([^)]+)\)\.?\s*độ dài \|vt \1\| bằng$/i.exec(low);
    if (vecNorm) {
      const comps = vec(vecNorm[2]!); const sq = comps.reduce((a, b) => a.add(b.mul(b)), ZERO);
      const root = sq.sqrt();
      return out(root ? "Độ dài vectơ bằng căn của tổng bình phương các tọa độ." : "Độ dài vectơ bằng căn của tổng bình phương các tọa độ.", "|u| = √(" + fmt(sq) + ")" + (root ? " = " + fmt(root) : "") + ".", root ? fmt(root) : simplifyRadStr(sq));
    }
    const dot = /^cho vt u\s*=\s*\(([^)]+)\) và vt v\s*=\s*\(([^)]+)\)\.?\s*tích vô hướng vt u×vt v bằng$/i.exec(low);
    if (dot) {
      const a = vec(dot[1]!), b = vec(dot[2]!); if (a.length === b.length) { const d = a.reduce((acc, x, i) => acc.add(x.mul(b[i]!)), ZERO); return outR("Tích vô hướng bằng tổng tích các tọa độ tương ứng.", "u·v = " + a.map((x, i) => fmt(x) + "·" + fmt(b[i]!)).join(" + ") + " = " + fmt(d) + ".", d); }
    }
    const dist2 = /^trong mặt phẳng oxy,? cho a\(([^)]+)\) và b\(([^)]+)\)\.?\s*độ dài ab bằng$/i.exec(low);
    if (dist2) {
      const a = vec(dist2[1]!), b = vec(dist2[2]!); const sq = a.reduce((acc, x, i) => { const d = x.sub(b[i]!); return acc.add(d.mul(d)); }, ZERO); const root = sq.sqrt();
      return out(root ? "AB = √[(x_B − x_A)² + (y_B − y_A)²]." : "AB = √[(x_B − x_A)² + (y_B − y_A)²].", "AB² = " + fmt(sq) + (root ? ", AB = " + fmt(root) : "") + ".", root ? fmt(root) : simplifyRadStr(sq));
    }
    const dist3 = /^trong không gian oxyz,? (?:cho a\(([^)]+)\) và b\(([^)]+)\)\.?\s*độ dài ab|khoảng cách từ [a-z]\(([^)]+)\) đến [a-z]\(([^)]+)\)) bằng$/i.exec(low);
    if (dist3) {
      const sa = (dist3[1] ?? dist3[3]!).replace(/,/g, ";"), sb = (dist3[2] ?? dist3[4]!).replace(/,/g, ";");
      const a = vec(sa), b = vec(sb); if (a.length === 3 && b.length === 3) {
        const sq = a.reduce((acc, x, i) => { const d = x.sub(b[i]!); return acc.add(d.mul(d)); }, ZERO); const root = sq.sqrt();
        return out(root ? "Khoảng cách bằng căn của tổng bình phương hiệu các tọa độ tương ứng." : "Khoảng cách bằng căn của tổng bình phương hiệu các tọa độ tương ứng.", "d² = " + fmt(sq) + (root ? ", d = " + fmt(root) : "") + ".", root ? fmt(root) : simplifyRadStr(sq));
      }
    }
    const circleR = /^đường tròn\s+x²\+y²\s*(.+?)\s*=\s*0(?:\.\s*có bán kính bằng)?$/i.exec(low.replace(/,/g, "."));
    const circleR2 = /^đường tròn x²\+y²\s*(.+?)=0\.?\s*có bán kính bằng$/i.exec(low.replace(/,/g, "."));
    const circM = circleR2 ?? circleR;
    if (circM) {
      const lc = linCoefs(circM[1]!, ["x", "y"]);
      if (lc) {
        const [D, E, F] = [lc[0]!, lc[1]!, lc[2]!];
        const sq = D.mul(D).add(E.mul(E)).sub(new R(4).mul(F)); const root = sq.sqrt();
        if (root && root.sign() > 0) { const r = root.div(new R(2)); return outR("Tâm I(−D/2; −E/2), bán kính R = ½√(D² + E² − 4F).", "R = ½√((" + fmt(D) + ")² + (" + fmt(E) + ")² − 4·(" + fmt(F) + ")) = " + fmt(r) + ".", r); }
      }
    }
    const sphereR = /^mặt cầu x²\+y²\+z²\s*(.+?)=0\.?\s*có bán kính bằng$/i.exec(low.replace(/,/g, "."));
    if (sphereR) {
      const lc = linCoefs(sphereR[1]!, ["x", "y", "z"]);
      if (lc) {
        const [D, E, F, G] = [lc[0]!, lc[1]!, lc[2]!, lc[3]!];
        const sq = D.mul(D).add(E.mul(E)).add(F.mul(F)).sub(new R(4).mul(G)); const root = sq.sqrt();
        if (root && root.sign() > 0) { const r = root.div(new R(2)); return outR("Bán kính R = ½√(D² + E² + F² − 4G).", "R = ½√((" + fmt(D) + ")² + (" + fmt(E) + ")² + (" + fmt(F) + ")² − 4·(" + fmt(G) + ")) = " + fmt(r) + ".", r); }
      }
    }
    // 3D: point-plane distance, plane through a point with normal vector, perpendicular vectors
    const ptd = /^khoảng cách từ m\(([^)]+)\) đến mặt phẳng \(p\):\s*(.+?)\s*=\s*0(?:\.? bằng|\s+bằng)?$/i.exec(low.replace(/,/g, "."));
    if (ptd) {
      const pt = vec(ptd[1]!), lc = linCoefs(ptd[2]!, ["x", "y", "z"]);
      if (pt.length === 3 && lc) {
        const [A, B, C, D] = [lc[0]!, lc[1]!, lc[2]!, lc[3]!];
        const num = A.mul(pt[0]!).add(B.mul(pt[1]!)).add(C.mul(pt[2]!)).add(D);
        const absNum = num.sign() < 0 ? num.neg() : num;
        const denomSq = A.mul(A).add(B.mul(B)).add(C.mul(C)); const root = denomSq.sqrt();
        if (root && root.sign() !== 0) {
          const r = absNum.div(root);
          return outR("Khoảng cách từ M(x₀;y₀;z₀) đến (P): Ax+By+Cz+D=0 là |Ax₀+By₀+Cz₀+D| / √(A²+B²+C²).", "Tử = |" + fmt(num) + "| = " + fmt(absNum) + "; mẫu = √" + fmt(denomSq) + " = " + fmt(root) + "; d = " + fmt(r) + ".", r);
        }
      }
    }
    const planeD = /^mặt phẳng đi qua m\(([^)]+)\) và có vectơ pháp tuyến vt n=\(([^)]+)\) có phương trình\s*(.+?)\+d=0\.?\s*giá trị của d là$/i.exec(low.replace(/,/g, "."));
    if (planeD) {
      const pt = vec(planeD[1]!), lc = linCoefs(planeD[3]!, ["x", "y", "z"]);
      if (pt.length === 3 && lc) {
        const val = lc[0]!.mul(pt[0]!).add(lc[1]!.mul(pt[1]!)).add(lc[2]!.mul(pt[2]!)).add(lc[3]!);
        const d = val.neg();
        return outR("Thay tọa độ điểm M vào phương trình mặt phẳng rồi giải ra d.", "A·x₀ + B·y₀ + C·z₀ + " + "(hạng tự do) + d = 0 ⇒ " + fmt(val) + " + d = 0 ⇒ d = " + fmt(d) + ".", d);
      }
    }
    const orthog = /^trong không gian oxyz,? tìm m để vt u=\(([^)]+)\) vuông góc với vt v=\(([^)]+)\)$/i.exec(low);
    if (orthog) {
      const ru = orthog[1]!.split(/[;,]/).map((x) => x.trim()), rv = orthog[2]!.split(/[;,]/).map((x) => x.trim());
      if (ru.length === 3 && rv.length === 3) {
        // u = (a;b;m): a·c + b·d + m·e = 0
        const a = parseDec(ru[0]!), b = parseDec(ru[1]!), sv = rv.map((x) => parseDec(x));
        const e = sv[2]!;
        if (e.sign() !== 0) { const m = a.mul(sv[0]!).add(b.mul(sv[1]!)).neg().div(e); return outR("Hai vectơ vuông góc khi tích vô hướng bằng 0.", "u·v = " + fmt(a) + "·" + fmt(sv[0]!) + " + " + fmt(b) + "·" + fmt(sv[1]!) + " + m·" + fmt(e) + " = 0 ⇒ m = " + fmt(m) + ".", m); }
      }
    }

    // Trig values for special angles
    const trigVal = /^giá trị của (sin|cos|tan)\s+(\d+)\s*°?\s*(?:là|bằng)?$/i.exec(low);
    if (trigVal) {
      const fn = trigVal[1]!, ang = Number(trigVal[2]) % 360;
      type Tri = [string, string] | null;
      const table: Record<string, Record<number, Tri>> = {
        sin: { 0: ["0", "0"], 30: ["1/2", "1/2"], 45: ["√(2)/2", "√(2)/2"], 60: ["√(3)/2", "√(3)/2"], 90: ["1", "1"], 120: ["√(3)/2", "√(3)/2"], 135: ["√(2)/2", "√(2)/2"], 150: ["1/2", "1/2"], 180: ["0", "0"] },
        cos: { 0: ["1", "1"], 30: ["√(3)/2", "√(3)/2"], 45: ["√(2)/2", "√(2)/2"], 60: ["1/2", "1/2"], 90: ["0", "0"], 120: ["-1/2", "-1/2"], 135: ["-√(2)/2", "-√(2)/2"], 150: ["-√(3)/2", "-√(3)/2"], 180: ["-1", "-1"] },
        tan: { 0: ["0", "0"], 30: ["√(3)/3", "√(3)/3"], 45: ["1", "1"], 60: ["√(3)", "√(3)"], 120: ["-√(3)", "-√(3)"], 135: ["-1", "-1"], 150: ["-√(3)/3", "-√(3)/3"], 180: ["0", "0"] },
      };
      const hit = table[fn]?.[ang];
      if (hit) return out("Dùng bảng giá trị lượng giác của các góc đặc biệt (hoặc cung liên kết).", fn + " " + ang + "° = " + hit[0] + ".", hit[0]);
    }
    // Parabola vertex, min/max
    const vertexX = /^(?:hoành độ đỉnh của parabol|đỉnh của parabol)\s+y\s*=\s*(.+?)(?:\.?\s*có hoành độ bằng|\s+là|\s+bằng)\s*$/i.exec(s);
    if (vertexX) {
      const poly = polyParse(vertexX[1]!.replace(/²/g, "^2"));
      if (poly && pDeg(poly) === 2) { const x = poly[1]!.neg().div(new R(2).mul(poly[2]!)); return outR("Parabol y = ax² + bx + c có hoành độ đỉnh x = −b/(2a).", "x = −(" + fmt(poly[1]!) + ") : (2·" + fmt(poly[2]!) + ") = " + fmt(x) + ".", x); }
    }
    const extNoInt = /^giá trị (nhỏ nhất|lớn nhất) của hàm(?: số)? y\s*=\s*(.+?)\s*(?:là|bằng)\s*$/i.exec(s);
    if (extNoInt) {
      const poly = polyParse(extNoInt[2]!.replace(/²/g, "^2"));
      if (poly && pDeg(poly) === 2) {
        const [, b, a] = [poly[0]!, poly[1]!, poly[2]!];
        const xv = b.neg().div(new R(2).mul(a));
        const val = pEval(poly, xv);
        if ((extNoInt[1] === "nhỏ nhất") === (a.sign() > 0)) return outR("Giá trị lớn nhất (hoặc nhỏ nhất) của hàm bậc hai đạt tại đỉnh x = −b/(2a).", "x = " + fmt(xv) + "; y = " + fmt(val) + ".", val);
      }
    }
    const maxOnInterval = /^giá trị lớn nhất của hàm(?: số)? y\s*=\s*(.+?)\s+trên đoạn\s*\[([^;\]]+);([^\]]+)\]\s*(?:là|bằng)?\s*$/i.exec(s);
    if (maxOnInterval) {
      const poly = polyParse(maxOnInterval[1]!.replace(/²/g, "^2"));
      const lo = new R(Number(maxOnInterval[2]!)), hi = new R(Number(maxOnInterval[3]!));
      if (poly && pDeg(poly) >= 1 && pDeg(poly) <= 3 && lo.cmp(hi) <= 0) {
        const cand: R[] = [lo, hi];
        const d = pDeriv(poly);
        if (pDeg(d) === 1) { const r = d[0]!.neg().div(d[1]!); if (r.cmp(lo) >= 0 && r.cmp(hi) <= 0) cand.push(r); }
        else if (pDeg(d) === 2) { const roots = quadRoots(d); if (roots) for (const r of roots) if (r.cmp(lo) >= 0 && r.cmp(hi) <= 0) cand.push(r); }
        let best = pEval(poly, cand[0]!), bx = cand[0]!;
        for (const x of cand) { const y = pEval(poly, x); if (y.cmp(best) > 0) { best = y; bx = x; } }
        return outR("Xét giá trị tại hai đầu đoạn và các điểm tới hạn (nghiệm của đạo hàm) nằm trong đoạn.", "f(" + fmt(lo) + ") = " + fmt(pEval(poly, lo)) + ", f(" + fmt(hi) + ") = " + fmt(pEval(poly, hi)) + (pDeg(d) >= 1 ? "; điểm tới hạn cho giá trị lớn nhất tại x = " + fmt(bx) : "") + "; GTLN = " + fmt(best) + ".", best);
      }
    }
    const cubicExt = /^hàm số y\s*=\s*(.+?)\s+đạt cực (đại|tiểu) tại x bằng$/i.exec(s);
    if (cubicExt) {
      const poly = polyParse(cubicExt[1]!.replace(/²/g, "^2").replace(/\^3/g, "^3"));
      if (poly && pDeg(poly) === 3) {
        const d = pDeriv(poly); const roots = quadRoots(d);
        if (roots && roots.length === 2) {
          // derivative is a parabola opening by sign of 3a: if a>0, smaller root is local max, larger is local min
          const wantMax = cubicExt[2] === "đại";
          const pick = (poly[3]!.sign() > 0) === wantMax ? roots[0]! : roots[1]!;
          return outR("Tìm nghiệm của y' = 0 rồi xét dấu y' (hoặc y'') để phân biệt cực đại và cực tiểu.", "y' = " + pToString(d) + "; y' = 0 có hai nghiệm " + fmt(roots[0]!) + " và " + fmt(roots[1]!) + ". Vì hệ số bậc ba " + (poly[3]!.sign() > 0 ? "dương" : "âm") + ", điểm cực " + cubicExt[2] + " là x = " + fmt(pick) + ".", pick);
        }
      }
    }
    const monotonic = /^hàm số y\s*=\s*(.+?)\s+(đồng biến|nghịch biến) trên khoảng nào sau đây\??$/i.exec(s);
    if (monotonic) {
      const poly = polyParse(monotonic[1]!.replace(/²/g, "^2"));
      if (poly && pDeg(poly) === 3) {
        const d = pDeriv(poly); const roots = quadRoots(d);
        if (roots && roots.length === 2) {
          const [r1, r2] = roots as [R, R];
          const increasingOutside = poly[3]!.sign() > 0;
          const inc = monotonic[2] === "đồng biến";
          const outside = inc === increasingOutside;
          const ans = outside ? "(-∞;" + fmt(r1) + ") và (" + fmt(r2) + ";+∞)" : "(" + fmt(r1) + ";" + fmt(r2) + ")";
          return out("Tính y', tìm nghiệm y' = 0 rồi xét dấu y': y' > 0 thì hàm đồng biến, y' < 0 thì nghịch biến.", "y' = " + pToString(d) + "; y' = 0 tại x = " + fmt(r1) + " và x = " + fmt(r2) + ". Hàm số " + monotonic[2] + " trên " + ans + ".", ans);
        }
      }
    }
    // power simplification & logarithms
    const powSimplify = /^rút gọn\s+([0-9^²³×·:./\s-]+)$/i.exec(s);
    if (powSimplify) {
      const body = powSimplify[1]!.trim();
      // a^m × a^n : a^p  ->  a^(m+n-p), the form used by the textbook
      const parts = body.replace(/[×·*]/g, "*").replace(/[÷:]/g, "/").replace(/\s+/g, "").split(/([*/])/).filter(Boolean);
      if (parts.length >= 3 && parts.length % 2 === 1) {
        let base: string | null = null, exp = 0, ok = true;
        for (let j = 0; j < parts.length; j += 2) {
          const m = /^(\d+)(?:\^(\d+)|²|³)?$/.exec(parts[j]!);
          if (!m) { ok = false; break; }
          const e = m[2] !== undefined ? Number(m[2]) : parts[j]!.endsWith("²") ? 2 : parts[j]!.endsWith("³") ? 3 : 1;
          if (base === null) base = m[1]!; else if (base !== m[1]!) { ok = false; break; }
          const op = j === 0 ? "*" : parts[j - 1]!; exp += op === "*" ? e : -e;
        }
        if (ok && base && exp >= 0) {
          const ans = exp === 1 ? base : base + "^" + exp;
          return out("Cùng cơ số: nhân thì cộng số mũ, chia thì trừ số mũ.", "Số mũ: " + parts.filter((_, k) => k % 2 === 0).join(" ·/… ") + " → tổng đại số số mũ = " + exp + ". Kết quả " + ans + ".", ans);
        }
      }
      if (/[\^×²³:]/.test(body) && /^\d/.test(body)) { const r = ratEval(body); if (r) return outR("Cùng cơ số: nhân thì cộng số mũ, chia thì trừ số mũ.", body + " = " + fmt(r) + ".", r); }
    }
    const logVal = /^giá trị của log(\d+)\s+(\d+)(?:\s+là|\s+bằng)?\s*\??$/i.exec(low);
    if (logVal) {
      const base = Number(logVal[1]), arg = Number(logVal[2]); const r = logExact(base, new R(arg));
      if (r) return outR("log_a b = c khi và chỉ khi a^c = b.", base + "^" + fmt(r) + " = " + arg + " nên log" + base + " " + arg + " = " + fmt(r) + ".", r);
    }
    const logOp = /^tính log(\d+)\s+(\d+)\s*([+-])\s*log(\d+)\s+(\d+)\s*\??$/i.exec(low);
    if (logOp) {
      const b1 = Number(logOp[1]), x1 = Number(logOp[2]), op = logOp[3], b2 = Number(logOp[4]), x2 = Number(logOp[5]);
      if (b1 === b2) {
        const inside = op === "+" ? new R(x1).mul(new R(x2)) : new R(x1).div(new R(x2));
        const r = logExact(b1, inside);
        if (r) return outR(op === "+" ? "log_a x + log_a y = log_a(xy)." : "log_a x − log_a y = log_a(x/y).", "log" + b1 + "(" + (op === "+" ? x1 + "·" + x2 : x1 + "/" + x2) + ") = " + fmt(r) + ".", r);
      }
    }
    // derivatives
    const derivAt = /^cho f\(x\)\s*=\s*(.+?)\.?\s*giá trị f'\(\s*(-?\d+(?:[.,]\d+)?)\s*\)(?: là| bằng)?\s*$/i.exec(s);
    if (derivAt) {
      const poly = polyParse(derivAt[1]!.replace(/²/g, "^2"));
      if (poly) { const d = pDeriv(poly), xv = parseDec(derivAt[2]!.replace(",", ".")), val = pEval(d, xv); return outR("Tính đạo hàm theo quy tắc (xⁿ)' = n·xⁿ⁻¹, (ax+b)ⁿ)' = n·a·(ax+b)ⁿ⁻¹ rồi thay x.", "f'(x) = " + pToString(d) + "; f'(" + fmt(xv) + ") = " + fmt(val) + ".", val); }
    }
    // definite integral ∫_a^b expr dx     (upper bound may come as ^n, ² or ³ after normalisation)
    const intDef = /^tích phân ∫_(\d+)(?:\^(-?\d+)|([²³]))?\s*(.+?)\s*dx(?:\s+bằng)?\s*\??$/i.exec(s) ?? /^tính ∫_(\d+)(?:\^(-?\d+)|([²³]))?\s*(.+?)\s*dx\.?$/i.exec(s);
    if (intDef) {
      const a = new R(Number(intDef[1]));
      let b: R;
      if (intDef[2] !== undefined) b = new R(Number(intDef[2]));
      else if (intDef[3] === "²") b = new R(2); else if (intDef[3] === "³") b = new R(3); else b = null as unknown as R;
      const integrand = intDef[4]!.trim().replace(/^\((.*)\)$/, "$1");
      if (b) {
        const poly = polyParse(integrand.replace(/²/g, "^2"));
        if (poly) {
          const F = pIntegral(poly); const val = pEval(F, b).sub(pEval(F, a));
          return outR("Tìm một nguyên hàm F(x) rồi tính F(b) − F(a).", "F(x) = " + pToString(F) + "; ∫ = F(" + fmt(b) + ") − F(" + fmt(a) + ") = " + fmt(val) + ".", val);
        }
      }
    }
    // antiderivative families
    const antiTrig = /^họ nguyên hàm của f\(x\)\s*=\s*(-?\d*)\s*(sin|cos)\s*(\d+)x(?:\s+là|\s+bằng)?\s*$/i.exec(low);
    if (antiTrig) {
      const coefRaw = antiTrig[1]! === "" || antiTrig[1]! === "+" ? 1 : antiTrig[1]! === "-" ? -1 : Number(antiTrig[1]);
      const fn = antiTrig[2]!, k = Number(antiTrig[3]); const c = new R(coefRaw, k);
      const ans = fn === "cos" ? fmtCoef(c) + "sin " + k + "x + C" : fmtCoef(c.neg()) + "cos " + k + "x + C";
      return out("(sin ax)' = a·cos ax và (cos ax)' = −a·sin ax, nên chia hệ số cho a.", "Nguyên hàm của " + coefRaw + " " + fn + " " + k + "x là " + ans + " (kiểm tra lại bằng đạo hàm).", ans);
    }
    const antiPow = /^họ nguyên hàm của f\(x\)\s*=\s*(-?\d*)\s*x(?:\^(\d+)|²|³)?(?:\s+là|\s+bằng)?\s*$/i.exec(low);
    if (antiPow) {
      const raw = antiPow[1]!; const coef = raw === "" || raw === "+" ? new R(1) : raw === "-" ? new R(-1) : new R(Number(raw));
      const n = antiPow[2] !== undefined ? Number(antiPow[2]) : low.includes("x²") ? 2 : low.includes("x³") ? 3 : 1;
      const c = coef.div(new R(n + 1)); const ans = fmtCoef(c) + "x^" + (n + 1) + " + C";
      return out("Nguyên hàm của k·xⁿ là k·xⁿ⁺¹/(n+1) + C.", "∫" + (raw || "") + "x^" + n + " dx = " + ans + " (kiểm tra lại bằng đạo hàm).", ans);
    }
    // area between y=x² and lines
    const areaLine = /^diện tích hình phẳng giới hạn bởi y\s*=\s*x² và y\s*=\s*(\d+)x(?:\s+bằng)?\s*\??$/i.exec(low);
    if (areaLine) {
      const k = Number(areaLine[1]); const r = new R(k * k * k, 6);
      return outR("Hai đồ thị cắt nhau tại x = 0 và x = k (k > 0); diện tích = ∫₀ᵏ (kx − x²) dx = k³/6.", "∫₀^" + k + " (" + k + "x − x²) dx = " + fmt(r) + ".", r);
    }
    const areaConst = /^diện tích hình phẳng giới hạn bởi y\s*=\s*x² và y\s*=\s*(\d+)(?:\s+bằng)?\s*\??$/i.exec(low);
    if (areaConst) {
      const c = Number(areaConst[1]); const root = new R(c).sqrt();
      if (root) { const r = new R(4, 3).mul(new R(c)).mul(root); return outR("Hai đồ thị cắt nhau tại x = ±√c; diện tích = 2∫₀^√c (c − x²) dx = (4/3)c√c.", "S = (4/3)·" + c + "·√" + c + " = " + fmt(r) + ".", r); }
    }
    // asymptotes
    const asyH = /^tiệm cận ngang của đồ thị y\s*=\s*(\([^)]+\)\s*\/\s*\([^)]+\))(?:\s+là y bằng|\s+bằng)?\s*$/i.exec(s);
    if (asyH) {
      const [numS, denS] = asyH[1]!.split("/").map((x) => x.trim().replace(/^\(|\)$/g, ""));
      const num = polyParse(numS!), den = polyParse(denS!);
      if (num && den && pDeg(num) === 1 && pDeg(den) === 1) { const r = num[1]!.div(den[1]!); return outR("Hàm phân thức bậc nhất trên bậc nhất có tiệm cận ngang y = (hệ số x ở tử)/(hệ số x ở mẫu).", "y = " + fmt(num[1]!) + " / " + fmt(den[1]!) + " = " + fmt(r) + ".", r); }
    }
    const asyV = /^tiệm cận đứng của đồ thị y\s*=\s*(\([^)]+\)\s*\/\s*\([^)]+\))(?:\s+là x bằng|\s+bằng)?\s*$/i.exec(s);
    if (asyV) {
      const [numS, denS] = asyV[1]!.split("/").map((x) => x.trim().replace(/^\(|\)$/g, ""));
      const num = polyParse(numS!), den = polyParse(denS!);
      if (num && den && pDeg(num) === 1 && pDeg(den) === 1 && den[1]!.sign() !== 0) { const x = den[0]!.neg().div(den[1]!); if (pEval(num, x).sign() !== 0) return outR("Mẫu số bằng 0 tại x = −d/c và tử số khác 0 tại đó nên x = −d/c là tiệm cận đứng.", "x = −(" + fmt(den[0]!) + ")/(" + fmt(den[1]!) + ") = " + fmt(x) + ".", x); }
    }
    // continuity with parameter m
    const cont = /^tìm m để hàm số f\(x\)\s*=\s*\((.+?)\)\s*\/\s*\((.+?)\)\s+khi x≠\s*(-?\d+);\s*m\s*([+-])\s*(\d+)\s+khi x=\s*(-?\d+)\.?\s*liên tục tại x=\s*(-?\d+)/i.exec(s.replace(/²/g, "^2").replace(/≠\s+/g, "≠ "));
    if (cont) {
      const num = polyParse(cont[1]!), den = polyParse(cont[2]!); const aEx = Number(cont[3]), aK = Number(cont[6]), aAsk = Number(cont[7]);
      if (num && den && aEx === aK && aK === aAsk) {
        const a = new R(aEx); let n = pEval(num, a), d = pEval(den, a);
        // limit by cancelling common factor (L'Hôpital for removable singularity)
        let loops = 0;
        while (d.sign() === 0 && n.sign() === 0 && loops < 5) { n = pEval(pDeriv(num), a); d = pEval(pDeriv(den), a); loops++; }
        if (d.sign() !== 0) { const lim = n.div(d); const k = new R(Number(cont[5]) * (cont[4] === "-" ? -1 : 1)); const m = lim.sub(k); return outR("Hàm số liên tục tại x = a khi giới hạn lim f(x) (x → a) bằng giá trị f(a).", "lim f(x) = " + fmt(lim) + "; cho m " + cont[4] + " " + cont[5] + " = " + fmt(lim) + " suy ra m = " + fmt(m) + ".", m); }
      }
    }
    // ======================= 9. Grade 11: sequences, limits, box probability, trig equations =======================
    const arithTerm = /^cấp số cộng có u_?(\d+)\s*=\s*(-?\d+(?:[.,]\d+)?)\s*và công sai d\s*=\s*(-?\d+(?:[.,]\d+)?)\.?\s*số hạng u_?(\d+) bằng$/i.exec(low);
    if (arithTerm) {
      const m = Number(arithTerm[1]), u1 = new R(Number(arithTerm[2]!.replace(",", "."))), d = new R(Number(arithTerm[3]!.replace(",", "."))), n = Number(arithTerm[4]);
      const r = u1.add(d.mul(new R(n - m)));
      return outR("Số hạng tổng quát của cấp số cộng: u_n = u_m + (n − m)d.", "u_" + n + " = " + fmt(u1) + " + (" + n + " − " + m + ")·(" + fmt(d) + ") = " + fmt(r) + ".", r);
    }
    const arithSum = /^tổng\s+(\d+)\s+số hạng đầu của cấp số cộng có u_?(\d+)\s*=\s*(-?\d+(?:[.,]\d+)?),?\s*d\s*=\s*(-?\d+(?:[.,]\d+)?)\.?\s*là$/i.exec(low);
    if (arithSum) {
      const n = Number(arithSum[1]), u1 = new R(Number(arithSum[3]!.replace(",", "."))), d = new R(Number(arithSum[4]!.replace(",", ".")));
      const r = new R(n, 2).mul(new R(2).mul(u1).add(new R(n - 1).mul(d)));
      return outR("Tổng n số hạng đầu: S_n = n/2·[2u₁ + (n − 1)d].", "S_" + n + " = " + n + "/2·[2·" + fmt(u1) + " + " + (n - 1) + "·(" + fmt(d) + ")] = " + fmt(r) + ".", r);
    }
    const geoTerm = /^cấp số nhân có u_?(\d+)\s*=\s*(-?\d+(?:[.,]\d+)?)\s*và công bội q\s*=\s*(-?\d+(?:[.,]\d+)?)\.?\s*số hạng u_?(\d+) bằng$/i.exec(low);
    if (geoTerm) {
      const m = Number(geoTerm[1]), u1 = new R(Number(geoTerm[2]!.replace(",", "."))), q = new R(Number(geoTerm[3]!.replace(",", "."))), n = Number(geoTerm[4]);
      const r = u1.mul(q.pow(n - m));
      return outR("Số hạng tổng quát của cấp số nhân: u_n = u_m·q^(n−m).", "u_" + n + " = " + fmt(u1) + "·(" + fmt(q) + ")^" + (n - m) + " = " + fmt(r) + ".", r);
    }
    const geoSumInf = /^tổng của cấp số nhân lùi vô hạn có u_?(\d+)\s*=\s*(-?\d+(?:[.,]\d+)?)\s*và q\s*=\s*(.+)\.?\s*là$/i.exec(low);
    if (geoSumInf) {
      const u1 = new R(Number(geoSumInf[2]!.replace(",", ".")));
      const qRaw = geoSumInf[3]!.replace(/\s+/g, "").replace(/²/g, "^2");
      const q = fracFrom(qRaw.replace(/^−/, "-"));
      if (q && q.cmp(new R(1)) < 0 && q.cmp(new R(-1)) > 0) { const r = u1.div(new R(1).sub(q)); return outR("Với |q| < 1, tổng cấp số nhân lùi vô hạn S = u₁/(1 − q).", "S = " + fmt(u1) + " : (1 − (" + fmt(q) + ")) = " + fmt(r) + ".", r); }
    }
    const limitTry = /^(?:tính|giới hạn)\s+lim\s*([a-z])\s*→\s*([+-]?∞|[+-]?\d+)\s*(.+)$/i.exec(s.replace(/²/g, "^2"));
    if (limitTry) {
      const variable = limitTry[1]!, target = limitTry[2]!, body = limitTry[3]!.trim().replace(/\s+bằng\s*$/, "");
      const m = /^\((.+?)\)\s*\/\s*\((.+?)\)$/.exec(body.replace(/\.$/, ""));
      if (m) {
        const subst = (e: string) => variable === "x" ? e : e.split(variable).join("x");
        const num = polyParse(subst(m[1]!)), den = polyParse(subst(m[2]!));
        if (num && den) {
          if (/∞/.test(target)) {
            const dn = pDeg(num), dd = pDeg(den);
            if (dn === dd) { const r = num[dn]!.div(den[dd]!); return outR("Chia cả tử và mẫu cho lũy thừa cao nhất của x; khi x → ∞ các hạng bậc thấp dần về 0.", "Bậc tử bằng bậc mẫu nên giới hạn = " + fmt(num[dn]!) + "/" + fmt(den[dd]!) + " = " + fmt(r) + ".", r); }
            if (dn < dd) return out("Bậc tử nhỏ hơn bậc mẫu nên chia cho lũy thừa cao nhất của x, giới hạn bằng 0.", "Bậc tử " + dn + " < bậc mẫu " + dd + " ⇒ giới hạn 0.", "0");
          } else {
            const a = new R(Number(target)); let n = pEval(num, a), d = pEval(den, a); let loops = 0;
            while (d.sign() === 0 && n.sign() === 0 && loops < 6) { n = pEval(pDeriv(num), a); d = pEval(pDeriv(den), a); loops++; }
            if (d.sign() !== 0) { const r = n.div(d); return outR("Nếu thay x = a vào được 0/0 thì phân tích tử và mẫu để rút gọn nhân tử chung (x − a) (hoặc dùng đạo hàm).", "Sau khi khử dạng vô định, giới hạn = " + fmt(n) + "/" + fmt(d) + " = " + fmt(r) + ".", r); }
          }
        }
      }
    }
    const trigEqCount = /^số nghiệm của phương trình\s*(sin|cos)\s*x\s*=\s*(-?\d+)\s*trên đoạn\s*\[0;(\d*)(?:pi|π)\](?:\s+là|\s+bằng)?\s*\??$/i.exec(low.replace(/\\pi/g, "π"));
    if (trigEqCount) {
      const fn = trigEqCount[1] as "sin" | "cos", val = Number(trigEqCount[2]), k = Number(trigEqCount[3] || "1");
      const count = countTrig(fn, val, k);
      const note = fn === "cos" ? (val === 0 ? "cos x = 0 ⇔ x = π/2 + mπ" : "cos x = 1 ⇔ x = 2mπ") : (val === 1 ? "sin x = 1 ⇔ x = π/2 + 2mπ" : "sin x = 0 ⇔ x = mπ");
      return outInt("Giải phương trình lượng giác cơ bản rồi đếm các họ nghiệm nằm trong đoạn đã cho.", note + "; đếm m nguyên để 0 ≤ x ≤ " + k + "π được " + count + " nghiệm.", count);
    }

    return undefined;
  } catch (e) {
    if (e instanceof RangeError) return undefined;
    throw e;
  }
}

function fmtCoef(c: R): string {
  const negative = c.sign() < 0; const ac = negative ? c.neg() : c;
  const body = ac.d === 1n ? (ac.n === 1n ? "" : ac.n.toString()) : ac.n + "/" + ac.d;
  return (negative ? "-" : "") + body;
}
