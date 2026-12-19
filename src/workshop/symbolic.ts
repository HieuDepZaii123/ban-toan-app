import { extended, goalSizes, newGoals, type NewGoal } from "./theoremGoals.ts";
import { offsets, type Shape } from "./construction.ts";
import type { FigureLink } from "./linkedFigures.ts";

// Sparse polynomials over Z[√2, √3, √5] with triangular-set pseudo-division.
// Monomials are sorted space-separated factor names ("#2", "#3", "#5" sort before variables).
export type Poly = Map<string, bigint>;
type H = { x: Poly; y: Poly; w: Poly };
type Constraint = { v: string; eq: Poly };

const empty: Poly = new Map();
const constant = (n: number | bigint): Poly => {
  const b = BigInt(n);
  return b === 0n ? new Map() : new Map([["", b]]);
};
const variable = (name: string): Poly => new Map([[name, 1n]]);
const one = constant(1);
const r2 = variable("#2");
const r3 = variable("#3");
const r5 = variable("#5");
const limit = new Error("Expansion limit");

function term(p: Poly, key: string, coefficient: bigint) {
  if (coefficient === 0n) return;
  const v = (p.get(key) ?? 0n) + coefficient;
  if (v === 0n) p.delete(key);
  else p.set(key, v);
  if (p.size > 4000 || key.length > 320 || v >> 16384n > 0n || v >> 16384n < -1n) throw limit;
}

function add(a: Poly, b: Poly, sign = 1n): Poly {
  const p = new Map(a);
  for (const [key, v] of b) term(p, key, v * sign);
  return p;
}

const sub = (a: Poly, b: Poly) => add(a, b, -1n);

function mul(a: Poly, b: Poly): Poly {
  if (!a.size || !b.size) return new Map();
  if (a === one) return b;
  if (b === one) return a;
  if (a.size * b.size > 80000) throw limit;
  const p: Poly = new Map();
  for (const [x, u] of a) {
    for (const [y, v] of b) {
      if (!x || !y) {
        term(p, x || y, u * v);
        continue;
      }
      const factors = (x + " " + y).split(" ").sort();
      let scale = 1n;
      for (let i = 0; i + 1 < factors.length; ) {
        const f = factors[i]!;
        if (f[0] === "#" && f === factors[i + 1]) {
          scale *= BigInt(f.slice(1));
          factors.splice(i, 2);
        } else {
          i++;
        }
      }
      term(p, factors.join(" "), u * v * scale);
    }
  }
  return p;
}

function gcdBig(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function polyContent(p: Poly): bigint {
  let g = 0n;
  for (const v of p.values()) {
    g = g === 0n ? (v < 0n ? -v : v) : gcdBig(g, v);
    if (g === 1n) return 1n;
  }
  return g;
}

function scalePoly(p: Poly, factor: bigint): Poly {
  if (factor === 1n) return p;
  const out: Poly = new Map();
  for (const [k, v] of p) out.set(k, v / factor);
  return out;
}

function leadSign(p: Poly): bigint {
  let bestKey: string | null = null;
  let bestVal = 1n;
  for (const [k, v] of p) {
    if (bestKey === null || k < bestKey) {
      bestKey = k;
      bestVal = v;
    }
  }
  return bestVal < 0n ? -1n : 1n;
}

function commonFactorCounts(polys: Poly[]): Map<string, number> | null {
  let common: Map<string, number> | null = null;
  for (const p of polys) {
    for (const k of p.keys()) {
      const counts = new Map<string, number>();
      if (k) {
        for (const f of k.split(" ")) {
          if (f[0] !== "#") counts.set(f, (counts.get(f) ?? 0) + 1);
        }
      }
      if (!common) {
        common = counts;
      } else {
        for (const [f, c] of common) {
          const next = counts.get(f) ?? 0;
          if (next === 0) common.delete(f);
          else if (next < c) common.set(f, next);
        }
      }
      if (common.size === 0) return null;
    }
  }
  return common && common.size > 0 ? common : null;
}

function stripFactors(p: Poly, common: Map<string, number>): Poly {
  const out: Poly = new Map();
  for (const [k, v] of p) {
    const parts = k ? k.split(" ") : [];
    const rem: string[] = [];
    const drop = new Map(common);
    for (const f of parts) {
      const left = drop.get(f) ?? 0;
      if (left > 0) drop.set(f, left - 1);
      else rem.push(f);
    }
    out.set(rem.join(" "), v);
  }
  return out;
}

function normalizeH(h: H): H {
  if (!h.x.size && !h.y.size) return h.w.size ? { x: empty, y: empty, w: one } : h;
  let g = gcdBig(gcdBig(polyContent(h.x), polyContent(h.y)), polyContent(h.w));
  if (g === 0n) g = 1n;
  const s = h.w.size ? leadSign(h.w) : 1n;
  const divisor = g * s;
  let x = scalePoly(h.x, divisor);
  let y = scalePoly(h.y, divisor);
  let w = scalePoly(h.w, divisor);
  const common = commonFactorCounts([x, y, w]);
  if (common) {
    x = stripFactors(x, common);
    y = stripFactors(y, common);
    w = stripFactors(w, common);
  }
  return { x, y, w };
}

const originPt: H = { x: empty, y: empty, w: one };
const free = (name: string): H => ({ x: variable("x" + name), y: variable("y" + name), w: one });
const det = (a: H, b: H) => sub(mul(a.x, b.y), mul(a.y, b.x));
const dot = (a: H, b: H) => add(mul(a.x, b.x), mul(a.y, b.y));
const norm2 = (a: H) => dot(a, a);
const turn = (a: H): H => ({ x: a.y, y: sub(empty, a.x), w: a.w });
const times = (a: H, n: Poly, d = one): H => normalizeH({ x: mul(a.x, n), y: mul(a.y, n), w: mul(a.w, d) });
const plus = (a: H, b: H, op = add): H =>
  normalizeH(
    a.w === b.w
      ? { x: op(a.x, b.x), y: op(a.y, b.y), w: a.w }
      : { x: op(mul(a.x, b.w), mul(b.x, a.w)), y: op(mul(a.y, b.w), mul(b.y, a.w)), w: mul(a.w, b.w) },
  );
const vector = (a: H, b: H) => plus(b, a, sub);
const mid = (a: H, b: H) => times(plus(a, b), one, constant(2));
const cross = (a: H, b: H): H =>
  normalizeH({
    x: sub(mul(a.y, b.w), mul(a.w, b.y)),
    y: sub(mul(a.w, b.x), mul(a.x, b.w)),
    w: det(a, b),
  });

function splitVar(p: Poly, v: string): { deg: number; coeffs: Poly[] } {
  let deg = -1;
  const buckets = new Map<number, Poly>();
  for (const [k, c] of p) {
    let count = 0;
    let remKey = "";
    if (k) {
      const parts = k.split(" ");
      const rem: string[] = [];
      for (const f of parts) {
        if (f === v) count++;
        else rem.push(f);
      }
      remKey = rem.join(" ");
    }
    if (count > deg) deg = count;
    let bucket = buckets.get(count);
    if (!bucket) {
      bucket = new Map();
      buckets.set(count, bucket);
    }
    term(bucket, remKey, c);
  }
  const coeffs: Poly[] = [];
  for (let i = 0; i <= deg; i++) coeffs.push(buckets.get(i) ?? new Map());
  return { deg, coeffs };
}

function varPower(v: string, d: number): Poly {
  if (d <= 0) return one;
  return new Map([[Array(d).fill(v).join(" "), 1n]]);
}

function pseudoReduceOne(p: Poly, v: string, eq: Poly): Poly {
  if (!p.size || !eq.size) return p;
  const { deg: m, coeffs: eqC } = splitVar(eq, v);
  if (m <= 0) return p;
  const lcEq = eqC[m]!;
  let cur = p;
  for (let guard = 0; guard < 16 && cur.size; guard++) {
    const { deg: d, coeffs: pC } = splitVar(cur, v);
    if (d < m) break;
    const lcP = pC[d]!;
    const shift = mul(mul(lcP, varPower(v, d - m)), eq);
    cur = sub(mul(cur, lcEq), shift);
    const content = polyContent(cur);
    if (content > 1n) cur = scalePoly(cur, content);
  }
  return cur;
}

function pseudoReduce(p: Poly, constraints: Constraint[]): Poly {
  let cur = p;
  for (let i = constraints.length - 1; i >= 0 && cur.size; i--) {
    const { v, eq } = constraints[i]!;
    cur = pseudoReduceOne(cur, v, eq);
  }
  return cur;
}

export const relations = {
  parallel: ["Hai đường song song", "Parallel lines"],
  perpendicular: ["Hai đường vuông góc", "Perpendicular lines"],
  equal: ["Hai đoạn bằng nhau", "Equal lengths"],
  half: ["Đoạn đầu bằng nửa đoạn sau", "First segment half as long"],
  collinear: ["Ba điểm thẳng hàng", "Three collinear points"],
  midpoint: ["Điểm thứ ba là trung điểm", "Third point is the midpoint"],
  circle: ["Điểm thuộc đường tròn", "Point on a circle"],
  cyclic: ["Bốn điểm đồng viên", "Four concyclic points"],
  ...newGoals,
} as const;
export type Relation = keyof typeof relations;
export const arity = (kind: Relation) =>
  extended(kind) ? goalSizes[kind] : kind === "midpoint" || kind === "collinear" || kind === "circle" ? 3 : 4;

type RegularSpec = Record<string, [Poly, Poly, Poly]>;

function regularTable(n: number): RegularSpec | null {
  if (n === 6) {
    return {
      C: [constant(3), r3, constant(2)],
      D: [constant(2), mul(constant(2), r3), constant(2)],
      E: [empty, mul(constant(2), r3), constant(2)],
      F: [constant(-1), r3, constant(2)],
      O: [constant(1), r3, constant(2)],
    };
  }
  if (n === 8) {
    const twoPlusR2 = add(constant(2), r2);
    const twoPlus2R2 = add(constant(2), mul(constant(2), r2));
    return {
      C: [twoPlusR2, r2, constant(2)],
      D: [twoPlusR2, twoPlusR2, constant(2)],
      E: [constant(2), twoPlus2R2, constant(2)],
      F: [empty, twoPlus2R2, constant(2)],
      G: [sub(empty, r2), twoPlusR2, constant(2)],
      H: [sub(empty, r2), r2, constant(2)],
      O: [constant(1), add(one, r2), constant(2)],
    };
  }
  if (n === 12) {
    // cos 30 = √3/2, sin 30 = 1/2, 1/(2 tan 15) = (2 + √3)/2
    const steps: Array<[Poly, Poly]> = [
      [constant(2), empty],
      [r3, one],
      [one, r3],
      [empty, constant(2)],
      [sub(empty, one), r3],
      [sub(empty, r3), one],
      [constant(-2), empty],
      [sub(empty, r3), sub(empty, one)],
      [sub(empty, one), sub(empty, r3)],
      [empty, constant(-2)],
      [one, sub(empty, r3)],
      [r3, sub(empty, one)],
    ];
    const spec: RegularSpec = {
      O: [constant(1), add(constant(2), r3), constant(2)],
    };
    const names = "ABCDEFGHJKLM";
    let ux = constant(2);
    let uy = empty;
    for (let i = 2; i < 12; i++) {
      const [dx, dy] = steps[i - 1]!;
      ux = add(ux, dx);
      uy = add(uy, dy);
      spec[names[i]!] = [ux, uy, constant(2)];
    }
    return spec;
  }
  return null;
}

type LinkState = {
  points: Record<string, [H, string]>;
  constraints: Constraint[];
  conditions: string[];
};

const sq = (p: Poly) => mul(p, p);

function evaluateLink(
  link: FigureLink,
  linkIndex: number,
  anchors: H[],
): LinkState | null {
  const [a, b, c, d] = anchors as [H, H, H, H];
  const [A, B, C, D] = link.anchors as [string, string, string, string];
  const u = vector(a, b);
  const ab = A + B;
  const middle = (p: H, q: H, i: string, j: string): [H, string] => [mid(p, q), "(" + i + " + " + j + ")/2"];
  const { shape } = link;

  if (shape === "invert" || shape === "tangents") {
    // Both squared lengths have the same denominator. The sign of the
    // square root only swaps the two contact points.
    const v = vector(a, c);
    const rSquared = mul(norm2(u), sq(v.w)), dSquared = mul(norm2(v), sq(u.w));
    const h = plus(a, times(v, rSquared, dSquared));
    const inverse: [H, string] = [h, `${A} + (${ab}²/${A}${C}²)·→${A}${C}`];
    if (shape === "invert") return {
      points: { Q: inverse }, constraints: [], conditions: [A + " ≠ " + B, A + " ≠ " + C],
    };
    const s = "tg" + linkIndex;
    const tau = variable(s);
    const shift = times(turn(v), tau, dSquared);
    const factor = `(${ab}·√(${A}${C}² − ${ab}²)/${A}${C}²)·R(→${A}${C})`;
    return {
      points: {
        T: [plus(h, shift), inverse[1] + " + " + factor],
        U: [plus(h, shift, sub), inverse[1] + " − " + factor],
        H: inverse,
      },
      constraints: [{v: s, eq: sub(sq(tau), mul(rSquared, sub(dSquared, rSquared)))}],
      conditions: [`${A}${C} > ${ab} > 0`],
    };
  }
  if (shape === "centers") {
    // The perpendicular bisector has normal (Q-P) and passes through the midpoint.
    const bisector = (p: H, q: H) => {
      const dir = vector(p, q), center = mid(p, q);
      return {x: mul(dir.x, center.w), y: mul(dir.y, center.w), w: sub(empty, dot(dir, center))};
    };
    const O = cross(bisector(a, b), bisector(a, c));
    if (!O.w.size) throw limit;
    const sum = plus(plus(a, b), c);
    const H = plus(sum, times(O, constant(2)), sub);
    const name = link.outputs.O ?? "O*";
    const hLabel = `${A} + ${B} + ${C} − 2${name}`;
    return {
      points: {
        O: [O, `O(△${A}${B}${C})`],
        G: [times(sum, one, constant(3)), `(${A} + ${B} + ${C})/3`],
        H: [H, hLabel],
        N: [mid(O, H), `(${A} + ${B} + ${C} − ${name})/2`],
      },
      constraints: [],
      conditions: [`[${A}${B}${C}] ≠ 0`],
    };
  }
  if (shape === "mid") {
    return { points: { M: middle(a, b, A, B) }, constraints: [], conditions: [] };
  }
  if (shape === "midline") {
    return {
      points: { M: middle(a, b, A, B), N: middle(a, c, A, C) },
      constraints: [],
      conditions: [A + ", " + B + ", " + C + " không thẳng hàng / non-collinear"],
    };
  }
  if (shape === "centroid") {
    return {
      points: {
        M: middle(b, c, B, C),
        N: middle(c, a, C, A),
        P: middle(a, b, A, B),
        G: [times(plus(plus(a, b), c), one, constant(3)), "(" + A + " + " + B + " + " + C + ")/3"],
      },
      constraints: [],
      conditions: [A + ", " + B + ", " + C + " không thẳng hàng / non-collinear"],
    };
  }
  if (shape === "parallelLine") {
    return {
      points: { D: [plus(c, u), C + " + " + ab] },
      constraints: [],
      conditions: [A + ", " + B + ", " + C + " không thẳng hàng / non-collinear"],
    };
  }
  if (shape === "parallel") {
    return {
      points: {
        O: middle(a, c, A, C),
        D: [plus(a, vector(b, c)), A + " + " + B + C],
      },
      constraints: [],
      conditions: [A + ", " + B + ", " + C + " không thẳng hàng / non-collinear"],
    };
  }
  if (shape === "mediatrix") {
    return {
      points: {
        M: middle(a, b, A, B),
        P: [plus(mid(a, b), turn(u), sub), "(" + A + " + " + B + ")/2 − R(" + ab + ")"],
      },
      constraints: [],
      conditions: [A + " ≠ " + B],
    };
  }
  if (shape === "intersect") {
    return {
      points: { P: [cross(cross(a, b), cross(c, d)), "(" + ab + ") ∩ (" + C + D + ")"] },
      constraints: [],
      conditions: [ab + " ∦ " + C + D],
    };
  }
  if (shape === "halfTurn") {
    return {
      points: { Q: [plus(a, vector(b, a)), `2${A} − ${B}`] },
      constraints: [], conditions: [A + " ≠ " + B],
    };
  }
  if (shape === "perp" || shape === "mirror") {
    const line = { x: mul(u.x, c.w), y: mul(u.y, c.w), w: sub(empty, dot(u, c)) };
    const h = cross(cross(a, b), line);
    if (shape === "mirror") {
      const projection = `proj_${ab}(${C})`;
      return {
        points: { H: [h, projection], Q: [plus(h, vector(c, h)), `2${projection} − ${C}`] },
        constraints: [], conditions: [A + " ≠ " + B, `[${A}${B}${C}] ≠ 0`],
      };
    }
    return {
      points: { H: [h, A + " + (" + A + C + "·" + ab + ")/" + ab + "² × " + ab] },
      constraints: [],
      conditions: [A + " ≠ " + B],
    };
  }
  if (shape === "equilateral" || (shape === "regular" && link.sides === 3)) {
    const mPt = middle(a, b, A, B);
    const cPt: [H, string] = [
      plus(mid(a, b), times(turn(u), r3, constant(2))),
      "(" + A + " + " + B + " + √3 R(" + ab + "))/2",
    ];
    const oPt: [H, string] = [
      plus(mid(a, b), times(turn(u), r3, constant(6))),
      "(" + A + " + " + B + ")/2 + √3 R(" + ab + ")/6",
    ];
    return {
      points: shape === "equilateral" ? { M: mPt, C: cPt } : { C: cPt, O: oPt },
      constraints: [],
      conditions: [A + " ≠ " + B],
    };
  }
  if (shape === "lineCircle") {
    // Parameterize P = A + (τ / c2) * U where U = u.w * (B - A)
    const da = vector(c, a);
    const cd = vector(c, d);
    const U: H = { x: u.x, y: u.y, w: one };
    const daw2 = sq(da.w);
    const cdw2 = sq(cd.w);
    const c2 = mul(norm2(U), mul(daw2, cdw2));
    const c1 = mul(constant(2), mul(dot(U, da), mul(da.w, cdw2)));
    const c0 = sub(mul(norm2(da), cdw2), mul(norm2(cd), daw2));
    const disc4 = sub(sq(c1), mul(constant(4), mul(c2, c0)));
    const vName = "lc" + linkIndex;
    const tau = variable(vName);
    // Tangent case (disc4 === 0 identically): 2τ + c1 = 0 => τ = -c1/2
    const isTangent = disc4.size === 0;
    const eq = isTangent
      ? add(mul(constant(2), tau), c1)
      : add(add(sq(tau), mul(c1, tau)), mul(c2, c0));
    const pPt = plus(a, times(U, tau, c2));
    const qTau = sub(sub(empty, c1), tau);
    const qPt = plus(a, times(U, qTau, c2));
    return {
      points: {
        P: [pPt, A + " + t(" + link.outputs.P + ")·" + ab + " ∈ (" + C + ", " + C + D + ")"],
        Q: [qPt, A + " + t(" + link.outputs.Q + ")·" + ab + " ∈ (" + C + ", " + C + D + ")"],
      },
      constraints: [{ v: vName, eq }],
      conditions: [A + " ≠ " + B, C + " ≠ " + D, "(" + ab + ") ∩ (" + C + ", " + C + D + ") ≠ ∅"],
    };
  }
  if (shape === "circleCircle") {
    // P = A + (N * U + τ * R(U)) / D, where U = u.w * (C - A)
    const ac = vector(a, c);
    const cd = vector(c, d);
    const U: H = { x: ac.x, y: ac.y, w: one };
    const u2 = norm2(U);
    const ab2 = norm2(u);
    const abw2 = sq(u.w);
    const cd2 = norm2(cd);
    const cdw2 = sq(cd.w);
    const acw2 = sq(ac.w);
    const D_ = mul(constant(2), mul(u2, mul(ac.w, mul(abw2, cdw2))));
    const N = sub(
      add(mul(u2, mul(abw2, cdw2)), mul(ab2, mul(acw2, cdw2))),
      mul(cd2, mul(acw2, abw2)),
    );
    const delta = sub(
      mul(constant(4), mul(u2, mul(acw2, mul(abw2, mul(sq(cdw2), ab2))))),
      sq(N),
    );
    const vName = "cc" + linkIndex;
    const tau = variable(vName);
    const isTangent = delta.size === 0;
    const eq = isTangent ? tau : sub(sq(tau), delta);
    const pPt = plus(a, times(plus(times(U, N), times(turn(U), tau)), one, D_));
    const qPt = plus(a, times(plus(times(U, N), times(turn(U), sub(empty, tau))), one, D_));
    return {
      points: {
        P: [pPt, "(" + A + ", " + ab + ") ∩ (" + C + ", " + C + D + ")"],
        Q: [qPt, "(" + A + ", " + ab + ") ∩ (" + C + ", " + C + D + ")"],
      },
      constraints: [{ v: vName, eq }],
      conditions: [
        ...new Set([[A,B],[C,D],[A,C]].map(pair => pair.sort().join(" ≠ "))),
        link.outputs.P && link.outputs.Q
          ? `|${ab} − ${C}${D}| < ${A}${C} < ${ab} + ${C}${D}`
          : `|${ab} − ${C}${D}| ≤ ${A}${C} ≤ ${ab} + ${C}${D}`,
      ],
    };
  }
  if (shape === "bisect") {
    // Use the positive product t = sqrt(ba2 * bc2), with ba2 and bc2
    // on the same denominator. The monic constraint stays valid even
    // when the two legs become equal. Never divide by ba2 - bc2.
    const ba = vector(b, a);
    const bc = vector(b, c);
    const ac = vector(a, c);
    const ba2 = mul(norm2(ba), sq(bc.w));
    const bc2 = mul(norm2(bc), sq(ba.w));
    const vName = "bs" + linkIndex;
    const equalLegs = !sub(ba2, bc2).size;
    const t = variable(vName);
    const shift = equalLegs ? times(ac, one, constant(2)) : times(ac, ba2, add(ba2, t));
    return {
      points: {
        D: [plus(a, shift), A + " + " + B + A + "/(" + B + A + " + " + B + C + ")·" + A + C],
      },
      constraints: equalLegs ? [] : [{ v: vName, eq: sub(sq(t), mul(ba2, bc2)) }],
      conditions: [A + ", " + B + ", " + C + " không thẳng hàng / non-collinear"],
    };
  }
  if (shape === "pentagon" || (shape === "regular" && link.sides === 5)) {
    const cName = "pc" + linkIndex;
    const sName = "ps" + linkIndex;
    const cv = variable(cName);
    const sv = variable(sName);
    // c = cos(72°) = (√5 − 1)/4, with s = sin(72°) > 0.
    const eqC = sub(mul(constant(4), cv), sub(r5, one));
    const eqS = sub(add(sq(sv), sq(cv)), one);
    const ru = turn(u);
    const step = (vx: H, vy: H): [H, H] => [
      plus(times(vx, cv), times(vy, sv)),
      plus(times(vy, cv), times(vx, sv), sub),
    ];
    const [e1x, e1y] = step(u, ru); // (c, s)
    const [e2x, e2y] = step(e1x, e1y); // cos 144, sin 144
    const [e3x] = step(e2x, e2y); // cos 216, sin 216
    const pC = plus(b, e1x);
    const pD = plus(pC, e2x);
    const pE = plus(pD, e3x);
    // O = (A + B)/2 + ((1 + c)/(2s)) * R(AB)
    const pO = plus(mid(a, b), times(ru, add(one, cv), mul(constant(2), sv)));
    const label = (last: number) => A + " + " + Array.from({ length: last + 1 }, (_, i) =>
      i === 0 ? ab : `(cos(${72*i}°)·${ab} + sin(${72*i}°)·R(${ab}))`,
    ).join(" + ");
    return {
      points: {
        C: [pC, label(1)],
        D: [pD, label(2)],
        E: [pE, label(3)],
        O: [pO, "(" + A + " + " + B + ")/2 + (1+cos(72°))/(2sin(72°))·R(" + ab + ")"],
      },
      constraints: [
        { v: cName, eq: eqC },
        { v: sName, eq: eqS },
      ],
      conditions: [A + " ≠ " + B],
    };
  }
  if (shape === "hexagon" || shape === "octagon" || shape === "regular") {
    const n = shape === "hexagon" ? 6 : shape === "octagon" ? 8 : link.sides;
    const reg = regularTable(n);
    if (reg) {
      const points: Record<string, [H, string]> = {};
      const show = (p: Poly) => [...p].map(([k, v]) =>
        k ? `${v === 1n ? "" : v === -1n ? "−" : v}√${k.slice(1)}` : String(v)
      ).join(" + ") || "0";
      for (const [k, [pu, pv, pd]] of Object.entries(reg)) {
        const shift = plus(times(u, pu), times(turn(u), pv));
        points[k] = [
          plus(a, times(shift, one, pd)),
          `${A} + ((${show(pu)})·${ab} + (${show(pv)})·R(${ab}))/${show(pd)}`,
        ];
      }
      return { points, constraints: [], conditions: [A + " ≠ " + B] };
    }
  }

  const table = shape === "regular" && link.sides === 4 ? offsets.square : offsets[shape as Shape];
  if (!table) return null;
  const points: Record<string, [H, string]> = {};
  for (const [key, [i, j, k]] of Object.entries(table)) {
    const shift = plus(times(u, constant(i)), times(turn(u), constant(j)));
    points[key] = [
      plus(a, times(shift, one, constant(k))),
      A + " + (" + i + "·" + ab + " + " + j + "·R(" + ab + "))/" + k,
    ];
  }
  return { points, constraints: [], conditions: [A + " ≠ " + B] };
}

// Homogeneous coordinates have independent denominators. Compare fractions
// by cross multiplication, even when the two triangles share a vertex.
function theoremResidual(kind: NewGoal, points: H[]): Poly[] {
  const [a,b,c,d,e,f] = points as [H,H,H,H,H,H];
  type Fraction = { n: Poly; d: Poly };
  const length2 = (x: H, y: H): Fraction => {
    const z = vector(x,y);
    return { n: norm2(z), d: sq(z.w) };
  };
  const product = (x: Fraction, y: Fraction) => ({ n: mul(x.n,y.n), d: mul(x.d,y.d) });
  const compare = (x: Fraction, y: Fraction) => sub(mul(x.n,y.d),mul(y.n,x.d));
  const area2 = (x: H, y: H, z: H) => {
    const u = vector(x,y), v = vector(x,z);
    return { n: sq(det(u,v)), d: sq(mul(u.w,v.w)) };
  };
  // Reduce to sufficient geometric hypotheses, not to squared versions of
  // identities that could lose a sign. measureGoal enforces the open domain.
  const onLine = (x:H,y:H,z:H)=>det(vector(x,y),vector(x,z));
  switch (kind) {
    case "ceva":
    case "menelaus":
      return [onLine(b,c,d),onLine(c,a,e),onLine(a,b,f),
        ...(kind==="ceva"?theoremResidual("concurrent",[a,d,b,e,c,f]):[onLine(d,e,f)])];
    case "stewart": return [onLine(b,c,d)];
    case "ptolemy": return residual("cyclic",points);
    case "angle": {
      const u=vector(b,a),v=vector(b,c),s=vector(e,d),t=vector(e,f);
      return [sub(mul(det(u,v),dot(s,t)),mul(dot(u,v),det(s,t)))];
    }
    case "pythagoras":
      // |BC|² = |AB|² + |AC|² − 2 AB·AC.
      return [dot(vector(a,b),vector(a,c))];
    case "median": {
      // The midpoint condition implies Apollonius by expanding the two squares.
      const delta = vector(mid(b,c),d);
      return [delta.x,delta.y];
    }
    case "parallelogram": {
      // Coincident diagonal midpoints imply the parallelogram identity.
      const delta = vector(mid(a,c),mid(b,d));
      return [delta.x,delta.y];
    }
    case "tangent":
      return [compare(length2(a,b),length2(a,c)),dot(vector(a,c),vector(c,d))];
    case "ratio":
      return [compare(product(length2(a,d),length2(b,c)),product(length2(d,c),length2(a,b)))];
    case "product":
      return [compare(product(length2(a,b),length2(a,c)),product(length2(a,d),length2(a,e)))];
    case "equalArea":
      return [compare(area2(a,b,c),area2(d,e,f))];
    case "congruent":
      return [compare(length2(a,b),length2(d,e)),compare(length2(a,c),length2(d,f)),compare(length2(b,c),length2(e,f))];
    case "similar": {
      const ab = length2(a,b), de = length2(d,e);
      return [compare(product(ab,length2(d,f)),product(de,length2(a,c))),
        compare(product(ab,length2(e,f)),product(de,length2(b,c)))];
    }
    case "concurrent": {
      // The numerical domain check excludes coincident and parallel lines.
      const hit = cross(cross(a,b),cross(c,d)), line = cross(e,f);
      return [add(dot(hit,line),mul(hit.w,line.w))];
    }
    case "inverse": {
      const p = vector(a, c), q = vector(a, d), radius = length2(a, b);
      // The dot product is positive, excluding the opposite ray.
      return [det(p, q), sub(mul(dot(p, q), radius.d), mul(mul(p.w, q.w), radius.n))];
    }
    case "twoTangents":
      return [d, e].flatMap(t => theoremResidual("tangent", [a, b, t, c]));
    case "polar": {
      const diff = vector(mid(d, e), f);
      return [...theoremResidual("twoTangents", points), diff.x, diff.y];
    }
    case "leibniz": {
      const diff = vector(times(plus(plus(a, b), c), one, constant(3)), d);
      return [diff.x, diff.y];
    }
    case "euler":
    case "ninePoint": {
      const sum = plus(plus(a, b), c);
      const orthocenter = plus(sum, times(d, constant(2)), sub);
      const deviation = vector(orthocenter, kind === "euler" ? f : e);
      const other = kind === "euler" ? vector(times(sum, one, constant(3)), e) : vector(mid(d, e), f);
      return [
        compare(length2(d, a), length2(d, b)), compare(length2(d, a), length2(d, c)),
        deviation.x, deviation.y, other.x, other.y,
      ];
    }
    case "thales": {
      // Sufficient hypothesis: M is the midpoint of AB and MA = MC.
      const m = vector(mid(a,b),d);
      return [m.x,m.y,compare(length2(a,d),length2(c,d))];
    }
    case "isosceles":
      return [compare(length2(a,b),length2(a,c))];
    case "midsegment": {
      const m = vector(mid(a,b),d), n = vector(mid(a,c),e);
      return [m.x,m.y,n.x,n.y];
    }
    case "perpBisector": {
      const m = vector(mid(b,c),d);
      return [m.x,m.y,dot(vector(d,a),vector(b,c))];
    }
    case "equalChords":
      return [
        compare(length2(a,b),length2(a,c)),
        compare(length2(a,d),length2(a,e)),
        compare(length2(a,b),length2(a,d)),
        compare(length2(b,c),length2(d,e)),
      ];
  }
}

function residual(kind: Relation, points: H[]): Poly[] {
  if (extended(kind)) return theoremResidual(kind, points);
  const [a, b, c, d] = points as [H, H, H, H];
  const u = vector(a, b);
  const v = vector(a, c);
  if (kind === "collinear") return [det(u, v)];
  if (kind === "midpoint") {
    const diff = vector(mid(a, b), c);
    return [diff.x, diff.y];
  }
  if (kind === "cyclic") {
    const row = (p: H) => ({ x: mul(p.x, p.w), y: mul(p.y, p.w), w: norm2(p) });
    const m = cross(row(u), row(v));
    const q = row(vector(a, d));
    return [add(dot(m, q), mul(m.w, q.w))];
  }
  const r = kind === "circle" ? v : vector(c, d);
  if (kind === "parallel") return [det(u, r)];
  if (kind === "perpendicular") return [dot(u, r)];
  return [sub(mul(mul(constant(kind === "half" ? 4 : 1), norm2(u)), sq(r.w)), mul(norm2(r), sq(u.w)))];
}

function incidence(kind: Relation, names: string[], links: FigureLink[]) {
  for (const { shape, anchors, outputs } of links) {
    const [a, b, c, d] = anchors as [string, string, string, string];
    const hits = Object.values(outputs);
    if (shape === "lineCircle") {
      if (
        kind === "circle" &&
        names[0] === c &&
        [d, ...hits].includes(names[1]!) &&
        [d, ...hits].includes(names[2]!)
      ) {
        return [
          "{" + hits.join(", ") + "} ⊆ (" + a + b + ") ∩ (" + c + ", " + c + d + ")",
          c + names[1]! + " = " + c + d + " = " + c + names[2]!,
        ];
      }
      if (kind === "collinear" && names.every((name) => [a, b, ...hits].includes(name))) {
        return hits.map((p) => p + " ∈ (" + a + b + ")");
      }
    }
    if (shape === "circleCircle") {
      if (kind === "circle" && names[0] === a && [b, ...hits].includes(names[1]!) && [b, ...hits].includes(names[2]!)) {
        return hits.map(p => p + " ∈ (" + a + ", " + a + b + ")");
      }
      if (kind === "circle" && names[0] === c && [d, ...hits].includes(names[1]!) && [d, ...hits].includes(names[2]!)) {
        return hits.map(p => p + " ∈ (" + c + ", " + c + d + ")");
      }
    }
    if (shape === "bisect" && kind === "collinear" && names.every((name) => [a, c, outputs.D].includes(name))) {
      return [outputs.D + " ∈ (" + a + c + ")"];
    }
  }
  return null;
}

export type ProofCertificate = {
  zero: boolean;
  trace: string[];
  inputs: string[];
  conditions: string[];
  incomplete: boolean;
  limited: boolean;
  incidence: boolean;
};

// Symbolic certificates depend on the graph, never on the current pixel
// positions. Reuse them on drags. Numeric and domain checks still run each
// time. Drop old results on unlink, graph edits, or the per-board budget.
type Cache = { signature: string; results: Map<string, ProofCertificate> };
const certificates = new WeakMap<FigureLink[], Cache>();
function copyCertificate(p: ProofCertificate) {
  return {...p, trace: [...p.trace], inputs: [...p.inputs], conditions: [...p.conditions]};
}
export function certify(kind: Relation, names: string[], links: FigureLink[]): ProofCertificate {
  if (!links.length) return computeCertificate(kind, names, links);
  const signature = JSON.stringify(links);
  let cache = certificates.get(links);
  if (!cache || cache.signature !== signature) {
    cache = {signature, results: new Map()};
    certificates.set(links, cache);
  }
  // The trace is ordered, so a symmetry key would not be appropriate here.
  const k = JSON.stringify([kind, ...names]);
  const old = cache.results.get(k);
  if (old) return copyCertificate(old);
  const proof = computeCertificate(kind, names, links);
  if (cache.results.size >= 64) cache.results.delete(cache.results.keys().next().value!);
  cache.results.set(k, copyCertificate(proof));
  return proof;
}

function computeCertificate(kind: Relation, names: string[], links: FigureLink[]): ProofCertificate {
  const facts = incidence(kind, names, links);
  if (facts) {
    return {
      zero: true,
      trace: facts,
      inputs: [],
      conditions: [],
      incomplete: false,
      limited: false,
      incidence: true,
    };
  }
  const trace: string[] = [];
  const inputs = new Set<string>();
  const conditions = new Set<string>();
  if(kind==="ceva" || kind==="menelaus") {
    const [a,b,c,d,e,f]=names;
    conditions.add(`[${a}${b}${c}] ≠ 0, ${d} ∉ {${b},${c}}, ${e} ∉ {${c},${a}}, ${f} ∉ {${a},${b}}`);
    if(kind==="ceva") conditions.add(`${a}${d} ∦ ${b}${e}`);
  }
  if (kind === "euler") conditions.add(names[3] + " ≠ " + names[5]);
  if (kind === "twoTangents" || kind === "polar") {
    conditions.add(names[3] + " ≠ " + names[4]);
    conditions.add(`${names[0]}${names[2]} > ${names[0]}${names[1]} > 0`);
  }
  if (kind === "equalChords" || kind === "inverse") conditions.add(names[0] + " ≠ " + names[1]);
  if(kind==="ptolemy") conditions.add(`0 < t,u < 1, ${names[0]} + t·→${names[0]}${names[2]} = ${names[1]} + u·→${names[1]}${names[3]}`);
  const constraints: Constraint[] = [];
  const sources = new Map<string, { link: FigureLink; key: string; index: number }>();
  links.forEach((link, index) => {
    for (const [key, target] of Object.entries(link.outputs)) sources.set(target, { link, key, index });
  });
  const linkCache = new Map<number, LinkState | null>();
  const cache = new Map<string, H>();
  let incomplete = false;
  let anchoredOrigin: string | null = null;

  // Collect free inputs first so we can anchor one free input at (0,0) WLOG.
  const visitedForRoot = new Set<string>();
  function findFreeRoot(name: string, depth = 0): string | null {
    if (depth > 48 || visitedForRoot.has(name)) return null;
    visitedForRoot.add(name);
    const source = sources.get(name);
    if (!source) return name;
    for (const anchor of source.link.anchors) {
      const found = findFreeRoot(anchor, depth + 1);
      if (found) return found;
    }
    return null;
  }
  for (const name of names) {
    const root = findFreeRoot(name);
    if (root) {
      anchoredOrigin = root;
      break;
    }
  }

  function resolve(name: string, depth = 0): H {
    const old = cache.get(name);
    if (old) return old;
    if (depth > 48 || cache.size > 220) throw limit;
    const source = sources.get(name);
    let result: H;
    if (source) {
      let state = linkCache.get(source.index);
      if (state === undefined) {
        const anchorPoints = source.link.anchors.map((x) => resolve(x, depth + 1));
        state = evaluateLink(source.link, source.index, anchorPoints);
        linkCache.set(source.index, state);
        if (state) {
          for (const c of state.constraints) constraints.push(c);
          for (const cond of state.conditions) conditions.add(cond);
        }
      }
      const entry = state?.points[source.key];
      if (entry) {
        result = entry[0];
        if (!result.w.size) throw limit;
        trace.push(name + (source.link.shape === "circleCircle" ? " ∈ " : " = ") + entry[1]);
      } else {
        incomplete = true;
        inputs.add(name);
        result = name === anchoredOrigin ? originPt : free(name);
      }
    } else {
      inputs.add(name);
      result = name === anchoredOrigin ? originPt : free(name);
    }
    cache.set(name, result);
    return result;
  }

  try {
    const pts = names.map((name) => resolve(name));
    const resList = residual(kind, pts);
    const zero = resList.every((p) => pseudoReduce(p, constraints).size === 0);
    return {
      zero,
      trace,
      inputs: [...inputs],
      conditions: [...conditions],
      incomplete,
      limited: false,
      incidence: false,
    };
  } catch (error) {
    if (error !== limit) throw error;
    return {
      zero: false,
      trace: [],
      inputs: [],
      conditions: [],
      incomplete: true,
      limited: true,
      incidence: false,
    };
  }
}
