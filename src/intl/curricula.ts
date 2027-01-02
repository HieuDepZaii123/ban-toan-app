import { AUSTRALIA } from "./australia.ts";
import { FRANCE } from "./france.ts";
import { JAPAN } from "./japan.ts";
import type { Curriculum, Exercise, IntlLang, Lesson } from "./types.ts";
import { UK } from "./uk.ts";
import { USA } from "./usa.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";

export const CURRICULA: Curriculum[] = [FRANCE, JAPAN, USA, UK, AUSTRALIA];

export function findCurriculum(id: string | undefined): Curriculum | undefined {
  return CURRICULA.find((c) => c.id === id);
}

export function findLesson(curriculum: Curriculum, id: string | undefined): Lesson | undefined {
  return curriculum.lessons.find((lesson) => lesson.id === id);
}

/** Đọc đáp số người học gõ: "2,5", "2.5", "5/16", "−3". Tiếng Nhật còn hay gõ số toàn khổ "３". */
export function readAnswer(raw: string): number | null {
  const text = raw.replace(/[０-９．，／－]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0)).replace(/\s+/g, "");
  return parseNumericAnswer(text);
}

export function isRight(exercise: Exercise, value: number): boolean {
  return Math.abs(value - exercise.answer) <= (exercise.tol ?? 1e-6);
}

/** Chữ trên nút và thông báo của trang bài học, theo ngôn ngữ của chương trình. */
export const UI: Record<IntlLang, {
  back: string; levels: string; lessons: string; example: string; exercises: string; answer: string; check: string;
  hint: string; reveal: string; right: string; wrong: string; unread: string; solution: string; sources: string;
  solved: (n: number, total: number) => string; item: (n: number) => string; prev: string; next: string; missing: string; all: string;
}> = {
  fr: {
    back: "← Tous les programmes", levels: "Niveaux", lessons: "Leçons", example: "Exemple corrigé", exercises: "Exercices",
    answer: "Ta réponse", check: "Vérifier", hint: "Indice", reveal: "Voir la correction", right: "Bonne réponse !",
    wrong: "Pas encore. Relis l’énoncé et réessaie.", unread: "Écris un nombre, par exemple 2,5 ou 3/4.", solution: "Correction",
    sources: "Programme officiel consulté", solved: (n, total) => `Exercices réussis : ${n} sur ${total}.`,
    item: (n) => `Exercice ${n}`, prev: "← Leçon précédente", next: "Leçon suivante →", missing: "Cette leçon est introuvable.", all: "Toutes les leçons",
  },
  ja: {
    back: "← ほかの国の数学", levels: "科目", lessons: "単元", example: "例題", exercises: "練習問題",
    answer: "答え", check: "答え合わせ", hint: "ヒント", reveal: "解答を見る", right: "正解！",
    wrong: "まだ違います。問題文を読み直してもう一度考えよう。", unread: "2.5 や 3/4 のように数で答えてください。", solution: "解答",
    sources: "参照した学習指導要領", solved: (n, total) => `${total} 問中 ${n} 問正解。`,
    item: (n) => `問 ${n}`, prev: "← 前の単元", next: "次の単元 →", missing: "この単元は見つかりません。", all: "単元の一覧",
  },
  en: {
    back: "← All curricula", levels: "Courses", lessons: "Lessons", example: "Worked example", exercises: "Practice",
    answer: "Your answer", check: "Check", hint: "Hint", reveal: "Show the solution", right: "Correct!",
    wrong: "Not yet. Read the question again and have another go.", unread: "Type a number, for example 2.5 or 3/4.", solution: "Solution",
    sources: "Official documents consulted", solved: (n, total) => `You have solved ${n} of ${total}.`,
    item: (n) => `Question ${n}`, prev: "← Previous lesson", next: "Next lesson →", missing: "There is no lesson here.", all: "All lessons",
  },
};
