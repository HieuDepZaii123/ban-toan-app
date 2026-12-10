import type { AskNumber, AskReducedFraction } from "../content/grades/types.ts";

export function matchesGradeAnswer(raw: string, ask: AskNumber | AskReducedFraction): boolean {
  if (ask.kind === "reducedFraction") {
    const parts = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(raw.trim());
    return parts !== null && Number(parts[1]) === ask.numerator && Number(parts[2]) === ask.denominator;
  }
  return near(raw, ask.value, ask.tolerance ?? 0.001);
}

function near(raw: string, value: number, tolerance: number): boolean {
  const text = raw.trim().replace(",", ".");
  if (!text) return false;
  const slash = text.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  const got = slash ? Number(slash[1]) / Number(slash[2]) : Number(text);
  return Number.isFinite(got) && Math.abs(got - value) <= tolerance;
}
