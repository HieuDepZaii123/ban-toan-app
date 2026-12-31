import { screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

afterEach(() => { vi.unstubAllEnvs(); });

async function footer(online: string) {
  vi.stubEnv("VITE_TUTOR_ONLINE", online);
  vi.resetModules();
  (await import("../lib/store.ts")).setLang("vi");
  const { renderAt } = await import("../test/render.tsx");
  const { SiteFooter } = await import("./SiteFooter.tsx");
  renderAt("/", <SiteFooter />);
}

test("the footer says questions stay on the device when the tutor runs on it", async () => {
  await footer("false");
  expect(screen.getByText(/câu hỏi gửi gia sư đều nằm trên máy này/)).toBeVisible();
  expect(screen.queryByText(/rời máy/)).toBeNull();
});

test("the footer says questions leave the device when the online tutor is on", async () => {
  await footer("true");
  expect(screen.getByText(/câu hỏi gửi trợ lý thì rời máy/)).toBeVisible();
});
