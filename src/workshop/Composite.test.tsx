import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { composite, type Triangle } from "./composite.ts";

const sample: Triangle = {
  a: { x: 130, y: 400 },
  b: { x: 540, y: 400 },
  c: { x: 315, y: 80 },
};

test("computes the classical invariants of the composite figure", () => {
  const figure = composite(sample);
  expect(figure.ok).toBe(true);
  if (!figure.ok) return;
  expect(figure.ninePoints).toHaveLength(9);
  expect(figure.acute).toBe(true);
  for (const check of figure.checks) {
    expect(check.error).toBeLessThan(1e-6);
  }
  const [a, b, c] = figure.sides;
  expect(Math.abs(figure.circumradius - (a * b * c) / (4 * figure.area))).toBeLessThan(1e-9);
  expect(
    Math.abs(figure.inradius - figure.area / figure.semiperimeter),
  ).toBeLessThan(1e-9);
});

test("reports a degenerate triangle instead of drawing a circle", () => {
  const figure = composite({
    a: { x: 0, y: 0 },
    b: { x: 20, y: 0 },
    c: { x: 40, y: 0 },
  });
  expect(figure.ok).toBe(false);
});

test("toggles layers and shows properties with proofs", () => {
  setLang("en");
  render(<Composite />);
  expect(screen.getByText("Multi-layer construction")).toBeTruthy();
  const nine = screen.getByRole("button", { name: "Nine-point circle" });
  expect(nine.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(nine);
  expect(nine.getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(screen.getByRole("button", { name: "Orthic triangle" }));
  expect(screen.getByText("The orthic triangle")).toBeTruthy();
  expect(screen.getAllByText("Proof").length).toBeGreaterThan(0);
  expect(screen.getByRole("status").textContent).toContain("valid");
});
