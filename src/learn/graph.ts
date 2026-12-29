/** Nối bản đồ khái niệm (conceptMap.ts) với danh sách bài (skillIndex.generated.ts). */
import { allNeeds, conceptLinkById, type Strand } from "./conceptMap.ts";
import { MASTERED, type SkillState } from "./mastery.ts";
import { SKILL_CONCEPTS } from "./skillIndex.generated.ts";
import type { SkillConcept, SkillLesson } from "./skillTypes.ts";

export type Concept = SkillConcept & { strand: Strand; needs: readonly string[] };

export const CONCEPTS: Concept[] = SKILL_CONCEPTS.flatMap((concept) => {
  const link = conceptLinkById.get(concept.id);
  return link ? [{ ...concept, strand: link.strand, needs: link.needs }] : [];
});

export const conceptById: ReadonlyMap<string, Concept> = new Map(CONCEPTS.map((concept) => [concept.id, concept]));

const lessonHome = new Map<string, { concept: Concept; lesson: SkillLesson; position: number }>();
for (const concept of CONCEPTS) concept.lessons.forEach((lesson, position) => lessonHome.set(lesson.id, { concept, lesson, position }));

export function isSkill(id: string): boolean {
  return lessonHome.has(id);
}

export function conceptOfSkill(id: string): Concept | undefined {
  return lessonHome.get(id)?.concept;
}

export function skillLesson(id: string): SkillLesson | undefined {
  return lessonHome.get(id)?.lesson;
}

export function lessonHref(id: string): string {
  const home = lessonHome.get(id);
  return home ? `/kien-thuc/${home.concept.grade}/${id}` : "/kien-thuc";
}

/** Câu chấm tự động của bài: chỉ số và độ khó. */
export function autoItems(id: string): { index: number; stars: number }[] {
  return (lessonHome.get(id)?.lesson.auto ?? []).map((code) => ({ index: Math.floor(code / 10), stars: code % 10 }));
}

export function hasAuto(id: string): boolean {
  return autoItems(id).length > 0;
}

/**
 * Kỹ năng cần trước của một bài, gần nhất trước: các bài đứng trước trong cùng chương (bài liền trước
 * đầu tiên), rồi các bài của khái niệm cần trước trực tiếp, rồi gián tiếp. Chỉ lấy bài chấm được tự động.
 */
export function prerequisiteSkills(id: string): string[] {
  const home = lessonHome.get(id);
  if (!home) return [];
  const before = home.concept.lessons.slice(0, home.position).reverse().map((lesson) => lesson.id);
  const fromNeeds = allNeeds(home.concept.id).flatMap((need) => [...(conceptById.get(need)?.lessons ?? [])].reverse().map((lesson) => lesson.id));
  return [...before, ...fromNeeds].filter(hasAuto);
}

export type ConceptProgress = { total: number; mastered: number; started: number; mean: number };

/** Tiến độ một khái niệm: bao nhiêu bài vững, bao nhiêu bài đã bắt đầu, mức trung bình (bài chưa làm tính 0). */
export function conceptProgress(concept: Concept, states: ReadonlyMap<string, SkillState>): ConceptProgress {
  const lessons = concept.lessons.filter((lesson) => lesson.auto.length > 0);
  let mastered = 0;
  let started = 0;
  let sum = 0;
  for (const lesson of lessons) {
    const state = states.get(lesson.id);
    if (!state) continue;
    started += 1;
    sum += state.p;
    if (state.p >= MASTERED) mastered += 1;
  }
  return { total: lessons.length, mastered, started, mean: lessons.length ? sum / lessons.length : 0 };
}

/** Khái niệm cần trước nào của khái niệm này còn yếu (đã làm mà dưới 0,6, hoặc chưa làm bài nào). */
export function weakNeeds(concept: Concept, states: ReadonlyMap<string, SkillState>): { id: string; untried: boolean }[] {
  return concept.needs.flatMap((need): { id: string; untried: boolean }[] => {
    const other = conceptById.get(need);
    if (!other) return [];
    const progress = conceptProgress(other, states);
    if (progress.total === 0) return [];
    if (progress.started === 0) return [{ id: need, untried: true }];
    return progress.mean < 0.6 ? [{ id: need, untried: false }] : [];
  });
}
