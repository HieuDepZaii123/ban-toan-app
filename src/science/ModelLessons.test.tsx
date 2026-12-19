import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import katex from "katex";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { scienceLessons } from "./lessons.ts";
import { scienceById } from "./catalog.ts";

const lesson = scienceLessons["may-hoc"];

test("seventeen model lessons retain the original practice and render maths", () => {
  expect(scienceById("may-hoc")?.title).toBe("Toán trong học máy");
  const layers = [lesson.basic, lesson.exam, lesson.adv];
  expect(layers.map(layer => layer.models?.length)).toEqual([5, 7, 5]);
  expect(layers.map(layer => layer.extraDrills?.length ?? 0)).toEqual([1, 0, 0]);
  for (const { bits, bitsEn, drill } of layers.flatMap(layer => layer.models ?? [])) {
    for (const text of [...bits, ...bitsEn, drill.q, drill.qEn, drill.answer, drill.answerEn,
      ...drill.steps, ...(drill.stepsEn ?? [])]) {
      expect(text).toBeTruthy();
      const parts = text!.split("$");
      expect(parts.length % 2).toBe(1);
      parts.forEach((part, i) => {
        if (i % 2) katex.renderToString(part, { throwOnError: true });
      });
    }
  }
});

test.each(["vi", "en"] as const)("model practice in %s", lang => {
  setLang(lang);
  render(<ScienceStudy id="may-hoc" />);
  const en = lang === "en";
  const first = en ? "Foundations" : "Cơ bản";
  for (const [name, layer] of [
    [first, lesson.basic],
    [en ? "Exam practice" : "Chuẩn thi", lesson.exam],
    [en ? "Advanced" : "Nâng cao", lesson.adv],
  ] as const) {
    fireEvent.click(screen.getByRole("tab", { name }));
    for (const model of layer.models ?? []) {
      const title = screen.getByText(en ? model.titleEn : model.title);
      fireEvent.click(title);
      const panel = within(title.closest("details")!);
      const slider = panel.getByRole("slider") as HTMLInputElement;
      const initial = slider.value;
      const metric = panel.getByRole("status").textContent;
      const svg = panel.getByRole("img");
      const original = svg.innerHTML;
      for (const value of [slider.min, slider.max]) {
        fireEvent.change(slider, { target: { value } });
        expect(svg.outerHTML).not.toMatch(/NaN|Infinity|undefined/);
      }
      expect(svg.innerHTML).not.toBe(original);
      expect(panel.getByRole("status").textContent).not.toBe(metric);
      fireEvent.click(panel.getByText(en ? "Reset" : "Đặt lại"));
      expect(slider.value).toBe(initial);
      expect(svg.innerHTML).toBe(original);
      const answer = en ? "Answer:" : "Đáp số:";
      expect(panel.queryByText(answer)).toBeNull();
      fireEvent.click(panel.getByText(en ? "Hint" : "Gợi ý"));
      expect(panel.getByText(en ? "Next step" : "Bước tiếp")).toBeInTheDocument();
      fireEvent.click(panel.getByText(en ? "Solution" : "Lời giải"));
      expect(panel.getByText(answer)).toBeInTheDocument();
    }
  }
  fireEvent.click(screen.getByRole("tab", { name: first }));
  expect(screen.queryByText(en ? "Answer:" : "Đáp số:")).toBeNull();
  setLang("vi");
});
