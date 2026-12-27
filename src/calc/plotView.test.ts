import { expect, test } from "vitest";
import { compileCurve } from "./evaluate.ts";
import { findExtrema, panBy, slopeAt, zoomAt, MAX_RADIUS, MIN_RADIUS } from "./plotView.ts";

test("zooming keeps the point under the pointer still", () => {
  const view = { cx: 0, cy: 0, radius: 5 };
  const next = zoomAt(view, 0.5, 2, 1);
  expect(next.radius).toBe(2.5);
  // Điểm (2, 1) nằm ở cùng tỉ lệ trong khung trước và sau.
  expect((2 - next.cx) / next.radius).toBeCloseTo((2 - view.cx) / view.radius, 12);
  expect((1 - next.cy) / next.radius).toBeCloseTo((1 - view.cy) / view.radius, 12);
  expect(zoomAt(view, 100, 0, 0).radius).toBe(MAX_RADIUS);
  expect(zoomAt(view, 0.001, 0, 0).radius).toBe(MIN_RADIUS);
  expect(panBy(view, 3, -2)).toEqual({ cx: 3, cy: -2, radius: 5 });
});

test("tangent slope follows the derivative and refuses a corner", () => {
  const square = compileCurve("x^2", "rad")!;
  expect(slopeAt(square, 3, 1)).toBeCloseTo(6, 4);
  const sine = compileCurve("sin(x)", "rad")!;
  expect(slopeAt(sine, 0, 1)).toBeCloseTo(1, 4);
  const corner = compileCurve("abs(x)", "rad")!;
  expect(slopeAt(corner, 0, 1)).toBeNaN();
});

test("extrema of a cubic and a parabola with a parameter", () => {
  const cubic = compileCurve("x^3-3*x", "rad")!;
  const found = findExtrema(cubic, 1, -5, 5);
  expect(found.map((p) => p.kind)).toEqual(["max", "min"]);
  expect(found[0]!.x).toBeCloseTo(-1, 4);
  expect(found[0]!.y).toBeCloseTo(2, 4);
  expect(found[1]!.x).toBeCloseTo(1, 4);
  const parabola = compileCurve("(x-a)^2+1", "rad")!;
  const [vertex] = findExtrema(parabola, 2, -5, 5);
  expect(vertex?.kind).toBe("min");
  expect(vertex!.x).toBeCloseTo(2, 4);
  expect(findExtrema(compileCurve("1/x", "rad")!, 1, -5, 5)).toEqual([]);
});
