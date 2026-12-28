/** Amounts in thousands of VND. All time inputs are whole minutes. */
export const fairDefaults = {
  sales: 30, gifts: 3, mixed: true, sewing: 4, packing: 2,
  minutes: 120, price: 45, bookPrice: 60,
};
export type FairInputs = typeof fairDefaults;

/** Each row uses a 100 cm width. A cut piece includes its seam allowance. */
export function fabricRows(mixed: boolean) {
  return (mixed ? [30, 20, 20] : [30, 30]).map(height => {
    const width = height === 30 ? 20 : 30;
    return { width, height, count: Math.floor(100 / width) };
  });
}

export function fairPlan(input: FairInputs) {
  const { sales, gifts, mixed, sewing, packing, minutes, price, bookPrice } = input;
  if (![sales, gifts, sewing, packing, minutes, price, bookPrice].every(Number.isSafeInteger)
      || sales < 1 || gifts < 0 || sewing < 1 || packing < 1 || minutes < 0 || price < 0 || bookPrice < 1) {
    throw new RangeError("Invalid book fair inputs");
  }
  const n = sales + gifts;
  const perItem = 10 * n;
  const screen = 180 + 4 * n;
  const printing = Math.min(perItem, screen);
  const capacity = fabricRows(mixed).reduce((sum, row) => sum + row.count, 0);
  const sheets = Math.ceil(n / capacity);
  const fabric = sheets * 80;
  const labour = n * 12;
  const stall = 150;
  const total = printing + fabric + labour + stall;
  const revenue = sales * price;
  const balance = revenue - total;
  const books = Math.max(0, Math.floor(balance / bookPrice));
  const remainder = balance < 0 ? 0 : balance - books * bookPrice;
  // One sewer and one packer working concurrently, one item per station.
  const first = sewing + packing;
  const cadence = Math.max(sewing, packing);
  const finish = first + (n - 1) * cadence;
  const ready = minutes < first ? 0 : Math.min(n, 1 + Math.floor((minutes - first) / cadence));
  return {
    n, perItem, screen, printing, capacity, sheets, fabric, labour, stall, total, revenue,
    balance, books, remainder, first, cadence, finish, ready,
  };
}
