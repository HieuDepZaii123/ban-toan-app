import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { HookQuestion } from "./HookQuestion.tsx";
import { TopicDesk } from "./TopicDesk.tsx";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

test("the answer stays hidden until a guess is made, then explains why", () => {
  render(<HookQuestion topicId="probability" />);
  const card = within(screen.getByRole("region", { name: "Đoán nhanh trước khi học" }));
  expect(card.queryByRole("status")).toBeNull();
  expect(card.queryByText(/SN và NS/)).toBeNull();
  fireEvent.click(card.getAllByRole("button")[1]!);
  expect(card.getByRole("status")).toHaveTextContent(/^Chưa đúng, đáp án là/);
  expect(card.getByRole("status").querySelector(".katex")).not.toBeNull();
  expect(card.getByRole("status")).not.toHaveTextContent("$");
  expect(card.getByText(/SN và NS/)).toBeInTheDocument();
  for (const button of card.getAllByRole("button").slice(0, 3)) expect(button).toBeDisabled();
  fireEvent.click(card.getByRole("button", { name: "Đoán lại" }));
  expect(card.queryByRole("status")).toBeNull();
});

test("a right guess is confirmed, in English too", () => {
  setLang("en");
  render(<HookQuestion topicId="quadratic" />);
  const card = within(screen.getByRole("region", { name: "Quick guess before you start" }));
  fireEvent.click(card.getByRole("button", { name: "After 2 seconds" }));
  expect(card.getByRole("status")).toHaveTextContent("You guessed right.");
  expect(card.getByText(/20 m high/)).toBeInTheDocument();
});

test("a topic without a hook shows nothing", () => {
  const { container } = render(<HookQuestion topicId="no-such-topic" />);
  expect(container).toBeEmptyDOMElement();
});

test("the learn tab opens with the quick guess", async () => {
  for (const name of ["IntersectionObserver", "ResizeObserver"]) {
    vi.stubGlobal(name, class { observe() {} disconnect() {} unobserve() {} });
  }
  renderAt("/t/combo", <TopicDesk id="combo" />);
  const card = within(await screen.findByRole("region", { name: "Đoán nhanh trước khi học" }));
  fireEvent.click(card.getByRole("button", { name: "10" }));
  expect(card.getByRole("status")).toHaveTextContent("Bạn đoán đúng.");
}, 30_000);
