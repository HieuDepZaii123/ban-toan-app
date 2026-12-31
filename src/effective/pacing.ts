/**
 * Nhịp làm đề thi thử: mỗi câu tốn bao lâu, phần nào vượt giờ, câu nào ngốn thời gian mà vẫn sai.
 *
 * Trong lúc làm, mỗi câu được ghi mốc lần đầu nó được trả lời xong (Phần II: khi đủ bốn ý). Thời
 * gian của một câu là khoảng cách từ mốc trước đó tới mốc của nó, nên chỉ là ước tính: làm nhảy
 * câu hay sửa đáp án về sau thì thời gian dồn vào câu kế tiếp.
 *
 * Phân giờ gợi ý cho 90 phút: Phần I 25 phút, Phần II 30 phút, Phần III 30 phút, 5 phút soát lại.
 */
import { isRecord } from "../lib/isRecord.ts";
import type { ThptQuestion } from "../thpt/bank.ts";
import { shortRight, type Answers, type Paper } from "../thpt/exam2025.ts";

export type Part = "I" | "II" | "III";
/** Phút gợi ý cho cả phần. */
export const PART_BUDGET: Record<Part, number> = { I: 25, II: 30, III: 30 };

/** Mốc trả lời xong của từng câu, tính bằng mili giây từ lúc bắt đầu. Khóa: "mcq:<id>", "tf:<số thứ tự>", "short:<id>". */
export type Marks = Record<string, number>;

export function readMarks(raw: unknown): Marks {
  const out: Marks = {};
  if (!isRecord(raw)) return out;
  for (const [key, value] of Object.entries(raw)) {
    if (/^(mcq|short):[\w-]+$|^tf:\d$/.test(key) && typeof value === "number" && Number.isFinite(value) && value >= 0) out[key] = value;
  }
  return out;
}

function complete(answers: Answers): Set<string> {
  const done = new Set<string>();
  for (const id of Object.keys(answers.mcq)) done.add(`mcq:${id}`);
  for (const [id, text] of Object.entries(answers.short)) if (text.trim()) done.add(`short:${id}`);
  const tfCount = new Map<string, number>();
  for (const key of Object.keys(answers.tf)) {
    const qi = key.split(":")[0] ?? "";
    tfCount.set(qi, (tfCount.get(qi) ?? 0) + 1);
  }
  for (const [qi, count] of tfCount) if (count >= 4) done.add(`tf:${qi}`);
  return done;
}

/** Thêm mốc cho các câu vừa được trả lời xong lần đầu. */
export function markAnswers(marks: Marks, next: Answers, elapsedMs: number): Marks {
  let out = marks;
  for (const key of complete(next)) {
    if (out[key] === undefined) {
      if (out === marks) out = { ...marks };
      out[key] = Math.max(0, Math.round(elapsedMs));
    }
  }
  return out;
}

export type SlotTime = {
  key: string;
  part: Part;
  /** Số thứ tự trong phần, từ 1. */
  number: number;
  minutes: number;
  /** Đúng trọn câu (Phần II: đúng cả bốn ý). */
  right: boolean;
};

export type Pacing = {
  parts: { part: Part; minutes: number; budget: number; answered: number; total: number }[];
  /** Câu tốn hơn 1,5 lần thời gian gợi ý cho một câu của phần đó, lâu nhất trước. */
  slow: SlotTime[];
  /** Câu sai mà làm rất nhanh (dưới 35% thời gian gợi ý): dấu hiệu đọc vội. */
  hasty: SlotTime[];
  /** Phút từ câu trả lời xong cuối cùng tới lúc nộp. */
  tail: number;
};

export function pacing(paper: Paper, answers: Answers, marks: Marks, totalMs: number, byId: (id: string) => ThptQuestion | undefined): Pacing | null {
  const slots: { key: string; part: Part; number: number; right: boolean }[] = [
    ...paper.mcq.map((id, i) => ({ key: `mcq:${id}`, part: "I" as const, number: i + 1, right: byId(id)?.answer === answers.mcq[id] })),
    ...paper.tf.map((question, qi) => ({
      key: `tf:${qi}`,
      part: "II" as const,
      number: qi + 1,
      right: question.statements.every((statement, si) => answers.tf[`${qi}:${si}`] === statement.truth),
    })),
    ...paper.short.map((id, i) => {
      const question = byId(id);
      return { key: `short:${id}`, part: "III" as const, number: i + 1, right: !!question && shortRight(question, answers.short[id]) };
    }),
  ];
  const timed = slots.filter((slot) => marks[slot.key] !== undefined).sort((a, b) => marks[a.key]! - marks[b.key]!);
  if (timed.length < 3) return null;
  const times: SlotTime[] = [];
  let previous = 0;
  for (const slot of timed) {
    const at = marks[slot.key]!;
    times.push({ ...slot, minutes: Math.max(0, at - previous) / 60_000 });
    previous = at;
  }
  const count: Record<Part, number> = { I: paper.mcq.length, II: paper.tf.length, III: paper.short.length };
  const perQuestion = (part: Part) => PART_BUDGET[part] / Math.max(1, count[part]);
  const parts = (["I", "II", "III"] as const).map((part) => {
    const own = times.filter((slot) => slot.part === part);
    return { part, minutes: own.reduce((sum, slot) => sum + slot.minutes, 0), budget: PART_BUDGET[part], answered: own.length, total: count[part] };
  });
  const slow = times.filter((slot) => slot.minutes > 1.5 * perQuestion(slot.part)).sort((a, b) => b.minutes - a.minutes);
  const hasty = times.filter((slot) => !slot.right && slot.minutes < 0.35 * perQuestion(slot.part));
  return { parts, slow, hasty, tail: Math.max(0, totalMs - previous) / 60_000 };
}
