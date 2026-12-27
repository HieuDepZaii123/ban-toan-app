import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { CoordSolver } from "./CoordSolver.tsx";
import { formatLine, lineThrough, solveCoord } from "./coordSolver.ts";

beforeEach(() => setLang("vi"));

test("writes line equations in reduced integer form", () => {
  expect(formatLine(lineThrough({ x: -2, y: 1 }, { x: 4, y: -1 }))).toBe("x + 3y - 1 = 0");
  expect(formatLine(lineThrough({ x: 1, y: 1 }, { x: 5, y: 1 }))).toBe("y - 1 = 0");
  expect(formatLine(lineThrough({ x: 0, y: 0 }, { x: 2, y: 1 }))).toBe("x - 2y = 0");
  expect(formatLine({ a: 2, b: 0, c: 5 })).toBe("2x + 5 = 0");
});

test("two points give the length, midpoint and line", () => {
  const r = solveCoord({ A: { x: 1, y: 2 }, B: { x: 3, y: -4 } });
  if (!r.ok) throw new Error(r.message);
  expect(r.solved.AB).toBeCloseTo(Math.sqrt(40));
  expect(r.solved.M).toEqual({ x: 2, y: -1 });
  expect(formatLine(r.solved.line)).toBe("3x + y - 5 = 0");
  expect(r.solved.triangle).toBeUndefined();
});

test("three points give area, centres and the distance from C to AB", () => {
  const r = solveCoord({ A: { x: -2, y: 1 }, B: { x: 4, y: -1 }, C: { x: 2, y: 5 } });
  if (!r.ok || !r.solved.triangle) throw new Error("expected a triangle");
  const t = r.solved.triangle;
  expect(t.area).toBeCloseTo(16);
  expect(t.O.x).toBeCloseTo(1.5);
  expect(t.O.y).toBeCloseTo(1.5);
  expect(t.H.x).toBeCloseTo(1);
  expect(t.H.y).toBeCloseTo(2);
  expect(0.5 * r.solved.AB * t.distance).toBeCloseTo(16);
  expect(t.angles[0] + t.angles[1] + t.angles[2]).toBeCloseTo(180);
});

test("recognises collinear points and missing input", () => {
  const r = solveCoord({ A: { x: 0, y: 0 }, B: { x: 2, y: 1 }, C: { x: 6, y: 3 } });
  expect(r.ok && r.solved.collinear).toBe(true);
  expect(solveCoord({ A: { x: 1, y: 1 } })).toMatchObject({ ok: false });
  expect(solveCoord({ A: { x: 1, y: 1 }, B: { x: 1, y: 1 } })).toMatchObject({ ok: false, message: expect.stringContaining("trùng") });
});

test("plots the points and updates when a coordinate changes", () => {
  render(createElement(CoordSolver));
  expect(screen.getByRole("img", { name: /A\(-2; 1\), B\(4; -1\), C\(2; 5\)/ })).toBeInTheDocument();
  expect(screen.getByText("x + 3y - 1 = 0")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Ba điểm thẳng hàng" }));
  expect(screen.getByText("thẳng hàng")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("x B"), { target: { value: "" } });
  expect(screen.getByRole("status")).toHaveTextContent("Tọa độ phải là số");
});

test("puts negative numbers in brackets inside squares and products", () => {
  const r = solveCoord({ A: { x: -2, y: 1 }, B: { x: 4, y: -1 }, C: { x: 2, y: 5 } });
  if (!r.ok) throw new Error(r.message);
  expect(r.solved.steps[1]).toContain("(-2)^2");
  expect(r.solved.steps.join(" ")).toContain("\\cdot (-2)");
});
