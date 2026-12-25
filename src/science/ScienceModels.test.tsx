import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { MODEL_LESSONS } from "./scienceModels.ts";
import { ScienceModels } from "./ScienceModels.tsx";

test("every model lesson follows the template and its answers match the model", () => {
  for (const lesson of MODEL_LESSONS) {
    expect(lesson.steps.length, lesson.id).toBeGreaterThanOrEqual(3);
    expect(lesson.tf.items, lesson.id).toHaveLength(4);
    expect(lesson.links.length, lesson.id).toBeGreaterThan(0);
    for (const v of [lesson.slider.min, lesson.slider.initial, lesson.slider.max]) {
      for (const metric of lesson.metrics(v)) expect(Number.isFinite(metric.value), `${lesson.id} ${v}`).toBe(true);
    }
  }
  const byId = Object.fromEntries(MODEL_LESSONS.map((lesson) => [lesson.id, lesson]));
  expect(Math.round(byId["carbon-14"]!.metrics(40)[0]!.value / 100) * 100).toBe(7600);
  expect(Math.round(byId["quan-the-logistic"]!.curve(4, 0.5))).toBe(280);
  expect(byId["lay-lan-dich"]!.curve(9, 1.2)).toBeGreaterThanOrEqual(50);
  expect(byId["lay-lan-dich"]!.curve(8, 1.2)).toBeLessThan(50);
  expect(Math.round(byId["dong-dat"]!.curve(0.4, 0))).toBe(4);
  expect(byId["nem-xien"]!.metrics(30)[1]!.value).toBeCloseTo(5, 9);
  expect(byId["nem-xien"]!.metrics(45)[0]!.value).toBeCloseTo(40, 9);
});

test("the chemistry lesson renders fractions with KaTeX and checks all three exam parts", () => {
  const { container } = renderAt("/khoa-hoc/hoa", <ScienceModels area="hoa" lang="vi" />);
  expect(container.querySelector(".model-formula .katex .mfrac")).not.toBeNull();
  expect(container.querySelector(".katex-error")).toBeNull();
  const exam = within(screen.getByRole("region", { name: "Luyện theo cấu trúc đề" }));
  fireEvent.click(exam.getByRole("button", { name: /^B\. 25%/ }));
  expect(exam.getByText(/^Đúng\./)).toBeInTheDocument();
  const truths = [true, false, true, false];
  truths.forEach((truth, i) => {
    const group = exam.getByRole("group", { name: `Ý ${"abcd"[i]}` });
    fireEvent.click(within(group).getByRole("button", { name: truth ? "Đúng" : "Sai" }));
  });
  fireEvent.click(exam.getAllByRole("button", { name: "Kiểm tra" })[0]!);
  expect(exam.getByText("Đúng 4/4 ý.")).toBeInTheDocument();
  fireEvent.change(exam.getByLabelText("Đáp số của bạn"), { target: { value: "7 600" } });
  fireEvent.click(exam.getAllByRole("button", { name: "Kiểm tra" })[1]!);
  expect(exam.getAllByText(/Đúng\./).length).toBeGreaterThanOrEqual(2);
});

test("an area with no model lessons renders nothing", () => {
  const { container } = renderAt("/khoa-hoc/python", <ScienceModels area="python" lang="en" />);
  expect(container).toBeEmptyDOMElement();
});
