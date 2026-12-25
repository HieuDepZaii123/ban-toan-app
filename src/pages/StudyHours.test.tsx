import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ChatEntry } from "../chat/ChatEntry.tsx";
import { readParent } from "../lib/parent.ts";
import { enableParentMode } from "../parent/parentMode.ts";
import { Speak } from "../ui/Speak.tsx";
import { StudyHours } from "./StudyHours.tsx";

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

test("settings save freely while parent mode is off", () => {
  render(<StudyHours />);
  fireEvent.change(screen.getByLabelText("Giới hạn mỗi ngày"), { target: { value: "45" } });
  fireEvent.click(screen.getByLabelText("Tắt trợ lý AI trên máy này"));
  expect(readParent()).toEqual({ limitMin: 45, tutorOff: true, breakMin: 25 });
  expect(screen.getAllByRole("row")).toHaveLength(9);
});

test("with parent mode on, the parent PIN unlocks the settings and the tutor stays closed", async () => {
  await enableParentMode("2468");
  localStorage.setItem("bt-parent", JSON.stringify({ limitMin: 0, tutorOff: true, breakMin: 25 }));
  render(<StudyHours />);
  const limit = screen.getByLabelText("Giới hạn mỗi ngày");
  expect(limit.closest("fieldset")?.disabled).toBe(true);
  const pin = screen.getByLabelText("Nhập mã PIN của chế độ phụ huynh để đổi cài đặt");
  fireEvent.change(pin, { target: { value: "1111" } });
  fireEvent.click(screen.getByRole("button", { name: "Mở khóa" }));
  expect(await screen.findByText("Mã PIN không đúng.")).toBeTruthy();
  fireEvent.change(pin, { target: { value: "2468" } });
  fireEvent.click(screen.getByRole("button", { name: "Mở khóa" }));
  await waitFor(() => expect(screen.getByLabelText("Giới hạn mỗi ngày").closest("fieldset")?.disabled).toBe(false));

  render(<ChatEntry />);
  fireEvent.click(screen.getByRole("button", { name: "Hỏi toán" }));
  expect(screen.getByText(/đã được phụ huynh tắt/)).toBeTruthy();
});

test("read aloud uses the browser voice and can be stopped", () => {
  const speak = vi.fn();
  const cancel = vi.fn();
  vi.stubGlobal("speechSynthesis", { speak, cancel });
  vi.stubGlobal("SpeechSynthesisUtterance", class { lang = ""; rate = 1; onend: unknown; onerror: unknown; text: string; constructor(text: string) { this.text = text; } });
  render(<Speak text="Tính $3 + 4$." />);
  fireEvent.click(screen.getByRole("button", { name: /Đọc to/ }));
  expect(speak).toHaveBeenCalledOnce();
  expect((speak.mock.calls[0]![0] as { text: string; lang: string }).text).toBe("Tính 3 cộng 4.");
  expect((speak.mock.calls[0]![0] as { lang: string }).lang).toBe("vi-VN");
  fireEvent.click(screen.getByRole("button", { name: /Dừng đọc/ }));
  expect(cancel).toHaveBeenCalled();
});
