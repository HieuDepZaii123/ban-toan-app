import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { THEOREMS } from "../content/reasoning/theorems.ts";
import { topicById } from "../content/catalog.ts";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { TheoremReasoningList } from "./TheoremReasoning.tsx";

test("every theorem belongs to a real topic and has the four steps and a full Bộ-format practice", () => {
  for (const item of THEOREMS) {
    expect(topicById(item.topic), item.topic).toBeTruthy();
    expect(item.proof.length).toBeGreaterThanOrEqual(3);
    expect(item.example.steps.length).toBeGreaterThanOrEqual(2);
    expect(item.traps.length).toBeGreaterThanOrEqual(2);
    expect(item.practice.tf.items).toHaveLength(4);
    expect(item.practice.mcq.options).toHaveLength(4);
    for (const text of [item.title, item.see, item.statement, item.bridge]) {
      expect(text.vi.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
    }
  }
});

test("the AM–GM theorem shows the square, the proof and checks a Bộ-format answer", () => {
  setLang("vi");
  renderAt("/t/ineq", <TheoremReasoningList topicId="ineq" />);
  fireEvent.click(screen.getByText("Bất đẳng thức Cô-si cho hai số"));
  expect(screen.getByRole("heading", { name: "3. Chứng minh" })).toBeInTheDocument();
  expect(screen.getByText("100 = 84 + 16")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("slider", { name: "Cạnh b" }), { target: { value: "7" } });
  expect(screen.getByText(/lỗ hổng biến mất/)).toBeInTheDocument();
  const options = screen.getByRole("group", { name: "Bốn phương án" });
  fireEvent.click(within(options).getAllByRole("button")[1]!);
  expect(screen.getByText(/^Đúng\./)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Đáp số"), { target: { value: "24" } });
  fireEvent.click(screen.getAllByRole("button", { name: "Kiểm tra" }).at(-1)!);
  expect(screen.getAllByText(/^Đúng\./)).toHaveLength(2);
});

test("a topic without a reasoned theorem shows nothing", () => {
  const { container } = renderAt("/t/vector", <TheoremReasoningList topicId="vector" />);
  expect(container).toBeEmptyDOMElement();
});
