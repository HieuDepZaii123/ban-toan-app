import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { PlaneEquations } from "./PlaneEquations.tsx";
import { ask2, describe2, OXY_PRESETS, parseDefs2 } from "./planeEquations.ts";

beforeEach(() => setLang("vi"));

const solve = (defs: string, q: string) => {
  const p = parseDefs2(defs);
  expect(p.errors).toEqual([]);
  const a = ask2(p.defs, q);
  if (typeof a === "string") throw new Error(a);
  return a.value;
};

test("lines: distance, angle, intersection, projection, reflection", () => {
  const defs = OXY_PRESETS[0]!.defs;
  expect(solve(defs, "d(A, d)")).toBe("1");
  expect(solve(defs, "giao(d, AB)")).toBe("M(7/3; 3)");
  expect(solve(defs, "chiếu(B, d)")).toBe("H(1; 2)");
  expect(solve(defs, "đối xứng(B, d)")).toBe("B'(−2; 6)");
  expect(solve(defs, "vị trí(d, Δ)")).toBe("vuông góc");
});

test("reads lines in slope and parametric form", () => {
  const p = parseDefs2("d1: y = 2x + 1\nd2: x = 1 + t, y = 3 - 2t");
  expect(p.defs.map((d) => describe2(d.obj).plain)).toEqual(["d1: 2x − y + 1 = 0", "d2: 2x + y − 5 = 0"]);
});

test("circle: intersection in surd form and the three kinds of tangent", () => {
  const defs = OXY_PRESETS[1]!.defs;
  expect(describe2(parseDefs2(defs).defs[0]!.obj).plain).toBe("(C): (x − 2)^2 + (y + 1)^2 = 9");
  expect(solve(defs, "giao(d, (C))")).toBe("M1(−√2/2; 1 − √2/2), M2(√2/2; 1 + √2/2), dây cung 2");
  expect(solve(defs, "tiếp tuyến((C), M)")).toBe("x − 5 = 0");
  expect(solve(defs, "tiếp tuyến((C), A)")).toBe("7x − 24y + 37 = 0; x − 5 = 0");
  expect(solve(defs, "tiếp tuyến((C), d)")).toBe("x − y − 3 + 3√2 = 0; x − y − 3 − 3√2 = 0");
});

test("circle through three points and relative position of circles", () => {
  const defs = OXY_PRESETS[2]!.defs;
  expect(solve(defs, "yếu tố((T))")).toBe("tâm I(3; −1/2), R = √41/2");
  expect(solve(defs, "vị trí((T), (K))")).toBe("cắt nhau tại hai điểm");
});

test("conics: elements, intersections and tangents", () => {
  const defs = OXY_PRESETS[3]!.defs;
  expect(solve(defs, "yếu tố((E))")).toBe("a = 5, b = 3, c = 4, F1(−4; 0), F2(4; 0), e = 4/5");
  expect(solve(defs, "yếu tố((H))")).toBe("a = 4, b = 3, c = 5, F1(−5; 0), F2(5; 0), e = 5/4");
  expect(solve(defs, "yếu tố((P))")).toBe("p = 4, F(2; 0), đường chuẩn x = −2");
  expect(solve(defs, "giao(d, (P))")).toBe("M1(6 − 4√2; 4 − 4√2), M2(6 + 4√2; 4 + 4√2), dây cung 16");
  expect(solve(defs, "tiếp tuyến((E), M)")).toBe("4x + 5y − 25 = 0");
});

test("explains what it cannot read", () => {
  expect(parseDefs2("(C): x^2 + y^2 + 4 = 0").errors[0]).toContain("không phải phương trình đường tròn");
  expect(parseDefs2("(K): xy = 1").errors[0]).toContain("tích xy");
  expect(ask2(parseDefs2("A(1; 2)").defs, "d(A, d)")).toContain("Chưa có d");
});

test("every example solves every question", () => {
  for (const p of OXY_PRESETS) {
    const { defs, errors } = parseDefs2(p.defs);
    expect(errors, p.label).toEqual([]);
    for (const q of p.questions.split("\n")) expect(typeof ask2(defs, q), `${p.label}: ${q}`).not.toBe("string");
  }
});

test("draws the figure and switches examples", () => {
  render(createElement(PlaneEquations));
  expect(screen.getByRole("img")).toBeInTheDocument();
  expect(screen.getByText("= vuông góc")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Elip, hypebol, parabol" }));
  expect(screen.getByText("= 4x + 5y − 25 = 0")).toBeInTheDocument();
});
