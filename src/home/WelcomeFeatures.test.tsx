import { act, fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { answeredNow, dismissError, ensureAttempt, getData, recordAnswer, recordDss, recordError, setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { quadraticQuestions } from "../content/quadratic.ts";
import { quadraticVary } from "../content/vary/quadratic.ts";
import { Practice } from "../topic/Practice.tsx";
import { ScienceDesk } from "../science/ScienceDesk.tsx";
import SocratesMode from "../topic/SocratesMode.tsx";
import { AdaptiveReview, DeskTools, Welcome } from "./Welcome.tsx";

test("Welcome renders benefits, packages, and bilingual knowledge map", () => {
  setLang("en");
  renderAt("/en", <Welcome />);
  expect(screen.getByText("Learn what's in it for you?")).toBeVisible();
  expect(screen.getAllByText(/Plus features/).length).toBeGreaterThanOrEqual(2);
  expect(screen.getByText("Personal knowledge map")).toBeVisible();
  expect(screen.getByText("View all topics")).toBeVisible();
});

test("ErrorNotebook and AdaptiveReview show recorded errors and allow clearing", () => {
  dismissError("quadratic:q1");
  setLang("vi");
  recordError("quadratic", "q1", "calculation");
  renderAt("/", (
    <>
      <AdaptiveReview />
      <DeskTools />
    </>
  ));
  expect(screen.getByText(/1 lỗi trên 1 chủ đề cần ôn lại/)).toBeVisible();
  expect(screen.getByText("Bắt đầu ôn tập")).toBeVisible();
  expect(screen.getByText(/1 câu cần xem lại/)).toBeVisible();
  expect(screen.getByText(/Tính toán: 1/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Xóa" }));
  expect(screen.getByText("Chưa có lỗi nào được ghi trên máy này.")).toBeVisible();
});

test("review counts all topics, retries the exact miss and clears it only after success", () => {
  setLang("vi");
  const key = "quadratic:q7";
  ensureAttempt(key);
  recordAnswer("quadratic", "q7", 0, false);
  recordError("quadratic", "q7", "calculation");
  for (const id of ["ineq", "limits", "trig", "quadratic"]) recordError(id, "q2", "other");
  const view = renderAt("/", <AdaptiveReview />);
  expect(screen.getByText(/5 lỗi trên 4 chủ đề/)).toBeVisible();
  expect(screen.getAllByText("Xem chuyên đề")).toHaveLength(3);
  fireEvent.click(screen.getByText("Bắt đầu ôn tập"));
  expect(location.pathname + location.search).toBe("/t/quadratic?tab=lam&q=q7");
  expect(answeredNow(getData(), key)).toBe(false);
  expect(getData().error[key]).toBe("calculation");
  const attempt = getData().attempts[key];
  fireEvent.click(screen.getByText("Bắt đầu ôn tập"));
  expect(getData().attempts[key]).toEqual(attempt);
  act(() => recordAnswer("quadratic", "q7", 1, true));
  expect(getData().error[key]).toBeUndefined();
  expect(getData().wrong[key]).toBeUndefined();
  view.unmount();
  for (const id of ["ineq", "limits", "trig", "quadratic"]) dismissError(id + ":q2");
});

test("a wrong choice can be retried from home and cleared through Practice", () => {
  setLang("vi");
  const key = "quadratic:quad-roots";
  const practice = <Practice topicId="quadratic" questions={quadraticQuestions} vary={quadraticVary(quadraticQuestions)} />;
  const first = renderAt("/t/quadratic?tab=lam&q=quad-roots", practice);
  const wrong = (getData().attempts[key]!.pos + 1) % 4;
  fireEvent.click(first.container.querySelector(`[data-choice="${wrong}"]`)!);
  expect(getData().error[key]).toBe("other");
  first.unmount();
  const home = renderAt("/", <AdaptiveReview />);
  fireEvent.click(screen.getByText("Bắt đầu ôn tập"));
  expect(location.search).toBe("?tab=lam&q=quad-roots");
  home.unmount();
  const retry = renderAt(location.pathname + location.search, practice);
  const correct = retry.container.querySelector(`[data-choice="${getData().attempts[key]!.pos}"]`)!;
  expect(correct).toBeEnabled();
  fireEvent.click(correct);
  expect(getData().right[key]).toBe(true);
  expect(getData().error[key]).toBeUndefined();
});

test("English review reopens a missed four-part question", () => {
  const verdicts = ["dung", "sai", "thieu", "khong"] as const;
  const key = "quadratic:dss1";
  ensureAttempt(key);
  recordDss("quadratic", "dss1", [0, 1, 2, 1], verdicts);
  expect(getData().error[key]).toBe("other");
  renderAt("/en", <AdaptiveReview />);
  fireEvent.click(screen.getByText("Start review"));
  expect(location.pathname + location.search).toBe("/en/t/quadratic?tab=lam&q=dss1");
  expect(getData().scores[key]).toBeUndefined();
  act(() => recordDss("quadratic", "dss1", [0, 1, 2, 3], verdicts));
  expect(getData().error[key]).toBeUndefined();
  expect(getData().right[key]).toBe(true);
});

test("SocratesMode walks through 3 steps and links to Practice", () => {
  setLang("vi");
  renderAt("/t/quadratic?tab=socrates", (
    <SocratesMode
      topicId="quadratic"
      lang="vi"
      topicTitle="Hàm số bậc hai"
      questions={[
        {
          id: "q1",
          prompt: "Tìm đỉnh parabol $y = x^2 - 4x + 3$.",
          promptEn: "Find the vertex of $y = x^2 - 4x + 3$.",
          choices: ["(2; -1)", "(1; 0)", "(-2; 15)", "(4; 3)"],
          choicesEn: ["(2, -1)", "(1, 0)", "(-2, 15)", "(4, 3)"],
          answer: 0,
          hint: "Dùng công thức hoành độ đỉnh $x = -b/(2a)$.",
          hintEn: "Use vertex formula $x = -b/(2a)$.",
          steps: ["$x = -b/(2a) = 2$.", "$y = 2^2 - 4\\cdot 2 + 3 = -1$.", "Đỉnh $(2; -1)$."],
          stepsEn: ["$x = -b/(2a) = 2$.", "$y = 2^2 - 4\\cdot 2 + 3 = -1$.", "Vertex $(2, -1)$."],
        },
      ]}
    />
  ));
  for (const answer of ["Tìm tọa độ đỉnh", "a = 1, b = -4, c = 3", "x = -b/(2a)"]) {
    fireEvent.change(screen.getByLabelText("Nhập câu trả lời"), { target: { value: answer } });
    fireEvent.click(screen.getByRole("button", { name: "Gửi" }));
  }
  expect(screen.getByText("Đã xong phần dẫn dắt Socrates")).toBeVisible();
  expect(screen.getByRole("button", { name: "Sang tab Làm để giải câu này" })).toBeVisible();
  fireEvent.click(screen.getByText("Sang tab Làm để giải câu này"));
  expect(location.search).toBe("?tab=lam&q=q1");
});

test("lien-mon interdisciplinary science topic renders in VI", () => {
  setLang("vi");
  renderAt("/khoa-hoc/lien-mon", <ScienceDesk path="/khoa-hoc/lien-mon" />);
  expect(screen.getByRole("heading", { name: "Toán liên môn thực tế" })).toBeVisible();
});

test("lien-mon interdisciplinary science topic renders in EN", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/lien-mon", <ScienceDesk path="/khoa-hoc/lien-mon" />);
  expect(screen.getByRole("heading", { name: "Interdisciplinary real-world maths" })).toBeVisible();
});
