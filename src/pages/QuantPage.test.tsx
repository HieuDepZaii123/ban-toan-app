import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { analyse, parseAnswer } from "./quant.ts";
import QuantPage from "./QuantPage.tsx";

test("separates percentage change from share and handles zero baselines", () => {
  expect(analyse([120, 105, 110, 100, 90])).toMatchObject({ delta: -30, change: -25, range: 30, median: 105, mean: 105 });
  expect(analyse([0, 1, 0, 1, 2])).toMatchObject({ change: null, share: 50 });
  expect(analyse([0, 0, 0, 0, 0]).share).toBeNull();
  expect(analyse([24, 25, 60, 23, 24])).toMatchObject({ median: 24, mean: 31.2 });
  expect(parseAnswer(" -12,5 ")).toBe(-12.5);
  expect(parseAnswer("")).toBeNull();
});

test("checks answers, invalidates scores after edits and explains undefined rates", () => {
  renderAt("/phan-tich-dinh-luong", <QuantPage />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Tỉ trọng (%)");
  fireEvent.change(screen.getByLabelText(/Đáp án/), { target: { value: "28,57" } });
  click("Kiểm tra");
  expect(screen.getByRole("status")).toHaveTextContent("Đúng rồi");
  expect(screen.getByText(/Kỹ năng · 1\/6/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("Ngày 1"), { target: { value: "0" } });
  expect(screen.getByText(/Kỹ năng · 0\/5/)).toBeVisible();
  click("Thay đổi (%)");
  expect(screen.getByRole("status")).toHaveTextContent("Không xác định");
});

test("explains why a decrease needs a negative answer", () => {
  renderAt("/phan-tich-dinh-luong", <QuantPage />);
  fireEvent.click(screen.getByRole("button", { name: "Điện năng (kWh)" }));
  fireEvent.click(screen.getByRole("button", { name: "Thay đổi (%)" }));
  const submit = (value: string) => {
    fireEvent.change(screen.getByLabelText(/Đáp án/), { target: { value } });
    fireEvent.click(screen.getByRole("button", { name: "Kiểm tra" }));
  };
  submit("25");
  expect(screen.getByRole("status")).toHaveTextContent("Chưa đúng");
  submit("-25");
  expect(screen.getByRole("status")).toHaveTextContent("Đúng rồi");
  expect(screen.getByText(/giá trị giảm 30/)).toBeVisible();
});
