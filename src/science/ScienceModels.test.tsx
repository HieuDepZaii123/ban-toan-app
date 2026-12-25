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
  expect(byId["thang-ph"]!.metrics(10)[0]!.value).toBeCloseTo(2, 9);
  expect(Math.round(-Math.log10(0.0005) * 10) / 10).toBe(byId["thang-ph"]!.short.answer);
  expect(Math.round(byId["vi-khuan"]!.metrics(20)[0]!.value)).toBe(266);
  expect(byId["vi-khuan"]!.curve(160 / 60, 20)).toBeCloseTo(25.6, 9);
  expect(byId["decibel"]!.metrics(10)[0]!.value).toBeCloseTo(80, 9);
  expect(byId["decibel"]!.metrics(20)[0]!.value).toBeLessThan(90);
  expect(Math.round(byId["nhiet-do-do-cao"]!.metrics(25)[0]!.value * 10) / 10).toBe(6.5);
  expect(byId["nhiet-do-do-cao"]!.curve(2.3, 25)).toBeCloseTo(12, 9);
  expect(byId["sai-so-khao-sat"]!.metrics(400)[0]!.value).toBeCloseTo(5, 9);
  expect(byId["sai-so-khao-sat"]!.curve(625, 0)).toBeCloseTo(4, 9);
  expect(new Set(MODEL_LESSONS.map((lesson) => lesson.id)).size).toBe(MODEL_LESSONS.length);
});

test("the chemistry lesson renders fractions with KaTeX and checks all three exam parts", () => {
  const { container } = renderAt("/khoa-hoc/hoa", <ScienceModels area="hoa" lang="vi" />);
  expect(container.querySelector(".model-formula .katex .mfrac")).not.toBeNull();
  expect(container.querySelector(".katex-error")).toBeNull();
  const exam = within(screen.getAllByRole("region", { name: "Luyện theo cấu trúc đề" })[0]!);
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
