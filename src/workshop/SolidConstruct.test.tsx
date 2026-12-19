import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SolidConstruct } from "./SolidConstruct.tsx";

test("builds a plane and reports a line-plane intersection", () => {
  setLang("en");
  render(<SolidConstruct />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("A (0.0; 0.0; 0.0)");
  click("B (2.0; 0.0; 0.0)");
  click("C (0.0; 2.0; 0.0)");
  expect(screen.getByText(/Plane constructed/)).toBeTruthy();
  click("Intersection point");
  click("A (0.0; 0.0; 0.0)");
  click("D (0.0; 0.0; 2.0)");
  click("A (0.0; 0.0; 0.0)");
  click("B (2.0; 0.0; 0.0)");
  click("C (0.0; 2.0; 0.0)");
  expect(screen.getByRole("status").textContent).toContain("Intersection");
});

test("reports parallel planes as having no intersection line", () => {
  setLang("en");
  render(<SolidConstruct />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Intersection line");
  click("A (0.0; 0.0; 0.0)");
  click("B (2.0; 0.0; 0.0)");
  click("C (0.0; 2.0; 0.0)");
  click("D (0.0; 0.0; 2.0)");
  click("E (1.0; 1.0; 2.0)");
  click("F (1.0; -1.0; 2.0)");
  expect(screen.getByRole("status").textContent).toContain("no line of intersection");
});
