import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

test.each(["vi", "en"] as const)("valuation drills reveal steps independently (%s)", lang => {
  setLang(lang);
  const vi = lang === "vi";
  render(<ScienceStudy id="dinh-gia" />);
  const tabs = within(screen.getByRole("tablist", { name: vi ? "Mức bài" : "Lesson level" })).getAllByRole("tab");
  for (const tab of tabs) {
    fireEvent.click(tab);
    const groups = screen.getAllByRole("group", { name: /^(Bài luyện|Practice) [1-5]$/ });
    const basic = tab.textContent === (vi ? "Cơ bản" : "Foundations");
    expect(groups).toHaveLength(basic ? 5 : 3);
    if (basic) {
      for (const [index, amount] of [[3, "5.91"], [4, "51.60"]] as const) {
        const exercise = within(groups[index]!);
        fireEvent.click(exercise.getByText(vi ? "Lời giải" : "Solution"));
        expect(groups[index]).toHaveTextContent(vi ? amount.replace(".", ",") : amount);
      }
    }
    if (!groups[1] || !groups[2]) throw new Error("Missing valuation drills");
    const second = within(groups[1]);
    fireEvent.click(second.getByText(vi ? "Gợi ý" : "Hint"));
    expect(second.getAllByRole("listitem")).toHaveLength(1);
    fireEvent.click(second.getByText(vi ? "Bước tiếp" : "Next step"));
    expect(second.getByText(vi ? "Đáp số:" : "Answer:")).toBeInTheDocument();
    expect(within(groups[2]).queryByRole("list")).toBeNull();
    fireEvent.click(within(groups[2]).getByText(vi ? "Lời giải" : "Solution"));
    expect(within(groups[2]).getAllByRole("listitem")).toHaveLength(2);
  }
});
