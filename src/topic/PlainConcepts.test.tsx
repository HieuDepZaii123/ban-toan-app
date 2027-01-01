import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { PlainConcepts } from "./PlainConcepts.tsx";
import { TopicDesk } from "./TopicDesk.tsx";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

test("each idea reads in order and hides the solution and the reason until asked", async () => {
  render(<PlainConcepts topicId="integral" />);
  const card = within(await screen.findByRole("region", { name: "Hiểu dễ trước đã" }));
  for (const label of ["Ý chính", "Ngoài đời", "Áp dụng thế nào", "Làm thử", "Lỗi hay gặp", "Tự kiểm tra"]) {
    expect(card.getByText(label)).toBeInTheDocument();
  }
  expect(card.queryByText("Xe đi được 28 mét.")).toBeNull();
  fireEvent.click(card.getByRole("button", { name: "Xem lời giải" }));
  expect(card.getByText("Xe đi được 28 mét.")).toBeInTheDocument();

  expect(card.queryByRole("status")).toBeNull();
  const answers = within(card.getByRole("group", { name: "Câu trả lời của bạn" }));
  fireEvent.click(answers.getAllByRole("button")[1]!);
  expect(card.getByRole("status")).toHaveTextContent("Chưa đúng, xem lý do bên dưới.");
  for (const button of answers.getAllByRole("button")) expect(button).toBeDisabled();
  fireEvent.click(card.getByRole("button", { name: "Chọn lại" }));
  expect(card.queryByRole("status")).toBeNull();
});

test("the reader can switch ideas, and formulas are typeset", async () => {
  const { container } = render(<PlainConcepts topicId="probability" />);
  const card = within(await screen.findByRole("region", { name: "Hiểu dễ trước đã" }));
  const pick = within(card.getByRole("group", { name: "Chọn khái niệm" }));
  expect(pick.getAllByRole("button")).toHaveLength(3);
  fireEvent.click(pick.getByRole("button", { name: /Công thức Bayes/ }));
  expect(pick.getByRole("button", { name: /Công thức Bayes/ })).toHaveAttribute("aria-pressed", "true");
  expect(card.getByRole("heading", { level: 4 })).toHaveTextContent("Công thức Bayes: lật ngược câu hỏi");
  expect(container.querySelector(".plain-body .katex")).not.toBeNull();
  const plain = container.querySelector(".plain-body")!.cloneNode(true) as HTMLElement;
  plain.querySelectorAll(".katex").forEach((node) => node.remove());
  expect(plain.textContent).not.toMatch(/\$|\\frac|\\dfrac/);
});

test("English readers get the English card", async () => {
  setLang("en");
  render(<PlainConcepts topicId="exp" />);
  const card = within(await screen.findByRole("region", { name: "Understand it simply first" }));
  const answers = within(card.getByRole("group", { name: "Your answer" }));
  fireEvent.click(answers.getAllByRole("button")[0]!);
  expect(card.getByRole("status")).toHaveTextContent("That's right.");
});

test("a topic without simple explanations shows nothing", () => {
  const { container } = render(<PlainConcepts topicId="quadratic" />);
  expect(container).toBeEmptyDOMElement();
});

test("the learn tab shows the simple explanation", async () => {
  for (const name of ["IntersectionObserver", "ResizeObserver"]) {
    vi.stubGlobal(name, class { observe() {} disconnect() {} unobserve() {} });
  }
  renderAt("/t/survey", <TopicDesk id="survey" />);
  const card = within(await screen.findByRole("region", { name: "Hiểu dễ trước đã" }, { timeout: 20_000 }));
  expect(card.getByRole("heading", { level: 4 })).toHaveTextContent("Dấu của đạo hàm");
}, 30_000);
