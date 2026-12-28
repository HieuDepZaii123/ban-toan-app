import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { CircleAngles } from "./CircleAngles.tsx";
import { solveAngles } from "./circleAngles.ts";

beforeEach(() => setLang("vi"));

function values(mode: Parameters<typeof solveAngles>[0], v: Record<string, number | undefined>) {
  const r = solveAngles(mode, v);
  if (!r.ok) throw new Error(r.message);
  return r.solved.values;
}

test("central, inscribed and tangent–chord angles on the same arc", () => {
  expect(values("chan-cung", { inscribed: 35 })).toMatchObject({ arc: 70, central: 70, tangent: 35 });
  expect(values("chan-cung", { tangent: 100 })).toMatchObject({ arc: 200, inscribed: 100 });
  expect(values("chan-cung", { tangent: 100 }).central).toBeUndefined();
  const r = values("chan-cung", { central: 60, R: 6 });
  expect(r.length).toBeCloseTo(2 * Math.PI, 9);
  expect(r.chord).toBeCloseTo(6, 9);
  expect(solveAngles("chan-cung", { central: 200 })).toMatchObject({ ok: false });
  expect(solveAngles("chan-cung", { arc: 40, inscribed: 20 })).toMatchObject({ ok: false, message: expect.stringContaining("đúng một") });
});

test("vertex inside takes half the sum, vertex outside half the difference", () => {
  expect(values("dinh-trong", { x: 80, y: 40 })).toMatchObject({ angle: 60 });
  expect(values("dinh-trong", { angle: 60, x: 40 })).toMatchObject({ y: 80 });
  expect(values("dinh-ngoai", { x: 130, y: 50 })).toMatchObject({ angle: 40 });
  expect(values("dinh-ngoai", { angle: 40, y: 50 })).toMatchObject({ x: 130 });
  expect(solveAngles("dinh-ngoai", { x: 50, y: 130 })).toMatchObject({ ok: false });
  expect(solveAngles("dinh-trong", { x: 200, y: 200 })).toMatchObject({ ok: false });
});

test("two tangents: every pair with a length gives R = 3, OM = 5, MA = 4", () => {
  const m = (2 * Math.asin(0.6) * 180) / Math.PI;
  for (const v of [{ R: 3, d: 5 }, { R: 3, t: 4 }, { d: 5, t: 4 }, { R: 3, m }, { t: 4, o: 180 - m }, { d: 5, m }]) {
    const s = values("tiep-tuyen", v);
    expect(s.R).toBeCloseTo(3, 9);
    expect(s.d).toBeCloseTo(5, 9);
    expect(s.t).toBeCloseTo(4, 9);
    expect(s.AB).toBeCloseTo(4.8, 9);
  }
  expect(solveAngles("tiep-tuyen", { R: 5, d: 3 })).toMatchObject({ ok: false, message: expect.stringContaining("ngoài đường tròn") });
  expect(solveAngles("tiep-tuyen", { m: 60, o: 120 })).toMatchObject({ ok: false });
});

test("cyclic quadrilateral: opposite angles add to 180°", () => {
  expect(values("noi-tiep", { A: 70, B: 105 })).toMatchObject({ C: 110, D: 75 });
  expect(solveAngles("noi-tiep", { A: 70, C: 100 })).toMatchObject({ ok: false, message: expect.stringContaining("không nội tiếp") });
  expect(solveAngles("noi-tiep", { A: 70, C: 110 })).toMatchObject({ ok: false, message: expect.stringContaining("cặp") });
});

test("switches kind, loads its example and draws it", () => {
  render(createElement(CircleAngles));
  expect(screen.getByRole("img", { name: "Hình vẽ: Góc và cung bị chắn" })).toBeInTheDocument();
  for (const name of ["Góc có đỉnh bên trong", "Góc có đỉnh bên ngoài", "Hai tiếp tuyến cắt nhau", "Tứ giác nội tiếp"]) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getByRole("img", { name: `Hình vẽ: ${name}` })).toBeInTheDocument();
  }
  fireEvent.change(screen.getByLabelText("Góc C"), { target: { value: "100" } });
  expect(screen.getByRole("status")).toHaveTextContent("không nội tiếp");
});
