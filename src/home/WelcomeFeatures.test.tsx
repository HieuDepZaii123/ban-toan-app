import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { dismissError, recordError, setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceDesk } from "../science/ScienceDesk.tsx";
import SocratesMode from "../topic/SocratesMode.tsx";
import { AdaptiveReview, DeskTools, Welcome } from "./Welcome.tsx";

test("Welcome renders benefits, packages, and bilingual knowledge map", () => {
  setLang("en");
  renderAt("/en", <Welcome />);
  expect(screen.getByRole("heading", { name: "What you get here" })).toBeVisible();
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
