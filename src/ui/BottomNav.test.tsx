import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { saveInterfaceLanguage } from "./interfaceLanguage.ts";
import { BottomNav } from "./BottomNav.tsx";
import { NAV_GROUPS } from "./navLinks.ts";

function setup(path: string) {
  setLang("vi");
  saveInterfaceLanguage("vi");
  renderAt(path, <BottomNav />);
  return within(screen.getByRole("navigation", { name: "Khu chính" }));
}

test("four main areas have tabs and the current one is marked", () => {
  const nav = setup("/so-loi");
  expect(nav.getByRole("link", { name: "Hôm nay" })).toHaveAttribute("aria-current", "true");
  expect(nav.getByRole("link", { name: "Học" })).not.toHaveAttribute("aria-current");
  expect(nav.getByRole("link", { name: "Luyện thi" })).toHaveAttribute("href", "/luyen");
  expect(nav.getByRole("link", { name: "Khám phá" })).toHaveAttribute("href", "/xuong-hinh");
});

test("More opens every remaining page and closes on Escape", () => {
  const nav = setup("/lop-hoc");
  const more = nav.getByRole("button", { name: "Thêm" });
  expect(more).toHaveAttribute("data-current", "true");
  expect(more).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(more);
  expect(more).toHaveAttribute("aria-expanded", "true");
  for (const label of ["Giao bài", "Soạn tài liệu", "Phụ huynh", "Premium", "Chính sách"]) {
    expect(nav.getByRole("link", { name: label })).toBeInTheDocument();
  }
  expect(nav.getByRole("link", { name: "Giao bài" })).toHaveAttribute("aria-current", "page");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(more).toHaveAttribute("aria-expanded", "false");
  expect(more).toHaveFocus();
});

test("no page is lost: every page outside the four tabs sits in the More sheet", () => {
  const nav = setup("/");
  fireEvent.click(nav.getByRole("button", { name: "Thêm" }));
  const hrefs = new Set(nav.getAllByRole("link").map((link) => link.getAttribute("href")));
  for (const group of NAV_GROUPS) {
    const pages = ["today", "learn", "practice", "explore"].includes(group.id) ? group.pages.slice(0, 1) : group.pages;
    for (const page of pages) expect(hrefs.has(page.href), page.href).toBe(true);
  }
});
