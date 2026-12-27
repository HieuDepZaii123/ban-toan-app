import type { InterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import type { Label, Translate } from "./copy.ts";
import { debtPlan, difference, exampleFlows, examples, limits, parseField, practiceExamples, practiceFlows, projectPlan, savingsPlan,
  type Mode, type Field } from "./models.ts";

export const sources = {
  savings: ["Investor.gov", "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"],
  debt: ["CFPB", "https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/"],
  project: ["OpenStax", "https://openstax.org/books/principles-finance-2e/pages/16-2-net-present-value-npv-method"],
} as const;

export type Draft = { values: Partial<Record<Field, string>>; flows: string[]; years: number };
export type Quiz = { prompt: Label; hint: Label; calculation: string; answer: number };
export type Report = {
  facts: [Label, string][];
  message: string;
  warning: boolean;
  experiment: {
    title: Label;
    description: string;
    field: "monthly" | "budget" | "reduction";
    choices: [number, string][];
  };
  plot: { title: Label; start: number; lines: [Label, number[]][] };
  tables: { name: Label; columns: Label[]; rows: number[][]; total?: number }[];
  questions: Quiz[];
};

export const fieldList = (mode: Mode) => Object.keys(examples[mode]) as Field[];
export function inputText(n: number, locale: InterfaceLanguage) {
  return n.toLocaleString(locale, { useGrouping: false, maximumFractionDigits: 3 });
}

export function example(mode: Mode, locale: InterfaceLanguage, practice = false): Draft {
  const preset = practice ? practiceExamples : examples;
  const values = Object.fromEntries(Object.entries(preset[mode]).map(([k, v]) => [k, inputText(v, locale)]));
  const flows = mode === "project" ? (practice ? practiceFlows : exampleFlows).map(n => inputText(n, locale)) : [];
  return { values, flows, years: flows.length };
}

export function readDraft(mode: Mode, data: Draft) {
  const values: Partial<Record<Field, number>> = {};
  const errors = new Set<string>();
  for (const field of fieldList(mode)) {
    const value = parseField(field, data.values[field] ?? "");
    if (value === null) errors.add(field);
    else values[field] = value;
  }
  const flows: number[] = [];
  if (mode === "project") {
    for (let i = 0; i < data.years; i++) {
      const flow = parseField("flow", data.flows[i] ?? "");
      if (flow === null) errors.add("flow" + i);
      else flows.push(flow);
    }
  }
  // Only narrow after every field defined for this scenario passed validation.
  const report = (t: Translate, locale: InterfaceLanguage) => {
    if (errors.size) return null;
    const num = (v: number, digits = 2) => v.toLocaleString(locale,
      v !== 0 && Math.abs(v) < 10 ** -digits
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: digits });
    const format = { t, num };
    if (mode === "savings") return savingsReport(values as typeof examples.savings, format);
    if (mode === "debt") return debtReport(values as typeof examples.debt, format);
    return projectReport(values as typeof examples.project, flows, format);
  };
  return { errors, report };
}

type Format = { t: Translate; num: (n: number, places?: number) => string };

function savingsReport(input: typeof examples.savings, { t, num }: Format): Report {
  const { rows, end, gap, earlyGap, deposit, purchasingPower } = savingsPlan(input);
  const { initial, monthly, savingRate, tuition, priceRise, months } = input;
  const v = (n: number) => num(n, 3);
  const outcome = (delta: number) => delta === 0 ? t("exact") : t(delta < 0 ? "shortfall" : "surplus", num(Math.abs(delta), Math.abs(delta) < 1 ? 6 : 2));
  return {
    facts: [["endSavings", num(end.balance)], ["endPrice", num(end.price)],
      ["deposit", v(deposit)], ["real", num(purchasingPower)]],
    message: outcome(gap),
    warning: gap < 0,
    experiment: {
      title: "timing", field: "monthly",
      description: savingRate === 0 || monthly === 0 ? t("earlySame")
        : t("early", num(end.earlyBalance, Math.abs(earlyGap) < 0.1 ? 6 : 3)) + " " + outcome(earlyGap),
      choices: deposit <= limits.monthly[1] ? [[deposit, t("apply")]] : [],
    },
    plot: { title: "savingsGraph", start: 0, lines: [
      ["balance", rows.map(x => x.balance)], ["price", rows.map(x => x.price)], ["paidIn", rows.map(x => x.contributed)],
    ] },
    tables: [{ name: "savings", columns: ["month", "paidIn", "earned", "balance", "price", "earlyBalance"],
      rows: rows.map(x => [x.month, x.contributed, x.interest, x.balance, x.price, x.earlyBalance]) }],
    questions: [
      { prompt: "sOne", hint: "sOneHint", answer: rows[1]!.balance,
        calculation: v(initial) + " × (1 + " + v(savingRate) + "/1200) + " + v(monthly) },
      { prompt: "sTwo", hint: "sTwoHint", answer: Math.max(0, difference(end.price, end.contributed)),
        calculation: "max(0, " + v(tuition) + " × (1 + (" + v(priceRise) + ")/100)^(" + months + "/12) − " + v(initial) + " − " + months + " × " + v(monthly) + ")" },
    ],
  };
}

function debtReport(input: typeof examples.debt, { t, num }: Format): Report {
  const { fixed, declining, extraInterest, neededBudget } = debtPlan(input);
  const { principal, months, loanRate, budget } = input;
  const warning = fixed.overBudget + declining.overBudget > 0;
  const status = !warning ? t("fits") : fixed.overBudget === 0 ? t("fixedFits", declining.overBudget)
    : t("above", fixed.overBudget, declining.overBudget);
  const table = (name: Label, schedule: typeof fixed): Report["tables"][number] => ({
    name, columns: ["month", "repaid", "interest", "due", "outstanding"], total: schedule.totalPaid,
    rows: schedule.rows.map(x => [x.month, x.repaid, x.interest, x.due, x.balance]),
  });
  const p = num(principal, 3), rate = num(loanRate, 3) + "/1200";
  return {
    facts: [["fixedInterest", num(fixed.totalInterest, 6)], ["decliningInterest", num(declining.totalInterest, 6)]],
    message: status + " " +
      (extraInterest > 0 ? t("tradeOff", num(extraInterest, 6)) : t("same")),
    warning,
    experiment: {
      title: "cap", field: "budget",
      description: t(neededBudget <= limits.budget[1] ? "capHelp" : "capOutside", num(neededBudget, 3)),
      choices: neededBudget <= limits.budget[1] ? [[neededBudget, t("capApply", num(neededBudget, 3))]] : [],
    },
    plot: { title: "debtGraph", start: 1, lines: [
      ["fixed", fixed.rows.map(x => x.due)], ["declining", declining.rows.map(x => x.due)],
      ["budget", fixed.rows.map(() => budget)],
    ] },
    tables: [table("fixed", fixed), table("declining", declining)],
    questions: [
      { prompt: "dOne", hint: "dOneHint", answer: Math.max(0, difference(declining.first, budget)),
        calculation: "max(0, " + p + "/" + months + " + " + p + " × " + rate + " − " + num(budget, 3) + ")" },
      { prompt: "dTwo", hint: "dTwoHint", answer: declining.last,
        calculation: p + "/" + months + " × (1 + " + rate + ")" },
    ],
  };
}

function projectReport(input: typeof examples.project, flows: number[], { t, num }: Format): Report {
  const { rows, end, npv, stressedNpv, breakEvenCut } = projectPlan(input, flows);
  const message = npv < 0 ? t("negative", num(-npv))
    : stressedNpv < 0 ? t("drop", num(-stressedNpv))
      : stressedNpv === 0 ? t("breakEven") : t("positive", num(stressedNpv));
  const cut = breakEvenCut ?? 0;
  const rounded = Math.round(cut);
  const lower = Math.min(99, difference(cut, rounded) === 0 ? rounded : Math.floor(cut));
  const probes = breakEvenCut === null ? [0, 100] : [lower, lower + 1];
  const columns: Label[] = ["year", "net", "present", "cumulative"];
  return {
    facts: [["npv", num(npv)], ["stressed", num(stressedNpv)],
      ["threshold", breakEvenCut === null ? t("unavailable") : num(breakEvenCut, 3) + "%"]],
    message, warning: stressedNpv < 0,
    experiment: {
      title: "crossing", field: "reduction",
      description: t(breakEvenCut === null ? "endpoints" : "crossingHelp"),
      choices: probes.map(n => [n, t("cut", n)]),
    },
    plot: { title: "projectGraph", start: 0, lines: [
      ["basePlot", rows.map(x => x.cumulative)], ["stressPlot", rows.map(x => x.stressedCumulative)],
    ] },
    tables: [
      { name: "basePlot", columns, rows: rows.map(x => [x.year, x.net, x.discounted, x.cumulative]) },
      { name: "stressPlot", columns, rows: rows.map(x => [x.year, x.stressedNet, x.stressedDiscounted, x.stressedCumulative]) },
    ],
    questions: [
      { prompt: "pOne", hint: "pOneHint", answer: end.discounted,
        calculation: "(" + num(end.operating, 3) + " + (" + num(input.resale, 3) + ")) / (1 + " + num(input.discount, 3) + "/100)^" + flows.length },
      { prompt: "pTwo", hint: "pTwoHint", answer: difference(stressedNpv, 5),
        calculation: t("stressed") + " − 5" },
    ],
  };
}

// Only known column names and validated numbers leave the calculator. Combine
// both schedules by period and round each monetary cell to the nearest VND.
export function ledgerCsv(tables: Report["tables"], t: Translate) {
  const first = tables[0]!;
  const headers = [t(first.columns[0]!), ...tables.flatMap(table =>
    table.columns.slice(1).map(key => t(table.name) + " · " + t(key) + " (10^6 VND)"))];
  const data = first.rows.map((row, i) => [row[0], ...tables.flatMap(table =>
    table.rows[i]!.slice(1).map(n => Number(n.toFixed(6)).toFixed(6)))].join(","));
  return "\uFEFF" + [headers.map(s => '"' + s.replaceAll('"', '""') + '"').join(","), ...data].join("\r\n") + "\r\n";
}
