import katex from "katex";
import { expect, test } from "vitest";
import { formulaGroups } from "../../content/formulaBook.ts";
import { renderAt } from "../../test/render.tsx";
import { FormulaPage } from "./FormulaPage.tsx";

test("every formula is valid with strict KaTeX font and syntax checks", () => {
  for (const group of formulaGroups) {
    for (const item of group.items) {
      expect(() => katex.renderToString(item.tex, { displayMode: true, throwOnError: true, strict: "error" }), item.name).not.toThrow();
    }
  }
});

test.each([
  ["/so-cong-thuc?q=tu+dien+deu", "Khối đa diện", "khối lăng trụ"],
  ["/en/so-cong-thuc?q=cylinder", "Solids of revolution", "sphere of radius r"],
])("shows the volume labels outside KaTeX at %s", (url, title, label) => {
  const { container } = renderAt(url, <FormulaPage />);
  expect(container.querySelectorAll(".fitem")).toHaveLength(1);
  expect(container.querySelector(".fitem small")).toHaveTextContent(title);
  expect(container.querySelector(".fitem .lecture-note")).toHaveTextContent(label);
  expect(container.querySelector(".fitem annotation")).toHaveTextContent(/V_1=.*V_2=.*V_3=/);
  expect(container.querySelector(".katex-error")).toBeNull();
});
