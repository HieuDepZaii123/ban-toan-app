/**
 * Tính năng học theo gói. Một chỗ duy nhất trả lời «gói này có tính năng kia không», để trang,
 * bảng gói và kiểm thử nói cùng một điều.
 *
 * - Plus (và mọi gói trả phí): bài mẫu làm mờ dần, ghi nguyên nhân sai khi ôn lỗi sai.
 * - Pro và Premium: thêm phân tích nhịp làm đề thi thử, và trọn lộ trình riêng từng ngày tới ngày thi
 *   (bản miễn phí có kiểm tra đầu vào, việc hôm nay và bảy ngày đầu).
 * - Premium: thêm ôn trộn hằng ngày, gồm câu đã thuộc quay lại sau 30 và 60 ngày để chống quên.
 * Teacher có quyền lợi của Plus.
 */
import type { TierId } from "./tiers.ts";

export type LearnFeature = "faded" | "mistakeCause" | "pacing" | "mix" | "path";

type PlanState = { kind: string; tier?: TierId };

const NEEDS: Record<LearnFeature, readonly TierId[]> = {
  faded: ["plus", "pro", "premium", "teacher"],
  mistakeCause: ["plus", "pro", "premium", "teacher"],
  pacing: ["pro", "premium"],
  mix: ["premium"],
  path: ["pro", "premium"],
};

export function tierHas(tier: TierId | null | undefined, feature: LearnFeature): boolean {
  return !!tier && NEEDS[feature].includes(tier);
}

/** `state` là kết quả của usePremium(). */
export function canUse(state: PlanState, feature: LearnFeature): boolean {
  return state.kind === "active" && tierHas(state.tier, feature);
}

/** Gói thấp nhất mở tính năng, để ghi trên nút «Xem gói …». */
export function lowestTier(feature: LearnFeature): TierId {
  return NEEDS[feature][0]!;
}
