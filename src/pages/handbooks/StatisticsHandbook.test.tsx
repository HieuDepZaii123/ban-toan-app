import katex from "katex";
import { expect, test } from "vitest";
import { pages } from "../../content/statisticsHandbook.json";
import { renderAt } from "../../test/render.tsx";
import { FormulaPage } from "../FormulaPage.tsx";

test("the handbook preserves PDF numbering and has valid formulas", () => {
  expect(pages).toHaveLength(24);
  const entries = pages.flatMap(page => page.body.flatMap(block => block.number ? [block.number] : []));
  expect(entries).toEqual(Array.from({length: 70}, (_, i) => i + 1));
  for (const page of pages) {
    for (const text of [page.lead, ...page.body.flatMap(b => "rows" in b && b.rows ? b.rows.flat() : [b.text ?? ""])]) {
      const chunks = text.split("$");
      expect(chunks.length % 2).toBe(1);
      chunks.forEach((tex, i) => {
        if (i % 2) katex.renderToString(tex, { strict: "error", throwOnError: true });
      });
    }
  }
});

test("ANOVA can be found and opened directly", () => {
  const search = renderAt("/so-cong-thuc?q=anova", <FormulaPage />);
  expect(search.container.querySelector('a[href="/so-cong-thuc?xstk=21"]')).toBeTruthy();
  search.unmount();
  const { container } = renderAt("/so-cong-thuc?xstk=21", <FormulaPage />);
  expect(container.querySelector("article table")).toHaveTextContent("12 quan sát");
  expect(container.querySelector("article")).toHaveTextContent("1/512");
  expect(container.querySelector(".katex-error")).toBeNull();
  expect(container.querySelector("a[download]")).toHaveAttribute("href", "/so-tay-xac-suat-thong-ke.pdf");
});

test("the five self-check solutions are initially hidden", () => {
  const { container } = renderAt("/so-cong-thuc?xstk=25", <FormulaPage />);
  expect(container.querySelectorAll("article details:not([open])")).toHaveLength(5);
});
