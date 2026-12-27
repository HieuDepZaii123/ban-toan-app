import type { ScienceLayer } from "../lessons.ts";

export type Level = "basic" | "exam" | "adv";
export type Pair = readonly [vi: string, en: string];
export type Tr = (vi: string, en: string) => string;

export const references = {
  account: ["SEC · Brokerage accounts", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-43"],
  orders: ["SEC · Understanding order types", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14"],
  lifecycle: ["FINRA · Trade lifecycle", "https://syndication.finra.org/content/how-online-stock-trading-works-understanding-trade-lifecycle"],
  paper: ["Alpaca · Paper trading", "https://docs.alpaca.markets/us/docs/paper-trading"],
  bracket: ["Alpaca · Order groups and status", "https://docs.alpaca.markets/us/docs/orders-at-alpaca"],
  depth: ["CME Group · Market by order", "https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html"],
  flow: ["Bookmap · Cumulative volume delta", "https://bookmap.com/knowledgebase/docs/KB-Indicators-CVD"],
  hose: ["HOSE · Các loại lệnh", "https://staticfile.hsx.vn/Uploads/UploadDocuments/2372203/6.Cac%20loai%20lenh%20.pdf"],
  hnx: ["TCBS · Lệnh trên HNX", "https://help.tcbs.com.vn/quy-dinh-giao-dich-chung-khoan-tai-hnx/"],
  ta: ["Fidelity · Technical analysis", "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/what-is-technical-analysis"],
  sma: ["Fidelity · SMA", "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/sma"],
  fa: ["SEC · Financial statements", "https://www.sec.gov/files/investor/pubs/begfinstmtguide.htm"],
  release: ["BLS · CPI calendar", "https://www.bls.gov/schedule/news_release/cpi.htm"],
  vintage: ["St. Louis Fed · ALFRED", "https://fred.stlouisfed.org/docs/api/fred/alfred.html"],
  news: ["Federal Reserve · How Markets Process Macro News", "https://www.federalreserve.gov/econres/feds/files/2025022pap.pdf"],
  costs: ["CME Group · Liquidity and trading costs", "https://www.cmegroup.com/education/articles-and-reports/how-traders-measure-liquidity"],
  backtest: ["CFA Institute · Backtesting & Simulation", "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation"],
  bias: ["CFA Institute · Investment Model Validation", "https://rpc.cfainstitute.org/-/media/documents/article/rf-brief/investment-model-validation.pdf"],
  sharpe: ["William F. Sharpe · The Sharpe Ratio", "https://web.stanford.edu/~wfsharpe/art/sr/SR.htm"],
  mdd: ["CFA Institute · Maximum drawdown", "https://blogs.cfainstitute.org/blog/2013/02/12/sculpting-investment-portfolios-maximum-drawdown-and-optimal-portfolio-strategy/"],
  blocks: ["arch · Time-series bootstraps", "https://arch.readthedocs.io/en/stable/bootstrap/timeseries-bootstraps.html"],
} as const;

export type Unit = {
  id: string;
  title: Pair;
  read: Pair[];
  example: Pair;
  caution: Pair;
  sources: (keyof typeof references)[];
  drill: ScienceLayer["drill"];
};

export function unit(input: Omit<Unit, "drill"> & {
  question: Pair;
  hint: Pair;
  steps: [Pair, ...Pair[]];
  answer: Pair;
}): Unit {
  const { question, hint, steps, answer, ...lesson } = input;
  const solution = [hint, ...steps];
  return {
    ...lesson,
    drill: {
      tradingId: lesson.id,
      q: question[0], qEn: question[1],
      steps: solution.map(pair => pair[0]), stepsEn: solution.map(pair => pair[1]),
      answer: answer[0], answerEn: answer[1],
    },
  };
}
