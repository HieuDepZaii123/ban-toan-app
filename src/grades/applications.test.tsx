import { fireEvent, render, waitFor, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { gradeBooks } from "../content/grades/index.ts";
import { applications, applicationFor } from "../content/grades/applications.ts";
import { RouteProvider } from "../lib/route.tsx";
import { GradeDesk } from "./GradeDesk.tsx";
import { matchesGradeAnswer } from "./gradeAnswer.ts";

test("every lesson has a distinct application with a gradable answer", () => {
  const keys: string[] = [];
  const prompts = new Set<string>();
  for (const book of gradeBooks) {
    for (const lesson of book.chapters.flatMap(c => c.lessons)) {
      keys.push(book.grade + "/" + lesson.id);
      const task = applicationFor(book.grade, lesson.id)!;
      prompts.add(task.prompt);
      expect(task.hints?.[0]).toBeTruthy();
      expect(task.why).toBeTruthy();
      if (task.ask?.kind !== "number") throw Error(lesson.id);
      expect(matchesGradeAnswer(task.answer, task.ask)).toBe(true);
      expect(matchesGradeAnswer(String(task.ask.value + 1), task.ask)).toBe(false);
    }
  }
  expect(prompts.size).toBe(keys.length);
  expect(Object.keys(applications).sort()).toEqual(keys.sort());
});

test("application supports a retry, hint, decimal comma and worked answer", async () => {
  window.history.replaceState(null, "", "/kien-thuc/12/dien-tich");
  const { container } = render(<RouteProvider><GradeDesk /></RouteProvider>);
  await waitFor(() => expect(container.querySelector("#van-dung")).toBeTruthy(), { timeout: 15000 });
  const panel = within(container.querySelector<HTMLElement>("#van-dung")!);
  const field = panel.getByRole("textbox");
  const check = panel.getByText("Kiểm tra");
  fireEvent.change(field, { target: { value: "9" } });
  fireEvent.click(check);
  expect(panel.getByRole("status").textContent).toContain("Chưa đúng");
  fireEvent.click(panel.getByText("Gợi ý 1"));
  expect(panel.getByText(/Hai giao điểm/)).toBeTruthy();
  fireEvent.change(field, { target: { value: "4,5" } });
  fireEvent.click(check);
  expect(panel.getByRole("status").textContent).toBe("Đúng.");
  fireEvent.click(panel.getByText("Xem đáp án"));
  expect(panel.getByText(/13,5 − 9/)).toBeTruthy();
}, 20000);
