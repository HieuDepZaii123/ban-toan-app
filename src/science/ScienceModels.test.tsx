import { findLesson } from "../content/grades/lessons.ts";
import { loadGradeBook } from "../content/grades/load.ts";
import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderAt } from "../test/render.tsx";
import { sciences } from "./catalog.ts";
import { appliedModels } from "./appliedModels.ts";
import { emptyWork, readWork, saveWork, modelScore } from "./modelProgress.ts";
import { flight, MODEL_LESSONS } from "./scienceModels.ts";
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

test("every catalog area has a model, including Python", () => {
  expect(new Set(MODEL_LESSONS.map(l => l.area))).toEqual(new Set(sciences.map(s => s.id)));
  const { container } = renderAt("/khoa-hoc/python", <ScienceModels area="python" lang="en" />);
  expect(container.querySelector(".model-lesson")).toHaveTextContent("How many stars does the loop print?");
});

test("a fixed true/false pattern cannot solve the model lessons", () => {
  const positions = [0, 1, 2, 3];
  const hits = positions.map(i => MODEL_LESSONS.filter(l => l.tf.items[i]!.truth).length);
  const best = hits.reduce((sum, n) => sum + Math.max(n, MODEL_LESSONS.length - n), 0);
  expect(best).toBeLessThanOrEqual(0.6 * MODEL_LESSONS.length * 4);
  for (const i of positions) expect(MODEL_LESSONS.some(l => l.mcq.answer === i)).toBe(true);
});

test("links back to grade lessons use real lesson IDs", async () => {
  for (const { links } of MODEL_LESSONS) {
    for (const { href } of links) {
      if (!href.startsWith("/kien-thuc/")) continue;
      const [, , grade, id] = href.split("/");
      const book = await loadGradeBook(Number(grade));
      expect(book && findLesson(book, id!), href).toBeTruthy();
    }
  }
});

test.each([
  ["doi-song", 18, "−0,5", "−10"],
  ["sinh-hoc", 2.5, "390,6", "400"],
] as const)("the chart follows the marker beyond the default scale for %s", (area, value, metric, tick) => {
  const { container } = renderAt("/khoa-hoc/" + area, <ScienceModels area={area} lang="vi" />);
  const card = container.querySelectorAll(".model-lesson")[area === "doi-song" ? 0 : 1]!;
  fireEvent.change(card.querySelector("input[type=range]")!, { target: { value } });
  expect(card.querySelector(".model-metrics")).toHaveTextContent(metric);
  const chart = card.querySelector(".model-chart")!;
  expect(chart.querySelector(".dot")).not.toBeNull();
  expect(chart).toHaveTextContent(tick);
});

test("English options and hints match the language of the exercise", () => {
  const { container } = renderAt("/en/khoa-hoc/thong-ke", <ScienceModels area="thong-ke" lang="en" />);
  const exam = within(container.querySelector<HTMLElement>(".model-exam")!);
  fireEvent.click(exam.getByRole("button", { name: /double/i }));
  expect(exam.getByRole("status")).toHaveTextContent(/square root/i);
  fireEvent.click(exam.getByRole("button", { name: /quadruple/i }));
  expect(exam.getByRole("status")).toHaveTextContent(/^Correct/);
  fireEvent.change(exam.getByLabelText("Your answer"), { target: { value: "25" } });
  fireEvent.click(exam.getAllByRole("button", { name: "Check" })[1]!);
  expect(exam.getAllByRole("status")[1]).toHaveTextContent(/0\.04/);
});

test("3D launches agree with the 2D chart at every angle and stop at landing", () => {
  const model = MODEL_LESSONS.find(lesson => lesson.id === "nem-xien")!;
  for (let angle = 15; angle <= 75; angle += 5) {
    const trajectory = flight(angle);
    const other = flight(90 - angle);
    const peak = trajectory.at(trajectory.duration / 2);
    expect(trajectory.distance).toBeCloseTo(other.distance, 9);
    expect(peak.y).toBeCloseTo(model.metrics(angle)[1]!.value, 9);
    expect(peak.y).toBeCloseTo(model.curve(peak.x, angle), 9);
    expect(trajectory.at(10).y).toBe(0);
    expect(trajectory.at(10).x).toBeCloseTo(trajectory.distance, 9);
    if (angle < 45) expect(trajectory.duration).toBeLessThan(other.duration);
  }
});

test("applied lessons match independent example, choice, true/false and challenge answers", () => {
  const expected: Record<string, [number, number, string, number]> = {
    "tong-vong-lap": [36, 15, "TFFT", 12],
    "trung-binh-bon-lan": [10, 8, "FTTF", 30],
    "vuon-chu-vi": [84, 96, "TFTF", 7],
    "gia-ve": [1200, 800, "FTFT", 25],
    "coupon-trai-phieu": [30, 40, "TTFF", 7],
    "no-tren-von": [1.5, 1, "FFTT", 80],
    "gia-tri-hien-tai": [100, 121, "TTTF", 1],
    "hoa-von-so-tay": [-30, 30, "FFFT", 30],
    "sai-so-tuyet-doi": [7/3, 2, "FTTT", 3],
    "phuc-hoi-chi-so": [25, 100, "TFFF", 150],
    "tim-nhi-phan": [6, 3, "FFTF", 31],
    "luoi-the": [3, 2, "TTFT", 688],
    "be-nuoc": [50, 35, "TFTF", 20],
  };
  expect(appliedModels.map(l => l.id).sort()).toEqual(Object.keys(expected).sort());
  for (const l of appliedModels) {
    const [start, choice, truths, short] = expected[l.id]!;
    const { min, max, step, initial } = l.slider;
    expect(l.metrics(initial)[0]!.value, l.id).toBeCloseTo(start, 8);
    expect(l.mcq.options[l.mcq.answer], l.id).toEqual([String(choice), String(choice)]);
    expect(l.tf.items.map(i => i.truth ? "T" : "F").join(""), l.id).toBe(truths);
    expect(l.short.answer, l.id).toBe(short);
    for (let x = min; x <= max; x += step) {
      const y = l.curve(x, x);
      expect(l.marker(x), l.id).toEqual([x, y]);
      expect(y, l.id).toBeGreaterThanOrEqual(l.chart.yTicks[0]!);
      expect(y, l.id).toBeLessThanOrEqual(l.chart.yMax);
      expect(l.metrics(x).every(m => Number.isFinite(m.value)), l.id).toBe(true);
    }
  }
});

test("a saved simulation resumes by ID across languages and resets only itself", () => {
  const lesson = MODEL_LESSONS.find(l => l.id === "coupon-trai-phieu")!;
  const first = renderAt("/khoa-hoc/tai-chinh", <ScienceModels area="tai-chinh" lang="vi" />);
  fireEvent.change(screen.getByRole("slider"), { target: { value: "7.5" } });
  fireEvent.click(screen.getByRole("button", { name: /^B\. 40/ }));
  ["Đúng", "Đúng", "Sai", "Sai"].forEach((name, i) => {
    fireEvent.click(within(screen.getByRole("group", { name: "Ý " + "abcd"[i] })).getByRole("button", { name }));
  });
  fireEvent.change(screen.getByLabelText("Đáp số của bạn"), { target: { value: "7,0" } });
  expect(modelScore(lesson, readWork(lesson)).right).toBe(1);
  screen.getAllByRole("button", { name: "Kiểm tra" }).forEach(b => fireEvent.click(b));
  first.unmount();
  const saved = readWork(lesson);
  expect(modelScore(lesson, saved).right).toBe(6);
  renderAt("/en/khoa-hoc/tai-chinh?mo-phong=coupon-trai-phieu", <ScienceModels area="tai-chinh" lang="en" />);
  expect(screen.getByRole("slider")).toHaveValue("7.5");
  expect(screen.getByLabelText("Your answer")).toHaveValue("7,0");
  expect(screen.getByRole("button", { name: /^B\. 40/ })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("4 of 4 statements right.")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Your answer"), { target: { value: "8" } });
  expect(modelScore(lesson, readWork(lesson)).right).toBe(5);
  const other = MODEL_LESSONS[0]!;
  saveWork(other, { ...emptyWork(other), updated: 5, mcq: 0 });
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
  try { fireEvent.click(screen.getByRole("button", { name: "Reset this lesson" })); }
  finally { confirm.mockRestore(); }
  expect(readWork(lesson)).toEqual(emptyWork(lesson));
  expect(readWork(other).mcq).toBe(0);
});

test("corrupt or blocked storage cannot mark an unfinished answer correct", () => {
  const lesson = MODEL_LESSONS[0]!;
  const key = "ban-toan:science:model:v1:" + lesson.id;
  localStorage.setItem(key, "{");
  expect(readWork(lesson)).toEqual(emptyWork(lesson));
  localStorage.setItem(key, JSON.stringify({ updated: 42, value: 500, mcq: -1, tf: [false, "true"], tfChecked: true, shortChecked: true }));
  expect(readWork(lesson)).toEqual({ ...emptyWork(lesson), updated: 42, tf: { 0: false } });
  const blocked = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw Error("blocked"); });
  try {
    renderAt("/khoa-hoc/hoa", <ScienceModels area="hoa" lang="vi" />);
    fireEvent.click(screen.getByRole("button", { name: /^B\. 25%/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("không thể lưu");
    expect(screen.getByText(/^Đúng\./)).toBeInTheDocument();
  } finally { blocked.mockRestore(); }
});
