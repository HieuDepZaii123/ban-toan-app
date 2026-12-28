import { expect, test } from "vitest";
import { scienceLessons, type ScienceLayer } from "../../science/lessons.ts";
import { scienceFoundations } from "../../science/scienceFoundations.ts";
import { sciences } from "../../science/catalog.ts";
import { programTopics } from "../../science/programmingIndex.ts";
import { programUnits } from "../../science/programmingLessons.ts";
import { controls, trials } from "../../science/programmingExamples.ts";
import type { EnDict } from "./en.ts";

const books = new Map<string, EnDict>();
for (const directory of [
  import.meta.glob<EnDict>("./grades/*.json", { eager: true, import: "default" }),
  import.meta.glob<EnDict>("./knowledge/*.json", { eager: true, import: "default" }),
  import.meta.glob<EnDict>("./knowledge-university/*.json", { eager: true, import: "default" }),
]) {
  for (const [path, data] of Object.entries(directory)) {
    const name = path.slice(path.lastIndexOf("/") + 1);
    // Legacy university dictionaries share filenames with the longer current editions.
    books.set(name, { ...data, ...books.get(name) });
  }
}
const translations = import.meta.glob<EnDict>(["./fr/*.json", "./ja/*.json"], { eager: true, import: "default" });

// Extra exercises are authored separately from the generated dictionaries.
const extras = import.meta.glob<EnDict>("./supplements/*.json", { eager: true, import: "default" });
books.set("grade-3.json", { ...extras["./supplements/grade-3.json"], ...books.get("grade-3.json") });
for (const language of ["fr", "ja"]) {
  const key = "./" + language + "/grade-3.json";
  translations[key] = { ...extras["./supplements/" + language + "-3.json"], ...translations[key] };
}

const science = new Set<string>();
function drill(d: ScienceLayer["drill"]) {
  science.add(d.qEn ?? d.q).add(d.answerEn ?? d.answer);
  for (const step of d.stepsEn ?? d.steps) science.add(step);
}
for (const { id, titleEn, blurbEn } of sciences) {
  science.add(titleEn).add(blurbEn);
  if (id === "python") continue;
  for (const layer of Object.values(scienceLessons[id])) {
    for (const text of layer.bitsEn ?? layer.bits) science.add(text);
    drill(layer.drill);
    for (const d of layer.extraDrills ?? []) drill(d);
    for (const m of layer.models ?? []) {
      science.add(m.titleEn);
      for (const bit of m.bitsEn) science.add(bit);
      drill(m.drill);
    }
  }
}
for (const { en } of Object.values(scienceFoundations)) {
  science.add(en.title).add(en.introduction);
  for (const c of en.concepts) science.add(c.title).add(c.description);
}
for (const { id, en } of programTopics) {
  const unit = programUnits[id];
  science.add(en).add(unit.pitfall[1]).add(trials[id].en).add(trials[id].result.en);
  for (const bit of unit.bitsEn) science.add(bit);
  for (const control of controls[id]) science.add(control[1]);
  drill(unit.drill);
}
books.set("science.json", Object.fromEntries([...science].map(text => [text, text])));

test.each(["fr", "ja"])("%s readings cover the active editions and preserve formulas", locale => {
  const math = (s: string) => JSON.stringify(s.match(/\$[^$]*\$/g) ?? []);
  const errors = [];
  for (const [file, source] of books) {
    const dictionary = translations["./" + locale + "/" + file];
    for (const [key, original] of Object.entries(source)) {
      const value = dictionary?.[key];
      // A stray separator can expose reviewer notes. Keep paired bars such as |z|.
      const text = value?.replace(/\$[^$]*\$/g, "") ?? "";
      const strayBar = (text.match(/\|/g) ?? []).length % 2 !== 0 && !original.includes("|");
      if (!value?.trim() || /ZX\d+Z|⁇|誤訳/.test(value) || strayBar || math(value) !== math(original)) {
        errors.push(file + " " + original.slice(0, 70));
      }
    }
  }
  expect(errors).toEqual([]);
});

test("grade 3 active lessons have translations for worked steps, feedback and chapter exercises", async () => {
  const { loadGradeBook } = await import("../grades/load.ts");
  const book = await loadGradeBook(3);
  if (!book) throw new Error("Grade 3 is unavailable");
  const fields = new Set<string>();
  const titles = new Set<string>();
  function add(...values: (string | undefined)[]) {
    for (const text of values) if (text && /\p{L}/u.test(text.replace(/\$[^$]*\$/g, ""))) fields.add(text);
  }
  function title(item: { title: string; titleEn?: string }) {
    if (item.titleEn) titles.add(item.titleEn);
    else add(item.title);
  }
  title(book);
  for (const chapter of book.chapters) {
    title(chapter);
    for (const lesson of chapter.lessons) {
      title(lesson);
      add(lesson.summary, lesson.whyTrue, lesson.pitfalls, lesson.dataNote);
      for (const example of lesson.examples) {
        add(example.prompt, example.ket);
        for (const step of example.steps) add(step.claim, step.why);
      }
      for (const drill of lesson.drills) {
        add(drill.prompt, drill.answer, drill.why, ...(drill.hints ?? []));
        if (drill.ask?.kind === "choice") add(...drill.ask.options);
        if (drill.ask?.kind === "truefalse") add(...drill.ask.statements);
      }
    }
  }
  const english = books.get("grade-3.json")!;
  expect([...fields].filter(key => !english[key]?.trim())).toEqual([]);
  for (const locale of ["fr", "ja"]) {
    const dict = translations["./" + locale + "/grade-3.json"]!;
    expect([...titles, ...fields].filter(key => !dict[key]?.trim())).toEqual([]);
  }
});
