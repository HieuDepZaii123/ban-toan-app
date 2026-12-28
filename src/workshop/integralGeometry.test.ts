import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { IntegralArea } from "./IntegralArea.tsx";
import { AREA_PRESETS, parseP, ptex, region, roots } from "./integralGeometry.ts";

beforeEach(() => setLang("vi"));

const solve = (f: string, g: string, a = "", b = "") => {
  const r = region(f, g, a, b);
  if (typeof r === "string") throw new Error(r);
  return [r.areaText, r.volumeText];
};

test("reads polynomials with implicit products and powers", () => {
  expect(parseP("3(x+1)^2 - 2x")).toEqual([3, 4, 3]);
  expect(ptex(parseP("x^3 - x"))).toBe("x^{3} - x");
  expect(() => parseP("x^")).toThrow(/Chưa đọc được/);
});

test("finds roots exactly for degree two and numerically above", () => {
  expect(roots([-2, 0, 1]).map((r) => r.tex)).toEqual(["-\\sqrt{2}", "\\sqrt{2}"]);
  expect(roots([0, -1, 0, 1]).map((r) => r.x)).toEqual([-1, 0, 1]);
});

test("areas and volumes match hand calculation", () => {
  expect(solve("x^2", "x + 2")).toEqual(["9/2", "72π/5"]);
  expect(solve("x^2 - 2x", "0")).toEqual(["4/3", "16π/15"]);
  expect(solve("x^2", "2x")).toEqual(["4/3", "64π/15"]);
  expect(solve("x^3 - x", "0")).toEqual(["1/2", "16π/105"]);
  expect(solve("x^2 + 1", "0", "0", "3")).toEqual(["12", "348π/5"]);
  expect(solve("x^2 - 2", "0")).toEqual(["8√2/3", "64√2π/15"]);
});

test("a region on both sides of the axis uses the outer curve", () => {
  // y = x and y = −x on [−1; 1]: the region is two triangles; rotating gives two cones of volume π/3 each.
  expect(solve("x", "-x", "-1", "1")).toEqual(["2", "2π/3"]);
});

test("explains regions that are not closed", () => {
  expect(region("x^2", "x^2 + 1", "", "")).toContain("ít hơn hai điểm");
  expect(region("x", "x", "", "")).toContain("trùng nhau");
  expect(region("x", "0", "1", "")).toContain("cả hai cận");
});

test("every example solves", () => {
  for (const p of AREA_PRESETS) expect(typeof region(p.f, p.g, p.a, p.b), p.label).not.toBe("string");
});

test("draws the region and switches examples", () => {
  render(createElement(IntegralArea));
  expect(screen.getByRole("img")).toBeInTheDocument();
  expect(screen.getByText("9/2")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Bậc ba, hai mảnh" }));
  expect(screen.getByText("16π/105")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Xem mặt cắt khối tròn xoay" }));
  expect(screen.getByRole("button", { name: "Ẩn hình đối xứng qua Ox" })).toBeInTheDocument();
});
