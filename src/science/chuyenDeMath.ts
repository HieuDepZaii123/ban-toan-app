/** Phép tính cho phòng thử danh mục và sổ cái của chuyên đề mở rộng. */

const A1 = { e: 12, s: 20 };
const A2 = { e: 6, s: 10 };

export function portfolio(w: number, rho: number): { e: number; s: number } {
  const e = w * A1.e + (1 - w) * A2.e;
  const v = w * w * A1.s ** 2 + (1 - w) ** 2 * A2.s ** 2 + 2 * w * (1 - w) * rho * A1.s * A2.s;
  return { e, s: Math.sqrt(Math.max(0, v)) };
}

/** Tỉ trọng tài sản 1 cho phương sai nhỏ nhất, giới hạn trong [0; 1]. */
export function minVarianceWeight(rho: number): number {
  const c = rho * A1.s * A2.s;
  const denom = A1.s ** 2 + A2.s ** 2 - 2 * c;
  if (denom <= 0) return 0;
  return Math.min(1, Math.max(0, (A2.s ** 2 - c) / denom));
}

type Kind = "asset" | "contra" | "liability" | "equity" | "revenue" | "expense";
export type AccountId =
  | "cash" | "receivable" | "allowance" | "inventory" | "fixed" | "accDep"
  | "payable" | "loan" | "capital" | "revenue" | "cogs" | "rent" | "depExp" | "badDebt";
/** Tài khoản của phòng thử. "contra" là tài khoản điều chỉnh giảm tài sản (dự phòng, hao mòn lũy kế). */
export const ACCOUNTS: { id: AccountId; kind: Kind; vi: string; en: string }[] = [
  { id: "cash", kind: "asset", vi: "Tiền mặt", en: "Cash" },
  { id: "receivable", kind: "asset", vi: "Phải thu khách hàng", en: "Receivables" },
  { id: "allowance", kind: "contra", vi: "Dự phòng phải thu khó đòi", en: "Allowance for doubtful accounts" },
  { id: "inventory", kind: "asset", vi: "Hàng tồn kho", en: "Inventory" },
  { id: "fixed", kind: "asset", vi: "Tài sản cố định (nguyên giá)", en: "Fixed assets (cost)" },
  { id: "accDep", kind: "contra", vi: "Hao mòn lũy kế", en: "Accumulated depreciation" },
  { id: "payable", kind: "liability", vi: "Phải trả người bán", en: "Payables" },
  { id: "loan", kind: "liability", vi: "Vay ngân hàng", en: "Bank loan" },
  { id: "capital", kind: "equity", vi: "Vốn chủ sở hữu", en: "Owner's equity" },
  { id: "revenue", kind: "revenue", vi: "Doanh thu", en: "Revenue" },
  { id: "cogs", kind: "expense", vi: "Giá vốn hàng bán", en: "Cost of goods sold" },
  { id: "rent", kind: "expense", vi: "Chi phí thuê", en: "Rent expense" },
  { id: "depExp", kind: "expense", vi: "Chi phí khấu hao", en: "Depreciation expense" },
  { id: "badDebt", kind: "expense", vi: "Chi phí dự phòng nợ xấu", en: "Bad debt expense" },
];
export type Entry = { debit: AccountId; credit: AccountId; amount: number; vi: string; en: string };

const debitNormal = (kind: Kind) => kind === "asset" || kind === "expense";

export function balances(entries: Entry[]): Record<AccountId, number> {
  const out = Object.fromEntries(ACCOUNTS.map((a) => [a.id, 0])) as Record<AccountId, number>;
  for (const e of entries) {
    const d = ACCOUNTS.find((a) => a.id === e.debit)!;
    const c = ACCOUNTS.find((a) => a.id === e.credit)!;
    out[d.id] += debitNormal(d.kind) ? e.amount : -e.amount;
    out[c.id] += debitNormal(c.kind) ? -e.amount : e.amount;
  }
  return out;
}

/** Hai vế của phương trình kế toán: tài sản và nợ phải trả cộng vốn chủ sở hữu (đã gồm lãi lỗ). */
export function equation(entries: Entry[]): { assets: number; sources: number } {
  const b = balances(entries);
  let assets = 0;
  let sources = 0;
  for (const a of ACCOUNTS) {
    if (a.kind === "asset") assets += b[a.id];
    else if (a.kind === "contra") assets -= b[a.id];
    else if (a.kind === "expense") sources -= b[a.id];
    else sources += b[a.id];
  }
  return { assets, sources };
}


/** Báo cáo rút từ sổ: kết quả kinh doanh và bảng cân đối thu gọn. */
export function statements(entries: Entry[]) {
  const b = balances(entries);
  const revenue = b.revenue;
  const expenses = b.cogs + b.rent + b.depExp + b.badDebt;
  const profit = revenue - expenses;
  const current = b.cash + (b.receivable - b.allowance) + b.inventory;
  const nonCurrent = b.fixed - b.accDep;
  const liabilities = b.payable + b.loan;
  const equity = b.capital + profit;
  return { revenue, expenses, profit, current, nonCurrent, assets: current + nonCurrent, liabilities, equity };
}
