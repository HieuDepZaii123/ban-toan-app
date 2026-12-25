import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SymmetryStudio } from "./SymmetryStudio.tsx";

beforeEach(() => setLang("vi"));

test("a sample stroke with six turns and the mirror on completes the snowflake", () => {
  render(<SymmetryStudio />);
  expect(screen.getByText("D6")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Chưa khớp");
  fireEvent.click(screen.getByRole("button", { name: "Thêm nét mẫu: Cánh hoa" }));
  expect(screen.getByRole("status")).toHaveTextContent("Đúng rồi, bông tuyết thuộc nhóm D6");
  expect(screen.getByRole("img", { name: /nhóm D6, 1 nét/ }).querySelectorAll("path.sym-stroke")).toHaveLength(12);
});

test("turning the mirror off gives a pinwheel group with no mirror lines", () => {
  render(<SymmetryStudio />);
  fireEvent.click(screen.getByLabelText("Bật gương (đối xứng trục)"));
  fireEvent.change(screen.getByRole("slider", { name: "Số lần quay" }), { target: { value: "4" } });
  fireEvent.click(screen.getByRole("button", { name: "Chong chóng" }));
  fireEvent.click(screen.getByRole("button", { name: "Thêm nét mẫu: Móc xoắn" }));
  expect(screen.getByText("C4")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Đúng rồi, chong chóng thuộc nhóm C4");
});
