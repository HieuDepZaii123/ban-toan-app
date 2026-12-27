import {anchorCount, maxSides, proofs, type Shape} from "./construction.ts";
import {derive, type FigureLink, type Named, type Operation} from "./linkedFigures.ts";
import {classifyQuad, integers} from "./quadrilateral.ts";
import {sources} from "./reasoning.ts";
import type {Relation} from "./symbolic.ts";
import {extended, goalSizes, measureGoal} from "./theoremGoals.ts";

// Only include goals for which the whole assertion has a polynomial translation.
export const LEAN_KINDS = [
  "parallel", "perpendicular", "equal", "half", "collinear", "midpoint", "circle", "cyclic",
  "pythagoras", "midsegment", "perpBisector", "median", "parallelogram", "isosceles",
  "thales", "tangent", "inverse", "product", "ratio", "twoTangents", "polar", "angle",
  "equalArea", "similar", "congruent", "concurrent", "leibniz", "euler", "equalChords",
  "stewart", "ceva", "menelaus", "ninePoint", "ptolemy",
] as const satisfies readonly Relation[];
export type LeanKind = (typeof LEAN_KINDS)[number];
export const isLeanKind = (kind: string): kind is LeanKind =>
  (LEAN_KINDS as readonly string[]).includes(kind);

type Link = {shape: string; anchors: string[]; outputs: Record<string, string>; sides?: number};
type BoardPoint = Named & {z?: number};
export type BoardRequest = {kind: string; path: BoardPoint[]; links: Link[]; inputs?: BoardPoint[]};
export type LeanScope = "construction" | "snapshot";
export type BoardResult =
  | {scope: LeanScope; verified: boolean; via?: never}
  | {scope: "construction"; verified: true; via: "catalog"};
export type BoardIssue = "invalid" | "incomplete" | "degenerate" | "inconsistent" | "complex" | "unsupported";

export class BoardError extends Error {
  readonly issue: BoardIssue;
  constructor(issue: BoardIssue) {
    super(issue);
    this.issue = issue;
  }
}

// Đa giác đều quanh tâm, phép quay và tịnh tiến chưa có bản dịch sang Lean.
const UNVERIFIED: readonly string[] = ["polyAround", "turn", "shift"] satisfies readonly Operation[];
const operations: Record<Exclude<Operation, "polyAround" | "turn" | "shift">, number> = {
  mid: 2, halfTurn: 2, mediatrix: 2, mirror: 3, perp: 3, parallelLine: 3, bisect: 3,
  centers: 3, invert: 3, tangents: 3, intersect: 4, lineCircle: 4, circleCircle: 4,
};
const label = (s: unknown) => typeof s === "string" && /^[A-Za-z][A-Za-z0-9′']{0,12}$/.test(s);
const coord = (x: number) => Number.isFinite(x) && Math.abs(x) <= 1e50 && (!x || Math.abs(x) >= 1e-50);
const point = ({name, x, y}: Named) => ({name, x, y});

// Clip the board to ancestors of the actual goal. No freeform proof or other
// board data is sent to the verifier, and no user-supplied Lean is accepted.
export function makeBoardRequest(kind: LeanKind, path: Named[], links: FigureLink[], points: Named[] = path): BoardRequest {
  const {inputs, used} = sources(path.map(p => p.name), links);
  const extra = new Set(inputs.filter(n => !path.some(p => p.name === n)));
  return {
    kind,
    path: path.map(point),
    links: used.map(({shape, anchors, outputs, sides}) =>
      ({shape, anchors, outputs, ...(shape === "regular" ? {sides} : {})})),
    ...(extra.size ? {inputs: points.filter(p => extra.has(p.name)).map(point)} : {}),
  };
}

function checkedLinks(raw: Link[]): FigureLink[] {
  if (!Array.isArray(raw) || raw.length > 64) throw new BoardError("invalid");
  const reserved = new Set<string>();
  let count = 0;
  return raw.map(link => {
    if (!link || typeof link !== "object") throw new BoardError("invalid");
    const {shape, anchors, outputs, sides} = link;
    if (typeof shape !== "string" || !Array.isArray(anchors) || !anchors.every(label) ||
        !outputs || typeof outputs !== "object" || Array.isArray(outputs)) throw new BoardError("invalid");
    if (UNVERIFIED.includes(shape)) throw new BoardError("unsupported");
    const arity = Object.hasOwn(operations, shape) ? operations[shape as keyof typeof operations] :
      Object.hasOwn(proofs, shape) ? anchorCount(shape as Shape) : 0;
    if (!arity || anchors.length !== arity || (shape === "regular" &&
        (typeof sides !== "number" || !Number.isInteger(sides) || sides < 3 || sides > maxSides)))
      throw new BoardError("invalid");
    // Outputs must be fresh in construction order. This forbids cycles,
    // references to future outputs and redefinition of a free input.
    for (const a of anchors) reserved.add(a);
    if (!Object.keys(outputs).length) throw new BoardError("invalid");
    for (const [key, name] of Object.entries(outputs)) {
      if (!/^[A-Z]$/.test(key) || !label(name) || reserved.has(name)) throw new BoardError("invalid");
      reserved.add(name);
      if (++count > 256) throw new BoardError("complex");
    }
    return {shape: shape as FigureLink["shape"], anchors, outputs, sides: shape === "regular" ? sides! : 0};
  });
}

function checkDomain(kind: LeanKind, path: Named[], linked: boolean) {
  if (kind === "ptolemy") {
    // The construction corollary needs convex order. The exact coordinate
    // criterion applies to any order, including collinear or repeated points.
    if (linked && !classifyQuad(path.map(point))) throw new BoardError("degenerate");
    return;
  }
  if (extended(kind)) {
    if (!measureGoal(kind, path)) throw new BoardError("degenerate");
    return;
  }
  const xy = integers(path.flatMap(p => [p.x, p.y]));
  const dx = (i: number, j: number) => xy[2 * j]! - xy[2 * i]!;
  const dy = (i: number, j: number) => xy[2 * j + 1]! - xy[2 * i + 1]!;
  const different = (i: number, j: number) => {
    if (dx(i,j) === 0n && dy(i,j) === 0n) throw new BoardError("degenerate");
  };
  different(0, 1);
  different(2, path.length === 4 ? 3 : 0);
  if (kind === "collinear" || kind === "midpoint" || kind === "cyclic")
    for (let i = 0; i < path.length; i++) for (let j = 0; j < i; j++) different(i,j);
  if (kind === "cyclic" || kind === "parallel") {
    if (dx(0,1)*dy(0,2) === dy(0,1)*dx(0,2)) throw new BoardError("degenerate");
    // Never manufacture a distinct line or circumcircle from rounded outputs.
    if (linked) {
      const [a,b,c] = path as [Named,Named,Named];
      const ux = b.x-a.x, uy = b.y-a.y, vx = c.x-a.x, vy = c.y-a.y;
      if (Math.abs(ux*vy-uy*vx) <= 1e-9 * Math.hypot(ux,uy) * Math.hypot(vx,vy))
        throw new BoardError("degenerate");
    }
  }
}

export function prepareBoard(data: BoardRequest) {
  if (!data || typeof data !== "object" || !isLeanKind(data.kind)) throw new BoardError("invalid");
  const {kind, path, inputs = []} = data;
  const n = extended(kind) ? goalSizes[kind] : ["circle", "midpoint", "collinear"].includes(kind) ? 3 : 4;
  if (!Array.isArray(path) || path.length !== n || !Array.isArray(inputs) || inputs.length > 256)
    throw new BoardError("invalid");
  // Spatial requests use all three coordinates. Never project a 3D claim
  // onto the 2D construction engine or infer a missing coordinate.
  const spatial = [...path,...inputs].some(p => p?.z !== undefined);
  if (spatial && (kind !== "ptolemy" || inputs.length || !Array.isArray(data.links) || data.links.length))
    throw new BoardError("invalid");
  const known = new Map<string, BoardPoint>();
  for (const p of [...path, ...inputs]) {
    if (!p || !label(p.name) || !coord(p.x) || !coord(p.y)) throw new BoardError("invalid");
    if (spatial && (p.z === undefined || !coord(p.z))) throw new BoardError("invalid");
    const old = known.get(p.name);
    if (old && (old.x !== p.x || old.y !== p.y || old.z !== p.z)) throw new BoardError("inconsistent");
    known.set(p.name, p);
  }
  const {used: links, inputs: roots} = sources(path.map(p => p.name), checkedLinks(data.links));
  const built = new Map<string, Named>();
  for (const name of roots) {
    const p = known.get(name);
    if (!p) throw new BoardError("incomplete");
    built.set(name, p);
  }
  for (const link of links) {
    const anchors = link.anchors.map(name => built.get(name)!);
    const drawing = derive(link.shape, anchors, link.sides);
    if (!drawing) throw new BoardError("degenerate");
    for (const [key,name] of Object.entries(link.outputs)) {
      const p = drawing[key];
      if (!p || link.anchors.includes(name) ||
          (Object.hasOwn(proofs, link.shape) && "ABC".slice(0, anchors.length).includes(key)))
        throw new BoardError("invalid");
      if (![p.x,p.y].every(Number.isFinite)) throw new BoardError("degenerate");
      const q = known.get(name);
      const tolerance = 64 * Number.EPSILON * Math.max(1, Math.abs(p.x), Math.abs(p.y),
        ...anchors.flatMap(a => [Math.abs(a.x), Math.abs(a.y)]));
      if (q && Math.hypot(p.x-q.x, p.y-q.y) > tolerance) throw new BoardError("inconsistent");
      built.set(name, {name, x: p.x, y: p.y});
    }
  }
  checkDomain(kind, path, links.length > 0);
  if (kind === "ptolemy" && links.length) {
    checkDomain(kind, path.map(p => built.get(p.name)!), true);
    // The normalized coordinate frame must be an invertible similarity.
    const [a,b] = roots.map(name => built.get(name)!);
    if (a && b && a.x === b.x && a.y === b.y) throw new BoardError("degenerate");
  }
  return {kind, path, links, roots};
}
