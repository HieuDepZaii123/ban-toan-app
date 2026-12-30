/**
 * Chọn câu tiếp theo cho luyện thích ứng. Hàm thuần: nhận nhật ký và «ngăn xếp» bài đang luyện, trả
 * về bài và câu nên làm, kèm lý do để hiện cho người học.
 *
 * - Độ khó theo mức thành thạo: dưới 0,4 lấy câu một sao, dưới 0,75 lấy câu hai sao, từ đó trở lên lấy
 *   câu ba sao (bài nào thiếu loại đó thì lấy câu gần nhất).
 * - Khi một bài đang khó (đã làm từ 3 câu, mức dưới 0,35 và hai câu gần nhất đều sai), quay về kỹ năng
 *   cần trước yếu nhất (bài trước trong chương, rồi khái niệm cần trước), luyện tới mức 0,8 rồi trở lại.
 *   Vừa trở lại thì làm thử bài cũ một câu trước khi xét quay về lần nữa.
 * - Bài vững (0,95) thì sang bài tiếp theo chưa vững của khái niệm đang chọn.
 */
import { autoItems, conceptById, hasAuto, prerequisiteSkills } from "./graph.ts";
import { MASTERED, skillStates, type LearnRow, type SkillState } from "./mastery.ts";

export const STRUGGLE = { minTries: 3, below: 0.35 } as const;
export const PREREQ_ENOUGH = 0.8;
const MAX_DEPTH = 3;

export type Pick = {
  skill: string;
  index: number;
  stars: number;
  /** start: bắt đầu; same: tiếp bài; prereq: vừa quay về kiến thức cần trước; back: trở lại bài cũ; next: sang bài mới; done: khái niệm đã vững */
  why: "start" | "same" | "prereq" | "back" | "next" | "done" | "review" | "back-review";
  /** Bài đang khó khi why = prereq; bài vừa xong khi why = back. */
  from?: string;
  stack: string[];
};

export function targetStars(p: number): number {
  if (p < 0.4) return 1;
  if (p < 0.75) return 2;
  return 3;
}

export function struggling(state: SkillState | undefined): boolean {
  if (!state || state.n < STRUGGLE.minTries || state.p >= STRUGGLE.below) return false;
  const [a, b] = state.recent.slice(-2);
  return a === false && b === false;
}

/** Câu trong bài: gần độ khó mong muốn nhất, chưa từng đúng trước, rồi lâu chưa gặp nhất; tránh câu vừa làm. */
export function pickItem(skill: string, rows: readonly LearnRow[], p: number, avoid: readonly string[] = []): { index: number; stars: number } | null {
  const items = autoItems(skill);
  if (items.length === 0) return null;
  const want = targetStars(p);
  const seen = new Map<string, { last: number; right: boolean }>();
  for (const row of rows) {
    if (row.s !== skill) continue;
    const prev = seen.get(row.i);
    seen.set(row.i, { last: row.t, right: (prev?.right ?? false) || row.ok });
  }
  const fresh = items.filter((item) => !avoid.includes(`${skill}#${item.index}`));
  const unseen = fresh.filter((item) => !seen.has(`${skill}#${item.index}`));
  // Ưu tiên bằng chứng mới trước độ khó; khi hết câu mới mới quay lại câu quen.
  const pool = unseen.length > 0 ? unseen : fresh.length > 0 ? fresh : items;
  const ranked = [...pool].sort((a, b) => {
    const da = Math.abs(a.stars - want) - Math.abs(b.stars - want);
    if (da !== 0) return da;
    const sa = seen.get(`${skill}#${a.index}`);
    const sb = seen.get(`${skill}#${b.index}`);
    const ra = Number(sa?.right ?? false) - Number(sb?.right ?? false);
    if (ra !== 0) return ra;
    const la = (sa?.last ?? 0) - (sb?.last ?? 0);
    return la !== 0 ? la : a.index - b.index;
  });
  return ranked[0] ?? null;
}

function hasUnseen(skill: string, rows: readonly LearnRow[]): boolean {
  const seen = new Set(rows.filter(row => row.s === skill).map(row => row.i));
  return autoItems(skill).some(item => !seen.has(`${skill}#${item.index}`));
}

/** Kỹ năng cần trước yếu nhất của một bài: chưa vững tới mức 0,8, ưu tiên bài đã làm mà yếu, rồi bài chưa làm. */
export function weakestPrereq(skill: string, states: ReadonlyMap<string, SkillState>, exclude: readonly string[], rows: readonly LearnRow[] = []): string | null {
  const list = prerequisiteSkills(skill).filter((id) => !exclude.includes(id)).slice(0, 12);
  let best: string | null = null;
  let bestScore = Infinity;
  list.forEach((id, order) => {
    const state = states.get(id);
    if ((state && state.p >= PREREQ_ENOUGH) || !hasUnseen(id, rows)) return;
    // Đã làm và yếu đứng trước chưa làm; cùng loại thì bài gần hơn đứng trước.
    const score = (state ? state.p : 1) * 100 + order;
    if (score < bestScore) {
      bestScore = score;
      best = id;
    }
  });
  return best;
}

/** Bài đầu tiên chưa vững trong khái niệm, theo thứ tự sách. */
export function nextInConcept(conceptId: string, states: ReadonlyMap<string, SkillState>, after?: string): string | null {
  const concept = conceptById.get(conceptId);
  if (!concept) return null;
  const lessons = concept.lessons.map((lesson) => lesson.id).filter(hasAuto);
  const start = after ? lessons.indexOf(after) + 1 : 0;
  const rotated = [...lessons.slice(start), ...lessons.slice(0, start)];
  return rotated.find((id) => (states.get(id)?.p ?? 0) < MASTERED) ?? null;
}

/**
 * Bước tiếp theo. `stack` là các bài đang luyện, bài cuối là bài hiện tại (các bài trước nó là bài khó
 * đang chờ quay lại). `target` là khái niệm người học chọn, hoặc một bài.
 */
export function nextPick(rows: readonly LearnRow[], target: { concept?: string; skill?: string }, stack: readonly string[], recent: readonly string[] = []): Pick | null {
  const states = skillStates(rows);
  let current = [...stack].filter(hasAuto);
  let why: Pick["why"] = current.length ? "same" : "start";
  let from: string | undefined;

  if (current.length === 0) {
    const first = target.skill && hasAuto(target.skill) ? target.skill : target.concept ? nextInConcept(target.concept, states) : null;
    if (!first) {
      if (target.concept && conceptById.has(target.concept)) {
        const any = conceptById.get(target.concept)!.lessons.map((lesson) => lesson.id).find(hasAuto);
        if (!any) return null;
        const item = pickItem(any, rows, states.get(any)?.p ?? 0, recent);
        return item ? { skill: any, ...item, why: "done", stack: [any] } : null;
      }
      return null;
    }
    current = [first];
  }

  // Bài kiến thức cần trước đã đủ (0,8) hoặc bài đang luyện đã vững: rút khỏi ngăn xếp.
  for (;;) {
    const top = current[current.length - 1]!;
    const p = states.get(top)?.p ?? 0;
    const isDetour = current.length > 1;
    if (isDetour && (p >= PREREQ_ENOUGH || !hasUnseen(top, rows))) {
      current = current.slice(0, -1);
      why = p >= PREREQ_ENOUGH ? "back" : "back-review";
      from = top;
      continue;
    }
    if (!isDetour && p >= MASTERED) {
      const next = target.skill ? null : target.concept ? nextInConcept(target.concept, states, top) : null;
      if (!next || next === top) {
        const item = pickItem(top, rows, p, recent);
        return item ? { skill: top, ...item, why: "done", stack: current } : null;
      }
      current = [next];
      why = "next";
      from = top;
      continue;
    }
    break;
  }

  const top = current[current.length - 1]!;
  // Vừa trở lại bài cũ thì cho làm thử bài đó trước, không quay về ngay lần nữa.
  if (why !== "back" && why !== "back-review" && struggling(states.get(top)) && current.length <= MAX_DEPTH) {
    const prereq = weakestPrereq(top, states, current, rows);
    if (prereq) {
      const item = pickItem(prereq, rows, states.get(prereq)?.p ?? 0, recent);
      if (item) return { skill: prereq, ...item, why: "prereq", from: top, stack: [...current, prereq] };
    }
  }
  const item = pickItem(top, rows, states.get(top)?.p ?? 0, recent);
  const exhausted = !hasUnseen(top, rows);
  return item ? { skill: top, ...item, why: exhausted && why !== "back" && why !== "back-review" ? "review" : why, ...(from ? { from } : {}), stack: current } : null;
}
