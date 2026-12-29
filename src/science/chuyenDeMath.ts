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

/* ---------- An ninh mạng: số học đồng dư, RSA nhỏ, Caesar ---------- */

/** Lũy thừa theo mô-đun bằng bình phương liên tiếp, dùng BigInt để không tràn số. */
export function powMod(base: number, exp: number, mod: number): number {
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  let r = 1n % m;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(r);
}

export function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}

/** Nghịch đảo của a theo mô-đun m bằng thuật toán Euclid mở rộng; null khi không tồn tại. */
export function modInverse(a: number, m: number): number | null {
  let [r0, r1, s0, s1] = [a % m, m, 1, 0];
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  return r0 === 1 ? ((s0 % m) + m) % m : null;
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

/** Khóa RSA đồ chơi từ hai số nguyên tố nhỏ và số mũ công khai e. */
export function rsaToy(p: number, q: number, e: number) {
  const n = p * q;
  const phi = (p - 1) * (q - 1);
  const d = gcd(e, phi) === 1 ? modInverse(e, phi) : null;
  return { n, phi, d };
}

/** Dịch các chữ cái A–Z đi k vị trí, giữ nguyên ký tự khác; chữ có dấu tiếng Việt được bỏ dấu trước. */
export function caesar(text: string, k: number): string {
  const shift = ((k % 26) + 26) % 26;
  return text
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .toUpperCase()
    .replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + shift) % 26) + 65));
}

/** Số lần xuất hiện của từng chữ A–Z. */
export function letterCounts(text: string): number[] {
  const counts = new Array<number>(26).fill(0);
  for (const c of caesar(text, 0)) {
    const i = c.charCodeAt(0) - 65;
    if (i >= 0 && i < 26) counts[i]!++;
  }
  return counts;
}

/** Chu kì con lắc đơn dao động nhỏ, $T=2\pi\sqrt{l/g}$, tính bằng giây. */
export function pendulumPeriod(length: number, g = 9.8): number {
  return 2 * Math.PI * Math.sqrt(length / g);
}

/** Tỉ lệ kiểu gen ở trạng thái cân bằng Hardy–Weinberg khi tần số alen A là p. */
export function hardyWeinberg(p: number): { AA: number; Aa: number; aa: number } {
  const q = 1 - p;
  return { AA: p * p, Aa: 2 * p * q, aa: q * q };
}

/** Phần hạt nhân còn lại sau thời gian t với chu kì bán rã T: $2^{-t/T}$. */
export function decayLeft(t: number, halfLife: number): number {
  return Math.pow(2, -t / halfLife);
}

/** Tần số allele lặn sau n thế hệ khi aa bị đào thải hoàn toàn: $q_n=q_0/(1+nq_0)$. */
export function recessiveAfter(q0: number, n: number): number {
  return q0 / (1 + n * q0);
}
