import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { InterestComparison } from "./InterestComparison.tsx";

test.each(["vi","en","fr","ja"] as const)("annual balances and interest (%s)", lang => {
  render(<InterestComparison lang={lang} />);
  const rows = within(screen.getByRole("table")).getAllByRole("row").slice(2);
  const amounts = rows.map(row => within(row).getAllByRole("cell").map(cell => cell.textContent));
  expect(amounts).toEqual([[10,110,10,110],[10,120,11,121],[10,130,12.1,133.1]]
    .map(values => values.map(x => x.toLocaleString(lang))));
});

test("one year, no interest and fractional rate", () => {
  render(<InterestComparison lang="en" />);
  const change = (i:number, value:number) => fireEvent.change(screen.getAllByRole("slider")[i]!, {target:{value}});
  change(2,1);
  expect(screen.getByText(/Final difference ≈ 0 million/)).toBeInTheDocument();
  change(0,200);
  change(1,0);
  change(2,30);
  expect(screen.getByText(/Simple interest ≈ 200 · Compound interest ≈ 200/)).toBeInTheDocument();
  change(2,2);
  change(1,5.5);
  expect(screen.getByText(/Final difference ≈ 0.605 million/)).toBeInTheDocument();
});
