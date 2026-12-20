import { fireEvent, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../../test/render.tsx";
import { FormulaPage } from "../learn/FormulaPage.tsx";
import { figures } from "./figureModels.tsx";
import { figureText } from "./figureText.ts";
import { translatedBook, translations } from "./language.ts";
import { loaders } from "../../content/handbooks/load.ts";

test("changing edition keeps the lesson and updates the print view", { timeout: 30000 }, async () => {
  const view = renderAt("/so-cong-thuc?book=dai-so&p=1", <FormulaPage />);
  const picker = view.getByRole("combobox");
  try {
    for (const [lang, label, caption] of [["ja","目次","辺 b"],["fr","Sommaire","Côté b"],["vi","Mục lục","Cạnh b"]] as const) {
      fireEvent.change(picker, {target:{value:lang}});
      await waitFor(() => expect(view.container.querySelector(".hb-nav")).toHaveTextContent(label), {timeout:4000});
      expect(view.container.querySelector(".hb-screen label")).toHaveTextContent(caption);
      expect(view.container.querySelectorAll(".hb-print-lesson")).toHaveLength(20);
      expect(view.container.querySelector(".hb-print-all input")).toBeNull();
      expect(window.location.search).toContain("p=1");
    }
  } finally { localStorage.removeItem("bt.handbook.language"); }
});
test("applied maths switches both the lesson and the printable book", { timeout: 30000 }, async () => {
  const view = renderAt("/so-cong-thuc?book=ung-dung&p=1", <FormulaPage />);
  try {
    for (const lang of ["ja", "fr"] as const) {
      for (const slug of Object.keys(loaders)) expect(translatedBook(lang, slug)).toBeDefined();
      const book = await translatedBook(lang, "ung-dung")!();
      fireEvent.change(view.getByRole("combobox"), { target: { value: lang } });
      await waitFor(() => expect(view.container.querySelector(".hb-screen .hb-entry")).toHaveTextContent(book.pages[0]!.entries[0]!.title), { timeout: 5000 });
      const lessons = view.container.querySelectorAll(".hb-print-lesson");
      expect(lessons).toHaveLength(20);
      book.pages.forEach((page, i) => expect(lessons[i]).toHaveTextContent(page.title));
    }
  } finally { localStorage.removeItem("bt.handbook.language"); }
});
test("all diagrams have localized controls and captions", () => {
  for (const [id, figure] of Object.entries(figures)) {
    for (const lang of ["ja","fr"] as const) {
      const local = figureText(id,lang,figure.draw(figure.start,"en").result);
      expect(local.name).toBeTruthy();
      expect(local.description).toBeTruthy();
    }
  }
});
test("each available translation keeps all formulas, exercises and references", async () => {
  for (const load of Object.values(translations)) {
    const book = await load();
    const original = (await loaders[book.slug]!()).default;
    expect(book.refs).toEqual(original.refs);
    expect(book.pages.length).toEqual(original.pages.length);
    book.pages.forEach((page, i) => {
      const source = original.pages[i]!;
      expect(page.topic).toBe(source.topic);
      expect(page.figure).toBe(source.figure);
      expect(page.entries.map(e=>e.tex)).toEqual(source.entries.map(e=>e.tex));
      expect(page.check.solution.trim()).toBeTruthy();
      const checkInline = (value: unknown, original: unknown): void => {
        if (typeof original === "string") {
          expect(typeof value).toBe("string");
          const remaining = (String(value).match(/\$[^$]+\$/g) ?? []).slice();
          for (const formula of original.match(/\$[^$]+\$/g) ?? []) {
            const index = remaining.indexOf(formula);
            expect(index, formula).toBeGreaterThanOrEqual(0);
            remaining.splice(index, 1);
          }
        } else if (original && typeof original === "object") {
          for (const [key, child] of Object.entries(original)) {
            checkInline((value as Record<string, unknown>)?.[key], child);
          }
        }
      };
      checkInline(page, source);
    });
  }
});
