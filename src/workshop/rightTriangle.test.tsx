import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { exact } from "./exactForm.ts";
import { RightTriangle } from "./RightTriangle.tsx";
import { RIGHT_KEYS, solveRight, type RightGiven, type RightKey } from "./rightTriangle.ts";

beforeEach(() => setLang("vi"));

const truth: Record<RightKey, number> = { a: 10, b: 8, c: 6, h: 4.8, p: 3.6, q: 6.4, B: (Math.atan2(8, 6) * 180) / Math.PI, C: 0 };
truth.C = 90 - truth.B;

test("any two elements with a length rebuild the 6-8-10 triangle", () => {
  for (const [i, x] of RIGHT_KEYS.entries()) for (const y of RIGHT_KEYS.slice(i + 1)) {
    const given: RightGiven = {};
    given[x] = truth[x];
    given[y] = truth[y];
    const r = solveRight(given);
    if (x === "B" && y === "C") { expect(r.ok).toBe(false); continue; }
    if (!r.ok) throw new Error(`${x},${y}: ${r.message}`);
    const hit = r.solutions.some((s) => RIGHT_KEYS.every((k) => Math.abs(s[k] - truth[k]) < 1e-6));
    expect(hit, `${x},${y}`).toBe(true);
  }
});

test("hypotenuse and altitude give two mirror triangles", () => {
  const r = solveRight({ a: 25, h: 12 });
  if (!r.ok) throw new Error(r.message);
  expect(r.solutions.map((s) => s.p).sort((u, v) => u - v)).toEqual([9, 16]);
  expect(r.solutions[0]!.steps.join(" ")).toContain("t^2 - 25t + 144 = 0");
});

test("explains impossible data and writes exact values", () => {
  expect(solveRight({ a: 10, h: 6 })).toMatchObject({ ok: false, message: expect.stringContaining("nửa cạnh huyền") });
  expect(solveRight({ a: 5, b: 6 })).toMatchObject({ ok: false });
  expect(solveRight({ B: 30, C: 60 })).toMatchObject({ ok: false });
  expect(solveRight({ a: 5 })).toMatchObject({ ok: false, message: expect.stringContaining("đúng hai") });
  expect(exact(Math.sqrt(3) / 2)).toBe("\\frac{\\sqrt{3}}{2}");
  expect(exact(2.4)).toBe("\\frac{12}{5}");
  expect(exact(Math.PI)).toBeNull();
  const r = solveRight({ a: 10, B: 30 });
  if (!r.ok) throw new Error(r.message);
  expect(r.solutions[0]!.c).toBeCloseTo(5 * Math.sqrt(3), 9);
  expect(r.solutions[0]!.steps.join(" ")).toContain("5\\sqrt{3}");
});

test("draws the triangle and recomputes from typed values", () => {
  render(createElement(RightTriangle));
  expect(screen.getByRole("img", { name: /BC = 10, AB = 6, AC = 8/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Cạnh huyền 25, đường cao 12" }));
  expect(screen.getByText(/Có hai tam giác thỏa đề/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "BH ≈ 9" }));
  expect(screen.getByRole("img", { name: /AB = 15, AC = 20/ })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Đường cao AH"), { target: { value: "13" } });
  expect(screen.getByRole("status")).toHaveTextContent("nửa cạnh huyền");
});
