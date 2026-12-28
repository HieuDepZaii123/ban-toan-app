import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { Thales } from "./Thales.tsx";
import { solveSimilar, solveThales } from "./thales.ts";

beforeEach(() => setLang("vi"));

test("Thales finds the missing segments from AD, DB, AE", () => {
  const r = solveThales({ AD: 4, DB: 2, AE: 5 });
  if (!r.ok) throw new Error(r.message);
  expect(r.values.k).toBeCloseTo(2 / 3, 12);
  expect(r.values.AC).toBeCloseTo(7.5, 12);
  expect(r.values.EC).toBeCloseTo(2.5, 12);
  expect(r.missing).toEqual(["DE", "BC"]);
  expect(r.steps[1]).toContain("định lí Ta-lét");
});

test("the 1 − k ratio and the corollary for DE", () => {
  const r = solveThales({ DB: 2, EC: 3, AE: 6, BC: 9 });
  if (!r.ok) throw new Error(r.message);
  expect(r.values.AD).toBeCloseTo(4, 12);
  expect(r.values.DE).toBeCloseTo(6, 12);
  expect(r.missing).toEqual([]);
});

test("the converse rejects unequal ratios and bad lengths", () => {
  expect(solveThales({ AD: 2, DB: 3, AE: 4, EC: 5 })).toMatchObject({ ok: false, message: expect.stringContaining("Ta-lét đảo") });
  expect(solveThales({ AD: 2, DB: 3, AE: 4, EC: 6 }).ok).toBe(true);
  expect(solveThales({ AD: 5, AB: 4 }).ok).toBe(false);
  expect(solveThales({ k: 1.5 }).ok).toBe(false);
  expect(solveThales({}).ok).toBe(false);
});

test("similar triangles scale sides by k, perimeters by k and areas by k squared", () => {
  const r = solveSimilar({ AB: 3, BC: 4, CA: 5, A1B1: 6 });
  if (!r.ok) throw new Error(r.message);
  expect(r.values).toMatchObject({ k: 2, B1C1: 8, C1A1: 10, P: 12, P1: 24, S: 6, S1: 24 });
  const s = solveSimilar({ k: 2 / 3, S1: 12 });
  if (!s.ok) throw new Error(s.message);
  expect(s.values.S).toBeCloseTo(27, 9);
  expect(solveSimilar({ AB: 1, BC: 2, CA: 5 })).toMatchObject({ ok: false, message: expect.stringContaining("bất đẳng thức tam giác") });
  expect(solveSimilar({ AB: 3, BC: 4, CA: 5, S: 7 })).toMatchObject({ ok: false, message: expect.stringContaining("Heron") });
});

test("switches between Thales and similarity, and reads fractions", () => {
  render(createElement(Thales));
  expect(screen.getByRole("img", { name: /DE song song BC/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Ta-lét đảo: 2, 3, 4, 5" }));
  expect(screen.getByRole("status")).toHaveTextContent("Ta-lét đảo");
  fireEvent.click(screen.getByRole("button", { name: "Hai tam giác đồng dạng" }));
  fireEvent.click(screen.getByRole("button", { name: "k = 2/3, S' = 12" }));
  expect(screen.getByLabelText("Tỉ số k = A'B'/AB")).toHaveValue("2/3");
  expect(screen.getByRole("img", { name: /đồng dạng ABC và A'B'C'/ })).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Chưa đủ dữ kiện");
});
