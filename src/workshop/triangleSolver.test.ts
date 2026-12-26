import { expect, test } from "vitest";
import { num, solveTriangle } from "./triangleSolver.ts";

const near = (x: number, y: number) => expect(x).toBeCloseTo(y, 2);

test("three sides: the 3-4-5 triangle is right-angled at A", () => {
  const r = solveTriangle({ a: 5, b: 4, c: 3 });
  if (!r.ok) throw new Error(r.message);
  expect(r.case).toBe("SSS");
  const [t] = r.solutions;
  near(t!.A, 90);
  near(t!.B, 53.13);
  near(t!.extras.area, 6);
  near(t!.extras.R, 2.5);
  near(t!.extras.r, 1);
  expect(t!.extras.kind).toBe("vuông");
});

test("two sides and the included angle use the cosine rule", () => {
  const r = solveTriangle({ b: 5, c: 8, A: 60 });
  if (!r.ok) throw new Error(r.message);
  expect(r.case).toBe("SAS");
  near(r.solutions[0]!.a, 7);
  near(r.solutions[0]!.extras.area, 17.32);
  expect(r.solutions[0]!.steps[0]).toContain("Định lí côsin");
});

test("one side and two angles use the sine rule", () => {
  const r = solveTriangle({ a: 10, B: 45, C: 75 });
  if (!r.ok) throw new Error(r.message);
  near(r.solutions[0]!.A, 60);
  near(r.solutions[0]!.b, 8.165);
  near(r.solutions[0]!.c, 11.154);
});

test("a non-included angle can give two triangles, one, or none", () => {
  const two = solveTriangle({ a: 6, b: 8, A: 40 });
  expect(two.ok && two.solutions.map((s) => Math.round(s.B))).toEqual([59, 121]);
  const right = solveTriangle({ a: 5, b: 10, A: 30 });
  expect(right.ok && right.solutions.length).toBe(1);
  expect(right.ok && right.solutions[0]!.extras.kind).toBe("vuông");
  const none = solveTriangle({ a: 3, b: 10, A: 30 });
  expect(none.ok).toBe(false);
});

test("explains why an input has no answer", () => {
  expect(solveTriangle({ A: 60, B: 60, C: 60 })).toMatchObject({ ok: false, message: expect.stringContaining("ít nhất một cạnh") });
  expect(solveTriangle({ a: 1, b: 2, c: 4 })).toMatchObject({ ok: false, message: expect.stringContaining("bất đẳng thức tam giác") });
  expect(solveTriangle({ a: 3, B: 100, C: 90 })).toMatchObject({ ok: false });
  expect(solveTriangle({ a: 3, b: 4 })).toMatchObject({ ok: false });
  expect(solveTriangle({ a: -3, b: 4, c: 5 })).toMatchObject({ ok: false });
});

test("names equilateral and isosceles triangles", () => {
  const r = solveTriangle({ a: 6, b: 6, c: 6 });
  expect(r.ok && r.solutions[0]!.extras.kind).toBe("đều");
  const iso = solveTriangle({ a: 5, b: 5, c: 8 });
  expect(iso.ok && iso.solutions[0]!.extras.kind).toBe("tù cân");
});

test("writes decimals with a Vietnamese comma inside formulas", () => {
  expect(num(3.14159)).toBe("3{,}14");
  expect(num(7)).toBe("7");
});
