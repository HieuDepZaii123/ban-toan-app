import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { statisticsPractice } from "./statisticsPractice.ts";

for (const lang of ["vi", "en"] as const) {
  test("statistics scenarios and progressive solutions in " + lang, () => {
    setLang(lang);
    renderAt("/khoa-hoc/thong-ke", <ScienceStudy id="thong-ke" />);
    const vi = lang === "vi";
    const tabs = screen.getAllByRole("tab");
    const levels = Object.values(statisticsPractice);
    expect(levels.map(rows => rows.length)).toEqual([4, 4, 5]);
    levels.forEach((rows, index) => {
      fireEvent.click(tabs[index]!);
      for (const row of rows) {
        const group = screen.getAllByRole("group").find(el => el.textContent?.includes(vi ? row.q : row.qEn))!;
        const answer = vi ? row.answer : row.answerEn;
        fireEvent.click(within(group).getByText(vi ? "Gợi ý" : "Hint"));
        expect(group).not.toHaveTextContent(answer);
        fireEvent.click(within(group).getByText(vi ? "Lời giải" : "Solution"));
        expect(group).toHaveTextContent(answer);
      }
    });
  });
}
