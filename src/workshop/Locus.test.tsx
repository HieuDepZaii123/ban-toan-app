import { act, render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import Locus from "./Locus.tsx";
import { locus, position, probe, settings } from "./locus.ts";

test("integer test matches the focal definition on the entire interactive grid", () => {
  for (const curve of ["ellipse", "hyperbola", "parabola"] as const) {
    for (let c = settings[curve].min; c <= settings[curve].max; c++) {
      for (let X = -80; X <= 80; X++) for (let Y = -60; Y <= 60; Y++) {
        const { onCurve } = probe(curve, c, [X, Y]);
        const d1 = Math.hypot(X + 10*c, Y), d2 = Math.hypot(X - 10*c, Y);
        const residual = curve === "ellipse" ? d1 + d2 - 100 :
          curve === "hyperbola" ? Math.abs(d1 - d2) - 60 : d2 - Math.abs(X + 10*c);
        if (onCurve !== (Math.abs(residual) < 1e-9))
          throw Error([curve, c, X, Y, residual].join(", "));
      }
    }
  }
  expect(() => probe("ellipse", 2, [1.2, 0])).toThrow();
  expect(() => probe("hyperbola", 3, [30, 0])).toThrow();
  expect(() => probe("parabola", 3, [0, 61])).toThrow();
  expect(probe("parabola", 1, [-10, 0])).toMatchObject({ onCurve:false, v:0 });
});

test("free points keep their coordinates when foci move, and each curve has its own example", () => {
  setLang("vi");
  render(<Locus />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  for (const name of ["Elip","Hypebol","Parabol"]) {
    click(name);
    click("Thử điểm");
    click("Ví dụ đúng");
    expect(screen.getByRole("status")).toHaveTextContent("M thuộc đường.");
    click("Lệch mẫu 0,1");
    expect(screen.getByRole("status")).toHaveTextContent("M không thuộc đường.");
  }
  click("Elip");
  const x = screen.getByRole("slider", {name:"x"});
  expect(x).toHaveValue("4.1");
  fireEvent.change(x,{target:{value:"4"}});
  expect(screen.getByRole("status")).toHaveTextContent("40000 = 40000");
  fireEvent.change(screen.getByRole("slider", {name:/OF₁/}), {target:{value:"4"}});
  expect(x).toHaveValue("4");
  expect(screen.getByRole("status")).toHaveTextContent("M không thuộc đường.");
  click("Đi theo đường");
  expect(screen.queryByRole("status")).toBeNull();
});
test("a rounded sum of ten does not certify ellipse membership", () => {
  setLang("vi");
  render(<Locus />);
  fireEvent.click(screen.getByText("Thử điểm"));
  fireEvent.click(screen.getByText("Bẫy làm tròn"));
  expect(screen.getByText("MF₁ + MF₂ ≈ 10")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("M không thuộc đường. 40001 ≠ 40000");
  expect(screen.getByText(/10,000084/)).toBeVisible();
});

test("conic points satisfy the equation and focal definition, including vertices", () => {
  for (const curve of ["ellipse", "parabola", "hyperbola"] as const) {
    for (let c = settings[curve].min; c <= settings[curve].max; c++) {
      for (const left of [true, false]) {
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const { m, u, v, b2 } = locus(curve, c, t, left);
          const [x, y] = m;
          if (curve === "ellipse") {
            expect((x * x) / 25 + (y * y) / b2).toBeCloseTo(1, 10);
            expect(u + v).toBeCloseTo(10, 10);
          } else if (curve === "hyperbola") {
            expect((x * x) / 9 - (y * y) / b2).toBeCloseTo(1, 10);
            expect(Math.abs(u - v)).toBeCloseTo(6, 10);
          } else {
            expect(y * y).toBeCloseTo(4 * c * x, 10);
            expect(u).toBeCloseTo(v, 10);
          }
          const back = locus(curve, c, position(curve, c, m), left);
          expect(back.m[0]).toBeCloseTo(x, 10);
          expect(back.m[1]).toBeCloseTo(y, 10);
        }
      }
    }
  }
  expect(() => locus("parabola", 0, 0.5)).toThrow();
  expect(() => locus("ellipse", 5, 0)).toThrow();
  expect(() => locus("hyperbola", 3, 0)).toThrow();
});
test("animates, stops, rewinds and switches branches", () => {
  vi.useFakeTimers();
  try {
    setLang("en");
    render(<Locus />);
    fireEvent.click(screen.getByText("Play"));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getAllByRole("slider")[0]).toHaveValue("485");
    fireEvent.click(screen.getByText("Pause"));
    fireEvent.click(screen.getByText("Rewind"));
    expect(screen.getAllByRole("slider")[0]).toHaveValue("0");
    fireEvent.click(screen.getByText("Hyperbola"));
    fireEvent.click(screen.getByText("Left branch"));
    expect(screen.getByText("Right branch")).toBeVisible();
    fireEvent.click(screen.getByText("Parabola"));
    expect(screen.getByText("MF = MH")).toBeVisible();
  } finally {
    vi.useRealTimers();
  }
});

test("changes speed during playback and remembers each draft until reset", () => {
  vi.useFakeTimers();
  try {
    setLang("en");
    render(<Locus />);
    const click = (s: string) => fireEvent.click(screen.getByText(s));
    click("Play");
    click("2×");
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getAllByRole("slider")[0]).toHaveValue("610");
    click("Hyperbola");
    click("Left branch");
    click("Ellipse");
    expect(screen.getAllByRole("slider")[0]).toHaveValue("610");
    click("Reset");
    expect(screen.getAllByRole("slider")[0]).toHaveValue("360");
    click("Hyperbola");
    expect(screen.getByText("Right branch")).toBeVisible();
  } finally {
    vi.useRealTimers();
  }
});
