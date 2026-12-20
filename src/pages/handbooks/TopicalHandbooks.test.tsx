import katex from "katex";
import { expect, test } from "vitest";
import { handbooks, topicalHandbookMatches, topicalHandbooksFor } from "../../content/handbookIndex.ts";
import { loaders } from "../../content/handbooks/load.ts";
import { makeIndex } from "../../content/handbooks/types.ts";
import { renderAt } from "../../test/render.tsx";
import { FormulaPage } from "../learn/FormulaPage.tsx";

test("the five handbook indexes cover all authored lessons", () => {
  expect(handbooks.map((book) => book.pages.length)).toEqual([20, 25, 20, 15, 20]);
  expect(handbooks.reduce((sum, book) => sum + book.count, 0)).toBe(200);
  expect(topicalHandbooksFor("quadratic").length).toBeGreaterThan(0);
  expect(topicalHandbookMatches("Viete").some((hit) => hit.slug === "dai-so")).toBe(true);
  expect(topicalHandbookMatches("ham so bac hai").length).toBeGreaterThan(0);
});

test("all handbook formulas render and the original domain conditions are preserved", async () => {
  const books = await Promise.all(Object.values(loaders).map((loader) => loader().then(({ default: book }) => book)));
  expect(handbooks).toEqual(books.map(makeIndex));
  for (const book of books) {
    for (const page of book.pages) {
      for (const entry of page.entries) {
        expect(() => katex.renderToString(entry.tex, { strict: "error", throwOnError: true })).not.toThrow();
        expect(entry.condition.trim()).not.toBe("");
        expect(entry.why.trim()).not.toBe("");
        expect(entry.example.trim()).not.toBe("");
      }
    }
  }
});

test("search results open a handbook directly from the formula book", async () => {
  const search = renderAt("/so-cong-thuc?q=viete", <FormulaPage />);
  expect(search.container.querySelector('a[href*="book=dai-so"]')).toBeTruthy();
  search.unmount();
  const page = renderAt("/so-cong-thuc?book=dai-so&p=0", <FormulaPage />);
  await page.findByText("Tách một bình phương");
  expect(page.container.querySelector(".hb-index")).toBeTruthy();
});

test("a requested lesson shows its proof and keeps its answer collapsed", async () => {
  const { container, findAllByText } = renderAt("/so-cong-thuc?book=dai-so&p=1", <FormulaPage />);
  expect(await findAllByText("Bình phương của tổng và hiệu")).toHaveLength(2);
  expect(container.querySelector(".hb-proof")).toBeTruthy();
  expect(container.querySelector(".hb-screen .hb-check")).not.toHaveAttribute("open");
  expect(container.querySelectorAll(".hb-print-lesson")).toHaveLength(20);
  expect(container.querySelectorAll(".hb-print-all .hb-check-print")).toHaveLength(20);
  expect(container.querySelector(".hb-print-all .hb-check-print details")).toBeNull();
  expect(container.querySelector(".hb-print-all .hb-check-print")).toHaveTextContent("không xác định");
  expect(container.querySelectorAll(".hb-print-all .hb-figure-static")).toHaveLength(5);
  expect(container.querySelectorAll(".hb-print-all input, .hb-print-all button")).toHaveLength(0);
  const sliderIds = [...container.querySelectorAll<HTMLInputElement>('.hb-book input[type="range"]')].map((input) => input.id);
  expect(new Set(sliderIds).size).toBe(sliderIds.length);
  expect(container.querySelector(".hb-nav button")).toHaveTextContent("Lưu PDF / in toàn bộ");
});
