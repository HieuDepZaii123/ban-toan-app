import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { LessonSolid, SolidBench } from "./SolidBench.tsx";

test("lesson volumes and areas render as math units without accidental line breaks", () => {
  for (const kind of ["hop", "lap"] as const) {
    const html = renderToStaticMarkup(<LessonSolid model={{ kind, params: { a: 2, b: 3, h: 4 } }} />);
    expect(html).not.toContain('linebreak="newline"');
    expect(html).not.toContain("katex-error");
    expect(html).toContain('mathvariant="normal">c</mi>');
    expect(html).toContain('mathvariant="normal">m</mi>');
    expect(html).toContain("<mn>3</mn></msup>");
    expect(html).toContain("<mn>2</mn></msup>");
  }
});

test("workshop surface units are inside a rendered formula", () => {
  const html = renderToStaticMarkup(<SolidBench />);
  expect(html).toContain('mathvariant="normal">c</mi>');
  expect(html).toContain("<mn>2</mn></msup>");
  expect(html).not.toContain("katex-error");
});
