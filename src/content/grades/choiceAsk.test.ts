import { expect, test } from "vitest";
import { choiceAsk } from "./depth.ts";
import type { GradeDrill } from "./types.ts";

const drill = (prompt: string, answer: string): GradeDrill => ({
  prompt,
  answer,
  checks: [],
});

test("which-number questions are graded by value and must agree with the written answer", () => {
  expect(
    choiceAsk(drill("Số nào lớn hơn, $2$ hay $9$?", "Số $9$ lớn hơn số $2$.")),
  ).toEqual({ kind: "choice", options: ["$2$", "$9$"], correct: 1 });
  // Đáp án nhắc số bé trước vẫn chấm đúng số lớn.
  expect(
    choiceAsk(drill("Số nào lớn hơn, $9$ hay $2$?", "Số $2$ bé hơn $9$.")),
  ).toEqual({ kind: "choice", options: ["$9$", "$2$"], correct: 0 });
  expect(
    choiceAsk(drill("Số nào nhỏ hơn, $25$ hay $52$?", "Số $25$ nhỏ hơn.")),
  ).toMatchObject({ correct: 0 });
  // Đáp án viết sẵn chỉ sai số thì không tạo câu chọn.
  expect(
    choiceAsk(drill("Số nào lớn hơn, $25$ hay $52$?", "Số $25$.")),
  ).toBeNull();
});

test("comparisons and yes-or-no questions become choices", () => {
  expect(
    choiceAsk(drill("So sánh $640$ và $604$.", "Ta có $640>604$.")),
  ).toMatchObject({ kind: "choice", correct: 1 });
  expect(
    choiceAsk(
      drill("Số $4$ có phải số chẵn không?", "Có. Số $4$ chia hết cho $2$."),
    ),
  ).toEqual({ kind: "choice", options: ["Có.", "Không."], correct: 0 });
  expect(
    choiceAsk(drill("Số $7$ có phải số chẵn không?", "Không. Số $7$ lẻ.")),
  ).toMatchObject({ correct: 1 });
  expect(choiceAsk(drill("Số $4$ có phải số chẵn không?", "Cóc."))).toBeNull();
  expect(choiceAsk(drill("Tính $2+3$.", "$5$"))).toBeNull();
});
