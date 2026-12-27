import {alphabet, offsets, type Shape} from "./construction.ts";
import type {FigureLink} from "./linkedFigures.ts";
import {integers} from "./quadrilateral.ts";
import {circleCertificate} from "./leanCircle.ts";
import {BoardError, prepareBoard, type BoardRequest, type LeanScope} from "./boardRequest.ts";
import {
  add, det, dist, dot, geometry, isNonzeroNum, isZero, mul, norm, pair, simplify, sub, turn, type XY,
} from "./leanGeometry.ts";

export type Certificate = {scope: LeanScope; source: string; variables: Record<string,string>; construction?: string};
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
  readonly nonzero = new Set<string>();
  readonly altitudeEquations = new Set<string>();
  readonly divisionEquations = new Set<string>();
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
  fresh(): XY { return [this.variable(), this.variable()]; }
  pointEq(p: XY, q: XY, group?: Set<string>) {
    for (const i of [0, 1] as const) this.assume(p[i] + " = " + q[i], group);
  }
  save(p: XY): XY { return pair(i => this.bind(p[i])); }
  need(p: string, group?: Set<string>) {
    const s = simplify(p);
    if (isNonzeroNum(s)) return;
    if (isZero(s)) throw new BoardError("degenerate");
    this.nonzero.add(s + " ≠ " + ZERO);
    group?.add(s + " ≠ " + ZERO);
  }
  assume(p: string, group?: Set<string>) {
    const at = p.indexOf(" = ");
    const left = simplify(p.slice(0, at)), right = simplify(p.slice(at + 3));
    if (left === right) return;
    this.hypotheses.add(left + " = " + right);
    group?.add(left + " = " + right);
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
        this.need(det(u, sub(c,a)));
        const wantH = want("H"), wantQ = shape === "mirror" && want("Q");
        if (!wantH && !wantQ) return;
        // H is the foot: on AB and CH perpendicular to AB. These linear
        // conditions avoid dividing by |AB|^2 in every later goal.
        const h = this.fresh();
        this.assume(det(u, sub(h,a)) + " = " + ZERO);
        this.assume(dot(sub(c,h), u) + " = " + ZERO, this.altitudeEquations);
        if (wantH) emit("H", h);
        if (wantQ) {
          const q = this.fresh();
          this.pointEq(add(q, c), mul("2", h));
          emit("Q", q);
        }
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
        this.need(det(u,v));
        if (!want("P")) return;
        const p = this.fresh();
        this.assume(det(u, sub(p,a)) + " = " + ZERO);
        this.assume(det(v, sub(p,c)) + " = " + ZERO);
        emit("P", p);
        return;
      }
      case "centers": {
        needU();
        const v = sub(c,a);
        this.need(det(u,v));
        this.need(norm(v));
        const sum = add(add(a,b),c);
        const needO = want("O") || want("H") || want("N");
        let o: XY | undefined;
        if (needO) {
          o = this.fresh();
          // 2 O·(B-A) = |B|^2 - |A|^2, likewise for C. Linear in O.
          this.assume(dot(mul("2", o), u) + " = " + norm(b) + " - " + norm(a));
          this.assume(dot(mul("2", o), v) + " = " + norm(c) + " - " + norm(a));
          if (want("O")) emit("O", o);
        }
        if (want("G")) {
          const g = this.fresh();
          this.pointEq(mul("3", g), sum);
          emit("G", g);
        }
        if (want("H")) {
          const h = this.fresh();
          this.pointEq(add(h, mul("2", o!)), sum);
          emit("H", h);
        }
        if (want("N")) {
          const n = this.fresh();
          this.pointEq(add(mul("2", n), o!), sum);
          emit("N", n);
        }
        return;
      }
      case "invert": {
        needU();
        const v = sub(c,a);
        this.need(norm(v));
        if (!want("Q")) return;
        const q = this.fresh();
        // Q on ray AC with AQ·AC = AB^2: no square root or division.
        this.assume(det(v, sub(q,a)) + " = " + ZERO);
        this.assume(dot(sub(q,a), v) + " = " + norm(u));
        emit("Q", q);
        return;
      }
      case "tangents": {
        needU();
        const v = sub(c,a);
        const nV = norm(v);
        this.need(nV);
        const q = this.bind("(" + norm(u) + " / " + nV + ")");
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
        // Anchors are [B, A, C]: D is on BC with BD/DC = AB/AC. Shared side
        // length variables make the directed ratios telescope in Ceva, and
        // the linear equation (AB+AC) D = AC B + AB C avoids all division.
        const la = this.sideLength(anchors[0]!, anchors[1]!, a, b);
        const lb = this.sideLength(anchors[1]!, anchors[2]!, b, c);
        needU();
        this.need(norm(sub(b,c)));
        this.need(det(u, sub(c,a)));
        this.need("(" + la + " + " + lb + ")", this.divisionEquations);
        if (!want("D")) return;
        const dp = this.fresh();
        this.pointEq(mul("(" + la + " + " + lb + ")", dp), add(mul(lb, a), mul(la, c)), this.divisionEquations);
        // Redundant ratio equation (BD/DC = AB/AC) in polynomial form. It is
        // implied by the equation above, and lets `grind` finish Ceva's
        // product without expanding high-degree rational expressions.
        const axis = sub(c, a);
        this.assume(dot(sub(dp, a), axis) + " * " + lb + " = " + dot(sub(c, dp), axis) + " * " + la);
        emit("D", dp);
        return;
      }
      case "lineCircle": {
        needU();
        const R = sub(d,c);
        const R2 = norm(R);
        this.need(R2);
        const meet = (p: XY) => {
          this.assume(det(u, sub(p,a)) + " = " + ZERO);
          this.assume(dist(p,c) + " = " + R2);
        };
        let p: XY | undefined, q: XY | undefined;
        if (want("P")) { p = this.fresh(); meet(p); emit("P", p); }
        if (want("Q")) { q = this.fresh(); meet(q); emit("Q", q); }
        if (want("P") && want("Q")) this.need(dist(p!, q!));
        return;
      }
      case "circleCircle": {
        needU();
        const v = sub(c,a);
        const r1 = norm(u), r2 = norm(sub(d,c));
        this.need(r2);
        this.need(norm(v));
        const meet = (p: XY) => {
          this.assume(dist(p,a) + " = " + r1);
          this.assume(dist(p,c) + " = " + r2);
        };
        let p: XY | undefined, q: XY | undefined;
        if (want("P")) { p = this.fresh(); meet(p); emit("P", p); }
        if (want("Q")) { q = this.fresh(); meet(q); emit("Q", q); }
        if (want("P") && want("Q")) this.need(dist(p!, q!));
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
          if (opposite) this.pointEq(add(p, opposite), mul("2", o));
        }
        return;
      }
    }
    needU();
    const table = offsets[shape as Shape];
    if (!table) throw new BoardError("incomplete");
    const lin = (i: number, j: number): XY => {
      const sc = (n: number, q: XY): XY => n === 0 ? [ZERO, ZERO] : n === 1 ? q : n === -1 ? pair(k => simplify("(-" + q[k] + ")")) : mul(String(n), q);
      return add(sc(i,u), sc(j,tu));
    };
    for (const [key,[i,j,k]] of Object.entries(table)) {
      if (!want(key)) continue;
      const v = lin(i,j);
      emitSave(key, add(a, pair(idx => simplify("(" + v[idx] + " / " + k + ")"))));
    }
  }
}

const finish = "\n#print axioms boardGoal\n";
type Prepared = ReturnType<typeof prepareBoard>;

// Exact-coordinate certificate: every coordinate is scaled by a common power
// of ten, and the claim is decided by the kernel over Int. This is a check of
// the listed coordinates, never a proof about the construction.
export function snapshotSource(request: BoardRequest): Certificate {
  return snapshotCertificate(prepareBoard(request));
}

function snapshotCertificate({kind, path}: Prepared): Certificate {
  const ints = integers(path.flatMap(p => [p.x, p.y]));
  if (ints.some(v => (v < 0n ? -v : v) > 10n ** 18n)) throw new BoardError("complex");
  // Leave the integer arithmetic to Lean, including the sign checks.
  const bindings = ints.map((v,i) => "let p" + i + " : Int := " + v + "\n  ").join("");
  const coords = path.map((_,j) => pair(i => "p" + (2*j+i)));
  const {domain, claims} = geometry(kind, coords, true);
  const goal = [...domain, ...claims].join(" ∧\n  ");
  const source = "theorem boardGoal :\n  " + bindings + goal + " := by decide +kernel" + finish;
  if (source.length > 32000) throw new BoardError("complex");
  return {scope:"snapshot", source, variables:{}};
}

function constructionSource(board: Prepared): Certificate {
  const {kind,path,links,roots,frame} = board;
  const circle = circleCertificate(board);
  if (circle) return circle;
  // The generic field encoding cannot prove the positive branch.
  if (kind === "ptolemy") throw new BoardError("unsupported");
  const model = new Construction();
  const required = new Set([...path.map(p => p.name), ...links.flatMap(link => link.anchors)]);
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
  const hypotheses = [...new Set([...model.definitions, ...model.hypotheses, ...model.nonzero, ...domain])];
  const assumptions = hypotheses.map(s => s + " →\n  ").join("");
  const names = hypotheses.map((_,i) => "h" + i);
  const intro = names.length ? "intro " + names.join(" ") + "\n  " : "";
  // Preserve all domain conditions in the statement. For these goals the
  // projection or division equations suffice, and searching the redundant
  // polynomial relations can exhaust the solver budget.
  const focus = kind === "concurrent" && links.every(l => l.shape === "perp") ? model.altitudeEquations
    : ["ceva","stewart","concurrent"].includes(kind) && links.every(l => l.shape === "bisect")
      ? model.divisionEquations : undefined;
  // The nine-point goal is a conjunction of polynomial identities. Its
  // nondegeneracy conditions are not needed and only add case splits to
  // `grind`; keep construction-side assumptions that may be required.
  const domainSet = new Set(domain);
  const unused = kind === "ninePoint"
    ? names.filter((_,i) => domainSet.has(hypotheses[i]!))
    : focus?.size ? names.filter((_,i) => !focus.has(hypotheses[i]!)) : [];
  const clear = unused.length ? "clear " + unused.join(" ") + "\n  " : "";
  const tactic = kind === "ninePoint" ? "grind (splits := 16)" : "grind";
  const allParams = [...model.parameters, ...model.definitions.map((_,i) => "t" + i)];
  const parametrized = allParams.length ? "\n  (" + allParams.join(" ") + " : R)" : "";
  const source = "open Lean.Grind\nset_option maxHeartbeats 1000000\n" +
    "set_option linter.unusedVariables false\n" +
    "theorem boardGoal {R : Type} [Field R] [IsCharP R 0]" +
    parametrized + " :\n  " + assumptions + claims.join(" ∧\n  ") +
    " := by\n  " + intro + clear + tactic + finish;
  if (source.length > 32000 || hypotheses.length > 160 || model.definitions.length > 256)
    throw new BoardError("complex");
  return {scope:"construction", source, variables: model.labels};
}

// Preferred certificate first. For linked boards whose general construction
// certificate is known to exceed the core solver's budget, the exact
// coordinate snapshot is offered as a sound (but only numerical) fallback.
export function boardSources(request: BoardRequest): Certificate[] {
  const board = prepareBoard(request);
  if (!board.links.length) return [snapshotCertificate(board)];
  let general: Certificate;
  try {
    general = constructionSource(board);
    // Identify only the validated operations used by the goal. Renaming points
    // or dragging an anchor must not invalidate an otherwise identical proof.
    general.construction = board.links.map(({shape, sides}) =>
      shape === "regular" ? shape + ":" + sides : shape).join("/");
  } catch (error) {
    if (!(error instanceof BoardError) || (error.issue !== "complex" && error.issue !== "unsupported")) throw error;
    return [snapshotCertificate(board)];
  }
  try {
    return [general, snapshotCertificate(board)];
  } catch (error) {
    if (!(error instanceof BoardError) || error.issue !== "complex") throw error;
    return [general];
  }
}

// Single-certificate API for tests and static catalog generation.
export function boardSource(request: BoardRequest): Certificate {
  const [first] = boardSources(request);
  return first!;
}
