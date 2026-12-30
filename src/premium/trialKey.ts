/**
 * Mã dùng thử 7 ngày (server/trial/trial.ts). Nằm cùng chỗ với mã gói trong trình duyệt nên mọi chỗ
 * đang kiểm tra gói (trạng thái gói, trợ lý, chấm bài) đều nhận ra, nhưng máy chủ đọc hạn từ bảng trials.
 */
import type { TierId } from "./tiers.ts";

export const TRIAL_PREFIX = "bt_trial_";
export const TRIAL_DAYS = 7;
/** Gói được dùng thử: Pro cho học sinh, Teacher cho thầy cô. Mỗi máy chỉ thử một lần, một trong hai. */
export const TRIAL_TIERS: readonly TierId[] = ["pro", "teacher"];

export function isTrialKey(key: string): boolean {
  return /^bt_trial_[A-Za-z0-9_-]{43}$/.test(key);
}

export function trialTierOf(value: unknown): TierId | null {
  return typeof value === "string" && (TRIAL_TIERS as readonly string[]).includes(value) ? (value as TierId) : null;
}
