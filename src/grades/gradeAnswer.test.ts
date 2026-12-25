import { describe, expect, it } from "vitest";
import { lop04 } from "../content/grades/lop04.ts";
import { lop09 } from "../content/grades/lop09.ts";
import { lop10 } from "../content/grades/lop10.ts";
import type { GradeBook } from "../content/grades/types.ts";
import { localizeGradeBook } from "../content/i18n/en.ts";
import en9 from "../content/i18n/grades/grade-9.json";
import en10 from "../content/i18n/grades/grade-10.json";
import { matchesGradeAnswer } from "./gradeAnswer.ts";

function drills(book: GradeBook) {
  return book.chapters.flatMap((chapter) => chapter.lessons.flatMap((lesson) => lesson.drills));
}

describe("grade exercise feedback", () => {
  it("requires an answer even when the expected number is zero", () => {
    const zero = { kind: "number", value: 0 } as const;
    expect(matchesGradeAnswer("", zero)).toBe(false);
    expect(matchesGradeAnswer("  ", zero)).toBe(false);
    expect(matchesGradeAnswer("0", zero)).toBe(true);
  });

  it("accepts typographic minus and decimal commas in fractions but rejects malformed literals", () => {
    const half = { kind: "number", value: -0.5 } as const;
    for (const answer of ["−0,5", "−1 / 2", "1 / -2", "−1,5 / 3", "−.5"]) expect(matchesGradeAnswer(answer, half)).toBe(true);
    for (const answer of ["0x10", "1/0", "1/2/3", "1/1e999", " /2", "1//2", "-0,5.0"]) {
      expect(matchesGradeAnswer(answer, { kind: "number", value: answer === "0x10" ? 16 : 0 })).toBe(false);
    }
  });

  it("requires the simplified fraction for the grade 4 reduction task", () => {
    const ask = drills(lop04).find((d) => d.prompt.includes("\\frac{4}{10}") && d.ask?.kind === "reducedFraction")?.ask;
    if (ask?.kind !== "reducedFraction") throw new Error("Missing fraction task");
    for (const input of ["4/10", "0.4", "", "2/0"]) expect(matchesGradeAnswer(input, ask)).toBe(false);
    expect(matchesGradeAnswer("2 / 5", ask)).toBe(true);
  });

  it("marks the maximum choice in both languages", () => {
    for (const [book, expected] of [[lop09, "Giá trị lớn nhất."], [localizeGradeBook(lop09, en9), "A maximum."]] as const) {
      const ask = drills(book).find((d) => d.prompt.includes("y=-3x^2") && d.ask?.kind === "choice")?.ask;
      if (ask?.kind !== "choice") throw new Error("Missing vertex choice");
      expect(ask.options[ask.correct]).toBe(expected);
    }
  });

  it("offers two translated hints without revealing the number of arrangements", () => {
    const vi = drills(lop10).find((d) => d.prompt.includes("Chọn lần lượt trưởng và phó"));
    const en = drills(localizeGradeBook(lop10, en10)).find((d) => d.checks === vi?.checks);
    for (const drill of [vi, en]) {
      expect(drill?.hints).toHaveLength(2);
      expect(drill?.hints?.join(" ")).not.toContain("20");
      expect(drill?.hints).not.toContain(drill?.why);
    }
    expect(en?.hints?.[0]).toMatch(/^Once the leader/);
  });
});
