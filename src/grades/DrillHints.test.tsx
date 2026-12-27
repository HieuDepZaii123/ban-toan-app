import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { GradeDesk } from "./GradeDesk.tsx";

test("drills without written hints get two hints from the lesson, and a miss names the lesson's common slip", async () => {
  renderAt("/kien-thuc/1/dem-10", <GradeDesk />);
  const title = await screen.findByRole(
    "heading",
    { name: "Tự luyện" },
    { timeout: 10000 },
  );
  const drills = within(title.closest("article")!);
  fireEvent.click(drills.getAllByText("Gợi ý 1")[0]!);
  expect(drills.getAllByText(/Ý chính của bài:/)[0]).toBeVisible();
  fireEvent.click(drills.getAllByText("Gợi ý 2")[0]!);
  expect(drills.getAllByText(/Bước đầu trong ví dụ của bài:/)[0]).toBeVisible();
  fireEvent.change(drills.getAllByRole("textbox")[0]!, {
    target: { value: "99" },
  });
  fireEvent.click(drills.getAllByText("Kiểm tra")[0]!);
  expect(drills.getByText(/Chưa đúng\. Lỗi hay gặp ở bài này:/)).toBeVisible();
});
