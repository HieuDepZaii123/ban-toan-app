import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { GradeWidgetView } from "./GradeWidgets.tsx";
import { lop09 } from "../content/grades/lop09.ts";
import { lop10 } from "../content/grades/lop10.ts";
import { lop05 } from "../content/grades/lop05.ts";
import { lop04 } from "../content/grades/lop04.ts";
import { lop06 } from "../content/grades/lop06.ts";
import { lop08 } from "../content/grades/lop08.ts";
import { lop11 } from "../content/grades/lop11.ts";
import { GradeFigure } from "./GradeFigure.tsx";

function lesson(book: typeof lop04 | typeof lop05 | typeof lop06 | typeof lop08 | typeof lop09 | typeof lop10 | typeof lop11, id: string) {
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

test("area demonstration switches from a triangle to a trapezoid", () => {
  render(<GradeWidgetView kind="area" />);
  const base = screen.getByRole("slider", { name: /Đáy/ });
  // Triangle: 6×4÷2 = 12; trapezoid: (6+3)×4÷2 = 18.
  expect(screen.getByText(/6 × 4 ÷ 2 = 12\./)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hình thang" }));
  expect(screen.getByText(/\(6 \+ 3\) × 4 ÷ 2 = 18\./)).toBeInTheDocument();
  fireEvent.change(base, { target: { value: "8" } });
  expect(screen.getByText(/\(8 \+ 3\) × 4 ÷ 2 = 22\./)).toBeInTheDocument();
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
  expect(lesson(lop05, "tam-giac-thang").widget, "tam-giac-thang").toBe("area");
  expect(lesson(lop05, "hinh-tron-5").widget, "hinh-tron-5").toBe("circle");
});

test("unit-circle demonstration updates sine and cosine with the angle", () => {
  render(<GradeWidgetView kind="unit-circle" />);
  const angle = screen.getByRole("slider", { name: "Góc θ" });
  expect(screen.getByText(/cos θ ≈ 0\.50; sin θ ≈ 0\.87\./)).toBeInTheDocument();
  fireEvent.change(angle, { target: { value: "180" } });
  expect(screen.getByText(/θ = 180°\. cos θ ≈ -1\.00; sin θ ≈ 0\.00\./)).toBeInTheDocument();
});

test("new diagrams are wired to the lessons they explain", () => {
  expect(lesson(lop04, "vuong-song").figure).toBe("parallel-lines");
  expect(lesson(lop04, "trung-binh-4").figure).toBe("bar");
  expect(lesson(lop05, "mot-phan-tram").figure).toBe("percent-bar");
  expect(lesson(lop05, "doc-quat").figure).toBe("pie");
  expect(lesson(lop06, "hon-so").figure).toBe("mixed-number");
  expect(lesson(lop08, "binh-phuong-tong").figure).toBe("area-model");
  expect(lesson(lop09, "bpt-mot-an").figure).toBe("number-line");
  expect(lesson(lop09, "canh-lg").figure).toBe("right-triangle");
  expect(lesson(lop10, "tich-vh").figure).toBe("vector-plane");
  expect(lesson(lop11, "goc-lg").widget).toBe("unit-circle");
});

test("new static diagrams have accessible descriptions", () => {
  for (const kind of ["pie", "percent-bar", "mixed-number", "area-model", "number-line", "right-triangle", "vector-plane", "parallel-lines"] as const) {
    const { unmount } = render(<GradeFigure kind={kind} />);
    expect(screen.getByRole("img", { name: /.+/ })).toBeInTheDocument();
    unmount();
  }
});
