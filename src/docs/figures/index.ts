import { describeFigure } from "./describe.ts";
import { drawFigure, type Figure } from "./draw.ts";

export { FIGURE_EXAMPLES } from "./describe.ts";
export type { Figure } from "./draw.ts";

/** Từ mô tả tiếng Việt ra hình SVG, hoặc một câu nhắc cách viết. */
export function figureFrom(description: string): { ok: true; figure: Figure } | { ok: false; message: string } {
  const read = describeFigure(description);
  if (!read.ok) return read;
  const drawn = drawFigure(read.spec);
  return typeof drawn === "string" ? { ok: false, message: drawn } : { ok: true, figure: drawn };
}

/** Dòng để chèn vào bản soạn. */
export function figureLine(description: string): string {
  return `[[Hình: ${description.replace(/\s+/g, " ").replace(/\]\]/g, "] ]").trim()}]]`;
}
