import { fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { findLesson } from "../content/grades/lessons.ts";
import { loadGradeBook } from "../content/grades/load.ts";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { GradeStart } from "./GradeStart.tsx";
import { GRADE_FIRST, MY_GRADE_KEY } from "./gradeStart.ts";

afterEach(() => localStorage.clear());

test("every grade's start lesson exists in its book with the same title", async () => {
  expect(GRADE_FIRST.map((row) => row.grade)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  for (const row of GRADE_FIRST) {
    const book = await loadGradeBook(row.grade);
    const found = book && findLesson(book, row.id);
    expect(found?.lesson.title, `grade ${row.grade}`).toBe(row.title);
  }
}, 60000);

test("a newcomer picks a grade and gets that grade's first lesson, and can change it", () => {
  setLang("vi");
  renderAt("/", <GradeStart />);
  expect(screen.getByText("Bạn đang học lớp mấy?")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Lớp 7" }));
  expect(localStorage.getItem(MY_GRADE_KEY)).toBe("7");
  expect(screen.getByRole("link", { name: /Phép tính với số hữu tỉ/ })).toHaveAttribute("href", "/kien-thuc/7/huu-ti-bai");
  fireEvent.click(screen.getByRole("button", { name: "Đổi lớp" }));
  expect(localStorage.getItem(MY_GRADE_KEY)).toBeNull();
  expect(screen.getByRole("button", { name: "Lớp 12" })).toBeVisible();
});

test("after the first lesson is done, the card points to the rest of the grade", () => {
  setLang("vi");
  localStorage.setItem(MY_GRADE_KEY, "10");
  localStorage.setItem("ban-toan-grade-done", JSON.stringify(["10/menh-de-bai"]));
  renderAt("/", <GradeStart />);
  expect(screen.getByRole("link", { name: /Bạn đã xong bài đầu tiên/ })).toHaveAttribute("href", "/kien-thuc/10");
});
