import { render, screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { loadGradeBook } from "../content/grades/load.ts";
import { setLang } from "../lib/store.ts";
import { ChapterInsight } from "./ChapterInsight.tsx";

test("a chapter insight loads beside its linked lesson only and folds into the chapter index", async () => {
  setLang("vi");
  const book = await loadGradeBook(1);
  if (!book) throw new Error("Missing grade 1");
  const view = render(<ChapterInsight book={book} chapterId="so-10" lessonId="so-sanh" />);
  expect(await screen.findByRole("region", { name: "Ý chính của chương" }, { timeout: 5000 })).toBeVisible();
  expect(screen.queryByRole("link", { name: /Bài liên quan/ })).toBeNull();

  view.rerender(<ChapterInsight book={book} chapterId="so-10" lessonId="dem-10" />);
  await waitFor(() => expect(screen.queryByRole("region", { name: "Ý chính của chương" })).toBeNull());
  view.unmount();

  render(<ChapterInsight book={book} chapterId="so-10" />);
  const summary = await screen.findByText("Ý chính của chương", { selector: "summary" }, { timeout: 5000 });
  expect(summary).toBeVisible();
  expect(summary.closest("details")).toHaveClass("insight-fold");
  expect(screen.getByRole("link", { name: /Bài liên quan/ })).toHaveAttribute("href", "/kien-thuc/1/so-sanh");
}, 20_000);
