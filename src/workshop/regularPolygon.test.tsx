import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { RegularPolygon } from "./RegularPolygon.tsx";
import { POLY_KEYS, solvePolygon, type PolyGiven } from "./regularPolygon.ts";

beforeEach(() => setLang("vi"));

test("a hexagon of side 6 has R = 6, r = 3√3 and area 54√3", () => {
  const r = solvePolygon({ n: 6, a: 6 });
  if (!r.ok) throw new Error(r.message);
  expect(r.solved.R).toBeCloseTo(6, 12);
  expect(r.solved.r).toBeCloseTo(3 * Math.sqrt(3), 12);
  expect(r.solved.S).toBeCloseTo(54 * Math.sqrt(3), 9);
  expect(r.solved).toMatchObject({ interior: 120, central: 60, diagonals: 9, angleSum: 720 });
  expect(r.solved.steps.join(" ")).toContain("54\\sqrt{3}");
});

test("every single quantity gives back the same pentagon", () => {
  const base = solvePolygon({ n: 5, R: 3 });
  if (!base.ok) throw new Error(base.message);
  for (const k of POLY_KEYS) {
    const given: PolyGiven = { n: 5 };
    given[k] = base.solved[k];
    const r = solvePolygon(given);
    if (!r.ok) throw new Error(r.message);
    for (const j of POLY_KEYS) expect(r.solved[j], `${k}→${j}`).toBeCloseTo(base.solved[j], 9);
  }
  expect(base.solved.interior).toBe(108);
});

test("asks for n and exactly one quantity", () => {
  expect(solvePolygon({ a: 2 })).toMatchObject({ ok: false });
  expect(solvePolygon({ n: 2, a: 2 })).toMatchObject({ ok: false });
  expect(solvePolygon({ n: 4.5, a: 2 })).toMatchObject({ ok: false });
  expect(solvePolygon({ n: 4, a: 2, R: 3 })).toMatchObject({ ok: false, message: expect.stringContaining("đúng một") });
});

test("draws the polygon with both circles", () => {
  render(createElement(RegularPolygon));
  expect(screen.getByRole("img", { name: /Đa giác đều 6 cạnh, cạnh 6/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hình vuông, r = 5" }));
  expect(screen.getByRole("img", { name: /4 cạnh, cạnh 10/ })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Cạnh a"), { target: { value: "3" } });
  expect(screen.getByRole("status")).toHaveTextContent("đúng một");
});
