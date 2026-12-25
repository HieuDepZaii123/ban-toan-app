import type { Point } from "./model.ts";

export const ink = "var(--ink)";
export const teal = "var(--accent)";
export const clay = "var(--clay)";
export const soft = "var(--ink-soft)";
export const paper = "var(--plot-bg)";
export const rad = Math.PI / 180;

export function series(count: number) {
  return Array.from({ length: count }, (_, i) => i);
}

export function polar(cx: number, cy: number, radius: number, angle: number): Point {
  return [cx + radius * Math.cos(angle), cy - radius * Math.sin(angle)];
}

export function path(points: Point[], closed = false) {
  return "M" + points.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join("L") + (closed ? "Z" : "");
}

export function chart(xMin: number, xMax: number, yMin: number, yMax: number, equal = false) {
  const w = 342;
  const h = 196;
  const xScale = w / (xMax - xMin);
  const yScale = h / (yMax - yMin);
  const sx = equal ? Math.min(xScale, yScale) : xScale;
  const sy = equal ? sx : yScale;
  const left = 36 + (w - (xMax - xMin) * sx) / 2;
  const top = 19 + (h - (yMax - yMin) * sy) / 2;
  const x = (u: number) => left + (u - xMin) * sx;
  const y = (v: number) => top + (yMax - v) * sy;
  const at = (u: number, v: number): Point => [x(u), y(v)];
  const point = (px: number, py: number): Point => [(px - left) / sx + xMin, yMax - (py - top) / sy];
  const curve = (fn: (u: number) => number, start = xMin, end = xMax, samples = 180) => path(
    series(samples + 1).map(i => {
      const u = start + (end - start) * i / samples;
      return at(u, fn(u));
    }),
  );
  return { xMin, xMax, yMin, yMax, left, top, right: x(xMax), bottom: y(yMin), sx, sy, x, y, at, point, curve };
}

export type Chart = ReturnType<typeof chart>;

export function matrixChart(a: number, b: number, c: number, d: number) {
  const height = Math.max(2.5, Math.abs(c) + .55, Math.abs(d) + .55, Math.abs(c + d) + .55);
  const width = Math.max(4.3, Math.abs(a) + .55, Math.abs(b) + .55, Math.abs(a + b) + .55, 1.68 * height);
  return chart(-width, width, -height, height, true);
}
