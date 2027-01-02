import type { Pt } from "./plane.ts";

export type ShapeFamily = "regular" | "rectangle" | "rhombus" | "parallelogram" | "trapezoid";
export type ShapeSpec =
  | { kind: "regular"; sides: number; side: number; rotation: number }
  | { kind: "rectangle"; a: number; b: number; rotation: number }
  | { kind: "rhombus"; a: number; angle: number; rotation: number }
  | { kind: "parallelogram"; a: number; b: number; angle: number; rotation: number }
  | { kind: "trapezoid"; a: number; b: number; h: number; rotation: number };
export type ShapeIssue = "numbers" | "size" | "sides" | "angle" | "trapezoid";
export type BuiltShape = { points: Pt[]; area: number; perimeter: number };
export type ShapeBuild = { shape: BuiltShape; issue: null } | { shape: null; issue: ShapeIssue };

const MIN_SIZE = 0.1;
const MAX_SIZE = 100;
const fail = (issue: ShapeIssue): ShapeBuild => ({ shape: null, issue });
const sizeIssue = (value: number): ShapeIssue | null =>
  !Number.isFinite(value) ? "numbers" : value < MIN_SIZE || value > MAX_SIZE ? "size" : null;

function rotate(points: Pt[], degrees: number): Pt[] {
  const angle = (((degrees % 360) + 360) % 360) * Math.PI / 180;
  const c = Math.cos(angle), s = Math.sin(angle);
  return points.map(p => ({ x: p.x * c - p.y * s, y: p.x * s + p.y * c }));
}

/**
 * Vertices are centred at the origin and measured in grid units.
 * Positive rotation turns clockwise on screen because board y grows down.
 */
export function buildCustomShape(spec: ShapeSpec): ShapeBuild {
  if (!Number.isFinite(spec.rotation)) return fail("numbers");

  if (spec.kind === "regular") {
    if (!Number.isFinite(spec.sides) || !Number.isInteger(spec.sides) || spec.sides < 3 || spec.sides > 12)
      return fail("sides");
    const sideProblem = sizeIssue(spec.side);
    if (sideProblem) return fail(sideProblem);
    const n = spec.sides;
    const radius = spec.side / (2 * Math.sin(Math.PI / n));
    const start = -Math.PI / 2 + (n % 2 === 0 ? -Math.PI / n : 0);
    const points = Array.from({ length: n }, (_, i) => {
      const theta = start + 2 * Math.PI * i / n;
      return { x: radius * Math.cos(theta), y: radius * Math.sin(theta) };
    });
    return {
      issue: null,
      shape: {
        points: rotate(points, spec.rotation),
        area: n * spec.side ** 2 / (4 * Math.tan(Math.PI / n)),
        perimeter: n * spec.side,
      },
    };
  }

  const aProblem = sizeIssue(spec.a);
  if (aProblem) return fail(aProblem);
  const bProblem = spec.kind === "rhombus" ? null : sizeIssue(spec.b);
  if (bProblem) return fail(bProblem);

  if (spec.kind === "rectangle") {
    const { a, b } = spec;
    return {
      issue: null,
      shape: {
        points: rotate([
          { x: -a / 2, y: -b / 2 },
          { x: a / 2, y: -b / 2 },
          { x: a / 2, y: b / 2 },
          { x: -a / 2, y: b / 2 },
        ], spec.rotation),
        area: a * b,
        perimeter: 2 * (a + b),
      },
    };
  }

  if (spec.kind === "rhombus" || spec.kind === "parallelogram") {
    if (!Number.isFinite(spec.angle) || spec.angle <= 0 || spec.angle >= 180) return fail("angle");
    const b = spec.kind === "rhombus" ? spec.a : spec.b;
    const radians = spec.angle * Math.PI / 180;
    const u = { x: spec.a, y: 0 };
    const v = { x: b * Math.cos(radians), y: b * Math.sin(radians) };
    const ox = (u.x + v.x) / 2, oy = (u.y + v.y) / 2;
    const points = [
      { x: -ox, y: -oy },
      { x: u.x - ox, y: u.y - oy },
      { x: u.x + v.x - ox, y: u.y + v.y - oy },
      { x: v.x - ox, y: v.y - oy },
    ];
    return {
      issue: null,
      shape: {
        points: rotate(points, spec.rotation),
        area: spec.a * b * Math.sin(radians),
        perimeter: 2 * (spec.a + b),
      },
    };
  }

  const hProblem = sizeIssue(spec.h);
  if (hProblem) return fail(hProblem);
  if (spec.b >= spec.a) return fail("trapezoid");
  const { a, b, h } = spec;
  const leg = Math.hypot(h, (a - b) / 2);
  return {
    issue: null,
    shape: {
      points: rotate([
        { x: -b / 2, y: -h / 2 },
        { x: b / 2, y: -h / 2 },
        { x: a / 2, y: h / 2 },
        { x: -a / 2, y: h / 2 },
      ], spec.rotation),
      area: (a + b) * h / 2,
      perimeter: a + b + 2 * leg,
    },
  };
}
