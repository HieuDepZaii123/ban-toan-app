import { parentModeOn } from "../parent/parentMode.ts";
import { dayKey } from "./studyTime.ts";

/**
 * Giờ học do phụ huynh đặt trên máy này: giới hạn phút học mỗi ngày, nhắc nghỉ mắt và tắt trợ lý AI.
 * Giới hạn và việc tắt trợ lý chỉ có hiệu lực khi chế độ phụ huynh đang bật, và dùng chung mã PIN của chế độ đó.
 * Đây là rào chắn nhẹ nhàng trong trình duyệt (xóa dữ liệu trang là mất), không phải bảo mật thật.
 */
const KEY = "bt-parent";
const EXTRA = "bt-parent-extra";
export const PARENT_EVENT = "bt-parent";

export type ParentSettings = { limitMin: number; tutorOff: boolean; breakMin: number };

const NONE: ParentSettings = { limitMin: 0, tutorOff: false, breakMin: 25 };
export const LIMITS = [0, 30, 45, 60, 90, 120] as const;
export const BREAKS = [0, 20, 25, 45] as const;

export function parseParent(raw: string | null): ParentSettings {
  try {
    const parsed: unknown = JSON.parse(raw || "null");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ...NONE };
    const row = parsed as Record<string, unknown>;
    const limit = typeof row.limitMin === "number" && Number.isInteger(row.limitMin) && row.limitMin >= 0 && row.limitMin <= 600 ? row.limitMin : 0;
    const pause = typeof row.breakMin === "number" && (BREAKS as readonly number[]).includes(row.breakMin) ? row.breakMin : NONE.breakMin;
    return { limitMin: limit, tutorOff: row.tutorOff === true, breakMin: pause };
  } catch {
    return { ...NONE };
  }
}

export function readParent(): ParentSettings {
  try {
    return parseParent(localStorage.getItem(KEY));
  } catch {
    return { ...NONE };
  }
}

export function writeParent(next: ParentSettings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* không lưu được: thiết lập chỉ có hiệu lực tới khi đóng trang */
  }
  window.dispatchEvent(new Event(PARENT_EVENT));
}

/** Trợ lý AI bị tắt: phụ huynh chọn tắt và chế độ phụ huynh đang bật. */
export function tutorBlocked(settings: ParentSettings = readParent(), on: boolean = parentModeOn()): boolean {
  return on && settings.tutorOff;
}

function extraSeconds(now: Date): number {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(EXTRA) || "null");
    if (!raw || typeof raw !== "object") return 0;
    const row = raw as { day?: unknown; seconds?: unknown };
    return row.day === dayKey(now) && typeof row.seconds === "number" && row.seconds > 0 ? row.seconds : 0;
  } catch {
    return 0;
  }
}

/** Phụ huynh cho thêm phút trong hôm nay (sau khi nhập đúng PIN). */
export function grantExtra(minutes: number, now: Date = new Date()): void {
  try {
    localStorage.setItem(EXTRA, JSON.stringify({ day: dayKey(now), seconds: extraSeconds(now) + minutes * 60 }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(PARENT_EVENT));
}

/** Hôm nay đã học hết số phút phụ huynh cho phép chưa. */
export function limitReached(todaySeconds: number, settings: ParentSettings = readParent(), on: boolean = parentModeOn(), now: Date = new Date()): boolean {
  if (!on || settings.limitMin <= 0) return false;
  return todaySeconds >= settings.limitMin * 60 + extraSeconds(now);
}
