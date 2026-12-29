import { useDeferredValue, useMemo, useState } from "react";
import { ladder, positionDefaults, scenario, type MarginMode, type PositionInputs, type Side } from "./position.ts";
import "./position.css";

type Lang = "vi" | "en";
type NumberKey = Exclude<keyof PositionInputs, "side" | "mode">;

const CURVE_MIN = -50;
const CURVE_MAX = 50;

// Building an Intl.NumberFormat is slow on weak phones, and one render formats dozens of numbers.
const formats = new Map<string, Intl.NumberFormat>();
function formatter(locale: string, digits: number) {
  const key = locale + digits;
  let format = formats.get(key);
  if (!format) formats.set(key, format = new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }));
  return format;
}

export function PositionLab({ lang }: { lang: Lang }) {
  // `live` follows the slider at once; the results, chart and table follow `inputs`, which React may
  // render a moment later so the thumb keeps moving smoothly on a slow phone.
  const [live, setInputs] = useState(positionDefaults);
  const inputs = useDeferredValue(live);
  const set = (delta: Partial<PositionInputs>) => setInputs(current => ({ ...current, ...delta }));
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const locale = lang === "vi" ? "vi-VN" : "en-GB";
  const num = (value: number, digits = 2) => formatter(locale, digits).format(value);

  const range = (key: NumberKey, label: string, min: number, max: number, step: number, unit = "") => (
    <label className="pos-range">
      <span>{label} <b>{num(live[key], step < 1 ? 2 : 0)}{unit}</b></span>
      <input type="range" aria-label={label} value={live[key]} min={min} max={max} step={step}
        onChange={e => set({ [key]: e.currentTarget.valueAsNumber })} />
    </label>
  );
  const choice = <T extends string>(key: "side" | "mode", value: T, label: string) => (
    <button type="button" aria-pressed={live[key] === value} onClick={() => set({ [key]: value })}>{label}</button>
  );

  const view = useMemo(() => {
    const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
    const num = (value: number, digits = 2) => formatter(lang === "vi" ? "vi-VN" : "en-GB", digits).format(value);
    const x = (value: number) => num(value) + "×";
    const run = scenario(inputs);
    const { sized, liq } = run;
    const rows = ladder(inputs).map(row => ({ ...row, selected: row[inputs.mode] }));
    const ladderPrice = (item: typeof liq) => !item.affordable ? tr("Thiếu vốn", "No funds")
      : item.instant ? tr("Ngay", "At once") : item.price === null ? "—" : num(item.price);
    const other = inputs.mode === "isolated" ? "cross" : "isolated";
    const isolated = scenario({ ...inputs, mode: "isolated" }).liq;
    const cross = scenario({ ...inputs, mode: "cross" }).liq;
    const pool = inputs.wallet * (1 - inputs.otherLossPct / 100);
    const available = inputs.mode === "cross" ? pool : inputs.wallet;
    const needLeverage = Math.ceil(sized.notional / available * 100) / 100;
    const stopMove = -sized.sign * inputs.stopPct;
    const liqText = (value: typeof liq) => value.instant ? tr("Ngay khi mở", "Immediately")
      : value.price === null ? tr("Không có (giá không thể về mức đó)", "None (price cannot reach it)")
      : `${num(value.price)} (${num(value.distancePct!)}%)`;
  
    let status: { text: string; bad: boolean };
    if (!liq.affordable) {
      status = { bad: true, text: tr(
        `Không đủ ký quỹ: cần ${num(liq.initial)}, đang có ${num(available)}. Cần đòn bẩy tối thiểu ${x(needLeverage)}, hoặc giảm rủi ro hay nới cắt lỗ.`,
        `Not enough margin: ${num(liq.initial)} needed, ${num(available)} available. You need at least ${x(needLeverage)} leverage, or less risk or a wider stop.`) };
    } else if (liq.instant) {
      status = { bad: true, text: tr(
        "Ký quỹ không phủ nổi ký quỹ duy trì, vị thế bị thanh lý ngay khi mở.",
        "The margin cannot cover the maintenance requirement, so the position is liquidated on opening.") };
    } else if (!liq.stopSafe) {
      status = { bad: true, text: tr(
        `Giá thanh lý ${num(liq.price!)} nằm trước giá cắt lỗ ${num(sized.stop)}. Sàn thanh lý trước khi lệnh cắt lỗ kịp chạm, và mất toàn bộ ký quỹ.`,
        `Liquidation at ${num(liq.price!)} comes before your stop at ${num(sized.stop)}. The exchange closes the position before the stop is reached, and the whole margin is lost.`) };
    } else {
      status = { bad: false, text: tr(
        `Cắt lỗ chạm trước giá thanh lý. Nếu cắt lỗ khớp, bạn mất đúng ${num(sized.risk)} (${num(inputs.riskPct)}% ví).`,
        `The stop is reached before liquidation. If it fills you lose exactly ${num(sized.risk)} (${num(inputs.riskPct)}% of the wallet).`) };
    }
  
    // Account value against price, for the selected margin mode.
    const points = Array.from({ length: CURVE_MAX - CURVE_MIN + 1 }, (_, k) => {
      const move = CURVE_MIN + k;
      return { move, value: scenario({ ...inputs, movePct: move }).accountAfter / inputs.wallet * 100 };
    });
    const top = Math.max(100, ...points.map(p => p.value)) + 5;
    const bottom = Math.min(0, ...points.map(p => p.value)) - 5;
    const px = (move: number) => 36 + (move - CURVE_MIN) / (CURVE_MAX - CURVE_MIN) * 290;
    const py = (value: number) => 12 + (top - value) / (top - bottom) * 126;
    const marker = (move: number, label: string, color: string, row: number) => move >= CURVE_MIN && move <= CURVE_MAX && (
      <g key={label}>
        <line x1={px(move)} x2={px(move)} y1="12" y2="138" stroke={color} strokeDasharray="4 3" />
        <text x={px(move)} y={22 + row * 11} fontSize="10" fill={color} textAnchor={move > 20 ? "end" : "start"} dx={move > 20 ? -3 : 3}>{label}</text>
      </g>);
    const liqMove = liq.price === null ? null : (liq.price / inputs.entry - 1) * 100;
  
    const summary = <>
      <dl className="pos-out">
        {([
          [tr("Khối lượng (đơn vị)", "Position size (units)"), num(sized.qty, 4)],
          [tr("Giá trị vị thế", "Position value"), num(sized.notional)],
          [tr("Đòn bẩy hiệu dụng (giá trị ÷ ví)", "Effective leverage (value ÷ wallet)"), x(sized.notional / inputs.wallet)],
          [tr("Ký quỹ ban đầu", "Initial margin"), num(liq.initial)],
          [tr("Giá cắt lỗ", "Stop price"), num(sized.stop)],
          [tr("Lỗ nếu cắt lỗ khớp", "Loss if the stop fills"), num(sized.risk)],
          [tr("Giá thanh lý, isolated", "Liquidation price, isolated"), liqText(isolated)],
          [tr("Giá thanh lý, cross", "Liquidation price, cross"), liqText(cross)],
        ] as const).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <p className="pos-status" role="status" data-bad={status.bad}>{status.text}</p>
    </>;
    const afterMove = <>
      <dl className="pos-out">
        {([
          [tr("Lãi lỗ nổi", "Floating P/L"), run.liquidated ? tr("Bị thanh lý", "Liquidated") : num(run.pnl)],
          [tr("Lãi lỗ trên ký quỹ", "Return on margin"), `${num(run.roePct, 1)}%`],
          [tr("Tài khoản sau khi đóng", "Account after closing"), num(run.accountAfter)],
        ] as const).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <svg viewBox="0 0 340 168" role="img" className="pos-chart"
        aria-label={tr(`Tài khoản theo giá, chế độ ${inputs.mode}. Giá thanh lý ${liq.price === null ? "không có" : num(liq.price)}.`,
          `Account against price, ${inputs.mode} mode. Liquidation price ${liq.price === null ? "none" : num(liq.price)}.`)}>
        <line x1="36" x2="326" y1={py(100)} y2={py(100)} stroke="var(--line)" />
        <line x1="36" x2="326" y1={py(0)} y2={py(0)} stroke="var(--line)" />
        <text x="32" y={py(100) + 3} fontSize="9" textAnchor="end" fill="var(--muted)">100%</text>
        <text x="32" y={py(0) + 3} fontSize="9" textAnchor="end" fill="var(--muted)">0%</text>
        <polyline fill="none" stroke="var(--accent)" strokeWidth="2"
          points={points.map(p => `${px(p.move).toFixed(1)},${py(p.value).toFixed(1)}`).join(" ")} />
        {marker(stopMove, tr("Cắt lỗ", "Stop"), "var(--clay)", 0)}
        {liqMove !== null && !liq.instant && marker(liqMove, tr("Thanh lý", "Liquidation"), "var(--ink)", 1)}
        {marker(inputs.movePct, tr("Giá hiện tại", "Now"), "var(--accent)", 2)}
        <text x="36" y="160" fontSize="9" fill="var(--muted)">{CURVE_MIN}%</text>
        <text x="326" y="160" fontSize="9" fill="var(--muted)" textAnchor="end">+{CURVE_MAX}%</text>
        <text x="181" y="160" fontSize="9" fill="var(--muted)" textAnchor="middle">{tr("Giá so với giá vào · tài khoản (% ví)", "Price vs entry · account (% of wallet)")}</text>
      </svg>
    </>;
    const ladderView = <>
      <h4>{tr("Cùng một lệnh, đổi đòn bẩy", "The same order at other leverages")}</h4>
      <div className="pos-scroll">
        <table>
          <caption>{tr(`Khối lượng ${num(sized.qty, 4)} và rủi ro ${num(sized.risk)} không đổi ở mọi dòng.`,
            `Size ${num(sized.qty, 4)} and risk ${num(sized.risk)} are the same on every row.`)}</caption>
          <thead><tr>
            <th scope="col">{tr("Đòn bẩy", "Leverage")}</th>
            <th scope="col">{tr("Ký quỹ", "Margin")}</th>
            <th scope="col">{tr("Thanh lý isolated", "Isolated liquidation")}</th>
            <th scope="col">{tr("Thanh lý cross", "Cross liquidation")}</th>
            <th scope="col">{tr("Cắt lỗ an toàn?", "Stop safe?")} ({inputs.mode})</th>
          </tr></thead>
          <tbody>{rows.map(({ leverage, isolated: iso, cross: crs, selected }) => (
            <tr key={leverage} aria-current={leverage === inputs.leverage ? "true" : undefined}>
              <th scope="row">{leverage}×</th>
              <td>{num(selected.initial)}{!selected.affordable && " ✕"}</td>
              <td>{ladderPrice(iso)}</td>
              <td>{ladderPrice(crs)}</td>
              <td>{!selected.affordable ? tr("Thiếu vốn", "No funds") : selected.stopSafe ? "✓" : tr("Không", "No")}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </>;
    return { summary, afterMove, ladderView, other, affordable: liq.affordable, price: run.price };
  }, [inputs, lang]);

  return (
    <section className="pos-lab policy" aria-labelledby="pos-title">
      <header>
        <span className="pos-kicker">{tr("Giao dịch có đòn bẩy · Mô phỏng", "Leveraged trading · Simulation")}</span>
        <h2 id="pos-title">{tr("Khối lượng, vị thế, đòn bẩy và ký quỹ", "Size, position, leverage and margin")}</h2>
        <p>{tr("Chọn mức rủi ro trước, khối lượng tính ra sau. Đòn bẩy chỉ quyết định bạn phải khóa bao nhiêu ký quỹ và giá thanh lý nằm gần hay xa. Giá vào là 100, đơn vị tiền là minh họa.",
          "Choose the risk first and the size follows. Leverage only decides how much margin is locked and how near liquidation sits. Entry price is 100 and money units are illustrative.")}</p>
      </header>
      <details className="pos-terms">
        <summary>{tr("Các khái niệm chính", "Key terms")}</summary>
        <dl>
          <div><dt>{tr("Khối lượng", "Size")}</dt><dd>{tr("Số đơn vị tài sản bạn mua hoặc bán.", "Units of the asset you buy or sell.")}</dd></div>
          <div><dt>{tr("Vị thế", "Position")}</dt><dd>{tr("Long là đặt giá lên, short là đặt giá xuống. Giá trị vị thế bằng khối lượng nhân giá.", "Long bets on a rise, short on a fall. Position value is size times price.")}</dd></div>
          <div><dt>{tr("Đòn bẩy", "Leverage")}</dt><dd>{tr("Giá trị vị thế chia ký quỹ ban đầu. Nó không đổi rủi ro nếu bạn giữ nguyên khối lượng.", "Position value divided by initial margin. It does not change risk if the size stays the same.")}</dd></div>
          <div><dt>{tr("Ký quỹ duy trì", "Maintenance margin")}</dt><dd>{tr("Mức vốn tối thiểu sàn bắt buộc giữ. Vốn của vị thế xuống tới đó thì bị thanh lý.", "The least equity the exchange requires. When the position falls to it, it is liquidated.")}</dd></div>
          <div><dt>Isolated</dt><dd>{tr("Mỗi vị thế có ký quỹ riêng. Mất tối đa phần đó.", "Each position has its own margin. You lose at most that amount.")}</dd></div>
          <div><dt>Cross</dt><dd>{tr("Cả ví chung một quỹ ký quỹ. Vị thế sống lâu hơn, nhưng thua lỗ có thể rút hết ví và lỗ của vị thế khác cũng ăn vào quỹ.", "The whole wallet backs every position. A position lasts longer, but a loss can drain the wallet and other positions’ losses eat into the pool.")}</dd></div>
        </dl>
      </details>
      <div className="pos-board">
        <div className="pos-choices" role="group" aria-label={tr("Hướng và chế độ ký quỹ", "Direction and margin mode")}>
          {choice<Side>("side", "long", "Long")}
          {choice<Side>("side", "short", "Short")}
          {choice<MarginMode>("mode", "isolated", "Isolated")}
          {choice<MarginMode>("mode", "cross", "Cross")}
        </div>
        <div className="pos-inputs">
          {range("wallet", tr("Ví", "Wallet"), 100, 5000, 100)}
          {range("riskPct", tr("Rủi ro mỗi lệnh (% ví)", "Risk per trade (% of wallet)"), 0.25, 5, 0.25)}
          {range("stopPct", tr("Khoảng cách cắt lỗ (%)", "Stop distance (%)"), 0.5, 20, 0.5)}
          {range("leverage", tr("Đòn bẩy", "Leverage"), 1, 100, 1, "×")}
          {range("mmrPct", tr("Ký quỹ duy trì (%)", "Maintenance margin (%)"), 0.1, 2, 0.1)}
          {range("feePct", tr("Phí mỗi chiều (%)", "Fee per side (%)"), 0, 0.2, 0.01)}
          {live.mode === "cross" && range("otherLossPct", tr("Lỗ nổi của vị thế khác (% ví)", "Other positions’ floating loss (% of wallet)"), 0, 90, 5)}
        </div>
        {view.summary}
        {view.affordable && <>
          <label className="pos-range pos-move">
            <span>{tr("Giá chạy tới", "Price moves to")} <b>{num(view.price)} ({num(live.movePct, 1)}%)</b></span>
            <input type="range" aria-label={tr("Biến động giá (%)", "Price move (%)")} value={live.movePct} min={CURVE_MIN} max={CURVE_MAX} step={0.5}
              onChange={e => set({ movePct: e.currentTarget.valueAsNumber })} />
          </label>
          {view.afterMove}
        </>}
        {view.ladderView}
        <ul className="pos-lessons">
          <li>{tr("Rủi ro do khoảng cách cắt lỗ và khối lượng quyết định. Kéo đòn bẩy không làm lỗ khi cắt lỗ thay đổi, nhưng đòn bẩy quá cao kéo giá thanh lý tới trước điểm cắt lỗ.",
            "Risk comes from the stop distance and the size. Moving leverage does not change the loss at the stop, but leverage that is too high puts liquidation before it.")}</li>
          <li>{tr(`Chế độ ${view.other === "cross" ? "cross" : "isolated"} cho kết quả khác ở hai dòng thanh lý trên. Cross đẩy giá thanh lý xa hơn nhưng đặt cả ví vào cuộc.`,
            `The ${view.other} mode gives the other liquidation line above. Cross pushes liquidation further out but puts the whole wallet at stake.`)}</li>
        </ul>
        <button type="button" className="pos-reset" onClick={() => setInputs(positionDefaults)}>{tr("Đặt lại", "Reset")}</button>
        <small>{tr("Mô hình đơn giản: hợp đồng tuyến tính, một vị thế, phí trừ vào ký quỹ, thanh lý mất toàn bộ ký quỹ. Chưa có phí qua đêm, quỹ bảo hiểm, giá đánh dấu hay ký quỹ duy trì theo bậc, nên giá thanh lý thật trên sàn sẽ khác. Đây là bài học toán, không phải lời khuyên đầu tư.",
          "Simplified model: a linear contract, one position, fees taken from margin, liquidation takes the whole margin. It leaves out funding, insurance funds, mark price and tiered maintenance margin, so real exchange liquidation prices differ. This is a maths lesson, not investment advice.")}</small>
      </div>
    </section>
  );
}
