import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { CircleSolver } from "./CircleSolver.tsx";
import { solveCircle } from "./circleSolver.ts";

beforeEach(() => setLang("vi"));

const near = (x: number, y: number) => expect(x).toBeCloseTo(y, 2);

test("radius and central angle give the chord, arc, sector and segment", () => {
  const r = solveCircle({ R: 6, alpha: 60 });
  if (!r.ok) throw new Error(r.message);
  near(r.solved.chord, 6);
  near(r.solved.arc, 2 * Math.PI);
  near(r.solved.sector, 6 * Math.PI);
  near(r.solved.segment, 6 * Math.PI - 9 * Math.sqrt(3));
});

test("a chord and its distance from the centre give the radius", () => {
  const r = solveCircle({ chord: 8, d: 3 });
  if (!r.ok) throw new Error(r.message);
  near(r.solved.R, 5);
  near(r.solved.alpha, 106.26);
});

test("an angle over 180 degrees puts the centre inside the segment", () => {
  const r = solveCircle({ R: 5, alpha: 240 });
  if (!r.ok) throw new Error(r.message);
  expect(r.solved.d).toBeLessThan(0);
  near(r.solved.segment, (25 * Math.PI * 240) / 360 + 12.5 * Math.sin(Math.PI / 3));
});

test("explains impossible inputs", () => {
  expect(solveCircle({ R: 5, chord: 12 })).toMatchObject({ ok: false, message: expect.stringContaining("đường kính") });
  expect(solveCircle({ R: 5, d: 5 })).toMatchObject({ ok: false });
  expect(solveCircle({ R: 5 })).toMatchObject({ ok: false, message: expect.stringContaining("đúng hai") });
  expect(solveCircle({ R: 5, alpha: 400 })).toMatchObject({ ok: false });
});

test("draws the figure and switches the shaded region", () => {
  render(createElement(CircleSolver));
  expect(screen.getByRole("img", { name: /bán kính 6, góc ở tâm 60 độ/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Dây cung và khoảng cách" }));
  expect(screen.getByRole("img", { name: /bán kính 5/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hình viên phân" }));
  expect(screen.getByRole("button", { name: "Hình viên phân" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.change(screen.getByLabelText("Bán kính R"), { target: { value: "2" } });
  expect(screen.getByRole("status")).toHaveTextContent("Cần nhập đúng hai");
});
