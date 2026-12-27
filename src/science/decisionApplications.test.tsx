import { fireEvent, render, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { DecisionLab } from "./DecisionLab.tsx";
import { applications } from "./decisionApplications.ts";
import { cases, type Field, type Level } from "./decisionMath.ts";

const defaults: [Field, Level, number, number][] = [
  ["tai-chinh", "basic", 1, 2], ["tai-chinh", "exam", 1, 0], ["tai-chinh", "adv", 0, 1],
  ["kinh-te", "basic", 1, 0], ["kinh-te", "exam", 0, 1], ["kinh-te", "adv", 1, 0],
];

for (const [field, level, initial, alternate] of defaults) {
  for (const lang of ["vi", "en"] as const) {
    test(`${field} ${level} ${lang} · feedback follows the data and clears on changes`, () => {
      const i = lang === "vi" ? 0 : 1;
      const scenario = applications[field][level];
      const lab = render(<DecisionLab field={field} level={level} lang={lang} onPractice={() => {}} />);
      const panel = within(lab.getByRole("group", { name: scenario.title[i] }));
      expect(panel.getByText(scenario.question[i])).toBeVisible();
      const correct = i ? "Correct." : "Chính xác.";
      const again = i ? "Try again." : "Thử lại nhé.";
      const option = (k: number) => panel.getByRole("button", { name: scenario.choices[k]![i] });
      expect(panel.queryByText(correct)).toBeNull();
      fireEvent.click(option(alternate));
      expect(panel.getByText(again)).toBeVisible();
      fireEvent.click(option(initial));
      expect(panel.getByText(correct)).toBeVisible();
      expect(option(alternate)).toHaveAttribute("aria-pressed", "false");
      fireEvent.click(panel.getByText(scenario.experiment[0][i], { exact: false }));
      expect(panel.queryByText(correct)).toBeNull();
      fireEvent.click(option(alternate));
      expect(panel.getByText(correct)).toBeVisible();
      const sliders = lab.getAllByRole("slider");
      sliders.forEach((slider, k) => expect(slider).toHaveValue(String(scenario.experiment[1][k])));
      fireEvent.change(sliders[0]!, { target: { value: "0" } });
      expect(panel.queryByText(correct)).toBeNull();
      expect(option(alternate)).toHaveAttribute("aria-pressed", "false");
      fireEvent.click(option(initial));
      fireEvent.click(panel.getByText(i ? "Start over" : "Làm lại từ đầu"));
      expect(panel.queryByText(correct)).toBeNull();
      expect(panel.queryByText(again)).toBeNull();
      sliders.forEach((slider, k) => expect(slider).toHaveValue(String(cases[field][level].controls[k]![4])));
    });
  }
}

test("cash reserve, loan cap and fee-adjusted net present values include exact fits and ties", () => {
  const { basic, exam, adv } = applications["tai-chinh"];
  expect(basic.assess(5, 9, String).correct).toEqual([0]);
  expect(basic.assess(5, 10, String).correct).toEqual([1]);
  expect(basic.assess(4, 10, String).correct).toEqual([2]);
  expect(exam.assess(0, 10, String).correct).toEqual([2]);
  expect(exam.assess(0, 11, String).correct).toEqual([0]);
  expect(adv.assess(0, 122, String).correct).toEqual([0, 1]);
  expect(adv.assess(20, 144, String).correct).toEqual([0, 2]);
  expect(adv.assess(30, 168, String).correct).toEqual([2]);
});

test("cake orders, tax targets and separate sales respect constraints at the boundaries", () => {
  const { basic, exam, adv } = applications["kinh-te"];
  expect(basic.assess(8, 16, String).correct).toEqual([0]);
  expect(basic.assess(9, 15, String).correct).toEqual([1]);
  expect(basic.assess(20, 18, String).correct).toEqual([2]);
  for (const [tax, outcome] of [[0, 2], [15, 0], [30, 1], [90, 3], [105, 3]] as const)
    expect(exam.assess(tax, 0, String).correct).toEqual([outcome]);
  expect(adv.assess(40, 44, String).correct).toEqual([0]);
  expect(adv.assess(41, 44, String).correct).toEqual([1]);
  expect(adv.assess(40, 45, String).correct).toEqual([2]);
  expect(adv.assess(40, 46, String).correct).toEqual([2]);
});
