import { fireEvent, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { courses } from "../content/university/courses.ts";
import { cards } from "../content/cards.ts";
import { UNI_TOPICS } from "../content/university.ts";
import { renderAt } from "../test/render.tsx";
import { UniversityPage } from "./UniversityPage.tsx";

test("the index keeps the original warm-ups and lists each new course", () => {
  const { container } = renderAt("/dai-hoc", <UniversityPage path="/dai-hoc" />);
  const warmUps = cards.filter((card) => card.grade === "university" && UNI_TOPICS.some((topic) => topic.id === card.id));
  expect(warmUps.length).toBeGreaterThanOrEqual(3);
  expect(container.querySelectorAll(".uni-warm")).toHaveLength(warmUps.length);
  for (const course of courses) {
    expect(container.querySelector(`a[href="/dai-hoc/${course.id}"]`)).toBeInTheDocument();
  }
});

test.each(courses)("opens $id with interactive figures and step-by-step reasoning", async ({ id }) => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  const path = "/dai-hoc/" + id;
  const { container } = renderAt(path, <UniversityPage path={path} />);
  await waitFor(() => {
    expect(container.querySelector(".fz-card")).toBeInTheDocument();
    expect(container.querySelector(".kn-symbols")).toBeInTheDocument();
  }, { timeout: 10000 });
  const reasoning = container.querySelector<HTMLDetailsElement>(".kn-why")!;
  fireEvent.click(reasoning.querySelector("summary")!);
  expect(reasoning.open).toBe(true);
  expect(reasoning.querySelectorAll("li").length).toBeGreaterThanOrEqual(2);
});
