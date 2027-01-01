/**
 * Ngày thi của lộ trình ôn thi cũ (trước lộ trình riêng ở src/path/path.ts). Giữ lại để người đã nhập
 * ngày thi ở đây không phải nhập lại: trang /lo-trinh đọc ngày này khi chưa có ngày nào khác, và ghi
 * lại khi người học đổi ngày thi.
 */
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
