import type { PlainConcept } from "./types.ts";

/** Mỗi chủ đề tải phần Hiểu dễ của riêng nó, để trang mở nhanh và dùng được khi không có mạng. */
const loaders: Record<string, () => Promise<PlainConcept[]>> = {
  derivative: () => import("./derivative.ts").then((mod) => mod.derivativePlain),
  survey: () => import("./survey.ts").then((mod) => mod.surveyPlain),
  integral: () => import("./integral.ts").then((mod) => mod.integralPlain),
  exp: () => import("./exp.ts").then((mod) => mod.expPlain),
  probability: () => import("./probability.ts").then((mod) => mod.probabilityPlain),
  "thong-ke": () => import("./thong-ke.ts").then((mod) => mod.thongKePlain),
  analytic: () => import("./analytic.ts").then((mod) => mod.analyticPlain),
};

export const PLAIN_TOPICS = Object.keys(loaders);

export function hasPlain(topicId: string): boolean {
  return topicId in loaders;
}

export function loadPlain(topicId: string): Promise<PlainConcept[]> {
  return loaders[topicId]?.() ?? Promise.resolve([]);
}
