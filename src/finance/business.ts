import { balanceSheet, cashBridge, incomeFromLedger, incomeStatement, postLedger, SAMPLE_JOURNAL, sheetRatios, type JournalEntry } from "./statements.ts";

/** Three cash-only working-capital actions after the sample month's entries.
 * No sale, expense or new debt is recognized by these actions. Amounts: million VND. */
export function businessScenario(collection: number, stockPurchase: number, supplierPayment: number) {
  if (![collection, stockPurchase, supplierPayment].every(Number.isFinite)
    || collection < 0 || collection > 20 || stockPurchase < 0 || stockPurchase > 1e6
    || supplierPayment < 0 || supplierPayment > 20) throw new RangeError("Invalid working-capital action");
  const entries: JournalEntry[] = [...SAMPLE_JOURNAL];
  const actions = [
    { amount: collection, debit: "cash", credit: "receivables" },
    { amount: stockPurchase, debit: "inventory", credit: "cash" },
    { amount: supplierPayment, debit: "payables", credit: "cash" },
  ] as const;
  actions.forEach((action, i) => {
    const amount = Math.round(action.amount * 100) / 100;
    if (amount > 0) entries.push({ id: `scenario-${i}`, day: 31, text: { vi: "Kịch bản", en: "Scenario" }, lines: [
      { account: action.debit, side: "debit", amount }, { account: action.credit, side: "credit", amount },
    ] });
  });
  const ledger = postLedger(entries);
  const sheet = balanceSheet(ledger);
  const flow = cashBridge(entries);
  const income = incomeStatement(incomeFromLedger(ledger));
  const cash = ledger.get("cash")?.balance ?? 0;
  return { sheet, flow, cash, ratios: sheetRatios(sheet),
    netMargin: income.c10 > 0 ? income.c60 / income.c10 : null,
    operatingCashMargin: income.c10 > 0 ? flow.operating / income.c10 : null,
    cashCoverage: sheet.totals.currentDebt > 0 ? cash / sheet.totals.currentDebt : null,
  };
}
