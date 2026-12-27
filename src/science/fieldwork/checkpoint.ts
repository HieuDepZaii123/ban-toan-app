import type { Checkpoint } from "./types.ts";

const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

// Keep the decimal digits as written. Number is only a range check, since
// rounding either operand first can move the answer across a tolerance edge.
function readDecimal(text: string) {
  if (!decimal.test(text)) return;
  const [mantissa = "", exponent = "0"] = text.toLowerCase().split("e");
  const digits = mantissa.replace(".", "");
  const magnitude = Number(text);
  if (!Number.isFinite(magnitude)) return;
  if (magnitude === 0) {
    if (/[1-9]/.test(digits)) return; // A nonzero input underflowed.
    return {coefficient: 0n, power: 0};
  }
  const places = mantissa.split(".")[1]?.length ?? 0;
  return {coefficient: BigInt(digits), power: Number(exponent) - places};
}

const abs = (n: bigint) => n < 0n ? -n : n;

/** Accept a decimal or a single fraction. Reject nondecimal JS literals and division by zero. */
export function matchesCheckpoint(raw: string, value: number, tolerance = 0.001, item?: Pick<Checkpoint, "unit" | "decimalPlaces">): boolean {
  if (!Number.isFinite(value) || !Number.isFinite(tolerance) || tolerance < 0) return false;
  raw = raw.trim();
  if (raw.length > 256) return false;
  if (item?.unit[0] === "%" && raw.endsWith("%")) raw = raw.slice(0, -1);
  // A requested rounded answer must equal the displayed value, not just lie near it.
  if (item?.decimalPlaces !== undefined) {
    value = Number(formatValue(value, "en", tolerance, item.decimalPlaces));
    tolerance = 0;
  }
  const [top = "", bottom = "1", extra] = raw.replaceAll("−", "-").replaceAll(",", ".").split("/", 3);
  if (extra !== undefined) return false;
  const a = readDecimal(top.trim()), b = readDecimal(bottom.trim());
  if (!a || !b || b.coefficient === 0n) return false;
  const expected = readDecimal(String(value))!, margin = readDecimal(String(tolerance))!;
  // Scale all four terms by S. Then |a/b - value| <= tolerance is exactly
  // |A*S - B*V| <= |B|*T, including negative denominators and zero tolerance.
  const places = -Math.min(0, a.power, b.power, expected.power, margin.power);
  const scale = (term: typeof expected) => term.coefficient * 10n ** BigInt(term.power + places);
  const denominator = scale(b);
  return abs(scale(a) * 10n ** BigInt(places) - denominator * scale(expected))
    <= abs(denominator) * scale(margin);
}

export function formatValue(value: number, lang: "vi" | "en", tolerance = 0.001, decimalPlaces?: number) {
  // A thousands separator would be read as a decimal point on re-entry.
  const shown = value.toLocaleString(lang === "en" ? "en-US" : "vi-VN", {
    useGrouping: false, minimumFractionDigits: decimalPlaces ?? 0, maximumFractionDigits: decimalPlaces ?? 5,
  });
  if (decimalPlaces !== undefined || matchesCheckpoint(shown, value, tolerance)) return shown;
  return lang === "vi" ? String(value).replace(".", ",") : String(value);
}
