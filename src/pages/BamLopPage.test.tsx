import { fireEvent, screen, waitFor } from "@testing-library/react";
import { act } from "react";
import { expect, test, vi } from "vitest";
import { gradeBooks } from "../content/grades/index.ts";
import {
  BAM_LOP_KEY,
  TEST_SPEC,
  buildTest,
  chapterPlan,
  parseBamLop,
  readBamLop,
  scoreAsk,
  toTen,
  toggleCovered,
  withCurrent,
  withGrade,
} from "../lib/bamLop.ts";
import { renderAt } from "../test/render.tsx";
import { BamLopPage } from "./BamLopPage.tsx";

const book9 = gradeBooks.find((book) => book.grade === 9)!;

test("every grade has enough self-marked exercises for each kind of test", () => {
  for (const book of gradeBooks) {
    const all = book.chapters.map((chapter) => chapter.id);
    expect(buildTest(book, all, "cuoi-ky", 1)).toHaveLength(TEST_SPEC["cuoi-ky"].count);
    for (const chapter of book.chapters) {
      const quiz = buildTest(book, [chapter.id], "15p", 7);
      expect(quiz.length, `lớp ${book.grade} chương ${chapter.id}`).toBeGreaterThan(0);
      expect(quiz.every((item) => item.chapterId === chapter.id && item.drill.ask)).toBe(true);
    }
  }
});

test("a test spreads questions over the chosen chapters, goes easy to hard and repeats for the same seed", () => {
  const chapters = book9.chapters.slice(0, 4).map((chapter) => chapter.id);
  const items = buildTest(book9, chapters, "giua-ky", 42);
  expect(items).toHaveLength(16);
  expect(new Set(items.map((item) => item.chapterId)).size).toBe(4);
  expect(new Set(items.map((item) => item.key)).size).toBe(16);
  const stars = items.map((item) => item.drill.stars ?? 2);
  expect([...stars].sort((a, b) => a - b)).toEqual(stars);
  expect(buildTest(book9, chapters, "giua-ky", 42).map((item) => item.key)).toEqual(items.map((item) => item.key));
});

test("marks each kind of answer and rounds the score to a quarter point", () => {
  const exact = () => true;
  expect(scoreAsk({ kind: "choice", options: ["a", "b"], correct: 1 }, { choice: 1 }, exact)).toBe(1);
  expect(scoreAsk({ kind: "choice", options: ["a", "b"], correct: 1 }, { choice: 0 }, exact)).toBe(0);
  const tf = { kind: "truefalse" as const, statements: ["p", "q", "r", "s"], truth: [true, false, true, false] };
  expect(scoreAsk(tf, { marks: [true, false, true, false] }, exact)).toBe(1);
  expect(scoreAsk(tf, { marks: [true, false, true, true] }, exact)).toBe(0.5);
  expect(scoreAsk({ kind: "number", value: 3 }, { text: "  " }, exact)).toBe(0);
  expect(scoreAsk({ kind: "number", value: 3 }, undefined, exact)).toBe(0);
  expect(toTen([1, 1, 0.5, 0])).toBe(6.25);
  expect(toTen([1, 0, 0])).toBe(3.25);
});

test("choosing the current chapter counts earlier chapters as covered, and the plan ends with the quiz", () => {
  const state = withCurrent(withGrade(parseBamLop(null), 9), book9, book9.chapters[2]!.id);
  expect(state.covered).toEqual(book9.chapters.slice(0, 3).map((chapter) => chapter.id));
  const unticked = toggleCovered(state, book9.chapters[2]!.id);
  expect(unticked.current).toBeNull();
  const plan = chapterPlan(book9, book9.chapters[0]!.id, [`9/${book9.chapters[0]!.lessons[0]!.id}`], [], Date.now());
  expect(plan[0]).toMatchObject({ kind: "lesson", done: true });
  expect(plan.at(-2)).toEqual({ kind: "review" });
  expect(plan.at(-1)).toEqual({ kind: "test", done: false });
  expect(parseBamLop('{"grade":40,"covered":"x","results":[{"at":1}]}')).toEqual({ grade: null, covered: [], current: null, results: [] });
});

test("a student picks grade and chapter, hands in a quiz and gets a score with misses saved", async () => {
  renderAt("/bam-lop", <BamLopPage />);
  fireEvent.click(screen.getByRole("button", { name: "Lớp 9" }));
  const select = await screen.findByLabelText("Chương đang học");
  fireEvent.change(select, { target: { value: book9.chapters[0]!.id } });
  expect(readBamLop()).toMatchObject({ grade: 9, current: book9.chapters[0]!.id });
  expect(screen.getByRole("link", { name: /ôn lại các câu còn sai/ })).toHaveAttribute("href", "/so-loi");
  fireEvent.click(screen.getByRole("button", { name: "Kiểm tra 15 phút" }));
  expect(screen.getByRole("timer")).toHaveTextContent("Còn 15:00");
  fireEvent.click(screen.getByRole("button", { name: "Nộp bài" }));
  await waitFor(() => expect(screen.getByRole("heading", { name: "Điểm: 0/10" })).toBeInTheDocument());
  const saved = JSON.parse(localStorage.getItem(BAM_LOP_KEY) ?? "{}");
  expect(saved.results).toHaveLength(1);
  const misses = JSON.parse(localStorage.getItem("ban-toan-misses") ?? "[]") as { id: string; href: string }[];
  expect(misses.length).toBeGreaterThan(0);
  expect(misses.length).toBeLessThanOrEqual(TEST_SPEC["15p"].count);
  expect(misses.every((row) => row.id.startsWith("bam:9/") && row.href.startsWith("/kien-thuc/9/"))).toBe(true);
});

test("the quiz hands itself in when time runs out", async () => {
  localStorage.setItem(BAM_LOP_KEY, JSON.stringify(withCurrent(withGrade(parseBamLop(null), 9), book9, book9.chapters[1]!.id)));
  renderAt("/bam-lop", <BamLopPage />);
  const start = await screen.findByRole("button", { name: "Kiểm tra 15 phút" });
  vi.useFakeTimers();
  try {
    fireEvent.click(start);
    await act(async () => { vi.advanceTimersByTime(15 * 60 * 1000 + 2000); });
    expect(screen.getByRole("heading", { name: /^Điểm: / })).toBeInTheDocument();
    expect(readBamLop().results).toHaveLength(1);
  } finally {
    vi.useRealTimers();
  }
});
