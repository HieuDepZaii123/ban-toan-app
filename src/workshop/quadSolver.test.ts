import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { QuadSolver } from "./QuadSolver.tsx";
import { solveQuad } from "./quadSolver.ts";

beforeEach(() => setLang("vi"));

function facts(kind: Parameters<typeof solveQuad>[0], values: Record<string, number>) {
  const r = solveQuad(kind, values);
  if (!r.ok) throw new Error(r.message);
  return Object.fromEntries(r.solved.facts.map((f) => [f.label, Number(f.value.toFixed(2))]));
}

test("square and rectangle", () => {
  expect(facts("vuong", { d: 10 })).toMatchObject({ "Cạnh": 7.07, "Diện tích": 50 });
  expect(facts("chu-nhat", { a: 8, d: 10 })).toMatchObject({ "Chiều rộng": 6, "Chu vi": 28, "Diện tích": 48 });
});

test("rhombus from diagonals, from side and angle, and from angle and a diagonal", () => {
  expect(facts("thoi", { d1: 8, d2: 6 })).toMatchObject({ "Cạnh": 5, "Góc A": 73.74, "Diện tích": 24 });
  expect(facts("thoi", { a: 5, alpha: 60 })).toMatchObject({ AC: 8.66, BD: 5 });
  expect(facts("thoi", { alpha: 60, d2: 5 })).toMatchObject({ "Cạnh": 5 });
});

test("parallelogram and isosceles trapezoid", () => {
  expect(facts("binh-hanh", { a: 7, b: 4, alpha: 60 })).toMatchObject({ BD: 6.08, AC: 9.64, "Diện tích": 24.25 });
  expect(facts("thang-can", { a: 10, b: 4, h: 4 })).toMatchObject({ "Cạnh bên": 5, "Diện tích": 28, "Đường chéo": 8.06 });
  expect(facts("thang-can", { a: 10, b: 4, c: 5 })).toMatchObject({ "Chiều cao": 4 });
});

test("trapezoid from two legs, from height and angle, and a right trapezoid", () => {
  const legs = facts("thang", { a: 12, b: 5, c: 5, d: Math.sqrt(32) });
  expect(legs).toMatchObject({ "Chiều cao": 4, "Góc A": 53.13, "Góc B": 45, "Diện tích": 34, "Đường trung bình": 8.5 });
  expect(facts("thang", { a: 12, b: 5, h: 4, alpha: 45 })).toMatchObject({ AD: 5.66, BC: 5, "Diện tích": 34 });
  expect(facts("thang", { a: 12, b: 5, h: 4, alpha: 120 })["AD"]).toBeCloseTo(4.62, 2);
  expect(facts("thang-vuong", { a: 9, b: 5, h: 3 })).toMatchObject({ BC: 5, "Góc A": 90, "Diện tích": 21 });
  expect(facts("thang-vuong", { a: 9, b: 5, c: 5 })).toMatchObject({ "Chiều cao": 3 });
  expect(solveQuad("thang", { a: 12, b: 5, c: 1, d: 1 })).toMatchObject({ ok: false });
  expect(solveQuad("thang-vuong", { a: 9, b: 5, c: 3 })).toMatchObject({ ok: false });
});

test("explains impossible inputs", () => {
  expect(solveQuad("chu-nhat", { b: 12, d: 10 })).toMatchObject({ ok: false });
  expect(solveQuad("thang-can", { a: 4, b: 10, h: 4 })).toMatchObject({ ok: false, message: expect.stringContaining("Đáy nhỏ") });
  expect(solveQuad("thoi", { a: 3, d1: 7 })).toMatchObject({ ok: false });
  expect(solveQuad("vuong", { a: -1 })).toMatchObject({ ok: false });
});

test("switches shape and loads its example", () => {
  render(createElement(QuadSolver));
  expect(screen.getByRole("img", { name: /Hình thoi ABCD/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hình thang cân" }));
  expect(screen.getByLabelText("Đáy lớn AB")).toHaveValue("10");
  expect(screen.getByRole("img", { name: /Hình thang cân ABCD/ })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Chiều cao h"), { target: { value: "" } });
  expect(screen.getByRole("status")).toHaveTextContent("đúng một trong hai");
});
