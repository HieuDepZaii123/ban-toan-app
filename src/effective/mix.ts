/**
 * Ôn trộn hằng ngày (Premium): tám câu mỗi ngày, trộn nhiều chủ đề, không ghi tên chủ đề trước khi
 * làm. Người học phải tự nhận ra câu thuộc dạng nào và dùng cách nào, đúng như trong phòng thi.
 * Luyện xen kẽ như vậy (interleaving) giúp phân biệt dạng và nhớ lâu hơn luyện dồn từng chủ đề.
 *
 * Câu đã thuộc ở kế hoạch ôn lỗi sai không bị bỏ quên: nó quay lại ở đây sau 30 ngày, rồi 60 ngày
 * nữa (chống quên). Sai thì câu về lại kế hoạch ôn lỗi sai.
 */
import { isRecord } from "../lib/isRecord.ts";
import { templateKeyOf } from "../grades/practiceGen.ts";
import { thptBank, thptById, thptTopics, type ThptQuestion } from "../thpt/bank.ts";
import { DAY_MS, type ReviewState } from "../thpt/review.ts";
import { dangBySlug, type FadedProgress } from "./faded.ts";

export const MIX_SIZE = 8;
/** Câu chống quên tối đa trong một ngày. */
export const KEEP_PER_DAY = 3;
/** Ngày từ lúc thuộc tới lần chống quên thứ nhất, rồi thứ hai. */
export const KEEP_DAYS = [30, 60] as const;
/** Bản miễn phí và các gói khác làm thử được từng này câu mỗi ngày. */
export const MIX_PREVIEW = 2;

export const KEEP_KEY = "ban-toan-chong-quen-v1";
export const MIX_KEY = "ban-toan-on-tron-v1";

export type KeepItem = { id: string; step: number; due: number };

export function readKeep(raw: unknown): KeepItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: KeepItem[] = [];
  for (const row of raw) {
    if (!isRecord(row) || typeof row.id !== "string" || seen.has(row.id) || !thptById.has(row.id)) continue;
    if (typeof row.step !== "number" || typeof row.due !== "number" || !Number.isFinite(row.due)) continue;
    seen.add(row.id);
    out.push({ id: row.id, step: Math.min(KEEP_DAYS.length - 1, Math.max(0, Math.floor(row.step))), due: row.due });
  }
  return out.slice(0, 500);
}

function loadJson(key: string, storage: Pick<Storage, "getItem">): unknown {
  try {
    return JSON.parse(storage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function saveJson(key: string, value: unknown, storage: Pick<Storage, "setItem">): void {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked */
  }
}

export const loadKeep = (storage: Pick<Storage, "getItem"> = localStorage) => readKeep(loadJson(KEEP_KEY, storage));
export const saveKeep = (items: readonly KeepItem[], storage: Pick<Storage, "setItem"> = localStorage) => saveJson(KEEP_KEY, items, storage);

/** Một câu vừa thuộc ở kế hoạch ôn lỗi sai: hẹn chống quên sau 30 ngày. */
export function keepMastered(items: readonly KeepItem[], id: string, now: number): KeepItem[] {
  return [{ id, step: 0, due: now + KEEP_DAYS[0] * DAY_MS }, ...items.filter((item) => item.id !== id)];
}

/** Trả lời một câu chống quên. Đúng thì hẹn lần sau hoặc xong hẳn; sai thì rời danh sách (về ôn lỗi sai). */
export function answerKeep(items: readonly KeepItem[], id: string, right: boolean, now: number): KeepItem[] {
  const item = items.find((other) => other.id === id);
  if (!item) return [...items];
  const rest = items.filter((other) => other.id !== id);
  if (!right || item.step >= KEEP_DAYS.length - 1) return rest;
  return [{ id, step: item.step + 1, due: now + KEEP_DAYS[item.step + 1]! * DAY_MS }, ...rest];
}

/** Bộ câu của ngày được ghi lại lần đầu mở trang, để câu chống quên đã trả lời không làm đổi bộ câu. */
export type MixDay = { day: string; answers: Record<string, boolean>; ids: string[]; keepIds: string[] };

const idList = (value: unknown): string[] => (Array.isArray(value) ? value.filter((id): id is string => typeof id === "string" && thptById.has(id)) : []);

export function readMixDay(raw: unknown, day: string): MixDay {
  if (!isRecord(raw) || raw.day !== day || !isRecord(raw.answers)) return { day, answers: {}, ids: [], keepIds: [] };
  const answers: Record<string, boolean> = {};
  for (const [id, right] of Object.entries(raw.answers)) if (typeof right === "boolean") answers[id] = right;
  return { day, answers, ids: idList(raw.ids), keepIds: idList(raw.keepIds) };
}

/** Bộ câu đã ghi của ngày, hoặc null nếu chưa ghi. */
export function savedMix(mix: MixDay): MixItem[] | null {
  if (mix.ids.length === 0) return null;
  const keepIds = new Set(mix.keepIds);
  return mix.ids.map((id) => ({ question: thptById.get(id)!, keep: keepIds.has(id) }));
}

export function withItems(mix: MixDay, items: readonly MixItem[]): MixDay {
  return { ...mix, ids: items.map((item) => item.question.id), keepIds: items.filter((item) => item.keep).map((item) => item.question.id) };
}

export const loadMixDay = (day: string, storage: Pick<Storage, "getItem"> = localStorage) => readMixDay(loadJson(MIX_KEY, storage), day);
export const saveMixDay = (mix: MixDay, storage: Pick<Storage, "setItem"> = localStorage) => saveJson(MIX_KEY, mix, storage);

export function dayKey(at: number): string {
  const d = new Date(at);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function rng(seedText: string): () => number {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i += 1) {
    h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

export type MixItem = { question: ThptQuestion; keep: boolean };

/**
 * Bộ câu của một ngày. Cố định trong ngày (cùng ngày, cùng dữ liệu thì cùng bộ), để tải lại trang
 * không đổi câu. Chủ đề lấy từ chỗ người học đã gặp: đề thi thử, ôn lỗi sai, bài mẫu; chủ đề mất
 * điểm nhiều được rút gấp ba. Chưa gặp chủ đề nào thì lấy chủ đề lớp 12.
 */
export function buildMix(day: string, review: ReviewState, faded: FadedProgress, keep: readonly KeepItem[], now: number): MixItem[] {
  const random = rng(`mix:${day}`);
  const keepDue = keep.filter((item) => item.due <= now).sort((a, b) => a.due - b.due).slice(0, KEEP_PER_DAY);
  const picked: MixItem[] = keepDue.map((item) => ({ question: thptById.get(item.id)!, keep: true }));

  const met = new Set<string>([...Object.keys(review.lost), ...review.cards.map((card) => card.topic)]);
  for (const slug of Object.keys(faded)) {
    const dang = dangBySlug(slug);
    if (dang) met.add(dang.topic);
  }
  for (const item of picked) met.add(item.question.topic);
  const known = new Set(thptTopics.map((topic) => topic.id));
  let topics = [...met].filter((topic) => known.has(topic)).sort();
  if (topics.length === 0) topics = thptTopics.filter((topic) => topic.grade === 12).map((topic) => topic.id);
  const weighted = topics.flatMap((topic) => ((review.lost[topic] ?? 0) > 0 ? [topic, topic, topic] : [topic]));

  const usedIds = new Set(picked.map((item) => item.question.id));
  const usedKeys = new Set(picked.map((item) => `${item.question.grade}-${templateKeyOf(item.question.id)}`));
  const byTopic = new Map<string, ThptQuestion[]>();
  for (const question of thptBank) if (topics.includes(question.topic)) byTopic.set(question.topic, [...(byTopic.get(question.topic) ?? []), question]);

  for (let tries = 0; picked.length < MIX_SIZE && tries < 200; tries += 1) {
    const topic = weighted[Math.floor(random() * weighted.length)]!;
    const pool = (byTopic.get(topic) ?? []).filter((question) => !usedIds.has(question.id));
    if (pool.length === 0) continue;
    // Ưu tiên dạng chưa có trong bộ, để không gặp hai câu y một cách giải.
    const fresh = pool.filter((question) => !usedKeys.has(`${question.grade}-${templateKeyOf(question.id)}`));
    const from = fresh.length > 0 || tries > 120 ? (fresh.length > 0 ? fresh : pool) : null;
    if (!from) continue;
    const question = from[Math.floor(random() * from.length)]!;
    usedIds.add(question.id);
    usedKeys.add(`${question.grade}-${templateKeyOf(question.id)}`);
    picked.push({ question, keep: false });
  }
  return interleave(picked, random);
}

/** Xếp lại để hai câu liền nhau không cùng chủ đề khi còn cách xếp. */
export function interleave(items: readonly MixItem[], random: () => number): MixItem[] {
  const left = [...items].sort(() => random() - 0.5);
  const out: MixItem[] = [];
  while (left.length > 0) {
    const last = out[out.length - 1]?.question.topic;
    // Chủ đề còn nhiều câu nhất đi trước, để cuối danh sách không dồn một chủ đề.
    const counts = new Map<string, number>();
    for (const item of left) counts.set(item.question.topic, (counts.get(item.question.topic) ?? 0) + 1);
    const order = left
      .map((item, at) => ({ item, at }))
      .filter(({ item }) => item.question.topic !== last)
      .sort((a, b) => (counts.get(b.item.question.topic) ?? 0) - (counts.get(a.item.question.topic) ?? 0));
    const at = order[0]?.at ?? 0;
    out.push(left.splice(at, 1)[0]!);
  }
  return out;
}
