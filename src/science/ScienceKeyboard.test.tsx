import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import { scienceLessons } from "./lessons.ts";

test("level tabs move focus, wrap and label the visible panel", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/du-lieu", <ScienceStudy id="du-lieu" />);
  const tabs = within(screen.getByRole("tablist", { name: "Lesson level" })).getAllByRole("tab");
  let current = tabs[0]!;
  current.focus();
  for (const [key, index] of [["ArrowLeft", 2], ["ArrowRight", 0], ["End", 2], ["Home", 0], ["ArrowRight", 1]] as const) {
    fireEvent.keyDown(current, { key });
    current = tabs[index]!;
    expect(current).toHaveFocus();
    expect(tabs.filter(tab => tab.tabIndex === 0)).toEqual([current]);
    expect(current).toHaveAttribute("aria-selected", "true");
    expect(document.getElementById(current.getAttribute("aria-controls")!)).toHaveAttribute("aria-labelledby", current.id);
  }
});

test("a standalone exercise can hide its answer again", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/chuyen", <Exercise lang="en" drill={scienceLessons.chuyen.basic.drill} />);
  const button = screen.getByRole("button", { name: "Solution" });
  fireEvent.click(button);
  expect(button).toHaveAccessibleName("Hide solution");
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByText("Answer:")).toBeNull();
});

test("changing level survives reload and stays local to the selected area", () => {
  setLang("vi");
  const first = renderAt("/khoa-hoc/hoa", <ScienceStudy id="hoa" />);
  fireEvent.click(screen.getByRole("tab", { name: "Nâng cao" }));
  first.unmount();
  const again = renderAt("/khoa-hoc/hoa", <ScienceStudy id="hoa" />);
  expect(screen.getByRole("tab", { name: "Nâng cao" })).toHaveAttribute("aria-selected", "true");
  again.unmount();
  renderAt("/khoa-hoc/du-lieu", <ScienceStudy id="du-lieu" />);
  expect(screen.getByRole("tab", { name: "Cơ bản" })).toHaveAttribute("aria-selected", "true");
});
