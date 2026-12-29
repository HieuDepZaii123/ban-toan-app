import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ChatPanel } from "./ChatPanel.tsx";

test("answers locally without a request", async () => {
  setLang("en");
  const user = userEvent.setup();
  const network = vi.fn().mockRejectedValue(new Error("offline"));
  vi.stubGlobal("fetch", network);
  try {
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.type(screen.getByRole("textbox", { name: "Math question" }), "compound interest annually");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText(/compounded savings/)).toBeVisible();
    expect(network).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
});

test.each(["ask", "practice"])("gives the helpline on the device when a student is in distress (%s)", async (activity) => {
  setLang("vi");
  localStorage.clear();
  const user = userEvent.setup();
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  try {
    const { container } = renderAt("/", <ChatPanel onClose={() => undefined} />);
    if (activity !== "ask") {
      await user.click(screen.getByText("Gia sư cá nhân · chọn cách học"));
      await user.selectOptions(container.querySelector("select:has(option[value=practice])")!, activity);
    }
    await user.type(container.querySelector("textarea")!, "em muốn chết cho xong{Enter}");
    expect(await screen.findByText(/Tổng đài Quốc gia Bảo vệ Trẻ em/)).toBeVisible();
    const stored = localStorage.getItem("ban-toan-chat-private") ?? "";
    expect(stored).not.toContain("em muốn chết");
    expect(stored).not.toContain("Tổng đài Quốc gia Bảo vệ Trẻ em");
    expect(network).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
});

test("names the cause of a wrong attempt on the device, with no request", async () => {
  setLang("vi");
  const user = userEvent.setup();
  const network = vi.fn().mockRejectedValue(new Error("offline"));
  vi.stubGlobal("fetch", network);
  try {
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.type(screen.getByRole("textbox", { name: "Câu hỏi toán" }), "Khai triển (2a - b)^2. Em làm (2a - b)^2 = 4a^2 - b^2. Em sai ở đâu?");
    await user.click(screen.getByRole("button", { name: "Gửi" }));
    expect(await screen.findByText(/Áp quy tắc ra ngoài chỗ nó đúng/, {}, { timeout: 8000 })).toBeVisible();
    expect(network).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
}, 15000);
