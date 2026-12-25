import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

test.each(["vi", "en"] as const)("MM lessons and worked returns (%s)", lang => {
  setLang(lang);
  const { container } = render(<ScienceStudy id="cau-truc-von" />);
  const equity = 100 + 40 * 0.25 - 40;
  const cost = (100 * 0.11 + 10 * 0.05 - 40 * 0.05) / equity;
  const wacc = (cost * equity + 40 * 0.05 * 0.75) / 110;
  const results = ["11%", "15%", (cost * 100).toFixed(2).replace(".", lang === "vi" ? "," : ".") + "%"];
  expect(wacc).toBeCloseTo(0.10);
  const tabs = within(screen.getByRole("tablist", { name: lang === "vi" ? "Mức bài" : "Lesson level" })).getAllByRole("tab");
  expect(tabs).toHaveLength(3);
  tabs.forEach((tab, i) => {
    fireEvent.click(tab);
    const terms = lang === "vi"
      ? ["Tỷ suất sinh lời kỳ vọng", "Bán khống", "chi phí lãi sau thuế là 1,5 tỷ"]
      : ["Expected return", "Short selling", "after-tax interest cost of 1.5 billion"];
    expect(container).toHaveTextContent(terms[i]!);
    if (i === 1) expect(container).toHaveTextContent(lang === "vi" ? "6 lên 10 điểm phần trăm" : "6 to 10 percentage points");
    if (i === 2) expect(container).toHaveTextContent(lang === "vi" ? "chỉ là 30 tỷ" : "only 30 billion");
    fireEvent.click(screen.getByText(lang === "vi" ? "Lời giải" : "Solution"));
    expect(container).toHaveTextContent(results[i]!);
    expect(container.querySelector(".katex-error")).toBeNull();
  });
});