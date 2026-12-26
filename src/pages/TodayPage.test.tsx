import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { daysUntil, examWithinWeek, loopSteps, pickTopic, readPlan } from "../lib/todayPlan.ts";
import { renderAt } from "../test/render.tsx";
import { TodayPage } from "./TodayPage.tsx";

const topics = [
  { id: "quadratic", grade: "10", status: "ready" },
  { id: "ineq", grade: "10", status: "ready" },
  { id: "derivative", grade: "11", status: "ready" },
  { id: "linear-algebra", grade: "university", status: "ready" },
];

test("counts calendar days to the exam in local time", () => {
  const now = new Date(2026, 11, 25, 23, 30);
  expect(daysUntil("2026-12-26", now)).toBe(1);
  expect(daysUntil("2026-12-25", now)).toBe(0);
  expect(daysUntil("2026-12-20", now)).toBe(-5);
  expect(daysUntil("2026-02-30", now)).toBeNull();
  expect(daysUntil(null, now)).toBeNull();
});

test("suggests the open sheet first, then the most-missed topic of the chosen grade", () => {
  expect(pickTopic(topics, { grade: "10", lastId: "derivative", wrong: {}, right: {} })?.id).toBe("derivative");
  expect(pickTopic(topics, { grade: "10", lastId: null, wrong: { "ineq:q1": 1, "ineq:q2": 2 }, right: {} })?.id).toBe("ineq");
  expect(pickTopic(topics, { grade: "10", lastId: null, wrong: {}, right: { "quadratic:q1": true } })?.id).toBe("ineq");
  expect(pickTopic(topics, { grade: null, lastId: null, wrong: {}, right: {} })?.grade).not.toBe("university");
});

test("saves the grade and exam date on this device", () => {
  renderAt("/hom-nay", <TodayPage />);
  fireEvent.click(screen.getByRole("button", { name: "Lớp 12" }));
  fireEvent.change(screen.getByLabelText("Ngày thi"), { target: { value: "2099-06-26" } });
  expect(readPlan()).toEqual({ grade: "12", exam: "2099-06-26" });
  expect(screen.getByText(/Còn \d+ ngày đến kỳ thi/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Mở Sổ lỗi/ })).toHaveAttribute("href", "/so-loi");
});

test("marks the first unfinished step as the one to do now", () => {
  expect(loopSteps({ lessonDone: true, goalDone: 3, goal: 10, misses: 2, examThisWeek: false })).toEqual(["done", "now", "todo", "todo"]);
  expect(loopSteps({ lessonDone: true, goalDone: 10, goal: 10, misses: 0, examThisWeek: true })).toEqual(["done", "done", "done", "done"]);
  expect(loopSteps({ lessonDone: false, goalDone: 10, goal: 10, misses: 0, examThisWeek: false })).toEqual(["now", "done", "done", "todo"]);
});

test("counts a mock exam from the last seven days only", () => {
  const now = new Date(2026, 11, 26, 12).getTime();
  const day = 86_400_000;
  expect(examWithinWeek([{ at: now - 2 * day }], now)).toBe(true);
  expect(examWithinWeek([{ at: now - 8 * day }], now)).toBe(false);
  expect(examWithinWeek([], now)).toBe(false);
});

test("shows the goal ring and a button to the step to do now", () => {
  renderAt("/hom-nay", <TodayPage />);
  expect(screen.getByRole("heading", { name: /trên 10 câu đúng hôm nay/ })).toBeInTheDocument();
  expect(screen.getAllByRole("img", { name: "Đang làm" })).toHaveLength(1);
  expect(screen.getByText(/Còn \d trên 4 bước/)).toBeInTheDocument();
});
