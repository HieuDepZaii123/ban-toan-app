import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { DocPage } from "../pages/DocPage.tsx";
import { renderAt } from "../test/render.tsx";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

test("a teacher describes a figure, previews it and inserts it into the draft", () => {
  const { container } = renderAt("/soan-tai-lieu", <DocPage />);
  fireEvent.click(screen.getByRole("button", { name: "Chèn hình" }));
  const description = screen.getByLabelText("Mô tả hình");
  fireEvent.change(description, { target: { value: "tam giác ABC vuông tại A, AB = 3, AC = 4" } });
  expect(screen.getByRole("img", { name: "Tam giác ABC vuông tại A" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Chèn vào bản soạn" }));
  const draft = screen.getByLabelText("Nội dung tài liệu") as HTMLTextAreaElement;
  expect(draft.value).toContain("[[Hình: tam giác ABC vuông tại A, AB = 3, AC = 4]]");
  expect(container.querySelector(".doc-sheet .doc-figure svg")).not.toBeNull();
  expect(container.querySelector(".doc-sheet figcaption")).toHaveTextContent("tam giác ABC vuông tại A, AB = 3, AC = 4");
});

test("a description the engine cannot read explains what it can draw", () => {
  const { container } = renderAt("/soan-tai-lieu", <DocPage />);
  fireEvent.click(screen.getByRole("button", { name: "Chèn hình" }));
  fireEvent.change(screen.getByLabelText("Mô tả hình"), { target: { value: "con mèo" } });
  expect(container.querySelector(".doc-figure-panel .doc-figure-error")).toHaveTextContent("Bàn Toán vẽ được tam giác");
  expect(screen.getByRole("button", { name: "Chèn vào bản soạn" })).toBeDisabled();
});
