export type Bar = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export const header = "date,open,high,low,close,volume";
export const warmup = 20;
export const minRows = 120;
export const maxRows = 3000;

// Deterministic teaching examples. No quotes are fetched.
export function randomStream(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function demoBars(): Bar[] {
  const next = randomStream(2112);
  const bars: Bar[] = [];
  const cents = (price: number) => Math.round(100 * price) / 100;
  let previous = 100;
  const date = new Date("2024-01-01T00:00:00Z");
  while (bars.length < 380) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() === 0 || date.getUTCDay() === 6) continue;
    const i = bars.length;
    const drift = 0.0003 + 0.0025 * Math.sin(i / 16);
    const gap = i === 146 || i === 337 ? -0.055 : 0;
    const open = cents(previous * (1 + (next() - 0.5) * 0.012 + gap));
    const close = cents(open * (1 + drift + (next() - 0.5) * 0.034));
    const high = cents(Math.max(open, close) * (1 + next() * 0.009));
    const low = cents(Math.min(open, close) * (1 - next() * 0.009));
    const volume = 100000 + Math.floor(next() * 900000);
    bars.push({ date: date.toISOString().slice(0, 10), open, high, low, close, volume });
    previous = close;
  }
  return bars;
}

export type DataIssue = "header" | "count" | "fields" | "date" | "sequence" | "prices" | "volume" | "size" | "read";
type Parsed = { bars: Bar[] } | { issue: DataIssue; line?: number };

// Restrict the format to a single numeric instrument. Never guess column mappings,
// impute missing days or silently sort records and discard duplicates.
export function parseSeries(csv: string): Parsed {
  if (csv.length > 500_000) return { issue: "size" };
  const lines = csv.replace(/^\uFEFF/, "").trimEnd().split(/\r?\n/);
  if (lines[0]?.trim() !== header) return { issue: "header", line: 1 };
  if (lines.length - 1 < minRows || lines.length - 1 > maxRows) return { issue: "count" };
  const bars: Bar[] = [];
  for (let i = 1; i < lines.length; i++) {
    const fields = lines[i]!.split(",").map(value => value.trim());
    const line = i + 1;
    if (fields.length !== 6) return { issue: "fields", line };
    const date = fields[0]!;
    const stamp = Date.parse(date + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000") || !Number.isFinite(stamp) ||
        new Date(stamp).toISOString().slice(0, 10) !== date) return { issue: "date", line };
    if (bars.length && bars[bars.length - 1]!.date >= date) return { issue: "sequence", line };
    const prices = fields.slice(1, 5);
    if (!prices.every(s => /^\d+(?:\.\d{1,6})?$/.test(s) && Number(s) >= 0.01 && Number(s) <= 1e8))
      return { issue: "prices", line };
    const [open, high, low, close] = prices.map(Number) as [number, number, number, number];
    if (high < Math.max(open, close) || low > Math.min(open, close)) return { issue: "prices", line };
    const volume = Number(fields[5]);
    if (!/^\d+$/.test(fields[5]!) || !Number.isSafeInteger(volume) || volume <= 0) return { issue: "volume", line };
    bars.push({ date, open, high, low, close, volume });
  }
  return { bars };
}

export function serializeBars(bars: Bar[]) {
  return [header, ...bars.map(b => [b.date, b.open, b.high, b.low, b.close, b.volume].join(","))].join("\n") + "\n";
}

export type Segment = "development" | "validation" | "test";
export function splitSeries(length: number) {
  if (!Number.isInteger(length) || length < minRows || length > maxRows) throw new RangeError("row count");
  const available = length - warmup;
  const validation = warmup + Math.floor(available * 0.6);
  const test = warmup + Math.floor(available * 0.8);
  return {
    development: { start: warmup, end: validation },
    validation: { start: validation, end: test },
    test: { start: test, end: length },
  };
}
