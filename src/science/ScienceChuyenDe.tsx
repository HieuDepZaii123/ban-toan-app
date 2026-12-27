import { useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { t } from "../lib/text.ts";
import type { ScienceId } from "./catalog.ts";
import { chuyenDeFor, type ChuyenDe } from "./chuyenDe.ts";
import { Graph, Slider, type Pt } from "./EconomicsMathLab.tsx";
import { Exercise } from "./ScienceExercise.tsx";

type Lang = "vi" | "en";

/** Chuyên đề mở rộng của một môn: giải thích, ứng dụng, kỹ năng, phòng thử và bài luyện. */
export function ScienceChuyenDe({ area, lang }: { area: ScienceId; lang: Lang }) {
  const items = chuyenDeFor(area);
  if (items.length === 0) return null;
  return (
    <section className="policy" aria-labelledby={`chuyen-de-${area}`}>
      <h2 id={`chuyen-de-${area}`}>{t(lang, "Chuyên đề mở rộng", "Extended topics")}</h2>
      {items.map((item) => <Topic key={item.id} item={item} lang={lang} />)}
    </section>
  );
}

function Topic({ item, lang }: { item: ChuyenDe; lang: Lang }) {
  const [vi, en] = item.title;
  return (
    <details>
      <summary><strong>{t(lang, vi, en)}</strong></summary>
      {(lang === "en" ? item.giaiThich.en : item.giaiThich.vi).map((text) => <p key={text}><MathText text={text} /></p>)}
      {item.lab === "portfolio" && <PortfolioLab lang={lang} />}
      {item.lab === "ledger" && <><LedgerFigure lang={lang} /><LedgerSandbox lang={lang} /></>}
      <p><b>{t(lang, "Ứng dụng thực tế:", "Real-life use:")}</b> {t(lang, ...item.ungDung)}</p>
      <p><b>{t(lang, "Kỹ năng rèn được:", "Skills you build:")}</b> <MathText text={t(lang, ...item.kyNang)} /></p>
      {item.luyen.map((drill, i) => (
        <Exercise key={drill.q} drill={drill} lang={lang} number={item.luyen.length > 1 ? i + 1 : undefined} />
      ))}
    </details>
  );
}

/* ---------- Danh mục hai tài sản ---------- */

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

function PortfolioLab({ lang }: { lang: Lang }) {
  const [w, setW] = useState(50);
  const [rho, setRho] = useState(0);
  const points: Pt[] = Array.from({ length: 101 }, (_, i) => {
    const p = portfolio(i / 100, rho);
    return [p.s, p.e];
  });
  const now = portfolio(w / 100, rho);
  const best = minVarianceWeight(rho);
  const low = portfolio(best, rho);
  const fmt = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "vi-VN", { maximumFractionDigits: 2 });
  return (
    <figure className="econ-figure">
      <Graph
        title={t(lang, "Rủi ro và lợi nhuận kỳ vọng của danh mục hai tài sản", "Risk and expected return of a two-asset portfolio")}
        xLabel={t(lang, "Rủi ro σ (%)", "Risk σ (%)")}
        yLabel={t(lang, "Lợi nhuận E (%)", "Return E (%)")}
        xDomain={[0, 22]} yDomain={[4, 14]} xTicks={[0, 5, 10, 15, 20]} yTicks={[4, 6, 8, 10, 12, 14]}
        curves={[{ points, color: "var(--accent)", label: t(lang, "mọi tỉ trọng", "all weights") }]}
        markers={[
          { x: now.s, y: now.e, color: "var(--clay)", label: t(lang, "đang chọn", "chosen") },
          { x: low.s, y: low.e, color: "var(--ok)", label: t(lang, "rủi ro nhỏ nhất", "least risk") },
        ]}
      />
      <Slider label={t(lang, "Tỉ trọng tài sản 1 (%)", "Weight of asset 1 (%)")} min={0} max={100} step={5} value={w} onChange={setW} />
      <Slider label={t(lang, "Hệ số tương quan ρ", "Correlation ρ")} min={-1} max={1} step={0.25} value={rho} onChange={setRho} />
      <output role="status">
        {t(lang,
          `Lợi nhuận kỳ vọng ${fmt(now.e)}%, rủi ro ${fmt(now.s)}%. Rủi ro nhỏ nhất ${fmt(low.s)}% khi tỉ trọng tài sản 1 là ${fmt(best * 100)}%.`,
          `Expected return ${fmt(now.e)}%, risk ${fmt(now.s)}%. Least risk ${fmt(low.s)}% at a ${fmt(best * 100)}% weight in asset 1.`)}
      </output>
      <figcaption>
        {t(lang,
          "Tài sản 1: lợi nhuận 12%, rủi ro 20%. Tài sản 2: lợi nhuận 6%, rủi ro 10%. Kéo ρ xuống thấp để thấy đường cong phình sang trái: đa dạng hóa làm giảm rủi ro. Phần đường cong phía trên điểm rủi ro nhỏ nhất là đường biên hiệu quả.",
          "Asset 1: return 12%, risk 20%. Asset 2: return 6%, risk 10%. Lower ρ to see the curve bulge left: diversification cuts risk. The part of the curve above the least-risk point is the efficient frontier.")}
      </figcaption>
    </figure>
  );
}

/* ---------- Sổ cái ---------- */

type Kind = "asset" | "liability" | "equity" | "revenue" | "expense";
type AccountId = "cash" | "inventory" | "payable" | "capital" | "revenue" | "cogs" | "rent";
export const ACCOUNTS: { id: AccountId; kind: Kind; vi: string; en: string }[] = [
  { id: "cash", kind: "asset", vi: "Tiền mặt", en: "Cash" },
  { id: "inventory", kind: "asset", vi: "Hàng tồn kho", en: "Inventory" },
  { id: "payable", kind: "liability", vi: "Phải trả người bán", en: "Payables" },
  { id: "capital", kind: "equity", vi: "Vốn chủ sở hữu", en: "Owner's equity" },
  { id: "revenue", kind: "revenue", vi: "Doanh thu", en: "Revenue" },
  { id: "cogs", kind: "expense", vi: "Giá vốn hàng bán", en: "Cost of goods sold" },
  { id: "rent", kind: "expense", vi: "Chi phí thuê", en: "Rent expense" },
];
export type Entry = { debit: AccountId; credit: AccountId; amount: number; vi: string; en: string };

const PRESETS: Entry[][] = [
  [{ debit: "cash", credit: "capital", amount: 50, vi: "Chủ góp vốn bằng tiền mặt", en: "Owner invests cash" }],
  [
    { debit: "inventory", credit: "cash", amount: 20, vi: "Mua hàng, trả tiền ngay", en: "Buy goods, pay now" },
    { debit: "inventory", credit: "payable", amount: 10, vi: "Mua hàng, còn nợ người bán", en: "Buy goods on credit" },
  ],
  [
    { debit: "cash", credit: "revenue", amount: 25, vi: "Bán hàng thu tiền", en: "Sell goods for cash" },
    { debit: "cogs", credit: "inventory", amount: 15, vi: "Ghi giá vốn của hàng đã bán", en: "Record cost of goods sold" },
  ],
  [{ debit: "rent", credit: "cash", amount: 5, vi: "Trả tiền thuê cửa hàng", en: "Pay shop rent" }],
  [{ debit: "payable", credit: "cash", amount: 10, vi: "Trả nợ người bán", en: "Pay the supplier" }],
];
const PRESET_LABELS: [string, string][] = [
  ["Góp vốn 50", "Invest 50"],
  ["Mua hàng 30", "Buy goods 30"],
  ["Bán hàng 25", "Sell goods 25"],
  ["Trả thuê 5", "Pay rent 5"],
  ["Trả nợ 10", "Repay 10"],
];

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
    else if (a.kind === "expense") sources -= b[a.id];
    else sources += b[a.id];
  }
  return { assets, sources };
}

const KEY = "ban-toan:ke-toan:so-cai";
function load(): Entry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(raw) && raw.every((e) => ACCOUNTS.some((a) => a.id === e?.debit) && ACCOUNTS.some((a) => a.id === e?.credit) && Number.isFinite(e?.amount) && e.amount > 0)) return raw;
  } catch { /* Bộ nhớ có thể không dùng được. */ }
  return [];
}

function LedgerFigure({ lang }: { lang: Lang }) {
  return (
    <figure className="econ-figure">
      <svg viewBox="0 0 400 190" width="100%" role="img" className="econ-svg"
        aria-label={t(lang, "Tài khoản chữ T của tiền mặt: bên Nợ ghi 50 và 25, bên Có ghi 20, số dư 55.", "Cash T-account: debits 50 and 25, credit 20, balance 55.")}>
        <text x="200" y="22" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">{t(lang, "Tiền mặt", "Cash")}</text>
        <line x1="60" y1="34" x2="340" y2="34" stroke="var(--ink)" strokeWidth="2.5" />
        <line x1="200" y1="34" x2="200" y2="150" stroke="var(--ink)" strokeWidth="2.5" />
        <text x="130" y="54" textAnchor="middle" fontSize="12" fill="var(--muted)">{t(lang, "Nợ (tăng)", "Debit (in)")}</text>
        <text x="270" y="54" textAnchor="middle" fontSize="12" fill="var(--muted)">{t(lang, "Có (giảm)", "Credit (out)")}</text>
        <text x="130" y="80" textAnchor="middle" fontSize="14" fill="var(--accent)">50 · {t(lang, "góp vốn", "capital")}</text>
        <text x="130" y="104" textAnchor="middle" fontSize="14" fill="var(--accent)">25 · {t(lang, "bán hàng", "sale")}</text>
        <text x="270" y="80" textAnchor="middle" fontSize="14" fill="var(--clay)">20 · {t(lang, "mua hàng", "purchase")}</text>
        <line x1="70" y1="124" x2="330" y2="124" stroke="var(--muted)" strokeDasharray="4 4" />
        <text x="130" y="144" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">{t(lang, "Số dư 55", "Balance 55")}</text>
        <text x="200" y="178" textAnchor="middle" fontSize="12" fill="var(--muted)">{t(lang, "Số dư = tổng Nợ − tổng Có = 75 − 20", "Balance = debits − credits = 75 − 20")}</text>
      </svg>
      <figcaption>{t(lang, "Tài khoản chữ T: tiền vào ghi bên trái, tiền ra ghi bên phải.", "A T-account: money in on the left, money out on the right.")}</figcaption>
    </figure>
  );
}

function LedgerSandbox({ lang }: { lang: Lang }) {
  const [entries, setEntries] = useState<Entry[]>(load);
  const [debit, setDebit] = useState<AccountId>("cash");
  const [credit, setCredit] = useState<AccountId>("capital");
  const [amount, setAmount] = useState(10);
  const save = (next: Entry[]) => {
    setEntries(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Giữ trong bộ nhớ tạm. */ }
  };
  const name = (id: AccountId) => { const a = ACCOUNTS.find((x) => x.id === id)!; return t(lang, a.vi, a.en); };
  const b = balances(entries);
  const eq = equation(entries);
  const valid = debit !== credit && Number.isFinite(amount) && amount > 0;
  return (
    <fieldset className="ledger">
      <legend>{t(lang, "Phòng thử sổ cái · triệu đồng", "Ledger sandbox · million VND")}</legend>
      <p>{t(lang, "Bấm một nghiệp vụ có sẵn hoặc tự ghi Nợ/Có. Sổ cái và phương trình kế toán cập nhật ngay.", "Tap a ready-made transaction or write your own debit and credit. The ledger and the accounting equation update at once.")}</p>
      <div className="read-switch">
        {PRESETS.map((group, i) => (
          <button key={i} type="button" onClick={() => save([...entries, ...group])}>{t(lang, ...PRESET_LABELS[i]!)}</button>
        ))}
      </div>
      <div className="ledger-form">
        <label>{t(lang, "Nợ", "Debit")}
          <select value={debit} onChange={(e) => setDebit(e.currentTarget.value as AccountId)}>
            {ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{t(lang, a.vi, a.en)}</option>)}
          </select>
        </label>
        <label>{t(lang, "Có", "Credit")}
          <select value={credit} onChange={(e) => setCredit(e.currentTarget.value as AccountId)}>
            {ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{t(lang, a.vi, a.en)}</option>)}
          </select>
        </label>
        <label>{t(lang, "Số tiền", "Amount")}
          <input type="number" min={1} max={1000} value={amount} onChange={(e) => setAmount(e.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" disabled={!valid}
          onClick={() => save([...entries, { debit, credit, amount, vi: "Bút toán tự ghi", en: "Your own entry" }])}>
          {t(lang, "Ghi sổ", "Post")}
        </button>
      </div>
      {debit === credit && <p>{t(lang, "Hai bên phải là hai tài khoản khác nhau.", "Debit and credit must be different accounts.")}</p>}
      {entries.length > 0 && (
        <ol className="ledger-journal">
          {entries.map((e, i) => (
            <li key={i}>{t(lang, e.vi, e.en)}: {t(lang, "Nợ", "Dr")} {name(e.debit)} {e.amount} / {t(lang, "Có", "Cr")} {name(e.credit)} {e.amount}</li>
          ))}
        </ol>
      )}
      <div className="ledger-grid">
        {ACCOUNTS.map((a) => {
          const dr = entries.filter((e) => e.debit === a.id).map((e) => e.amount);
          const cr = entries.filter((e) => e.credit === a.id).map((e) => e.amount);
          return (
            <div key={a.id} className="t-account" role="group" aria-label={t(lang, a.vi, a.en)}>
              <strong>{t(lang, a.vi, a.en)}</strong>
              <div className="t-cols">
                <div><small>{t(lang, "Nợ", "Dr")}</small>{dr.map((x, i) => <span key={i}>{x}</span>)}</div>
                <div><small>{t(lang, "Có", "Cr")}</small>{cr.map((x, i) => <span key={i}>{x}</span>)}</div>
              </div>
              <em>{t(lang, "Số dư", "Balance")} {b[a.id]}</em>
            </div>
          );
        })}
      </div>
      <output role="status">
        {t(lang,
          `Tài sản ${eq.assets} = Nợ phải trả và vốn chủ sở hữu ${eq.sources}. ${eq.assets === eq.sources ? "Sổ cân." : "Sổ chưa cân."}`,
          `Assets ${eq.assets} = liabilities and equity ${eq.sources}. ${eq.assets === eq.sources ? "The books balance." : "The books do not balance."}`)}
      </output>
      <div className="read-switch">
        <button type="button" disabled={entries.length === 0} onClick={() => save(entries.slice(0, -1))}>{t(lang, "Bỏ bút toán cuối", "Undo last entry")}</button>
        <button type="button" disabled={entries.length === 0} onClick={() => save([])}>{t(lang, "Xóa sổ", "Clear ledger")}</button>
      </div>
    </fieldset>
  );
}
