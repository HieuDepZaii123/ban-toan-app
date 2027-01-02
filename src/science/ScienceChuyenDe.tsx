import { useReading } from "../content/i18n/useReading.ts";
import { useEffect, useRef, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { t } from "../lib/text.ts";
import type { ScienceId } from "./catalog.ts";
import { chuyenDeFor, type ChuyenDe } from "./chuyenDe.ts";
import { Graph, Slider, type Pt } from "./EconomicsMathLab.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import { ACCOUNTS, balances, caesar, decayLeft, equation, hardyWeinberg, isPrime, letterCounts, minVarianceWeight, pendulumPeriod, portfolio, powMod, recessiveAfter, rsaToy, statements, type AccountId, type Entry } from "./chuyenDeMath.ts";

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
  const ai = item.id === "web-generative-ai";
  const { translate, language } = useReading(ai ? "generativeAI" : "");
  const localized: ChuyenDe = ai && (language === "fr" || language === "ja") ? {
    ...item,
    title: [item.title[0], translate(item.title[1])],
    giaiThich: { ...item.giaiThich, en: item.giaiThich.en.map(translate) },
    ungDung: [item.ungDung[0], translate(item.ungDung[1])],
    kyNang: [item.kyNang[0], translate(item.kyNang[1])],
    luyen: item.luyen.map(d => ({ ...d, qEn: translate(d.qEn), answerEn: translate(d.answerEn), stepsEn: d.stepsEn.map(translate) })),
  } : item;
  const [vi, en] = localized.title;
  // Chỉ dựng nội dung khi mở, để trang nhẹ và các bài luyện, ô trạng thái không trùng với phần bài chính.
  const [open, setOpen] = useState(false);
  const id = ai || item.id.startsWith("fake-") ? item.id : undefined;
  const box = useRef<HTMLDetailsElement>(null);
  // Đến bằng liên kết #id thì mở sẵn và cuộn tới. Cuộn lại vài lần vì công cụ tải chậm phía trên làm trang dịch xuống.
  useEffect(() => {
    if (!id) return;
    let timers: number[] = [];
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const show = () => {
      stop();
      if (window.location.hash !== `#${id}` || !box.current) return;
      box.current.open = true;
      setOpen(true);
      timers = [0, 400, 1200, 2500].map(ms => window.setTimeout(() => box.current?.scrollIntoView?.({ block: "start" }), ms));
    };
    // Người đọc đã tự cuộn thì thôi, không kéo họ về.
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"];
    inputs.forEach(name => window.addEventListener(name, stop, { passive: true }));
    window.addEventListener("hashchange", show);
    show();
    return () => {
      stop();
      inputs.forEach(name => window.removeEventListener(name, stop));
      window.removeEventListener("hashchange", show);
    };
  }, [id]);
  return (
    <details ref={box} id={id} className="chuyen-de" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary><strong>{t(lang, vi, en)}</strong></summary>
      {open && <TopicBody item={localized} lang={lang} />}
    </details>
  );
}

function TopicBody({ item, lang }: { item: ChuyenDe; lang: Lang }) {
  return (
    <>
      {(lang === "en" ? item.giaiThich.en : item.giaiThich.vi).map((text) => <p key={text}><MathText text={text} /></p>)}
      {item.lab === "portfolio" && <PortfolioLab lang={lang} />}
      {item.lab === "ledger" && <><LedgerFigure lang={lang} /><LedgerSandbox lang={lang} /></>}
      {item.lab === "rsa" && <RsaLab lang={lang} />}
      {item.lab === "caesar" && <CaesarLab lang={lang} />}
      {item.lab === "pendulum" && <PendulumLab lang={lang} />}
      {item.lab === "hardy" && <HardyLab lang={lang} />}
      {item.lab === "decay" && <DecayLab lang={lang} />}
      {item.lab === "selection" && <SelectionLab lang={lang} />}
      <p><b>{t(lang, "Ứng dụng thực tế:", "Real-life use:")}</b> {t(lang, ...item.ungDung)}</p>
      <p><b>{t(lang, "Kỹ năng rèn được:", "Skills you build:")}</b> <MathText text={t(lang, ...item.kyNang)} /></p>
      {item.phanBien && (
        <section aria-label={t(lang, "Góc nhìn phản biện", "Another view")}>
          <p><b>{t(lang, "Góc nhìn phản biện:", "Another view:")}</b></p>
          {(lang === "en" ? item.phanBien.en : item.phanBien.vi).map((text) => <p key={text}><MathText text={text} /></p>)}
        </section>
      )}
      {item.nguon && (
        <section aria-label={t(lang, "Nguồn", "Sources")}>
          <p><b>{t(lang, "Nguồn:", "Sources:")}</b></p>
          <ul>
            {item.nguon.map((src) => <li key={src.url + src.label}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>)}
          </ul>
        </section>
      )}
      {item.luyen.map((drill, i) => (
        <Exercise key={drill.q} drill={drill} lang={lang} number={item.luyen.length > 1 ? i + 1 : undefined} />
      ))}
    </>
  );
}

/* ---------- Danh mục hai tài sản ---------- */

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
  [{ debit: "cash", credit: "loan", amount: 30, vi: "Vay ngân hàng nhận tiền mặt", en: "Borrow cash from the bank" }],
  [{ debit: "fixed", credit: "cash", amount: 60, vi: "Mua máy dùng 5 năm, trả tiền ngay", en: "Buy a machine with a 5-year life for cash" }],
  [{ debit: "depExp", credit: "accDep", amount: 12, vi: "Khấu hao máy một năm: 60 chia 5", en: "One year of depreciation: 60 over 5" }],
  [{ debit: "receivable", credit: "revenue", amount: 40, vi: "Làm dịch vụ, khách trả sau", en: "Do a job on credit" }],
  [{ debit: "badDebt", credit: "allowance", amount: 4, vi: "Lập dự phòng 10% phải thu", en: "Set up a 10% allowance" }],
  [{ debit: "allowance", credit: "receivable", amount: 3, vi: "Xóa sổ khoản không thu được", en: "Write off an amount that will not be paid" }],
  [{ debit: "cash", credit: "receivable", amount: 20, vi: "Thu tiền khách nợ", en: "Collect from customers" }],
];
const PRESET_LABELS: [string, string][] = [
  ["Góp vốn 50", "Invest 50"],
  ["Mua hàng 30", "Buy goods 30"],
  ["Bán hàng 25", "Sell goods 25"],
  ["Trả thuê 5", "Pay rent 5"],
  ["Trả nợ 10", "Repay 10"],
  ["Vay 30", "Borrow 30"],
  ["Mua máy 60", "Buy machine 60"],
  ["Khấu hao 12", "Depreciate 12"],
  ["Bán chịu 40", "Sell on credit 40"],
  ["Lập dự phòng 4", "Allowance 4"],
  ["Xóa sổ nợ 3", "Write off 3"],
  ["Thu nợ 20", "Collect 20"],
];
/** Năm nghiệp vụ đầu là phần cơ bản; phần sau thêm vay, khấu hao, bán chịu và nợ xấu. */
const BASIC_COUNT = 5;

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
      {[[0, BASIC_COUNT], [BASIC_COUNT, PRESETS.length]].map(([from, to], row) => (
        <div key={row} className="read-switch" role="group"
          aria-label={row === 0 ? t(lang, "Nghiệp vụ cơ bản", "Basic transactions") : t(lang, "Vay, khấu hao, bán chịu và nợ xấu", "Loans, depreciation, credit sales and bad debts")}>
          <small>{row === 0 ? t(lang, "Cơ bản:", "Basics:") : t(lang, "Mở rộng:", "More:")}</small>
          {PRESETS.slice(from, to).map((group, i) => (
            <button key={from! + i} type="button" onClick={() => save([...entries, ...group])}>{t(lang, ...PRESET_LABELS[from! + i]!)}</button>
          ))}
        </div>
      ))}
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
      <LedgerReport entries={entries} lang={lang} />
      <div className="read-switch">
        <button type="button" disabled={entries.length === 0} onClick={() => save(entries.slice(0, -1))}>{t(lang, "Bỏ bút toán cuối", "Undo last entry")}</button>
        <button type="button" disabled={entries.length === 0} onClick={() => save([])}>{t(lang, "Xóa sổ", "Clear ledger")}</button>
      </div>
    </fieldset>
  );
}

/** Kết quả kinh doanh và bảng cân đối thu gọn, tính lại sau mỗi bút toán. */
function LedgerReport({ entries, lang }: { entries: Entry[]; lang: Lang }) {
  const r = statements(entries);
  const row = (vi: string, en: string, value: number, strong = false) => (
    <li className={strong ? "ledger-total" : undefined}><span>{t(lang, vi, en)}</span><span>{value}</span></li>
  );
  return (
    <div className="ledger-report">
      <section aria-label={t(lang, "Kết quả kinh doanh", "Income statement")}>
        <strong>{t(lang, "Kết quả kinh doanh", "Income statement")}</strong>
        <ul>
          {row("Doanh thu", "Revenue", r.revenue)}
          {row("Chi phí", "Expenses", r.expenses)}
          {row("Lợi nhuận", "Profit", r.profit, true)}
        </ul>
      </section>
      <section aria-label={t(lang, "Bảng cân đối kế toán", "Balance sheet")}>
        <strong>{t(lang, "Bảng cân đối kế toán", "Balance sheet")}</strong>
        <ul>
          {row("Tài sản ngắn hạn", "Current assets", r.current)}
          {row("Tài sản dài hạn (giá trị còn lại)", "Non-current assets (book value)", r.nonCurrent)}
          {row("Tổng tài sản", "Total assets", r.assets, true)}
          {row("Nợ phải trả", "Liabilities", r.liabilities)}
          {row("Vốn chủ sở hữu (gồm lợi nhuận)", "Equity (with profit)", r.equity)}
          {row("Tổng nguồn vốn", "Total sources", r.liabilities + r.equity, true)}
        </ul>
      </section>
    </div>
  );
}

/* ---------- RSA với số nhỏ ---------- */

const SMALL_PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
const EXPONENTS = [3, 5, 7, 11, 13, 17];

function RsaLab({ lang }: { lang: Lang }) {
  const [p, setP] = useState(5);
  const [q, setQ] = useState(11);
  const [e, setE] = useState(7);
  const [m, setM] = useState(2);
  const { n, phi, d } = rsaToy(p, q, e);
  const msg = Math.min(m, n - 1);
  const c = powMod(msg, e, n);
  const back = d === null ? null : powMod(c, d, n);
  const pick = (label: string, value: number, options: number[], set: (v: number) => void) => (
    <label>{label}
      <select aria-label={label} value={value} onChange={(ev) => set(Number(ev.currentTarget.value))}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <fieldset className="ledger">
      <legend>{t(lang, "Phòng thử RSA với số nhỏ", "Small-number RSA lab")}</legend>
      <p>{t(lang, "Chọn hai số nguyên tố và số mũ công khai e, rồi chọn tin nhắn m (một số nhỏ hơn n). Phòng thử tính khóa bí mật, mã hóa rồi giải mã.", "Pick two primes and a public exponent e, then a message m (a number below n). The lab finds the private key, encrypts and decrypts.")}</p>
      <div className="ledger-form crypto-form">
        {pick("p", p, SMALL_PRIMES.filter((x) => isPrime(x) && x !== q), setP)}
        {pick("q", q, SMALL_PRIMES.filter((x) => isPrime(x) && x !== p), setQ)}
        {pick("e", e, EXPONENTS, setE)}
      </div>
      <Slider label={t(lang, "Tin nhắn m", "Message m")} min={0} max={n - 1} step={1} value={msg} onChange={setM} />
      <div className="ledger-report">
        <section aria-label={t(lang, "Khóa", "Keys")}>
          <strong>{t(lang, "Khóa", "Keys")}</strong>
          <ul>
            <li><span>n = p · q</span><span>{n}</span></li>
            <li><span>φ = (p − 1)(q − 1)</span><span>{phi}</span></li>
            <li><span>{t(lang, "Khóa công khai", "Public key")}</span><span>({n}, {e})</span></li>
            <li className="ledger-total"><span>{t(lang, "Khóa bí mật d", "Private key d")}</span><span>{d ?? "—"}</span></li>
          </ul>
        </section>
        <section aria-label={t(lang, "Gửi tin", "Sending")}>
          <strong>{t(lang, "Gửi tin", "Sending")}</strong>
          <ul>
            <li><span>{t(lang, "Tin nhắn m", "Message m")}</span><span>{msg}</span></li>
            <li><span>c = m<sup>{e}</sup> mod {n}</span><span>{c}</span></li>
            <li className="ledger-total"><span>c<sup>d</sup> mod {n}</span><span>{back ?? "—"}</span></li>
          </ul>
        </section>
      </div>
      <output role="status">
        {d === null
          ? t(lang, `e = ${e} có ước chung với φ = ${phi}, nên không có khóa bí mật. Chọn e khác.`, `e = ${e} shares a factor with φ = ${phi}, so there is no private key. Pick another e.`)
          : t(lang, `e · d = ${e * d} = ${Math.floor((e * d) / phi)} · ${phi} + 1. Giải mã ra ${back}, đúng tin ${msg}.`, `e · d = ${e * d} = ${Math.floor((e * d) / phi)} · ${phi} + 1. Decryption gives ${back}, the message ${msg}.`)}
      </output>
    </fieldset>
  );
}

/* ---------- Mật mã Caesar và phân tích tần suất ---------- */

const SAMPLE = "MEET ME AT THE TREE NEAR THE GREEN GATE AT SEVEN";

function CaesarLab({ lang }: { lang: Lang }) {
  const [text, setText] = useState(SAMPLE);
  const [k, setK] = useState(3);
  const coded = caesar(text, k);
  const counts = letterCounts(coded);
  const top = Math.max(...counts);
  const most = counts.indexOf(top);
  const guess = (most - 4 + 26) % 26;
  const W = 400, H = 170, base = 140, bar = W / 26;
  const letter = (i: number) => String.fromCharCode(65 + i);
  return (
    <fieldset className="ledger">
      <legend>{t(lang, "Phòng thử mật mã Caesar", "Caesar cipher lab")}</legend>
      <label className="econ-slider">{t(lang, "Bản rõ (chữ tiếng Anh cho tần suất đúng hơn)", "Plaintext (English words give truer frequencies)")}
        <input type="text" className="crypto-text" value={text} maxLength={200} onChange={(ev) => setText(ev.currentTarget.value)} />
      </label>
      <Slider label={t(lang, "Khóa k", "Key k")} min={0} max={25} step={1} value={k} onChange={setK} />
      <p><b>{t(lang, "Bản mã:", "Ciphertext:")}</b> <code style={{ overflowWrap: "anywhere" }}>{coded || "—"}</code></p>
      <figure className="econ-figure">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" className="econ-svg"
          aria-label={t(lang, `Biểu đồ tần suất chữ của bản mã. Chữ gặp nhiều nhất là ${letter(most)}.`, `Letter frequency chart of the ciphertext. The most common letter is ${letter(most)}.`)}>
          <line x1="0" y1={base} x2={W} y2={base} stroke="var(--muted)" />
          {top > 0 && counts.map((v, i) => {
            const h = (v / top) * 110;
            return <rect key={i} x={i * bar + 2} y={base - h} width={bar - 4} height={h} rx="2"
              fill={i === most ? "var(--clay)" : "var(--accent)"} />;
          })}
          {counts.map((_, i) => (
            <text key={i} x={i * bar + bar / 2} y={base + 16} textAnchor="middle" fontSize="11"
              fontWeight={i === most ? 700 : 400} fill={i === most ? "var(--clay)" : "var(--muted)"}>{letter(i)}</text>
          ))}
        </svg>
        <figcaption>
          {t(lang,
            "Cột đậm là chữ gặp nhiều nhất trong bản mã. Trong tiếng Anh, chữ hay gặp nhất là E, nên khóa đoán được là khoảng cách từ E đến cột đậm.",
            "The highlighted bar is the most common ciphertext letter. In English the most common letter is E, so the guessed key is the distance from E to that bar.")}
        </figcaption>
      </figure>
      <output role="status">
        {top === 0
          ? t(lang, "Gõ vài chữ để thấy biểu đồ.", "Type some letters to see the chart.")
          : t(lang,
            `Chữ gặp nhiều nhất là ${letter(most)}, nên đoán k = ${guess}. ${guess === k ? "Đoán đúng." : `Khóa thật là ${k}: văn bản ngắn có thể làm sai thống kê.`}`,
            `The most common letter is ${letter(most)}, so the guess is k = ${guess}. ${guess === k ? "The guess is right." : `The real key is ${k}: short texts can mislead the statistics.`}`)}
      </output>
    </fieldset>
  );
}

/* ---------- Con lắc đơn ---------- */

function PendulumLab({ lang }: { lang: Lang }) {
  const [l, setL] = useState(1);
  const points: Pt[] = Array.from({ length: 81 }, (_, i) => {
    const x = (i / 80) * 2;
    return [x, pendulumPeriod(x)];
  });
  const T = pendulumPeriod(l);
  const quarter = pendulumPeriod(l / 4);
  const fmt = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "vi-VN", { maximumFractionDigits: 2 });
  return (
    <figure className="econ-figure">
      <Graph
        title={t(lang, "Chu kì con lắc đơn theo chiều dài dây, g = 9,8 m/s²", "Pendulum period against string length, g = 9.8 m/s²")}
        xLabel={t(lang, "Chiều dài l (m)", "Length l (m)")}
        yLabel={t(lang, "Chu kì T (s)", "Period T (s)")}
        xDomain={[0, 2]} yDomain={[0, 3]} xTicks={[0, 0.5, 1, 1.5, 2]} yTicks={[0, 1, 2, 3]}
        curves={[{ points, color: "var(--accent)", label: "T = 2π√(l/g)" }]}
        markers={[
          { x: l, y: T, color: "var(--clay)", label: t(lang, "dây đang chọn", "chosen length") },
          { x: l / 4, y: quarter, color: "var(--ok)", label: t(lang, "một phần tư dây", "quarter length") },
        ]}
      />
      <Slider label={t(lang, "Chiều dài dây l (m)", "String length l (m)")} min={0.1} max={2} step={0.05} value={l} onChange={setL} />
      <output role="status">
        {t(lang,
          `Dây ${fmt(l)} m dao động với chu kì ${fmt(T)} s. Dây ${fmt(l / 4)} m có chu kì ${fmt(quarter)} s, đúng một nửa.`,
          `A ${fmt(l)} m string swings with period ${fmt(T)} s. A ${fmt(l / 4)} m string has period ${fmt(quarter)} s, exactly half.`)}
      </output>
      <figcaption>
        {t(lang,
          "Đường cong là căn bậc hai: chu kì tăng chậm dần khi dây dài ra. Khối lượng quả nặng không có trong công thức, nên đổi quả nặng không làm đồng hồ chạy nhanh hay chậm.",
          "The curve is a square root: the period grows more and more slowly as the string lengthens. The bob's mass is not in the formula, so changing the bob does not make a clock run fast or slow.")}
      </figcaption>
    </figure>
  );
}

/* ---------- Hardy–Weinberg ---------- */

function HardyLab({ lang }: { lang: Lang }) {
  const [p, setP] = useState(0.6);
  const curve = (pick: (x: ReturnType<typeof hardyWeinberg>) => number): Pt[] =>
    Array.from({ length: 51 }, (_, i) => [i / 50, pick(hardyWeinberg(i / 50))]);
  const now = hardyWeinberg(p);
  const pct = (x: number) => (x * 100).toLocaleString(lang === "en" ? "en-US" : "vi-VN", { maximumFractionDigits: 1 }) + "%";
  return (
    <figure className="econ-figure">
      <Graph
        title={t(lang, "Tỉ lệ kiểu gen AA, Aa, aa theo tần số alen p ở trạng thái cân bằng", "Equilibrium shares of AA, Aa and aa against allele frequency p")}
        xLabel={t(lang, "Tần số alen A (p)", "Frequency of A (p)")}
        yLabel={t(lang, "Tỉ lệ", "Share")}
        xDomain={[0, 1]} yDomain={[0, 1]} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={[0, 0.25, 0.5, 0.75, 1]}
        curves={[
          { points: curve((x) => x.AA), color: "var(--accent)", label: "AA = p²" },
          { points: curve((x) => x.Aa), color: "var(--clay)", label: "Aa = 2pq" },
          { points: curve((x) => x.aa), color: "var(--ok)", label: "aa = q²", dashed: true },
        ]}
        markers={[
          { x: p, y: now.AA, color: "var(--accent)" },
          { x: p, y: now.Aa, color: "var(--clay)" },
          { x: p, y: now.aa, color: "var(--ok)" },
        ]}
      />
      <Slider label={t(lang, "Tần số alen A (p)", "Frequency of A (p)")} min={0} max={1} step={0.05} value={p} onChange={setP} />
      <output role="status">
        {t(lang,
          `Với p = ${pct(p)} và q = ${pct(1 - p)}: AA ${pct(now.AA)}, Aa ${pct(now.Aa)}, aa ${pct(now.aa)}.`,
          `With p = ${pct(p)} and q = ${pct(1 - p)}: AA ${pct(now.AA)}, Aa ${pct(now.Aa)}, aa ${pct(now.aa)}.`)}
      </output>
      <figcaption>
        {t(lang,
          "Kéo p lên gần 1 để alen a hiếm đi: tỉ lệ aa giảm rất nhanh nhưng tỉ lệ người mang gen Aa giảm chậm hơn nhiều. Tỉ lệ dị hợp lớn nhất là 50% khi p = q = 0,5.",
          "Push p close to 1 so allele a becomes rare: aa falls very fast while the carrier share Aa falls much more slowly. The heterozygote share peaks at 50% when p = q = 0.5.")}
      </figcaption>
    </figure>
  );
}

/* ---------- Phóng xạ ---------- */

function DecayLab({ lang }: { lang: Lang }) {
  const [T, setT] = useState(8);
  const span = 40;
  const points: Pt[] = Array.from({ length: 81 }, (_, i) => {
    const t = (i / 80) * span;
    return [t, decayLeft(t, T) * 100];
  });
  const marks = [1, 2, 3].map((k) => ({ x: k * T, y: 100 / 2 ** k, color: "var(--clay)" })).filter((m) => m.x <= span);
  const fmt = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "vi-VN", { maximumFractionDigits: 1 });
  return (
    <figure className="econ-figure">
      <Graph
        title={t(lang, "Phần trăm hạt nhân còn lại theo thời gian", "Percentage of nuclei left over time")}
        xLabel={t(lang, "Thời gian (ngày)", "Time (days)")}
        yLabel={t(lang, "Còn lại (%)", "Left (%)")}
        xDomain={[0, span]} yDomain={[0, 100]} xTicks={[0, 10, 20, 30, 40]} yTicks={[0, 25, 50, 75, 100]}
        curves={[{ points, color: "var(--accent)", label: "N/N₀ = 2^(−t/T)" }]}
        markers={marks}
      />
      <Slider label={t(lang, "Chu kì bán rã T (ngày)", "Half-life T (days)")} min={2} max={20} step={1} value={T} onChange={setT} />
      <output role="status">
        {t(lang,
          `Với T = ${T} ngày: sau ${T} ngày còn 50%, sau ${2 * T} ngày còn 25%, sau 30 ngày còn ${fmt(decayLeft(30, T) * 100)}%.`,
          `With T = ${T} days: 50% is left after ${T} days, 25% after ${2 * T} days and ${fmt(decayLeft(30, T) * 100)}% after 30 days.`)}
      </output>
      <figcaption>
        {t(lang,
          "Mỗi chấm đỏ đánh dấu một chu kì bán rã: lượng còn lại giảm một nửa sau mỗi chu kì, dù ban đầu nhiều hay ít. Chu kì càng ngắn, đường càng dốc.",
          "Each red dot marks one half-life: the amount halves every period, however much there was to start. The shorter the half-life, the steeper the curve.")}
      </figcaption>
    </figure>
  );
}

/* ---------- Chọn lọc tự nhiên ---------- */

function SelectionLab({ lang }: { lang: Lang }) {
  const [q0, setQ0] = useState(0.5);
  const span = 40;
  const points: Pt[] = Array.from({ length: span + 1 }, (_, n) => [n, recessiveAfter(q0, n)]);
  const fmt = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "vi-VN", { maximumFractionDigits: 3 });
  const half = Math.ceil(1 / q0);
  return (
    <figure className="econ-figure">
      <Graph
        title={t(lang, "Tần số allele a qua các thế hệ khi aa bị đào thải", "Frequency of allele a over generations when aa is removed")}
        xLabel={t(lang, "Thế hệ", "Generation")}
        yLabel="q"
        xDomain={[0, span]} yDomain={[0, 1]} xTicks={[0, 10, 20, 30, 40]} yTicks={[0, 0.25, 0.5, 0.75, 1]}
        curves={[{ points, color: "var(--accent)", label: "qₙ = q₀/(1 + n·q₀)" }]}
        markers={[{ x: Math.min(half, span), y: recessiveAfter(q0, Math.min(half, span)), color: "var(--clay)", label: t(lang, "q còn một nửa", "q halved") }]}
      />
      <Slider label={t(lang, "Tần số ban đầu q₀", "Starting frequency q₀")} min={0.05} max={0.95} step={0.05} value={q0} onChange={setQ0} />
      <output role="status">
        {t(lang,
          `Từ q₀ = ${fmt(q0)}: sau 10 thế hệ còn ${fmt(recessiveAfter(q0, 10))}, sau 40 thế hệ còn ${fmt(recessiveAfter(q0, 40))}. Cần khoảng ${half} thế hệ để q giảm một nửa.`,
          `From q₀ = ${fmt(q0)}: after 10 generations q is ${fmt(recessiveAfter(q0, 10))} and after 40 it is ${fmt(recessiveAfter(q0, 40))}. It takes about ${half} generations to halve q.`)}
      </output>
      <figcaption>
        {t(lang,
          "Allele càng hiếm thì càng ẩn nhiều trong cá thể dị hợp, nên chọn lọc chậm dần và không xóa hẳn được allele lặn.",
          "The rarer the allele, the more of it hides in heterozygotes, so selection slows down and never quite removes the recessive allele.")}
      </figcaption>
    </figure>
  );
}
