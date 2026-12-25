import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { DangHoc } from "./DangHoc.tsx";

test("a problem-type name with a formula is typeset, not shown as raw TeX", async () => {
  // limit.ts names a type «Dạng $\frac{0}{0}$ của phân thức»: the heading must go through MathText.
  const { container } = render(<DangHoc topicId="limit" />);
  await waitFor(() => expect(container.querySelectorAll("article h3").length).toBeGreaterThan(0), { timeout: 20_000 });
  const headings = [...container.querySelectorAll("article h3")];
  expect(headings.some((h) => h.querySelector(".katex"))).toBe(true);
  for (const h of headings) {
    // KaTeX keeps its source in hidden MathML, so look only at the text outside the formula.
    const plain = h.cloneNode(true) as HTMLElement;
    plain.querySelectorAll(".katex").forEach((node) => node.remove());
    expect(plain.textContent).not.toMatch(/\$|\\frac/);
  }
});
