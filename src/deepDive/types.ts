/**
 * The "topic analysis" page: one deep dive per THPT topic.
 * Every learner-facing string is written twice, Vietnamese first, English second.
 * Strings may hold inline maths between dollar signs (rendered by MathText).
 */
export type Bi = readonly [vi: string, en: string];

export type ThptId =
  | "quadratic" | "ineq" | "exp" | "sequence"
  | "trig" | "limit" | "derivative" | "survey" | "integral"
  | "vector" | "analytic" | "triangle"
  | "combo" | "probability" | "thong-ke";

export type Puzzle = {
  ask: Bi;
  choices: readonly Bi[];
  /** Index of the only correct choice. */
  answer: number;
  hint: Bi;
  why: Bi;
};

export type Dive = {
  id: ThptId;
  /** Suggested entry grade for the main idea. Extensions may go further. */
  grade: 10 | 11 | 12;
  nickname: Bi;
  hook: Bi;
  puzzle: Puzzle;
  idea: readonly Bi[];
  /** A statement and the condition it needs. */
  facts: readonly (readonly [statement: Bi, condition: Bi])[];
  /** A common mistake and the correction. */
  traps: readonly (readonly [wrong: Bi, right: Bi])[];
  /** "When the question shows this, start here." */
  moves: readonly (readonly [see: Bi, start: Bi])[];
  life: Bi;
  ml: Bi;
  /** Topics to know first, each with the reason. */
  needs: readonly (readonly [ThptId, Bi])[];
};
