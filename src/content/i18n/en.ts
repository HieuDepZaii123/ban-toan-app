import type { GradeBook, GradeDrill, GradeExample } from "../grades/types.ts";
import type { TopicKnowledge } from "../knowledge/types.ts";

/** A Vietnamese string mapped to its English edition. Keys are the original text, so a missing key simply keeps Vietnamese. */
export type EnDict = Record<string, string>;

const YES_NO_EN: Record<string, string> = { "Có.": "Yes.", "Không.": "No." };

export function enText(dict: EnDict | null | undefined, value: string): string {
  return dict?.[value] ?? YES_NO_EN[value] ?? value;
}

function titleOf(dict: EnDict | null | undefined, item: { title: string; titleEn?: string }): string {
  return item.titleEn?.trim() || dict?.[item.title] || item.title;
}

function example(dict: EnDict, item: GradeExample): GradeExample {
  return {
    ...item,
    prompt: enText(dict, item.prompt),
    steps: item.steps.map((step) => ({
      claim: enText(dict, step.claim),
      why: enText(dict, step.why),
    })),
    ket: enText(dict, item.ket),
  };
}

function drill(dict: EnDict, item: GradeDrill): GradeDrill {
  return {
    ...item,
    prompt: enText(dict, item.prompt),
    answer: enText(dict, item.answer),
    ...(item.why ? { why: enText(dict, item.why) } : {}),
    ...(item.hints ? { hints: item.hints.map((hint) => enText(dict, hint)) } : {}),
    ...(item.ask?.kind === "choice"
      ? { ask: { ...item.ask, options: item.ask.options.map((option) => enText(dict, option)) } }
<<<<<<< HEAD
      : item.ask?.kind === "truefalse"
        ? { ask: { ...item.ask, statements: item.ask.statements.map((statement) => enText(dict, statement)) } }
        : {}),
=======
      : {}),
    ...(item.ask?.kind === "truefalse"
      ? { ask: { ...item.ask, statements: item.ask.statements.map((statement) => enText(dict, statement)) } }
      : {}),
>>>>>>> claude/ped-g10
  };
}

/** The English edition of a grade book. Ids, formulas and stored progress keys are unchanged. */
export function localizeGradeBook(book: GradeBook, dict: EnDict): GradeBook {
  return {
    ...book,
    title: titleOf(dict, book),
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      title: titleOf(dict, chapter),
      lessons: chapter.lessons.map((lesson) => ({
        ...lesson,
        title: titleOf(dict, lesson),
        summary: enText(dict, lesson.summary),
        ...(lesson.whyTrue ? { whyTrue: enText(dict, lesson.whyTrue) } : {}),
        ...(lesson.pitfalls ? { pitfalls: enText(dict, lesson.pitfalls) } : {}),
        ...(lesson.dataNote ? { dataNote: enText(dict, lesson.dataNote) } : {}),
        examples: lesson.examples.map((item) => example(dict, item)),
        drills: lesson.drills.map((item) => drill(dict, item)),
      })),
    })),
  };
}

/** The English edition of one topic's knowledge pack. */
export function localizeKnowledge(pack: TopicKnowledge, dict: EnDict): TopicKnowledge {
  return {
    ...pack,
    tongQuat: {
      la: enText(dict, pack.tongQuat.la),
      dungDe: enText(dict, pack.tongQuat.dungDe),
      lienHe: enText(dict, pack.tongQuat.lienHe),
    },
    canBiet: pack.canBiet.map((line) => enText(dict, line)),
    sections: pack.sections.map((section) => ({
      title: enText(dict, section.title),
      items: section.items.map((item) => ({
        ...item,
        ...(item.title ? { title: enText(dict, item.title) } : {}),
        text: enText(dict, item.text),
      })),
    })),
    canNho: pack.canNho.map((line) => enText(dict, line)),
    lienQuan: pack.lienQuan.map((item) => ({ ...item, vi: enText(dict, item.vi) })),
  };
}
