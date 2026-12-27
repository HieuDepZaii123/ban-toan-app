import { projects } from "./fieldwork/projects-business.ts";

export type DataLabMode = "series" | "regression" | "cleaning";

export type DataPreset = {
  id: string;
  mode: DataLabMode;
  label: [string, string];
  unit: [string, string];
  raw: string;
};

export const dataPresets: readonly DataPreset[] = [
  {
    id: "delivery",
    mode: "series",
    label: ["Giao hàng có điểm lệch", "Delivery times with outlier"],
    unit: ["phút", "min"],
    raw: "12, 13, 14, 15, 16, 18, 42",
  },
  {
    id: "bills",
    mode: "series",
    label: ["Hóa đơn quán cà phê", "Cafe bills"],
    unit: ["nghìn đồng", "thousand VND"],
    raw: "35, 40, 40, 45, 50, 290",
  },
  {
    id: "scores",
    mode: "series",
    label: ["Điểm kiểm tra ổn định", "Balanced quiz scores"],
    unit: ["điểm", "points"],
    raw: "6, 7, 7, 8, 8, 8, 9, 10",
  },
  {
    id: "route",
    mode: "regression",
    label: ["Quãng đường và thời gian", "Distance and delivery time"],
    unit: ["km / phút", "km / min"],
    raw: "x, y\n1, 3\n2, 6\n3, 7\n4, 9\n5, 11",
  },
  {
    id: "curved",
    mode: "regression",
    label: ["Phần dư dạng chữ U", "U-shaped residuals"],
    unit: ["giờ / lỗi", "hours / defects"],
    raw: "x, y\n1, 3\n2, 5\n3, 7\n4, 13",
  },
  {
    id: "orders",
    mode: "cleaning",
    label: ["Đơn hàng lặp và ô trống", "Orders with duplicate & blank"],
    unit: ["phút", "min"],
    raw: "id, value\nD1, 12\nD1, 12\nD2, 0\nD3, \nD4, 18\nD5, 25",
  },
  {
    id: "delivery-project",
    mode: "cleaning",
    label: ["Dự án giao hàng", "Delivery project"],
    unit: ["1 đúng hẹn, 0 muộn", "1 on time, 0 late"],
    raw: projects["du-lieu"].csv,
  },
  {
    id: "conflict",
    mode: "cleaning",
    label: ["Bảng có xung đột mã", "Table with ID conflict"],
    unit: ["phút", "min"],
    raw: "id, value\nA1, 15\nA1, 20\nA2, 10\nA3, \nA4, 30",
  },
];

function normalizeNumberToken(token: string): number {
  const cleaned = token.trim().replace(/−/g, "-");
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)) return Number.NaN;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : Number.NaN;
}

export function parseSeriesInput(raw: string): { values: number[]; invalid: string[] } {
  const trimmed = raw.trim();
  if (!trimmed) return { values: [], invalid: [] };
  // A comma followed by whitespace separates entries. A single tight comma
  // inside an entry is decimal. Preserve compact integer lists like 1,2,3.
  const tokens = trimmed.split(/[,;]\s+|[;\s]+/).filter(Boolean).flatMap(part =>
    /^[+−-]?\d+,\d+$/.test(part) ? [part.replace(",", ".")] : part.split(",").filter(Boolean),
  );

  const values: number[] = [];
  const invalid: string[] = [];
  for (const token of tokens) {
    const n = normalizeNumberToken(token);
    if (Number.isFinite(n)) values.push(n);
    else invalid.push(token);
  }
  return { values, invalid };
}

function medianSorted(sorted: number[]): number {
  const n = sorted.length;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

export type SeriesSummary = {
  count: number;
  sorted: number[];
  min: number;
  max: number;
  range: number;
  mean: number;
  median: number;
  popStd: number;
  sampleStd: number | null;
  q1: number | null;
  q3: number | null;
  iqr: number | null;
  lowerFence: number | null;
  upperFence: number | null;
  whiskerLow: number | null;
  whiskerHigh: number | null;
  outliers: number[];
};

export function analyzeSeries(values: number[]): SeriesSummary | null {
  const n = values.length;
  if (n === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const median = medianSorted(sorted);
  const sse = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const popStd = Math.sqrt(sse / n);
  const sampleStd = n >= 2 ? Math.sqrt(sse / (n - 1)) : null;

  let q1: number | null = null;
  let q3: number | null = null;
  let iqr: number | null = null;
  let lowerFence: number | null = null;
  let upperFence: number | null = null;
  let whiskerLow: number | null = null;
  let whiskerHigh: number | null = null;
  let outliers: number[] = [];

  if (n >= 4) {
    const lowerHalf = sorted.slice(0, Math.floor(n / 2));
    const upperHalf = sorted.slice(Math.ceil(n / 2));
    q1 = medianSorted(lowerHalf);
    q3 = medianSorted(upperHalf);
    iqr = q3 - q1;
    lowerFence = q1 - 1.5 * iqr;
    upperFence = q3 + 1.5 * iqr;
    outliers = sorted.filter((v) => v < lowerFence! || v > upperFence!);
    const inside = sorted.filter((v) => v >= lowerFence! && v <= upperFence!);
    whiskerLow = inside.length ? inside[0]! : sorted[0]!;
    whiskerHigh = inside.length ? inside[inside.length - 1]! : sorted[n - 1]!;
  }

  return {
    count: n,
    sorted,
    min: sorted[0]!,
    max: sorted[n - 1]!,
    range: sorted[n - 1]! - sorted[0]!,
    mean,
    median,
    popStd,
    sampleStd,
    q1,
    q3,
    iqr,
    lowerFence,
    upperFence,
    whiskerLow,
    whiskerHigh,
    outliers,
  };
}

export type RegressionPoint = {
  x: number;
  y: number;
  fit: number;
  residual: number;
};

export type RegressionSummary = {
  count: number;
  meanX: number;
  meanY: number;
  slope: number;
  intercept: number;
  r: number | null;
  r2: number | null;
  sse: number;
  rmse: number;
  points: RegressionPoint[];
};

export function parsePairsInput(raw: string): {
  pairs: { x: number; y: number }[];
  badLines: number[];
} {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim());
  const firstRow = lines.findIndex(Boolean);
  const pairs: { x: number; y: number }[] = [];
  const badLines: number[] = [];

  lines.forEach((line, index) => {
    if (!line) return;
    const parts = /[,;\t]/.test(line)
      ? line.split(/[,;\t]/).map((s) => s.trim())
      : line.split(/\s+/).map((s) => s.trim());
    if (index === firstRow && parts.length === 2 && /^x$/i.test(parts[0]!) && /^y$/i.test(parts[1]!)) {
      // Skip header row such as "x, y".
      return;
    }
    if (parts.length !== 2) {
      badLines.push(index + 1);
      return;
    }
    const x = normalizeNumberToken(parts[0]!);
    const y = normalizeNumberToken(parts[1]!);
    if (Number.isFinite(x) && Number.isFinite(y)) {
      pairs.push({ x, y });
    } else {
      badLines.push(index + 1);
    }
  });

  return { pairs, badLines };
}

export function analyzeRegression(
  pairs: { x: number; y: number }[],
): { ok: true; summary: RegressionSummary } | { ok: false; reason: "too-few" | "constant-x" } {
  const n = pairs.length;
  if (n < 2) return { ok: false, reason: "too-few" };
  const first = pairs[0]!;
  if (pairs.every(p => p.x === first.x)) return { ok: false, reason: "constant-x" };
  const meanX = first.x + pairs.reduce((s, p) => s + (p.x - first.x), 0) / n;
  const meanY = first.y + pairs.reduce((s, p) => s + (p.y - first.y), 0) / n;
  const sxx = pairs.reduce((s, p) => s + (p.x - meanX) ** 2, 0);
  if (sxx === 0) return { ok: false, reason: "constant-x" };
  const syy = pairs.reduce((s, p) => s + (p.y - meanY) ** 2, 0);
  const sxy = pairs.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0);
  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const points = pairs.map((p) => {
    const fit = intercept + slope * p.x;
    return { x: p.x, y: p.y, fit, residual: p.y - fit };
  });
  const sse = points.reduce((s, p) => s + p.residual ** 2, 0);
  const r2 = syy > 0 ? Math.max(0, Math.min(1, 1 - sse / syy)) : null;
  const r = syy > 0 ? Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx) / Math.sqrt(syy))) : null;
  return {
    ok: true,
    summary: {
      count: n,
      meanX,
      meanY,
      slope,
      intercept,
      r,
      r2,
      sse,
      rmse: Math.sqrt(sse / n),
      points,
    },
  };
}

export type CleaningConflict = {
  id: string;
  values: (number | null)[];
  areas?: string[];
};

export type CleaningSummary = {
  totalRows: number;
  missingIdRows: number;
  missingIdLines: number[];
  delivery: boolean;
  invalidValueRows: number[];
  exactDuplicates: number;
  conflicts: CleaningConflict[];
  distinctIds: number;
  measuredIds: number;
  missingMeasureIds: number;
  zeroCount: number;
  coverage: number | null;
  observedMean: number | null;
  zeroImputedMean: number | null;
  cleanRows: { id: string; value: number | null; area?: string }[];
};

const MISSING_TOKENS = new Set(["", "na", "n/a", "null", "none", "trống", "trong", "-"]);

export function analyzeCleaning(raw: string): CleaningSummary {
  const lines = raw.split(/\r?\n/);
  const first = lines.findIndex(line => line.trim() !== "");
  const header = lines[first]?.trim() ?? "";
  const delivery = /^order_id\s*[,;\t]\s*area\s*[,;\t]\s*on_time$/i.test(header);
  const hasHeader = delivery || /^(id|order_id|ma|mã)\s*[,;\t]\s*(value|minutes|time|amount|giá trị|gia tri|on_time)$/i.test(header);
  const groups = new Map<string, { value: number | null; area?: string }[]>();
  const missingIdLines: number[] = [];
  const invalidValueRows: number[] = [];
  let totalRows = 0;
  lines.forEach((line, index) => {
    if (!line.trim() || (index === first && hasHeader)) return;
    totalRows++;
    const delimiter = line.includes("\t") ? "\t" : line.includes(";") ? ";" : ",";
    const cells = line.split(delimiter).map(cell => cell.trim());
    const id = cells[0]!;
    if (!id) {
      missingIdLines.push(index + 1);
      return;
    }
    const area = delivery ? cells[1] : undefined;
    const token = cells[delivery ? 2 : 1] ?? "";
    const value = MISSING_TOKENS.has(token.toLowerCase()) ? null : normalizeNumberToken(token.replace(",", "."));
    if (cells.length !== (delivery ? 3 : 2) || (value !== null && !Number.isFinite(value))
        || (delivery && (!area || (value !== null && value !== 0 && value !== 1)))) {
      invalidValueRows.push(index + 1);
      return;
    }
    const group = groups.get(id) ?? [];
    group.push(delivery ? {value, area} : {value});
    groups.set(id, group);
  });

  // Only remove copies once every row for this ID agrees, regardless of order.
  const cleanRows: CleaningSummary["cleanRows"] = [];
  const conflicts: CleaningConflict[] = [];
  let exactDuplicates = 0;
  for (const [id, group] of groups) {
    const firstRow = group[0]!;
    if (group.some(row => row.value !== firstRow.value || row.area !== firstRow.area)) {
      conflicts.push({id, values: group.map(row => row.value),
        ...(delivery ? {areas: group.map(row => row.area!)} : {})});
    } else {
      cleanRows.push({id, ...firstRow});
      exactDuplicates += group.length - 1;
    }
  }
  const validValues = cleanRows.map((r) => r.value).filter((v): v is number => v !== null);
  const distinctIds = cleanRows.length;
  const measuredIds = validValues.length;
  const missingMeasureIds = distinctIds - measuredIds;
  const zeroCount = validValues.filter((v) => v === 0).length;
  const sum = validValues.reduce((acc, v) => acc + v, 0);

  return {
    totalRows,
    delivery,
    missingIdRows: missingIdLines.length,
    missingIdLines,
    invalidValueRows,
    exactDuplicates,
    conflicts,
    distinctIds,
    measuredIds,
    missingMeasureIds,
    zeroCount,
    coverage: distinctIds > 0 ? measuredIds / distinctIds : null,
    observedMean: measuredIds > 0 ? sum / measuredIds : null,
    zeroImputedMean: distinctIds > 0 ? sum / distinctIds : null,
    cleanRows,
  };
}
