import { isRecord } from "./isRecord.ts";

/**
 * Kế hoạch ôn thi của người học trên máy này: lớp đang học và ngày thi do chính họ nhập.
 * Bàn Toán không tự lấy lịch thi của Bộ, nên ngày thi luôn là ngày người học chọn.
 */
export type PlanGrade = "10" | "11" | "12";
export type TodayPlan = { grade: PlanGrade | null; exam: string | null };

const KEY = "bt-today-plan";
const DAY = 24 * 60 * 60 * 1000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const EMPTY_PLAN: TodayPlan = { grade: null, exam: null };

function isGrade(value: unknown): value is PlanGrade {
  return value === "10" || value === "11" || value === "12";
}

/** Đọc kế hoạch đã lưu; dữ liệu hỏng hoặc không có bộ nhớ thì trả về kế hoạch trống. */
export function readPlan(): TodayPlan {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!isRecord(parsed)) return EMPTY_PLAN;
    const grade = isGrade(parsed.grade) ? parsed.grade : null;
    const exam = typeof parsed.exam === "string" && ISO_DATE.test(parsed.exam) ? parsed.exam : null;
    return { grade, exam };
  } catch {
    return EMPTY_PLAN;
  }
}

export function writePlan(plan: TodayPlan): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(plan));
  } catch {
    /* Chế độ riêng tư: kế hoạch vẫn dùng được trong lần mở này. */
  }
}

/** Số ngày lịch từ hôm nay (giờ địa phương) đến ngày thi; null khi ngày không hợp lệ. */
export function daysUntil(exam: string | null, now: Date = new Date()): number | null {
  if (!exam || !ISO_DATE.test(exam)) return null;
  const [y, m, d] = exam.split("-").map(Number);
  if (!y || !m || !d) return null;
  const target = new Date(y, m - 1, d);
  if (target.getFullYear() !== y || target.getMonth() !== m - 1 || target.getDate() !== d) return null;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / DAY);
}

type TopicLite = { id: string; grade: string; status: string };

/**
 * Bài gợi ý hôm nay: chuyên đề đang mở dở nếu có; nếu không, chuyên đề có nhiều câu sai nhất
 * trong lớp đã chọn; cuối cùng là chuyên đề ít câu đúng nhất trong lớp đó.
 */
export function pickTopic<T extends TopicLite>(
  topics: readonly T[],
  options: { grade: PlanGrade | null; lastId: string | null; wrong: Record<string, number>; right: Record<string, true> },
): T | null {
  const ready = topics.filter((topic) => topic.status === "ready");
  const last = options.lastId ? ready.find((topic) => topic.id === options.lastId) : undefined;
  if (last) return last;
  const pool = options.grade ? ready.filter((topic) => topic.grade === options.grade) : ready.filter((topic) => topic.grade !== "university");
  if (pool.length === 0) return ready[0] ?? null;
  const count = (keys: string[], id: string) => keys.filter((key) => key.startsWith(`${id}:`)).length;
  const wrongKeys = Object.keys(options.wrong);
  const rightKeys = Object.keys(options.right);
  let best: T | null = null;
  let bestWrong = 0;
  for (const topic of pool) {
    const misses = count(wrongKeys, topic.id);
    if (misses > bestWrong) {
      best = topic;
      bestWrong = misses;
    }
  }
  if (best) return best;
  let fewest: T | null = null;
  let fewestRight = Number.POSITIVE_INFINITY;
  for (const topic of pool) {
    const done = count(rightKeys, topic.id);
    if (done < fewestRight) {
      fewest = topic;
      fewestRight = done;
    }
  }
  return fewest;
}

export type StepState = "done" | "now" | "todo";

/**
 * Trạng thái của bốn bước trong vòng học hôm nay. Một bước được đánh dấu xong khi dữ liệu trên máy
 * cho thấy điều đó: đã làm đúng câu trong bài gợi ý, đủ mục tiêu câu đúng, không còn câu sai chờ ôn,
 * hoặc đã nộp một đề thi thử trong 7 ngày qua. Bước đầu tiên chưa xong là bước "đang làm".
 */
export function loopSteps(input: { lessonDone: boolean; goalDone: number; goal: number; misses: number; examThisWeek: boolean }): StepState[] {
  const done = [input.lessonDone, input.goalDone >= input.goal, input.misses === 0, input.examThisWeek];
  const first = done.indexOf(false);
  return done.map((isDone, index) => (isDone ? "done" : index === first ? "now" : "todo"));
}

/** Có đề thi thử nào được nộp trong 7 ngày tính đến `now` không. */
export function examWithinWeek(rows: readonly { at: number }[], now: number): boolean {
  return rows.some((row) => row.at <= now && now - row.at < 7 * DAY);
}
