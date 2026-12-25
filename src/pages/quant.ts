export const samples = [
  { vi: "Lượt mượn sách", en: "Library loans", data: [40, 52, 48, 60, 80] },
  { vi: "Điện năng (kWh)", en: "Energy use (kWh)", data: [120, 105, 110, 100, 90] },
  { vi: "Thời gian chạy (phút)", en: "Run time (minutes)", data: [24, 25, 60, 23, 24] },
];

export function analyse(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const total = values.reduce((sum, n) => sum + n, 0);
  const first = values[0]!;
  const last = values.at(-1)!;
  const mid = Math.floor(values.length / 2);
  return {
    sorted, total, first, last,
    mean: total / values.length,
    median: (sorted[mid]! + sorted[values.length - 1 - mid]!) / 2,
    range: sorted.at(-1)! - sorted[0]!,
    delta: last - first,
    change: first === 0 ? null : (last - first) / first * 100,
    share: total === 0 ? null : last / total * 100,
  };
}

export function parseAnswer(raw: string) {
  const value = raw.trim().replace(",", ".");
  return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) && Number.isFinite(Number(value)) ? Number(value) : null;
}
