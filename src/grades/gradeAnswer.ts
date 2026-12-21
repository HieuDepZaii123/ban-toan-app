import type { AskNumber, AskReducedFraction } from "../content/grades/types.ts";

export function matchesGradeAnswer(raw: string, ask: AskNumber | AskReducedFraction): boolean {
  const text = raw.trim().replaceAll("−", "-");
  if (ask.kind === "reducedFraction") {
    const parts = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(text);
    return parts !== null && Number(parts[1]) === ask.numerator && Number(parts[2]) === ask.denominator;
  }
  // Accept decimal commas and spaced fractions, but reject JS-specific literals such as 0x10.
  const parts = text.split("/");
  if (parts.length > 2) return false;
  const [numerator, denominator = 1] = parts.map(decimal);
  if (numerator === undefined || !Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return false;
  return Math.abs(numerator / denominator - ask.value) <= (ask.tolerance ?? 0.001);
}

function decimal(part: string): number {
  const text = part.trim().replace(",", ".");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text) ? Number(text) : NaN;
}
