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

/** Four equal-width bins; constant data uses one bin centered on that value. */
export function histogramBins(values: readonly number[], binCount = 4): HistogramBin[] {
  if (values.length === 0) return [];
  const { min, max } = extent(values);
  if (min === max) return [{ start: min - 0.5, end: max + 0.5, count: values.length }];
  const width = (max - min) / binCount;
  const bins = Array.from({ length: binCount }, (_, index) => ({
    start: min + index * width,
    end: min + (index + 1) * width,
    count: 0,
  }));
  for (const value of values) {
    const index = Math.min(binCount - 1, Math.floor((value - min) / width));
    bins[index]!.count += 1;
  }
  return bins;
}
