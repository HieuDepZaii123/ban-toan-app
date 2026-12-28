import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { VietnamTryIt } from "./VietnamTryIt.tsx";

test("defaults show the cap biting and the salary tax", () => {
  render(<VietnamTryIt lang="en" />);
  // debt 4000 at 9% = 360 interest, cap 300 -> shield 60, lost 12
  expect(screen.getByText(/Interest exceeds the cap/)).toBeTruthy();
  expect(screen.getByText("12")).toBeTruthy();
  // 30m, 1 dependant: taxable 8.3 -> tax 0.415
  expect(screen.getByText("0.415")).toBeTruthy();
});

test("raising the cap removes the disallowed interest; bad input is flagged", () => {
  render(<VietnamTryIt lang="vi" />);
  fireEvent.change(screen.getByLabelText(/Trần lãi vay/), { target: { value: "100" } });
  expect(screen.getByText(/Lãi nằm dưới trần/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("EBITDA"), { target: { value: "abc" } });
  expect(screen.getAllByRole("alert").length).toBe(1);
  fireEvent.change(screen.getByLabelText(/Số người phụ thuộc/), { target: { value: "1,5" } });
  expect(screen.getAllByRole("alert").length).toBe(2);
});
