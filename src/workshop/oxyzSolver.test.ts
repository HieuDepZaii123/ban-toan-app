import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { OxyzSolver } from "./OxyzSolver.tsx";
import { formatPlane, reduce, solveOxyz } from "./oxyzSolver.ts";

beforeEach(() => setLang("vi"));

test("writes plane equations in reduced integer form", () => {
  expect(reduce({ x: 12, y: 8, z: 6 })).toEqual({ x: 6, y: 4, z: 3 });
  expect(reduce({ x: 0, y: -2, z: 2 })).toEqual({ x: 0, y: 1, z: -1 });
  expect(formatPlane({ a: 6, b: 4, c: 3, d: -12 })).toBe("6x + 4y + 3z - 12 = 0");
  expect(formatPlane({ a: 1, b: 0, c: -1, d: 0 })).toBe("x - z = 0");
});

test("the right-angled tetrahedron: plane x/2 + y/3 + z/4 = 1, volume 4", () => {
  const r = solveOxyz({ A: { x: 2, y: 0, z: 0 }, B: { x: 0, y: 3, z: 0 }, C: { x: 0, y: 0, z: 4 }, D: { x: 0, y: 0, z: 0 } });
  if (!r.ok || !r.solved.plane) throw new Error("expected a plane");
  expect(formatPlane(r.solved.plane)).toBe("6x + 4y + 3z - 12 = 0");
  const facts = Object.fromEntries(r.solved.facts.map((f) => [f.label, f.value]));
  expect(facts["Thể tích ABCD"]).toBe("4");
  expect(facts["d(D, (ABC))"]).toBe("1,54");
  const h = r.solved.foot!;
  expect(6 * h.x + 4 * h.y + 3 * h.z - 12).toBeCloseTo(0);
});

test("recognises collinear, coplanar and missing points", () => {
  const line = solveOxyz({ A: { x: 0, y: 0, z: 0 }, B: { x: 1, y: 1, z: 1 }, C: { x: 2, y: 2, z: 2 } });
  expect(line.ok && line.solved.collinear).toBe(true);
  const flat = solveOxyz({ A: { x: 0, y: 0, z: 0 }, B: { x: 1, y: 0, z: 0 }, C: { x: 0, y: 1, z: 0 }, D: { x: 1, y: 1, z: 0 } });
  expect(flat.ok && flat.solved.coplanar).toBe(true);
  expect(solveOxyz({ A: { x: 0, y: 0, z: 0 }, B: { x: 1, y: 0, z: 0 }, D: { x: 0, y: 0, z: 1 } })).toMatchObject({ ok: false });
  expect(solveOxyz({ A: { x: 1, y: 1, z: 1 } })).toMatchObject({ ok: false });
});

test("writes the parametric line without zero terms", () => {
  const r = solveOxyz({ A: { x: 2, y: 0, z: 0 }, B: { x: 0, y: 3, z: 0 } });
  if (!r.ok) throw new Error(r.message);
  expect(r.solved.steps[2]).toContain("x = 2 - 2t");
  expect(r.solved.steps[2]).toContain("y = 3t");
  expect(r.solved.steps[2]).toContain("z = 0");
});

test("draws the figure and reports a half-filled point", () => {
  render(createElement(OxyzSolver));
  expect(screen.getByRole("img", { name: /A\(2; 0; 0\), B\(0; 3; 0\), C\(0; 0; 4\), D\(0; 0; 0\)/ })).toBeInTheDocument();
  expect(screen.getByText("6x + 4y + 3z - 12 = 0")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("z D"), { target: { value: "" } });
  expect(screen.getByRole("status")).toHaveTextContent("đủ cả");
});
