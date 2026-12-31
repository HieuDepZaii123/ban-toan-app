import { screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { saveInterfaceLanguage } from "./interfaceLanguage.ts";
import { SiteHeader } from "./SiteHeader.tsx";

function header(path: string) {
  setLang("vi");
  saveInterfaceLanguage("vi");
  renderAt(path, <SiteHeader />);
  return within(screen.getByRole("banner"));
}

test("the header has a Blog button on every page", () => {
  const bar = header("/");
  const blog = bar.getByRole("link", { name: "Blog" });
  expect(blog).toHaveAttribute("href", "/blog");
  expect(blog).not.toHaveAttribute("aria-current");
});

test("the Blog button is marked on the blog page", () => {
  const bar = header("/blog");
  const links = bar.getAllByRole("link", { name: "Blog" });
  expect(links.some((link) => link.classList.contains("blog-link") && link.getAttribute("aria-current") === "page")).toBe(true);
});
