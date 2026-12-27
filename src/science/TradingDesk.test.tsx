import { fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { tradingUnits } from "./trading/curriculum.ts";
import { scienceLessons } from "./lessons.ts";
import { demoBars, serializeBars } from "./trading/series.ts";
import french from "../content/i18n/fr/science.json";
import japanese from "../content/i18n/ja/science.json";

function workshop(lang: "vi" | "en" | "fr" | "ja") {
  setLang(lang === "vi" ? "vi" : "en");
  saveInterfaceLanguage(lang);
  const { container } = render(<ScienceStudy id="tai-chinh" />);
  const root = container.querySelector<HTMLElement>(".trade")!;
  return { root, lab: within(root) };
}

afterEach(() => {
  saveInterfaceLanguage("vi");
  setLang("vi");
});

test.each(["vi", "en"] as const)("examples have unique exercises, hints and answers in %s", lang => {
  const { root } = workshop(lang);
  const en = lang === "en";
  const ids = new Set<string>();
  (["basic", "exam", "adv"] as const).forEach((level, i) => {
    fireEvent.click(root.querySelectorAll(".trade-nav button")[i]!);
    const cards = root.querySelectorAll<HTMLElement>(".trade-lessons details");
    const lessons = tradingUnits[level];
    expect(cards.length).toBe(lessons.length);
    lessons.forEach((unit, n) => {
      ids.add(unit.id);
      const card = cards[n]!;
      const drill = unit.drill;
      expect(scienceLessons["tai-chinh"][level].extraDrills?.filter(d => d.tradingId === unit.id)).toHaveLength(1);
      expect(card).toHaveTextContent(unit.title[en ? 1 : 0]);
      fireEvent.click(card.querySelector("summary")!);
      expect(card).toHaveTextContent(unit.example[en ? 1 : 0]);
      const group = card.querySelector<HTMLElement>('[role="group"]')!;
      const q = within(group);
      const answer = en ? drill.answerEn! : drill.answer;
      expect(group.querySelector("ol")).toBeNull();
      fireEvent.click(q.getByText(en ? "Hint" : "Gợi ý"));
      expect(group).toHaveTextContent(en ? drill.stepsEn![0]! : drill.steps[0]!);
      expect(group.querySelectorAll("li")).toHaveLength(1);
      fireEvent.click(q.getByText(en ? "Solution" : "Lời giải"));
      expect(group).toHaveTextContent(answer);
      fireEvent.click(q.getByText(en ? "Hide solution" : "Ẩn lời giải"));
      expect(group.querySelector("ol")).toBeNull();
    });
  });
  expect(ids.size).toBe(16);
});

const dictionaries: Record<"fr" | "ja", Record<string, string>> = { fr: french, ja: japanese };
test.each(["fr", "ja"] as const)("translated workshop, teaching notes and controls in %s", async lang => {
  const dict = dictionaries[lang];
  const { root, lab } = workshop(lang);
  await lab.findByText(dict["Trading with virtual capital"]!, {}, { timeout: 5000 });
  const texts = Object.values(tradingUnits).flat().flatMap(u => [
    ...[u.title, ...u.read, u.example, u.caution].map(p => p[1]),
    u.drill.qEn!, ...u.drill.stepsEn!, u.drill.answerEn!,
  ]);
  const files = import.meta.glob<string>("./trading/*.tsx", { eager: true, query: "?raw", import: "default" });
  for (const file of Object.values(files)) {
    for (const m of file.matchAll(/\bt\(\s*"(?:[^"\\]|\\.)*"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\)/g)) {
      texts.push(JSON.parse('"' + m[1] + '"'));
    }
  }
  expect(new Set(texts).size).toBeGreaterThan(390);
  for (const original of new Set(texts)) {
    const translation = dict[original];
    expect(translation, original).toBeTruthy();
    if (lang === "ja") expect(translation, original).toMatch(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u);
    if (original.length > 50) expect(translation).not.toContain(original);
  }
  expect(root).toHaveTextContent(dict[tradingUnits.basic[0]!.drill.qEn!]!);
  fireEvent.click(root.querySelectorAll(".trade-nav button")[2]!);
  expect(root).toHaveTextContent(dict["Synthetic data cannot confirm a real market edge."]!);
});

test("paper cancellation preserves fills and news checks use only available figures", () => {
  const { root, lab } = workshop("en");
  fireEvent.click(lab.getByText("Submit paper order"));
  expect(root).toHaveTextContent("Filled 30 · Working 40 · Cancelled 0");
  fireEvent.click(lab.getByText("Cancel working remainder"));
  expect(root).toHaveTextContent("Filled 30 · Working 0 · Cancelled 40");
  fireEvent.click(root.querySelectorAll(".trade-nav button")[1]!);
  for (const [time, outcome] of [["08:29", "Pending"], ["08:30", "Stay out."], ["08:31", "− 2 = 1"], ["08:35", "− 2 = -3"]] as const) {
    fireEvent.click(lab.getByText(time));
    expect(root.querySelector(".trade-receipt")).not.toHaveTextContent("08:45 bid");
    fireEvent.click(lab.getByText("Reveal the 08:45 outcome"));
    expect(root).toHaveTextContent(outcome);
  }
});

test("opening holdout freezes settings, retains history and marks further exploration", () => {
  const { root, lab } = workshop("en");
  fireEvent.click(root.querySelectorAll(".trade-nav button")[2]!);
  const fee = lab.getByLabelText("Commission");
  fireEvent.change(fee, { target: { value: "9" } });
  expect(lab.getByText(/CAPITAL, WINDOW, RULE, FEE_BP/)).toHaveTextContent('10000, 10, "trend", 9, 5, 5, 0.12');
  fireEvent.click(lab.getByText("Freeze rules and open holdout"));
  expect(fee).toBeDisabled();
  expect(root).toHaveTextContent("Holdout log for this session · 1");
  fireEvent.click(root.querySelectorAll(".trade-nav button")[0]!);
  fireEvent.click(root.querySelectorAll(".trade-nav button")[2]!);
  expect(lab.getByLabelText("Commission")).toBeDisabled();
  fireEvent.click(lab.getByText("Unlock for exploration"));
  expect(lab.getByLabelText("Commission")).toBeEnabled();
  expect(root).toHaveTextContent("Confirmation needs fresh data.");
  expect(root).toHaveTextContent("Synthetic data cannot confirm a real market edge.");
});

test("invalid uploads hide stale results until an explicit choice", async () => {
  const { root, lab } = workshop("en");
  fireEvent.click(root.querySelectorAll(".trade-nav button")[2]!);
  const input = root.querySelector("input[type=file]")!;
  const upload = (s: string) => fireEvent.change(input, { target: { files: [{ size: s.length, name: "trial.csv", text: async () => s }] } });
  upload("wrong,header");
  expect(await lab.findByRole("alert")).toHaveTextContent("six example column names");
  expect(lab.queryByLabelText("Backtest dashboard")).toBeNull();
  expect(lab.getByText("Freeze rules and open holdout")).toBeDisabled();
  fireEvent.click(lab.getByText("Keep previous data"));
  upload(serializeBars(demoBars().slice(0, 120)));
  await lab.findByText("trial.csv");
  expect(root).toHaveTextContent("60 sessions");
  expect(lab.getByLabelText("Backtest dashboard")).toBeVisible();
  upload(serializeBars(demoBars()));
  await lab.findByText("BTX · synthetic data");
  expect(root).toHaveTextContent("Synthetic data cannot confirm a real market edge.");
});
