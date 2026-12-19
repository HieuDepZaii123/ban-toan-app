import type { Question } from "../types.ts";
import { fixedVary, type Vary } from "./types.ts";

export function probabilityAdvancedVary(questions: readonly Question[]): Vary[] {
  return questions.map(fixedVary);
}
