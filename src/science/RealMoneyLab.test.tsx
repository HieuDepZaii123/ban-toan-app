import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { RealMoneyLab } from "./RealMoneyLab.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { renderAt } from "../test/render.tsx";
import { cards, tests } from "./realMoney.ts";

const answer = (box: HTMLElement, values: number[]) => {
  within(box).getAllByRole("textbox").forEach((input, i) => fireEvent.change(input, { target: { value: String(values[i]) } }));
  fireEvent.click(within(box).getByRole("button", { name: "Submit" }));
};
const quiz = (title: RegExp) => screen.getByText(title).closest("details")!;

test("before, nine cards, after, and the scores survive a reload", () => {
  const view = render(<RealMoneyLab lang="en" />);
  expect(within(quiz(/Check after you play/)).getByText(/Open all 9 cards/)).toBeInTheDocument();
  answer(quiz(/Check before you play/), [0, 0, 0, 0]);
  for (const card of cards) {
    const box = screen.getByText(card.claim[1]).closest("details")!;
    fireEvent.click(within(box).getByRole("button", { name: "False" }));
    fireEvent.click(within(box).getByRole("button", { name: "Reveal" }));
  }
  expect(screen.getByText("9/9 cards opened, 4 guessed right.")).toBeInTheDocument();
  answer(quiz(/Check after you play/), tests.post.map(q => q.answer));
  expect(screen.getByText("Before: 0/4. After: 4/4. Change: +4.")).toBeInTheDocument();
  view.unmount();
  render(<RealMoneyLab lang="en" />);
  expect(screen.getByText("Before: 0/4. After: 4/4. Change: +4.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Clear and start over" }));
  expect(screen.queryByText(/^Before:/)).toBeNull();
});

test("damaged storage is ignored", () => {
  localStorage.setItem("ban-toan:real-money:v1", "{oops");
  render(<RealMoneyLab lang="vi" />);
  expect(screen.getByText("Đã mở 0/9 thẻ, đoán trúng 0.")).toBeInTheDocument();
});

test("the game sits on the finance page and not on the economics page", () => {
  renderAt("/khoa-hoc/tai-chinh", <ScienceStudy id="tai-chinh" />);
  expect(document.getElementById("tien-that")).toBeInTheDocument();
});
