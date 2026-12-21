import type {LeanKind} from "./boardRequest.ts";

export type XY = [string, string];
export type Ty = "R" | "Int";

// Small arithmetic AST for generated certificates. Simplifying constant frames
// and identities such as x - 0 before calling Lean keeps the terms small
// enough for the kernel's normalizer.
type N =
  | {t: "num"; v: bigint}
  | {t: "var"; n: string}
  | {t: "add"; a: N; b: N}
  | {t: "sub"; a: N; b: N}
  | {t: "mul"; a: N; b: N}
  | {t: "div"; a: N; b: N}
  | {t: "neg"; a: N}
  | {t: "pow"; a: N; e: bigint};

type Tok = {k: "num"; v: bigint} | {k: "id"; v: string} | {k: "sym"; v: string};

function lex(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i]!;
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9]/.test(src[j]!)) j++;
      out.push({k: "num", v: BigInt(src.slice(i, j))});
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j]!)) j++;
      out.push({k: "id", v: src.slice(i, j)});
      i = j;
      continue;
    }
    if ("+-*/^():".includes(c)) { out.push({k: "sym", v: c}); i++; continue; }
    throw new Error("Unexpected character in geometry expression: " + c);
  }
  return out;
}

class Parser {
  private i = 0;
  constructor(private readonly ts: Tok[]) {}
  private peek(): Tok | undefined { return this.ts[this.i]; }
  private sym(s: string) {
    const t = this.ts[this.i];
    if (!t || t.k !== "sym" || t.v !== s) throw new Error("Expected " + s);
    this.i++;
  }
  private isSym(s: string) {
    const t = this.ts[this.i];
    return !!t && t.k === "sym" && t.v === s;
  }
  parse(): N {
    const n = this.expr();
    if (this.i !== this.ts.length) throw new Error("Trailing geometry tokens");
    return n;
  }
  private expr(): N {
    let left = this.term();
    while (this.isSym("+") || this.isSym("-")) {
      const op = (this.ts[this.i] as {k: "sym"; v: string}).v;
      this.i++;
      const right = this.term();
      left = op === "+" ? nAdd(left, right) : nSub(left, right);
    }
    return left;
  }
  private term(): N {
    let left = this.unary();
    while (this.isSym("*") || this.isSym("/")) {
      const op = (this.ts[this.i] as {k: "sym"; v: string}).v;
      this.i++;
      const right = this.unary();
      left = op === "*" ? nMul(left, right) : nDiv(left, right);
    }
    return left;
  }
  private unary(): N {
    if (this.isSym("-")) { this.i++; return nNeg(this.unary()); }
    return this.power();
  }
  private power(): N {
    const base = this.atom();
    if (this.isSym("^")) {
      this.i++;
      const t = this.ts[this.i++];
      if (!t || t.k !== "num") throw new Error("Expected exponent");
      return nPow(base, t.v);
    }
    return base;
  }
  private atom(): N {
    const t = this.ts[this.i];
    if (!t) throw new Error("Missing geometry expression");
    if (t.k === "num") { this.i++; return {t: "num", v: t.v}; }
    if (t.k === "id") { this.i++; return {t: "var", n: t.v}; }
    this.sym("(");
    const inner = this.expr();
    if (this.isSym(":")) { this.i++; const ty = this.ts[this.i++]; if (!ty || ty.k !== "id") throw new Error("Expected type"); }
    this.sym(")");
    return inner;
  }
}

const num = (v: bigint): N => ({t: "num", v});
const isNum = (n: N, v: bigint) => n.t === "num" && n.v === v;

function same(a: N, b: N): boolean {
  if (a.t !== b.t) return false;
  switch (a.t) {
    case "num": return a.v === (b as typeof a).v;
    case "var": return a.n === (b as typeof a).n;
    case "neg": return same(a.a, (b as typeof a).a);
    case "pow": return a.e === (b as typeof a).e && same(a.a, (b as typeof a).a);
    case "add": case "sub": case "mul": case "div": {
      const c = b as typeof a;
      return same(a.a, c.a) && same(a.b, c.b);
    }
  }
}

function nNeg(a: N): N {
  if (a.t === "num") return num(-a.v);
  if (a.t === "neg") return a.a;
  if (a.t === "mul" && a.a.t === "num") return nMul(num(-a.a.v), a.b);
  return {t: "neg", a};
}

function nAdd(a: N, b: N): N {
  if (isNum(a, 0n)) return b;
  if (isNum(b, 0n)) return a;
  if (a.t === "num" && b.t === "num") return num(a.v + b.v);
  if (b.t === "neg") return nSub(a, b.a);
  if (b.t === "num" && b.v < 0n) return nSub(a, num(-b.v));
  if (a.t === "num" && a.v < 0n) return nSub(b, num(-a.v));
  if (a.t === "add" && a.b.t === "num" && b.t === "num") return nAdd(a.a, num(a.b.v + b.v));
  return {t: "add", a, b};
}

function nSub(a: N, b: N): N {
  if (isNum(b, 0n)) return a;
  if (same(a, b)) return num(0n);
  if (a.t === "num" && b.t === "num") return num(a.v - b.v);
  if (a.t === "num" && a.v === 0n) return nNeg(b);
  if (b.t === "neg") return nAdd(a, b.a);
  if (b.t === "num" && b.v < 0n) return nAdd(a, num(-b.v));
  return {t: "sub", a, b};
}

function splitCoef(n: N): [bigint, N] {
  if (n.t === "num") return [n.v, num(1n)];
  if (n.t === "neg") { const [c, r] = splitCoef(n.a); return [-c, r]; }
  if (n.t === "mul") {
    const [c1, r1] = splitCoef(n.a);
    const [c2, r2] = splitCoef(n.b);
    return [c1 * c2, nMulRaw(r1, r2)];
  }
  return [1n, n];
}

function nMulRaw(a: N, b: N): N {
  if (isNum(a, 1n)) return b;
  if (isNum(b, 1n)) return a;
  if (a.t === "num" && b.t === "num") return num(a.v * b.v);
  return {t: "mul", a, b};
}

function nMul(a: N, b: N): N {
  if (isNum(a, 0n) || isNum(b, 0n)) return num(0n);
  const [c1, r1] = splitCoef(a);
  const [c2, r2] = splitCoef(b);
  const c = c1 * c2;
  if (c === 0n) return num(0n);
  const rest = nMulRaw(r1, r2);
  if (isNum(rest, 1n)) return num(c);
  if (c === 1n) return rest;
  return {t: "mul", a: num(c), b: rest};
}

function nDiv(a: N, b: N): N {
  if (isNum(b, 1n)) return a;
  if (isNum(b, -1n)) return nNeg(a);
  if (a.t === "num" && b.t === "num" && b.v !== 0n && a.v % b.v === 0n) return num(a.v / b.v);
  if (a.t === "num" && a.v === 0n) return num(0n);
  return {t: "div", a, b};
}

function nPow(a: N, e: bigint): N {
  if (e === 0n) return num(1n);
  if (e === 1n) return a;
  if (a.t === "num") {
    if (a.v === 0n) return num(0n);
    if (a.v === 1n) return num(1n);
    if (a.v === -1n) return num(e % 2n === 0n ? 1n : -1n);
    if (e <= 16n) return num(a.v ** e);
  }
  if (a.t === "neg") return e % 2n === 0n ? nPow(a.a, e) : nNeg(nPow(a.a, e));
  if (a.t === "mul" && e === 2n) {
    const [c, r] = splitCoef(a);
    if (c !== 1n) return nMul(num(c * c), nPow(r, e));
  }
  return {t: "pow", a, e};
}

function show(n: N, ty: Ty): string {
  switch (n.t) {
    case "num": return "(" + n.v + " : " + ty + ")";
    case "var": return n.n;
    case "neg": return "(-" + show(n.a, ty) + ")";
    case "add": return "(" + show(n.a, ty) + " + " + show(n.b, ty) + ")";
    case "sub": return "(" + show(n.a, ty) + " - " + show(n.b, ty) + ")";
    case "mul": return "(" + show(n.a, ty) + " * " + show(n.b, ty) + ")";
    case "div": return "(" + show(n.a, ty) + " / " + show(n.b, ty) + ")";
    case "pow": return "(" + show(n.a, ty) + " ^ " + n.e + ")";
  }
}

export function simplify(src: string, ty: Ty = "R"): string {
  return show(new Parser(lex(src)).parse(), ty);
}
export function isZero(src: string, ty: Ty = "R"): boolean {
  const n = new Parser(lex(src)).parse();
  return n.t === "num" && n.v === 0n;
}
export function isNonzeroNum(src: string, ty: Ty = "R"): boolean {
  const n = new Parser(lex(src)).parse();
  return n.t === "num" && n.v !== 0n;
}
export function parseNum(src: string): bigint | undefined {
  const n = new Parser(lex(src)).parse();
  return n.t === "num" ? n.v : undefined;
}

export const pair = (f: (i: 0 | 1) => string): XY => [f(0), f(1)];
export const add = (a: XY, b: XY, ty: Ty = "R"): XY =>
  pair(i => simplify("(" + a[i] + " + " + b[i] + ")", ty));
export const sub = (a: XY, b: XY, ty: Ty = "R"): XY =>
  pair(i => simplify("(" + a[i] + " - " + b[i] + ")", ty));
export const mul = (n: string, p: XY, ty: Ty = "R"): XY =>
  pair(i => simplify("(" + n + " * " + p[i] + ")", ty));
export const turn = ([x, y]: XY, ty: Ty = "R"): XY =>
  [simplify(y, ty), simplify("(-" + x + ")", ty)];
export const dot = (a: XY, b: XY, ty: Ty = "R") =>
  simplify("(" + a[0] + " * " + b[0] + " + " + a[1] + " * " + b[1] + ")", ty);
export const det = (a: XY, b: XY, ty: Ty = "R") =>
  simplify("(" + a[0] + " * " + b[1] + " - " + a[1] + " * " + b[0] + ")", ty);
export const norm = (v: XY, ty: Ty = "R") => dot(v, v, ty);
export const dist = (a: XY, b: XY, ty: Ty = "R") => norm(sub(b, a, ty), ty);
export const eq = (a: XY, b: XY, ty: Ty = "R") =>
  pair(i => simplify(a[i], ty) + " = " + simplify(b[i], ty));
const midpoint = (a: XY, b: XY, m: XY, ty: Ty = "R") => eq(mul("2", m, ty), add(a, b, ty), ty);
const area = (a: XY, b: XY, c: XY, ty: Ty = "R") => det(sub(b, a, ty), sub(c, a, ty), ty);
const right = (a: XY, b: XY, c: XY, ty: Ty = "R") => dot(sub(a, b, ty), sub(c, b, ty), ty) + " = " + show(num(0n), ty);

// Homogeneous equalities work both over a characteristic-zero field and
// over integer-scaled decimal snapshots. Never divide integer coordinates.
export function geometry(kind: LeanKind, points: XY[], snapshot = false) {
  const ty: Ty = snapshot ? "Int" : "R";
  const E = (s: string) => simplify(s, ty);
  const zero = show(num(0n), ty);
  const [a,b,c,d,e,f] = points as [XY,XY,XY,XY,XY,XY];
  const u = sub(b,a,ty), v = sub(c,a,ty), ab = norm(u,ty), ac = norm(v,ty), bc = dist(b,c,ty);
  const domain = new Set<string>();
  const nonzero = (value: string) => {
    const s = E(value);
    if (!isNonzeroNum(s, ty)) domain.add(s + " ≠ " + zero);
  };
  const nz = (p: XY, q: XY) => nonzero(dist(p,q,ty));
  const distinct = (...ps: XY[]) => ps.forEach((p,i) => ps.slice(0,i).forEach(q => nz(p,q)));
  const triangle = (p: XY, q: XY, r: XY) => nonzero(area(p,q,r,ty));
  const rel = (s: string) => {
    const at = s.indexOf(" = ");
    if (at < 0) throw new Error("Expected equation: " + s);
    return E(s.slice(0, at)) + " = " + E(s.slice(at + 3));
  };
  const result = (...claims: string[]) => ({domain: [...domain], claims: claims.map(rel)});
  const tangent = (t: XY, p: XY) => {
    nz(a,b); nz(a,t); nz(t,p);
    return [dist(a,t,ty) + " = " + ab, right(a,t,p,ty)];
  };
  const inverse = (q: XY) => {
    nz(a,b); nz(a,c); nz(a,q);
    // The positive dot product also fixes the ray.
    return [area(a,c,q,ty) + " = " + zero, dot(v,sub(q,a,ty),ty) + " = " + ab];
  };
  const concurrent = (p: XY, q: XY, r: XY, s: XY, t: XY, w: XY) => {
    const line1 = sub(q,p,ty), line2 = sub(s,r,ty), line3 = sub(w,t,ty);
    const den = det(line1,line2,ty);
    nonzero(den); nonzero(det(line1,line3,ty)); nonzero(det(line2,line3,ty));
    return den + " * " + det(sub(p,t,ty),line3,ty) + " + " + det(sub(r,p,ty),line2,ty) + " * " + det(line1,line3,ty) + " = " + zero;
  };
  switch (kind) {
    case "parallel":
      nz(a,b); nz(c,d); triangle(a,b,c);
      return result(det(u,sub(d,c,ty),ty) + " = " + zero);
    case "perpendicular":
      nz(a,b); nz(c,d);
      return result(dot(u,sub(d,c,ty),ty) + " = " + zero);
    case "collinear":
      distinct(a,b,c);
      return result(det(u,v,ty) + " = " + zero);
    case "midpoint":
      distinct(a,b,c);
      return result(...midpoint(a,b,c,ty));
    case "circle":
      nz(a,b); nz(a,c);
      return result(ab + " = " + ac);
    case "half": case "equal":
      nz(a,b); nz(c,d);
      return result((kind === "half" ? "4 * " : "") + ab + " = " + dist(c,d,ty));
    case "cyclic": case "ptolemy": {
      distinct(a,b,c,d); triangle(a,b,c);
      const z = sub(d,a,ty);
      const cyclic = ab + " * " + det(v,z,ty) + " - " + ac + " * " + det(u,z,ty) + " + " + norm(z,ty) + " * " + det(u,v,ty) + " = " + zero;
      if (kind === "cyclic") return result(cyclic);
      // A squared identity alone also admits a difference of products.
      // The positive branch needs an order condition, so construction scope
      // only states the algebraic identities valid for the convex order.
      const turns = [area(a,b,c,ty),area(b,c,d,ty),area(c,d,a,ty),area(d,a,b,ty)];
      for (const s of turns.slice(1)) domain.add("0 < " + E(turns[0] + " * " + s));
      const y = E(ab + " * " + dist(c,d,ty)), z2 = E(norm(z,ty) + " * " + bc);
      const x = E("(" + ac + " * " + dist(b,d,ty) + " - " + y + " - " + z2 + ")");
      const squared = x + "^2 = 4 * " + y + " * " + z2;
      if (snapshot) return result(cyclic, squared, "0 < " + x);
      // Convex order is not expressible over an unordered field, so the
      // construction certificate keeps the squared identity as a claim only
      // when the caller supplies the order-free sign relation below.
      const s = area(a,c,d,ty);
      nonzero(s);
      return result(cyclic, squared, x + " * " + s + " = 2 * " + det(u,v,ty) + " * " + norm(z,ty) + " * " + dist(c,d,ty));
    }
    case "concurrent": return result(concurrent(a,b,c,d,e,f));
    case "inverse": return result(...inverse(d));
    case "tangent": return result(...tangent(c,d));
    case "twoTangents": case "polar": {
      nz(d,e);
      const statements = [...tangent(d,c), ...tangent(e,c), dist(c,d,ty) + " = " + dist(c,e,ty)];
      if (kind === "polar")
        statements.push(...midpoint(d,e,f,ty), ...inverse(f), dot(sub(d,e,ty),v,ty) + " = " + zero);
      return result(...statements);
    }
    case "equalChords":
      [b,c,d,e].forEach(p => nz(a,p));
      nz(b,c); nz(d,e);
      return result(ab + " = " + ac, ab + " = " + dist(a,d,ty), ab + " = " + dist(a,e,ty),
        bc + " = " + dist(d,e,ty),
        area(a,b,c,ty) + "^2 * " + dist(d,e,ty) + " = " + area(a,d,e,ty) + "^2 * " + bc);
    case "product":
      [b,c,d,e].forEach(p => nz(a,p));
      return result(ab + " * " + ac + " = " + dist(a,d,ty) + " * " + dist(a,e,ty));
  }
  triangle(a,b,c);
  const ad = () => dist(a,d,ty);
  switch (kind) {
    case "pythagoras": return result(ab + " + " + ac + " = " + bc);
    case "isosceles":
      return result(ab + " = " + ac, dot(sub(a,b,ty),sub(c,b,ty),ty) + " = " + dot(sub(a,c,ty),sub(b,c,ty),ty));
    case "thales":
      nz(a,d); nz(b,d); nz(c,d);
      return result(...midpoint(a,b,d,ty), ad() + " = " + dist(c,d,ty), right(a,c,b,ty));
    case "midsegment":
      return result(...midpoint(a,b,d,ty), ...midpoint(a,c,e,ty), ...eq(mul("2",sub(e,d,ty),ty),sub(c,b,ty),ty));
    case "perpBisector":
      nz(a,d);
      return result(...midpoint(b,c,d,ty), dot(sub(a,d,ty),sub(c,b,ty),ty) + " = " + zero, ab + " = " + ac);
    case "median":
      return result(...midpoint(b,c,d,ty), "2 * (" + ab + " + " + ac + ") = 4 * " + ad() + " + " + bc);
    case "parallelogram":
      return result(...eq(add(a,c,ty),add(b,d,ty),ty), ac + " + " + dist(b,d,ty) + " = 2 * (" + ab + " + " + ad() + ")");
    case "ratio":
      nz(a,d); nz(c,d);
      return result(ad() + " * " + bc + " = " + dist(c,d,ty) + " * " + ab);
    case "leibniz":
      return result(...eq(mul("3",d,ty),add(add(a,b,ty),c,ty),ty),
        "3 * (" + dist(e,a,ty) + " + " + dist(e,b,ty) + " + " + dist(e,c,ty) + ") = 9 * " + dist(e,d,ty) + " + " + ab + " + " + ac + " + " + bc);
    case "euler":
      distinct(d,e,f);
      return result(ad() + " = " + dist(b,d,ty), ad() + " = " + dist(c,d,ty),
        ...eq(mul("3",e,ty), add(add(a,b,ty),c,ty),ty), ...eq(sub(f,d,ty),mul("3",sub(e,d,ty),ty),ty));
    case "ninePoint": {
      // Double the midpoint coordinates. For each foot clear the nonzero
      // squared side length in the orthogonal projection before squaring.
      const claims = [ad() + " = " + dist(b,d,ty), ad() + " = " + dist(c,d,ty),
        ...eq(e,sub(add(add(a,b,ty),c,ty),mul("2",d,ty),ty),ty), ...midpoint(d,e,f,ty)];
      for (const [p,q,r] of [[a,b,c],[b,c,a],[c,a,b]] as const) {
        const axis = sub(r,q,ty), den = norm(axis,ty), num = dot(sub(p,q,ty),axis,ty);
        nonzero(den);
        const scaled = add(mul(den,sub(q,f,ty),ty),mul(num,axis,ty),ty);
        claims.push(dist(add(q,r,ty),mul("2",f,ty),ty) + " = " + ad(),
          dist(add(p,e,ty),mul("2",f,ty),ty) + " = " + ad(),
          "4 * " + norm(scaled,ty) + " = " + den + "^2 * " + ad());
      }
      return result(...claims);
    }
    case "stewart": case "ceva": case "menelaus": {
      const split = (p: XY, q: XY, h: XY) => {
        const axis = sub(q,p,ty);
        const m = dot(sub(h,p,ty),axis,ty), n = dot(sub(q,h,ty),axis,ty);
        nonzero(m); nonzero(n);
        return {m,n,on: area(p,q,h,ty) + " = " + zero};
      };
      const x = split(b,c,d);
      if (kind === "stewart")
        return result(x.on, ac + " * " + x.m + " + " + ab + " * " + x.n + " = " + bc + " * " + ad() + " + " + x.m + " * " + x.n);
      const y = split(c,a,e), z = split(a,b,f);
      const incidence = kind === "ceva" ? concurrent(a,d,b,e,c,f) : area(d,e,f,ty) + " = " + zero;
      return result(x.on, y.on, z.on, incidence,
        [x.m,y.m,z.m].join(" * ") + (kind === "ceva" ? " = " : " = -") + [x.n,y.n,z.n].join(" * "));
    }
  }
  triangle(d,e,f);
  const de = dist(d,e,ty), df = dist(d,f,ty), ef = dist(e,f,ty);
  switch (kind) {
    case "angle": {
      const p = sub(a,b,ty), q = sub(c,b,ty), r = sub(d,e,ty), s = sub(f,e,ty);
      return result(det(p,q,ty) + " * " + dot(r,s,ty) + " = " + dot(p,q,ty) + " * " + det(r,s,ty));
    }
    case "equalArea": return result(area(a,b,c,ty) + "^2 = " + area(d,e,f,ty) + "^2");
    case "similar": return result(ab + " * " + df + " = " + ac + " * " + de, ab + " * " + ef + " = " + bc + " * " + de);
    case "congruent": return result(ab + " = " + de, ac + " = " + df, bc + " = " + ef);
  }
}
