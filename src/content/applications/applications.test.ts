import katex from "katex";
import { expect, test } from "vitest";
import { financeFormulas } from "../../science/financeFormulas.ts";
import { scienceFoundations } from "../../science/scienceFoundations.ts";
import { KNOWLEDGE_IDS, loadKnowledge } from "../knowledge/index.ts";
import { loadApplications } from "./load.ts";
import formulas from "./formulas.ts";
import foundations from "./foundations.ts";
import glossary from "./glossary.ts";
import type { ExerciseSet } from "./types.ts";

test.each(KNOWLEDGE_IDS)("%s covers each concept with its own exercise set in its own section", async id => {
  const [pack, bank] = await Promise.all([loadKnowledge(id), loadApplications(id)]);
  const sections = pack!.sections;
  expect(Object.keys(bank).sort()).toEqual(sections.map(section => section.title).sort());
  for (const section of sections) {
    // Untitled notes and worked examples illustrate the neighboring concept.
    const concepts = section.items.filter(i => i.title || (i.kind !== "luu-y" && i.kind !== "vi-du"));
    const keys = concepts.map(i => i.title ?? i.text);
    expect(Object.keys(bank[section.title]!).sort()).toEqual(keys.sort());
  }
});

test("foundations and finance formulas have matching practice keys", () => {
  expect(Object.keys(foundations).sort()).toEqual(Object.keys(scienceFoundations).sort());
  for (const [id, editions] of Object.entries(scienceFoundations)) {
    expect(editions.vi.concepts).toHaveLength(editions.en.concepts.length);
    expect(Object.keys(foundations[id]!).sort()).toEqual(editions.vi.concepts.map(c => c.title).sort());
  }
  const names = financeFormulas.flatMap(group => group.items.map(item => item.name[0]));
  expect(Object.keys(formulas).sort()).toEqual(names.sort());
});

test("all applications have distinct bilingual prompts, hints, worked solutions and renderable math", async () => {
  const topics = await Promise.all(KNOWLEDGE_IDS.map(loadApplications));
  const sets: ExerciseSet[] = [...topics, foundations].flatMap(bank => Object.values(bank).flatMap(section => Object.values(section)));
  sets.push(...Object.values(glossary), ...Object.values(formulas));
  for (const set of sets) expect(set.length).toBeGreaterThanOrEqual(2);
  const exercises = sets.flat();
  for (const lang of ["vi", "en"] as const) {
    expect(new Set(exercises.map(e => e[lang][0])).size).toBe(exercises.length);
    for (const item of exercises) {
      const options = item.choices?.[lang] ?? [];
      expect(Number.isFinite(item.answer)).toBe(true);
      if (item.choices) {
        expect(new Set(options).size).toBe(3);
        expect(options[item.answer]).toBeTruthy();
      }
      const [question, hint, solution] = item[lang];
      expect(hint, question).not.toBe(solution);
      for (const field of [question, hint, solution, ...options]) {
        expect(field.trim(), question).not.toBe("");
        const parts = field.split("$");
        expect(parts.length % 2, field).toBe(1);
        for (let i = 1; i < parts.length; i += 2) {
          katex.renderToString(parts[i]!, { throwOnError: true, strict: "error" });
        }
      }
    }
  }
});
