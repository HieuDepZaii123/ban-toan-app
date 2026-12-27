import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { EconomicsMathLab } from "./EconomicsMathLab.tsx";

test("Vietnamese money lab shows five real decisions with labelled graphs", () => {
  setLang("vi");
  render(<EconomicsMathLab lang="vi" />);
  expect(screen.getByRole("heading", { name: /năm quyết định tiền bạc/ })).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(5);
  expect(screen.getByRole("img", { name: "Lãi ròng theo giá bán" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Tổng chi phí đi lại theo thời gian" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Tiền tích lũy và tổng tiền trả góp" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Số dư danh nghĩa và sức mua thực" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Quỹ dự phòng tích lũy theo tháng" })).toBeInTheDocument();
  expect(screen.getByText(/Đặt giá 250 nghìn đồng thì lãi ròng đúng 50 nghìn đồng/)).toBeInTheDocument();
  expect(screen.getByText(/Hòa vốn sau 13,33 tháng/)).toBeInTheDocument();
  expect(screen.getByText(/sau 7 tháng đủ 45\.000 nghìn/)).toBeInTheDocument();
});

test("English edition uses the same numbers with English labels", () => {
  setLang("en");
  render(<EconomicsMathLab lang="en" />);
  expect(screen.getByRole("heading", { name: /five money decisions/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Net profit versus selling price" })).toBeInTheDocument();
  expect(screen.getByText(/Set the price at 250 thousand VND for net profit of 50 thousand VND/)).toBeInTheDocument();
  expect(screen.getByText(/Payback after 13.33 months/)).toBeInTheDocument();
});

test("sliders update decisions and honour their domain conditions", () => {
  setLang("vi");
  render(<EconomicsMathLab lang="vi" />);
  fireEvent.change(screen.getByRole("slider", { name: "Lãi mục tiêu T (nghìn đồng)" }), { target: { value: "100" } });
  expect(screen.getByText(/Đặt giá 312,5 nghìn đồng thì lãi ròng đúng 100 nghìn đồng/)).toBeInTheDocument();

  fireEvent.change(screen.getByRole("slider", { name: "Điện + bảo dưỡng/tháng m_B" }), { target: { value: "600" } });
  expect(screen.getByText(/Hòa vốn sau 26,67 tháng/)).toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: "Xăng + bảo dưỡng/tháng m_A" }), { target: { value: "400" } });
  expect(screen.getByText(/không có điểm thu hồi vốn/)).toBeInTheDocument();

  fireEvent.change(screen.getByRole("slider", { name: "Thu nhập/tháng I (nghìn đồng)" }), { target: { value: "14000" } });
  expect(screen.getByText(/chưa có dư để lập quỹ/)).toBeInTheDocument();

  fireEvent.change(screen.getByRole("slider", { name: "Lãi tiết kiệm/năm r (%)" }), { target: { value: "10" } });
  expect(screen.getByText(/tăng 1,85% mỗi năm/)).toBeInTheDocument();
});
