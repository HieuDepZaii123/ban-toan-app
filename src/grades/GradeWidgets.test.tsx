/// <reference types="node" />
import { readFileSync } from "node:fs";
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
import { lop01 } from "../content/grades/lop01.ts";
import { lop02 } from "../content/grades/lop02.ts";
import { lop03 } from "../content/grades/lop03.ts";
import { lop07 } from "../content/grades/lop07.ts";
import { lop12 } from "../content/grades/lop12.ts";
import { GradeFigure } from "./GradeFigure.tsx";

const styles = readFileSync("src/styles.css", "utf8");

function lesson(book: typeof lop01 | typeof lop02 | typeof lop03 | typeof lop04 | typeof lop05 | typeof lop06 | typeof lop07 | typeof lop08 | typeof lop09 | typeof lop10 | typeof lop11 | typeof lop12, id: string) {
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

test("interactive demonstrations follow the interface language", () => {
  render(<GradeWidgetView kind="quadratic" lang="en" />);
  expect(screen.getByRole("slider", { name: "Coefficient a" })).toBeInTheDocument();
  expect(screen.getByText(/At x = 2, y = 4\./)).toBeInTheDocument();
  expect(screen.queryByText(/Hệ số a/)).not.toBeInTheDocument();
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
    expect(lesson(lop09, id).widget, id).toBe(["delta", "viete"].includes(id) ? "quadratic-general" : "quadratic");
  }
});

test("grade 10 lessons are wired to interactive demonstrations", () => {
  expect(lesson(lop10, "do-thi").widget, "do-thi").toBe("quadratic");
  expect(lesson(lop10, "dau-tam-thuc").widget, "dau-tam-thuc").toBe("quadratic");
  expect(lesson(lop10, "duong-thang").widget, "duong-thang").toBe("linear");
});

test("area demonstration switches from a triangle to a trapezoid", () => {
  const { container } = render(<GradeWidgetView kind="area" />);
  const base = screen.getByRole("slider", { name: /Đáy/ });
  // Triangle: 6×4÷2 = 12; trapezoid: (6+3)×4÷2 = 18.
  expect(screen.getByText(/6 × 4 ÷ 2 = 12\./)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hình thang" }));
  expect(screen.getByText(/\(6 \+ 3\) × 4 ÷ 2 = 18\./)).toBeInTheDocument();
  const points = container.querySelector("polygon")?.getAttribute("points")?.split(" ").map((point) => point.split(",").map(Number));
  expect(points).toHaveLength(4);
  const pointX = (index: number) => Number(points?.[index]?.[0]);
  expect(pointX(2) - pointX(3)).toBeLessThan(pointX(1) - pointX(0));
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
  expect(lesson(lop01, "xem-gio").figure).toBe("clock");
  expect(lesson(lop01, "xem-lich").figure).toBe("calendar");
  expect(lesson(lop01, "hinh-quen").figure).toBe("basic-shapes");
  expect(lesson(lop02, "met-cm").figure).toBe("ruler");
  expect(lesson(lop03, "nhan-hai-chu").figure).toBe("multiplication-model");
  expect(lesson(lop04, "vuong-song").figure).toBe("parallel-lines");
  expect(lesson(lop04, "trung-binh-4").figure).toBe("bar");
  expect(lesson(lop05, "mot-phan-tram").figure).toBe("percent-bar");
  expect(lesson(lop05, "doc-quat").figure).toBe("pie");
  expect(lesson(lop05, "ban-do").figure).toBe("map-scale");
  expect(lesson(lop05, "chuyen-dong").figure).toBe("motion-graph");
  expect(lesson(lop06, "hon-so").figure).toBe("mixed-number");
  expect(lesson(lop07, "dai-luong-ti-le").figure).toBe("proportion");
  expect(lesson(lop08, "binh-phuong-tong").figure).toBe("area-model");
  expect(lesson(lop08, "pitago").figure).toBe("pythagorean");
  expect(lesson(lop09, "bpt-mot-an").figure).toBe("number-line");
  expect(lesson(lop09, "canh-lg").figure).toBe("right-triangle");
  expect(lesson(lop10, "he-bpt").figure).toBe("feasible-region");
  expect(lesson(lop10, "do-thi").figure).toBe("parabola");
  expect(lesson(lop10, "tich-vh").figure).toBe("vector-plane");
  expect(lesson(lop11, "goc-lg").widget).toBe("unit-circle");
  expect(lesson(lop11, "do-thi-lg").figure).toBe("sine-curve");
  expect(lesson(lop12, "dien-tich").figure).toBe("integral-area");
  expect(lesson(lop09, "doi-xung").figure).toBe("symmetry");
});

test("new static diagrams have accessible descriptions", () => {
  const kinds = [
    "pie", "percent-bar", "mixed-number", "area-model", "number-line", "right-triangle", "vector-plane", "parallel-lines",
    "clock", "calendar", "ruler", "multiplication-model", "map-scale", "motion-graph", "proportion", "feasible-region", "sine-curve", "integral-area",
    "basic-shapes", "pythagorean", "parabola", "symmetry",
  ] as const;
  for (const kind of kinds) {
    const { unmount } = render(<GradeFigure kind={kind} />);
    expect(screen.getByRole("img", { name: /.+/ })).toBeInTheDocument();
    unmount();
  }
});

test("grade figure descriptions follow the selected language", () => {
  const { rerender } = render(<GradeFigure kind="pythagorean" />);
  expect(screen.getByRole("img", { name: "Tam giác vuông có hai hình vuông dựng trên hai cạnh góc vuông" })).toBeInTheDocument();
  rerender(<GradeFigure kind="pythagorean" lang="en" />);
  expect(screen.getByRole("img", { name: "A right triangle with squares on its two legs" })).toBeInTheDocument();
});

test("grade figure labels inside the diagram follow the selected language", () => {
  const { rerender } = render(<GradeFigure kind="pie" lang="en" />);
  expect(screen.getByText("one quarter")).toBeInTheDocument();
  expect(screen.queryByText("một phần tư")).not.toBeInTheDocument();
  rerender(<GradeFigure kind="calendar" lang="en" />);
  expect(screen.getByText("MARCH")).toBeInTheDocument();
  expect(screen.getByText("31 days")).toBeInTheDocument();
  rerender(<GradeFigure kind="calendar" />);
  expect(screen.getByText("THÁNG 3")).toBeInTheDocument();
});

test("the square-area diagram uses square dimensions for the (a+b)^2 identity", () => {
  const { container } = render(<GradeFigure kind="area-model" />);
  const outer = container.querySelector("rect.grade-stroke");
  expect(outer?.getAttribute("width")).toBe(outer?.getAttribute("height"));
});


test.each([
  ["symmetry", 11, 68, 3.5],
  ["parabola", 14, 66, 3],
] as const)("%s has its vertex at the origin and symmetric samples on y = x²", (kind, scaleX, originY, scaleY) => {
  const { container } = render(<GradeFigure kind={kind} />);
  const points = container.querySelector("polyline")!.getAttribute("points")!
    .split(" ").map((point) => point.split(",").map(Number) as [number, number]);
  expect(points).toHaveLength(17);
  expect(points[8]).toEqual([80, originY]);
  points.forEach(([X, Y], index) => {
    const x = (X - 80) / scaleX;
    expect(x).toBe(-4 + index * 0.5);
    expect((originY - Y) / scaleY).toBeCloseTo(x ** 2);
    expect(Y).toBeLessThanOrEqual(originY);
    expect(X + points[16 - index]![0]).toBeCloseTo(160);
    expect(Y).toBeCloseTo(points[16 - index]![1]);
  });
  for (const marker of container.querySelectorAll("circle")) {
    expect(points).toContainEqual([Number(marker.getAttribute("cx")), Number(marker.getAttribute("cy"))]);
  }
});

test.each(["symmetry", "parabola", "motion-graph", "proportion", "sine-curve"] as const)(
  "%s keeps graph strokes unfilled under the application CSS",
  (kind) => {
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.append(style);
    try {
      const { container } = render(<GradeFigure kind={kind} />);
      const curves = container.querySelectorAll("polyline.grade-ink, path.grade-ink");
      expect(curves).toHaveLength(kind === "proportion" ? 2 : 1);
      // jsdom does not compute SVG fill reliably. Check which elements the CSS actually targets.
      const accentRules = Array.from(style.sheet!.cssRules).filter(
        (rule): rule is CSSStyleRule => rule instanceof CSSStyleRule
          && rule.style.getPropertyValue("fill") === "var(--accent)",
      );
      const hasAccentFill = (element: Element) => accentRules.some((rule) => element.matches(rule.selectorText));
      for (const curve of curves) {
        expect(curve).toHaveAttribute("fill", "none");
        expect(hasAccentFill(curve)).toBe(false);
      }
      expect(hasAccentFill(container.querySelector("text.grade-ink")!)).toBe(true);
    } finally {
      style.remove();
    }
  },
);

test("general quadratic handles Delta, Viete and degenerate coefficients", () => {
  render(<GradeWidgetView kind="quadratic-general" />);
  expect(screen.getByText(/Delta = 1/)).toBeInTheDocument();
  expect(screen.getByText(/tổng hai nghiệm = 3; tích hai nghiệm = 2/)).toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: "Hệ số b" }), { target: { value: "0" } });
  expect(screen.getByText(/Vô nghiệm thực/)).toBeInTheDocument();
  expect(screen.queryByText(/Viète:/)).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: "Hệ số c" }), { target: { value: "0" } });
  expect(screen.getByText(/Nghiệm kép/)).toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: "Hệ số a" }), { target: { value: "0" } });
  expect(screen.getByText(/Vô số nghiệm/)).toBeInTheDocument();
});
