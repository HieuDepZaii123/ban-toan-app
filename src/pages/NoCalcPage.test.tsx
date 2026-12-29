import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { NoCalcPage } from "./NoCalcPage.tsx";

test("a round asks for a guess, an answer, then a calculator check, and ends with a summary", () => {
  renderAt("/khong-may-tinh", <NoCalcPage />);
  expect(screen.getByRole("heading", { name: "Vòng không máy tính" })).toBeVisible();
  for (let q = 1; q <= 10; q += 1) {
    expect(screen.getByText(new RegExp(`Câu ${q} trên 10`))).toBeVisible();
    const sanity = screen.queryByRole("group", { name: "Hợp lý không?" });
    if (sanity) {
      fireEvent.click(screen.getByRole("button", { name: "Hợp lý" }));
    } else {
      const guess = screen.queryAllByRole("group").find((g) => /Đoán nhanh/.test(g.getAttribute("aria-label") ?? ""));
      if (guess) fireEvent.click(guess.querySelector("button")!);
      fireEvent.change(screen.getByLabelText("Đáp số của bạn"), { target: { value: "1" } });
      fireEvent.click(screen.getByRole("button", { name: "Kiểm" }));
      expect(screen.getByText(/Ý hay để nhẩm/)).toBeVisible();
    }
    fireEvent.click(screen.getByRole("button", { name: "Câu tiếp" }));
  }
  expect(screen.getByRole("heading", { name: "Xong một vòng" })).toBeVisible();
  expect(screen.getByText(/trên 7 câu/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Vòng mới" }));
  expect(screen.getByText(/Câu 1 trên 10/)).toBeVisible();
});
