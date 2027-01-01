/**
 * Bài mẫu rồi tự làm (làm mờ dần lời giải mẫu).
 *
 * Mỗi «dạng» là một mẫu câu của ngân hàng THPT: mười câu cùng cách giải, khác số. Một lượt học đi
 * ba chặng trên ba câu khác nhau của cùng dạng:
 *   1. Bài mẫu: lời giải đủ ba bước, nhưng bước 1 (quy tắc dùng) bị che. Người học chọn quy tắc nào
 *      sinh ra bước 2, rồi mới xem. Đây là câu hỏi tự giải thích theo nguyên lý.
 *   2. Làm cùng: bước 1 cho sẵn, người học tự viết bước 2 rồi so, sau đó chọn đáp án.
 *   3. Tự làm: chỉ có đề. Sai thì làm thêm một câu cùng dạng; đúng là dạng đó đã tự làm được.
 * Cách này dựa trên hiệu ứng bài mẫu (worked example) và làm mờ dần (fading) của Renkl và Atkinson:
 * người mới học hiểu nhanh hơn khi xem lời giải mẫu trước, rồi tự làm dần từng phần.
 *
 * Chỉ là hàm thuần và localStorage, để kiểm thử không cần trình duyệt.
 */
import { isRecord } from "../lib/isRecord.ts";
import { templateKeyOf } from "../grades/practiceGen.ts";
import { thptBank, thptTopics, type ThptQuestion } from "../thpt/bank.ts";

export type Dang = {
  /** «10-dinh»: lớp và mẫu câu, dùng trong đường dẫn /bai-mau/10-dinh. */
  slug: string;
  grade: number;
  topic: string;
  /** Các câu cùng dạng, theo thứ tự trong ngân hàng. */
  ids: string[];
};

function buildDangs(): Dang[] {
  const map = new Map<string, Dang>();
  for (const question of thptBank) {
    const key = templateKeyOf(question.id);
    if (!key) continue;
    const slug = `${question.grade}-${key}`;
    const found = map.get(slug);
    if (found) found.ids.push(question.id);
    else map.set(slug, { slug, grade: question.grade, topic: question.topic, ids: [question.id] });
  }
  // Cần ít nhất bốn câu: ba chặng và một câu làm lại.
  return [...map.values()].filter((dang) => dang.ids.length >= 4);
}

export const DANGS: readonly Dang[] = buildDangs();
const BY_SLUG = new Map(DANGS.map((dang) => [dang.slug, dang]));
const BY_ID = new Map(thptBank.map((question) => [question.id, question]));

export function dangBySlug(slug: string): Dang | undefined {
  return BY_SLUG.get(slug);
}

/** Dạng của một câu trong ngân hàng, để trang ôn lỗi sai dẫn tới đúng bài mẫu. */
export function dangOfQuestion(id: string): Dang | undefined {
  const question = BY_ID.get(id);
  if (!question) return undefined;
  return BY_SLUG.get(`${question.grade}-${templateKeyOf(question.id)}`);
}

/** Các dạng theo chủ đề, giữ thứ tự chủ đề của chương trình. */
export function dangsByTopic(): { topic: string; grade: number; dangs: Dang[] }[] {
  return thptTopics
    .map((topic) => ({ topic: topic.id, grade: topic.grade, dangs: DANGS.filter((dang) => dang.topic === topic.id) }))
    .filter((group) => group.dangs.length > 0);
}

/** Ba dạng mở cho bản miễn phí: dạng đứng đầu danh sách của mỗi lớp 10, 11, 12. */
export const FREE_DANGS: readonly string[] = [10, 11, 12]
  .map((grade) => dangsByTopic().find((group) => group.grade === grade)?.dangs[0]?.slug)
  .filter((slug): slug is string => !!slug);

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export type FadedRound = {
  /** Bài mẫu, câu làm cùng, câu tự làm và câu làm lại khi sai: bốn câu khác nhau. */
  example: ThptQuestion;
  guided: ThptQuestion;
  solo: ThptQuestion;
  extra: ThptQuestion;
  /** Ba lựa chọn cho câu hỏi «bước 2 có được từ đâu?», đúng một lựa chọn là `example.steps[0]`. */
  principles: string[];
};

/** Một lượt học của dạng. `round` đổi thì đổi bộ câu, để học lại không gặp đúng câu cũ. */
export function fadedRound(dang: Dang, round: number): FadedRound {
  const n = dang.ids.length;
  const start = (hash(dang.slug) + round * 4) % n;
  const pick = (k: number) => BY_ID.get(dang.ids[(start + k) % n]!)!;
  const example = pick(0);
  const right = example.steps[0];
  // Quy tắc của dạng khác chủ đề cùng lớp làm lựa chọn nhiễu (cùng chủ đề có thể cũng đúng).
  const others = DANGS.filter((other) => other.grade === dang.grade && other.topic !== dang.topic)
    .map((other) => BY_ID.get(other.ids[0]!)!.steps[0])
    .filter((text, at, list) => text !== right && list.indexOf(text) === at)
    .sort((a, b) => hash(a + dang.slug) - hash(b + dang.slug));
  const wrong = others.slice(0, 2);
  const principles = [right, ...wrong].sort((a, b) => hash(a + String(round)) - hash(b + String(round)));
  return { example, guided: pick(1), solo: pick(2), extra: pick(3), principles };
}

export const FADED_KEY = "ban-toan-bai-mau-v1";

/** Mỗi dạng: số lượt đã học và lần tự làm đúng gần nhất (null nếu chưa). */
export type FadedProgress = Record<string, { rounds: number; solvedAt: number | null }>;

export function readFaded(raw: unknown): FadedProgress {
  const out: FadedProgress = {};
  if (!isRecord(raw)) return out;
  for (const [slug, row] of Object.entries(raw)) {
    if (!BY_SLUG.has(slug) || !isRecord(row)) continue;
    const rounds = typeof row.rounds === "number" && Number.isFinite(row.rounds) ? Math.max(0, Math.floor(row.rounds)) : 0;
    const solvedAt = typeof row.solvedAt === "number" && Number.isFinite(row.solvedAt) ? row.solvedAt : null;
    out[slug] = { rounds, solvedAt };
  }
  return out;
}

export function loadFaded(storage: Pick<Storage, "getItem"> = localStorage): FadedProgress {
  try {
    return readFaded(JSON.parse(storage.getItem(FADED_KEY) || "null"));
  } catch {
    return {};
  }
}

export function saveFaded(progress: FadedProgress, storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(FADED_KEY, JSON.stringify(progress));
  } catch {
    /* storage full or blocked */
  }
}

/** Ghi một lượt học xong. `solved`: chặng tự làm (hoặc câu làm lại) đúng. */
export function finishRound(progress: FadedProgress, slug: string, solved: boolean, now: number): FadedProgress {
  const old = progress[slug] ?? { rounds: 0, solvedAt: null };
  return { ...progress, [slug]: { rounds: old.rounds + 1, solvedAt: solved ? now : old.solvedAt } };
}
