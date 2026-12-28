import {searchBridge} from "./bridgeSearch.ts";
import {auxiliary,type Auxiliary} from "./auxiliary.ts";
import {
  canonicalKey,
  deduce,
  discoverCandidates,
  explainSynthetic,
  type DeductionDB,
  type ProofStep,
} from "./deductive.ts";
import { moveLinked, type FigureLink, type Named } from "./linkedFigures.ts";
import { extended, measureGoal, type GoalMeasurement } from "./theoremGoals.ts";
import type { Pt } from "./plane.ts";
import { arity, certify, type ProofCertificate, type Relation } from "./symbolic.ts";
import { checkSnapshot, sources } from "./reasoning.ts";

const diff = (a: Pt, b: Pt) => ({ x: b.x - a.x, y: b.y - a.y });
const det = (p: Pt, q: Pt) => p.x * q.y - p.y * q.x;
const dot = (p: Pt, q: Pt) => p.x * q.x + p.y * q.y;
const norm = (v: Pt) => Math.hypot(v.x, v.y);
const distance = (a: Pt, b: Pt) => norm(diff(a, b));
const eps = 1e-9;
const sine = (p: Pt, q: Pt) => det(p, q) / (norm(p) * norm(q));
const finite = (p: Pt) => [p.x, p.y].every((v) => Number.isFinite(v) && Math.abs(v) <= 1e50);

function measureRelation(kind: Relation, points: Named[]): GoalMeasurement | null {
  if (points.length !== arity(kind) || !points.every(finite)) return null;
  if (extended(kind)) return measureGoal(kind, points);
  const [a, b, c, d] = points as [Named, Named, Named, Named];
  const ab = diff(a, b),
    ac = diff(a, c),
    cd = d ? diff(c, d) : ac;
  const size = Math.max(1, norm(ab), norm(ac), norm(cd));
  const same = (p: Pt, q: Pt) => distance(p, q) <= eps * size;
  if (same(a, b) || same(c, d ?? a)) return null;
  const u = a.name + b.name,
    v = c.name + (d?.name ?? "");
  const distinct = points.every((p, i) => points.slice(0, i).every((q) => !same(p, q)));
  let goal: string, formula: string, error: number;
  switch (kind) {
    case "circle":
      goal = c.name + " ∈ (" + a.name + ", " + u + ")";
      formula = u + "² − " + a.name + c.name + "² = 0";
      error = (dot(ab, ab) - dot(ac, ac)) / (dot(ab, ab) + dot(ac, ac));
      break;
    case "midpoint":
      if (!distinct) return null;
      goal = "2" + c.name + " = " + a.name + " + " + b.name;
      formula = "2·" + a.name + c.name + " − " + u + " = (0, 0)";
      error = Math.hypot(2 * ac.x - ab.x, 2 * ac.y - ab.y) / norm(ab);
      break;
    case "collinear":
      if (!distinct) return null;
      goal = "(" + u + ") ∋ " + c.name;
      formula = "det(" + u + ", " + a.name + c.name + ") = 0";
      error = sine(ab, ac);
      break;
    case "parallel":
      if (same(a, c) || Math.abs(sine(ab, ac)) <= eps) return null;
      goal = u + " ∥ " + v;
      formula = "det(" + u + ", " + v + ") = 0";
      error = sine(ab, cd);
      break;
    case "perpendicular":
      goal = u + " ⟂ " + v;
      formula = u + " · " + v + " = 0";
      error = dot(ab, cd) / (norm(ab) * norm(cd));
      break;
    case "cyclic": {
      if (!distinct || Math.abs(sine(ab, ac)) <= eps) return null;
      const ad = diff(a, d);
      goal = [a, b, c, d].map((p) => p.name).join(", ");
      formula = "det([x, y, x²+y²]) = 0";
      const terms = [dot(ab, ab) * det(ac, ad), -dot(ac, ac) * det(ab, ad), dot(ad, ad) * det(ab, ac)];
      error = terms.reduce((x, y) => x + y, 0) / terms.reduce((x, y) => x + Math.abs(y), 0);
      break;
    }
    default: {
      const half = kind === "half";
      goal = (half ? "2" : "") + u + " = " + v;
      formula = (half ? "4·" : "") + u + "² − " + v + "² = 0";
      const left = (half ? 4 : 1) * dot(ab, ab),
        right = dot(cd, cd);
      error = (left - right) / (left + right);
    }
  }
  if (!Number.isFinite(error)) return null;
  return { goal, formula, error: Math.abs(error) };
}

// A numerical check may veto an invalid intermediate step, never supply
// one. In particular an intersection may coincide with a named endpoint.
export function boardDeductions(points: Named[], links: FigureLink[]) {
  const board = new Map(points.map(p => [p.name, p]));
  return deduce(links, fact => {
    const path = fact.names.map(name => board.get(name)!);
    if (!path.every(Boolean)) return false;
    const check = measureRelation(fact.kind, path);
    return !!check && check.error <= eps;
  }, [...board.keys()]);
}

export type ExaminationResult = GoalMeasurement & {
  auxiliary?: Auxiliary;
  alternative?: Auxiliary;
  snapshot?: boolean;
  status: "proved" | "observed" | "different";
  proof: ProofCertificate;
  synthetic: ProofStep[] | null;
};

function conflictingPoint(points:Named[]){
  const seen=new Map<string,Named>();
  for(const p of points){
    const old=seen.get(p.name);
    if(old && (old.x!==p.x || old.y!==p.y))return p;
    seen.set(p.name,p);
  }
}

export function constructionIssue(kind:Relation,points:Named[],vi:boolean){
  const t=(v:string,e:string)=>vi?v:e;
  const conflict=conflictingPoint(points);
  if(conflict)return t("Hai vị trí khác nhau cùng mang tên ","Two positions share the name ")+conflict.name+".";
  if(extended(kind)||points.length!==arity(kind)||!points.every(finite))return;
  const [a,b,c,d]=points as [Named,Named,Named,Named?];
  const size=Math.max(1,distance(a,b),distance(a,c),distance(c,d??a));
  const pairs: [Named,Named][]=[[a,b],[c,d??a]];
  if(["cyclic","collinear","midpoint"].includes(kind)){
    for(const [i,p] of points.entries())for(const q of points.slice(i+1))pairs.push([p,q]);
  }
  for(const [p,q] of pairs)if(distance(p,q)<=eps*size)
    return t("Tách hai điểm trùng hoặc quá gần nhau","Separate coincident or very close points")+" ("+p.name+", "+q.name+").";
  if(kind==="parallel"&&distance(a,c)<=eps*size)
    return t("Hai đường có chung điểm đầu hoặc hai điểm đầu quá gần nhau. Hãy chọn hai đường phân biệt không giao nhau.",
      "The lines share a starting point or their starting points are too close. Choose two distinct nonintersecting lines.");
  if((kind==="parallel"||kind==="cyclic")&&Math.abs(sine(diff(a,b),diff(a,c)))<=eps)
    return t("Di chuyển "+c.name+" ra xa đường "+a.name+b.name+". Ba điểm đầu đang thẳng hàng hoặc gần thẳng hàng.",
      "Move "+c.name+" away from line "+a.name+b.name+". The first three points are collinear or nearly so.");
}

export function examine(
  kind: Relation,
  points: Named[],
  links: FigureLink[],
  existingDb?: DeductionDB,
): ExaminationResult | null {
  if (points.length!==arity(kind)||!points.every(finite)||conflictingPoint(points)) return null;
  const snapshot = checkSnapshot(kind,points,links);
  let num = measureRelation(kind, points);
  // Two very close parallel lines can fall inside the screen tolerance.
  if (!num && kind === "parallel" && snapshot === true) {
    const [a,b,c,d] = points.map(p => p.name);
    num = { goal: `${a}${b} ∥ ${c}${d}`, formula: `det(${a}${b}, ${c}${d}) = 0`, error: 0 };
  }
  if (!num) return null;
  const names = points.map((p) => p.name);
  const db = existingDb ?? deduce(links,undefined,names);
  const extra = snapshot!==false && num.error<=eps ? auxiliary(kind,points,links) ?? searchBridge(kind,points,links) : null;
  const synthetic = explainSynthetic(kind, names, db) ?? extra?.steps ?? null;
  const proof = certify(kind, names, links);
  const proved = (proof.zero && !proof.incomplete && !proof.limited) || !!synthetic?.length;
  const status = num.error > eps && snapshot!==true ? "different" : proved && snapshot!==false ? "proved" : "observed";
  const alternative=extra?.radius ? searchBridge(kind,points,links) : null;
  return { ...num, status, proof, synthetic, snapshot, ...(extra?{auxiliary:extra}:{}), ...(alternative?{alternative}:{}) };
}

export type StabilityProbe = {
  tested: boolean;
  unstable: boolean;
  moved: string | null;
  maxError: number;
  offset?: readonly [number, number];
};

const PERTURBATIONS: ReadonlyArray<[number, number]> = [
  [19, -13],
  [-17, 23],
  [31, 11],
];

export function probeCounterexample(
  kind: Relation,
  targetNames: string[],
  boardPoints: Named[],
  links: FigureLink[],
): StabilityProbe {
  // Follow dependencies back to the actual inputs of this goal. Moving
  // unrelated points cannot provide evidence either way.
  const relevant = new Set(sources(targetNames,links).inputs);
  const freeAnchors = boardPoints.filter(p => relevant.has(p.name));
  let tested = false;
  let maxError = 0;
  for (const anchor of freeAnchors.slice(0, 12)) {
    for (const [dx, dy] of PERTURBATIONS) {
      const movedPts = moveLinked(boardPoints, links, anchor.name, { x: anchor.x + dx, y: anchor.y + dy });
      if (!movedPts) continue;
      const byName = new Map(movedPts.map((p) => [p.name, p]));
      const subset = targetNames.map((n) => byName.get(n)!).filter(Boolean);
      const check = measureRelation(kind, subset);
      if (!check) continue;
      tested = true;
      if (check.error > maxError) maxError = check.error;
      if (check.error > 1e-6) {
        return { tested: true, unstable: true, moved: anchor.name, maxError: check.error, offset: [dx, dy] };
      }
    }
  }
  return { tested, unstable: false, moved: null, maxError };
}

export type DiscoveredProperty = {
  kind: Relation;
  names: string[];
  goal: string;
  status: "proved" | "observed";
  hasSynthetic: boolean;
};

export function discoverProperties(
  boardPoints: Named[],
  links: FigureLink[],
  maxProved = 14,
  maxObserved = 6,
  existingDb?: DeductionDB,
): { proved: DiscoveredProperty[]; observed: DiscoveredProperty[] } {
  const db = existingDb ?? boardDeductions(boardPoints, links);
  const byName = new Map(boardPoints.map(p => [p.name, p]));
  const candidates = discoverCandidates(boardPoints, db);
  const proved: DiscoveredProperty[] = [];
  const observed: DiscoveredProperty[] = [];
  // Deductions already carry their own proof. Only expand polynomials for
  // a limited number of additional matches while the user drags a point.
  let expansions = 0;
  for (const { kind, names } of candidates) {
    if (proved.length >= maxProved && observed.length >= maxObserved) break;
    const direct = db.facts.has(canonicalKey(kind, names));
    if (direct && proved.length >= maxProved) continue;
    const pts = names.map(n => byName.get(n)!).filter(Boolean);
    const num = measureRelation(kind, pts);
    if (!num || num.error > eps) continue;
    const hasSynthetic = direct || !!explainSynthetic(kind, names, db);
    if (!hasSynthetic && ++expansions > 24) break;
    if (checkSnapshot(kind,pts,links) === false) continue;
    const proof = hasSynthetic ? null : certify(kind, names, links);
    const status = hasSynthetic || (proof?.zero && !proof.incomplete && !proof.limited) ? "proved" : "observed";
    const item = { kind, names, goal: num.goal, status, hasSynthetic } as const;
    if (status === "proved" && proved.length < maxProved) proved.push(item);
    if (status === "observed" && observed.length < maxObserved) observed.push(item);
  }

  return { proved, observed };
}

function intersects(a: Pt, b: Pt, c: Pt, d: Pt, tol: number) {
  const sign = (p: Pt, q: Pt, r: Pt) => {
    const v = det(diff(p, q), diff(p, r));
    return Math.abs(v) <= tol * distance(p, q) ? 0 : Math.sign(v);
  };
  const contains = (p: Pt, q: Pt, r: Pt) =>
    r.x >= Math.min(p.x, q.x) - tol &&
    r.x <= Math.max(p.x, q.x) + tol &&
    r.y >= Math.min(p.y, q.y) - tol &&
    r.y <= Math.max(p.y, q.y) + tol;
  const e = sign(a, b, c),
    f = sign(a, b, d),
    g = sign(c, d, a),
    h = sign(c, d, b);
  return (
    (e * f < 0 && g * h < 0) ||
    (!e && contains(a, b, c)) ||
    (!f && contains(a, b, d)) ||
    (!g && contains(c, d, a)) ||
    (!h && contains(c, d, b))
  );
}

// Input is an ordered boundary, never the convex hull of an unordered point cloud.
export function polygon(points: Pt[], unit: number) {
  const n = points.length;
  if (n < 3 || !points.every(finite) || !Number.isFinite(unit) || unit <= 0) return { issue: "input" } as const;
  const at = (i: number) => points[i % n]!;
  const tol = eps * Math.max(10, ...points.map((p) => distance(at(0), p)));
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) if (distance(at(i), at(j)) <= tol) return { issue: "duplicate" } as const;
  let length = 0,
    twice = 0,
    left = false,
    right = false;
  for (let i = 0; i < n; i++) {
    const a = at(i),
      b = at(i + 1),
      c = at(i + 2);
    const turn = sine(diff(a, b), diff(b, c));
    if (Math.abs(turn) <= eps) return { issue: "flat" } as const;
    if (turn < 0) left = true;
    else right = true;
    length += distance(a, b);
    twice += det(diff(at(0), a), diff(at(0), b));
    for (let j = i + 2; j < n; j++) {
      if (!i && j === n - 1) continue;
      if (intersects(a, b, at(j), at(j + 1), tol)) return { issue: "crossing" } as const;
    }
  }
  return {
    issue: null,
    convex: !(left && right),
    area: Math.abs(twice) / (2 * unit ** 2),
    perimeter: length / unit,
    sum: 180 * (n - 2),
    pairs: (n * (n - 3)) / 2,
  } as const;
}
