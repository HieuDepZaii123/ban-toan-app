import {alphabet, offsets, type Shape} from "./construction.ts";
import type {FigureLink} from "./linkedFigures.ts";
import {integers} from "./quadrilateral.ts";
import {BoardError, prepareBoard, type BoardRequest, type LeanScope} from "./boardRequest.ts";
import {
  add, det, dist, dot, eq, geometry, isNonzeroNum, isZero, mul, norm, pair, simplify, sub, turn, type XY,
} from "./leanGeometry.ts";

export type Certificate = {scope: LeanScope; source: string; variables: Record<string,string>};
const ZERO = "(0 : R)";
const ONE = "(1 : R)";
const half = (a: XY, b: XY): XY => pair(i => simplify("((" + a[i] + " + " + b[i] + ") / 2)"));

// Similarity coordinates. Fixing two free anchors at (0,0) and (1,0) keeps
// every rational construction formula small enough for the kernel's grind
// normalizer. The change of variables is an invertible similarity over the
// rational function field, and every goal handled here is homogeneous in
// distances/determinants, so this proves the general construction.
class Construction {
  readonly parameters: string[] = [];
  readonly definitions: string[] = [];
  readonly hypotheses = new Set<string>();
  readonly points = new Map<string, XY>();
  readonly labels: Record<string,string> = {};
  private readonly lengths = new Map<string, string>();
  variable() {
    const name = "v" + this.parameters.length;
    this.parameters.push(name);
    return name;
  }
  bind(value: string) {
    const s = simplify(value);
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(s) || /^\(-?\d+ : R\)$/.test(s)) return s;
    const name = "t" + this.definitions.length;
    this.definitions.push(name + " = " + s);
    return name;
  }
  save(p: XY): XY { return pair(i => this.bind(p[i])); }
  need(p: string) {
    const s = simplify(p);
    if (isNonzeroNum(s)) return;
    if (isZero(s)) throw new BoardError("degenerate");
    this.hypotheses.add(s + " ≠ " + ZERO);
  }
  assume(p: string) {
    const at = p.indexOf(" = ");
    const left = simplify(p.slice(0, at)), right = simplify(p.slice(at + 3));
    if (left !== right) this.hypotheses.add(left + " = " + right);
  }
  // One length variable per segment, shared by every construction that uses
  // it. A free sign per construction would let Ceva pick inconsistent
  // branches; sharing makes the directed ratios telescope.
  sideLength(x: string, y: string, px: XY, py: XY) {
    const key = x < y ? x + "|" + y : y + "|" + x;
    const old = this.lengths.get(key);
    if (old) return old;
    const v = this.variable();
    this.assume(v + "^2 = " + norm(sub(py, px)));
    this.need(v);
    this.lengths.set(key, v);
    return v;
  }
  put(name: string, p: XY) {
    this.points.set(name, pair(i => simplify(p[i])));
    this.labels[p.join(", ")] = name;
  }
  get(name: string) {
    const p = this.points.get(name);
    if (!p) throw new BoardError("incomplete");
    return p;
  }

  private explicitRegular(n: number, a: XY, u: XY, want: (key: string) => boolean,
    emit: (key: string, saved: XY) => void): boolean {
    if (![3,4,5,6,8].includes(n)) return false;
    const tu = turn(u);
    const at = (uc: string, vc: string): XY =>
      add(a, pair(i => simplify("(" + uc + " * " + u[i] + " + " + vc + " * " + tu[i] + ")")));
    const putKey = (key: string, uc: string, vc: string) => {
      if (want(key)) emit(key, this.save(at(uc, vc)));
    };
    if (n === 4) {
      putKey("C", "1", "1"); putKey("D", "0", "1"); putKey("O", "(1 / 2)", "(1 / 2)");
      return true;
    }
    if (n === 3) {
      const r = this.variable();
      this.assume(r + "^2 = 3");
      this.need(r);
      putKey("C", "(1 / 2)", "(" + r + " / 2)");
      putKey("O", "(1 / 2)", "(" + r + " / 6)");
      return true;
    }
    if (n === 6) {
      const r = this.variable();
      this.assume(r + "^2 = 3");
      this.need(r);
      const h = "(" + r + " / 2)";
      putKey("C", "(3 / 2)", h);
      putKey("D", "1", r);
      putKey("E", "0", r);
      putKey("F", "(-1 / 2)", h);
      putKey("O", "(1 / 2)", h);
      return true;
    }
    if (n === 8) {
      const r = this.variable();
      this.assume(r + "^2 = 2");
      this.need(r);
      const h = "(" + r + " / 2)";
      putKey("C", "(1 + " + h + ")", h);
      putKey("D", "(1 + " + h + ")", "(1 + " + h + ")");
      putKey("E", "1", "(1 + " + r + ")");
      putKey("F", "0", "(1 + " + r + ")");
      putKey("G", "(0 - " + h + ")", "(1 + " + h + ")");
      putKey("H", "(0 - " + h + ")", h);
      putKey("O", "(1 / 2)", "((1 + " + r + ") / 2)");
      return true;
    }
    // Regular pentagon: vertices lie in Q(phi, sin72, sin36).
    const phi = this.variable(), r = this.variable(), s = this.variable();
    this.assume(phi + "^2 = " + phi + " + 1");
    this.assume("4 * " + r + "^2 = 2 + " + phi);
    this.assume("4 * " + s + "^2 = 3 - " + phi);
    this.need(s);
    const c = "((" + phi + " - 1) / 2)";
    putKey("C", "(1 + " + c + ")", r);
    putKey("D", "(1 + " + c + " - " + phi + " / 2)", "(" + r + " + " + s + ")");
    putKey("E", "(1 + " + c + " - " + phi + ")", r);
    putKey("O", "(1 / 2)", "(" + phi + " / (4 * " + s + "))");
    return true;
  }

  process({shape, anchors, outputs, sides}: FigureLink, required: Set<string>) {
    const want = (key: string) => !!outputs[key] && required.has(outputs[key]!);
    const emit = (key: string, saved: XY) => {
      const name = outputs[key];
      if (name && required.has(name)) this.put(name, saved);
    };
    const emitSave = (key: string, p: XY) => { if (want(key)) emit(key, this.save(p)); };
    const [a,b,c,d] = anchors.map(n => this.get(n)) as [XY,XY,XY,XY];
    const u = sub(b,a);
    const tu = turn(u);
    const needU = () => this.need(norm(u));
    switch (shape) {
      case "mid": emitSave("M", half(a,b)); return;
      case "midline":
        needU();
        emitSave("M", half(a,b)); emitSave("N", half(a,c)); return;
      case "halfTurn": needU(); emitSave("Q", sub(mul("2",a), b)); return;
      case "parallel":
        needU(); this.need(det(u, sub(c,a)));
        emitSave("D", sub(c, u)); emitSave("O", half(a,c)); return;
      case "parallelLine":
        needU(); this.need(det(u, sub(c,a)));
        emitSave("D", add(c, u)); return;
      case "centroid": {
        needU(); this.need(det(u, sub(c,a)));
        emitSave("M", half(b,c)); emitSave("N", half(c,a)); emitSave("P", half(a,b));
        if (want("G")) {
          const sum = add(add(a,b),c);
          emitSave("G", pair(i => simplify("(" + sum[i] + " / 3)")));
        }
        return;
      }
      case "perp": case "mirror": {
        needU();
        const w = sub(c,a);
        this.need(det(u,w));
        const t = this.bind("(" + dot(w,u) + " / " + norm(u) + ")");
        const h = add(a, mul(t,u));
        const needH = want("H") || (shape === "mirror" && want("Q"));
        const hs = needH ? this.save(h) : h;
        if (want("H")) emit("H", hs);
        if (shape === "mirror" && want("Q")) emitSave("Q", sub(mul("2",hs), c));
        return;
      }
      case "mediatrix": {
        needU();
        const m = half(a,b);
        const needM = want("M") || want("P");
        const ms = needM ? this.save(m) : m;
        if (want("M")) emit("M", ms);
        if (want("P")) emitSave("P", sub(ms, tu));
        return;
      }
      case "intersect": {
        needU();
        const v = sub(d,c);
        const den = det(u,v);
        this.need(den);
        const t = this.bind("(" + det(sub(c,a),v) + " / " + den + ")");
        emitSave("P", add(a, mul(t,u)));
        return;
      }
      case "centers": {
        needU();
        const v = sub(c,a);
        const detv = det(u,v);
        this.need(detv);
        this.need("2 * " + detv);
        const nU = norm(u), nV = norm(v);
        const denom = "(2 * " + detv + ")";
        const rel: XY = [
          "((" + nU + " * " + v[1] + " - " + nV + " * " + u[1] + ") / " + denom + ")",
          "((" + nV + " * " + u[0] + " - " + nU + " * " + v[0] + ") / " + denom + ")",
        ];
        const sum = add(add(a,b),c);
        const needO = want("O") || want("H") || want("N");
        const os = needO ? this.save(add(a, rel)) : add(a, rel);
        if (want("O")) emit("O", os);
        if (want("G")) emitSave("G", pair(i => simplify("(" + sum[i] + " / 3)")));
        if (want("H")) emitSave("H", sub(sum, mul("2",os)));
        if (want("N")) emitSave("N", pair(i => simplify("((" + sum[i] + " - " + os[i] + ") / 2)")));
        return;
      }
      case "invert": case "tangents": {
        needU();
        const v = sub(c,a);
        const nV = norm(v);
        this.need(nV);
        const q = this.bind("(" + norm(u) + " / " + nV + ")");
        if (shape === "invert") {
          emitSave("Q", add(a, mul(q,v)));
          return;
        }
        const r = this.variable();
        this.assume(r + "^2 = " + q + " * (1 - " + q + ")");
        this.need(r);
        const h = add(a, mul(q,v));
        const needH = want("H") || want("T") || want("U");
        const hs = needH ? this.save(h) : h;
        if (want("H")) emit("H", hs);
        if (want("T")) emitSave("T", add(hs, mul(r, turn(v))));
        if (want("U")) emitSave("U", sub(hs, mul(r, turn(v))));
        return;
      }
      case "bisect": {
        // Anchors are [B, A, C]: D is the foot from A on BC. Length variables
        // are shared per side, so the directed ratio BD/DC = AB/AC holds on
        // either sign branch and Ceva's product telescopes to 1.
        const la = this.sideLength(anchors[0]!, anchors[1]!, a, b);
        const lb = this.sideLength(anchors[1]!, anchors[2]!, b, c);
        needU();
        this.need(norm(sub(b,c)));
        this.need(det(u, sub(c,a)));
        this.need("(" + la + " + " + lb + ")");
        emitSave("D", pair(i => simplify("((" + lb + " * " + a[i] + " + " + la + " * " + c[i] + ") / (" + la + " + " + lb + "))")));
        return;
      }
      case "lineCircle": {
        needU();
        const nU = norm(u);
        const R = sub(d,c);
        const R2 = norm(R);
        this.need(R2);
        const tp = this.bind("(" + dot(sub(c,a),u) + " / " + nU + ")");
        const F = add(a, mul(tp,u));
        const needF = want("P") || want("Q");
        const fs = needF ? this.save(F) : F;
        const k = this.variable();
        this.assume(k + "^2 * " + nU + " = " + R2 + " - " + norm(sub(c, fs)));
        if (want("P") && want("Q")) this.need(k);
        if (want("P")) emitSave("P", sub(fs, mul(k,u)));
        if (want("Q")) emitSave("Q", add(fs, mul(k,u)));
        return;
      }
      case "circleCircle": {
        needU();
        const v = sub(c,a);
        const D2 = norm(v);
        const r1 = norm(u), r2 = norm(sub(d,c));
        this.need(norm(sub(d,c)));
        this.need(D2);
        this.need("2 * " + D2);
        const h = this.bind("((" + D2 + " + " + r1 + " - " + r2 + ") / (2 * " + D2 + "))");
        const F = add(a, mul(h,v));
        const needF = want("P") || want("Q");
        const fs = needF ? this.save(F) : F;
        const k = this.variable();
        this.assume(k + "^2 * " + D2 + " = " + r1 + " - " + h + "^2 * " + D2);
        if (want("P") && want("Q")) this.need(k);
        const off = mul(k, turn(v));
        if (want("P")) emitSave("P", add(fs, off));
        if (want("Q")) emitSave("Q", sub(fs, off));
        return;
      }
      case "equilateral": {
        needU();
        const r = this.variable();
        this.assume(r + "^2 = 3");
        this.need(r);
        emitSave("M", half(a,b));
        emitSave("C", half(add(a, mul(r, tu)), b));
        return;
      }
      case "pentagon": case "hexagon": case "octagon": case "regular": {
        const n = shape === "regular" ? sides : shape === "pentagon" ? 5 : shape === "hexagon" ? 6 : 8;
        needU();
        if (this.explicitRegular(n, a, u, want, emit)) return;
        // Fallback for general n: introduce the vertices as variables linked
        // by equal radii, equal consecutive chords and opposite midpoints.
        const givenVar = (key: string): XY => {
          const p: XY = [this.variable(), this.variable()];
          const name = outputs[key];
          if (name && required.has(name)) this.put(name, p);
          return p;
        };
        let o: XY | undefined;
        if (want("O")) { o = givenVar("O"); this.assume(dist(o,a) + " = " + dist(o,b)); }
        const vs = new Map<number, XY>([[0,a],[1,b]]);
        for (let i = 2; i < n; i++) {
          const key = alphabet[i]!;
          if (!want(key)) continue;
          const p = givenVar(key);
          vs.set(i,p);
        }
        o ??= [this.variable(), this.variable()];
        for (const [,p] of vs) this.assume(dist(o,p) + " = " + dist(o,a));
        for (const [i,p] of vs) {
          const next = vs.get((i+1)%n);
          if (i && next) this.assume(dist(p,next) + " = " + norm(u));
          const opposite = vs.get(i+n/2);
          if (opposite) this.assume(...eq(add(p,opposite), mul("2",o)));
        }
        return;
      }
    }
    needU();
    const table = offsets[shape as Shape];
    if (!table) throw new BoardError("incomplete");
    const lin = (i: number, j: number, p: XY): XY => {
      const sc = (n: number, q: XY): XY => n === 0 ? [ZERO, ZERO] : n === 1 ? q : n === -1 ? pair(k => simplify("(-" + q[k] + ")")) : mul(String(n), q);
      return add(sc(i,u), sc(j,tu));
    };
    for (const [key,[i,j,k]] of Object.entries(table)) {
      if (!want(key)) continue;
      const v = lin(i,j,u);
      emitSave(key, add(a, pair(idx => simplify("(" + v[idx] + " / " + k + ")"))));
    }
  }
}

const finish = "\n#print axioms boardGoal\n";
export function boardSource(request: BoardRequest): Certificate {
  const {kind,path,links,roots} = prepareBoard(request);
  if (!links.length) {
    const ints = integers(path.flatMap(p => [p.x,p.y]));
    const coords = path.map((_,j) => pair(i => "(" + ints[2*j+i] + " : Int)"));
    const {domain, claims} = geometry(kind, coords, true);
    const goal = [...domain,...claims].join(" ∧\n  ");
    return {scope:"snapshot", variables:{},
      source: "theorem boardGoal :\n  " + goal + " := by decide +kernel" + finish};
  }
  // Ptolemy needs the convex order of the four points; an unordered field
  // admits crossing orders where the other product is the sum. Only the
  // exact-coordinate snapshot path can check that order condition.
  if (kind === "ptolemy") throw new BoardError("unsupported");
  const model = new Construction();
  const required = new Set([...path.map(p => p.name), ...links.flatMap(link => link.anchors)]);
  const frame = roots.length >= 2 ? roots.slice(0,2) : [];
  if (frame.length === 2) {
    model.put(frame[0]!, [ZERO, ZERO]);
    model.put(frame[1]!, [ONE, ZERO]);
  }
  for (const name of roots) {
    if (frame.includes(name)) continue;
    const p: XY = [model.variable(), model.variable()];
    model.put(name, p);
  }
  for (const link of links) model.process(link, required);
  const {domain, claims} = geometry(kind, path.map(p => model.get(p.name)));
  // Bound construction values are passed as fresh variables constrained by
  // their defining equations instead of `let` bindings. The equations are
  // equivalent to the definitions (field division is total), and `grind`
  // handles them far faster than reducing a large let-chain with `dsimp`.
  const hypotheses = [...new Set([...model.definitions, ...model.hypotheses, ...domain])];
  const assumptions = hypotheses.map(s => s + " →\n  ").join("");
  const names = hypotheses.map((_,i) => "h" + i);
  const intro = names.length ? "intro " + names.join(" ") + "\n  " : "";
  const allParams = [...model.parameters, ...model.definitions.map((_,i) => "t" + i)];
  const parametrized = allParams.length ? "\n  (" + allParams.join(" ") + " : R)" : "";
  const source = "open Lean.Grind\nset_option maxHeartbeats 1000000\n" +
    "set_option linter.unusedVariables false\n" +
    "theorem boardGoal {R : Type} [Field R] [IsCharP R 0]" +
    parametrized + " :\n  " + assumptions + claims.join(" ∧\n  ") +
    " := by\n  " + intro + "grind" + finish;
  if (source.length > 32000 || hypotheses.length > 160 || model.definitions.length > 256)
    throw new BoardError("complex");
  return {scope:"construction", source, variables: model.labels};
}
