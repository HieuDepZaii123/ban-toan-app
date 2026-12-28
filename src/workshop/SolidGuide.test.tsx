import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect } from "vitest";
import { setLang } from "../lib/store.ts";
import { MoreSolids, SolidGuide } from "./SolidGuide.tsx";
import { extraMeasure, cutMeasures, solidLessons } from "./solidLessons.ts";
import type { SolidKind } from "./solids.ts";

test("special lengths and areas use the current model", () => {
  const p = { a: 6, b: 4, h: 12 };
  expect(extraMeasure("chop", p)[2]).toBe(5);
  expect(extraMeasure("hop", { a: 3, b: 4, h: 12 })[2]).toBe(13);
  expect(extraMeasure("lang", { a: 3, b: 4, h: 6 })[2]).toBe(72);
  expect(extraMeasure("cau", p)[2]).toBeCloseTo(36 * Math.PI);
  expect(extraMeasure("non", { ...p, a: 3 })[2]).toBe(5);
});
test("frustum volumes match subtraction of similar solids", () => {
  for (const [R, r, h] of [
    [5, 2, 4],
    [9, 3, 1],
    [15, 14, 15],
  ] as const) {
    const H = (h * R) / (R - r);
    for (const k of ["cone", "square"] as const) {
      const scale = k === "cone" ? Math.PI : 1;
      const result = cutMeasures(k, R, r, h)!;
      expect(result.volume).toBeCloseTo((scale * (R * R * H - r * r * (H - h))) / 3);
      expect(result.total - result.side).toBeCloseTo(scale * (R * R + r * r));
    }
  }
  expect(cutMeasures("square", 8, 2, 4)).toEqual({ side: 100, total: 168, volume: 112 });
  expect(cutMeasures("cone", 5, 2, 4)!.side).toBeCloseTo(35 * Math.PI);
  expect(cutMeasures("half", 3, 0, 0)!.total).toBeCloseTo(27 * Math.PI);
  expect(cutMeasures("half", 3, 0, 0)!.volume).toBeCloseTo(18 * Math.PI);
  expect(cutMeasures("square", 2, 2, 4)).toBeNull();
  expect(cutMeasures("cone", 4, 1, 0)).toBeNull();
  expect(cutMeasures("half", -3, 0, 0)).toBeNull();
});
test("all contextual lessons explain the example in both languages", () => {
  for (const lang of ["vi", "en"] as const) {
    setLang(lang);
    for (const kind of Object.keys(solidLessons) as SolidKind[]) {
      const lesson = solidLessons[kind],
        i = lang === "vi" ? 0 : 1;
      const { unmount } = render(<SolidGuide kind={kind} params={{ a: 6, b: 4, h: 5 }} />);
      fireEvent.click(screen.getByText(/Nhận biết và suy luận|Recognize and reason/));
      fireEvent.click(screen.getByText(lesson.question[i]));
      expect(screen.getByText(lesson.answer[i])).toBeVisible();
      unmount();
    }
  }
});
test("interactive sections constrain the smaller base and change units", () => {
  setLang("vi");
  render(<MoreSolids />);
  fireEvent.click(screen.getByText(/Đếm đỉnh/));
  fireEvent.change(screen.getByLabelText("Số cạnh đáy n"), { target: { value: "5" } });
  expect(screen.getByText("3n = 15")).toBeVisible();
  fireEvent.click(screen.getByText("Bán cầu, nón cụt và chóp cụt đều"));
  fireEvent.click(screen.getByText("Hình chóp cụt đều đáy vuông"));
  fireEvent.change(screen.getByLabelText("a (cm)"), { target: { value: "8" } });
  expect(screen.getByText(/112 cm³/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("a (cm)"), { target: { value: "2" } });
  expect(screen.getByLabelText("b (cm)")).toHaveValue("1");
  fireEvent.click(screen.getByText("Bán cầu"));
  expect(screen.queryByLabelText("h (cm)")).toBeNull();
});
