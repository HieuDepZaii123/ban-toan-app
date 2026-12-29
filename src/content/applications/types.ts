type ExerciseText = [question: string, hint: string, solution: string];
type Options = [string, string, string];

/** For a choice, answer is the zero-based index shared by both editions. */
export type Application = { vi: ExerciseText; en: ExerciseText } & (
  | { answer: number; choices?: never }
  | { answer: 0 | 1 | 2; choices: { vi: Options; en: Options } }
);

export type ExerciseSet = readonly [Application, Application, ...Application[]];

// Key by the original section and item titles so reordering cannot change a question.
export type Applications = Record<string, Record<string, ExerciseSet>>;
