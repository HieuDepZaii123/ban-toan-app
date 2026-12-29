/**
 * Lộ trình ôn tới ngày thi (gói Pro và Premium). Chạy hoàn toàn trên máy: lấy các chủ đề mất điểm từ
 * kế hoạch ôn lỗi sai (src/thpt/review.ts), chia số tuần còn lại, mỗi tuần một đề thi thử và hai
 * chủ đề, chủ đề yếu hơn trước và quay lại nhiều lần hơn. Tuần cuối chỉ làm đề và ôn lỗi sai.
 */
export type PlanWeek = { index: number; start: number; topics: string[]; mockPapers: number; finalWeek: boolean };

const DAY = 86_400_000;

/** Tuần bắt đầu từ ngày `today` (nửa đêm giờ máy). */
export function buildStudyPlan(today: number, examDay: number, weak: { topic: string; lost: number }[], allTopics: readonly string[]): PlanWeek[] {
  const days = Math.floor((examDay - today) / DAY);
  if (!Number.isFinite(days) || days < 1) return [];
  const weeks = Math.min(Math.ceil(days / 7), 52);
  // Chủ đề yếu đứng trước, theo số điểm đã mất; rồi tới các chủ đề còn lại để ôn đủ chương trình.
  const ordered = [...weak.filter((item) => item.lost > 0).sort((a, b) => b.lost - a.lost).map((item) => item.topic)];
  for (const topic of allTopics) if (!ordered.includes(topic)) ordered.push(topic);
  // Chủ đề yếu nhất (tối đa 3) quay lại mỗi khi hết một vòng.
  const repeat = ordered.slice(0, Math.min(3, weak.length));
  const queue: string[] = [];
  const studyWeeks = weeks > 1 ? weeks - 1 : 1;
  while (queue.length < studyWeeks * 2 && ordered.length > 0) {
    queue.push(...ordered);
    queue.push(...repeat);
  }
  const out: PlanWeek[] = [];
  for (let index = 0; index < weeks; index += 1) {
    const finalWeek = weeks > 1 && index === weeks - 1;
    out.push({
      index: index + 1,
      start: today + index * 7 * DAY,
      topics: finalWeek ? [] : queue.slice(index * 2, index * 2 + 2),
      mockPapers: finalWeek ? 2 : 1,
      finalWeek,
    });
  }
  return out;
}

export const PLAN_KEY = "ban-toan-study-plan-v1";

export function loadExamDay(storage: Pick<Storage, "getItem"> = localStorage): string {
  try {
    const raw = JSON.parse(storage.getItem(PLAN_KEY) || "null") as { examDay?: unknown } | null;
    return typeof raw?.examDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.examDay) ? raw.examDay : "";
  } catch {
    return "";
  }
}

export function saveExamDay(day: string, storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(PLAN_KEY, JSON.stringify({ examDay: day }));
  } catch {
    /* blocked storage: the plan is just not remembered */
  }
}
