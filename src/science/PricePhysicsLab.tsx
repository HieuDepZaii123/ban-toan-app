import { useEffect, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import {
  binaryEntropyBits,
  brownianStdDev,
  halfLifeRemaining,
  pricePhysics,
  pricePhysicsReferences,
  type PricePhysicsId,
} from "./pricePhysics.ts";

type Lang = "vi" | "en";

function formatNumber(value: number, lang: Lang, digits: number) {
  return value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: digits });
}

function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  set,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  set: (value: number) => void;
}) {
  return <label style={{ display: "block", margin: "8px 0" }}>
    {label} · {value}
    <input
      type="range"
      aria-label={label}
      style={{ width: "100%" }}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => set(event.currentTarget.valueAsNumber)}
    />
  </label>;
}

function BrownianLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [vol, setVol] = useState(20);
  const [months, setMonths] = useState(12);
  const years = months / 12;
  const sd = brownianStdDev(vol, years);
  const fmt = (value: number) => formatNumber(value, lang, 2);
  const left = 44;
  const right = 300;
  const middle = 70;
  const amplitude = 50;
  const maxSd = 0.6 * Math.sqrt(2);
  const scale = amplitude / maxSd;
  const top = Array.from({ length: 25 }, (_, n) => {
    const t = years * n / 24;
    return `${(left + (right - left) * n / 24).toFixed(1)},${(middle - scale * (vol / 100) * Math.sqrt(t)).toFixed(1)}`;
  });
  const bottom = Array.from({ length: 25 }, (_, n) => {
    const t = years * n / 24;
    return `${(left + (right - left) * n / 24).toFixed(1)},${(middle + scale * (vol / 100) * Math.sqrt(t)).toFixed(1)}`;
  });
  const band = [...top, ...bottom.reverse()].join(" ");
  const chartLabel = tr(
    `Biểu đồ băng ±1 độ lệch chuẩn của log return trong ${months} tháng với độ biến động ${vol}% một năm: ${fmt(sd)}%`,
    `Chart of the ±1 standard deviation band of log returns over ${months} months at ${vol}% annual volatility: ${fmt(sd)}%`,
  );
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · biến động theo căn bậc hai thời gian", "Lab · volatility scales with the square root of time")}</legend>
    <p>{tr(
      "Mô hình Brown hình học với trung bình log return bằng 0. Kéo độ biến động năm và thời hạn để xem độ lệch chuẩn của log return. Băng trong hình rộng ra theo √t.",
      "Geometric Brownian model with zero mean log return. Adjust annual volatility and horizon to see the standard deviation of log return. The band widens with √t.",
    )}</p>
    <Slider label={tr("Độ lệch chuẩn năm (%)", "Annual volatility (%)")} min={5} max={60} value={vol} set={setVol} />
    <Slider label={tr("Thời hạn (tháng)", "Horizon (months)")} min={1} max={24} value={months} set={setMonths} />
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 140" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <line x1={left} y1={middle} x2={right} y2={middle} stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />
        <polygon points={band} fill="var(--accent)" fillOpacity="0.14" />
        <polyline points={top.join(" ")} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <polyline points={bottom.join(" ")} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <text x={left} y="132" fontSize="11" fill="currentColor">0</text>
        <text x={right - 34} y="132" fontSize="11" fill="currentColor">{months} {tr("tháng", "months")}</text>
      </svg>
      <figcaption className="lecture-note">{tr(
        "Băng ±1σ của log return, xấp xỉ 68% xác suất nếu log return có phân phối chuẩn.",
        "The ±1σ band of log returns, covering about 68% probability if log returns are normal.",
      )}</figcaption>
    </figure>
    <p>
      {tr("Độ lệch chuẩn của log return trong", "Standard deviation of the log return over")} {months} {tr("tháng:", "months:")}{" "}
      <output>{fmt(sd)}%</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: độ biến động 20% một năm cho 10% trong 3 tháng và khoảng 5,77% trong 1 tháng.",
      "Check: 20% annual volatility gives 10% over 3 months and about 5.77% over 1 month.",
    )}</p>
  </fieldset>;
}

function AlphaLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [shock, setShock] = useState(100);
  const [halfLife, setHalfLife] = useState(20);
  const [elapsed, setElapsed] = useState(60);
  const remaining = halfLifeRemaining(shock, halfLife, elapsed);
  const cycles = elapsed / halfLife;
  const fmt = (value: number, digits = 3) => formatNumber(value, lang, digits);
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · tác động giá suy giảm theo chu kỳ bán rã", "Lab · price impact fading with a half-life")}</legend>
    <p>{tr(
      "Giả định một cú sốc giá ban đầu tan dần theo hàm mũ. Kéo các thanh để xem còn lại bao nhiêu phần trăm tác động. Đây là mô hình minh họa, không phải dự báo thị trường.",
      "Assume an initial price shock fades exponentially. Adjust the sliders to see how much of the impact remains. This is an illustrative model, not a market forecast.",
    )}</p>
    <Slider label={tr("Cú sốc ban đầu (bps)", "Initial shock (bps)")} min={20} max={200} step={10} value={shock} set={setShock} />
    <Slider label={tr("Chu kỳ bán rã (phút)", "Half-life (minutes)")} min={5} max={60} value={halfLife} set={setHalfLife} />
    <Slider label={tr("Thời gian đã trôi (phút)", "Elapsed time (minutes)")} min={0} max={180} step={5} value={elapsed} set={setElapsed} />
    <p>
      {tr("Tác động còn lại:", "Impact remaining:")} <output>{fmt(remaining)} bps · {fmt(cycles, 2)} {tr("chu kỳ bán rã", "half-lives")}</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: 100 bps với chu kỳ bán rã 20 phút còn 12,5 bps sau 60 phút, tức 3 chu kỳ.",
      "Check: 100 bps with a 20-minute half-life leaves 12.5 bps after 60 minutes, or 3 half-lives.",
    )}</p>
  </fieldset>;
}

function EntropyLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [percent, setPercent] = useState(50);
  const probability = percent / 100;
  const entropy = binaryEntropyBits(probability);
  const effective = 2 ** entropy;
  const fmt = (value: number) => formatNumber(value, lang, 3);
  const left = 44;
  const right = 284;
  const bottom = 116;
  const curve = Array.from({ length: 41 }, (_, n) => {
    const p = n / 40;
    return `${(left + (right - left) * p).toFixed(1)},${(bottom - 92 * binaryEntropyBits(p)).toFixed(1)}`;
  }).join(" ");
  const dotX = left + (right - left) * probability;
  const dotY = bottom - 92 * entropy;
  const chartLabel = tr(
    `Đường cong entropy nhị phân H(p); tại p = ${percent}%, H xấp xỉ ${fmt(entropy)} bit`,
    `Binary entropy curve H(p); at p = ${percent}%, H is about ${fmt(entropy)} bits`,
  );
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · entropy của một phiên tăng hoặc giảm", "Lab · entropy of an up or down session")}</legend>
    <p>{tr(
      "Một phiên chỉ có hai kết quả: tăng với xác suất p, giảm với xác suất 1 − p. Kéo xác suất để xem entropy Shannon thay đổi. Entropy lớn nhất khi hai kết quả đồng khả năng.",
      "A session has only two outcomes: up with probability p and down with probability 1 − p. Adjust the probability to see Shannon entropy change. Entropy is largest when both outcomes are equally likely.",
    )}</p>
    <Slider label={tr("Xác suất phiên tăng (%)", "Probability of an up session (%)")} min={0} max={100} value={percent} set={setPercent} />
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 140" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="currentColor" strokeOpacity="0.35" />
        <polyline points={curve} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <line x1={dotX} y1={dotY} x2={dotX} y2={bottom} stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx={dotX} cy={dotY} r="4" fill="var(--accent)" />
        <text x={left} y="132" fontSize="11" fill="currentColor">0%</text>
        <text x={right - 28} y="132" fontSize="11" fill="currentColor">100%</text>
        <text x="8" y="20" fontSize="11" fill="currentColor">{tr("H (bit)", "H (bits)")}</text>
      </svg>
      <figcaption className="lecture-note">{tr(
        "Đường cong H(p) = −p log₂ p − (1 − p) log₂(1 − p). Chấm đánh dấu xác suất đang chọn.",
        "The curve H(p) = −p log₂ p − (1 − p) log₂(1 − p). The dot marks the chosen probability.",
      )}</figcaption>
    </figure>
    <p>
      {tr("Entropy nhị phân:", "Binary entropy:")}{" "}
      <output>{fmt(entropy)} {lang === "en" && entropy !== 1 ? "bits" : "bit"} · 2^H ≈ {fmt(effective)}</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: p = 50% cho 1 bit; p = 90% cho khoảng 0,469 bit; p = 0% hoặc 100% cho 0 bit.",
      "Check: p = 50% gives 1 bit; p = 90% gives about 0.469 bits; p = 0% or 100% gives 0 bits.",
    )}</p>
  </fieldset>;
}

export function PricePhysicsLab({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<PricePhysicsId>("brownian");
  const i = lang === "vi" ? 0 : 1;
  const tr = (vi: string, en: string) => i ? en : vi;
  const concept = pricePhysics.find((item) => item.id === selected) ?? pricePhysics[0]!;
  const prefix = lang === "en" ? "/en" : "";

  useEffect(() => {
    if (window.location.hash === "#vat-ly-bien-dong-gia") {
      document.getElementById("vat-ly-bien-dong-gia")?.scrollIntoView?.();
    }
  }, []);

  return <section className="policy" id="vat-ly-bien-dong-gia" aria-labelledby="price-physics-title">
    <h2 id="price-physics-title">{tr("Vật lý của biến động giá", "Physics of price movements")}</h2>
    <p>{tr(
      "Ba ý tưởng từ vật lý và lý thuyết thông tin giúp mô tả chuyển động giá: chuyển động Brown cho biến động theo thời gian, phân rã alpha cho tốc độ suy giảm, entropy cho mức bất định. Mỗi ý tưởng đều có công thức, ví dụ, giới hạn và bài luyện riêng.",
      "Three ideas from physics and information theory help describe price movements: Brownian motion for how volatility scales with time, alpha decay for how fast an effect fades, and entropy for uncertainty. Each idea comes with its formula, example, limits and a practice question.",
    )}</p>
    <p className="lecture-note">{tr(
      "Đây là các mô hình toán học được mượn từ vật lý, không phải định luật chi phối thị trường. Số liệu trong các ví dụ là giả định để học.",
      "These are mathematical models borrowed from physics, not laws governing markets. All example numbers are hypothetical teaching data.",
    )}</p>
    <div className="read-switch">
      {pricePhysics.map((item, n) => <button
        key={item.id}
        type="button"
        aria-pressed={item.id === selected}
        onClick={() => setSelected(item.id)}
      >
        {n + 1}. {item.label[i]}
      </button>)}
    </div>
    <article aria-labelledby={`price-physics-${concept.id}`} style={{ marginTop: 16 }}>
      <h3 id={`price-physics-${concept.id}`}>{concept.title[i]}</h3>
      <p><strong>{tr("Vật lý:", "Physics:")}</strong> <MathText text={concept.physics[i]} /></p>
      <p><strong>{tr("Trong tài chính:", "In finance:")}</strong> <MathText text={concept.finance[i]} /></p>
      <p><strong>{tr("Công thức:", "Formula:")}</strong> <MathText text={concept.formula[i]} /></p>
      <p><strong>{tr("Giới hạn:", "Limits:")}</strong> <MathText text={concept.limits[i]} /></p>
      <p className="lecture-note"><strong>{tr("Ví dụ", "Example")}</strong> · <MathText text={concept.example[i]} /></p>
      {concept.id === "brownian" && <BrownianLab lang={lang} />}
      {concept.id === "alpha" && <AlphaLab lang={lang} />}
      {concept.id === "entropy" && <EntropyLab lang={lang} />}
      <Exercise key={concept.id} drill={concept.drill} lang={lang} />
    </article>
    <details>
      <summary>{tr("Tài liệu tham khảo", "References")}</summary>
      <ul>{pricePhysicsReferences.map((reference) => <li key={reference}>{reference}</li>)}</ul>
    </details>
    <p>
      <a href={`${prefix}/khoa-hoc/vat-ly#vat-ly-trong-tai-chinh`}>
        {tr("Xem phần kết nối trong trang Vật lý", "See the bridge on the Physics page")}
      </a>
    </p>
  </section>;
}

export function PricePhysicsBridge({ lang }: { lang: Lang }) {
  const i = lang === "vi" ? 0 : 1;
  const prefix = lang === "en" ? "/en" : "";

  useEffect(() => {
    if (window.location.hash === "#vat-ly-trong-tai-chinh") {
      document.getElementById("vat-ly-trong-tai-chinh")?.scrollIntoView?.();
    }
  }, []);

  return <section className="policy" id="vat-ly-trong-tai-chinh" aria-labelledby="physics-finance-bridge-title">
    <h2 id="physics-finance-bridge-title">{i ? "Physics meets price movements" : "Vật lý gặp chuyển động giá"}</h2>
    <p>{i
      ? "Three physics ideas are borrowed as mathematical tools for analysing price movements in Maths in finance. They are models, not laws governing markets."
      : "Ba ý tưởng vật lý dưới đây được mượn làm công cụ toán học để phân tích chuyển động giá trong Toán trong tài chính. Chúng là mô hình, không phải định luật chi phối thị trường."}</p>
    <ul>
      {pricePhysics.map((concept) => <li key={concept.id}>
        <strong>{concept.label[i]}:</strong> <MathText text={concept.bridge[i]} />
      </li>)}
    </ul>
    <p>
      <a href={`${prefix}/khoa-hoc/tai-chinh#vat-ly-bien-dong-gia`}>
        {i ? "Open Physics of price movements in Maths in finance" : "Mở phần Vật lý của biến động giá trong Toán trong tài chính"}
      </a>
    </p>
  </section>;
}
