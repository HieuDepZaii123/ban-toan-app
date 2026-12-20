import { StrictMode } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { questionsForGrade } from "../../grades/practiceBank.ts";
import { GRADE_PRACTICE_KEY } from "../../grades/practiceStore.ts";
import { RouteProvider } from "../../lib/route.tsx";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { THPT_KEY } from "../../thpt/store.ts";
import { GradePracticePage } from "./GradePracticePage.tsx";

test("saves one position per move and resumes each grade on a route change", () => {
  setLang("en");
  const saved = () => JSON.parse(localStorage.getItem(GRADE_PRACTICE_KEY)!);
  const writes = vi.spyOn(Storage.prototype, "setItem");
  const grade = (n: number) => <StrictMode><RouteProvider><GradePracticePage path={`/luyen-lop/${n}`} /></RouteProvider></StrictMode>;
  const view = render(grade(10));
  const next = () => fireEvent.click(screen.getByRole("button", { name: /Next/ }));
  writes.mockClear();
  next();
  expect(writes.mock.calls.filter(([key]) => key === GRADE_PRACTICE_KEY)).toHaveLength(1);
  const tenth = questionsForGrade(10)[1]!.id;
  expect(saved().at["10"]).toBe(tenth);
  fireEvent.click(within(screen.getByRole("group", { name: "Choices" })).getAllByRole("button")[0]!);
  const choice = saved().picks[`10:${tenth}`];
  expect(choice).toBeDefined();
  view.rerender(grade(11));
  expect(saved().at["11"]).toBe(questionsForGrade(11)[0]!.id);
  next();
  next();
  view.rerender(grade(10));
  expect(saved().at).toEqual({ "10": tenth, "11": questionsForGrade(11)[2]!.id });
  expect(saved().picks[`10:${tenth}`]).toBe(choice);
  expect(screen.getByText(/^Question 2\//)).toBeInTheDocument();
});

test("counts only answers inside the chosen exercise type without losing the others", () => {
  setLang("en");
  const question = questionsForGrade(10).find((item) => item.id === "quick-l10-dinh-3")!;
  localStorage.setItem(GRADE_PRACTICE_KEY, JSON.stringify({
    at: { "10": question.id }, picks: { [`10:${question.id}`]: (question.answer + 1) % 4 },
  }));
  renderAt("/luyen-lop/10", <GradePracticePage path="/luyen-lop/10" />);
  fireEvent.click(screen.getByRole("button", { name: "Review misses (1)" }));
  const other = screen.getAllByRole("button", { pressed: false }).find((button) => !button.textContent?.startsWith("Quadratic functions"))!;
  fireEvent.click(other);
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  expect(screen.getByRole("button", { name: "Review misses (0)" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: /^All \(/ }));
  expect(screen.getByRole("button", { name: "Review misses (1)" })).toHaveAttribute("aria-pressed", "false");
});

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

test("keeps the saved choice A on the resumed parabola question", () => {
  setLang("en");
  localStorage.setItem(GRADE_PRACTICE_KEY, JSON.stringify({
    at: { "10": "l10-dinh-3" }, picks: { "10:l10-dinh-3": 0 },
  }));
  function checkChoice() {
    const card = within(screen.getByRole("article"));
    expect(card.getByRole("heading").querySelector("annotation")).toHaveTextContent("y=-x^2-2x-9");
    const choice = card.getByText("A").closest("button")!;
    expect(choice).toHaveClass("is-wrong");
    expect(choice.querySelector(".katex-html")).toHaveTextContent(/^1$/);
  }
  const open = () => renderAt("/luyen-lop/10", <GradePracticePage path="/luyen-lop/10" />);
  const first = open();
  checkChoice();
  first.unmount();
  open();
  checkChoice();

  fireEvent.click(screen.getByRole("button", { name: /^Quadratic functions/ }));
  fireEvent.click(screen.getByRole("button", { name: "Review misses (1)" }));
  checkChoice();
});

test("counts and reviews only the misses in the chosen exercise type", () => {
  setLang("en");
  const questions = questionsForGrade(10);
  const wrong = (id: string) => (questions.find(q => q.id === id)!.answer + 1) % 4;
  localStorage.setItem(GRADE_PRACTICE_KEY, JSON.stringify({
    at: { "10": "l10-taphop" },
    picks: { "10:l10-taphop": wrong("l10-taphop"), "10:l10-dinh-3": wrong("quick-l10-dinh-3") },
  }));
  renderAt("/luyen-lop/10", <GradePracticePage path="/luyen-lop/10" />);
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
  fireEvent.click(screen.getByRole("button", { name: /^Quadratic functions/ }));
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  fireEvent.click(screen.getByRole("button", { name: "Review misses (1)" }));
  const current = () => JSON.parse(localStorage.getItem(GRADE_PRACTICE_KEY)!).at["10"];
  expect(current()).toBe("quick-l10-dinh-3");
  fireEvent.click(screen.getByRole("button", { name: /Next/ }));
  expect(current()).toBe("quick-l10-dinh-3");
  fireEvent.click(screen.getByRole("button", { name: /^Sets/ }));
  expect(screen.getByRole("button", { name: "Review misses (1)" })).toHaveAttribute("aria-pressed", "false");
  expect(current()).toBe("l10-taphop");
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
});
