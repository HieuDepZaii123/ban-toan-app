import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { GradeDesk } from "./GradeDesk.tsx";
import { KnowledgeRead } from "../topic/KnowledgeRead.tsx";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";

afterEach(() => {
  cleanup();
  saveInterfaceLanguage("en");
  setLang("vi");
});

test("a lesson opens a real-world example and keeps its result behind a tap", async () => {
  saveInterfaceLanguage("vi");
  renderAt("/kien-thuc/8/pitago", <GradeDesk />);
  const card = await screen.findByRole("article", { name: "Ví dụ thực tế" }, { timeout: 5000 });
  expect(card).toHaveTextContent("Màn hình tivi có đường chéo 35 inch");
  const box = within(card);
  fireEvent.change(box.getByLabelText("Đáp số của bạn"), { target: { value: "20" } });
  fireEvent.click(box.getByRole("button", { name: "Kiểm tra" }));
  expect(box.getByRole("status")).toHaveTextContent("Chưa đúng");
  fireEvent.change(box.getByLabelText("Đáp số của bạn"), { target: { value: " 21 " } });
  fireEvent.click(box.getByRole("button", { name: "Kiểm tra" }));
  expect(box.getByRole("status")).toHaveTextContent("Chính xác!");
  const solution = screen.getByText("Xem cách dùng kiến thức của bài");
  expect(screen.getByText(/Kết quả:/)).not.toBeVisible();
  fireEvent.click(solution);
  expect(screen.getByText(/Kết quả:/)).toHaveTextContent("Kết quả: 21");
  expect(screen.getByRole("link", { name: "Tự làm một bài vận dụng khác" })).toHaveAttribute("href", "#van-dung");
});

test("each knowledge section of a topic ends with its own real-world example", async () => {
  setLang("vi");
  renderAt("/t/quadratic", <KnowledgeRead topicId="quadratic" />);
  await screen.findAllByRole("article", { name: "Ví dụ thực tế", hidden: true }, { timeout: 10000 });
  const cards = screen.getAllByRole("article", { name: "Ví dụ thực tế", hidden: true });
  expect(cards.length).toBe(7);
  expect(cards[0]).toHaveTextContent("Tia nước từ vòi phun");
  expect(cards[0]!.closest("details.kn-section")?.querySelector("summary")).toHaveTextContent("Định nghĩa và hình dạng đồ thị");
});
