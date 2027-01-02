import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { t } from "../lib/text.ts";
import { parseAmount, type FinanceLang } from "./cashflow.ts";
import { fmtAmount, fmtDelta, fmtShare } from "./format.ts";
import { SHEET_GROUP_NAMES, SHEET_LINE_NAMES, TYPE_NAMES } from "./statementsText.ts";
import {
  account,
  ACCOUNTS,
  balanceSheet,
  entryProblem,
  MAX_JOURNAL_AMOUNT,
  postLedger,
  SAMPLE_JOURNAL,
  sheetRatios,
  trialBalance,
  type AccountBalance,
  type AccountId,
  type AccountType,
  type BalanceSheet,
  type JournalEntry,
  type JournalLine,
  type SheetGroup,
  type SheetLine,
  type SheetLineId,
} from "./statements.ts";

const TYPES: readonly AccountType[] = ["asset", "liability", "equity", "revenue", "expense"];

/** "Forgetting the credit side" keeps only the debit lines of one entry. */
function withoutCredit(entry: JournalEntry): JournalEntry {
  return { ...entry, lines: entry.lines.filter(line => line.side === "debit") };
}

export function LedgerSheet({ lang }: { lang: FinanceLang }) {
  const uid = useId();
  const [custom, setCustom] = useState<JournalEntry[]>([]);
  const journal = [...SAMPLE_JOURNAL, ...custom];
  const [posted, setPosted] = useState(SAMPLE_JOURNAL.length);
  const [trace, setTrace] = useState<SheetLineId | null>(null);
  const [skipCredit, setSkipCredit] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const moved = useRef(false);

  const latest = posted > 0 ? journal[posted - 1] : undefined;
  const booked = journal.slice(0, posted).map((entry, index) => (skipCredit && index === posted - 1 ? withoutCredit(entry) : entry));
  const ledger = postLedger(booked);
  const sheet = balanceSheet(ledger);
  const before = balanceSheet(postLedger(journal.slice(0, Math.max(0, posted - 1))));
  const touched = new Set<AccountId>(latest?.lines.map(line => line.account) ?? []);

  // Keep the latest entry visible inside the journal only; the page itself must not jump.
  useEffect(() => {
    if (!moved.current) return;
    const list = listRef.current;
    if (!list) return;
    const item = list.querySelector<HTMLElement>('[aria-current="step"]')?.parentElement;
    if (!item) {
      list.scrollTop = 0;
      return;
    }
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }, [posted]);

  function post(count: number) {
    moved.current = true;
    setPosted(Math.max(0, Math.min(journal.length, count)));
  }

  function addEntry(entry: JournalEntry) {
    moved.current = true;
    setCustom(current => [...current, entry]);
    setPosted(journal.length + 1);
  }

  function removeCustom() {
    moved.current = true;
    setCustom([]);
    setPosted(current => Math.min(current, SAMPLE_JOURNAL.length));
  }

  return (
    <div className="fs-ledger">
      <section className="fs-card" aria-labelledby={`${uid}-title`}>
        <div className="fs-tool-head">
          <div>
            <p className="cf-eyebrow">{t(lang, "Ghi từng bút toán", "Post one entry at a time")}</p>
            <h3 id={`${uid}-title`}>{t(lang, "Sổ nhật ký → bảng cân đối", "Journal → balance sheet")}</h3>
          </div>
          <div className="fs-tool-actions" role="group" aria-label={t(lang, "Ghi sổ", "Posting controls")}>
            <button type="button" className="cf-btn" onClick={() => post(0)} disabled={posted === 0}>{t(lang, "Từ đầu", "Start over")}</button>
            <button type="button" className="cf-btn" onClick={() => post(posted - 1)} disabled={posted === 0}>{t(lang, "Lùi", "Back")}</button>
            <button type="button" className="cf-btn cf-primary" onClick={() => post(posted + 1)} disabled={posted === journal.length}>{t(lang, "Ghi bút toán tiếp", "Post next entry")}</button>
            <button type="button" className="cf-btn" onClick={() => post(journal.length)} disabled={posted === journal.length}>{t(lang, "Ghi hết", "Post all")}</button>
          </div>
        </div>
        <p className="fs-progress" role="status">
          {t(lang, `Đã ghi ${posted}/${journal.length} bút toán.`, `Posted ${posted} of ${journal.length} entries.`)}
          {latest ? ` #${posted}: ${latest.text[lang]}.` : ` ${t(lang, "Sổ còn trắng tinh.", "The books are still blank.")}`}
        </p>
        <label className="fs-check">
          <input type="checkbox" checked={skipCredit} onChange={event => setSkipCredit(event.currentTarget.checked)} />
          <span>{t(lang, "Thử ghi sót vế Có của bút toán mới nhất", "Try forgetting the credit side of the latest entry")}</span>
        </label>

        <div className="fs-columns">
          <div className="fs-journal">
            <h4>{t(lang, "Sổ nhật ký", "Journal")}</h4>
            <ol ref={listRef}>
              {journal.map((entry, index) => {
                const isLatest = index === posted - 1;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      className={`fs-entry ${index < posted ? "is-posted" : ""}`}
                      aria-current={isLatest ? "step" : undefined}
                      onClick={() => post(index + 1)}
                    >
                      <span className="fs-entry-top">
                        <b>#{index + 1}</b>
                        <span>{t(lang, `Ngày ${entry.day}`, `Day ${entry.day}`)}</span>
                        {entry.custom && <em>{t(lang, "tự ghi", "yours")}</em>}
                      </span>
                      <span className="fs-entry-text">{entry.text[lang]}</span>
                      <span className="fs-lines">
                        {entry.lines.map(line => (
                          <span key={`${line.side}-${line.account}`} className={`fs-line fs-${line.side} ${isLatest && skipCredit && line.side === "credit" ? "fs-skipped" : ""}`}>
                            {line.side === "debit" ? t(lang, "Nợ", "Dr") : t(lang, "Có", "Cr")} {account(line.account).name[lang]} {fmtAmount(lang, line.amount)}
                          </span>
                        ))}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <SheetTable sheet={sheet} before={before} booked={booked} trace={trace} onTrace={setTrace} ledger={ledger} lang={lang} />
        </div>
      </section>

      <TAccounts ledger={ledger} touched={touched} lang={lang} />
      <EntryForm sheet={sheet} onAdd={addEntry} onReset={removeCustom} customCount={custom.length} lang={lang} />
      <Ratios sheet={sheet} lang={lang} />
    </div>
  );
}

type SheetProps = {
  sheet: BalanceSheet;
  before: BalanceSheet;
  booked: JournalEntry[];
  ledger: Map<AccountId, AccountBalance>;
  trace: SheetLineId | null;
  onTrace: (id: SheetLineId | null) => void;
  lang: FinanceLang;
};

function SheetTable({ sheet, before, booked, ledger, trace, onTrace, lang }: SheetProps) {
  const uid = useId();
  const fmt = (value: number) => fmtAmount(lang, value);
  const trial = trialBalance(booked);
  const gap = Math.round((sheet.totals.assets - sheet.totals.liabilitiesAndEquity) * 100) / 100;
  const delta = (now: number, then: number) => {
    const change = Math.round((now - then) * 100) / 100;
    return change === 0 ? null : <em className="fs-delta">{fmtDelta(lang, change)}</em>;
  };
  const oldValue = (id: SheetLineId) => before.lines.find(line => line.id === id)?.value ?? 0;

  const lineRow = (line: SheetLine) => (
    <tr key={line.id} className="fs-row" data-line={line.id}>
      <th scope="row">
        <button type="button" className="fs-trace-btn" aria-expanded={trace === line.id} aria-controls={`${uid}-trace`} onClick={() => onTrace(trace === line.id ? null : line.id)}>
          {SHEET_LINE_NAMES[line.id][lang]}
        </button>
      </th>
      <td className={`cf-num ${line.value < 0 ? "cf-neg" : ""}`}>{fmt(line.value)}</td>
      <td className="cf-num">{delta(line.value, oldValue(line.id))}</td>
    </tr>
  );

  const groupRows = (group: SheetGroup, label: string = SHEET_GROUP_NAMES[group][lang]) => [
    <tr key={group} className="fs-group">
      <th scope="row">{label}</th>
      <td className="cf-num">{fmt(sheet.totals[group])}</td>
      <td className="cf-num">{delta(sheet.totals[group], before.totals[group])}</td>
    </tr>,
    ...sheet.lines.filter(line => line.group === group).map(lineRow),
  ];

  const totalRow = (label: string, now: number, then: number) => (
    <tr className="fs-grand">
      <th scope="row">{label}</th>
      <td className="cf-num">{fmt(now)}</td>
      <td className="cf-num">{delta(now, then)}</td>
    </tr>
  );

  return (
    <div className="fs-sheet">
      <h4>{t(lang, "Bảng cân đối kế toán", "Balance sheet")}</h4>
      <p className="cf-hint">{t(lang, "Bấm một khoản mục để lần ngược về sổ cái. Cột phải: thay đổi do bút toán mới nhất.", "Click a line to trace it to the ledger. The right column shows the latest entry’s effect.")}</p>
      <table className="fs-balance">
        <caption className="sr">{t(lang, "Tài sản", "Assets")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "Tài sản", "Assets")}</th>
            <th scope="col" className="cf-num">{t(lang, "Số dư", "Balance")}</th>
            <th scope="col" className="cf-num">Δ</th>
          </tr>
        </thead>
        <tbody>
          {groupRows("currentAssets")}
          {groupRows("longAssets")}
          {totalRow(t(lang, "Tổng tài sản", "Total assets"), sheet.totals.assets, before.totals.assets)}
        </tbody>
      </table>
      <table className="fs-balance">
        <caption className="sr">{t(lang, "Nguồn vốn", "Liabilities and equity")}</caption>
        <thead>
          <tr>
            <th scope="col">{t(lang, "Nguồn vốn", "Liabilities and equity")}</th>
            <th scope="col" className="cf-num">{t(lang, "Số dư", "Balance")}</th>
            <th scope="col" className="cf-num">Δ</th>
          </tr>
        </thead>
        <tbody>
          <tr className="fs-group">
            <th scope="row">{t(lang, "C. Nợ phải trả", "C. Liabilities")}</th>
            <td className="cf-num">{fmt(sheet.totals.liabilities)}</td>
            <td className="cf-num">{delta(sheet.totals.liabilities, before.totals.liabilities)}</td>
          </tr>
          {groupRows("currentDebt")}
          {groupRows("longDebt")}
          {groupRows("equity")}
          {totalRow(t(lang, "Tổng nguồn vốn", "Total liabilities and equity"), sheet.totals.liabilitiesAndEquity, before.totals.liabilitiesAndEquity)}
        </tbody>
      </table>
      <p className={`cf-note ${gap === 0 ? "cf-note-ok" : "cf-note-warn"}`} role="status">
        {gap === 0
          ? t(lang, `✓ Tổng tài sản ${fmt(sheet.totals.assets)} = Tổng nguồn vốn ${fmt(sheet.totals.liabilitiesAndEquity)}.`, `✓ Total assets ${fmt(sheet.totals.assets)} = liabilities and equity ${fmt(sheet.totals.liabilitiesAndEquity)}.`)
          : t(lang, `✗ Lệch ${fmt(Math.abs(gap))}: thiếu vế Có, nên sổ cái không còn cân.`, `✗ Off by ${fmt(Math.abs(gap))}: the credit side is missing, so the books no longer balance.`)}
      </p>
      <p className="cf-hint">
        {t(lang, `Cân đối thử: tổng số dư Nợ ${fmt(trial.debit)}, tổng số dư Có ${fmt(trial.credit)}.`, `Trial balance: debit balances ${fmt(trial.debit)}, credit balances ${fmt(trial.credit)}.`)}
      </p>
      <div id={`${uid}-trace`} aria-live="polite">
        {trace && <Trace line={sheet.lines.find(line => line.id === trace)} booked={booked} ledger={ledger} lang={lang} />}
      </div>
    </div>
  );
}

function Trace({ line, booked, ledger, lang }: { line: SheetLine | undefined; booked: JournalEntry[]; ledger: Map<AccountId, AccountBalance>; lang: FinanceLang }) {
  if (!line) return null;
  const fmt = (value: number) => fmtAmount(lang, value);
  const rows = line.accounts.flatMap(id => (ledger.get(id)?.postings ?? []).map(posting => ({ id, posting })))
    .sort((a, b) => a.posting.entry - b.posting.entry);
  const assetSide = line.group === "currentAssets" || line.group === "longAssets";
  return (
    <div className="fs-trace">
      <p>
        <b>{SHEET_LINE_NAMES[line.id][lang]} = {fmt(line.value)}</b>{" "}
        {t(lang, `gom từ: ${line.accounts.map(id => account(id).name.vi).join(", ")}.`, `collects: ${line.accounts.map(id => account(id).name.en).join(", ")}.`)}
      </p>
      {rows.length === 0 ? (
        <p className="cf-hint">{t(lang, "Chưa có bút toán nào chạm vào khoản này.", "No entry has touched this line yet.")}</p>
      ) : (
        <ol>
          {rows.map(({ id, posting }) => {
            // A debit raises an asset line and lowers a funding line; a credit does the reverse.
            const effect = (posting.side === "debit") === assetSide ? posting.amount : -posting.amount;
            return (
              <li key={`${posting.entry}-${id}`}>
                <span>#{posting.entry} {booked[posting.entry - 1]?.text[lang]}</span>
                <small>{posting.side === "debit" ? t(lang, "Nợ", "Dr") : t(lang, "Có", "Cr")} {account(id).name[lang]}</small>
                <b className={effect < 0 ? "cf-neg" : "cf-in"}>{fmtDelta(lang, effect)}</b>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function TAccounts({ ledger, touched, lang }: { ledger: Map<AccountId, AccountBalance>; touched: Set<AccountId>; lang: FinanceLang }) {
  const used = [...ledger.values()].filter(row => row.postings.length > 0);
  const side = (row: AccountBalance, which: "debit" | "credit") => row.postings.filter(posting => posting.side === which);
  return (
    <details className="fs-card fs-t-wrap" open>
      <summary>{t(lang, `Sổ cái: ${used.length} tài khoản chữ T`, `Ledger: ${used.length} T-accounts`)}</summary>
      {used.length === 0 ? (
        <p className="cf-hint">{t(lang, "Ghi bút toán đầu tiên để mở tài khoản.", "Post the first entry to open accounts.")}</p>
      ) : (
        <div className="fs-t-grid">
          {used.map(row => {
            const net = Math.round((row.debit - row.credit) * 100) / 100;
            return (
              <section key={row.account.id} className={`fs-t ${touched.has(row.account.id) ? "is-touched" : ""}`} data-account={row.account.id}>
                <h4>{row.account.name[lang]} <small>{TYPE_NAMES[row.account.type][lang]}</small></h4>
                <div className="fs-t-cols">
                  {(["debit", "credit"] as const).map(which => (
                    <div key={which}>
                      <b>{which === "debit" ? t(lang, "Nợ", "Dr") : t(lang, "Có", "Cr")}</b>
                      <ul>
                        {side(row, which).map(posting => (
                          <li key={posting.entry}><small>#{posting.entry}</small> {fmtAmount(lang, posting.amount)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p>
                  {net > 0
                    ? t(lang, `Dư Nợ ${fmtAmount(lang, net)}`, `Debit balance ${fmtAmount(lang, net)}`)
                    : net < 0
                      ? t(lang, `Dư Có ${fmtAmount(lang, -net)}`, `Credit balance ${fmtAmount(lang, -net)}`)
                      : t(lang, "Dư 0", "Balance 0")}
                </p>
              </section>
            );
          })}
        </div>
      )}
    </details>
  );
}

type FormProps = {
  sheet: BalanceSheet;
  onAdd: (entry: JournalEntry) => void;
  onReset: () => void;
  customCount: number;
  lang: FinanceLang;
};

function EntryForm({ sheet, onAdd, onReset, customCount, lang }: FormProps) {
  const uid = useId();
  const [debit, setDebit] = useState<AccountId>("inventory");
  const [credit, setCredit] = useState<AccountId>("cash");
  const [amountText, setAmountText] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const cash = sheet.lines.find(line => line.id === "cash")?.value ?? 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = parseAmount(amountText);
    const lines: JournalLine[] = [{ account: debit, side: "debit", amount }, { account: credit, side: "credit", amount }];
    const problem = entryProblem(lines);
    if (problem === "amount") {
      setError(t(lang, `Số tiền phải lớn hơn 0 và không quá ${fmtAmount(lang, MAX_JOURNAL_AMOUNT)}.`, `Amount must be above 0 and at most ${fmtAmount(lang, MAX_JOURNAL_AMOUNT)}.`));
      return;
    }
    if (problem) {
      setError(t(lang, "Vế Nợ và vế Có phải là hai tài khoản khác nhau.", "Debit and credit must be two different accounts."));
      return;
    }
    const text = note.trim();
    onAdd({ id: `c-${Date.now().toString(36)}-${customCount}`, day: 30, custom: true, lines, text: { vi: text || "Bút toán tự ghi", en: text || "Your own entry" } });
    setError("");
    setAmountText("");
    setNote("");
  }

  const options = TYPES.map(type => (
    <optgroup key={type} label={TYPE_NAMES[type][lang]}>
      {ACCOUNTS.filter(item => item.type === type).map(item => <option key={item.id} value={item.id}>{item.name[lang]}</option>)}
    </optgroup>
  ));

  return (
    <form className="fs-card fs-form" onSubmit={submit} noValidate aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>{t(lang, "Tự ghi một bút toán", "Post your own entry")}</h3>
      <p className="cf-hint">{t(lang, "Ví dụ: trả nợ nhà cung cấp là Nợ Phải trả người bán, Có Tiền. Bút toán tự ghi chỉ ở trong trang này, tải lại là mất.", "For example, paying a supplier is Dr Accounts payable, Cr Cash. Your entries live only on this page and vanish on reload.")}</p>
      <div className="fs-form-grid">
        <div className="cf-field">
          <label htmlFor={`${uid}-debit`}>{t(lang, "Ghi Nợ", "Debit")}</label>
          <select id={`${uid}-debit`} value={debit} onChange={event => setDebit(event.currentTarget.value as AccountId)}>{options}</select>
        </div>
        <div className="cf-field">
          <label htmlFor={`${uid}-credit`}>{t(lang, "Ghi Có", "Credit")}</label>
          <select id={`${uid}-credit`} value={credit} onChange={event => setCredit(event.currentTarget.value as AccountId)}>{options}</select>
        </div>
        <div className="cf-field">
          <label htmlFor={`${uid}-amount`}>{t(lang, "Số tiền", "Amount")} <small>({t(lang, "triệu đồng", "million VND")})</small></label>
          <input id={`${uid}-amount`} type="text" inputMode="decimal" autoComplete="off" value={amountText} aria-invalid={Boolean(error)} aria-describedby={error ? `${uid}-error` : undefined} onChange={event => { setAmountText(event.currentTarget.value); setError(""); }} />
        </div>
        <div className="cf-field">
          <label htmlFor={`${uid}-note`}>{t(lang, "Diễn giải", "Description")} <small>{t(lang, "(không bắt buộc)", "(optional)")}</small></label>
          <input id={`${uid}-note`} type="text" maxLength={80} autoComplete="off" value={note} onChange={event => setNote(event.currentTarget.value)} />
        </div>
      </div>
      {error && <p id={`${uid}-error`} className="cf-error" role="alert">{error}</p>}
      <div className="fs-tool-actions">
        <button type="submit" className="cf-btn cf-primary">{t(lang, "Ghi bút toán", "Post entry")}</button>
        {customCount > 0 && <button type="button" className="cf-btn" onClick={onReset}>{t(lang, "Xóa bút toán tự ghi", "Remove my entries")}</button>}
      </div>
      {cash < 0 && <p className="cf-note cf-note-warn" role="status">{t(lang, "Tiền đang âm. Ngoài đời két không âm được: hoặc phải vay thêm, hoặc có bút toán ghi sai.", "Cash is negative. A real till cannot be: borrow more, or an entry is wrong.")}</p>}
    </form>
  );
}

function Ratios({ sheet, lang }: { sheet: BalanceSheet; lang: FinanceLang }) {
  const uid = useId();
  const ratios = sheetRatios(sheet);
  const times = (value: number | null) => (value === null ? "—" : `${fmtAmount(lang, value)} ${t(lang, "lần", "×")}`);
  return (
    <section className="fs-card" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>{t(lang, "Vài hệ số đọc nhanh", "A few quick ratios")}</h3>
      <dl className="cf-metrics fs-metrics">
        <div>
          <dt>{t(lang, "Vốn lưu động ròng", "Net working capital")}</dt>
          <dd>{fmtAmount(lang, ratios.workingCapital)}</dd>
          <small>{t(lang, "tài sản ngắn hạn − nợ ngắn hạn", "current assets − current liabilities")}</small>
        </div>
        <div>
          <dt>{t(lang, "Hệ số hiện hành", "Current ratio")}</dt>
          <dd>{times(ratios.current)}</dd>
          <small>{t(lang, "tài sản ngắn hạn ÷ nợ ngắn hạn", "current assets ÷ current liabilities")}</small>
        </div>
        <div>
          <dt>{t(lang, "Hệ số nhanh", "Quick ratio")}</dt>
          <dd>{times(ratios.quick)}</dd>
          <small>{t(lang, "(tiền + phải thu) ÷ nợ ngắn hạn", "(cash + receivables) ÷ current liabilities")}</small>
        </div>
        <div>
          <dt>{t(lang, "Nợ trên tổng tài sản", "Debt to assets")}</dt>
          <dd>{ratios.debtToAssets === null ? "—" : fmtShare(lang, ratios.debtToAssets)}</dd>
          <small>{t(lang, "phần tài sản do người khác cấp vốn", "share of assets others finance")}</small>
        </div>
      </dl>
      <p className="cf-hint">{t(lang, "Tính trên bảng đang hiện. Tháng mở quán chưa đại diện cho ai, và không có ngưỡng đẹp chung cho mọi ngành: so với kỳ trước và quán cùng loại.", "Computed from the sheet shown. An opening month represents nothing typical, and no threshold fits every trade: compare with earlier periods and similar shops.")}</p>
    </section>
  );
}
