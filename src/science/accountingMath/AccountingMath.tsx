import { financeText, type FinanceLanguage } from "../financeLocale.ts";
import { useId, useState } from "react";
import { parseNumber as parseInput } from "../personalFinance/PersonalFinance.tsx";
import "../personalFinance/personalFinance.css";
import { lessons } from "./copy.ts";
import { AccountingCycle } from "./AccountingCycle.tsx";
import { currentRatio, daysSalesOutstanding, decliningBalance, dupont, grossMargin, inventoryCosting, inventoryTurnover, quickRatio, straightLine } from "./model.ts";

function parseNumber(value: string) {
  const x = parseInput(value);
  return Number.isFinite(x) && Math.abs(x) <= Number.MAX_SAFE_INTEGER ? x : NaN;
}

function Field({ label, value, set, error }: { label: string; value: string; set: (v: string) => void; error?: string }) {
  const id = useId();
  return <div className="pf-field">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value}
      aria-invalid={Boolean(error)} aria-describedby={error ? id + "-e" : undefined}
      onChange={e => set(e.currentTarget.value)} />
    {error && <small id={id + "-e"} role="alert">{error}</small>}
  </div>;
}

/** Extra lessons and three tools for accounting maths. Defaults are hypothetical. */
export function AccountingMath({ lang }: { lang: FinanceLanguage }) {
  const tr = financeText(lang);
  const n = (x: number, d = 2) => x.toLocaleString(lang, { maximumFractionDigits: d });
  const bad = tr("Nhập một số hợp lệ.", "Enter a valid number.");
  const [a, setA] = useState({ cost: "120", salvage: "20", life: "5" });
  const [inv, setInv] = useState({ u1: "100", c1: "10", u2: "100", c2: "12", u3: "100", c3: "14", sold: "150", price: "20" });
  const [r, setR] = useState({ ca: "300", opening: "90", stock: "120", cl: "150", ar: "90", rev: "600", cogs: "420", ni: "60", assets: "400", eq: "200" });
  const v = parseNumber;

  const cost = v(a.cost), salvage = v(a.salvage), life = v(a.life);
  const aErr = {
    cost: !(cost >= 0) ? bad : undefined,
    salvage: !(salvage >= 0 && salvage <= cost) ? tr("Giá trị thanh lý từ 0 đến nguyên giá.", "Salvage must be between 0 and cost.") : undefined,
    life: !(Number.isInteger(life) && life >= 1 && life <= 40) ? tr("Số năm là số nguyên từ 1 đến 40.", "Life is a whole number from 1 to 40.") : undefined,
  };
  const aOk = Object.values(aErr).every(e => !e);
  const sl = aOk ? straightLine(cost, salvage, life) : [];
  const db = aOk ? decliningBalance(cost, salvage, life) : [];

  const layers = [[v(inv.u1), v(inv.c1)], [v(inv.u2), v(inv.c2)], [v(inv.u3), v(inv.c3)]].map(([units, c]) => ({ units: units!, cost: c! }));
  const sold = v(inv.sold), price = v(inv.price);
  const layersOk = layers.every(l => l.units >= 0 && l.cost >= 0);
  const avail = layersOk ? layers.reduce((s, l) => s + l.units, 0) : NaN;
  const iErr = {
    layers: !layersOk ? tr("Số lượng và giá của ba lô phải là số không âm.", "Units and costs of the three lots must be non-negative numbers.") : undefined,
    sold: !(sold >= 0) || (layersOk && sold > avail) ? tr("Số bán từ 0 đến tổng hàng có sẵn.", "Units sold must be between 0 and units available.") : undefined,
    price: !(price >= 0) ? bad : undefined,
  };
  const iOk = Object.values(iErr).every(e => !e);
  const ic = iOk ? inventoryCosting(layers, sold) : null;

  const g = Object.fromEntries(Object.entries(r).map(([k, s]) => [k, v(s)])) as Record<keyof typeof r, number>;
  const pos = (k: keyof typeof r) => g[k] > 0 ? undefined : tr("Phải là số dương.", "Must be a positive number.");
  const rErr = { ca: pos("ca"), opening: g.opening >= 0 ? undefined : bad, stock: !(g.stock >= 0 && g.stock <= g.ca) ? tr("Tồn kho từ 0 đến tài sản ngắn hạn.", "Inventory between 0 and current assets.") : undefined, cl: pos("cl"), ar: !(g.ar >= 0) ? bad : undefined, rev: pos("rev"), cogs: !(g.cogs >= 0) ? bad : undefined, ni: Number.isNaN(g.ni) ? bad : undefined, assets: pos("assets"), eq: pos("eq") };
  const rOk = Object.values(rErr).every(e => !e);
  const mean = (g.opening + g.stock) / 2;
  const dp = rOk ? dupont(g.ni, g.rev, g.assets, g.eq) : null;
  const pct = (x: number) => `${n(x * 100, 1)}%`;

  return (
    <section className="pf" aria-labelledby="acc-math-h">
      <h3 id="acc-math-h">{tr("Mở rộng: toán trong kế toán", "Extension: maths in accounting")}</h3>
      <p className="pf-note">{tr("Số liệu là giả định để học (triệu đồng), không phải số liệu doanh nghiệp thật hay tư vấn kế toán. Phương pháp được phép phụ thuộc chuẩn mực mà doanh nghiệp áp dụng.", "Figures are hypothetical for learning (million VND), not real company data or accounting advice. Which methods are allowed depends on the standards the firm applies.")}</p>
      <AccountingCycle lang={lang} />
      <ol className="pf-knowledge">
        {lessons.map(([t, b]) => <li key={t[0]}><strong>{tr(...t)}.</strong> {tr(...b)}</li>)}
      </ol>
      <details className="pf-card">
        <summary>{tr("Tính vòng quay từ báo cáo thật", "Turnover from financial statements", "Rotation des stocks en pratique", "実際の財務諸表で回転率を計算")} · Vinamilk 2023</summary>
        <p><a href="https://www.vinamilk.com.vn/static/uploads/article/1712225690-66eab2d51212aadce7016a47ed9e51127e1b0dda54e9ad6448108ab1ba80d841.pdf">Vinamilk 2023</a> · {tr("Báo cáo hợp nhất, triệu đồng, làm tròn. Tồn kho thuần (mã 140) đầu và cuối năm, giá vốn (mã 11).", "Consolidated figures in million VND, rounded. Opening and closing net inventories (140), cost of sales (11).", "Comptes consolidés en millions de VND, arrondis. Stocks nets initial et final (140), coût des ventes (11).", "連結決算、単位は百万ドン（四捨五入）。期首・期末の棚卸資産純額（140）と売上原価（11）。")}</p>
        <p>{n(35824184)} ÷ [({n(5537563)} + {n(6128082)}) ÷ 2] ≈ <strong>{n(inventoryTurnover(35824184, (5537563 + 6128082)/2))}</strong></p>
      </details>
      <div className="pf-grid">
        <div className="pf-card">
          <h4>{tr("Khấu hao", "Depreciation")}</h4>
          <p className="pf-note">{tr("Mô hình kép điều chỉnh về giá trị thanh lý năm cuối. Theo Phụ lục 2, phương pháp giảm dần có điều chỉnh tại Việt Nam dùng hệ số theo thời gian sử dụng và chuyển sang chia đều khi mức giảm dần không còn cao hơn mức bình quân còn lại.", "The double rate model adjusts to salvage in the final year. Vietnam’s Appendix 2 uses a life-dependent factor and switches to straight line when declining charges no longer exceed the remaining annual average.", "Le modèle à taux double atteint la valeur résiduelle la dernière année. Au Vietnam, l’annexe 2 prévoit un coefficient selon la durée et le passage au linéaire dès que la dotation dégressive ne dépasse plus la moyenne restante.", "この定率法の例は最終年に残存価額に合わせます。ベトナムの付録2では耐用年数に応じて係数を決め、定率法の償却額が残存期間の年平均額以下になれば均等償却に切り替えます。")} <a href="https://vbpl.moj.gov.vn/FileData/TW/Lists/vbpq/Attachments/32425/VanBanGoc_45_2013_TT-BTC.pdf#page=25">45/2013/TT-BTC</a></p>
          <Field label={tr("Nguyên giá", "Cost")} value={a.cost} set={x => setA({ ...a, cost: x })} error={aErr.cost} />
          <Field label={tr("Giá trị thanh lý", "Salvage value")} value={a.salvage} set={x => setA({ ...a, salvage: x })} error={aErr.salvage} />
          <Field label={tr("Số năm sử dụng", "Useful life (years)")} value={a.life} set={x => setA({ ...a, life: x })} error={aErr.life} />
          <div className="pf-out" aria-live="polite">
            {aOk ? <div role="region" tabIndex={0} aria-label={tr("Bảng khấu hao", "Depreciation table")} style={{ overflowX: "auto" }}><table>
              <caption>{tr("Đường thẳng so với số dư giảm dần kép", "Straight line vs double-declining")}</caption>
              <thead><tr><th scope="col">{tr("Năm", "Year")}</th><th scope="col">{tr("ĐT: khấu hao", "SL: charge")}</th><th scope="col">{tr("ĐT: còn lại", "SL: book")}</th><th scope="col">{tr("DDB: khấu hao", "DDB: charge")}</th><th scope="col">{tr("DDB: còn lại", "DDB: book")}</th></tr></thead>
              <tbody>{sl.map((row, i) => <tr key={row.year}><th scope="row">{row.year}</th><td>{n(row.dep)}</td><td>{n(row.bookValue)}</td><td>{n(db[i]!.dep)}</td><td>{n(db[i]!.bookValue)}</td></tr>)}</tbody>
            </table></div> : <p role="status">{tr("Sửa các ô lỗi để xem bảng.", "Fix the flagged fields to see the table.")}</p>}
          </div>
        </div>
        <div className="pf-card">
          <h4>{tr("Giá vốn hàng tồn kho", "Inventory costing")}</h4>
          <p className="pf-note">{tr("Phụ lục II nêu cả FIFO và bình quân gia quyền. Ví dụ tính bình quân cuối kỳ, bán sau khi nhập đủ ba lô.", "Appendix II covers FIFO and weighted average. This example uses the periodic average and sells after all three purchases.", "L’annexe II présente le PEPS et le coût moyen pondéré. Ici, la vente suit les trois achats et la moyenne est calculée en fin de période.", "付録IIでは先入先出法と加重平均法を扱います。ここでは3回の仕入れ後に販売し、期末に総平均を計算します。")} <a href="https://cdn.thuvienphapluat.vn/uploads/khoinghiep/2025/10/30/PL-2-TT-99_compressed.pdf#page=52">99/2025/TT-BTC</a></p>
          {([1, 2, 3] as const).map(i => <div key={i} className="pf-debt">
            <Field label={tr(`Lô ${i}: số lượng`, `Lot ${i}: units`)} value={inv[`u${i}`]} set={x => setInv({ ...inv, [`u${i}`]: x })} error={layers[i-1]!.units >= 0 ? undefined : iErr.layers} />
            <Field label={tr(`Lô ${i}: giá mua mỗi đơn vị`, `Lot ${i}: cost per unit`)} value={inv[`c${i}`]} set={x => setInv({ ...inv, [`c${i}`]: x })} error={layers[i-1]!.cost >= 0 ? undefined : iErr.layers} />
          </div>)}
          <Field label={tr("Số đơn vị bán", "Units sold")} value={inv.sold} set={x => setInv({ ...inv, sold: x })} error={iErr.sold} />
          <Field label={tr("Giá bán mỗi đơn vị", "Selling price per unit")} value={inv.price} set={x => setInv({ ...inv, price: x })} error={iErr.price} />
          <div className="pf-out" aria-live="polite">
            {ic ? <table>
              <caption>{tr("FIFO so với bình quân gia quyền", "FIFO vs weighted average")}</caption>
              <thead><tr><th scope="col" /><th scope="col">FIFO</th><th scope="col">{tr("Bình quân", "Average")}</th></tr></thead>
              <tbody>
                <tr><th scope="row">{tr("Giá vốn", "COGS")}</th><td>{n(ic.fifoCogs)}</td><td>{n(ic.avgCogs)}</td></tr>
                <tr><th scope="row">{tr("Tồn cuối kỳ", "Ending inventory")}</th><td>{n(ic.fifoEnding)}</td><td>{n(ic.avgEnding)}</td></tr>
                <tr><th scope="row">{tr("Lãi gộp", "Gross profit")}</th><td>{n(sold * price - ic.fifoCogs)}</td><td>{n(sold * price - ic.avgCogs)}</td></tr>
              </tbody>
            </table> : <p role="status">{tr("Sửa các ô lỗi để xem kết quả.", "Fix the flagged fields to see results.")}</p>}
          </div>
        </div>
        <div className="pf-card">
          <h4>{tr("Tỷ số và DuPont", "Ratios and DuPont")}</h4>
          <Field label={tr("Tài sản ngắn hạn", "Current assets")} value={r.ca} set={x => setR({ ...r, ca: x })} error={rErr.ca} />
          <Field label={tr("Tồn kho đầu kỳ", "Opening inventory", "Stock initial", "期首棚卸高")} value={r.opening} set={x => setR({ ...r, opening: x })} error={rErr.opening} />
          <Field label={tr("Tồn kho cuối kỳ", "Closing inventory", "Stock final", "期末棚卸高")} value={r.stock} set={x => setR({ ...r, stock: x })} error={rErr.stock} />
          <Field label={tr("Nợ ngắn hạn", "Current liabilities")} value={r.cl} set={x => setR({ ...r, cl: x })} error={rErr.cl} />
          <Field label={tr("Khoản phải thu", "Receivables")} value={r.ar} set={x => setR({ ...r, ar: x })} error={rErr.ar} />
          <Field label={tr("Doanh thu", "Revenue")} value={r.rev} set={x => setR({ ...r, rev: x })} error={rErr.rev} />
          <Field label={tr("Giá vốn hàng bán", "Cost of goods sold")} value={r.cogs} set={x => setR({ ...r, cogs: x })} error={rErr.cogs} />
          <Field label={tr("Lợi nhuận ròng", "Net income")} value={r.ni} set={x => setR({ ...r, ni: x })} error={rErr.ni} />
          <Field label={tr("Tổng tài sản", "Total assets")} value={r.assets} set={x => setR({ ...r, assets: x })} error={rErr.assets} />
          <Field label={tr("Vốn chủ sở hữu", "Equity")} value={r.eq} set={x => setR({ ...r, eq: x })} error={rErr.eq} />
          <div className="pf-out" aria-live="polite">
            {rOk && dp ? <>
              <p>{tr("Thanh toán hiện hành", "Current ratio")}: <strong>{n(currentRatio(g.ca, g.cl))}</strong> · {tr("nhanh", "quick")}: <strong>{n(quickRatio(g.ca, g.stock, g.cl))}</strong></p>
              <p>{tr("Biên lãi gộp", "Gross margin")}: <strong>{pct(grossMargin(g.rev, g.cogs))}</strong> · {tr("kỳ thu tiền", "days sales outstanding")}: <strong>{n(daysSalesOutstanding(g.ar, g.rev), 1)}</strong> {tr("ngày", "days")}</p>
              <p>{tr("Tồn bình quân", "Average inventory", "Stock moyen", "平均棚卸高")}: <strong>{n(mean)}</strong></p>
              <p>{tr("Vòng quay tồn kho", "Inventory turnover", "Rotation des stocks", "棚卸資産回転率")}: <strong>{mean > 0 ? n(inventoryTurnover(g.cogs, mean)) : tr("Không xác định (tồn bình quân bằng 0)", "Undefined (zero average stock)", "Indéfinie (stock moyen nul)", "平均棚卸高がゼロのため計算不可")}</strong></p>
              <p>{tr("Biên ròng", "Net margin")} <strong>{pct(dp.margin)}</strong> × {tr("vòng quay tài sản", "asset turnover")} <strong>{n(dp.turnover)}</strong> × {tr("đòn bẩy", "equity multiplier")} <strong>{n(dp.multiplier)}</strong> = ROE <strong>{pct(dp.roe)}</strong></p>
              <p className="pf-note">{tr("Số kỳ thu tiền dùng 365 ngày. So sánh với ngành và các kỳ trước mới có ý nghĩa.", "Days sales outstanding uses 365 days. Compare with the sector and prior periods to make sense of it.")}</p>
            </> : <p role="status">{tr("Sửa các ô lỗi để xem kết quả.", "Fix the flagged fields to see results.")}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
