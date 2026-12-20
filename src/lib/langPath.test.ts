import { expect, test } from "vitest";
import { englishHref, isEnglishPath, routePath } from "./langPath.ts";

test("English routes sit under /en without touching Vietnamese routes", () => {
  expect(isEnglishPath("/en")).toBe(true);
  expect(isEnglishPath("/en/kien-thuc/8")).toBe(true);
  expect(isEnglishPath("/kien-thuc/8")).toBe(false);
  expect(isEnglishPath("/english")).toBe(false);
  expect(routePath("/en")).toBe("/");
  expect(routePath("/en/t/quadratic")).toBe("/t/quadratic");
  expect(routePath("/t/quadratic")).toBe("/t/quadratic");
});

test("internal links keep the reader inside the English edition", () => {
  expect(englishHref("/en", "/")).toBe("/en");
  expect(englishHref("/en/kien-thuc/8", "/kien-thuc/8/binh-hanh")).toBe("/en/kien-thuc/8/binh-hanh");
  expect(englishHref("/en/t/quadratic", "/en/kien-thuc")).toBe("/en/kien-thuc");
  expect(englishHref("/kien-thuc/8", "/kien-thuc/8/binh-hanh")).toBe("/kien-thuc/8/binh-hanh");
  expect(englishHref("/en", "https://example.com")).toBe("https://example.com");
  expect(englishHref("/en", "#content")).toBe("#content");
});
