import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { AccountingMath } from "./AccountingMath.tsx";

test.each(["vi", "en"] as const)("lessons and defaults render (%s)", lang => {
  render(<AccountingMath lang={lang} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(8);
  expect(screen.getAllByRole("table")).toHaveLength(3);
});

test.each(["vi", "en", "fr", "ja"] as const)("journal balances by entry (%s)", lang => {
  render(<AccountingMath lang={lang} />);
  const journal = screen.getByRole("table", { name: /Nhật ký|Monthly journal|Journal du mois|当月の仕訳/ });
  const entries = within(journal).getAllByRole("row").slice(1);
  expect(entries.map(row => within(row).getAllByRole("cell").slice(1)
    .map(cell => Number(cell.textContent?.split(" ").at(-1))))).toEqual([[5, 5], [3, 3], [2, 2]]);
  const solution = screen.getByText(/^(Lời giải|Solution|解答)$/);
  fireEvent.click(solution);
  expect(solution.parentElement).toHaveAttribute("open");
  expect(solution.parentElement).toHaveTextContent("7 + 1 = 8");
});

test("default results match the lessons", () => {
  render(<AccountingMath lang="en" />);
  const dep = screen.getByRole("table", { name: /Straight line/ });
  expect(within(dep).getAllByRole("row")).toHaveLength(6);
  expect(within(dep).getByText("5.92")).toBeInTheDocument();
  const inv = screen.getByRole("table", { name: /FIFO vs/ });
  expect(within(inv).getByText("1,600")).toBeInTheDocument();
  expect(within(inv).getAllByText("1,800").length).toBe(2);
  expect(screen.getByText(/× asset turnover/).textContent).toMatch(/30%/);
});

test("invalid input is flagged and recovers", () => {
  render(<AccountingMath lang="en" />);
  fireEvent.change(screen.getByLabelText("Useful life (years)"), { target: { value: "2,5" } });
  expect(screen.getAllByRole("alert")).toHaveLength(1);
  fireEvent.change(screen.getByLabelText("Units sold"), { target: { value: "999" } });
  expect(screen.getAllByRole("alert")).toHaveLength(2);
  fireEvent.change(screen.getByLabelText("Useful life (years)"), { target: { value: "4" } });
  expect(screen.getAllByRole("alert")).toHaveLength(1);
});
