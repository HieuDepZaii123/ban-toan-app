import type { TopicNangCao } from "./types.ts";

/** Bài nâng cao của một chủ đề, tải khi mở phần Dạng bài. */
const loaders: Record<string, () => Promise<TopicNangCao>> = {
  quadratic: () => import("./quadratic.ts").then((mod) => mod.quadraticNangCao),
  ineq: () => import("./ineq.ts").then((mod) => mod.ineqNangCao),
  exp: () => import("./exp.ts").then((mod) => mod.expNangCao),
  sequence: () => import("./sequence.ts").then((mod) => mod.sequenceNangCao),
  trig: () => import("./trig.ts").then((mod) => mod.trigNangCao),
  limit: () => import("./limit.ts").then((mod) => mod.limitNangCao),
  derivative: () => import("./derivative.ts").then((mod) => mod.derivativeNangCao),
  survey: () => import("./survey.ts").then((mod) => mod.surveyNangCao),
  integral: () => import("./integral.ts").then((mod) => mod.integralNangCao),
  vector: () => import("./vector.ts").then((mod) => mod.vectorNangCao),
  analytic: () => import("./analytic.ts").then((mod) => mod.analyticNangCao),
  triangle: () => import("./triangle.ts").then((mod) => mod.triangleNangCao),
  combo: () => import("./combo.ts").then((mod) => mod.comboNangCao),
  probability: () => import("./probability.ts").then((mod) => mod.probabilityNangCao),
  "thong-ke": () => import("./thong-ke.ts").then((mod) => mod.thongKeNangCao),
  "linear-algebra": () => import("./linear-algebra.ts").then((mod) => mod.linearAlgebraNangCao),
  "calculus-advanced": () => import("./calculus-advanced.ts").then((mod) => mod.calculusAdvancedNangCao),
  "probability-advanced": () => import("./probability-advanced.ts").then((mod) => mod.probabilityAdvancedNangCao),
  distributions: () => import("./distributions.ts").then((mod) => mod.distributionsNangCao),
};

export const NANG_CAO_IDS: readonly string[] = Object.keys(loaders);

export function hasNangCao(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(loaders, id);
}

export function loadNangCao(id: string): Promise<TopicNangCao | null> {
  return hasNangCao(id) ? loaders[id]!() : Promise.resolve(null);
}
