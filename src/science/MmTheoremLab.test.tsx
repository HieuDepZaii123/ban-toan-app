import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { MmTheoremLab } from "./MmTheoremLab.tsx";

test("Vietnamese M&M lab proves three cases and draws five graphs", () => {
  setLang("vi");
  render(<MmTheoremLab lang="vi" />);
  expect(screen.getByRole("heading", { name: /Chứng minh định lý Modigliani–Miller/i })).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(5);
  expect(screen.getByRole("img", { name: "Giá trị doanh nghiệp không đổi theo nợ" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Lá chắn thuế làm giá trị tăng tuyến tính" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /Đánh đổi thuế và chi phí phá sản/i })).toBeInTheDocument();
  expect(screen.getByText(/Tại D = 300: nợ 300, vốn cổ phần 700, tổng vẫn 1\.000/)).toBeInTheDocument();
  expect(screen.getByText(/lá chắn thuế 60, V_L = 1\.060/)).toBeInTheDocument();
  expect(screen.getByText(/vành đai không đáng đổi nợ là \[475, 525\]/)).toBeInTheDocument();
});

test("English edition labels the same proofs in English", () => {
  setLang("en");
  render(<MmTheoremLab lang="en" />);
  expect(screen.getByRole("heading", { name: /Proving the Modigliani–Miller theorem/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Firm value stays flat as debt changes" })).toBeInTheDocument();
  expect(screen.getByText(/tax shield 60, V_L = 1,060/)).toBeInTheDocument();
  expect(screen.getByText(/no-rebalance band is \[475, 525\]/)).toBeInTheDocument();
});

test("sliders update the three cases and show the limits of each theorem", () => {
  setLang("vi");
  render(<MmTheoremLab lang="vi" />);
  fireEvent.change(screen.getByRole("slider", { name: "Nợ D" }), { target: { value: "500" } });
  expect(screen.getByText(/Tại D = 500: nợ 500, vốn cổ phần 500, tổng vẫn 1\.000/)).toBeInTheDocument();
  expect(screen.getByText(/lá chắn thuế 100, V_L = 1\.100/)).toBeInTheDocument();

  fireEvent.change(screen.getByRole("slider", { name: "Thuế doanh nghiệp T_c (%)" }), { target: { value: "0" } });
  expect(screen.getByText(/vành đai không đáng đổi nợ là \[0, 25\]/)).toBeInTheDocument();
});
