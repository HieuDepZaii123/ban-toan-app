/**
 * Thống kê mô tả theo sách giáo khoa GDPT 2018: phương sai chia cho n; tứ phân vị là trung vị của
 * nửa dưới và nửa trên (khi n lẻ, bỏ số đứng giữa ra khỏi hai nửa).
 */

export function meanOfList(xs: readonly number[]): number {
  if (xs.length === 0) return Number.NaN;
  let total = 0;
  for (const x of xs) total += x;
  return total / xs.length;
}

export function medianOfList(xs: readonly number[]): number {
  if (xs.length === 0) return Number.NaN;
  const sorted = [...xs].sort((a, b) => a - b);
  const k = sorted.length;
  return ((sorted[Math.floor((k - 1) / 2)] ?? 0) + (sorted[Math.floor(k / 2)] ?? 0)) / 2;
}

export function varianceOfList(xs: readonly number[]): number {
  const mean = meanOfList(xs);
  let squares = 0;
  for (const x of xs) squares += (x - mean) ** 2;
  return squares / xs.length;
}

export function sdOfList(xs: readonly number[]): number {
  return Math.sqrt(varianceOfList(xs));
}

export function quartilesOfList(xs: readonly number[]): { q1: number; q2: number; q3: number } {
  const sorted = [...xs].sort((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return {
    q1: medianOfList(sorted.slice(0, half)),
    q2: medianOfList(sorted),
    q3: medianOfList(sorted.slice(sorted.length - half)),
  };
}
