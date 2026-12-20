// Exact rational arithmetic and a small symbolic expression engine used by
// the deterministic tutor. It handles one-variable expressions over Q with
// the elementary functions needed in grades 10-12. No floating point is used
// for coefficients; floating point appears only in optional decimal previews.

export type Frac = { n: number; d: number };

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

export function frac(n: number, d = 1): Frac {
  if (!Number.isFinite(n) || !Number.isFinite(d) || !Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) {
    throw new RangeError("Rational number out of range");
  }
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export const F0 = frac(0);
export const F1 = frac(1);
export const F2 = frac(2);

export const fneg = (a: Frac): Frac => frac(-a.n, a.d);
export const fadd = (a: Frac, b: Frac): Frac => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const fsub = (a: Frac, b: Frac): Frac => fadd(a, fneg(b));
export const fmul = (a: Frac, b: Frac): Frac => frac(a.n * b.n, a.d * b.d);
export const fdiv = (a: Frac, b: Frac): Frac => {
  if (!b.n) throw new RangeError("Division by zero");
  return frac(a.n * b.d, a.d * b.n);
};
export const fisZero = (a: Frac): boolean => a.n === 0;
export const fisInt = (a: Frac): boolean => a.d === 1;
export const fisOne = (a: Frac): boolean => a.n === a.d;
export const fcmp = (a: Frac, b: Frac): number => a.n * b.d - b.n * a.d;
export const fToNumber = (a: Frac): number => a.n / a.d;
export const fnegIf = (a: Frac, neg: boolean): Frac => (neg ? fneg(a) : a);

export function fpowInt(a: Frac, n: number): Frac {
  if (!Number.isInteger(n) || Math.abs(n) > 40) throw new RangeError("Exponent too large");
  if (n === 0) return F1;
  if (a.n === 0) return n > 0 ? F0 : (() => { throw new RangeError("Zero to a negative power"); })();
  const p = Math.abs(n);
  let num = 1;
  let den = 1;
  for (let i = 0; i < p; i++) {
    num *= a.n;
    den *= a.d;
    if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den)) throw new RangeError("Power out of range");
  }
  return n > 0 ? frac(num, den) : frac(den, num);
}

export function fTex(a: Frac): string {
  if (a.d === 1) return String(a.n);
  return `${a.n < 0 ? "-" : ""}\\frac{${Math.abs(a.n)}}{${a.d}}`;
}

export function fPlain(a: Frac): string {
  return a.d === 1 ? String(a.n) : `${a.n}/${a.d}`;
}

/** Decimal preview with a bounded number of digits; exact value stays in Frac. */
export function fDecimal(a: Frac, digits = 4): string {
  const v = a.n / a.d;
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(digits).replace(/0+$/, "").replace(/\.$/, "").replace(".", ",");
}

export type FnName = "ln" | "log" | "sqrt" | "sin" | "cos" | "tan" | "exp" | "abs";

export type Expr =
  | { t: "num"; v: Frac }
  | { t: "const"; name: "pi" | "e" }
  | { t: "var"; name: string }
  | { t: "neg"; a: Expr }
  | { t: "add"; a: Expr; b: Expr }
  | { t: "mul"; a: Expr; b: Expr }
  | { t: "div"; a: Expr; b: Expr }
  | { t: "pow"; a: Expr; b: Expr }
  | { t: "fn"; name: FnName; a: Expr; base?: Expr };

export const xNum = (n: number | Frac, d = 1): Expr =>
  ({ t: "num", v: typeof n === "number" ? frac(n, d) : n });
export const xVar = (name = "x"): Expr => ({ t: "var", name });
export const xAdd = (a: Expr, b: Expr): Expr => ({ t: "add", a, b });
export const xMul = (a: Expr, b: Expr): Expr => ({ t: "mul", a, b });
export const xDiv = (a: Expr, b: Expr): Expr => ({ t: "div", a, b });
export const xPow = (a: Expr, b: Expr | number | Frac): Expr => ({
  t: "pow",
  a,
  b: typeof b === "number" ? xNum(b) : "t" in b ? b : xNum(b),
});
export const xNeg = (a: Expr): Expr => ({ t: "neg", a });
export const xFn = (name: FnName, a: Expr, base?: Expr): Expr =>
  base ? { t: "fn", name, a, base } : { t: "fn", name, a };
export const xPi = (): Expr => ({ t: "const", name: "pi" });
export const xE = (): Expr => ({ t: "const", name: "e" });
export const isNum = (e: Expr): e is { t: "num"; v: Frac } => e.t === "num";

export function isConstant(e: Expr, variable = "x"): boolean {
  switch (e.t) {
    case "num":
    case "const":
      return true;
    case "var":
      return e.name !== variable;
    case "neg":
      return isConstant(e.a, variable);
    case "add":
    case "mul":
    case "div":
    case "pow":
      return isConstant(e.a, variable) && isConstant(e.b, variable);
    case "fn":
      return isConstant(e.a, variable) && (!e.base || isConstant(e.base, variable));
  }
}

function key(e: Expr): string {
  switch (e.t) {
    case "num": return `n:${e.v.n}/${e.v.d}`;
    case "const": return `c:${e.name}`;
    case "var": return `v:${e.name}`;
    case "neg": return `-(${key(e.a)})`;
    case "add": return `+(${key(e.a)},${key(e.b)})`;
    case "mul": return `*(${key(e.a)},${key(e.b)})`;
    case "div": return `/(${key(e.a)},${key(e.b)})`;
    case "pow": return `^(${key(e.a)},${key(e.b)})`;
    case "fn": return `f:${e.name}(${key(e.a)}${e.base ? "," + key(e.base) : ""})`;
  }
}

function stripCoef(e: Expr): { coef: Frac; rest: Expr | null } {
  if (e.t === "num") return { coef: e.v, rest: null };
  if (e.t === "neg") {
    const inner = stripCoef(e.a);
    return { coef: fneg(inner.coef), rest: inner.rest };
  }
  if (e.t === "mul") {
    const left = stripCoef(e.a);
    const right = stripCoef(e.b);
    if (left.rest === null) return { coef: fmul(left.coef, right.coef), rest: right.rest };
    if (right.rest === null) return { coef: fmul(left.coef, right.coef), rest: left.rest };
  }
  return { coef: F1, rest: e };
}

function buildMul(factors: Expr[]): Expr {
  if (!factors.length) return xNum(1);
  return factors.reduce((a, b) => ({ t: "mul", a, b }));
}

function buildAdd(terms: Expr[]): Expr {
  if (!terms.length) return xNum(0);
  return terms.reduce((a, b) => ({ t: "add", a, b }));
}

function addTerms(e: Expr, out: Expr[]): void {
  if (e.t === "add") {
    addTerms(e.a, out);
    addTerms(e.b, out);
  } else out.push(e);
}

function mulFactors(e: Expr, out: Expr[]): void {
  if (e.t === "mul") {
    mulFactors(e.a, out);
    mulFactors(e.b, out);
  } else out.push(e);
}

function powerParts(e: Expr): { base: Expr; exp: Frac } {
  if (e.t === "pow" && e.b.t === "num") return { base: e.a, exp: e.b.v };
  return { base: e, exp: F1 };
}

export function simp(input: Expr): Expr {
  const e = input;
  switch (e.t) {
    case "num":
      return e;
    case "const":
      return e;
    case "var":
      return e;
    case "neg": {
      const a = simp(e.a);
      if (a.t === "num") return xNum(fneg(a.v));
      if (a.t === "neg") return a.a;
      return { t: "neg", a };
    }
    case "add": {
      const flat: Expr[] = [];
      addTerms(simp(e.a), flat);
      addTerms(simp(e.b), flat);
      const groups = new Map<string, { coef: Frac; rest: Expr | null }>();
      for (const term of flat) {
        const { coef, rest } = stripCoef(term);
        const k = rest ? key(rest) : "#";
        const prior = groups.get(k);
        if (prior) prior.coef = fadd(prior.coef, coef);
        else groups.set(k, { coef, rest });
      }
      const terms: Expr[] = [];
      for (const { coef, rest } of groups.values()) {
        if (fisZero(coef)) continue;
        if (rest === null) terms.push(xNum(coef));
        else if (fisOne(coef)) terms.push(rest);
        else if (coef.n === -1 && coef.d === 1) terms.push({ t: "neg", a: rest });
        else terms.push(buildMul([xNum(coef), rest]));
      }
      // Keep non-constant terms before the constant for natural reading.
      terms.sort((a, b) => {
        const ac = a.t === "num" ? 1 : 0, bc = b.t === "num" ? 1 : 0;
        return ac - bc || key(a).localeCompare(key(b));
      });
      return buildAdd(terms);
    }
    case "mul": {
      const flat: Expr[] = [];
      mulFactors(simp(e.a), flat);
      mulFactors(simp(e.b), flat);
      let coef = F1;
      const powers = new Map<string, { base: Expr; exp: Frac }>();
      for (const f of flat) {
        const { coef: c, rest } = stripCoef(f);
        if (rest === null) {
          coef = fmul(coef, c);
          continue;
        }
        const { base, exp } = powerParts(rest);
        coef = fmul(coef, c);
        const k = key(base);
        const prior = powers.get(k);
        if (prior) prior.exp = fadd(prior.exp, exp);
        else powers.set(k, { base, exp });
      }
      if (fisZero(coef)) return xNum(0);
      const factors: Expr[] = [];
      for (const { base, exp } of [...powers.values()].sort((a, b) => key(a.base).localeCompare(key(b.base)))) {
        if (fisZero(exp)) continue;
        if (fisOne(exp)) factors.push(base);
        else factors.push({ t: "pow", a: base, b: xNum(exp) });
      }
      if (!factors.length) return xNum(coef);
      if (coef.n === 1 && coef.d === 1) return buildMul(factors);
      if (coef.n === -1 && coef.d === 1) return { t: "neg", a: buildMul(factors) };
      return buildMul([xNum(coef), ...factors]);
    }
    case "div": {
      const a = simp(e.a);
      const b = simp(e.b);
      if (a.t === "num" && b.t === "num") {
        if (!b.v.n) return xDiv(a, b); // leave 1/0 visible; callers check domain
        return xNum(fdiv(a.v, b.v));
      }
      if (a.t === "num" && !a.v.n) return xNum(0);
      if (b.t === "num") {
        if (!b.v.n) return { t: "div", a, b };
        if (fisOne(b.v)) return a;
        return simp({ t: "mul", a, b: xNum(frac(b.v.d, b.v.n)) });
      }
      if (key(a) === key(b)) return xNum(1);
      return { t: "div", a, b };
    }
    case "pow": {
      const a = simp(e.a);
      const b = simp(e.b);
      if (b.t === "num") {
        if (fisZero(b.v)) return xNum(1);
        if (fisOne(b.v)) return a;
        if (fisInt(b.v) && a.t === "num") {
          try { return xNum(fpowInt(a.v, b.v.n)); } catch { return { t: "pow", a, b }; }
        }
        if (fisInt(b.v) && a.t === "pow" && a.b.t === "num") return simp({ t: "pow", a: a.a, b: xNum(fmul(a.b.v, b.v)) });
        if (a.t === "fn" && a.name === "exp") return simp({ t: "mul", a: xNum(b.v), b: a.a });
      }
      if (a.t === "num" && a.v.n === 1) return xNum(1);
      return { t: "pow", a, b };
    }
    case "fn": {
      const a = simp(e.a);
      const base = e.base ? simp(e.base) : undefined;
      if (e.name === "ln") {
        if (a.t === "const" && a.name === "e") return xNum(1);
        if (a.t === "num" && a.v.n === 1 && a.v.d === 1) return xNum(0);
        if (a.t === "fn" && a.name === "exp") return a.a;
      }
      if (e.name === "exp" && a.t === "fn" && a.name === "ln") return a.a;
      if (e.name === "sqrt" && a.t === "num" && a.v.n >= 0) {
        const rn = Math.sqrt(a.v.n), rd = Math.sqrt(a.v.d);
        if (Number.isInteger(rn) && Number.isInteger(rd)) return xNum(frac(rn, rd));
      }
      if (e.name === "ln" && a.t === "num" && a.v.n > 0) {
        const rn = Math.sqrt(a.v.n), rd = Math.sqrt(a.v.d);
        if (rn === a.v.n && rd === a.v.d) return xNum(0);
      }
      if (e.name === "sin" && a.t === "num" && fisZero(a.v)) return xNum(0);
      if (e.name === "cos" && a.t === "num" && fisZero(a.v)) return xNum(1);
      if (e.name === "tan" && a.t === "num" && fisZero(a.v)) return xNum(0);
      return base ? { t: "fn", name: e.name, a, base } : { t: "fn", name: e.name, a };
    }
  }
}

/** Numeric value for a single variable; used for checks and decimal previews. */
export function evalExpr(e: Expr, x = 0): number {
  switch (e.t) {
    case "num": return fToNumber(e.v);
    case "const": return e.name === "pi" ? Math.PI : Math.E;
    case "var": return x;
    case "neg": return -evalExpr(e.a, x);
    case "add": return evalExpr(e.a, x) + evalExpr(e.b, x);
    case "mul": return evalExpr(e.a, x) * evalExpr(e.b, x);
    case "div": return evalExpr(e.a, x) / evalExpr(e.b, x);
    case "pow": return Math.pow(evalExpr(e.a, x), evalExpr(e.b, x));
    case "fn": {
      const a = evalExpr(e.a, x);
      switch (e.name) {
        case "ln": return Math.log(a);
        case "log": return Math.log(a) / Math.log(e.base ? evalExpr(e.base, x) : 10);
        case "sqrt": return Math.sqrt(a);
        case "sin": return Math.sin(a);
        case "cos": return Math.cos(a);
        case "tan": return Math.tan(a);
        case "exp": return Math.exp(a);
        case "abs": return Math.abs(a);
      }
    }
  }
}

/** Differentiate exactly. Domain conditions are reported by the caller where needed. */
export function diff(input: Expr, variable = "x"): Expr {
  const e = simp(input);
  switch (e.t) {
    case "num":
    case "const":
      return xNum(0);
    case "var":
      return xNum(e.name === variable ? 1 : 0);
    case "neg":
      return simp(xNeg(diff(e.a, variable)));
    case "add":
      return simp(xAdd(diff(e.a, variable), diff(e.b, variable)));
    case "mul":
      return simp(xAdd(xMul(diff(e.a, variable), e.b), xMul(e.a, diff(e.b, variable))));
    case "div":
      return simp(xDiv(
        xAdd(xMul(diff(e.a, variable), e.b), xNeg(xMul(e.a, diff(e.b, variable)))),
        xPow(e.b, 2),
      ));
    case "pow": {
      const da = diff(e.a, variable), db = diff(e.b, variable);
      if (isConstant(e.b, variable)) {
        return simp(xMul(xMul(e.b, xPow(e.a, xAdd(e.b, xNum(-1)))), da));
      }
      if (isConstant(e.a, variable)) {
        return simp(xMul(xMul(e, xFn("ln", e.a)), db));
      }
      // a^b = exp(b ln a)
      return simp(xMul(e, xAdd(xMul(db, xFn("ln", e.a)), xDiv(xMul(e.b, da), e.a))));
    }
    case "fn": {
      const a = e.a;
      const da = diff(a, variable);
      switch (e.name) {
        case "ln": return simp(xDiv(da, a));
        case "log": {
          const base = e.base ?? xNum(10);
          return simp(xDiv(da, xMul(a, xFn("ln", base))));
        }
        case "sqrt": return simp(xDiv(da, xMul(xNum(2), xFn("sqrt", a))));
        case "exp": return simp(xMul(e, da));
        case "sin": return simp(xMul(xFn("cos", a), da));
        case "cos": return simp(xMul(xNeg(xFn("sin", a)), da));
        case "tan": return simp(xDiv(da, xPow(xFn("cos", a), 2)));
        case "abs": return simp(xDiv(xMul(a, da), xFn("abs", a)));
      }
    }
  }
}

// Polynomials are coefficient arrays in ascending powers: [c0, c1, c2] = c0 + c1 x + c2 x^2.
export type Poly = Frac[];

export function pTrim(p: Poly): Poly {
  const out = [...p];
  while (out.length > 1 && fisZero(out.at(-1)!)) out.pop();
  return out.length ? out : [F0];
}
export const pIsZero = (p: Poly): boolean => pTrim(p).length === 1 && fisZero(pTrim(p)[0]!);
export const pDeg = (p: Poly): number => { const t = pTrim(p); return pIsZero(t) ? -Infinity : t.length - 1; };
export const pConst = (c: Frac): Poly => [c];
export const pVar = (): Poly => [F0, F1];
export const pX = (): Poly => [F0, F1];

export function pAdd(a: Poly, b: Poly): Poly {
  const out: Poly = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) out.push(fadd(a[i] ?? F0, b[i] ?? F0));
  return pTrim(out);
}
export function pSub(a: Poly, b: Poly): Poly { return pAdd(a, b.map(fneg)); }
export function pScale(a: Poly, k: Frac): Poly { return pTrim(a.map(c => fmul(c, k))); }
export function pMul(a: Poly, b: Poly): Poly {
  const out: Poly = Array.from({ length: a.length + b.length - 1 }, () => F0);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) out[i + j] = fadd(out[i + j]!, fmul(a[i]!, b[j]!));
  return pTrim(out);
}
export function pDeriv(a: Poly): Poly {
  if (a.length <= 1) return [F0];
  return pTrim(a.slice(1).map((c, i) => fmul(c, frac(i + 1))));
}
export function pEval(a: Poly, x: Frac): Frac {
  let value = F0;
  for (let i = a.length - 1; i >= 0; i--) value = fadd(fmul(value, x), a[i]!);
  return value;
}
export function pEvalNum(a: Poly, x: number): number {
  let value = 0;
  for (let i = a.length - 1; i >= 0; i--) value = value * x + fToNumber(a[i]!);
  return value;
}
/** Exact polynomial long division: returns quotient and remainder. */
export function pDivide(a: Poly, b: Poly): { q: Poly; r: Poly } {
  let rem = pTrim(a);
  const den = pTrim(b);
  if (pIsZero(den)) throw new RangeError("Division by zero polynomial");
  const q: Poly = Array.from({ length: Math.max(1, rem.length - den.length + 1) }, () => F0);
  while (!pIsZero(rem) && rem.length >= den.length) {
    const shift = rem.length - den.length;
    const factor = fdiv(rem.at(-1)!, den.at(-1)!);
    q[shift] = factor;
    for (let i = 0; i < den.length; i++) rem[i + shift] = fsub(rem[i + shift]!, fmul(factor, den[i]!));
    rem = pTrim(rem.slice(0, Math.max(1, rem.length - 1)));
  }
  return { q: pTrim(q), r: pTrim(rem) };
}

/** Convert a supported expression to a polynomial, or null when non-polynomial. */
export function polyCoeffs(input: Expr, variable = "x"): Poly | null {
  const e = simp(input);
  switch (e.t) {
    case "num": return [e.v];
    case "var": return e.name === variable ? [F0, F1] : null;
    case "neg": {
      const p = polyCoeffs(e.a, variable);
      return p ? pScale(p, frac(-1)) : null;
    }
    case "add": {
      const a = polyCoeffs(e.a, variable), b = polyCoeffs(e.b, variable);
      return a && b ? pAdd(a, b) : null;
    }
    case "mul": {
      const a = polyCoeffs(e.a, variable), b = polyCoeffs(e.b, variable);
      return a && b ? pMul(a, b) : null;
    }
    case "div": {
      const a = polyCoeffs(e.a, variable), b = polyCoeffs(e.b, variable);
      if (!a || !b || pDeg(b) !== 0 || fisZero(b[0]!)) return null;
      return pScale(a, fdiv(F1, b[0]!));
    }
    case "pow": {
      const a = polyCoeffs(e.a, variable);
      if (!a || e.b.t !== "num" || !fisInt(e.b.v) || e.b.v.n < 0 || e.b.v.n > 20) return null;
      let out: Poly = [F1];
      for (let i = 0; i < e.b.v.n; i++) out = pMul(out, a);
      return out;
    }
    default:
      return null;
  }
}

export function rationalOf(input: Expr, variable = "x"): { num: Poly; den: Poly } | null {
  const e = simp(input);
  switch (e.t) {
    case "num": return { num: [e.v], den: [F1] };
    case "var": return e.name === variable ? { num: [F0, F1], den: [F1] } : null;
    case "neg": {
      const r = rationalOf(e.a, variable);
      return r ? { num: pScale(r.num, frac(-1)), den: r.den } : null;
    }
    case "add": {
      const a = rationalOf(e.a, variable), b = rationalOf(e.b, variable);
      return a && b ? { num: pAdd(pMul(a.num, b.den), pMul(b.num, a.den)), den: pMul(a.den, b.den) } : null;
    }
    case "mul": {
      const a = rationalOf(e.a, variable), b = rationalOf(e.b, variable);
      return a && b ? { num: pMul(a.num, b.num), den: pMul(a.den, b.den) } : null;
    }
    case "div": {
      const a = rationalOf(e.a, variable), b = rationalOf(e.b, variable);
      if (!a || !b || pIsZero(b.num)) return null;
      return { num: pMul(a.num, b.den), den: pMul(a.den, b.num) };
    }
    case "pow": {
      const a = rationalOf(e.a, variable);
      if (!a || e.b.t !== "num" || !fisInt(e.b.v) || Math.abs(e.b.v.n) > 12) return null;
      const n = Math.abs(e.b.v.n);
      let num: Poly = [F1], den: Poly = [F1];
      for (let i = 0; i < n; i++) { num = pMul(num, a.num); den = pMul(den, a.den); }
      if (e.b.v.n < 0) [num, den] = [den, num];
      return { num, den };
    }
    default:
      return null;
  }
}

export function polyToExpr(p: Poly, variable = "x"): Expr {
  const t = pTrim(p);
  const terms: Expr[] = [];
  for (let i = 0; i < t.length; i++) {
    const c = t[i]!;
    if (fisZero(c)) continue;
    if (i === 0) { terms.push(xNum(c)); continue; }
    const v = i === 1 ? xVar(variable) : xPow(xVar(variable), i);
    terms.push(fisOne(c) ? v : xMul(xNum(c), v));
  }
  if (!terms.length) return xNum(0);
  return terms.reduce((a, b) => xAdd(a, b));
}

export function polyTex(input: Poly, variable = "x"): string {
  const p = pTrim(input);
  if (pIsZero(p)) return "0";
  const parts: string[] = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const c = p[i]!;
    if (fisZero(c)) continue;
    const neg = c.n < 0;
    const a = neg ? fneg(c) : c;
    const sign = parts.length ? (neg ? " - " : " + ") : (neg ? "-" : "");
    let body: string;
    if (i === 0) body = fTex(a);
    else {
      const x = i === 1 ? variable : `${variable}^{${i}}`;
      if (fisOne(a)) body = x;
      else if (a.d === 1) body = `${a.n}${x}`;
      else body = `\\frac{${a.n}}{${a.d}}${x}`;
    }
    parts.push(sign + body);
  }
  return parts.join("");
}

/** LaTeX renderer with minimal parenthesisation. */
export function exprTex(input: Expr): string {
  const e = simp(input);
  const wrap = (x: Expr, need: boolean) => (need ? `\\left(${exprTex(x)}\\right)` : exprTex(x));
  switch (e.t) {
    case "num": return fTex(e.v);
    case "const": return e.name === "pi" ? "\\pi" : "e";
    case "var": return e.name;
    case "neg": {
      const inner = e.a;
      return "-" + (inner.t === "add" || inner.t === "neg" ? `\\left(${exprTex(inner)}\\right)` : exprTex(inner));
    }
    case "add": {
      const b = e.b;
      const right = b.t === "neg" ? exprTex(b) : b.t === "add" ? `\\left(${exprTex(b)}\\right)` : exprTex(b);
      if (b.t === "neg") return `${exprTex(e.a)} - ${exprTex(b.a)}`;
      return `${exprTex(e.a)} + ${right}`;
    }
    case "mul": {
      const a = e.a, b = e.b;
      const left = a.t === "add" ? `\\left(${exprTex(a)}\\right)` : exprTex(a);
      const right = b.t === "add" || b.t === "neg" ? `\\left(${exprTex(b)}\\right)` : exprTex(b);
      const implicit = (a.t === "num" || a.t === "const" || a.t === "var" || a.t === "fn") &&
        (b.t === "var" || b.t === "pow" || b.t === "fn" || b.t === "const");
      return implicit ? `${left}${right}` : `${left}\\cdot ${right}`;
    }
    case "div": return `\\frac{${exprTex(e.a)}}{${exprTex(e.b)}}`;
    case "pow": {
      const base = e.a.t === "add" || e.a.t === "mul" || e.a.t === "div" || e.a.t === "neg" ? `\\left(${exprTex(e.a)}\\right)` : exprTex(e.a);
      const exp = e.b.t === "add" || e.b.t === "neg" ? `\\left(${exprTex(e.b)}\\right)` : exprTex(e.b);
      return `${base}^{${exp}}`;
    }
    case "fn": {
      const arg = exprTex(e.a);
      if (e.name === "ln") return `\\ln ${wrap(e.a, e.a.t === "add" || e.a.t === "mul" || e.a.t === "div")}`;
      if (e.name === "log") {
        const base = e.base ?? xNum(10);
        return `\\log_{${exprTex(base)}} ${wrap(e.a, e.a.t === "add" || e.a.t === "mul" || e.a.t === "div")}`;
      }
      if (e.name === "sqrt") return `\\sqrt{${arg}}`;
      if (e.name === "abs") return `\\left|${arg}\\right|`;
      if (e.name === "exp") return `e^{${arg}}`;
      return `\\${e.name}\\left(${arg}\\right)`;
    }
  }
}

export type Token =
  | { k: "num"; v: Frac }
  | { k: "id"; v: string }
  | { k: "op"; v: string }
  | { k: "lparen" }
  | { k: "rparen" }
  | { k: "eof" };

function tokenize(source: string): Token[] {
  const s = source
    .replace(/\\left|\\right|\\,|\\;|\\!/g, "")
    .replace(/\\cdot|\\times/g, "*")
    .replace(/\\div/g, "/")
    .replace(/\\pi/g, "pi")
    .replace(/\\ln/g, "ln")
    .replace(/\\log_\{?(\d+)\}?/g, "log$1")
    .replace(/\\log/g, "log")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\sqrt/g, "sqrt")
    .replace(/[−–—]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/\*\*/g, "^")
    .replace(/(\d),(\d)/g, "$1.$2");
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j]!)) j++;
      const raw = s.slice(i, j);
      if (!/^\d+(?:\.\d+)?$/.test(raw)) throw new RangeError("Invalid number");
      if (raw.includes(".")) {
        const [whole, part = ""] = raw.split(".");
        out.push({ k: "num", v: frac(Number(whole + part), 10 ** part.length) });
      } else out.push({ k: "num", v: frac(Number(raw)) });
      i = j;
      continue;
    }
    if (/[A-Za-zα-ωΑ-Ω]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-zα-ωΑ-Ω0-9]/.test(s[j]!)) j++;
      let word = s.slice(i, j);
      if (word === "ln" || word === "sin" || word === "cos" || word === "tan" || word === "sqrt" || word === "exp" || word === "abs") {
        out.push({ k: "id", v: word });
      } else if (/^log\d+$/.test(word)) {
        out.push({ k: "id", v: word });
      } else if (word === "log") {
        out.push({ k: "id", v: "log" });
      } else if (word === "pi") {
        out.push({ k: "id", v: "pi" });
      } else {
        // Split implicit products like xy into x*y; keep known function names intact.
        for (const c of word) out.push({ k: "id", v: c === "e" ? "e" : c });
      }
      i = j;
      continue;
    }
    if (ch === "(" || ch === "[") { out.push({ k: "lparen" }); i++; continue; }
    if (ch === ")" || ch === "]") { out.push({ k: "rparen" }); i++; continue; }
    if ("+-*/^".includes(ch)) { out.push({ k: "op", v: ch }); i++; continue; }
    throw new RangeError("Unsupported character in expression: " + ch);
  }
  out.push({ k: "eof" });
  return out;
}

/** Parse one-variable arithmetic with implicit multiplication. */
export function parseExpr(source: string, variable = "x"): Expr {
  const tokens = tokenize(source);
  let pos = 0;
  const peek = () => tokens[pos]!;
  const next = () => tokens[pos++]!;
  const startsPrimary = (t: Token) => t.k === "num" || t.k === "id" || t.k === "lparen";

  function parseAdd(): Expr {
    let left = parseMul();
    while (peek().k === "op" && (peek().k === "op" && ((peek() as { v: string }).v === "+" || (peek() as { v: string }).v === "-"))) {
      const op = (next() as { v: string }).v;
      const right = parseMul();
      left = op === "+" ? xAdd(left, right) : xAdd(left, xNeg(right));
    }
    return left;
  }
  function parseMul(): Expr {
    let left = parseUnary();
    for (;;) {
      const t = peek();
      if (t.k === "op" && (t.v === "*" || t.v === "/")) {
        next();
        const right = parseUnary();
        left = t.v === "*" ? xMul(left, right) : xDiv(left, right);
      } else if (startsPrimary(t)) {
        left = xMul(left, parseUnary());
      } else break;
    }
    return left;
  }
  function parseUnary(): Expr {
    const t = peek();
    if (t.k === "op" && (t.v === "+" || t.v === "-")) {
      next();
      const u = parseUnary();
      return t.v === "-" ? xNeg(u) : u;
    }
    return parsePower();
  }
  function parsePower(): Expr {
    const base = parsePrimary();
    if (peek().k === "op" && (peek() as { v: string }).v === "^") {
      next();
      const exponent = parseUnary();
      return xPow(base, exponent);
    }
    return base;
  }
  function parsePrimary(): Expr {
    const t = next();
    if (t.k === "num") return xNum(t.v);
    if (t.k === "lparen") {
      const e = parseAdd();
      if (next().k !== "rparen") throw new RangeError("Missing closing parenthesis");
      return e;
    }
    if (t.k === "id") {
      if (t.v === "pi") return xPi();
      if (t.v === "e") return xE();
      const fnMatch = /^(ln|log|sin|cos|tan|sqrt|exp|abs)(\d*)$/.exec(t.v);
      if (fnMatch) {
        const name = fnMatch[1] as FnName;
        let arg: Expr;
        if (peek().k === "lparen") {
          next();
          arg = parseAdd();
          if (next().k !== "rparen") throw new RangeError("Missing closing parenthesis");
        } else {
          arg = parsePower();
        }
        if (name === "log") {
          const base = fnMatch[2] ? xNum(Number(fnMatch[2])) : xNum(10);
          return xFn("log", arg, base);
        }
        return xFn(name, arg);
      }
      if (t.v === variable || /^[A-Za-z]$/.test(t.v)) return xVar(t.v);
    }
    throw new RangeError("Unexpected expression token");
  }
  const result = parseAdd();
  if (peek().k !== "eof") throw new RangeError("Trailing expression token");
  return result;
}

/** Split an equation at top-level '=' and parse both sides. */
export function parseEquationParts(text: string, variable = "x"): { left: Expr; right: Expr } | null {
  const clean = text.trim().replace(/[.;!?]+$/u, "");
  const idx = clean.indexOf("=");
  if (idx < 0 || clean.indexOf("=", idx + 1) >= 0) return null;
  const leftSrc = clean.slice(0, idx).trim();
  const rightSrc = clean.slice(idx + 1).trim();
  if (!leftSrc || !rightSrc) return null;
  try {
    return { left: parseExpr(leftSrc, variable), right: parseExpr(rightSrc, variable) };
  } catch {
    return null;
  }
}

/** Evaluate an expression at an exact rational when no transcendental function occurs. */
export function evalFrac(e: Expr, x: Frac): Frac | null {
  switch (e.t) {
    case "num": return e.v;
    case "var": return e.name === "x" ? x : null;
    case "neg": { const a = evalFrac(e.a, x); return a ? fneg(a) : null; }
    case "add": { const a = evalFrac(e.a, x), b = evalFrac(e.b, x); return a && b ? fadd(a, b) : null; }
    case "mul": { const a = evalFrac(e.a, x), b = evalFrac(e.b, x); return a && b ? fmul(a, b) : null; }
    case "div": {
      const a = evalFrac(e.a, x), b = evalFrac(e.b, x);
      return a && b && b.n ? fdiv(a, b) : null;
    }
    case "pow": {
      const a = evalFrac(e.a, x), b = evalFrac(e.b, x);
      if (!a || !b || !fisInt(b) || Math.abs(b.n) > 30) return null;
      try { return fpowInt(a, b.n); } catch { return null; }
    }
    default:
      return null;
  }
}

/** Extract square factors from a non-negative rational: sqrt(f) = k*sqrt(s)/d. */
export function sqrtFrac(f: Frac): { k: number; s: number; d: number } {
  if (f.n < 0) throw new RangeError("Square root of a negative rational");
  if (f.n === 0) return { k: 0, s: 1, d: 1 };
  let m = f.n * f.d;
  if (!Number.isSafeInteger(m) || m > 1e12) throw new RangeError("Radicand too large");
  let k = 1;
  for (let p = 2; p * p <= m; p++) {
    while (m % (p * p) === 0) {
      m /= p * p;
      k *= p;
    }
  }
  return { k, s: m, d: f.d };
}

export function surdTex(k: number, s: number, d: number, sign = 1): string {
  if (k === 0) return "0";
  const g = gcd(gcd(Math.abs(k), d), 1);
  const kk = k / g, dd = d / g;
  const neg = (kk < 0) !== (sign < 0);
  const abs = Math.abs(kk);
  const head = s === 1 ? String(abs) : (abs === 1 ? `\\sqrt{${s}}` : `${abs}\\sqrt{${s}}`);
  const body = dd === 1 ? head : `\\frac{${head}}{${dd}}`;
  return (neg ? "-" : "") + body;
}

/** Antiderivative for the common elementary forms in the high-school syllabus. */
export function integrate(input: Expr): Expr | null {
  const e = simp(input);
  const x = xVar("x");
  const indep = (a: Expr) => isConstant(a, "x");
  const mulConst = (a: Expr, b: Expr | null) => (b === null ? null : simp(xMul(a, b)));
  const asLinear = (a: Expr): { m: Frac; b: Frac } | null => {
    const p = polyCoeffs(a, "x");
    if (!p || pDeg(p) > 1) return null;
    return { m: p[1] ?? F0, b: p[0] ?? F0 };
  };
  switch (e.t) {
    case "num":
      return simp(xMul(e, x));
    case "const":
      return simp(xMul(e, x));
    case "var":
      return e.name === "x" ? simp(xDiv(xPow(x, 2), xNum(2))) : simp(xMul(e, x));
    case "neg": {
      const a = integrate(e.a);
      return a && simp(xNeg(a));
    }
    case "add": {
      const a = integrate(e.a), b = integrate(e.b);
      return a && b ? simp(xAdd(a, b)) : null;
    }
    case "mul": {
      if (indep(e.a)) return mulConst(e.a, integrate(e.b));
      if (indep(e.b)) return mulConst(e.b, integrate(e.a));
      // Product of a polynomial with exp/sin/cos/ln of a linear expression.
      const factors: Expr[] = [];
      mulFactors(e, factors);
      const polyF = factors.filter(f => polyCoeffs(f, "x") !== null);
      const fnF = factors.filter(f => f.t === "fn" || (f.t === "pow" && f.a.t === "const" && f.a.name === "e"));
      if (polyF.length && fnF.length === 1) {
        const P = polyCoeffs(simp(buildMul(polyF)), "x");
        const f = fnF[0]!;
        if (P) {
          if (f.t === "pow" && f.a.t === "const" && f.a.name === "e") {
            const lin = asLinear(f.b);
            if (lin && !fisZero(lin.m)) return integratePolyExp(P, lin.m, f.b);
          }
          if (f.t === "fn") {
            const lin = asLinear(f.a);
            if (lin && !fisZero(lin.m)) {
              if (f.name === "exp") return integratePolyExp(P, lin.m, f.a);
              if (f.name === "sin" || f.name === "cos") return integratePolyTrig(P, lin.m, f.a, f.name);
            }
            if (f.name === "ln" && lin && fisZero(lin.m) === false) {
              // ∫ P(x) ln(mx+b) dx: integration by parts using Q' = P.
              const Q = integrate(polyToExpr(P));
              if (Q) {
                const first = simp(xMul(Q, f));
                const rem = integrate(simp(xDiv(xMul(Q, xNum(lin.m)), f.a)));
                if (rem) return simp(xAdd(first, xNeg(rem)));
              }
            }
          }
        }
      }
      return null;
    }
    case "div": {
      if (indep(e.b)) return mulConst(xDiv(xNum(1), e.b), integrate(e.a));
      // Rational function: polynomial part + linear denominator remainder.
      const r = rationalOf(e, "x");
      if (!r) return null;
      const { q, r: rem } = pDivide(r.num, r.den);
      const denDeg = pDeg(r.den);
      if (denDeg === 1) {
        const m = r.den[1]!;
        const polyPart = integrate(polyToExpr(q));
        if (polyPart && pIsZero(rem)) return polyPart;
        const k = fdiv(rem[0] ?? F0, m);
        // ∫ (remConst)/(m x + b) = (remConst/m) ln|m x + b|
        const ratio = simp(xDiv(xNum(k), xNum(m)));
        const logArg = xFn("abs", polyToExpr(r.den));
        const extra = pDeg(rem) <= 0 ? simp(xMul(ratio, xFn("ln", logArg))) : null;
        if (polyPart && extra) return simp(xAdd(polyPart, extra));
      }
      if (denDeg === 0) return mulConst(xDiv(xNum(1), xNum(r.den[0]!)), integrate(polyToExpr(r.num)));
      return null;
    }
    case "pow": {
      if (e.b.t === "num") {
        const n = e.b.v;
        const lin = asLinear(e.a);
        if (lin && !fisZero(lin.m) && fisOne(n) === false) {
          if (n.n === -1 && n.d === 1) return simp(xMul(xNum(fdiv(F1, lin.m)), xFn("ln", xFn("abs", e.a))));
          const next = fadd(n, F1);
          const coef = fdiv(F1, fmul(lin.m, next));
          return simp(xMul(xNum(coef), xPow(e.a, xNum(next))));
        }
        if (!lin && e.a.t === "var" && e.a.name === "x") {
          if (n.n === -1 && n.d === 1) return xFn("ln", xFn("abs", x));
          const next = fadd(n, F1);
          return simp(xMul(xNum(fdiv(F1, next)), xPow(x, xNum(next))));
        }
      }
      return null;
    }
    case "fn": {
      const lin = asLinear(e.a);
      if (e.name === "sqrt") return integrate(simp(xPow(e.a, xNum(frac(1, 2)))));
      if (e.name === "exp" || e.name === "sin" || e.name === "cos") {
        if (!lin || fisZero(lin.m)) return null;
        if (e.name === "exp") return simp(xDiv(e, xNum(lin.m)));
        if (e.name === "sin") return simp(xDiv(xNeg(xFn("cos", e.a)), xNum(lin.m)));
        return simp(xDiv(xFn("sin", e.a), xNum(lin.m)));
      }
      if (e.name === "ln") {
        if (!lin) return null;
        const axb = e.a;
        const raw = xNeg(axb);
        const combined = xAdd(xMul(axb, xFn("ln", axb)), raw);
        return simp(xDiv(combined, xNum(lin.m)));
      }
      if (e.name === "log") {
        const inner = integrate(xFn("ln", e.a));
        if (!inner) return null;
        const base = e.base ?? xNum(10);
        return simp(xDiv(inner, xFn("ln", base)));
      }
      return null;
    }
  }
}

function integratePolyExp(P: Poly, k: Frac, u: Expr): Expr {
  // ∫ P(x) e^{kx+b} dx = e^u * Σ (-1)^j P^{(j)}(x) / k^{j+1}
  let out: Expr = xNum(0);
  let cur = P;
  let sign = 1;
  for (let j = 0; !pIsZero(cur); j++) {
    const coef = xNum(frac(sign, 1));
    const denom = fpowInt(k, j + 1);
    const term = xDiv(xMul(coef, polyToExpr(cur)), xNum(denom));
    out = simp(xAdd(out, term));
    cur = pDeriv(cur);
    sign = -sign;
  }
  return simp(xMul(xFn("exp", u), out));
}

function integratePolyTrig(P: Poly, k: Frac, u: Expr, kind: "sin" | "cos"): Expr {
  // Repeated integration by parts, with antiderivatives of sin/cos(ku).
  let out: Expr = xNum(0);
  let cur = P;
  let sign = 1;
  let cycle = 0;
  for (let j = 0; !pIsZero(cur); j++) {
    let antider: Expr;
    if (kind === "sin") {
      antider = cycle % 2 === 0 ? xDiv(xNeg(xFn("cos", u)), xNum(k)) : xDiv(xNeg(xFn("sin", u)), xNum(fpowInt(k, cycle + 1)));
    } else {
      antider = cycle % 2 === 0 ? xDiv(xFn("sin", u), xNum(k)) : xDiv(xNeg(xFn("cos", u)), xNum(fpowInt(k, cycle + 1)));
    }
    const term = xMul(xNum(sign), xMul(polyToExpr(cur), antider));
    out = simp(xAdd(out, term));
    cur = pDeriv(cur);
    sign = -sign;
    cycle++;
  }
  return simp(out);
}

/** Exact zero test for an expression when no transcendental value is needed. */
export function isZeroExpr(e: Expr): boolean {
  const s = simp(e);
  if (s.t === "num") return fisZero(s.v);
  return false;
}
