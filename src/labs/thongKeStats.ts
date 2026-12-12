export type HistogramBin = { start: number; end: number; count: number };
export type FiveNumber = { min: number; q1: number; median: number; q3: number; max: number };

function sorted(values: readonly number[]): number[] {
  return [...values].sort((a, b) => a - b);
}

function extent(values: readonly number[]): { min: number; max: number } {
  return values.reduce(
    (range, value) => ({ min: Math.min(range.min, value), max: Math.max(range.max, value) }),
    { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
  );
}

function quantile(ordered: readonly number[], p: number): number {
  if (ordered.length === 0) return 0;
  const position = (ordered.length - 1) * p;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  const lowerValue = ordered[lower] ?? ordered[ordered.length - 1] ?? 0;
  const upperValue = ordered[upper] ?? ordered[ordered.length - 1] ?? 0;
  return lowerValue + (upperValue - lowerValue) * (position - lower);
}

/** Five-number summary with linear-interpolated quartiles (position = (n-1)p). */
export function fiveNumber(values: readonly number[]): FiveNumber {
  const ordered = sorted(values);
  return {
    min: ordered[0] ?? 0,
    q1: quantile(ordered, 0.25),
    median: quantile(ordered, 0.5),
    q3: quantile(ordered, 0.75),
    max: ordered[ordered.length - 1] ?? 0,
  };
}

/** Equal-width bins with a closed right edge on the final bin. */
export function histogramBins(values: readonly number[], binCount = 4): HistogramBin[] {
  if (values.length === 0) return [];
  const { min, max } = extent(values);
  if (min === max) return [{ start: min - 0.5, end: max + 0.5, count: values.length }];
  const range = max - min;
  const halfRange = max / 2 - min / 2;
  const edge = (fraction: number) => Number.isFinite(range)
    ? min + fraction * range
    : (min / 2 + fraction * halfRange) * 2;
  const bins: HistogramBin[] = [];
  let start = min;
  for (let index = 1; index <= binCount; index += 1) {
    const end = index === binCount ? max : edge(index / binCount);
    if (end <= start) return [{ start: min, end: max, count: values.length }];
    bins.push({ start, end, count: 0 });
    start = end;
  }
  const last = bins[bins.length - 1]!;
  for (const value of values) {
    const bin = bins.find(({ end }) => value < end) ?? last;
    bin.count += 1;
  }
  return bins;
}
