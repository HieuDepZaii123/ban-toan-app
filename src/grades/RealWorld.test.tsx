import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { GradeDesk } from "./GradeDesk.tsx";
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
  const solution = screen.getByText("Xem cách dùng kiến thức của bài");
  expect(screen.getByText(/Kết quả:/)).not.toBeVisible();
  fireEvent.click(solution);
  expect(screen.getByText(/Kết quả:/)).toHaveTextContent("Kết quả: 21");
  expect(screen.getByRole("link", { name: "Tự làm một bài vận dụng khác" })).toHaveAttribute("href", "#van-dung");
});
