import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { DevOps } from "./DevOps.tsx";
import { devopsLessons } from "./lessons.ts";

test.each(["vi", "en"] as const)("offers all seven DevOps lessons and exercises in %s", (lang) => {
  render(<DevOps lang={lang} />);
  const index = lang === "vi" ? 0 : 1;
  const topics = screen.getByRole("group", { name: lang === "vi" ? "Chủ đề DevOps" : "DevOps topics" });
  expect(within(topics).getAllByRole("button")).toHaveLength(7);
  expect(new Set(devopsLessons.map((lesson) => lesson.id)).size).toBe(7);
  for (const lesson of devopsLessons) {
    fireEvent.click(within(topics).getByRole("button", { name: lesson.title[index] }));
    expect(screen.getByRole("heading", { name: lesson.title[index] })).toBeVisible();
    expect(screen.getByText(lesson.task[index])).toBeVisible();
    expect(screen.getByLabelText(lang === "vi" ? "Mã ví dụ" : "Example code").textContent).toBe(lesson.example);
    const choices = screen.getByRole("group", { name: lesson.question[index] });
    const wrong = (lesson.correct + 1) % 3;
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    fireEvent.click(within(choices).getByRole("button", { name: lesson.choices[wrong]![index] }));
    expect(screen.getByRole("status")).toHaveTextContent(lang === "vi" ? "Chưa đúng" : "Not quite");
    fireEvent.click(within(choices).getByRole("button", { name: lesson.choices[lesson.correct][index] }));
    expect(screen.getByRole("status")).toHaveTextContent(lesson.explanation[index]);
  }
});
