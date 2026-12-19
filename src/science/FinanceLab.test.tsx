import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { FinanceLab } from "./FinanceLab.tsx";

beforeEach(() => setLang("en"));

test("finance lesson explains budgeting and mounts the calculator", () => {
  render(<ScienceStudy id="tai-chinh" />);
  expect(screen.getByText(/A budget records income/)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Explore how money changes over time" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /Chart comparing simple and compound interest/ })).toBeInTheDocument();
});

test("calculator compares simple and compound interest and adjusts for inflation", () => {
  render(<FinanceLab />);
  expect(screen.getByLabelText("Simple-interest balance")).toHaveAttribute("data-value", "160.00");
  expect(screen.getByLabelText("Compound-interest balance")).toHaveAttribute("data-value", "181.94");
  expect(screen.getByLabelText("Estimated purchasing power")).toHaveAttribute("data-value", "135.38");
});

test("compounding frequency and duration update the model within the selected bounds", () => {
  render(<FinanceLab />);
  const compound = screen.getByLabelText("Compound-interest balance");
  const initial = Number(compound.getAttribute("data-value"));
  fireEvent.change(screen.getByLabelText("Compounding"), { target: { value: "1" } });
  expect(Number(compound.getAttribute("data-value"))).toBeLessThan(initial);
  fireEvent.change(screen.getByRole("slider", { name: /Time/ }), { target: { value: "20" } });
  expect(Number(compound.getAttribute("data-value"))).toBeGreaterThan(initial);
  expect(screen.getByRole("img", { name: /over 20 years/ })).toBeInTheDocument();
});

test("finance lessons have English translations at all three levels", () => {
  render(<ScienceStudy id="tai-chinh" />);
  expect(screen.getByText(/A budget records income/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: "Exam practice" }));
  expect(screen.getByText(/Simple interest is calculated/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: "Advanced" }));
  expect(screen.getByText(/annual inflation is/)).toBeInTheDocument();
});
