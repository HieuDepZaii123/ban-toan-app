import { screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { questionsForGrade } from "../grades/practiceBank.ts";
import { GRADE_PRACTICE_KEY } from "../grades/practiceStore.ts";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { THPT_KEY } from "../thpt/store.ts";
import { GradePracticePage } from "./GradePracticePage.tsx";

test.each(["legacy", "legacy first", "canonical first"])("resumes grade practice after reload (%s)", (order) => {
  setLang("en");
  const oldId = "l10-dinh-3";
  const id = `quick-${oldId}`;
  const question = questionsForGrade(10).find(item => item.id === id)!;
  const legacy = { [`10:${oldId}`]: order === "legacy" ? question.answer : (question.answer + 1) % 4 };
  const current = { [`10:${id}`]: question.answer };
  const picks = order === "legacy" ? legacy : order === "legacy first" ? { ...legacy, ...current } : { ...current, ...legacy };
  localStorage.setItem(GRADE_PRACTICE_KEY, JSON.stringify({ at: { "10": oldId }, picks }));
  const thpt = JSON.stringify({ at: oldId, picks: { [oldId]: 2 } });
  localStorage.setItem(THPT_KEY, thpt);

  for (let visit = 0; visit < 2; visit++) {
    const page = renderAt("/luyen-lop/10", <GradePracticePage path="/luyen-lop/10" />);
    const card = within(screen.getByRole("article"));
    expect(card.getByText("Right.")).toBeVisible();
    expect(card.getByText("Exercise type: Quadratic functions")).toBeVisible();
    const saved = JSON.parse(localStorage.getItem(GRADE_PRACTICE_KEY)!);
    expect(saved.at["10"]).toBe(id);
    expect(saved.picks[`10:${id}`]).toBe(question.answer);
    expect(localStorage.getItem(THPT_KEY)).toBe(thpt);
    page.unmount();
  }
});
