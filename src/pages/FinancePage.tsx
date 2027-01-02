import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import {
  CASHFLOW_STORAGE_KEY,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  buildCsv,
  categoryName,
  emergencyPosition,
  isIncomeCategory,
  isValidMonth,
  parseAmount,
  parseLedgerSnapshot,
  parseOpening,
  parseReserve,
  projectMonths,
  reviewBudget,
  sampleLedgerState,
  serializeLedgerState,
  summarizeCashflow,
  type CashflowResult,
  type EntryCategory,
  type FinanceLang,
  type LedgerEntry,
  type LedgerState,
} from "../finance/cashflow.ts";
import { SavingsPlanner } from "../finance/SavingsPlanner.tsx";
import { FinanceNav } from "../finance/FinanceNav.tsx";
import { liveParse } from "../finance/format.ts";
import { GuideSections } from "../finance/GuideBlockView.tsx";
import { guideMeta, guideSections } from "../finance/guide.ts";
import "../finance/finance.css";

const SCENARIOS = [
  { id: "normal", vi: "Bình thường", en: "As usual", incomeDrop: 0, expenseRise: 0 },
  { id: "income20", vi: "Thu nhập giảm 20%", en: "Income falls 20%", incomeDrop: 0.2, expenseRise: 0 },
  { id: "income50", vi: "Thu nhập giảm 50%", en: "Income falls 50%", incomeDrop: 0.5, expenseRise: 0 },
  { id: "cost20", vi: "Chi phí tăng 20%", en: "Costs rise 20%", incomeDrop: 0, expenseRise: 0.2 },
  { id: "combined", vi: "Thu nhập −20%, chi phí +20%", en: "Income −20%, costs +20%", incomeDrop: 0.2, expenseRise: 0.2 },
  { id: "noincome", vi: "Mất toàn bộ thu nhập", en: "No income at all", incomeDrop: 1, expenseRise: 0 },
] as const;

type ScenarioId = (typeof SCENARIOS)[number]["id"];
type FormErrors = Partial<Record<"day" | "label" | "amount", string>>;

const formatters = {
  vi: {
    two: new Intl.NumberFormat("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    one: new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }),
    pct: new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }),
  },
  en: {
    two: new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    one: new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }),
    pct: new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }),
  },
} as const;

const fmtTwo = (lang: FinanceLang, value: number): string => formatters[lang].two.format(value);
const fmtOne = (lang: FinanceLang, value: number): string => formatters[lang].one.format(value);
const fmtPct = (lang: FinanceLang, ratio: number): string => `${formatters[lang].pct.format(ratio * 100)}%`;
const fmtSigned = (lang: FinanceLang, value: number): string => `${value > 0 ? "+" : ""}${fmtTwo(lang, value)}`;

function monthLabel(month: string, lang: FinanceLang): string {
  if (!month) return t(lang, "Tháng chưa đặt tên", "Unnamed month");
  const [year, monthNumber] = month.split("-").map(Number);
  if (!year || !monthNumber) return month;
  const formatted = new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, monthNumber - 1, 1)));
  const locale = lang === "vi" ? "vi-VN" : "en-US";
  return formatted.charAt(0).toLocaleUpperCase(locale) + formatted.slice(1);
}

type Boot = { state: LedgerState; demo: boolean; warning: "corrupt" | "unavailable" | null };

function loadInitial(lang: FinanceLang): Boot {
  let raw: string | null;
  try {
    raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
  } catch {
    return { state: sampleLedgerState("", lang), demo: true, warning: "unavailable" };
  }
  if (raw === null) return { state: sampleLedgerState("", lang), demo: true, warning: null };
  const snapshot = parseLedgerSnapshot(raw);
  if (snapshot) return { state: snapshot.state, demo: snapshot.demo, warning: null };
  return { state: sampleLedgerState("", lang), demo: true, warning: "corrupt" };
}

function newEntryId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return `e-${crypto.randomUUID()}`;
    }
  } catch {
    // Fall through to the timestamp-based id.
  }
  return `e-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function statusOf(summary: CashflowResult, count: number, lang: FinanceLang): { label: string; detail: string; tone: "ok" | "warn" | "neutral" } {
  if (count === 0) {
    return {
      tone: "neutral",
      label: t(lang, "Chưa có giao dịch", "No entries yet"),
      detail: summary.opening < 0
        ? t(lang, "Số dư đầu kỳ đang âm. Thêm giao dịch để xem diễn biến trong tháng.", "The opening balance is negative. Add entries to see how the month unfolds.")
        : t(lang, "Thêm khoản thu, chi đầu tiên hoặc dùng sổ ví dụ để bắt đầu.", "Add your first income or expense, or load the example ledger to start."),
    };
  }
  if (summary.minBalance < 0) {
    const from = summary.firstNegativeDay ?? 0;
    const since = from === 0
      ? t(lang, "ngay từ đầu kỳ", "right from the opening balance")
      : t(lang, `từ ngày ${from}`, `from day ${from}`);
    const detail = summary.net > 0
      ? t(lang, `Tổng tháng vẫn dương ${fmtTwo(lang, summary.net)} triệu, nhưng quỹ xuống dưới 0 ${since}.`, `The month still ends +${fmtTwo(lang, summary.net)} million, but cash goes below zero ${since}.`)
      : summary.net < 0
        ? t(lang, `Chi vượt thu ${fmtTwo(lang, -summary.net)} triệu và quỹ xuống dưới 0 ${since}.`, `Spending exceeds income by ${fmtTwo(lang, -summary.net)} million and cash goes below zero ${since}.`)
        : t(lang, `Tổng tháng hòa, nhưng quỹ có lúc dưới 0 ${since}.`, `The month breaks even overall, but cash dips below zero ${since}.`);
    return { tone: "warn", label: t(lang, "Âm quỹ tạm thời", "Temporary cash shortfall"), detail };
  }
  if (summary.net < 0) {
    return {
      tone: "warn",
      label: t(lang, "Chi vượt thu", "Spending exceeds income"),
      detail: t(lang, `Số dư cuối kỳ giảm ${fmtTwo(lang, -summary.net)} triệu so với đầu kỳ nhưng chưa xuống dưới 0.`, `The closing balance is ${fmtTwo(lang, -summary.net)} million lower than the opening balance but stays non-negative.`),
    };
  }
  if (summary.net === 0) {
    return {
      tone: "neutral",
      label: t(lang, "Dòng tiền cân bằng", "Balanced cash flow"),
      detail: t(lang, "Tổng thu bằng tổng chi; số dư không âm trong cả tháng.", "Total inflows equal total outflows; the balance stays non-negative all month."),
    };
  }
  return {
    tone: "ok",
    label: t(lang, "Dòng tiền dương", "Positive cash flow"),
    detail: t(lang, "Số dư không âm trong cả tháng và cuối kỳ cao hơn đầu kỳ.", "The balance stays non-negative all month and ends higher than it started."),
  };
}

export function FinancePage() {
  const lang = useLang();
  const uid = useId();
  const [boot] = useState(() => loadInitial(lang));
  const [state, setState] = useState<LedgerState>(boot.state);
  const [demo, setDemo] = useState(boot.demo);
  const [warning, setWarning] = useState<Boot["warning"]>(boot.warning);
  const [persistFailed, setPersistFailed] = useState(false);
  const [openingText, setOpeningText] = useState(() => String(boot.state.opening));
  const [reserveText, setReserveText] = useState(() => String(boot.state.reserve));
  const [openingError, setOpeningError] = useState("");
  const [reserveError, setReserveError] = useState("");
  const [dayText, setDayText] = useState(() => String(Math.min(31, new Date().getDate())));
  const [labelText, setLabelText] = useState("");
  const [amountText, setAmountText] = useState("");
  const [category, setCategory] = useState<EntryCategory>("essential");
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [scenarioId, setScenarioId] = useState<ScenarioId>("normal");
  const dayRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);

  const meta = guideMeta[lang];
  const sections = guideSections(lang);
  const summary = summarizeCashflow(state.entries, state.opening);
  const budget = reviewBudget(state.entries);
  const emergency = emergencyPosition(state.reserve, budget.needs);
  const scenario = SCENARIOS.find(item => item.id === scenarioId) ?? SCENARIOS[0];
  const forecast = projectMonths(summary.closing, state.entries, {
    months: 3,
    incomeDrop: scenario.incomeDrop,
    expenseRise: scenario.expenseRise,
  });
  const status = statusOf(summary, state.entries.length, lang);

  useEffect(() => {
    document.title = t(lang, "Quản lý tài chính cá nhân · Bàn Toán", "Personal finance · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CASHFLOW_STORAGE_KEY, serializeLedgerState(state, demo));
    } catch {
      // Report after the effect finishes so the warning does not trigger a cascading render.
      queueMicrotask(() => setPersistFailed(true));
    }
  }, [state, demo]);

  function clearMessages() {
    setWarning(null);
    setPersistFailed(false);
  }

  function changeOpening(text: string) {
    setOpeningText(text);
    const value = liveParse(text, parseOpening);
    if (Number.isNaN(value)) {
      setOpeningError(t(lang, "Nhập số hợp lệ, có thể âm (ví dụ 8 hoặc -1,5).", "Enter a valid number, negative allowed (e.g. 8 or -1.5)."));
      return;
    }
    setOpeningError("");
    setState(current => ({ ...current, opening: value }));
    setDemo(false);
    clearMessages();
  }

  function changeReserve(text: string) {
    setReserveText(text);
    const value = liveParse(text, parseReserve);
    if (Number.isNaN(value)) {
      setReserveError(t(lang, "Nhập số không âm (ví dụ 0 hoặc 45).", "Enter a non-negative number (e.g. 0 or 45)."));
      return;
    }
    setReserveError("");
    setState(current => ({ ...current, reserve: value }));
    setDemo(false);
    clearMessages();
  }

  function addEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: FormErrors = {};
    const day = Number(dayText.trim());
    const dayOk = /^\d+$/.test(dayText.trim()) && Number.isInteger(day) && day >= 1 && day <= 31;
    const label = labelText.trim();
    const amount = parseAmount(amountText);
    if (!dayOk) errors.day = t(lang, "Ngày phải là số nguyên từ 1 đến 31.", "Day must be a whole number from 1 to 31.");
    if (!label || label.length > 80) errors.label = t(lang, "Nhập mô tả ngắn (1–80 ký tự).", "Enter a short description (1–80 characters).");
    if (Number.isNaN(amount)) errors.amount = t(lang, "Số tiền phải lớn hơn 0 và không quá 1.000.000.000.", "Amount must be above 0 and no more than 1,000,000,000.");
    setFormErrors(errors);
    if (errors.day) {
      dayRef.current?.focus();
      return;
    }
    if (errors.label) {
      labelRef.current?.focus();
      return;
    }
    if (errors.amount) {
      amountRef.current?.focus();
      return;
    }
    const entry: LedgerEntry = { id: newEntryId(), day, label, amount, category };
    setState(current => ({ ...current, entries: [...current.entries, entry] }));
    setDemo(false);
    clearMessages();
    setLabelText("");
    setAmountText("");
    setStatusMessage(t(lang, `Đã ghi “${label}” ngày ${day}.`, `Added “${label}” on day ${day}.`));
  }

  function removeEntry(id: string) {
    const target = state.entries.find(entry => entry.id === id);
    if (!target) return;
    setState(current => ({ ...current, entries: current.entries.filter(entry => entry.id !== id) }));
    setDemo(false);
    clearMessages();
    setConfirmClear(false);
    setStatusMessage(t(lang, `Đã xóa “${target.label}” ngày ${target.day}.`, `Deleted “${target.label}” on day ${target.day}.`));
  }

  function loadSample() {
    const sample = sampleLedgerState(state.month, lang);
    setState(sample);
    setDemo(true);
    setOpeningText(String(sample.opening));
    setReserveText(String(sample.reserve));
    setOpeningError("");
    setReserveError("");
    setFormErrors({});
    setConfirmClear(false);
    clearMessages();
    setStatusMessage(t(lang, "Đã nạp sổ ví dụ. Bạn có thể sửa hoặc xóa từng dòng.", "Loaded the example ledger. You can edit or delete any row."));
  }

  function clearAll() {
    setState(current => ({ ...current, opening: 0, reserve: 0, entries: [] }));
    setDemo(false);
    setOpeningText("0");
    setReserveText("0");
    setOpeningError("");
    setReserveError("");
    setFormErrors({});
    setConfirmClear(false);
    clearMessages();
    setStatusMessage(t(lang, "Đã xóa toàn bộ sổ. Bạn có thể bắt đầu nhập tháng của mình.", "Cleared the whole ledger. You can start entering your own month."));
  }

  function exportCsv() {
    try {
      const blob = new Blob([buildCsv(state, lang)], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `so-dong-tien-${state.month || "thang"}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setStatusMessage(t(lang, "Đã tạo tệp CSV giao dịch.", "Transaction CSV created."));
    } catch {
      setStatusMessage(t(lang, "Trình duyệt không tạo được tệp CSV. Hãy thử lại.", "This browser could not create the CSV file. Please try again."));
    }
  }

  const errorId = `${uid}-form-error`;
  const formErrorList = [formErrors.day, formErrors.label, formErrors.amount].filter(Boolean);
  const shareItems = [
    { id: "needs", label: t(lang, "Thiết yếu + trả nợ", "Essentials + debt"), target: 0.5, share: budget.shares?.needs ?? null, amount: budget.needs },
    { id: "wants", label: t(lang, "Mong muốn", "Wants"), target: 0.3, share: budget.shares?.wants ?? null, amount: budget.wants },
    { id: "saving", label: t(lang, "Tiết kiệm", "Saving"), target: 0.2, share: budget.shares?.saving ?? null, amount: budget.saved },
  ];
  const minDayText = summary.minDay === 0
    ? t(lang, "đầu kỳ", "opening")
    : t(lang, `ngày ${summary.minDay}`, `day ${summary.minDay}`);

  return (
    <PageFrame
      kicker={t(lang, "Công cụ · Tài chính cá nhân", "Tool · Personal finance")}
      title={t(lang, "Quản lý tài chính cá nhân", "Personal finance")}
      lead={t(
        lang,
        "Ghi tiền vào – tiền ra đúng ngày phát sinh để thấy lúc nào quỹ căng nhất, trước khi một khoản đến hạn biến thành khoản vay. Sổ lưu ngay trong trình duyệt của bạn.",
        "Record money in and out on the day it happens, so you can see when cash gets tight before a due date turns into a loan. The ledger stays in your browser.",
      )}
    >
      <FinanceNav current="cashflow" lang={lang} />
      <section className="cf-workspace" aria-label={t(lang, "Sổ dòng tiền cá nhân", "Personal cash-flow ledger")}>
        <div className="cf-ledger">
          <div className="cf-ledger-head">
            <div>
              <p className="cf-eyebrow">{t(lang, "Sổ dòng tiền một tháng", "One-month cash ledger")}</p>
              <h2>{monthLabel(state.month, lang)}</h2>
            </div>
            <div className="cf-actions" role="group" aria-label={t(lang, "Thao tác với sổ", "Ledger actions")}>
              <button type="button" className="cf-btn" onClick={loadSample}>{t(lang, "Dùng ví dụ", "Load example")}</button>
              <button type="button" className="cf-btn" onClick={() => setConfirmClear(true)} disabled={confirmClear}>{t(lang, "Xóa sổ", "Clear ledger")}</button>
              <button type="button" className="cf-btn" onClick={exportCsv}>{t(lang, "Xuất CSV", "Export CSV")}</button>
            </div>
          </div>

          {confirmClear && (
            <div className="cf-confirm" role="group" aria-label={t(lang, "Xác nhận xóa sổ", "Confirm clearing the ledger")}>
              <span>{t(lang, "Xóa toàn bộ giao dịch, số dư đầu kỳ và quỹ khẩn cấp?", "Clear all entries, the opening balance and the emergency fund?")}</span>
              <button type="button" className="cf-btn cf-btn-danger" onClick={clearAll}>{t(lang, "Xóa toàn bộ", "Clear everything")}</button>
              <button type="button" className="cf-btn" onClick={() => setConfirmClear(false)}>{t(lang, "Hủy", "Cancel")}</button>
            </div>
          )}

          {demo && (
            <p className="cf-demo-note">
              {t(lang, "Đang xem dữ liệu mẫu. Sửa trực tiếp hoặc thêm giao dịch của bạn — mọi thay đổi được lưu trong trình duyệt.", "You are viewing sample data. Edit it directly or add your own entries — every change is saved in your browser.")}
            </p>
          )}
          {warning === "corrupt" && (
            <p className="cf-alert" role="alert">{t(lang, "Bản lưu cũ không đọc được nên đã mở sổ ví dụ mới. Dữ liệu hỏng không được trộn vào sổ.", "The saved copy could not be read, so a fresh example ledger is open. Damaged data was not mixed into it.")}</p>
          )}
          {(warning === "unavailable" || persistFailed) && (
            <p className="cf-alert" role="alert">{t(lang, "Trình duyệt không cho lưu cục bộ lúc này; sổ chỉ còn trong phiên này. Hãy xuất CSV nếu cần giữ lại.", "This browser cannot save locally right now; the ledger will last only for this session. Export a CSV if you need a copy.")}</p>
          )}

          <div className="cf-setup">
            <div className="cf-field">
              <label htmlFor={`${uid}-month`}>{t(lang, "Tháng", "Month")} <small>{t(lang, "(không bắt buộc)", "(optional)")}</small></label>
              <input
                id={`${uid}-month`}
                type="month"
                value={state.month}
                onChange={event => {
                  const value = event.currentTarget.value;
                  if (value !== "" && !isValidMonth(value)) return;
                  setState(current => ({ ...current, month: value }));
                  setDemo(false);
                  clearMessages();
                }}
              />
            </div>
            <div className="cf-field">
              <label htmlFor={`${uid}-opening`}>{t(lang, "Số dư đầu tháng", "Opening balance")} <small>({t(lang, "triệu đồng", "million VND")})</small></label>
              <input
                id={`${uid}-opening`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={openingText}
                aria-invalid={Boolean(openingError)}
                aria-describedby={openingError ? `${uid}-opening-error` : undefined}
                onChange={event => changeOpening(event.currentTarget.value)}
              />
              {openingError && <small id={`${uid}-opening-error`} className="cf-error" role="alert">{openingError}</small>}
            </div>
            <div className="cf-field">
              <label htmlFor={`${uid}-reserve`}>{t(lang, "Quỹ khẩn cấp hiện có", "Emergency fund now")} <small>({t(lang, "triệu đồng", "million VND")})</small></label>
              <input
                id={`${uid}-reserve`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={reserveText}
                aria-invalid={Boolean(reserveError)}
                aria-describedby={reserveError ? `${uid}-reserve-error` : undefined}
                onChange={event => changeReserve(event.currentTarget.value)}
              />
              {reserveError && <small id={`${uid}-reserve-error`} className="cf-error" role="alert">{reserveError}</small>}
            </div>
          </div>

          <form className="cf-add" onSubmit={addEntry} noValidate aria-labelledby={`${uid}-add-title`}>
            <h3 id={`${uid}-add-title`}>{t(lang, "Ghi giao dịch", "Add an entry")}</h3>
            <div className="cf-add-grid">
              <div className="cf-field cf-field-day">
                <label htmlFor={`${uid}-day`}>{t(lang, "Ngày (1–31)", "Day (1–31)")}</label>
                <input
                  ref={dayRef}
                  id={`${uid}-day`}
                  type="number"
                  min={1}
                  max={31}
                  step={1}
                  inputMode="numeric"
                  value={dayText}
                  aria-invalid={Boolean(formErrors.day)}
                  aria-describedby={formErrorList.length ? errorId : undefined}
                  onChange={event => {
                    setDayText(event.currentTarget.value);
                    if (formErrors.day) setFormErrors(current => ({ ...current, day: undefined }));
                  }}
                />
              </div>
              <div className="cf-field cf-field-desc">
                <label htmlFor={`${uid}-label`}>{t(lang, "Mô tả", "Description")}</label>
                <input
                  ref={labelRef}
                  id={`${uid}-label`}
                  type="text"
                  maxLength={80}
                  autoComplete="off"
                  placeholder={t(lang, "Ví dụ: Tiền chợ", "e.g. Groceries")}
                  value={labelText}
                  aria-invalid={Boolean(formErrors.label)}
                  aria-describedby={formErrorList.length ? errorId : undefined}
                  onChange={event => {
                    setLabelText(event.currentTarget.value);
                    if (formErrors.label) setFormErrors(current => ({ ...current, label: undefined }));
                  }}
                />
              </div>
              <div className="cf-field cf-field-amount">
                <label htmlFor={`${uid}-amount`}>{t(lang, "Số tiền", "Amount")} <small>({t(lang, "triệu đồng", "million VND")})</small></label>
                <input
                  ref={amountRef}
                  id={`${uid}-amount`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="1,5"
                  value={amountText}
                  aria-invalid={Boolean(formErrors.amount)}
                  aria-describedby={formErrorList.length ? errorId : undefined}
                  onChange={event => {
                    setAmountText(event.currentTarget.value);
                    if (formErrors.amount) setFormErrors(current => ({ ...current, amount: undefined }));
                  }}
                />
              </div>
              <div className="cf-field cf-field-cat">
                <label htmlFor={`${uid}-category`}>{t(lang, "Loại giao dịch", "Category")}</label>
                <select id={`${uid}-category`} value={category} onChange={event => setCategory(event.currentTarget.value as EntryCategory)}>
                  <optgroup label={t(lang, "Thu nhập", "Income")}>
                    {INCOME_CATEGORIES.map(item => <option key={item} value={item}>{categoryName(item, lang)}</option>)}
                  </optgroup>
                  <optgroup label={t(lang, "Chi tiêu", "Spending")}>
                    {EXPENSE_CATEGORIES.map(item => <option key={item} value={item}>{categoryName(item, lang)}</option>)}
                  </optgroup>
                </select>
              </div>
              <button type="submit" className="cf-btn cf-primary cf-add-submit">{t(lang, "Ghi vào sổ", "Add to ledger")}</button>
              {formErrorList.length > 0 && (
                <p id={errorId} className="cf-error cf-form-error" role="alert">{formErrorList.join(" ")}</p>
              )}
            </div>
            <p className="cf-hint">{t(lang, "Nhập số như 1,5 hoặc 1.5; không dùng dấu phân cách nghìn. Khoản cùng ngày được tính theo thứ tự bạn ghi.", "Enter numbers like 1.5; do not use thousands separators. Entries on the same day count in the order you add them.")}</p>
            <p className="cf-status" role="status" aria-live="polite">{statusMessage}</p>
          </form>

          <div className="cf-entries">
            <div className="cf-entries-head">
              <h3>{t(lang, "Các khoản trong tháng", "Entries this month")}</h3>
              <span>{t(lang, `${state.entries.length} khoản`, `${state.entries.length} ${state.entries.length === 1 ? "entry" : "entries"}`)}</span>
            </div>
            {summary.events.length === 0 ? (
              <p className="cf-empty">
                {t(lang, "Chưa có giao dịch. Thêm khoản thu hoặc chi ở trên, hoặc bấm “Dùng ví dụ” để xem sổ hoạt động thế nào.", "No entries yet. Add income or spending above, or press “Load example” to see how the ledger works.")}
              </p>
            ) : (
              <div className="cf-table-wrap">
                <table className="cf-table">
                  <caption className="sr">{t(lang, "Giao dịch theo ngày, kèm số dư sau mỗi khoản", "Entries by day, with the balance after each one")}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{t(lang, "Ngày", "Day")}</th>
                      <th scope="col">{t(lang, "Mô tả", "Description")}</th>
                      <th scope="col" className="cf-num">{t(lang, "Số tiền", "Amount")}</th>
                      <th scope="col" className="cf-num">{t(lang, "Số dư sau", "Balance after")}</th>
                      <th scope="col"><span className="sr">{t(lang, "Xóa", "Delete")}</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.events.map(({ entry, balanceAfter }) => {
                      const income = isIncomeCategory(entry.category);
                      return (
                        <tr key={entry.id}>
                          <td className="cf-day" data-label={t(lang, "Ngày", "Day")}>{entry.day}</td>
                          <td className="cf-desc" data-label={t(lang, "Mô tả", "Description")}>
                            <span className="cf-entry-label">{entry.label}</span>
                            <span className={`cf-tag ${income ? "cf-tag-in" : "cf-tag-out"}`}>{categoryName(entry.category, lang)}</span>
                          </td>
                          <td className={`cf-num cf-amount ${income ? "cf-in" : "cf-out"}`} data-label={t(lang, "Số tiền", "Amount")}>
                            {income ? "+" : "−"}{fmtTwo(lang, entry.amount)}
                          </td>
                          <td className={`cf-num cf-balance ${balanceAfter < 0 ? "cf-neg" : ""}`} data-label={t(lang, "Số dư sau", "Balance after")}>
                            {fmtTwo(lang, balanceAfter)}
                          </td>
                          <td className="cf-del-cell">
                            <button
                              type="button"
                              className="cf-del"
                              aria-label={t(lang, `Xóa ${entry.label} ngày ${entry.day}`, `Delete ${entry.label} on day ${entry.day}`)}
                              title={t(lang, "Xóa khoản này", "Delete this entry")}
                              onClick={() => removeEntry(entry.id)}
                            >×</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <p className="cf-footnote">
            {t(lang, "Đơn vị: triệu đồng. Sổ được lưu trong trình duyệt này; xuất CSV để giữ bản sao hoặc mở bằng bảng tính.", "Unit: million VND. The ledger is saved in this browser; export CSV to keep a copy or open it in a spreadsheet.")}
          </p>
        </div>

        <aside className="cf-summary" aria-label={t(lang, "Tổng hợp dòng tiền", "Cash-flow summary")}>
          <div className="cf-statement-head">
            <div>
              <p className="cf-eyebrow">{t(lang, "Bảng cân đối dòng tiền", "Cash-flow statement")}</p>
              <h2>{monthLabel(state.month, lang)}</h2>
            </div>
            <span className={`cf-stamp cf-stamp-${status.tone}`}>{status.label}</span>
          </div>
          <p className="cf-status-detail" aria-live="polite">{status.detail}</p>

          <dl className="cf-metrics">
            <div>
              <dt>{t(lang, "Số dư đầu kỳ", "Opening balance")}</dt>
              <dd>{fmtTwo(lang, summary.opening)}</dd>
            </div>
            <div>
              <dt>{t(lang, "Tổng thu", "Total in")}</dt>
              <dd className="cf-in">+{fmtTwo(lang, summary.totalIn)}</dd>
            </div>
            <div>
              <dt>{t(lang, "Tổng chi", "Total out")}</dt>
              <dd>{fmtTwo(lang, summary.totalOut)}</dd>
            </div>
            <div className="cf-metric-key">
              <dt>{t(lang, "Số dư cuối kỳ", "Closing balance")}</dt>
              <dd className={summary.closing < 0 ? "cf-neg" : ""}>{fmtTwo(lang, summary.closing)}</dd>
            </div>
            <div className={summary.minBalance < 0 ? "cf-metric-low" : ""}>
              <dt>{t(lang, "Thấp nhất trong tháng", "Lowest in month")}</dt>
              <dd>{fmtTwo(lang, summary.minBalance)}</dd>
              <small>{minDayText}</small>
            </div>
            <div className={summary.bufferNeeded > 0 ? "cf-metric-low" : ""}>
              <dt>{t(lang, "Cần bù tối thiểu", "Buffer needed")}</dt>
              <dd>{fmtTwo(lang, summary.bufferNeeded)}</dd>
              <small>
                {summary.bufferNeeded > 0
                  ? (summary.firstNegativeDay === 0
                    ? t(lang, "bù ngay từ đầu kỳ", "cover from opening")
                    : t(lang, `trước ngày ${summary.firstNegativeDay}`, `before day ${summary.firstNegativeDay}`))
                  : t(lang, "đủ thanh khoản", "liquidity covered")}
              </small>
            </div>
          </dl>

          <section className="cf-block" aria-labelledby={`${uid}-chart-title`}>
            <h3 id={`${uid}-chart-title`}>{t(lang, "Đường số dư trong tháng", "Cash balance through the month")}</h3>
            <CashflowChart summary={summary} lang={lang} />
            <p className="cf-caption">{t(lang, "Đường bậc: số dư sau từng khoản; vùng tô là phần âm quỹ.", "Step line: balance after each entry; shaded band is negative cash.")}</p>
            <details className="cf-days">
              <summary>{t(lang, "Xem số dư cuối mỗi ngày", "Show end-of-day balances")}</summary>
              <ol>
                {summary.daily.map(item => (
                  <li key={item.day}>
                    <span>{t(lang, `Ngày ${item.day}`, `Day ${item.day}`)}</span>
                    <b className={item.balance < 0 ? "cf-neg" : ""}>{fmtTwo(lang, item.balance)}</b>
                  </li>
                ))}
              </ol>
            </details>
          </section>

          <section className="cf-block" aria-labelledby={`${uid}-budget-title`}>
            <h3 id={`${uid}-budget-title`}>{t(lang, "Tỷ lệ 50/30/20", "50/30/20 shares")}</h3>
            {shareItems.map(item => (
              <div className="cf-budget-row" key={item.id}>
                <div className="cf-budget-top">
                  <span>{item.label} <small>· {fmtTwo(lang, item.amount)}</small></span>
                  <b>{item.share === null ? "—" : fmtPct(lang, item.share)} <small>/ {t(lang, "mốc", "benchmark")} {fmtPct(lang, item.target)}</small></b>
                </div>
                <div className="cf-bar" aria-hidden="true">
                  <span
                    className={`cf-bar-fill ${item.share !== null && item.share < 0 ? "cf-bar-neg" : ""}`}
                    style={{ width: `${item.share === null ? 0 : Math.max(0, Math.min(100, item.share * 100))}%` }}
                  />
                  <i style={{ left: `${item.target * 100}%` }} />
                </div>
              </div>
            ))}
            <p className={`cf-note ${budget.shares === null || budget.saved < 0 ? "cf-note-warn" : "cf-note-ok"}`}>
              {budget.shares === null
                ? t(lang, "Chưa có khoản thu nào để tính tỷ lệ. Hãy thêm lương hoặc thu nhập khác.", "No income recorded yet, so shares cannot be calculated. Add salary or other income.")
                : budget.saved < 0
                  ? t(lang, `Chi vượt thu ${fmtTwo(lang, -budget.saved)} triệu. Cắt chi mong muốn hoặc tăng thu trước khi tính đến tích lũy.`, `Spending exceeds income by ${fmtTwo(lang, -budget.saved)} million. Trim wants or raise income before thinking about saving.`)
                  : t(lang, `Tiết kiệm ${fmtTwo(lang, budget.saved)} triệu (${fmtPct(lang, budget.shares.saving)} thu nhập). Mốc 50/30/20 chỉ để tham chiếu, không phải luật.`, `Saving is ${fmtTwo(lang, budget.saved)} million (${fmtPct(lang, budget.shares.saving)} of income). The 50/30/20 benchmark is a reference, not a rule.`)}
            </p>
          </section>

          <section className="cf-block" aria-labelledby={`${uid}-fund-title`}>
            <h3 id={`${uid}-fund-title`}>{t(lang, "Quỹ khẩn cấp", "Emergency fund")}</h3>
            {emergency.months === null ? (
              <p className="cf-note cf-note-neutral">
                {t(lang, `Đang để riêng ${fmtTwo(lang, state.reserve)} triệu. Cần có chi thiết yếu hoặc trả nợ để tính số tháng quỹ đủ sống.`, `${fmtTwo(lang, state.reserve)} million set aside. Enter essential spending or debt payments to calculate how many months it covers.`)}
              </p>
            ) : (
              <>
                <div className="cf-budget-top">
                  <span>{t(lang, "Quỹ phủ được", "Fund covers")}</span>
                  <b>{fmtOne(lang, emergency.months)} {t(lang, "tháng", "months")} <small>/ {t(lang, "mốc 3 tháng", "3-month target")}</small></b>
                </div>
                <div className="cf-bar cf-bar-fund" aria-hidden="true">
                  <span className="cf-bar-fill" style={{ width: `${Math.max(0, Math.min(100, (emergency.months / 3) * 100))}%` }} />
                </div>
                <p className={`cf-note ${emergency.gapTo3 > 0 ? "cf-note-warn" : "cf-note-ok"}`}>
                  {emergency.gapTo3 > 0
                    ? t(lang, `Còn thiếu ${fmtTwo(lang, emergency.gapTo3)} triệu để đủ 3 tháng chi thiết yếu (${fmtTwo(lang, budget.needs)} triệu/tháng).`, `${fmtTwo(lang, emergency.gapTo3)} million short of 3 months of essential spending (${fmtTwo(lang, budget.needs)} million/month).`)
                    : t(lang, `Đã đạt mốc 3 tháng. Người thu nhập bất thường có thể cần nhiều hơn; nhiều hướng dẫn gợi ý 3–6 tháng.`, `At least 3 months covered. Irregular earners may need more; many guides suggest 3–6 months.`)}
                </p>
              </>
            )}
          </section>

          <section className="cf-block" aria-labelledby={`${uid}-forecast-title`}>
            <h3 id={`${uid}-forecast-title`}>{t(lang, "Dự báo 3 tháng", "3-month forecast")}</h3>
            <p className="cf-caption">
              {t(lang, `Bắt đầu từ số dư cuối kỳ ${fmtTwo(lang, summary.closing)} triệu; mỗi tháng lặp lại thu ${fmtTwo(lang, budget.income)} và chi ${fmtTwo(lang, budget.expenses)} đúng ngày như tháng này, có xét đáy giữa tháng.`, `Starts from the closing balance of ${fmtTwo(lang, summary.closing)} million; each month repeats ${fmtTwo(lang, budget.income)} in and ${fmtTwo(lang, budget.expenses)} out on the same days, checking the low point inside the month.`)}
            </p>
            <div className="cf-field cf-field-scenario">
              <label htmlFor={`${uid}-scenario`}>{t(lang, "Kịch bản kiểm tra", "Stress scenario")}</label>
              <select id={`${uid}-scenario`} value={scenarioId} onChange={event => setScenarioId(event.currentTarget.value as ScenarioId)}>
                {SCENARIOS.map(item => <option key={item.id} value={item.id}>{t(lang, item.vi, item.en)}</option>)}
              </select>
            </div>
            <ol className="cf-forecast">
              {forecast.months.map(item => (
                <li key={item.month}>
                  <span>{t(lang, `Tháng +${item.month}`, `Month +${item.month}`)}</span>
                  <b className={item.balance < 0 ? "cf-neg" : ""}>{fmtTwo(lang, item.balance)}</b>
                  <small>{t(lang, "thay đổi", "change")} {fmtSigned(lang, item.net)}</small>
                  <small className={item.low < 0 ? "cf-neg" : ""}>{t(lang, "đáy", "low")} {fmtTwo(lang, item.low)}</small>
                </li>
              ))}
            </ol>
            <p className={`cf-note ${forecast.firstNegativeMonth !== null ? "cf-note-warn" : "cf-note-ok"}`} aria-live="polite">
              {forecast.firstNegativeMonth === 0
                ? t(lang, `Số dư bắt đầu dự báo đã âm; sau 3 tháng là ${fmtTwo(lang, forecast.ending)} triệu.`, `The forecast already starts below zero; after 3 months it is ${fmtTwo(lang, forecast.ending)} million.`)
                : forecast.firstNegativeMonth !== null
                  ? t(lang, `Kịch bản này âm quỹ vào tháng +${forecast.firstNegativeMonth}; mức thấp nhất ${fmtTwo(lang, forecast.lowest)} triệu.`, `This scenario turns negative in month +${forecast.firstNegativeMonth}; lowest balance ${fmtTwo(lang, forecast.lowest)} million.`)
                  : t(lang, `Vẫn không âm trong 3 tháng; thấp nhất ${fmtTwo(lang, forecast.lowest)} triệu, cuối kỳ ${fmtTwo(lang, forecast.ending)} triệu.`, `Still non-negative for 3 months; lowest ${fmtTwo(lang, forecast.lowest)} million, ending at ${fmtTwo(lang, forecast.ending)} million.`)}
            </p>
            <p className="cf-caption">{t(lang, "Kịch bản giả định để thử sức chịu đựng, không phải dự đoán; bỏ qua lãi, lạm phát và biến động mùa vụ.", "Hypothetical resilience test, not a prediction; ignores interest, inflation and seasonality.")}</p>
          </section>
        </aside>
      </section>

      <SavingsPlanner lang={lang} surplus={summary.net} hasEntries={state.entries.length > 0} cashShortfall={summary.minBalance < 0} />

      <article className="cf-guide" aria-labelledby={`${uid}-guide-title`}>
        <header className="cf-guide-head">
          <p className="kicker">{meta.kicker}</p>
          <h2 id={`${uid}-guide-title`}>{meta.title}</h2>
          <p className="lead">{meta.lead}</p>
        </header>
        <div className="cf-guide-body">
          <GuideSections sections={sections} idPrefix="cf-" />
        </div>
      </article>
    </PageFrame>
  );
}

function CashflowChart({ summary, lang }: { summary: CashflowResult; lang: FinanceLang }) {
  const width = 420;
  const height = 230;
  const left = 50;
  const right = 14;
  const top = 20;
  const bottom = 30;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  // Every entry, not only end-of-day balances, so a dip within one day stays inside the plot.
  const balances = [summary.opening, ...summary.events.map(event => event.balanceAfter)];
  const minValue = Math.min(0, ...balances);
  const maxValue = Math.max(0, ...balances);
  const span = maxValue - minValue;
  const pad = span === 0 ? 1 : span * 0.12;
  const low = minValue - pad;
  const high = maxValue + pad;
  const x = (day: number) => left + (day / 31) * plotWidth;
  const y = (value: number) => top + ((high - value) / (high - low)) * plotHeight;
  const zeroY = y(0);
  let line = `M ${x(0).toFixed(2)} ${y(summary.opening).toFixed(2)}`;
  for (const { entry, balanceAfter } of summary.events) {
    line += ` H ${x(entry.day).toFixed(2)} V ${y(balanceAfter).toFixed(2)}`;
  }
  line += ` H ${x(31).toFixed(2)}`;
  const troughX = x(summary.minDay);
  const troughY = y(summary.minBalance);
  const dayText = summary.minDay === 0
    ? t(lang, "đầu kỳ", "opening")
    : t(lang, `ngày ${summary.minDay}`, `day ${summary.minDay}`);
  const lowLabel = t(lang, `Đáy ${fmtTwo(lang, summary.minBalance)} · ${dayText}`, `Low ${fmtTwo(lang, summary.minBalance)} · ${dayText}`);
  const nearRight = troughX > left + plotWidth * 0.58;
  const labelX = nearRight ? left + plotWidth - 2 : Math.max(left + 4, troughX + 8);
  let labelY = troughY - 10;
  if (labelY < top + 13) labelY = troughY + 21;
  if (labelY > top + plotHeight - 2) labelY = troughY - 12;
  const chartLabel = t(
    lang,
    `Biểu đồ số dư trong tháng: mở đầu ${fmtTwo(lang, summary.opening)}, tổng thu ${fmtTwo(lang, summary.totalIn)}, tổng chi ${fmtTwo(lang, summary.totalOut)}, thấp nhất ${fmtTwo(lang, summary.minBalance)} (${dayText}), cuối kỳ ${fmtTwo(lang, summary.closing)} triệu đồng.`,
    `Balance chart for the month: opens at ${fmtTwo(lang, summary.opening)}, total in ${fmtTwo(lang, summary.totalIn)}, total out ${fmtTwo(lang, summary.totalOut)}, lowest ${fmtTwo(lang, summary.minBalance)} (${dayText}), closes at ${fmtTwo(lang, summary.closing)} million VND.`,
  );

  return (
    <div className="cf-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chartLabel} preserveAspectRatio="xMidYMid meet">
        {minValue < 0 && (
          <rect className="cf-band-neg" x={left} y={zeroY} width={plotWidth} height={Math.max(0, top + plotHeight - zeroY)} />
        )}
        {[high, 0, low].map(value => (
          <line key={value} className={value === 0 ? "cf-zero-line" : "cf-grid-line"} x1={left} x2={left + plotWidth} y1={y(value)} y2={y(value)} />
        ))}
        {[1, 8, 15, 22, 31].map(day => (
          <text key={day} className="cf-axis-text" x={x(day)} y={height - 8} textAnchor="middle">{day}</text>
        ))}
        <text className="cf-axis-text" x={left - 8} y={y(high) + 4} textAnchor="end">{fmtOne(lang, high)}</text>
        <text className="cf-axis-text cf-axis-zero" x={left - 8} y={zeroY + 4} textAnchor="end">0</text>
        <text className="cf-axis-text" x={left - 8} y={y(low) + 4} textAnchor="end">{fmtOne(lang, low)}</text>
        <line className="cf-axis-line" x1={left} x2={left + plotWidth} y1={top + plotHeight} y2={top + plotHeight} />
        <path className="cf-curve" d={line} />
        <circle className="cf-close-dot" cx={x(31)} cy={y(summary.closing)} r={3.4} />
        <circle className="cf-low-dot" cx={troughX} cy={troughY} r={5} />
        <text className="cf-low-label" x={labelX} y={labelY} textAnchor={nearRight ? "end" : "start"}>{lowLabel}</text>
      </svg>
    </div>
  );
}
