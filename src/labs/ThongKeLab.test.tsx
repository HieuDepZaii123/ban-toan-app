import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { ThongKeLab } from "./ThongKeLab.tsx";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  setLang("en");
});

test("distribution simulation draws a new sample and restores it with the previous seed", () => {
  render(<ThongKeLab />);
  fireEvent.click(screen.getByRole("button", { name: "Distribution simulation" }));
  fireEvent.click(screen.getByRole("button", { name: "Binomial" }));

  const counts = () => [...screen.getByRole("img", { name: "Frequency histogram" }).querySelectorAll(".model-bar + text")]
    .map(node => Number(node.textContent));
  const initial = counts();
  expect(initial.length).toBeGreaterThan(1);
  expect(initial.reduce((sum, value) => sum + value, 0)).toBe(500);
  expect(screen.queryByRole("textbox", { name: /Data, separated/ })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "New sample" }));
  expect(counts()).not.toEqual(initial);
  const seed = screen.getByRole("spinbutton", { name: "Seed" });
  expect(seed).toHaveValue(2);
  fireEvent.change(seed, { target: { value: "1" } });
  expect(counts()).toEqual(initial);

  fireEvent.click(screen.getByRole("button", { name: "Poisson" }));
  expect(counts().length).toBeGreaterThan(1);
  expect(within(screen.getByText(/Theory/)).getAllByText("4")).toHaveLength(2);
  fireEvent.change(screen.getByRole("spinbutton", { name: "Trials" }), { target: { value: "20" } });
  expect(counts().reduce((sum, value) => sum + value, 0)).toBe(20);
});

test("invalid uniform bounds prevent rendering a different distribution", () => {
  render(<ThongKeLab />);
  fireEvent.click(screen.getByRole("button", { name: "Distribution simulation" }));
  fireEvent.click(screen.getByRole("button", { name: "Uniform" }));

  const upper = screen.getByRole("textbox", { name: "b" });
  fireEvent.change(upper, { target: { value: "0" } });
  expect(screen.getByRole("status")).toHaveTextContent("a < b");
  expect(screen.queryByRole("img", { name: "Frequency histogram" })).not.toBeInTheDocument();

  fireEvent.change(upper, { target: { value: "0.25" } });
  expect(screen.getByRole("img", { name: "Frequency histogram" })).toBeInTheDocument();
  expect(within(screen.getByText(/Theory/)).getByText("0.125")).toBeInTheDocument();
});

test("Vietnamese decimal values produce the same results with a comma or dot", () => {
  setLang("vi");
  render(<ThongKeLab />);
  fireEvent.click(screen.getByRole("button", { name: "Mô phỏng phân phối" }));
  const probability = screen.getByRole("textbox", { name: /^p$/ });
  expect(probability).toHaveValue("0,5");

  fireEvent.change(probability, { target: { value: "0,25" } });
  const theory = screen.getByText(/Lý thuyết/).textContent;
  expect(theory).toContain("kỳ vọng 2,5");
  const chart = screen.getByRole("img", { name: "Histogram tần số" }).textContent;

  fireEvent.change(probability, { target: { value: "0.25" } });
  expect(screen.getByText(/Lý thuyết/)).toHaveTextContent(theory ?? "");
  expect(screen.getByRole("img", { name: "Histogram tần số" }).textContent).toBe(chart);

  fireEvent.change(probability, { target: { value: "0,2.5" } });
  expect(probability).toHaveAttribute("aria-invalid", "true");
  expect(screen.queryByRole("img", { name: "Histogram tần số" })).not.toBeInTheDocument();
});
