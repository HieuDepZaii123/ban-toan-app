import { expect, test } from "vitest";
import { readCut, section } from "./solidSection.ts";
import { SHAPES, solveSolid, texA } from "./solidSolver.ts";

const cube = (aux: string) => {
  const r = solveSolid("hop", {}, SHAPES.find((s) => s.id === "hop")!.modes[0]!.id, "a", aux, "");
  if (!r.ok) throw new Error(r.message);
  return r.solved;
};
const cutOf = (aux: string, plane: string) => {
  const s = cube(aux);
  const x = section(s.built, s.P, readCut(plane), (v) => texA(v, 2, true));
  if (typeof x === "string") throw new Error(x);
  return x;
};

test("reads the three points in either form", () => {
  expect(readCut("A, B, M")).toEqual(["A", "B", "M"]);
  expect(readCut("(AB'M)")).toEqual(["A", "B'", "M"]);
});

test("cube: trapezoid through a diagonal and the midpoint of an upper edge", () => {
  const x = cutOf("P: trung điểm A'B'", "A, C, P");
  expect(x.kind).toBe("hình thang");
  expect(x.names.join("")).toBe("ACNP");
  expect(x.area).toBeCloseTo(9 / 8);
  expect(x.steps.at(-1)).toContain("\\frac{9a^2}{8}");
});

test("cube: triangle BDM and rectangle AA'C'C", () => {
  const t = cutOf("M: trung điểm CC'", "B, D, M");
  expect(t.kind).toBe("tam giác");
  expect(t.area).toBeCloseTo(Math.sqrt(6) / 4);
  const r = cutOf("M: trung điểm CC'", "A, C', M");
  expect(r.kind).toBe("hình chữ nhật");
  expect(r.area).toBeCloseTo(Math.SQRT2);
});

test("regular square pyramid: plane ABM through the midpoint of SC is a trapezoid", () => {
  const sh = SHAPES.find((s) => s.id === "chop-deu-4")!;
  const r = solveSolid(sh.id, {}, sh.modes[0]!.id, "a", "M: trung điểm SC", "");
  if (!r.ok) throw new Error(r.message);
  const x = section(r.solved.built, r.solved.P, readCut("A, B, M"), (v) => texA(v, 2, true));
  if (typeof x === "string") throw new Error(x);
  expect(x.names.join("")).toBe("ABMN");
  expect(x.kind).toBe("hình thang");
  expect(x.steps.some((s) => s.includes("\\frac{SN}{SD} = \\frac{1}{2}"))).toBe(true);
});

test("explains bad input", () => {
  const s = cube("");
  expect(section(s.built, s.P, readCut("AB"), String)).toContain("ba điểm");
  expect(section(s.built, s.P, readCut("A, X, B"), String)).toContain("chưa có điểm X");
  expect(section(s.built, s.P, readCut("A, B, B"), String)).toContain("thẳng hàng");
});
