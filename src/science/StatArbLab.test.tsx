import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { StatArbLab } from "./StatArbLab.tsx";

test("Vietnamese statistical arbitrage lab explains the concept with a real example", () => {
  setLang("vi");
  render(<StatArbLab lang="vi" />);
  expect(screen.getByRole("heading", { name: /Statistical arbitrage/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /Chênh lệch giá Robusta/ })).toBeInTheDocument();
  expect(screen.getByText(/cà phê Robusta nhân xô ở Đắk Lắk/)).toBeInTheDocument();
  expect(screen.getByText(/Trung bình 11 tuần -0,22 USD\/kg/)).toBeInTheDocument();
  expect(screen.getByText(/z = 2,87/)).toBeInTheDocument();
  expect(screen.getByText(/lãi gộp 1\.982 USD/)).toBeInTheDocument();
  expect(screen.getByText(/lỗ 1\.200 USD/)).toBeInTheDocument();
});

test("English edition uses English labels and states it is not investment advice", () => {
  setLang("en");
  render(<StatArbLab lang="en" />);
  expect(screen.getByRole("img", { name: /Robusta spread around its mean/ })).toBeInTheDocument();
  expect(screen.getByText(/not live quotes or a trading recommendation/)).toBeInTheDocument();
  expect(screen.getByText(/gross P&L 1,982 USD/)).toBeInTheDocument();
});

test("the spread slider switches between signal and no-signal states", () => {
  setLang("vi");
  render(<StatArbLab lang="vi" />);
  fireEvent.change(screen.getByRole("slider", { name: /Chênh lệch tuần hiện tại/ }), { target: { value: "-0.20" } });
  expect(screen.getByText(/nằm trong vùng bình thường ±2σ: chưa có tín hiệu/)).toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: /Chênh lệch tuần hiện tại/ }), { target: { value: "-0.45" } });
  expect(screen.getByText(/chênh thấp bất thường/)).toBeInTheDocument();
});
