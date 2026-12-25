import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { primaryInsights } from "../content/insights/primary.ts";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { InsightCard } from "./InsightCard.tsx";

const item = primaryInsights["1/so-10"]!;

test("an insight card grades a choice, reveals the reasoning and links to the lesson", () => {
  setLang("vi");
  const { container } = renderAt("/kien-thuc/1/so-10",
    <InsightCard item={item} kind="chapter" current="1/so-10" relatedTitle="So sánh số" />);

  const card = screen.getByRole("region", { name: "Ý chính của chương" });
  expect(screen.getByRole("heading", { level: 3, name: "Ý chính của chương" })).toBeVisible();
  expect(card).toHaveTextContent(item.idea[0]);
  expect(card).toHaveTextContent("Ví dụ");
  expect(container.querySelector(".katex-error")).toBeNull();

  const options = screen.getByRole("group");
  const buttons = Array.from(options.querySelectorAll("button"));
  expect(buttons).toHaveLength(4);
  expect(buttons.map((button) => button.getAttribute("aria-pressed"))).toEqual(["false", "false", "false", "false"]);

  fireEvent.click(buttons[0]!);
  expect(screen.getByRole("status")).toHaveTextContent("Chưa đúng. Thử lại theo gợi ý.");
  expect(buttons[0]).toHaveAttribute("aria-pressed", "true");
  expect(buttons[0]).toHaveClass("is-wrong");
  expect(card).toHaveTextContent(item.hint[0]);
  expect(container.querySelectorAll(".insight-steps li")).toHaveLength(0);

  fireEvent.click(buttons[item.answer]!);
  expect(screen.getByRole("status")).toHaveTextContent("Chính xác.");
  expect(buttons.every((button) => button.disabled)).toBe(true);
  expect(buttons[item.answer]!).toHaveClass("is-right");
  expect(container.querySelectorAll(".insight-steps li")).toHaveLength(3);
  expect(screen.getByText(/Đáp án C/)).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: "Làm lại" }));
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  expect(buttons.some((button) => button.disabled)).toBe(false);
  expect(container.querySelectorAll(".insight-steps li")).toHaveLength(0);

  const link = screen.getByRole("link", { name: /Bài liên quan · So sánh số/ });
  expect(link).toHaveAttribute("href", "/kien-thuc/1/so-sanh");
});

test("an insight card follows the interface language and keeps the English prefix", () => {
  setLang("en");
  renderAt("/en/kien-thuc/1/so-10", <InsightCard item={item} kind="chapter" current="1/so-10" />);
  expect(screen.getByRole("heading", { level: 3, name: "Chapter insight" })).toBeVisible();
  expect(screen.getByRole("region", { name: "Chapter insight" })).toHaveTextContent(item.idea[1]);
  expect(screen.getByRole("button", { name: "Show a hint" })).toBeVisible();
  expect(screen.getByRole("link", { name: /Related lesson/ })).toHaveAttribute("href", "/en/kien-thuc/1/so-sanh");
});

test("the compact edition is a disclosure and the related link disappears on the linked lesson", () => {
  setLang("vi");
  const { container } = renderAt("/kien-thuc/1/so-sanh",
    <InsightCard item={item} kind="chapter" current="1/so-sanh" compact />);
  const fold = container.querySelector<HTMLDetailsElement>("details.insight-fold")!;
  expect(fold).not.toBeNull();
  expect(fold).toHaveTextContent("Ý chính của chương");
  expect(screen.queryByRole("link", { name: /Bài liên quan/ })).toBeNull();
});
