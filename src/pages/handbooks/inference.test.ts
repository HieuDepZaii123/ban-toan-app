import { expect, test } from "vitest";
import { evaluate, type Method } from "./inference.ts";

function p(method: Method, ...values: string[]) {
  const result = evaluate(method, values);
  if (typeof result === "string") throw new Error(result);
  return result.p;
}

test("Pearson tests use the right degrees of freedom and upper tails", () => {
  expect(p("independence", "30","20","10","40")).toBeCloseTo(0.0000445571, 7);
  expect(p("independence", "20","30","20","30")).toBe(1);
  expect(p("fit", "16","8","6")).toBeCloseTo(0.06081006, 7);
});
test("two-sided binomial and z tests", () => {
  expect(p("coin", "1","9")).toBe(22/1024);
  expect(p("coin", "3","4")).toBe(1);
  expect(p("mean", "36","502,0","500","6")).toBeCloseTo(0.04550026, 6);
});
test("rejects sparse, degenerate or invalid inputs", () => {
  expect(evaluate("independence", ["0","2","4","5"])).toMatch(/Fisher/);
  expect(evaluate("independence", ["0","20","0","40"])).toMatch(/tổng dương/);
  expect(evaluate("fit", ["2.5","20","12"])).toMatch(/số nguyên/);
  expect(evaluate("coin", ["0","0"])).toMatch(/quan sát/);
  expect(evaluate("mean", ["1","2","3","0"])).toMatch(/σ/);
});
