import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect } from "vitest";
import { setLang } from "../lib/store.ts";
import { ParameterPractice } from "./ParameterPractice.tsx";
import { exercises } from "./solidExercises.ts";

test("distinguishes tank volume from a partial fill and marks rounded values", () => {
  setLang("vi");
  render(<ParameterPractice />);
  fireEvent.click(screen.getByText(/Bài tập chứa/));
  const choose = (n: number) => fireEvent.change(screen.getByRole("combobox"), {target: {value: String(n)}});
  choose(1);
  fireEvent.change(screen.getByRole("slider"), {target: {value: "5"}});
  expect(screen.getByText("Lượng nước ở mức 80% = 100 L")).toBeVisible();
  expect(screen.getByText("Dung tích toàn bể = 125 L")).toBeVisible();
  choose(2);
  expect(screen.getByText("Thể tích ≈ 10,667 m³")).toBeVisible();
  fireEvent.change(screen.getByRole("slider"), {target: {value: "2.25"}});
  expect(screen.getByText("Thể tích = 12 m³")).toBeVisible();
  choose(10);
  expect(screen.getByText("Sáp cho một khuôn = 84 cm³")).toBeVisible();
});

test("sample quantities at thresholds and extrema", () => {
  const cases: [number, number][] = [[4,160],[5,100],[2.25,12],[4,80],[20,2000*Math.SQRT2/3],
    [5,150*Math.PI],[5,100*Math.PI],[15,900*Math.PI],[7,686*Math.PI/3],[5,700*Math.PI],[4,84]];
  expect(exercises).toHaveLength(cases.length);
  cases.forEach(([x,y], i) => expect(exercises[i]?.measure(x)).toBeCloseTo(y));
  expect(exercises[8].measure(6)).toBeLessThan(500);
  expect(exercises[10].measure(10/3)*3).toBeCloseTo(210);
});
test("switching problems resets answers and samples in both languages", () => {
  for (const i of [0, 1] as const) {
    setLang(i ? "en" : "vi");
    const { unmount } = render(<ParameterPractice />);
    fireEvent.click(screen.getByText(/Real-world|Bài tập chứa/));
    exercises.forEach((item, n) => {
      fireEvent.change(screen.getByRole("combobox"), {target:{value:String(n)}});
      expect(screen.getByText(item.question[i])).toBeVisible();
      const slider = screen.getByRole("slider");
      expect(slider).toHaveValue(String(item.start));
      fireEvent.change(slider, {target:{value:String(item.max)}});
      expect(slider).toHaveValue(String(item.max));
      expect(screen.getByText(item.answer[i])).not.toBeVisible();
      fireEvent.click(screen.getByText(/Solution and interpretation|Lời giải và ý nghĩa/));
      expect(screen.getByText(item.answer[i])).toBeVisible();
      expect(screen.getByText((_, node) => node?.tagName === "P" && !!node.textContent?.includes(item.meaning[i]))).toBeVisible();
    });
    unmount();
  }
  setLang("vi");
});
