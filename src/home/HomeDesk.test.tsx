import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { NAV_GROUPS } from "../ui/navLinks.ts";
import { HomeDesk } from "./HomeDesk.tsx";

beforeEach(() => {
  setLang("vi");
  class FakeObserver { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  vi.stubGlobal("ResizeObserver", FakeObserver);
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, dispatchEvent: () => false }),
  });
});

describe("Trang chủ và điều hướng: toán đại học", () => {
  test("trang chủ có mục Đại học với liên kết tới từng môn", () => {
    renderAt("/", <HomeDesk />);
    expect(screen.getByRole("heading", { name: "Đại học" })).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Đại số tuyến tính/ });
    expect(link).toHaveAttribute("href", "/dai-hoc/linalg");
    expect(screen.getByRole("link", { name: "Xem tất cả các môn đại học" })).toHaveAttribute("href", "/dai-hoc");
  });

  test("nhóm Học trong điều hướng có trang Đại học", () => {
    const learn = NAV_GROUPS.find((group) => group.id === "learn");
    expect(learn?.pages.some((page) => page.href === "/dai-hoc" && page.label === "Đại học")).toBe(true);
  });
});
