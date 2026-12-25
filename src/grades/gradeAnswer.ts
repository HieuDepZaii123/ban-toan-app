import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import type { AskNumber, AskReducedFraction } from "../content/grades/types.ts";

export function matchesGradeAnswer(raw: string, ask: AskNumber | AskReducedFraction): boolean {
  if (ask.kind === "reducedFraction") {
    const text = raw.trim().replaceAll("−", "-");
    const parts = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(text);
    return parts !== null && Number(parts[1]) === ask.numerator && Number(parts[2]) === ask.denominator;
  }
  const answer = parseNumericAnswer(raw);
  return answer !== null && Math.abs(answer - ask.value) <= (ask.tolerance ?? 0.001);
}
