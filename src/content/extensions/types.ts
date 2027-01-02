import type { Application, ExerciseSet } from "../applications/types.ts";

type Pair = [vi: string, en: string];
export type Extension = {
  title: Pair;
  reasoning: Pair;
  example: Pair;
  caution: Pair;
  exercises: ExerciseSet;
};

// Both editions use the same mathematical working and answer.
export function problem(answer: number, question: Pair, hint: Pair, working: string): Application {
  return { answer, vi: [question[0], hint[0], working], en: [question[1], hint[1], working] };
}
