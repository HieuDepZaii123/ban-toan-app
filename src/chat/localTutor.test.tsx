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
