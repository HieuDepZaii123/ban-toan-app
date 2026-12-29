/**
 * Mistake causes for the tutor: name why the learner went wrong, give one fix and one self-check,
 * and point to the lesson to review. Runs on the server from the app's own rules; nothing is sent anywhere else.
 */
import { causeGuide, CAUSES, prettyLine, diagnose, explainDiagnosis, splitAttempt, type Diagnosis } from "../../src/lib/errorCauses.ts";
import { retrieveExplain } from "./doubts.ts";
import { explainCards } from "./explainCards.ts";

export type MistakeNote = { note: string; diagnosis: Diagnosis | null; lesson?: { title: string; link: string } };

async function lessonFor(d: Diagnosis, grade?: number): Promise<{ title: string; link: string } | undefined> {
  const named = (await explainCards().catch(() => [])).filter((c) => c.title.toLowerCase() === d.lesson.toLowerCase());
  const exact = named.find((c) => grade === undefined || c.grade <= grade) ?? named[0];
  if (exact) return { title: exact.title, link: exact.link };
  const hits = await retrieveExplain(d.lesson, grade, 1).catch(() => []);
  const card = hits[0]?.card;
  return card && hits[0]!.score >= 4 ? { title: card.title, link: card.link } : undefined;
}

export async function mistakeNote(message: string, previous: string | undefined, options: { en: boolean; grade?: number }): Promise<MistakeNote> {
  const diagnosis = diagnose(splitAttempt(message, previous));
  if (!diagnosis) return { note: causeGuide(options.en), diagnosis: null };
  const lesson = await lessonFor(diagnosis, options.grade);
  const c = CAUSES[diagnosis.cause];
  const note = options.en
    ? `\n\nBàn Toán's rule check found the first wrong step: «${prettyLine(diagnosis.line)}». Cause: ${c.en}. ${diagnosis.whyEn} Use this cause, give the fix "${c.fixEn}", end with this self-check: ${diagnosis.checkEn}${lesson ? ` Suggest reviewing «${lesson.title}» (${lesson.link}).` : ""}`
    : `\n\nBộ kiểm tra quy tắc của Bàn Toán đã tìm thấy bước sai đầu tiên: «${prettyLine(diagnosis.line)}». Nguyên nhân: ${c.vi}. ${diagnosis.whyVi} Dùng đúng nguyên nhân này, đưa cách sửa «${c.fixVi}», và kết bằng câu tự kiểm tra: ${diagnosis.checkVi}${lesson ? ` Gợi ý ôn «${lesson.title}» (${lesson.link}).` : ""}`;
  return { note: note + causeGuide(options.en), diagnosis, lesson };
}

/** The tutor's answer without a model: the cause the rules found, hedged when they are only fairly sure. */
export async function offlineMistakeAnswer(message: string, previous: string | undefined, options: { en: boolean; grade?: number }): Promise<string | null> {
  const diagnosis = diagnose(splitAttempt(message, previous));
  // Without a model, a medium-confidence cause is still worth saying, as a likely cause (explainDiagnosis hedges it).
  if (!diagnosis) return null;
  return explainDiagnosis(diagnosis, { en: options.en, lesson: await lessonFor(diagnosis, options.grade) });
}
