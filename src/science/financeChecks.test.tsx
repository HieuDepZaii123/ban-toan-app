import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { AccountingMath } from "./accountingMath/AccountingMath.tsx";
import { decliningBalance } from "./accountingMath/model.ts";
import { VietnamTryIt } from "./VietnamTryIt.tsx";
import { VietnamTax } from "./VietnamTax.tsx";
import { cappedShield, monthlyPit } from "./vnTax.ts";

test("opening and closing inventory both affect turnover", () => {
  render(<AccountingMath lang="en" />);
  expect(screen.getByText(/Inventory turnover:/).textContent).toContain("4");
  for (const field of ["Opening inventory", "Closing inventory"]) {
    fireEvent.change(screen.getByLabelText(field), {target:{value:"0"}});
  }
  expect(screen.getByText(/Undefined/)).toBeTruthy();
  expect(screen.getByText("6.14")).toBeTruthy();
  expect(decliningBalance(100,0,8).at(-1)?.bookValue).toBe(0);
});
test("salary boundaries and deductions", () => {
  expect(monthlyPit(30,0).tax-monthlyPit(30,1).tax).toBeCloseTo(0.535);
  expect(monthlyPit(31.7,1).marginal).toBe(0.05);
  expect(monthlyPit(31.700001,1).marginal).toBe(0.1);
  expect(monthlyPit(30,1,3.3).tax).toBeCloseTo(0.25);
  expect(()=>monthlyPit(30,0,31)).toThrow();
});
test("uncapped interest can exceed EBITDA", () => {
  expect(cappedShield(360,100,0.2,null).shield).toBe(72);
  expect(cappedShield(360,100,0.2,1).shield).toBe(20);
  render(<VietnamTryIt lang="en" />);
  fireEvent.change(screen.getByLabelText("EBITDA"),{target:{value:"100"}});
  fireEvent.click(screen.getByLabelText("Apply interest cap"));
  expect(screen.getByText("72")).toBeTruthy();
});
test.each(["fr","ja"] as const)("localized headings and numeric table cells %s", lang => {
  render(<><AccountingMath lang={lang} /><VietnamTax lang={lang} /></>);
  expect(screen.queryByText("Extension: maths in accounting")).toBeNull();
  expect(screen.queryByText("Vietnam tax example")).toBeNull();
  expect(screen.getByText("3000")).toBeTruthy();
  expect(screen.getByText("5000")).toBeTruthy();
});
