/**
 * Ruler-and-compass board: lines through two points, circles by centre and a point on them.
 * Every new object adds its intersections with what is already drawn, so a construction is
 * only the list of steps, and the same steps always rebuild the same figure.
 */
export type P = { x: number; y: number };
export type Line = { kind: "line"; a: number; b: number };
export type Circle = { kind: "circle"; c: number; p: number };
export type Step = Line | Circle;
export type Board = { points: P[]; objects: Step[]; given: number; givenObjects: number };

const EPS = 1e-6;
const near = (u: P, v: P, eps = 1e-4) => Math.hypot(u.x - v.x, u.y - v.y) < eps;

function circleOf(board: Board, o: Circle) {
  const c = board.points[o.c]!, p = board.points[o.p]!;
  return { c, r: Math.hypot(p.x - c.x, p.y - c.y) };
}

function lineOf(board: Board, o: Line) {
  const a = board.points[o.a]!, b = board.points[o.b]!;
  return { a, d: { x: b.x - a.x, y: b.y - a.y } };
}

export function intersections(board: Board, s: Step, t: Step): P[] {
  if (s.kind === "line" && t.kind === "line") {
    const l = lineOf(board, s), m = lineOf(board, t);
    const den = l.d.x * m.d.y - l.d.y * m.d.x;
    if (Math.abs(den) < EPS) return [];
    const u = ((m.a.x - l.a.x) * m.d.y - (m.a.y - l.a.y) * m.d.x) / den;
    return [{ x: l.a.x + u * l.d.x, y: l.a.y + u * l.d.y }];
  }
  if (s.kind === "circle" && t.kind === "circle") {
    const { c: c1, r: r1 } = circleOf(board, s), { c: c2, r: r2 } = circleOf(board, t);
    const d = Math.hypot(c2.x - c1.x, c2.y - c1.y);
    if (d < EPS || d > r1 + r2 + EPS || d < Math.abs(r1 - r2) - EPS) return [];
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
    const mx = c1.x + (a * (c2.x - c1.x)) / d, my = c1.y + (a * (c2.y - c1.y)) / d;
    const ox = (h * (c2.y - c1.y)) / d, oy = (h * (c2.x - c1.x)) / d;
    return h < EPS ? [{ x: mx, y: my }] : [{ x: mx + ox, y: my - oy }, { x: mx - ox, y: my + oy }];
  }
  const line = s.kind === "line" ? s : (t as Line);
  const circle = s.kind === "circle" ? s : (t as Circle);
  const { a, d } = lineOf(board, line), { c, r } = circleOf(board, circle);
  const fx = a.x - c.x, fy = a.y - c.y;
  const A = d.x * d.x + d.y * d.y, B = 2 * (fx * d.x + fy * d.y), C = fx * fx + fy * fy - r * r;
  const disc = B * B - 4 * A * C;
  if (disc < -EPS * A) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const ts = root < EPS ? [-B / (2 * A)] : [(-B + root) / (2 * A), (-B - root) / (2 * A)];
  return ts.map((u) => ({ x: a.x + u * d.x, y: a.y + u * d.y }));
}

function addPoint(board: Board, p: P): void {
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
  if (board.points.some((q) => near(q, p))) return;
  board.points.push(p);
}

/** Same object already drawn: a line through the same two places, or the same circle. */
function duplicate(board: Board, s: Step): boolean {
  return board.objects.some((o) => {
    if (o.kind !== s.kind) return false;
    if (o.kind === "circle" && s.kind === "circle") {
      const u = circleOf(board, o), v = circleOf(board, s);
      return near(u.c, v.c) && Math.abs(u.r - v.r) < 1e-4;
    }
    const l = lineOf(board, o as Line), m = lineOf(board, s as Line);
    return Math.abs(l.d.x * m.d.y - l.d.y * m.d.x) < EPS * Math.hypot(l.d.x, l.d.y) * Math.hypot(m.d.x, m.d.y) && onLine(m.a, l);
  });
}

function onLine(p: P, l: { a: P; d: P }): boolean {
  const len = Math.hypot(l.d.x, l.d.y);
  return Math.abs((p.x - l.a.x) * l.d.y - (p.y - l.a.y) * l.d.x) / len < 1e-4;
}

export function validStep(board: Board, s: Step): boolean {
  const ids = s.kind === "line" ? [s.a, s.b] : [s.c, s.p];
  if (ids.some((i) => !Number.isInteger(i) || i < 0 || i >= board.points.length)) return false;
  if (ids[0] === ids[1] || near(board.points[ids[0]!]!, board.points[ids[1]!]!)) return false;
  return !duplicate(board, s);
}

/** Draws one step and adds its new intersection points. Returns false and changes nothing if the step is not allowed. */
export function apply(board: Board, s: Step): boolean {
  if (!validStep(board, s)) return false;
  for (const o of board.objects) for (const p of intersections(board, s, o)) addPoint(board, p);
  board.objects.push(s);
  return true;
}

export function start(points: P[], lines: [number, number][] = []): Board {
  const board: Board = { points: points.map((p) => ({ ...p })), objects: [], given: points.length, givenObjects: 0 };
  for (const [a, b] of lines) apply(board, { kind: "line", a, b });
  board.givenObjects = board.objects.length;
  return board;
}

export function build(points: P[], lines: [number, number][], steps: Step[]): { board: Board; used: number } {
  const board = start(points, lines);
  let used = 0;
  for (const s of steps) {
    if (!apply(board, s)) break;
    used += 1;
  }
  return { board, used };
}

/** Steps as text for a share link: "l0-1.c2-0". */
export function encode(steps: Step[]): string {
  return steps.map((s) => (s.kind === "line" ? `l${s.a}-${s.b}` : `c${s.c}-${s.p}`)).join(".");
}

export function decode(text: string): Step[] {
  if (!text || text.length > 400) return [];
  const steps: Step[] = [];
  for (const part of text.split(".")) {
    const m = /^([lc])(\d{1,3})-(\d{1,3})$/.exec(part);
    if (!m) return [];
    const u = Number(m[2]), v = Number(m[3]);
    steps.push(m[1] === "l" ? { kind: "line", a: u, b: v } : { kind: "circle", c: u, p: v });
  }
  return steps;
}

export function hasPoint(board: Board, p: P): boolean {
  return board.points.some((q) => near(q, p, 1e-3));
}

/** A drawn line passes through both places. */
export function hasLine(board: Board, u: P, v: P): boolean {
  return board.objects.some((o) => {
    if (o.kind !== "line") return false;
    const l = lineOf(board, o);
    const len = Math.hypot(l.d.x, l.d.y);
    const off = (p: P) => Math.abs((p.x - l.a.x) * l.d.y - (p.y - l.a.y) * l.d.x) / len;
    return off(u) < 1e-3 && off(v) < 1e-3;
  });
}

export function hasCircle(board: Board, c: P, r: number): boolean {
  return board.objects.some((o) => {
    if (o.kind !== "circle") return false;
    const k = circleOf(board, o);
    return near(k.c, c, 1e-3) && Math.abs(k.r - r) < 1e-3;
  });
}
