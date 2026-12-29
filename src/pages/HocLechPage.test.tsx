import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { HocLechPage } from "./HocLechPage.tsx";

function vietnamese() {
  setLang("vi");
  saveInterfaceLanguage("vi");
}

test("the chooser offers one path per strong subject", () => {
  vietnamese();
  renderAt("/hoc-lech", <HocLechPage path="/hoc-lech" />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Toán cho người học lệch");
  expect(screen.getByRole("heading", { name: "Bắt đầu nhẹ" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Ngữ văn/ })).toHaveAttribute("href", "/hoc-lech/van");
  expect(screen.getByRole("link", { name: /Thể thao/ })).toHaveAttribute("href", "/hoc-lech/the-thao");
});

test("a path explains through the strong subject and hides the answer until asked", () => {
  vietnamese();
  renderAt("/hoc-lech/the-thao", <HocLechPage path="/hoc-lech/the-thao" />);
  expect(screen.getAllByRole("heading", { name: "Bạn đã giỏi" })).toHaveLength(4);
  const buttons = screen.getAllByRole("button", { name: "Hiện lời giải" });
  expect(screen.queryAllByText("Đáp số.")).toHaveLength(0);
  fireEvent.click(buttons[0]!);
  expect(screen.getAllByText("Đáp số.")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Ẩn lời giải" })).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("link", { name: "Ngữ văn" })).toHaveAttribute("href", "/hoc-lech/van");
});

test("an unknown path points back to the chooser", () => {
  vietnamese();
  renderAt("/hoc-lech/khong-co", <HocLechPage path="/hoc-lech/khong-co" />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Không thấy lối học này");
  expect(screen.getByRole("link", { name: "Về trang chọn môn" })).toHaveAttribute("href", "/hoc-lech");
});
