/**
 * Tải đúng phần nội dung một trang đề thi cần: sách của lớp, và với đề THPT hay đề theo chủ đề thì thêm
 * ngân hàng luyện THPT. Trang danh sách lớp chỉ tải sách của lớp đó.
 */
import { cards } from "../content/cards.ts";
import { loadGradeBook } from "../content/grades/load.ts";
import type { GradeBook } from "../content/grades/types.ts";
import type { ExamSources } from "./build.ts";
import { gradeExams, topicExam, type ExamDef, type TopicCard } from "./catalog.ts";

export const EXAM_TOPICS: TopicCard[] = cards.map((card) => ({ id: card.id, name: card.title, nameEn: card.titleEn, grade: card.grade }));

async function books(grades: readonly number[]): Promise<GradeBook[]> {
  const found = await Promise.all(grades.map((grade) => loadGradeBook(grade)));
  return found.filter((book): book is GradeBook => book !== null);
}

async function extras(def: ExamDef): Promise<Omit<ExamSources, "books">> {
  const needsThpt = def.bo2025 === true || def.kind === "chu-de";
  const [{ HAND_EXAM_ITEMS }, thpt] = await Promise.all([
    import("./handwritten.ts"),
    needsThpt ? import("../thpt/bank.ts").then((mod) => mod.thptBank) : Promise.resolve(undefined),
  ]);
  const topicNames = Object.fromEntries(EXAM_TOPICS.map((topic) => [topic.id, topic.name]));
  return { hand: HAND_EXAM_ITEMS, topicNames, ...(thpt ? { thpt } : {}) };
}

export async function loadGradeExams(grade: number): Promise<{ book: GradeBook; defs: ExamDef[] } | null> {
  const [book] = await books([grade]);
  return book ? { book, defs: gradeExams(book) } : null;
}

/** Đề của một lớp theo id, cùng mọi nguồn câu để ráp đề. */
export async function loadGradeExam(grade: number, id: string): Promise<{ def: ExamDef; sources: ExamSources } | null> {
  const found = await loadGradeExams(grade);
  const def = found?.defs.find((item) => item.id === id);
  if (!found || !def) return null;
  return { def, sources: { books: [found.book], ...(await extras(def)) } };
}

export async function loadTopicExam(id: string): Promise<{ def: ExamDef; sources: ExamSources } | null> {
  const card = EXAM_TOPICS.find((topic) => topic.id === id);
  if (!card) return null;
  const all = card.grade === "university" ? [] : await books([10, 11, 12]);
  const def = topicExam(card, all);
  return { def, sources: { books: all, ...(await extras(def)) } };
}
