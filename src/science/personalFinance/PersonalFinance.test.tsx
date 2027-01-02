import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { parseNumber, PersonalFinance } from "./PersonalFinance.tsx";

test("parseNumber accepts both decimal marks and rejects junk", () => {
  expect(parseNumber("1,5")).toBe(1.5);
  expect(parseNumber(" 2.25 ")).toBe(2.25);
  expect(parseNumber("1/2")).toBeNaN();
  expect(parseNumber("0x10")).toBeNaN();
  expect(parseNumber("")).toBeNaN();
});

test("budget and decision outputs react to input and flag invalid fields", () => {
  render(<PersonalFinance lang="en" />);
  expect(screen.getByText(/Fund covers/)).toHaveTextContent("2.3");
  fireEvent.change(screen.getByLabelText("Net income"), { target: { value: "abc" } });
  expect(screen.getAllByRole("alert").length).toBe(1);
  expect(screen.getByText(/Enter income > 0/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Net income"), { target: { value: "10" } });
  expect(screen.getByText(/Spending exceeds income/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Assumed investment return (%/yr)"), { target: { value: "30" } });
  expect(screen.getByText(/Investing is ahead/)).toBeTruthy();
});

test("Vietnamese edition renders", () => {
  render(<PersonalFinance lang="vi" />);
  expect(screen.getByText("Trả nợ hay đầu tư?", { selector: "h3" })).toBeTruthy();
  expect(screen.getByRole("link", { name: /Vì sao dòng tiền quan trọng/ })).toHaveAttribute("href", "/quan-ly-tai-chinh");
});

test("debt order and net worth tools respond to input", () => {
  render(<PersonalFinance lang="en" />);
  expect(screen.getByText(/Avalanche saves|cost the same/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Extra above minimums/), { target: { value: "0" } });
  fireEvent.change(screen.getAllByLabelText(/Balance/)[0]!, { target: { value: "100000" } });
  fireEvent.change(screen.getAllByLabelText(/Minimum\/month/)[0]!, { target: { value: "0.01" } });
  expect(screen.getByText(/does not clear the debts/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Total liabilities/), { target: { value: "100" } });
  expect(screen.getByText(/Liabilities exceed assets/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Total liabilities/), { target: { value: "-1" } });
  expect(screen.getByText(/Enter non-negative numbers/)).toBeTruthy();
});

test("extended lessons render in both languages", () => {
  const { unmount } = render(<PersonalFinance lang="en" />);
  expect(screen.getByText("The rule of 72", { exact: false })).toBeTruthy();
  unmount();
  render(<PersonalFinance lang="vi" />);
  expect(screen.getByText("Quy tắc 72", { exact: false })).toBeTruthy();
});
