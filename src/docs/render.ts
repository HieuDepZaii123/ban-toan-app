import katex from "katex";
import { figureFrom } from "./figures/index.ts";
import { parseDoc, type Inline } from "./model.ts";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderInlines(inlines: readonly Inline[]): string {
  return inlines.map((part) => {
    if (part.kind === "math") return katex.renderToString(part.tex, { throwOnError: false, displayMode: part.display, output: "htmlAndMathml" });
    const text = escapeHtml(part.text);
    if (part.kind === "bold") return `<strong>${text}</strong>`;
    if (part.kind === "italic") return `<em>${text}</em>`;
    return text;
  }).join("");
}

/** Xem trước bản soạn: tiêu đề, danh sách, đậm, nghiêng, KaTeX và hình vẽ từ mô tả. */
export function renderDoc(source: string): string {
  return parseDoc(source).map((block) => {
    if (block.kind === "h") return `<h${block.level}>${renderInlines(block.inlines)}</h${block.level}>`;
    if (block.kind === "ul") return `<ul>${block.items.map((item) => `<li>${renderInlines(item)}</li>`).join("")}</ul>`;
    if (block.kind === "figure") {
      const made = figureFrom(block.description);
      return made.ok
        ? `<figure class="doc-figure">${made.figure.svg}<figcaption>${escapeHtml(block.description)}</figcaption></figure>`
        : `<p class="doc-figure-error" role="note">Chưa vẽ được hình “${escapeHtml(block.description)}”. ${escapeHtml(made.message)}</p>`;
    }
    if (block.kind === "ol") return `<ol>${block.items.map((item) => `<li>${renderInlines(item)}</li>`).join("")}</ol>`;
    return `<p>${block.lines.map((line) => renderInlines(line)).join("<br>")}</p>`;
  }).join("");
}
