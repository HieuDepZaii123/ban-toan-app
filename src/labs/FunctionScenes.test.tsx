import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { asymptoteCurve, cubicExtremaOnInterval, monoCriticalPoints, monoSlope } from "../lib/math.ts";
import { setLang, writeParams } from "../lib/store.ts";
import { LimitLab } from "./LimitLab.tsx";
import { DerivativeLab } from "./DerivativeLab.tsx";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  setLang("vi");
  writeParams("limit", {});
  writeParams("derivative", {});
});
afterEach(() => { vi.unstubAllGlobals(); });

function slider(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

function click(name: string | RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function reading(label: string) {
  return screen.getByText(label, { selector: "dt" }).nextElementSibling?.textContent;
}

test("changing f(1) fills the hole without moving the limit", () => {
  render(<LimitLab />);
  slider("h", 0);
  expect(reading("f(x)")).toBe("5");
  expect(reading("Liên tục")).toBe("Không");
  click(/Vá lỗ/);
  expect(reading("Giới hạn")).toBe("2");
  expect(reading("f(x)")).toBe("2");
  expect(reading("Liên tục")).toBe("Có");
});

test("both one-sided limits and the assigned value determine continuity", () => {
  render(<LimitLab scene={1} />);
  expect(reading("Tại x = 0")).toBe("Bước nhảy · 2");
  slider("Trái", 1);
  expect(reading("Tại x = 0")).toBe("Gián đoạn có thể khử");
  slider("f(0)", 1);
  expect(reading("Tại x = 0")).toBe("Liên tục");
});

test("the pole is excluded and the asymptote switches when a reaches zero", () => {
  render(<LimitLab scene={3} />);
  expect(reading("Xiên")).toBe("y = x + 1");
  slider("d", -0.5);
  click("x = d");
  expect(reading("f(x)")).toBe("Không xác định");
  expect(reading("Đứng")).toBe("x = −0,5");
  click(/Ngang ·/);
  expect(reading("Ngang")).toBe("y = 1");
  expect(asymptoteCurve(0, 1, 1, -0.5, -0.5)).toBeNaN();
  expect(asymptoteCurve(0, 1, 1, -0.5, -0.50001)).toBeLessThan(-90000);
  expect(asymptoteCurve(0, 1, 1, -0.5, -0.49999)).toBeGreaterThan(90000);
});

test("turning points use the actual square root even between slider ticks", () => {
  render(<DerivativeLab scene={3} />);
  slider("m", 2);
  click(/^x = √2/);
  expect(reading("f′(x)")).toBe("0");
  expect(reading("x")).toBe("1,4142");
  slider("x", 1.4);
  expect(reading("Xu hướng")).toBe("Giảm");
  slider("m", 0);
  slider("x", 0);
  expect(reading("Cực trị")).toBe("Không có");
  expect(reading("Chiều biến thiên")).toContain("đồng biến trên ℝ");
  expect(monoCriticalPoints(-1)).toEqual([]);
  expect(monoSlope(0, -1)).toBe(3);
});

test("open intervals can attain one, both or neither bound", () => {
  render(<DerivativeLab scene={4} />);
  click(/Khoảng/);
  expect(reading("Lớn nhất")).toContain("Không có");
  expect(reading("Nhỏ nhất")).toBe("−2 tại x = 1");
  click(/a = −2/);
  expect(reading("Lớn nhất")).toBe("2 tại x = −1");
  expect(reading("Nhỏ nhất")).toBe("−2 tại x = 1");
  slider("a", -1);
  slider("b", 1);
  expect(reading("Lớn nhất")).toContain("Không có");
  expect(reading("Nhỏ nhất")).toContain("Không có");
  expect(cubicExtremaOnInterval(-1, 1, true).max.at).toEqual([]);
});

test("ties and decimal endpoints keep their coordinates and precision", () => {
  render(<DerivativeLab scene={4} />);
  click(/a = −2/);
  expect(reading("Lớn nhất")).toBe("2 tại x = −1 và 2");
  expect(reading("Nhỏ nhất")).toBe("−2 tại x = −2 và 1");
  slider("b", 2.05);
  expect(reading("Lớn nhất")).toBe("2,465125 tại x = 2,05");
  expect(cubicExtremaOnInterval(2, 0).min).toEqual({ value: -2, at: [1] });
});
