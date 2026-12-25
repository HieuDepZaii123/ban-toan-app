import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { GradeDesk } from "../grades/GradeDesk.tsx";
import { thinkByGrade } from "../content/think/index.ts";
import { renderAt } from "../test/render.tsx";
import { ThinkHub } from "./ThinkHub.tsx";

test("the thinking hub links every grade and the lab topics", () => {
  const view = renderAt("/tu-duy", <ThinkHub />);
  expect(screen.getByRole("heading", { name: "Tư duy và sáng tạo" })).toBeVisible();
  for (let grade = 1; grade <= 12; grade += 1) {
    expect(view.container.querySelector(`a[href="/kien-thuc/${grade}/tu-duy"]`)).toBeTruthy();
  }
  expect(view.container.querySelector('a[href="/t/quadratic?tab=lam"]')).toBeTruthy();
});

test("a grade's thinking page shows its problems with a hint behind a click", async () => {
  renderAt("/kien-thuc/7/tu-duy", <GradeDesk />);
  expect(await screen.findByRole("heading", { name: "Bài tập tư duy và sáng tạo" }, { timeout: 15000 })).toBeVisible();
  const first = thinkByGrade[7]![0]!;
  expect(screen.getByText(first.title.vi, { exact: false })).toBeTruthy();
  const hint = screen.getAllByText(/Gợi ý/)[0]!;
  fireEvent.click(hint);
}, 20000);
