import { useMemo, useRef, useState } from "react";
import { bootstrap, compare, defaults, ledgerCsv, screen, type Rules } from "./backtest.ts";
import { demoBars, header, parseSeries, serializeBars, splitSeries, type Bar, type DataIssue, type Segment } from "./series.ts";
import { Dashboard } from "./Dashboard.tsx";
import type { Tr } from "./reading.ts";
import python from "./strategy.py?raw";

const demo = demoBars();
const demoCsv = serializeBars(demo);
const segments = ["development", "validation", "test"] as const;

function download(name: string, data: string, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function configuredPython(rules: Rules, block: number, riskLimit: number) {
  return python.replace(/^(CAPITAL, WINDOW, RULE, FEE_BP, DRAG_BP, BLOCK, MAX_DD = ).+$/m, (_, prefix: string) =>
    prefix + [rules.capital, rules.window, JSON.stringify(rules.side), rules.feeBp, rules.frictionBp, block, riskLimit].join(", "));
}

type Note = {
  source: string;
  from: string;
  to: string;
  rules: Rules;
  block: number;
  strategy: number;
  benchmark: number;
  drawdown: number;
  sharpe: number | null;
  stressedGap: number;
  simulatedLossFraction: number;
  meanGap: number;
  riskLimit: number;
  checks: ReturnType<typeof screen>;
  audit: string[];
  exploratory: boolean;
  seed: number;
  paths: number;
  synthetic: boolean;
};

export function StrategyLab({ t, locale, active }: { t: Tr; locale: string; active: boolean }) {
  const [source, setSource] = useState<{ bars: Bar[]; name: string }>({ bars: demo, name: "" });
  const [error, setError] = useState<{ issue: DataIssue; line?: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [rules, setRules] = useState(defaults);
  const [segment, setSegment] = useState<Segment>("development");
  const [block, setBlock] = useState(5);
  const [riskLimit, setRiskLimit] = useState(0.12);
  const [records, setRecords] = useState<Note[]>([]);
  const [changed, setChanged] = useState(false);
  const [audit, setAudit] = useState<number[]>([]);
  const job = useRef(0);
  const { bars } = source;
  const cuts = splitSeries(bars.length);
  const { start, end } = cuts[segment];
  const locked = segment === "test";
  const isDemo = bars === demo;
  const now = useMemo(() => {
    if (!active) return null;
    try {
      const report = compare(bars, splitSeries(bars.length)[segment], rules);
      const simulation = bootstrap(report.strategy.returns, report.benchmark.returns, block);
      return { report, simulation };
    } catch (err) {
      if (err instanceof RangeError) return null;
      throw err;
    }
  }, [active, bars, segment, rules, block]);
  if (!active) return null;
  const code = configuredPython(rules, block, riskLimit);
  const labels = {
    development: t("Phát triển", "Development"),
    validation: t("Lựa chọn", "Validation"),
    test: t("Mẫu cuối", "Holdout"),
  };
  const problems: Record<DataIssue, string> = {
    header: t("Dòng đầu cần đúng sáu tên cột theo mẫu.", "Use exactly the six example column names in the first row."),
    count: t("Cần từ 120 đến 3.000 phiên, ngoài dòng tiêu đề.", "Supply 120 to 3,000 sessions plus the header."),
    fields: t("Cần sáu trường phân cách bằng dấu phẩy.", "Expected six comma-separated fields."),
    date: t("Ngày không hợp lệ. Dùng YYYY-MM-DD.", "Invalid date. Use YYYY-MM-DD."),
    sequence: t("Ngày trùng hoặc không tăng dần. Kiểm tra bản gốc.", "Duplicate or out-of-order date. Check the original records."),
    prices: t("Kiểm tra giá từ 0,01 đến 100 triệu, tối đa 6 số lẻ. Giá mở và đóng phải ở giữa đáy và đỉnh, kể cả hai đầu.", "Use prices from 0.01 to 100 million with up to 6 decimals. The open and close must be within the low and high, inclusive."),
    volume: t("Khối lượng phải là số nguyên dương. Kiểm tra phiên ngừng giao dịch.", "Volume must be a positive integer. Check for halts."),
    size: t("Chọn tệp CSV không quá 500 kB.", "Choose a CSV of at most 500 kB."),
    read: t("Không đọc được tệp. Thử lưu thành CSV UTF-8.", "Cannot read the file. Try saving it as UTF-8 CSV."),
  };

  function revised() {
    if (records.length) setChanged(true);
    setAudit([]);
  }

  function switchBars(newBars: Bar[], name: string) {
    job.current++;
    setBusy(false);
    setError(null);
    setSource({ bars: newBars, name });
    setSegment("development");
    revised();
  }

  async function load(file: File) {
    const id = ++job.current;
    setBusy(true);
    setError(null);
    try {
      if (file.size > 500_000) { setError({ issue: "size" }); return; }
      const contents = await file.text();
      if (id !== job.current) return;
      const result = parseSeries(contents);
      if ("issue" in result) setError(result);
      else if (result.bars.length === demo.length && serializeBars(result.bars) === demoCsv) switchBars(demo, "");
      else switchBars(result.bars, file.name);
    } catch {
      if (id === job.current) setError({ issue: "read" });
    } finally {
      if (id === job.current) setBusy(false);
    }
  }

  function edit(patch: Partial<Rules>) {
    setRules(prev => ({ ...prev, ...patch }));
    revised();
  }

  function openHoldout() {
    if (locked || busy || error) return;
    const last = cuts.test;
    try {
      const out = compare(bars, last, rules);
      const mc = bootstrap(out.strategy.returns, out.benchmark.returns, block);
      const note = {
        source: source.name || "BTX-synthetic", from: bars[last.start]!.date, to: bars[last.end - 1]!.date,
        rules, block, strategy: out.strategy.net, benchmark: out.benchmark.net,
        drawdown: out.strategy.drawdown.maximum, sharpe: out.strategy.sharpe,
        stressedGap: out.stressedGap, simulatedLossFraction: mc.below / mc.paths,
        meanGap: out.meanGap, riskLimit, checks: screen(out, riskLimit), audit: audit.map(i => auditItems[i]!),
        exploratory: changed, seed: mc.seed, paths: mc.paths, synthetic: isDemo,
      };
      setRecords(prev => [...prev, note]);
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
    }
    setSegment("test");
  }

  const range = (label: string, value: number, max: number, set: (v: number) => void) => <label>
    <span>{label} · <b>{value} bp</b></span>
    <input type="range" min="0" max={max} value={value} aria-label={label} onChange={e => set(e.currentTarget.valueAsNumber)} />
  </label>;
  const auditItems = [
    t("Ngày công bố, múi giờ, lịch phiên, cổ tức và chia tách đã đối chiếu.", "Publication times, time zones, trading calendar, dividends and splits checked."),
    t("Danh sách tài sản đúng từng thời điểm, kể cả tài sản không còn giao dịch.", "Point-in-time universe checked, including delisted assets."),
    t("Không dùng giá hoặc bản sửa tương lai. Đã thử thay dữ liệu về sau.", "No future prices or revisions. Later observations perturbed to check leakage."),
    t("Đã ghi các cấu hình thử, giai đoạn không thuận lợi và chi phí cao hơn.", "Trial configurations, adverse periods and higher costs documented."),
    t("Đã chốt chỉ tiêu, giới hạn rủi ro và điều kiện bác bỏ trước khi mở mẫu cuối.", "Primary metric, risk limit and rejection criteria fixed before opening the holdout."),
  ];
  return <section className="trade-panel" aria-labelledby="trade-test-heading">
    <h3 id="trade-test-heading">{t("Kiểm định chiến lược bằng vốn ảo", "Backtest with virtual capital")}</h3>
    <p>{t("Thử giả thuyết giá có xu hướng tiếp diễn hoặc đảo chiều. So lợi suất ròng từng phiên với mua và giữ. Chọn quy tắc trên hai đoạn đầu rồi khóa trước khi mở mẫu cuối.",
      "Test whether price trends persist or reverse. Compare net session returns with buy and hold. Choose a rule on the first two segments and freeze it before opening the holdout.")}</p>
    <div className="trade-spread"><strong>{isDemo ? t("BTX · dữ liệu giả lập", "BTX · synthetic data") : source.name}</strong>
      <span>{bars.length} {t("phiên", "sessions")} · {bars[0]!.date} → {bars[bars.length - 1]!.date}</span></div>
    <details>
      <summary>{t("Dữ liệu, kiểm tra CSV và giả định", "Data, CSV validation and assumptions")}</summary>
      <p>{t("Bộ mẫu tạo bằng hạt giống 2112, chỉ bỏ cuối tuần, không theo lịch nghỉ của sàn nào. Nhập một chuỗi thời gian từ máy để thay thế. Dữ liệu được xử lý trong trình duyệt, không gửi đến broker hoặc máy chủ.",
        "The example uses seed 2112 and omits weekends only, without an exchange holiday calendar. Replace it with one local series. Data are processed in the browser and never sent to a broker or server.")}</p>
      <pre><code>{header}{"\n"}2024-01-02,100,102,99,101,200000</code></pre>
      <p>{t("CSV UTF-8 tối đa 500 kB, 120–3.000 dòng dữ liệu, ngày tăng nghiêm ngặt, dấu chấm thập phân, không có dấu phân cách hàng nghìn hay dấu ngoặc kép. Dùng giá cùng cơ sở. Kiểm tra riêng lịch nghỉ, phiên thiếu, sự kiện doanh nghiệp và tính khả dụng dữ liệu.",
        "Use a UTF-8 CSV up to 500 kB with 120–3,000 rows, strictly increasing dates, decimal points, no thousands separators or quotes. Use consistent prices. Independently check holidays, missing sessions, corporate actions and data availability.")}</p>
      <label>{t("Chọn tệp OHLCV", "Choose an OHLCV file")}
        <input type="file" accept=".csv,text/csv" disabled={locked || busy} onChange={e => {
          const file = e.currentTarget.files?.[0];
          e.currentTarget.value = "";
          if (file) void load(file);
        }} />
      </label>
      <div className="trade-actions">
        <button type="button" disabled={locked} onClick={() => switchBars(demo, "")}>{t("Dùng lại dữ liệu mẫu", "Restore demo data")}</button>
        <button type="button" onClick={() => download("prices.csv", serializeBars(bars), "text/csv")}>{t("Tải toàn bộ prices.csv", "Download full prices.csv")}</button>
      </div>
      <p className="trade-fine">{t("Tệp chứa cả mẫu cuối. Không xem trước giá của đoạn đó khi đang chọn quy tắc.", "The file includes the holdout. Avoid inspecting its prices while selecting the rule.")}</p>
    </details>
    {busy && <p role="status">{t("Đang đọc tệp…", "Reading file…")}</p>}
    {error && <div role="alert">
      <p>{error.line && t("Dòng", "Line") + " " + error.line + ". "}{problems[error.issue]} {t("Tệp mới chưa được dùng.", "The new file was not applied.")}</p>
      <button type="button" onClick={() => setError(null)}>{t("Giữ dữ liệu trước", "Keep previous data")}</button>
    </div>}
    <fieldset className="trade-controls" disabled={locked || busy}>
      <legend>{t("Quy tắc và chi phí mỗi chiều", "Rules and per-side costs")}</legend>
      <label>{t("Vốn ảo ban đầu", "Initial virtual cash")}
        <select value={rules.capital} onChange={e => edit({ capital: Number(e.currentTarget.value) })}>
          {[1000, 10000, 50000, 100000, 1000000].map(cash => <option key={cash} value={cash}>{cash.toLocaleString(locale)}</option>)}
        </select>
      </label>
      <label>{t("Tín hiệu giữ tài sản", "Long signal")}
        <select value={rules.side} onChange={e => edit({ side: e.currentTarget.value as Rules["side"] })}>
          <option value="trend">{t("Xu hướng · đóng > SMA", "Trend · close > SMA")}</option>
          <option value="reversal">{t("Đảo chiều · đóng < SMA", "Reversal · close < SMA")}</option>
        </select>
      </label>
      <label>{t("Cửa sổ SMA (phiên)", "SMA window (sessions)")}
        <select value={rules.window} onChange={e => edit({ window: Number(e.currentTarget.value) })}>
          {[5, 10, 20].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label>{t("Khối Monte Carlo (phiên)", "Monte Carlo block (sessions)")}
        <select value={block} onChange={e => { setBlock(Number(e.currentTarget.value)); revised(); }}>
          {[1, 5, 10].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
      {range(t("Phí giao dịch", "Commission"), rules.feeBp, 100, feeBp => edit({ feeBp }))}
      {range(t("Nửa spread và trượt giá", "Half-spread and slippage"), rules.frictionBp, 100, frictionBp => edit({ frictionBp }))}
      <label>{t("Giới hạn MDD giả định", "Experimental MDD limit")}
        <select value={riskLimit} onChange={e => { setRiskLimit(Number(e.currentTarget.value)); revised(); }}>
          {[5, 10, 12, 15, 20, 30].map(n => <option key={n} value={n / 100}>{n}%</option>)}
        </select>
      </label>
    </fieldset>
    <p className="trade-fine">{t("1 bp = 0,01%. Phí và hao hụt tính trên giá trị mỗi lần mua hoặc bán. Tín hiệu dùng giá đóng hôm trước, khớp ở giá mở kế tiếp. Bằng SMA thì giữ tiền. Mua số nguyên tối đa, không vay, không cộng lãi tiền mặt, thuế hay cổ tức riêng.",
      "1 bp = 0.01%. Both costs apply to each buy and sell. Signals use the previous close and fill at the next open. Equality means cash. Use the maximum whole units, without leverage, cash interest, taxes or separate dividends.")}</p>
    <p className="trade-fine">{t("Dùng 20 phiên đầu làm lịch sử chỉ báo. Mỗi đoạn bắt đầu lại bằng tiền mặt, được đọc lịch sử giá trước đó và tất toán ở giá đóng cuối đoạn. Không nối ba đường vốn. Giả định đủ thanh khoản.",
      "Use 20 initial sessions as indicator history. Each segment restarts in cash, can read earlier prices and liquidates at its final close. Do not splice the equity paths. Sufficient liquidity is assumed.")}</p>
    <div className="trade-split" role="group" aria-label={t("Chia mẫu theo thời gian", "Chronological split")}>
      {segments.map(key => <button type="button" key={key} aria-pressed={segment === key} disabled={key === "test" || locked || busy}
        onClick={() => setSegment(key)}>
        {labels[key]} <span>{cuts[key].end - cuts[key].start} {t("phiên", "sessions")}</span>
      </button>)}
    </div>
    <div className="trade-gate">
      <p>{t("Chốt tiêu chí trước khi xem mẫu cuối. Yêu cầu có giao dịch khả thi trong cả bốn lượt, chênh lệch ròng bình quân mỗi phiên dương, tổng lợi suất vượt chuẩn ở cả hai mức chi phí và MDD ban đầu không quá giới hạn đã chọn.",
        "Set criteria before opening the holdout. Require feasible trades in all four runs, a positive mean net gap per session, higher total returns than the benchmark at both cost levels and original MDD within the selected limit.")}</p>
      <details>
        <summary>{t("Tự kiểm tra thiên lệch", "Bias self-audit")} · {audit.length}/{auditItems.length}</summary>
        {auditItems.map((item, i) => <label key={i}><input type="checkbox" checked={audit.includes(i)} onChange={e =>
          setAudit(e.currentTarget.checked ? [...audit, i] : audit.filter(n => n !== i))} />{item}</label>)}
        <p>{t("Đây là ghi chú tự đánh giá, không phải chứng nhận của phần mềm. Đổi giả định sẽ bỏ đánh dấu.", "These are self-checks, not software certification. Changing assumptions clears the marks.")}</p>
      </details>
      {!locked ? <button type="button" className="trade-primary" disabled={busy || !!error || !now} onClick={openHoldout}>
        {t("Khóa quy tắc và mở mẫu cuối", "Freeze rules and open holdout")}
      </button> : <button type="button" onClick={() => { setSegment("validation"); setChanged(true); }}>{t("Mở khóa để thăm dò lại", "Unlock for exploration")}</button>}
      <p className="trade-fine">{locked
        ? t("Đã khóa thông số. Nếu điều chỉnh sau khi xem, hãy dùng mẫu mới để xác nhận.", "Settings frozen. Changes after viewing need fresh data for confirmation.")
        : t("Chỉ mở mẫu cuối sau khi đã chốt quy tắc. Kết quả tự cập nhật trên đoạn đang chọn.", "Open the holdout only after fixing the rule. Results update for the selected segment.")}</p>
    </div>
    {records.length > 0 && <details>
      <summary>{t("Nhật ký mở mẫu cuối trong phiên này", "Holdout log for this session")} · {records.length}</summary>
      <ol>{records.map((entry, i) => <li key={i}>{entry.source} · {entry.from} → {entry.to} · {entry.rules.side === "trend" ? ">" : "<"} SMA({entry.rules.window}) · {entry.rules.feeBp + entry.rules.frictionBp} bp · {(100 * entry.strategy).toLocaleString(locale, { maximumFractionDigits: 2 })}%</li>)}</ol>
      <button type="button" onClick={() => download("experiments.json", JSON.stringify(records, null, 2), "application/json")}>{t("Tải nhật ký JSON", "Download JSON log")}</button>
    </details>}
    {!error && !busy && <>
      <h4>{labels[segment]} · {bars[start]!.date} → {bars[end - 1]!.date}</h4>
      {now ? <>
        <Dashboard report={now.report} simulation={now.simulation} locale={locale} t={t} isDemo={isDemo} holdout={locked} seen={changed} riskLimit={riskLimit} />
        <button type="button" onClick={() => download("ledger-" + segment + ".csv", ledgerCsv(now.report, bars, start), "text/csv")}>
          {t("Tải sổ giao dịch và đường vốn CSV", "Download ledger and equity CSV")}
        </button>
      </> : <p role="alert">{t("Giá trị vượt giới hạn tính toán. Kiểm tra đơn vị giá, dữ liệu chia tách hoặc chọn lại bộ mẫu.", "Numeric limits exceeded. Check price units and splits or restore the demo.")}</p>}
    </>}
    <details>
      <summary>{t("Tự viết mã Python và dựng dashboard", "Reproduce in Python and build a dashboard")}</summary>
      <ol>
        <li>{t("Tải mã và dữ liệu vào cùng thư mục. Chương trình dùng Python 3.10 trở lên, không cần cài thư viện. Tệp mã mang theo thông số hiện tại.", "Download both files into one folder. The script uses Python 3.10 or later with no external packages. It includes the selected settings.")}</li>
        <li>{t("Chạy lệnh bên dưới để xuất hai đoạn đầu. Chỉ thêm --test khi đã khóa quy tắc. Tùy chọn --csv ghi tệp mới, không ghi đè tệp đã có.", "Run the command below to export the first two segments. Add --test only after freezing the rules. The --csv option creates new files and does not overwrite existing ones.")}</li>
        <li>{t("Trong bảng tính, mở equity-validation.csv. Vẽ date trên trục ngang, strategy và benchmark trên cùng trục dọc. Vẽ drawdown ở biểu đồ phần trăm riêng, bắt đầu từ 0.", "Open equity-validation.csv in a spreadsheet. Plot date horizontally and strategy and benchmark on one vertical axis. Plot drawdown separately as percentages from zero.")}</li>
        <li>{t("Đối chiếu vốn cuối và giá trị lớn nhất cột drawdown với bảng trên. Với net_return, chia AVERAGE cho STDEV.S khi có từ hai kỳ và mẫu số dương. Ghi rõ giai đoạn, dữ liệu, phiên bản luật và chi phí.", "Match ending capital and maximum drawdown to the dashboard. For net_return divide AVERAGE by STDEV.S when there are at least two periods and positive deviation. Record the dates, data source, rule version and costs.")}</li>
      </ol>
      <pre><code>python strategy.py prices.csv --csv</code></pre>
      <div className="trade-actions">
        <button type="button" onClick={() => download("strategy.py", code, "text/plain")}>{t("Tải mã strategy.py", "Download strategy.py")}</button>
        <button type="button" onClick={() => download("prices.csv", serializeBars(bars), "text/csv")}>{t("Tải dữ liệu prices.csv", "Download prices.csv")}</button>
      </div>
      <details><summary>{t("Đọc mã nguồn", "Read source code")}</summary><pre tabIndex={0}><code>{code}</code></pre></details>
    </details>
  </section>;
}
