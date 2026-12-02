import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { GradeWidgetView } from "./GradeWidgets.tsx";
import { lop09 } from "../content/grades/lop09.ts";
import { lop10 } from "../content/grades/lop10.ts";
import { lop05 } from "../content/grades/lop05.ts";

function lesson(book: typeof lop09 | typeof lop10 | typeof lop05, id: string) {
  for (const chapter of book.chapters) {
    const found = chapter.lessons.find((item) => item.id === id);
    if (found) return found;
  }
  throw new Error(`missing lesson ${id}`);
}

test("interactive quadratic demonstration renders and responds to the slider", () => {
  render(<GradeWidgetView kind="quadratic" />);
  const slider = screen.getByRole("slider", { name: "Hệ số a" });
  expect(slider).toBeInTheDocument();
  // y = a x² → at x=2, y = 4a; a=1 → 4, then a=2 → 8.
  expect(screen.getByText(/Tại x bằng 2, y bằng 4\./)).toBeInTheDocument();
  fireEvent.change(slider, { target: { value: "2" } });
  expect(screen.getByText(/Tại x bằng 2, y bằng 8\./)).toBeInTheDocument();
});

test("interactive linear demonstration renders and responds to coefficients", () => {
  render(<GradeWidgetView kind="linear" />);
  const b = screen.getByRole("slider", { name: "Số hạng b" });
  // y = a x + b → at x=1, y = a + b; a=2,b=1 → 3, then b=-1 → 1.
  expect(screen.getByText(/Tại x bằng 1, y bằng 3\./)).toBeInTheDocument();
  fireEvent.change(b, { target: { value: "-1" } });
  expect(screen.getByText(/Tại x bằng 1, y bằng 1\./)).toBeInTheDocument();
});

test("grade 9 quadratic lessons are wired to the quadratic demonstration", () => {
  for (const id of ["y-ax2", "doi-xung", "delta", "viete"]) {
    expect(lesson(lop09, id).widget, id).toBe("quadratic");
  }
});

test("grade 10 lessons are wired to interactive demonstrations", () => {
  expect(lesson(lop10, "do-thi").widget, "do-thi").toBe("quadratic");
  expect(lesson(lop10, "dau-tam-thuc").widget, "dau-tam-thuc").toBe("quadratic");
  expect(lesson(lop10, "duong-thang").widget, "duong-thang").toBe("linear");
});

test("triangle demonstration shows area changing with the base", () => {
  render(<GradeWidgetView kind="triangle" />);
  const base = screen.getByRole("slider", { name: /Đáy/ });
  // area = base × height ÷ 2; default 6×4÷2 = 12, then base=8 → 16.
  expect(screen.getByText(/6 × 4 ÷ 2 = 12\./)).toBeInTheDocument();
  fireEvent.change(base, { target: { value: "8" } });
  expect(screen.getByText(/8 × 4 ÷ 2 = 16\./)).toBeInTheDocument();
});

test("circle demonstration follows the grade-5 convention pi = 3.14", () => {
  render(<GradeWidgetView kind="circle" />);
  const radius = screen.getByRole("slider", { name: "Bán kính" });
  // r=2: diameter 4; r=4: diameter 8.
  expect(screen.getByText(/Đường kính = 4\./)).toBeInTheDocument();
  fireEvent.change(radius, { target: { value: "4" } });
  expect(screen.getByText(/Đường kính = 8\./)).toBeInTheDocument();
  expect(screen.getByText(/π = 3,14/)).toBeInTheDocument();
});

test("grade 5 area and circle lessons are wired to the new demonstrations", () => {
  expect(lesson(lop05, "tam-giac-thang").widget, "tam-giac-thang").toBe("triangle");
  expect(lesson(lop05, "hinh-tron-5").widget, "hinh-tron-5").toBe("circle");
});
