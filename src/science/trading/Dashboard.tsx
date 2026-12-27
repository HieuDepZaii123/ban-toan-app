import { screen, type Comparison, type Run, type bootstrap } from "./backtest.ts";
import { EquityChart } from "./EquityChart.tsx";
import type { Tr } from "./reading.ts";

type Stats = ReturnType<typeof bootstrap>;
type Props = {
  report: Comparison;
  simulation: Stats;
  locale: string;
  t: Tr;
  isDemo: boolean;
  holdout: boolean;
  seen: boolean;
  riskLimit: number;
};

export function Dashboard({ report, simulation: mc, locale, t, isDemo, holdout, seen, riskLimit }: Props) {
  const { strategy: portfolio, benchmark, stressed, stressedBenchmark } = report;
  const number = (v: number, digits = 2) => v.toLocaleString(locale, { maximumFractionDigits: digits });
  const pct = (v: number) => number(v * 100) + "%";
  const bp = (v: number) => number(v * 10000) + " bp";
  const points = (v: number) => number(v * 100) + " " + t("điểm %", "pp");
  const name = t("Chiến lược", "Strategy");
  const base = t("Mua và giữ", "Buy and hold");
  const metrics: [string, (run: Run) => string][] = [
    [t("Vốn cuối", "Ending equity"), r => number(r.final)],
    [t("Lợi suất ròng", "Net return"), r => pct(r.net)],
    [t("Sụt giảm tối đa (MDD)", "Max drawdown (MDD)"), r => pct(r.drawdown.maximum)],
    [t("Sharpe mỗi phiên", "Sharpe per session"), r => r.sharpe === null ? t("Không xác định", "Undefined") : number(r.sharpe, 4)],
    [t("Tổng chi phí", "Total costs"), r => number(r.costs)],
    [t("Số vòng mua bán", "Round trips"), r => number(r.roundTrips)],
    [t("Số phiên giữ sau mở cửa", "Sessions invested after open"), r => r.invested + " / " + r.rows.length],
  ];
  const tail = [mc.p05, mc.median, mc.p95];
  const extent = Math.max(...tail.map(Math.abs), 0.0001);
  const volumeIssue = [portfolio, benchmark, stressed, stressedBenchmark].some(run => run.beyondVolume > 0);
  const small = [portfolio, benchmark, stressed, stressedBenchmark].some(run => run.tooSmall > 0);
  const checks = screen(report, riskLimit);
  return <section className="trade-report" aria-label={t("Bảng kết quả backtest", "Backtest dashboard")}>
    <div className="trade-summary" aria-live="polite">
      <div><span>{t("Lợi suất sau phí", "Net return")}</span><b>{pct(portfolio.net)}</b></div>
      <div><span>{t("So với mua và giữ", "Versus buy and hold")}</span><b>{points(report.gap)}</b></div>
      <div><span>{t("Sụt giảm tối đa (MDD)", "Max drawdown (MDD)")}</span><b>{pct(portfolio.drawdown.maximum)}</b></div>
    </div>
    {volumeIssue && <p role="alert">{t("Tổng lượng khớp giả định trong một phiên vượt khối lượng cả phiên. Giảm vốn hoặc kiểm tra đơn vị. Kết quả này không khả thi.", "Simulated trades exceed a session’s total volume. Reduce capital or check units. This result is infeasible.")}</p>}
    {small && <p role="alert">{t("Có phiên thiếu tiền mua một đơn vị, kể cả ở kịch bản tăng chi phí. Mô hình giữ tiền và xét lại vào phiên sau.", "At least one entry, possibly under higher costs, cannot afford one unit. The model stays in cash and rechecks next session.")}</p>}
    <EquityChart key={portfolio.rows[0]!.date} report={report} t={t} locale={locale} />
    <table>
      <caption>{t("Cùng kỳ, cùng vốn, cùng chi phí mỗi chiều", "Same window, starting cash and cost rates")}</caption>
      <thead><tr><th>{t("Thước đo", "Metric")}</th><th>{name}</th><th>{base}</th></tr></thead>
      <tbody>
        {metrics.map(([label, fn]) => <tr key={label}><th scope="row">{label}</th><td>{fn(portfolio)}</td><td>{fn(benchmark)}</td></tr>)}
        <tr><th scope="row">{t("Lợi suất nếu chi phí ×2", "Return with costs ×2")}</th><td>{pct(stressed.net)}</td><td>{pct(stressedBenchmark.net)}</td></tr>
      </tbody>
    </table>
    <p className="trade-fine">{t("Sharpe dùng lãi phi rủi ro 0 và độ lệch chuẩn mẫu, không quy năm. MDD tính từ vốn đầu và giá trị cuối mỗi phiên. Đường chuẩn mua lúc mở đầu đoạn, cùng quy tắc làm tròn và tất toán.",
      "Sharpe uses a zero risk-free rate, sample deviation and no annualisation. MDD uses initial and end-of-session values. The benchmark buys at the first open with the same lot rounding and liquidation rule.")}</p>
    <details>
      <summary>{t("Nhật ký khớp của chiến lược", "Strategy fill log")} · {portfolio.fills.length}</summary>
      {!portfolio.fills.length ? <p>{t("Chưa có giao dịch. Xem tín hiệu và sức mua trong bảng dữ liệu.", "No trades. Inspect signals and buying power in the data table.")}</p> :
        <div className="trade-scroll" tabIndex={0} role="region" aria-label={t("Chi tiết khớp lệnh", "Fill details")}>
          <table>
            <caption>{t("Giá tham chiếu trước chi phí", "Reference prices before costs")}</caption>
            <thead><tr><th>{t("Phiên", "Session")}</th><th>{t("Khớp", "Fill")}</th><th>{t("Lượng", "Units")}</th><th>{t("Giá", "Price")}</th><th>{t("Chi phí", "Cost")}</th><th>{t("Tiền còn", "Cash left")}</th></tr></thead>
            <tbody>{portfolio.fills.map(f => <tr key={f.date + f.when}>
              <td>{f.date}</td><td>{f.side === "buy" ? t("Mua đầu phiên", "Buy at open") : f.when === "close" ? t("Bán cuối phiên", "Sell at close") : t("Bán đầu phiên", "Sell at open")}</td>
              <td>{number(f.quantity)}</td><td>{number(f.price, 6)}</td><td>{number(f.cost, 4)}</td><td>{number(f.cash, 4)}</td>
            </tr>)}</tbody>
          </table>
        </div>}
    </details>
    <section className="trade-mc" aria-labelledby="trade-mc-title">
      <h4 id="trade-mc-title">Monte Carlo · {number(mc.paths)} {t("đường vốn", "paths")}</h4>
      <p>{t("Lấy mẫu lại theo cặp lợi suất ròng từng phiên của chiến lược và chuẩn, theo khối tròn có hoàn lại. Mỗi đường có số phiên bằng đoạn đang xem.",
        "Resample paired net strategy and benchmark returns in circular blocks with replacement. Each path spans the selected segment’s session count.")}</p>
      <p className="trade-fine">{t("Hạt giống", "Seed")} {mc.seed} · {t("Độ dài khối", "Block length")} {mc.block} · {t("Phân vị theo hạng làm tròn lên", "Nearest-rank percentiles")}</p>
      <div className="trade-percentiles" role="group" aria-label={t("Phân vị lợi suất cuối kỳ", "Terminal return percentiles")}>
        {tail.map((v, i) => <div key={i}><b>{["P5", "P50", "P95"][i]}</b>
          <span><i style={{ left: (v < 0 ? 50 + 50 * v / extent : 50) + "%", width: 50 * Math.abs(v) / extent + "%", background: v < 0 ? "var(--clay)" : "var(--accent)" }} /></span><b>{pct(v)}</b></div>)}
      </div>
      <p>{t("Đường kết thúc dưới vốn đầu", "Paths ending below initial capital")} <b>{mc.below}/{mc.paths} ({pct(mc.below / mc.paths)})</b> · {t("MDD ở P95", "P95 MDD")} <b>{pct(mc.drawdown95)}</b></p>
      <p className="trade-fine">{t("P5 và P95 mô tả hai phía của phân bố mô phỏng. Tỷ lệ đường lỗ không phải xác suất mất tiền trong tương lai. Kết quả có thể đổi khi thay độ dài khối hoặc chế độ thị trường.",
        "P5 and P95 describe the tails of simulated outcomes. The loss fraction is not a forecast probability. Results can shift with block length or market regime.")}</p>
    </section>
    <div className="trade-receipt">
      <h4>{t("Có bằng chứng về lợi thế chưa?", "Is there evidence of an edge?")}</h4>
      <p><b>{Object.values(checks).every(Boolean)
        ? t("Đạt tiêu chí sàng lọc trên đoạn này. Vẫn cần kiểm định độc lập.", "This segment passes the screen. Independent testing is still needed.")
        : t("Chưa đạt đủ tiêu chí trên đoạn này.", "This segment fails at least one criterion.")}</b></p>
      <p>{t("MDD so với giới hạn", "MDD versus limit")} <b>{pct(portfolio.drawdown.maximum)} / {pct(riskLimit)}</b> · {checks.risk ? t("Đạt", "Pass") : t("Trượt", "Fail")}</p>
      <p>{t("Trung bình chênh lệch ròng mỗi phiên", "Mean net gap per session")} <b>{bp(report.meanGap)}</b> · P5–P95 <b>{bp(mc.gap05)} → {bp(mc.gap95)}</b></p>
      <p>{t("Chênh lệch lợi suất cả kỳ khi chi phí gấp đôi", "Total return gap at double costs")} <b>{points(report.stressedGap)}</b></p>
      <ul>
        {!checks.executable && <li>{t("Có lượt không giao dịch được, thiếu vốn hoặc vượt khối lượng phiên.", "A run has no round trips, insufficient cash or excessive volume.")}</li>}
        {!checks.mean && <li>{t("Chênh lệch bình quân mỗi phiên không dương.", "The mean gap per session is non-positive.")}</li>}
        {portfolio.net < 0 && report.gap > 0 && <li>{t("Chiến lược mất tiền dù giảm ít hơn mua và giữ.", "The strategy lost money despite losing less than buy and hold.")}</li>}
        {report.gap <= 0 && <li>{t("Lợi suất ròng cả kỳ chưa vượt chuẩn.", "Net return does not beat the benchmark for the segment.")}</li>}
        {report.stressedGap <= 0 && <li>{t("Chiến lược không vượt chuẩn khi nhân đôi chi phí.", "The strategy does not outperform under doubled costs.")}</li>}
        <li>{mc.gap05 <= 0
          ? t("P5 của chênh lệch bình quân không dương. Mô phỏng vẫn cho thấy khả năng không có lợi thế.", "The lower tail of the average gap is non-positive. Simulated paths still allow no advantage.")
          : t("P5 của chênh lệch bình quân dương trong mô phỏng. Cần kiểm định riêng có xét số lần thử và phụ thuộc theo thời gian.", "The simulated P5 mean gap is positive. A separate test must address multiple trials and serial dependence.")}</li>
        {!holdout && <li>{t("Đang xem dữ liệu phát triển hoặc lựa chọn. Chưa dùng đoạn này để xác nhận.", "Development or validation results are for research, not confirmation.")}</li>}
        {seen && <li>{t("Đã xem mẫu cuối trước khi đổi quy tắc hoặc dữ liệu. Cần mẫu mới để xác nhận.", "A final sample has already been viewed before changing the rules or data. Confirmation needs fresh data.")}</li>}
      </ul>
      <strong>{isDemo ? t("Dữ liệu giả lập không xác nhận lợi thế trên thị trường thật.", "Synthetic data cannot confirm a real market edge.")
        : t("Chưa thể xác nhận lợi thế. Kiểm tra dữ liệu gốc, các lần thử và giao dịch tiến về trước bằng vốn ảo.", "An edge is not established. Audit the source, prior trials and forward paper trades.")}</strong>
    </div>
  </section>;
}
