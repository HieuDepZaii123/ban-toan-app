import { fireEvent, render, screen, within } from "@testing-library/react";
import { test, expect } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { markets } from "./markets.ts";
import { scienceLessons } from "./lessons.ts";

for (const lang of ["vi", "en"] as const) {
  test("market topics, hints and solutions · " + lang, () => {
    setLang(lang);
    const i = lang === "vi" ? 0 : 1;
    render(<ScienceStudy id="tai-chinh" />);
    const tabs = screen.getAllByRole("tab");
    (["basic","exam","adv"] as const).forEach((level,index) => {
      fireEvent.click(tabs[index]!);
      const layer = scienceLessons["tai-chinh"][level];
      const drills = [layer.drill, ...(layer.extraDrills ?? []).filter(drill => !drill.tradingId)];
      markets[level].forEach(({title,example,drill}) => {
        fireEvent.click(screen.getByText(title[i]).closest("summary")!);
        expect(screen.getByText((_,el) => el?.tagName === "P" && !!el.textContent?.includes(example[i]))).toBeVisible();
        const group = screen.getByRole("group",{name:(i ? "Practice " : "Bài luyện ")+(drills.indexOf(drill)+1)});
        const answer = i ? drill.answerEn! : drill.answer;
        expect(group).not.toHaveTextContent(answer);
        fireEvent.click(within(group).getByText(i ? "Hint" : "Gợi ý"));
        expect(group).toHaveTextContent(i ? drill.stepsEn![0]! : drill.steps[0]!);
        expect(group).not.toHaveTextContent(answer);
        fireEvent.click(within(group).getByText(i ? "Solution" : "Lời giải"));
        expect(group).toHaveTextContent(answer);
        fireEvent.click(within(group).getByText(i ? "Hide solution" : "Ẩn lời giải"));
        expect(group).not.toHaveTextContent(answer);
      });
    });
  });
}
test("market scenarios at trigger, break-even, budget and allocation boundaries", () => {
  setLang("en");
  render(<ScienceStudy id="tai-chinh" />);
  const tabs = screen.getAllByRole("tab");
  const change = (label: string,value:number) => fireEvent.change(screen.getByLabelText(label), {target:{value:String(value)}});
  expect(screen.getByText(/triggered, unfilled/)).toBeVisible();
  change("New bid",97);
  expect(screen.getByText(/Stop-limit → 97/)).toBeVisible();
  change("New bid",99);
  expect(screen.getByText("Neither triggered")).toBeVisible();
  fireEvent.click(tabs[1]!);
  change("Expiry price (USD)",106);
  expect(screen.getByText(/Call 0 USD · Put -6 USD/)).toBeVisible();
  change("Expiry price (USD)",94);
  expect(screen.getByText(/Call -6 USD · Put 0 USD/)).toBeVisible();
  expect(screen.getByText(/Over by 36 USD/)).toBeVisible();
  change("Loss budget (USD)",43);
  expect(screen.getByText(/0 contracts · Planned 0 USD/)).toBeVisible();
  fireEvent.click(tabs[2]!);
  expect(screen.getByText(/NAV per unit 90 USD/)).toBeVisible();
  change("Stock weight (%)",0);
  expect(screen.getByText(/NAV per unit 105 USD/)).toBeVisible();
  change("Stock weight (%)",100);
  expect(screen.getByText(/NAV per unit 80 USD/)).toBeVisible();
  setLang("vi");
});
