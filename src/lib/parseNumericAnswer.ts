// Accept decimal commas and spaced fractions, but reject JS-specific literals such as 0x10.
export function parseNumericAnswer(raw: string): number | null {
  const text = raw.trim().replaceAll("−", "-");
  const parts = text.split("/");
  if (parts.length > 2) return null;
  const [numerator, denominator = 1] = parts.map(decimal);
  if (numerator === undefined || !Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
  const result = numerator / denominator;
  return Number.isFinite(result) ? result : null;
}

function decimal(part: string): number {
  const text = part.trim().replace(",", ".");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text) ? Number(text) : NaN;
}
