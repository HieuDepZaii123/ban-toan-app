import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SpaceEquations } from "./SpaceEquations.tsx";
import { ask, describe, EQ_PRESETS, parseDefs } from "./spaceEquations.ts";

beforeEach(() => setLang("vi"));

const solve = (defs: string, q: string) => {
  const p = parseDefs(defs);
  expect(p.errors).toEqual([]);
  const a = ask(p.defs, q);
  if (typeof a === "string") throw new Error(a);
  return a.value;
};

test("point and plane: distance, projection, reflection", () => {
  const defs = "A(1; 2; 3)\n(P): x + 2y - 2z + 3 = 0";
  expect(solve(defs, "d(A, (P))")).toBe("2/3");
  expect(solve(defs, "chiếu(A, (P))")).toBe("H(7/9; 14/9; 31/9)");
  expect(solve(defs, "đối xứng(A, (P))")).toBe("A'(5/9; 10/9; 35/9)");
});

test("reads symmetric and parametric lines", () => {
  const defs = "(P): x + 2y - 2z + 3 = 0\nd: (x - 1)/2 = (y + 1)/1 = (z - 2)/(-1)\nd1: x = 1 + t, y = 2 - t, z = 3t\nd2: (x - 2)/1 = (y + 1)/2 = (z - 1)/(-1)";
  expect(solve(defs, "giao(d, (P))")).toBe("M(5/3; −2/3; 5/3)");
  expect(solve(defs, "vị trí(d1, d2)")).toBe("chéo nhau");
  expect(solve(defs, "d(d1, d2)")).toBe("7√2/5");
});

test("sphere from its expanded equation and its section by a plane", () => {
  const defs = "(S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0\n(P): 2x - y + 2z - 3 = 0";
  const p = parseDefs(defs);
  expect(describe(p.defs[0]!.obj).plain).toBe("(S): (x − 1)^2 + (y + 2)^2 + (z − 3)^2 = 16");
  expect(solve(defs, "giao((S), (P))")).toBe("đường tròn tâm H(−5/9; −11/9; 13/9), bán kính √95/3");
});

test("builds planes, lines and spheres from the data", () => {
  const p = parseDefs("A(1; 0; 2)\nB(3; 2; 0)\nC(0; 1; 1)\n(Q): qua A, B, C\nd: qua A vuông góc (Q)\n(R): trung trực AB\n(S): tâm A tiếp xúc (R)");
  expect(p.errors).toEqual([]);
  expect(p.defs.map((d) => describe(d.obj).plain).slice(3)).toEqual([
    "(Q): y + z − 2 = 0",
    "d: qua (1; 0; 2), chỉ phương (0; 1; 1)",
    "(R): x + y − z − 2 = 0",
    "(S): (x − 1)^2 + y^2 + (z − 2)^2 = 3",
  ]);
});

test("line of intersection of two planes uses a tidy point", () => {
  expect(solve("(P): x + y + z - 3 = 0\n(Q): x - y + 2z - 1 = 0", "giao((P), (Q))")).toBe("qua (5; 0; −2), chỉ phương (3; −1; −2)");
});

test("tangent plane and relative positions", () => {
  const defs = "A(1; 1; 1)\n(S): tâm A bán kính 2\nN(1; 1; 3)\n(P): z - 3 = 0";
  expect(solve(defs, "tiếp diện((S), N)")).toBe("z − 3 = 0");
  expect(solve(defs, "vị trí((S), (P))")).toBe("tiếp xúc");
});

test("explains what it cannot read", () => {
  expect(parseDefs("(P): x^2 + 2y^2 + z^2 = 1").errors[0]).toContain("bằng nhau");
  expect(parseDefs("hello").errors[0]).toContain("Không hiểu");
  expect(ask(parseDefs("A(1;2;3)").defs, "d(A, (P))")).toContain("Chưa có P");
});

test("every example solves every question", () => {
  for (const p of EQ_PRESETS) {
    const { defs, errors } = parseDefs(p.defs);
    expect(errors, p.label).toEqual([]);
    for (const q of p.questions.split("\n")) expect(typeof ask(defs, q), `${p.label}: ${q}`).not.toBe("string");
  }
});

test("draws the figure and highlights an answer", () => {
  render(createElement(SpaceEquations));
  expect(screen.getByRole("img")).toBeInTheDocument();
  expect(screen.getByText("= 2/3")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Mặt cầu" }));
  expect(screen.getByText("= cắt nhau")).toBeInTheDocument();
});

test("extremum with M on a plane or a line", () => {
  const defs = "A(1; 2; -1)\nB(3; 1; -2)\nC(2; -2; 1)\n(P): x - y + 2z = 0\nd: x = 1 + t, y = 2 - t, z = 2t";
  expect(solve(defs, "min(MA + MB, (P))")).toBe("√10, tại M(13/5; 1; −4/5)");
  expect(solve(defs, "max(|MA - MB|, (P))")).toBe("√6, tại M(7; −1; −4)");
  expect(solve(defs, "min(MA^2 + MB^2, (P))")).toBe("61/12, tại M(29/12; 13/12; −2/3)");
  expect(solve(defs, "min(|MA + MB + MC|, (P))")).toBe("√6/6, tại M(35/18; 7/18; −7/9)");
  expect(solve(defs, "min(MA² + 2MB², d)")).toBe("163/9, tại M(7/9; 20/9; −4/9)");
  const p = parseDefs(defs).defs;
  expect(ask(p, "min(MA^2 - MB^2, (P))")).toContain("Tổng các hệ số bằng 0");
  expect(ask(p, "max(MA + MB, (P))")).toContain("không có giá trị lớn nhất");
  expect(ask(p, "min(MA + MX, (P))")).toContain("Chưa có điểm X");
});

test("extremum with A and B on opposite sides needs no reflection", () => {
  const defs = "A(0; 0; 2)\nB(2; 0; -2)\n(P): z = 0";
  expect(solve(defs, "min(MA + MB, (P))")).toBe("2√5, tại M(1; 0; 0)");
});
