import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { CubeLab } from "./CubeLab.tsx";

test("pin the central hexagon, compare a tetrahedral cut and restore both controls", () => {
  setLang("vi");
  render(<CubeLab />);
  const table = screen.getByRole("table", { name: /Số đo gần đúng/ });
  expect(table).toHaveTextContent("4,24264");
  expect(table).toHaveTextContent("1,29904");
  fireEvent.click(screen.getByText("Ghim để so sánh"));
  fireEvent.click(screen.getByText("3 cạnh"));
  expect(within(table).getByText("3,6%")).toBeVisible();
  expect(within(table).getByText("96,4%")).toBeVisible();
  expect(within(table).getAllByText("50%")).toHaveLength(2);
  fireEvent.click(screen.getByText("4 cạnh"));
  fireEvent.click(screen.getByText("Xem lại mặt cắt"));
  expect(within(table).getAllByText("1,29904")).toHaveLength(2);
  fireEvent.click(screen.getByText("Bỏ ghim"));
  expect(within(table).queryByText("Đã ghim")).toBeNull();
});

test("supporting edge has no polygon perimeter, pin can be replaced", () => {
  setLang("en");
  render(<CubeLab />);
  const table = screen.getByRole("table", { name: /Approximate measures/ });
  fireEvent.click(screen.getByText("Pin to compare"));
  fireEvent.change(screen.getByRole("slider", { name: /Coefficient/ }), { target: { value: "0" } });
  expect(table).toHaveTextContent("1.41421");
  fireEvent.change(screen.getByRole("slider", { name: /Slice position/ }), { target: { value: "0" } });
  fireEvent.click(screen.getByText("Update pin"));
  for (const value of ["—", "0%", "100%"]) {
    expect(within(table).getAllByText(value)).toHaveLength(2);
  }
  setLang("vi");
});
