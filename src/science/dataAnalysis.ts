// Use fixed-point units for exact comparisons with the IQR fences.
const unit = 10000;
function middle(x: number[]) {
  const k = Math.floor(x.length / 2);
  return x.length % 2 ? x[k]! : (x[k - 1]! + x[k]!) / 2;
}

function summary(sorted: number[]) {
  const n = sorted.length;
  const sum = sorted.reduce((a,b) => a + b, 0);
  const mean = sum / n;
  const variance = sorted.reduce((a,b) => a + (b - mean) ** 2, 0) / n;
  return { n, sum: sum / unit, mean: mean / unit, median: middle(sorted) / unit,
    sd: Math.sqrt(variance) / unit };
}

export function analyseColumn(raw: string, csv: boolean) {
  // Trailing separators end the last field; they do not add an empty value.
  const trimmed = raw.trim().replace(csv ? /[,;\s]+$/ : /[;\s]+$/, "");
  if (!trimmed) return { error: "small" } as const;
  const tokens = trimmed.split(csv ? /\s*[,;]\s*|\s+/ : /\s*;\s*|\s+/);
  if (tokens.length > 1000) return { error: "limit" } as const;
  const values: number[] = [];
  for (const token of tokens) {
    // A decimal comma needs a digit after it; otherwise "1, 2" would turn
    // comma-separated input into trailing dots and silently change its meaning.
    const text = (csv ? token : token.replace(/,(?=\d)/, ".")).replace(/^\u2212/, "-");
    if (!/^[+-]?(?:\d+(?:\.\d{0,4})?|\.\d{1,4})$/.test(text) || Math.abs(Number(text)) > 1e8)
      return { error: "invalid", index: values.length + 1 } as const;
    values.push(Math.round(Number(text) * unit));
  }
  const n = values.length;
  if (n < 4) return { error: "small" } as const;
  const sorted = [...values].sort((a,b) => a - b);
  const q1 = middle(sorted.slice(0, Math.floor(n / 2)));
  const q3 = middle(sorted.slice(Math.ceil(n / 2)));
  const pad = 1.5 * (q3 - q1);
  const inside = (x: number) => x >= q1 - pad && x <= q3 + pad;
  const kept = sorted.filter(inside);
  const flagged = values.flatMap((x,i) => inside(x) ? [] : [{ index: i + 1, value: x / unit }]);
  return {
    all: summary(sorted), clean: summary(kept), flagged,
    min: sorted[0]! / unit, max: sorted[n-1]! / unit,
    left: kept[0]! / unit, right: kept[kept.length-1]! / unit,
    q1: q1 / unit, q3: q3 / unit, iqr: (q3 - q1) / unit,
    low: (q1 - pad) / unit, high: (q3 + pad) / unit,
  };
}
