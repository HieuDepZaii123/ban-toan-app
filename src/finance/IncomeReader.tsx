import { useId, useState } from "react";
import { t } from "../lib/text.ts";
import { parseOpening, parseReserve, type FinanceLang } from "./cashflow.ts";
import { fmtAmount, fmtDelta, fmtFixed, fmtShare, liveParse } from "./format.ts";
import { bridgeName, STATEMENT_ROWS, type StatementRow } from "./statementsText.ts";
import {
  analyzeIncome,
  incomeFromLedger,
  incomeStatement,
  NEXT_MONTH,
  postLedger,
  SAMPLE_JOURNAL,
  type IncomeAnalysis,
  type IncomeInput,
} from "./statements.ts";

type Code = keyof IncomeInput;
type Column = { values: IncomeInput; texts: Record<Code, string> };

/** These two lines can be losses or tax income, so a minus sign is allowed. */
const SIGNED: ReadonlySet<Code> = new Set<Code>(["c21", "c52"]);
const LIMIT = 1e9;

function parseCell(code: Code, text: string): number {
  if (text.trim() === "") return 0;
  const value = liveParse(text, SIGNED.has(code) ? parseOpening : parseReserve);
  return Math.abs(value) <= LIMIT ? value : NaN;
}

function column(values: IncomeInput): Column {
  const texts = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value)])) as Record<Code, string>;
  return { values: { ...values }, texts };
}

function sampleColumns(): [Column, Column] {
  return [column(incomeFromLedger(postLedger(SAMPLE_JOURNAL))), column(NEXT_MONTH)];
}

function isInput(row: StatementRow): row is StatementRow & { code: Code } {
  return row.formula === undefined;
}

export function IncomeReader({ lang }: { lang: FinanceLang }) {
  const uid = useId();
  const [columns, setColumns] = useState<[Column, Column]>(sampleColumns);
  const [mode, setMode] = useState<"amount" | "share">("amount");
  const statements = columns.map(item => incomeStatement(item.values)) as [ReturnType<typeof incomeStatement>, ReturnType<typeof incomeStatement>];
  const analysis = analyzeIncome(columns[0].values, columns[1].values);
  const months = [t(lang, "Tháng 1", "Month 1"), t(lang, "Tháng 2", "Month 2")];
  const badCells = columns.flatMap((item, index) => STATEMENT_ROWS.filter(isInput)
    .filter(row => Number.isNaN(parseCell(row.code, item.texts[row.code])))
    .map(row => `${row.number} (${months[index]})`));
  const excessInterest = columns.map((item, index) => (item.values.c24 > item.values.c23 ? months[index] : null)).filter(Boolean);

  function change(index: 0 | 1, code: Code, text: string) {
    setColumns(current => {
      const next: [Column, Column] = [current[0], current[1]];
      const value = parseCell(code, text);
      next[index] = {
        texts: { ...current[index].texts, [code]: text },
        values: Number.isNaN(value) ? current[index].values : { ...current[index].values, [code]: value },
      };
      return next;
    });
  }

  /** A line as a share of the same month's net revenue; "—" when there is no revenue to divide by. */
  function share(index: 0 | 1, code: StatementRow["code"]): number | null {
    const base = statements[index].c10;
    return base > 0 ? statements[index][code] / base : null;
  }

  function changeText(row: StatementRow): string {
    if (mode === "amount") return fmtDelta(lang, Math.round((statements[1][row.code] - statements[0][row.code]) * 100) / 100);
    const before = share(0, row.code);
    const after = share(1, row.code);
    if (before === null || after === null) return "—";
    const points = Math.round((after - before) * 1000) / 10;
    return `${points > 0 ? "+" : ""}${fmtFixed(lang, points)}`;
  }

  return (
    <section className="fs-card fs-reader" aria-labelledby={`${uid}-title`}>
      <div className="fs-tool-head">
        <div>
          <p className="cf-eyebrow">{t(lang, "Đọc thử hai tháng", "Read two months")}</p>
          <h3 id={`${uid}-title`}>{t(lang, "Báo cáo kết quả kinh doanh (rút gọn)", "Income statement (condensed)")}</h3>
        </div>
        <div className="fs-tool-actions">
          <div className="seg" role="group" aria-label={t(lang, "Cách hiển thị", "Display")}>
            <button type="button" aria-pressed={mode === "amount"} onClick={() => setMode("amount")}>{t(lang, "Số tiền", "Amounts")}</button>
            <button type="button" aria-pressed={mode === "share"} onClick={() => setMode("share")}>{t(lang, "% doanh thu thuần", "% of net revenue")}</button>
          </div>
          <button type="button" className="cf-btn" onClick={() => setColumns(sampleColumns())}>{t(lang, "Số mẫu", "Sample numbers")}</button>
        </div>
      </div>
      <p className="cf-hint">
        {t(
          lang,
          "Đơn vị: triệu đồng. Sửa số ở ô trắng để xem dòng tổng và nhận xét đổi theo; không dùng dấu phân cách nghìn. Tháng 1 lấy từ sổ cái mẫu ở mục 3, tháng 2 là giả định.",
          "Unit: million VND. Edit the white cells and the totals and commentary follow; no thousands separators. Month 1 comes from the sample ledger in section 3, month 2 is assumed.",
        )}
      </p>
      <div className="fs-scroll">
        <table className="fs-statement">
          <thead>
            <tr>
              <th scope="col">{t(lang, "Chỉ tiêu", "Line item")}</th>
              <th scope="col" className="fs-code">{t(lang, "Mã", "Code")}</th>
              <th scope="col" className="cf-num">{months[0]}</th>
              <th scope="col" className="cf-num">{months[1]}</th>
              <th scope="col" className="cf-num">{mode === "amount" ? t(lang, "Thay đổi", "Change") : t(lang, "Điểm %", "Points")}</th>
            </tr>
          </thead>
          <tbody>
            {STATEMENT_ROWS.map(row => (
              <tr key={row.code} className={row.formula ? "fs-total" : row.code === "c24" ? "fs-of-which" : undefined} data-code={row.number}>
                <th scope="row">
                  <span>{row.name[lang]}</span>
                  <span className="fs-code-inline"> ({row.number})</span>
                  {row.formula && <small>= {row.formula}</small>}
                </th>
                <td className="fs-code">{row.number}</td>
                {([0, 1] as const).map(index => {
                  const value = statements[index][row.code];
                  if (mode === "share") {
                    const ratio = share(index, row.code);
                    return <td key={index} className="cf-num">{ratio === null ? "—" : fmtShare(lang, ratio)}</td>;
                  }
                  if (!isInput(row)) return <td key={index} className={`cf-num ${value < 0 ? "cf-neg" : ""}`}>{fmtAmount(lang, value)}</td>;
                  const text = columns[index].texts[row.code];
                  return (
                    <td key={index} className="cf-num">
                      <input
                        type="text"
                        inputMode={SIGNED.has(row.code) ? "text" : "decimal"}
                        autoComplete="off"
                        aria-label={t(lang, `Mã ${row.number}, ${months[index]}`, `Code ${row.number}, ${months[index]}`)}
                        aria-invalid={Number.isNaN(parseCell(row.code, text))}
                        value={text}
                        onChange={event => change(index, row.code, event.currentTarget.value)}
                      />
                    </td>
                  );
                })}
                <td className="cf-num fs-change">{changeText(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {badCells.length > 0 && (
        <p className="cf-error" role="alert">
          {t(lang, `Ô chưa đọc được: mã ${badCells.join(", ")}. Dòng tổng giữ số hợp lệ gần nhất.`, `Unreadable cells: code ${badCells.join(", ")}. Totals keep the last valid value.`)}
        </p>
      )}
      {excessInterest.length > 0 && (
        <p className="cf-note cf-note-warn" role="status">
          {t(lang, `Mã 24 là một phần của mã 23 nên không thể lớn hơn mã 23 (${excessInterest.join(", ")}).`, `Line 24 is part of line 23, so it cannot exceed line 23 (${excessInterest.join(", ")}).`)}
        </p>
      )}

      <div className="fs-reading" aria-live="polite">
        <h4>{t(lang, "Máy đọc giúp", "Read-out")}</h4>
        <p className="fs-verdict">{headline(analysis, lang)}</p>
        <ul>
          {insights(analysis, lang).map(line => <li key={line}>{line}</li>)}
        </ul>
      </div>

      <ProfitBridge analysis={analysis} lang={lang} />
    </section>
  );
}

function headline({ prev, curr }: IncomeAnalysis, lang: FinanceLang): string {
  const revenue = Math.sign(curr.c10 - prev.c10);
  const profit = Math.sign(curr.c60 - prev.c60);
  if (revenue > 0 && profit < 0) return t(lang, "Bán nhiều hơn mà lãi ít đi: tăng doanh thu chưa phải là thắng.", "More sales, less profit: growing revenue is not winning yet.");
  if (revenue > 0 && profit > 0) return t(lang, "Doanh thu và lãi cùng đi lên. Xem dòng tiền rồi hẵng khao cả quán.", "Revenue and profit both rose. Check the cash before buying everyone a round.");
  if (revenue < 0 && profit > 0) return t(lang, "Bán ít hơn mà lãi nhiều hơn: chi phí hoặc khoản khác đã đỡ, xem cầu lợi nhuận bên dưới.", "Less sales, more profit: costs or other items carried it, see the bridge below.");
  if (revenue < 0 && profit < 0) return t(lang, "Doanh thu và lãi cùng giảm. Cầu lợi nhuận bên dưới chỉ chỗ đau nhất.", "Revenue and profit both fell. The bridge below shows where it hurts most.");
  return t(lang, "Ít nhất một trong doanh thu thuần và lãi sau thuế đứng yên so với tháng trước.", "At least one of net revenue and profit after tax is unchanged from last month.");
}

function insights({ prev, curr, revenueGrowth, profitGrowth, grossMargin, opexRatio, netMargin, interestCover }: IncomeAnalysis, lang: FinanceLang): string[] {
  const fmt = (value: number) => fmtAmount(lang, value);
  const pct = (value: number) => fmtShare(lang, value);
  const moved = (before: number, after: number) => `${fmt(before)} → ${fmt(after)}`;
  const lines: string[] = [];

  if (revenueGrowth === null) {
    lines.push(t(lang, `Tháng 1 chưa có doanh thu thuần dương để tính tốc độ tăng (${moved(prev.c10, curr.c10)}).`, `Month 1 has no positive net revenue to grow from (${moved(prev.c10, curr.c10)}).`));
  } else if (revenueGrowth === 0) {
    lines.push(t(lang, `Doanh thu thuần giữ nguyên ${fmt(curr.c10)}.`, `Net revenue unchanged at ${fmt(curr.c10)}.`));
  } else {
    lines.push(revenueGrowth > 0
      ? t(lang, `Doanh thu thuần tăng ${pct(revenueGrowth)} (${moved(prev.c10, curr.c10)}).`, `Net revenue up ${pct(revenueGrowth)} (${moved(prev.c10, curr.c10)}).`)
      : t(lang, `Doanh thu thuần giảm ${pct(-revenueGrowth)} (${moved(prev.c10, curr.c10)}).`, `Net revenue down ${pct(-revenueGrowth)} (${moved(prev.c10, curr.c10)}).`));
  }

  const [g1, g2] = grossMargin;
  if (g1 !== null && g2 !== null) {
    lines.push(Math.abs(g2 - g1) < 1e-9
      ? t(lang, `Biên gộp giữ nguyên ${pct(g2)}.`, `Gross margin unchanged at ${pct(g2)}.`)
      : g2 < g1
        ? t(lang, `Biên gộp từ ${pct(g1)} xuống ${pct(g2)}: mỗi đồng bán ra giữ lại ít hơn sau giá vốn.`, `Gross margin fell from ${pct(g1)} to ${pct(g2)}: each unit of revenue keeps less after cost of goods.`)
        : t(lang, `Biên gộp từ ${pct(g1)} lên ${pct(g2)}: mỗi đồng bán ra giữ lại nhiều hơn sau giá vốn.`, `Gross margin rose from ${pct(g1)} to ${pct(g2)}: each unit of revenue keeps more after cost of goods.`));
  }

  const [o1, o2] = opexRatio;
  if (o1 !== null && o2 !== null) {
    lines.push(t(lang, `Chi phí bán hàng và quản lý: ${pct(o1)} → ${pct(o2)} doanh thu thuần.`, `Selling and administrative expenses: ${pct(o1)} → ${pct(o2)} of net revenue.`));
  }

  lines.push(t(lang, `Lợi nhuận từ kinh doanh (mã 30): ${moved(prev.c30, curr.c30)}.`, `Operating profit (line 30): ${moved(prev.c30, curr.c30)}.`));

  const [n1, n2] = netMargin;
  const margins = n1 !== null && n2 !== null ? t(lang, `; biên ròng ${pct(n1)} → ${pct(n2)}`, `; net margin ${pct(n1)} → ${pct(n2)}`) : "";
  const change = profitGrowth === null
    ? ""
    : profitGrowth > 0
      ? t(lang, `, tăng ${pct(profitGrowth)}`, `, up ${pct(profitGrowth)}`)
      : profitGrowth < 0
        ? t(lang, `, giảm ${pct(-profitGrowth)}`, `, down ${pct(-profitGrowth)}`)
        : "";
  lines.push(t(lang, `Lãi sau thuế (mã 60): ${moved(prev.c60, curr.c60)}${change}${margins}.`, `Profit after tax (line 60): ${moved(prev.c60, curr.c60)}${change}${margins}.`));

  if (curr.c40 !== 0) {
    lines.push(curr.c40 > 0
      ? t(lang, `Tháng 2 có ${fmt(curr.c40)} lợi nhuận khác (mã 40) trong ${fmt(curr.c50)} lãi trước thuế. Đừng trông chờ nó lặp lại.`, `Month 2 includes ${fmt(curr.c40)} of other profit (line 40) in ${fmt(curr.c50)} before tax. Do not count on it again.`)
      : t(lang, `Tháng 2 chịu ${fmt(-curr.c40)} lỗ khác (mã 40), thường là khoản bất thường.`, `Month 2 carries a ${fmt(-curr.c40)} other loss (line 40), usually a one-off.`));
  }

  lines.push(interestCover === null
    ? t(lang, "Tháng 2 không có chi phí đi vay.", "Month 2 has no borrowing costs.")
    : t(lang, `Khả năng trả lãi tháng 2: ${fmtFixed(lang, interestCover)} lần (lãi trước thuế cộng chi phí đi vay, chia chi phí đi vay).`, `Month 2 interest cover: ${fmtFixed(lang, interestCover)}× (profit before tax plus borrowing costs, over borrowing costs).`));
  return lines;
}

function ProfitBridge({ analysis, lang }: { analysis: IncomeAnalysis; lang: FinanceLang }) {
  const { prev, curr, bridge } = analysis;
  const scale = Math.max(1, ...bridge.map(item => Math.abs(item.effect)));
  const change = Math.round((curr.c60 - prev.c60) * 100) / 100;
  return (
    <div className="fs-bridge">
      <h4>{t(lang, `Cầu lợi nhuận: vì sao lãi sau thuế đổi ${fmtDelta(lang, change)}?`, `Profit bridge: why profit after tax moved ${fmtDelta(lang, change)}`)}</h4>
      {bridge.length === 0 ? (
        <p className="cf-hint">{t(lang, "Hai tháng giống nhau ở mọi dòng.", "The two months match on every line.")}</p>
      ) : (
        <ol>
          {bridge.map(item => (
            <li key={item.code}>
              <span>{bridgeName(item.code, lang)}</span>
              <span className="fs-bridge-bar" aria-hidden="true">
                <i className={item.effect > 0 ? "fs-up" : "fs-down"} style={{ width: `${(Math.abs(item.effect) / scale) * 100}%` }} />
              </span>
              <b className={item.effect > 0 ? "cf-in" : "cf-neg"}>{fmtDelta(lang, item.effect)}</b>
            </li>
          ))}
        </ol>
      )}
      <p className="cf-hint">{t(lang, "Dấu + là làm lãi tăng (doanh thu tăng hoặc chi phí giảm). Cộng tất cả đúng bằng chênh lệch lãi.", "A plus raises profit (more revenue or less cost). The effects add up exactly to the profit change.")}</p>
    </div>
  );
}
