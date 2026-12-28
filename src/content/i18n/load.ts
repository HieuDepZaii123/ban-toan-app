import { gradeAdditionsEn } from "./gradeAdditions.ts";
import type { EnDict } from "./en.ts";

/**
 * English editions are kept beside the Vietnamese content, one file per grade and per topic.
 * They load on demand only when the interface is English, so Vietnamese readers never download them.
 */
const gradeLoaders: Record<number, () => Promise<{ default: EnDict }>> = {
  1: () => import("./grades/grade-1.json"),
  2: () => import("./grades/grade-2.json"),
  3: async () => {
    const [core, extra] = await Promise.all([import("./grades/grade-3.json"), import("./supplements/grade-3.json")]);
    return { default: { ...extra.default, ...core.default } };
  },
  4: () => import("./grades/grade-4.json"),
  5: () => import("./grades/grade-5.json"),
  6: () => import("./grades/grade-6.json"),
  7: () => import("./grades/grade-7.json"),
  8: () => import("./grades/grade-8.json"),
  9: () => import("./grades/grade-9.json"),
  10: () => import("./grades/grade-10.json"),
  11: () => import("./grades/grade-11.json"),
  12: () => import("./grades/grade-12.json"),
};

const knowledgeLoaders: Record<string, () => Promise<{ default: EnDict }>> = {
  quadratic: () => import("./knowledge/quadratic.json"),
  ineq: () => import("./knowledge/ineq.json"),
  exp: () => import("./knowledge/exp.json"),
  sequence: () => import("./knowledge/sequence.json"),
  trig: () => import("./knowledge/trig.json"),
  limit: () => import("./knowledge/limit.json"),
  derivative: () => import("./knowledge/derivative.json"),
  survey: () => import("./knowledge/survey.json"),
  integral: () => import("./knowledge/integral.json"),
  vector: () => import("./knowledge/vector.json"),
  analytic: () => import("./knowledge/analytic.json"),
  triangle: () => import("./knowledge/triangle.json"),
  combo: () => import("./knowledge/combo.json"),
  probability: () => import("./knowledge/probability.json"),
  distributions: () => import("./knowledge/distributions.json"),
  "thong-ke": () => import("./knowledge/thong-ke.json"),
  "linear-algebra": () => import("./knowledge/linear-algebra.json"),
  "calculus-advanced": () => import("./knowledge/calculus-advanced.json"),
  "probability-advanced": () => import("./knowledge/probability-advanced.json"),
  optimization: () => import("./knowledge-university/optimization.json"),
  "stochastic-calculus": () => import("./knowledge-university/stochastic-calculus.json"),
};

export function loadGradeEn(grade: number): Promise<EnDict | null> {
  const load = gradeLoaders[grade];
  return load ? load().then((module) => ({ ...gradeAdditionsEn, ...module.default })) : Promise.resolve(null);
}

export function loadKnowledgeEn(topicId: string): Promise<EnDict | null> {
  const load = knowledgeLoaders[topicId];
  return load ? load().then((module) => module.default) : Promise.resolve(null);
}
