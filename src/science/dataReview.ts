export const rowLimit = 500;

function median(sorted: number[]) {
  const mid = Math.floor(sorted.length / 2);
  return (sorted[mid]! + sorted[sorted.length - 1 - mid]!) / 2;
}

export function reviewData(raw: string) {
  // A spreadsheet's final newline terminates the last cell.
  const cells = raw === "" ? [] : raw.replace(/\r?\n$/, "").split(/\r?\n|;|\t/);
  if (cells.length > rowLimit) return null;
  const missing: number[] = [], invalid: number[] = [];
  const points: { row: number; value: number }[] = [];
  cells.forEach((cell, index) => {
    const row = index + 1;
    const s = cell.trim().replace(",", ".");
    if (/^(?:NA|N\/A|null)?$/i.test(s)) missing.push(row);
    else if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) || Math.abs(Number(s)) > 1e12) invalid.push(row);
    else points.push({ row, value: Number(s) });
  });
  const sorted = points.map(p => p.value).sort((a, b) => a - b);
  const n = sorted.length;
  const rows = { points, missing, invalid, total: cells.length };
  if (!n) return { ...rows, stats: null };
  const min = sorted[0]!, max = sorted[n - 1]!;
  const frequencies = new Map<number, number>();
  for (const value of sorted) frequencies.set(value, (frequencies.get(value) ?? 0) + 1);
  // Median of halves, excluding the middle observation for odd n.
  const half = Math.floor(n / 2);
  const q1 = n >= 4 ? median(sorted.slice(0, half)) : min;
  const q3 = n >= 4 ? median(sorted.slice(-half)) : max;
  const margin = 1.5 * (q3 - q1);
  const fences = n >= 4 ? { low: q1 - margin, high: q3 + margin, q1, q3 } : null;
  // Decimal rounding can put a point exactly on a fence just outside it.
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(q1), Math.abs(q3), margin);
  const flagged = points.filter(p => fences &&
    (p.value < fences.low - tolerance || p.value > fences.high + tolerance));
  const mean = min === max ? min : sorted.reduce((sum, v) => sum + v, 0) / n;
  const sd = Math.sqrt(sorted.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n);
  return { ...rows, stats: { min, max, mean, sd, median: median(sorted), frequencies, fences, flagged } };
}
