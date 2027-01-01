import { Fragment, useId } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import type { FinanceLang } from "./cashflow.ts";
import { fmtAmount, fmtDelta } from "./format.ts";
import { GuideSections } from "./GuideBlockView.tsx";
import { CASH_STEP_NAMES, statementsText } from "./statementsText.ts";
import { balanceSheet, cashBridge, postLedger, SAMPLE_JOURNAL, type CashStep } from "./statements.ts";

/** How the three statements tie together, on the full sample month. */
export function Connections({ lang }: { lang: FinanceLang }) {
  const uid = useId();
  const ledger = postLedger(SAMPLE_JOURNAL);
  const sheet = balanceSheet(ledger);
  const bridge = cashBridge(SAMPLE_JOURNAL);
  const fmt = (value: number) => fmtAmount(lang, value);
  const cash = ledger.get("cash");
  const balance = (id: "receivables" | "inventory" | "prepaid") => ledger.get(id)?.balance ?? 0;
  const retained = sheet.lines.find(line => line.id === "retained")?.value ?? 0;
  const draw = ledger.get("retained")?.debit ?? 0;
  const nonCashAssets = sheet.totals.assets - (cash?.balance ?? 0);
  const held = balance("receivables") + balance("inventory") + balance("prepaid");

  const cards = [
    {
      title: t(lang, "Báo cáo lãi lỗ → vốn chủ", "Income statement → equity"),
      formula: `${fmt(sheet.periodProfit)} − ${fmt(draw)} = ${fmt(retained)}`,
      note: t(lang, "Lãi sau thuế trừ phần chủ rút là lợi nhuận chưa phân phối trên bảng cân đối.", "Profit after tax less the owner’s draw is retained earnings on the balance sheet."),
    },
    {
      title: t(lang, "Sổ cái → bảng cân đối", "Ledger → balance sheet"),
      formula: `${fmt(cash?.debit ?? 0)} − ${fmt(cash?.credit ?? 0)} = ${fmt(cash?.balance ?? 0)}`,
      note: t(lang, "Tổng Nợ trừ tổng Có của tài khoản Tiền trên sổ cái chính là dòng Tiền trên bảng.", "Debits less credits of the Cash account in the ledger is the Cash line on the sheet."),
    },
    {
      title: t(lang, "Dòng tiền ↔ bảng cân đối", "Cash flow ↔ balance sheet"),
      formula: `${fmt(sheet.totals.liabilities)} + ${fmt(sheet.totals.equity)} − ${fmt(nonCashAssets)} = ${fmt(cash?.balance ?? 0)}`,
      note: t(lang, "ΔTiền = ΔNợ phải trả + ΔVốn chủ − ΔTài sản khác tiền. Quán mới mở nên mọi Δ bằng chính số dư.", "ΔCash = ΔLiabilities + ΔEquity − Δnon-cash assets. The shop is new, so every Δ equals the balance."),
    },
  ];

  const sections: Array<{ kind: CashStep["kind"]; title: string; total: number; totalLabel: string }> = [
    { kind: "operating", title: t(lang, "Hoạt động kinh doanh", "Operating activities"), total: bridge.operating, totalLabel: t(lang, "Tiền thuần từ kinh doanh", "Net cash from operations") },
    { kind: "investing", title: t(lang, "Hoạt động đầu tư", "Investing activities"), total: bridge.investing, totalLabel: t(lang, "Tiền thuần từ đầu tư", "Net cash from investing") },
    { kind: "financing", title: t(lang, "Hoạt động tài chính", "Financing activities"), total: bridge.financing, totalLabel: t(lang, "Tiền thuần từ tài chính", "Net cash from financing") },
  ];

  return (
    <>
      <p className="cf-hint">{t(lang, `Tính trên tháng mẫu đủ ${SAMPLE_JOURNAL.length} bút toán, không theo các nút ghi sổ ở mục 3. Đơn vị: triệu đồng.`, `Computed on the full sample month of ${SAMPLE_JOURNAL.length} entries, independent of the posting buttons in section 3. Unit: million VND.`)}</p>
      <ul className="fs-links">
        {cards.map(card => (
          <li key={card.title} className="fs-card">
            <h3>{card.title}</h3>
            <p className="fs-link-formula">{card.formula}</p>
            <p>{card.note}</p>
          </li>
        ))}
      </ul>

      <section className="fs-card fs-cash" aria-labelledby={`${uid}-title`}>
        <h3 id={`${uid}-title`}>{t(lang, "Vì sao lãi mà tiền lại đi đâu mất", "Why there is profit but the cash went elsewhere")}</h3>
        <p className="cf-hint">{t(lang, "Đi từ lãi sau thuế rồi điều chỉnh (phương pháp gián tiếp). Bảng rút gọn để học, không theo đúng mẫu báo cáo lưu chuyển tiền tệ.", "Start from profit after tax and adjust (the indirect method). A simplified teaching table, not the official cash flow form.")}</p>
        <table className="fs-bridge-table">
          <tbody>
            {sections.map(section => (
              <Fragment key={section.kind}>
                <tr className="fs-group"><th scope="rowgroup" colSpan={2}>{section.title}</th></tr>
                {bridge.steps.filter(step => step.kind === section.kind).map(step => (
                  <tr key={step.id} data-step={step.id}>
                    <th scope="row">{CASH_STEP_NAMES[step.id]?.[lang] ?? step.id}</th>
                    <td className={`cf-num ${step.amount < 0 ? "cf-neg" : ""}`}>{fmtDelta(lang, step.amount)}</td>
                  </tr>
                ))}
                <tr className="fs-total" data-total={section.kind}>
                  <th scope="row">{section.totalLabel}</th>
                  <td className={`cf-num ${section.total < 0 ? "cf-neg" : ""}`}>{fmtDelta(lang, section.total)}</td>
                </tr>
              </Fragment>
            ))}
            <tr className="fs-grand" data-total="change">
              <th scope="row">{t(lang, "Tiền tăng trong tháng", "Change in cash this month")}</th>
              <td className="cf-num">{fmtDelta(lang, bridge.total)}</td>
            </tr>
          </tbody>
        </table>
        <p className="cf-note cf-note-warn">
          {t(
            lang,
            `Quán lãi ${fmt(sheet.periodProfit)} triệu mà hoạt động kinh doanh lại ăn mất ${fmt(-bridge.operating)} triệu tiền mặt: ${fmt(held)} triệu đang nằm ở khách nợ (${fmt(balance("receivables"))}), trong kho (${fmt(balance("inventory"))}) và tiền thuê trả trước (${fmt(balance("prepaid"))}). Lãi trên giấy không trả được tiền điện.`,
            `The shop made ${fmt(sheet.periodProfit)} million of profit yet operations used ${fmt(-bridge.operating)} million of cash: ${fmt(held)} million sits with customers who owe (${fmt(balance("receivables"))}), in stock (${fmt(balance("inventory"))}) and in prepaid rent (${fmt(balance("prepaid"))}). Paper profit does not pay the electricity bill.`,
          )}
        </p>
      </section>

      <div className="fs-card fs-prose">
        <GuideSections idPrefix="fs-" sections={statementsText(lang).personal} />
        <p><A href="/quan-ly-tai-chinh" className="cf-btn fs-cta">{t(lang, "Mở sổ dòng tiền", "Open the cash-flow ledger")}</A></p>
      </div>
    </>
  );
}
