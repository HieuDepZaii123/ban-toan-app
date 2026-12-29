import { ScienceStudy } from "../../science/ScienceStudy.tsx";
import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { GradeDesk } from "../../grades/GradeDesk.tsx";
import { renderAt } from "../../test/render.tsx";
import { setLang } from "../../lib/store.ts";
import { saveInterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import { GRADES, loadGradeBook } from "../grades/load.ts";
import { sciences } from "../../science/catalog.ts";
import stories from "./stories.json";
import english from "./grades/grade-1.json";
import french from "./fr/grade-1.json";
import japanese from "./ja/grade-1.json";

afterEach(() => {
  cleanup();
  saveInterfaceLanguage("en");
  setLang("vi");
});

test("every grade and science area has a simple explanation in each language", async () => {
  const ids = stories.flatMap(s => s.ids);
  expect(new Set(ids).size).toBe(ids.length);
  for (const story of stories) {
    for (const lines of [story.fr, story.ja]) {
      expect([1, 3]).toContain(lines.length);
      expect(lines.every(s => s.trim())).toBe(true);
    }
  }
  for (const grade of GRADES) {
    const book = await loadGradeBook(grade);
    if (!book) throw new Error("Missing grade " + grade);
    for (const chapter of book.chapters) {
      for (const lesson of chapter.lessons) expect(ids).toContain(lesson.id);
    }
  }
  for (const subject of sciences) expect(ids).toContain(subject.id);
});

test("grade one keeps every formula in both translations", () => {
  const math = (s: string) => s.match(/\$[^$]*\$/g) ?? [];
  for (const [key, en] of Object.entries(english)) {
    for (const dict of [french, japanese]) {
      const value = dict[key as keyof typeof english];
      expect(value).toBeTruthy();
      expect(math(value)).toEqual(math(en));
    }
  }
});

test.each([
  ["fr", "Compter de 1 à 10", "Lire le cours en anglais", "Voir la réponse", "4 cuillères"],
  ["ja", "1から10まで かぞえよう", "英語の原文を読む", "こたえを みる", "4ほんだよ"],
] as const)("read, try and compare a %s lesson", async (locale, title, button, reveal, answer) => {
  setLang("en");
  saveInterfaceLanguage(locale);
  renderAt("/en/kien-thuc/1/dem-10", <GradeDesk />);
  expect(await screen.findByRole("heading", { name: title }, { timeout: 5000 })).toBeVisible();
  const summary = screen.getByText(reveal, { selector: "summary" });
  fireEvent.click(summary);
  expect(summary.closest("details")).toHaveTextContent(answer);
  fireEvent.click(screen.getByRole("button", { name: button }));
  expect(await screen.findByRole("heading", { name: "Counting from 1 to 10" })).toBeVisible();
});

test("advanced ideas keep their meaning in simple language", () => {
  const find = (id: string) => stories.find(s => s.ids.includes(id));
  expect(find("derivative")?.fr[0]).toContain("vitesse à cet instant");
  expect(find("derivative")?.ja[0]).toContain("いまの はやさ");
  expect(find("t-test")?.fr[0]).toContain("estime");
  expect(find("z-test")?.fr[0]).toContain("connaît déjà");
  expect(find("bayes")?.ja[0]).toContain("こうこく");
});

test.each([
  ["fr", "Boucles et sommes", "Solution", "Lire le cours en anglais"],
  ["ja", "繰り返しと合計", "解説", "英語の原文を読む"],
] as const)("read the %s programming lesson and compare the original", async (locale, title, reveal, compare) => {
  setLang("en");
  saveInterfaceLanguage(locale);
  renderAt("/en/khoa-hoc/python", <ScienceStudy id="python" />);
  expect(await screen.findByRole("heading", { name: title }, { timeout: 5000 })).toBeVisible();
  // Phần thư viện Python bên dưới cũng có nút lời giải; chỉ tìm trong bài lập trình.
  fireEvent.click(within(document.querySelector<HTMLElement>(".prog")!).getByRole("button", { name: reveal }));
  expect(document.querySelector("ol.steps")).toHaveTextContent("n(n+1)/2");
  fireEvent.click(screen.getByRole("button", { name: compare }));
  expect(await screen.findByRole("heading", { name: "Loops and sums" })).toBeVisible();
});
