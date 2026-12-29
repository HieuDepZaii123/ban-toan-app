/**
 * One id per skill, shared by the tutor, its training data and the knowledge map.
 * Ids come from content that already exists, so they stay stable while text is edited:
 * - a dạng in a topic sheet: `<topic id>/<slug of the dạng name>`, e.g. `quadratic/tim-dinh-parabol`
 * - a dạng in a grade book: `lop<grade>/dang/<slug of its name>`
 * - a grade lesson: its lesson id alone, e.g. `binh-phuong-tong`, the same id the knowledge map
 *   (src/learn/conceptMap.ts in PR #249) uses; lesson ids are unique across grades
 * Load this from scripts or the server; it imports all content.
 */
import { allDang } from "./dang/index.ts";
import { dangByGrade } from "./grades/dang/index.ts";
import { gradeBooks } from "./grades/index.ts";

export type Skill = {
  id: string; grade: number; title: string; href: string; kind: "dang" | "lesson";
  /** The tutor's card id for this skill: `t:<topic>:<i>`, `g:<grade>:<i>` or `b:<grade>:<lesson id>`. */
  ref: string;
};

export function slug(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
}

export const topicSkillId = (topicId: string, dangName: string) => `${topicId}/${slug(dangName)}`;
export const gradeDangSkillId = (grade: number, name: string) => `lop${grade}/dang/${slug(name)}`;
export const lessonSkillId = (_grade: number, lessonId: string) => lessonId;

let cache: Skill[] | undefined;

/** Every skill, with ids made unique by a numeric suffix if two names share a slug. */
export function allSkills(): Skill[] {
  if (cache) return cache;
  const seen = new Map<string, number>();
  const unique = (id: string) => {
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    return n === 0 ? id : `${id}-${n + 1}`;
  };
  const out: Skill[] = [];
  for (const topic of allDang) topic.dang.forEach((d, i) => out.push({ id: unique(topicSkillId(topic.id, d.name)), grade: 12, title: d.name, href: `/t/${topic.id}`, kind: "dang", ref: `t:${topic.id}:${i}` }));
  for (const [g, list] of Object.entries(dangByGrade)) list.forEach((d, i) => out.push({ id: unique(gradeDangSkillId(Number(g), d.name.vi)), grade: Number(g), title: d.name.vi, href: `/kien-thuc/${g}/dang`, kind: "dang", ref: `g:${g}:${i}` }));
  for (const book of gradeBooks) for (const ch of book.chapters) for (const l of ch.lessons) out.push({ id: unique(lessonSkillId(book.grade, l.id)), grade: book.grade, title: l.title, href: `/kien-thuc/${book.grade}/${l.id}`, kind: "lesson", ref: `b:${book.grade}:${l.id}` });
  cache = out;
  return out;
}

/** Skill id for a tutor card id, or undefined when the card is not one skill (a theorem, a science topic). */
export function skillOf(ref: string): string | undefined {
  byRef ??= new Map(allSkills().map((s) => [s.ref, s.id]));
  return byRef.get(ref);
}
let byRef: Map<string, string> | undefined;
