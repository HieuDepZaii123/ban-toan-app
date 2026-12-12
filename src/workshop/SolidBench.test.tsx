import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { SolidBench } from "./SolidBench.tsx";

test("solid parameter edits support undo, redo and clear redo after a new edit", () => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const { container } = render(<SolidBench />);
  const a = screen.getByRole("slider", { name: "Thanh a" });
  const initial = (a as HTMLInputElement).value;
  const undo = screen.getByRole("button", { name: "Undo" });
  const redo = screen.getByRole("button", { name: "Redo" });
  expect(undo).toBeDisabled();
  fireEvent.change(a, { target: { value: "7" } });
  expect(a).toHaveValue("7");
  fireEvent.click(undo);
  expect(a).toHaveValue(initial);
  fireEvent.click(redo);
  expect(a).toHaveValue("7");
  fireEvent.click(undo);
  fireEvent.change(a, { target: { value: "8" } });
  expect(redo).toBeDisabled();
  expect(container.querySelector(".katex-error")).toBeNull();
});
