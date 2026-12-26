import { screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { getData, resetStore } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { TopicDesk } from "./TopicDesk.tsx";

test("a shared lab link sets the lab, clamps values out of range, and leaves the address bar", async () => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  );
  resetStore();
  localStorage.clear();
  renderAt("/t/quadratic?p=a:2,b:99", <TopicDesk id="quadratic" />);
  await waitFor(() => expect(getData().params.quadratic?.a).toBe(2), {
    timeout: 15_000,
  });
  expect(getData().params.quadratic?.b).toBe(6);
  expect(
    await screen.findByText(/đã được chỉnh về giá trị gần nhất hợp lệ/),
  ).toBeVisible();
  expect(window.location.search).not.toContain("p=");
  expect(
    await screen.findByRole(
      "button",
      { name: "Chia sẻ liên kết" },
      { timeout: 15_000 },
    ),
  ).toBeVisible();
}, 30_000);
