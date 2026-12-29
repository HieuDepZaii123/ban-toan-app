import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { DailyGoal } from "./DailyGoal.tsx";

test("today's goal stays one line, with the milestones folded under it", () => {
  setLang("vi");
  const { container } = renderAt("/t/quadratic", <DailyGoal />);
  expect(screen.getByRole("progressbar")).toBeInTheDocument();
  const fold = container.querySelector("details.daily-badges")!;
  expect(fold).not.toHaveAttribute("open");
  expect(fold.querySelector("summary")!.textContent).toMatch(/^Huy hiệu · \d\/5$/);
  expect(fold.querySelectorAll(".badges li")).toHaveLength(5);
});
