import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { TriangleSolver } from "./TriangleSolver.tsx";

beforeEach(() => setLang("vi"));

test("solves the starting example and draws it", () => {
  render(<TriangleSolver />);
  expect(screen.getByRole("img", { name: /a = 7, b = 5, c = 8/ })).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Tam giác nhọn");
  expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(4);
});

test("offers both triangles when the angle is not between the two sides", () => {
  render(<TriangleSolver />);
  fireEvent.click(screen.getByRole("button", { name: "Hai nghiệm (góc không xen giữa)" }));
  expect(screen.getByRole("status")).toHaveTextContent("hai tam giác");
  fireEvent.click(screen.getByRole("button", { name: "Tam giác 2" }));
  expect(screen.getByRole("img", { name: /c = 3,04/ })).toBeInTheDocument();
});

test("shows extra lines on the figure and explains impossible input", () => {
  render(<TriangleSolver />);
  fireEvent.click(screen.getByRole("button", { name: "Đường tròn ngoại tiếp" }));
  expect(screen.getByRole("img").querySelectorAll("circle.tri-circle")).toHaveLength(1);
  fireEvent.change(screen.getByLabelText("Góc A (độ)"), { target: { value: "" } });
  expect(screen.getByRole("status")).toHaveTextContent("Cần nhập đúng ba yếu tố");
});

test("draws the altitude from A perpendicular to BC", () => {
  render(<TriangleSolver />);
  fireEvent.click(screen.getByRole("button", { name: "Ba cạnh 3, 4, 5" }));
  const svg = screen.getByRole("img");
  const [A, B, C] = svg.querySelector("polygon")!.getAttribute("points")!.split(" ").map((p) => p.split(",").map(Number)) as [number[], number[], number[]];
  const line = svg.querySelector("line.tri-h")!;
  const n = ["x1", "y1", "x2", "y2"].map((k) => Number(line.getAttribute(k)));
  expect(Math.hypot(n[0]! - A[0]!, n[1]! - A[1]!)).toBeLessThan(1e-6);
  const dot = (n[2]! - n[0]!) * (C[0]! - B[0]!) + (n[3]! - n[1]!) * (C[1]! - B[1]!);
  expect(Math.abs(dot)).toBeLessThan(1e-6);
  expect(Math.hypot(n[2]! - n[0]!, n[3]! - n[1]!)).toBeGreaterThan(1);
});
