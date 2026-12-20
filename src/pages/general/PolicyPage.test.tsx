import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { PolicyPage } from "./PolicyPage.tsx";

test("explains the scope of data clearing and asks before clearing browser data", () => {
  setLang("vi");
  localStorage.setItem("ban-toan-progress", "saved");
  sessionStorage.setItem("ban-toan-chat", "saved");
  vi.stubGlobal("confirm", vi.fn(() => false));
  renderAt("/chinh-sach", <PolicyPage />);

  expect(screen.getByRole("heading", { name: "2. Bảo vệ thông tin trên thiết bị" })).toBeInTheDocument();
  expect(screen.getByText(/không xóa bản sao bài luyện đã đồng bộ lên máy chủ/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Xóa dữ liệu trên thiết bị này" }));

  expect(window.confirm).toHaveBeenCalledOnce();
  expect(localStorage.getItem("ban-toan-progress")).toBe("saved");
  expect(sessionStorage.getItem("ban-toan-chat")).toBe("saved");
});

test("shows the privacy controls in English", () => {
  setLang("en");
  renderAt("/en/chinh-sach", <PolicyPage />);

  expect(screen.getByRole("heading", { name: "2. Protecting information on your device" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Clear data on this device" })).toBeInTheDocument();
});
