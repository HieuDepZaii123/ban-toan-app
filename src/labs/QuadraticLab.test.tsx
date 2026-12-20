import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { QuadraticLab } from "./QuadraticLab.tsx";

test("trace table follows the selected coordinate and coefficient changes", () => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  setLang("en");
  render(<QuadraticLab />);
  fireEvent.click(screen.getByText("Trace point and value table"));
  fireEvent.change(screen.getByLabelText("Point M x-coordinate", { selector: "input" }), { target: { value: "3" } });
  const table = screen.getByRole("table");
  const ordinates = () => within(table).getAllByRole("cell").map(cell => Number(cell.querySelector(".katex-html")?.textContent?.replace("−", "-")));
  expect(ordinates()).toEqual([-3, 0, 5]);
  fireEvent.change(screen.getByLabelText("a", { selector: "input" }), { target: { value: "0" } });
  expect(ordinates()).toEqual([-7, -9, -11]);
});
