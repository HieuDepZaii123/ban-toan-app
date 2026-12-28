import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { VectorTool } from "./VectorTool.tsx";
import { askVec, parseVecDefs, readNumber, terms, VEC_PRESETS } from "./vectors.ts";

beforeEach(() => setLang("vi"));

const solve = (defs: string, q: string) => {
  const p = parseVecDefs(defs);
  expect(p.errors).toEqual([]);
  const a = askVec(p.env, q);
  if (typeof a === "string") throw new Error(a);
  return a.value;
};

test("reads numbers and vector expressions", () => {
  expect(readNumber("-3/2")).toBe(-1.5);
  expect(readNumber("0,5")).toBe(0.5);
  expect(readNumber("1/0")).toBeNull();
  expect(terms("2AB - 3/2 AC + u")).toEqual([{ coef: 2, name: "AB" }, { coef: -1.5, name: "AC" }, { coef: 1, name: "u" }]);
  expect(terms("2")).toContain("chưa phải vectơ");
});

test("coordinates, length, dot product and angle", () => {
  const d = VEC_PRESETS[0]!.defs;
  expect(solve(d, "tọa độ(2AB - 3AC)")).toBe("(3; 11)");
  expect(solve(d, "độ dài(BC)")).toBe("2√5");
  expect(solve(d, "tích vô hướng(AB, AC)")).toBe("0");
  expect(solve(d, "góc(AB, AC)")).toBe("90°");
});

test("points from a vector equation, centroid and parallelogram", () => {
  const p = parseVecDefs(VEC_PRESETS[1]!.defs);
  expect(p.errors).toEqual([]);
  const at = (n: string) => p.env.points.get(n);
  expect(at("M")).toEqual({ x: 3, y: 0 });
  expect(at("N")).toEqual({ x: -5, y: 17 });
  expect(at("G")).toEqual({ x: 1, y: 3 });
  expect(at("D")).toEqual({ x: -5, y: 11 });
  expect(solve(VEC_PRESETS[1]!.defs, "thẳng hàng(A, M, B)")).toBe("thẳng hàng");
  expect(solve(VEC_PRESETS[1]!.defs, "độ dài(BD)")).toBe("15");
});

test("decomposition and parallel vectors", () => {
  const d = VEC_PRESETS[2]!.defs;
  expect(solve(d, "phân tích(u, AB, AC)")).toBe("u = AB + 2·AC");
  expect(solve(d, "phân tích(v, AB, AC)")).toBe("v = 2·AB − AC");
  expect(solve(d, "cùng phương(AB, w)")).toBe("cùng phương, ngược hướng, k = −1/2");
});

test("explains what it cannot do", () => {
  expect(parseVecDefs("A(1; 2)\nM: MA - MA = 0").errors[0]).toContain("không xác định");
  expect(parseVecDefs("M: trung điểm AB").errors[0]).toContain("Chưa có điểm A");
  expect(askVec(parseVecDefs("A(0; 0)\nB(1; 1)").env, "phân tích(AB, AB, AB)")).toContain("cùng phương");
});

test("draws the figure and switches examples", () => {
  render(createElement(VectorTool));
  expect(screen.getByRole("img")).toBeInTheDocument();
  expect(screen.getByText("= (3; 11)")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Phân tích vectơ" }));
  expect(screen.getByText("= u = AB + 2·AC")).toBeInTheDocument();
});
