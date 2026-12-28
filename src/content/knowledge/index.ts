import type { TopicKnowledge } from "./types.ts";

/** Mỗi chuyên đề một tệp, tải khi cần: trang một tờ không phải mang cả mười lăm bộ. */
const loaders: Record<string, () => Promise<TopicKnowledge>> = {
  quadratic: () => import("./quadratic.ts").then((mod) => mod.quadraticKnowledge),
  ineq: () => import("./ineq.ts").then((mod) => mod.ineqKnowledge),
  exp: () => import("./exp.ts").then((mod) => mod.expKnowledge),
  sequence: () => import("./sequence.ts").then((mod) => mod.sequenceKnowledge),
  trig: () => import("./trig.ts").then((mod) => mod.trigKnowledge),
  limit: () => import("./limit.ts").then((mod) => mod.limitKnowledge),
  derivative: () => import("./derivative.ts").then((mod) => mod.derivativeKnowledge),
  survey: () => import("./survey.ts").then((mod) => mod.surveyKnowledge),
  integral: () => import("./integral.ts").then((mod) => mod.integralKnowledge),
  vector: () => import("./vector.ts").then((mod) => mod.vectorKnowledge),
  analytic: () => import("./analytic.ts").then((mod) => mod.analyticKnowledge),
  triangle: () => import("./triangle.ts").then((mod) => mod.triangleKnowledge),
  combo: () => import("./combo.ts").then((mod) => mod.comboKnowledge),
  probability: () => import("./probability.ts").then((mod) => mod.probabilityKnowledge),
  "thong-ke": () => import("./thong-ke.ts").then((mod) => mod.thongKeKnowledge),
  "linear-algebra": () => import("./linear-algebra.ts").then((mod) => mod.linearAlgebraKnowledge),
  "calculus-advanced": () => import("./calculus-advanced.ts").then((mod) => mod.calculusAdvancedKnowledge),
  "probability-advanced": () => import("./probability-advanced.ts").then((mod) => mod.probabilityAdvancedKnowledge),
  distributions: () => import("./distributions.ts").then((mod) => mod.distributionsKnowledge),
};

/** Toán đại học: các môn đứng riêng, không thuộc 14 tờ THPT nên không có thẻ câu hỏi. */
const universityLoaders: Record<string, () => Promise<TopicKnowledge>> = {
  linalg: () => import("../university/linalg.ts").then((mod) => mod.linalgKnowledge),
  calculus: () => import("../university/calculus.ts").then((mod) => mod.calculusKnowledge),
  stats: () => import("../university/stats.ts").then((mod) => mod.statsKnowledge),
  discrete: () => import("../university/discrete.ts").then((mod) => mod.discreteKnowledge),
  stochastic: () => import("../university/stochastic.ts").then((mod) => mod.stochasticKnowledge),
};

export const KNOWLEDGE_IDS: readonly string[] = Object.keys(loaders);
export const UNIVERSITY_IDS: readonly string[] = Object.keys(universityLoaders);

export function hasKnowledge(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(loaders, id) || Object.prototype.hasOwnProperty.call(universityLoaders, id);
}

export function loadKnowledge(id: string): Promise<TopicKnowledge | null> {
  if (Object.prototype.hasOwnProperty.call(loaders, id)) return loaders[id]!();
  if (Object.prototype.hasOwnProperty.call(universityLoaders, id)) return universityLoaders[id]!();
  return Promise.resolve(null);
}
