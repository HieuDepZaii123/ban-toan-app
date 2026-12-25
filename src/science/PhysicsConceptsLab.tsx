import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import {
  blackbodyFluxWm2,
  fringeSpacingMm,
  peakFromRms,
  photonEnergyEv,
  physicsConceptReferences,
  physicsConcepts,
  resistorCurrent,
  resistorPower,
  straightWireFieldMicroTesla,
  wienWavelengthNm,
  type PhysicsConceptId,
} from "./physicsConcepts.ts";

type Lang = "vi" | "en";

function formatFixed(value: number, lang: Lang, digits: number) {
  return value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function formatShort(value: number, lang: Lang) {
  return value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: 2 });
}

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};

function formatScientific(value: number, lang: Lang, digits = 2) {
  if (value === 0) return "0";
  let exponent = Math.floor(Math.log10(Math.abs(value)));
  let mantissa = Number((value / 10 ** exponent).toFixed(digits));
  if (Math.abs(mantissa) >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  const power = String(exponent).split("").map((character) => SUPERSCRIPT[character] ?? character).join("");
  return `${formatFixed(mantissa, lang, digits)} × 10${power}`;
}

function Slider({
  label,
  lang,
  min,
  max,
  step = 1,
  value,
  set,
}: {
  label: string;
  lang: Lang;
  min: number;
  max: number;
  step?: number;
  value: number;
  set: (value: number) => void;
}) {
  return <label style={{ display: "block", margin: "8px 0" }}>
    {label} · {formatShort(value, lang)}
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

function visibleColor(wavelengthNm: number): [string, string] {
  if (wavelengthNm < 450) return ["tím", "violet"];
  if (wavelengthNm < 495) return ["lam", "blue"];
  if (wavelengthNm < 570) return ["lục", "green"];
  if (wavelengthNm < 590) return ["vàng", "yellow"];
  if (wavelengthNm < 620) return ["cam", "orange"];
  return ["đỏ", "red"];
}

function SpectrumLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [wavelength, setWavelength] = useState(550);
  const energy = photonEnergyEv(wavelength);
  const color = visibleColor(wavelength)[lang === "vi" ? 0 : 1];
  const textWavelength = formatFixed(wavelength, lang, 0);
  const [kind, setKind] = useState(0);
  const markerX = 24 + 272 * (wavelength - 380) / 370;
  const chartLabel = tr(
    `Dải quang phổ nhìn thấy từ 380 nm đến 750 nm; vạch đánh dấu ở ${textWavelength} nm, màu ${color} xấp xỉ`,
    `Visible spectrum strip from 380 nm to 750 nm; marker at ${textWavelength} nm, approximate colour ${color}`,
  );
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · bước sóng ánh sáng nhìn thấy", "Lab · wavelength of visible light")}</legend>
    <p>{tr(
      "Kéo thanh bước sóng để xem màu tương ứng và năng lượng của một photon. Bước sóng càng ngắn thì mỗi photon càng giàu năng lượng.",
      "Adjust the wavelength to see the approximate colour and the energy of one photon. Shorter wavelengths carry more energy per photon.",
    )}</p>
    <Slider label={tr("Bước sóng λ (nm)", "Wavelength λ (nm)")} lang={lang} min={380} max={750} step={1} value={wavelength} set={setWavelength} />
    <div className="read-switch">
      {[tr("Liên tục", "Continuous"), tr("Phát xạ", "Emission"), tr("Hấp thụ", "Absorption")].map((name, j) =>
        <button key={name} type="button" aria-pressed={kind === j} onClick={() => setKind(j)}>{name}</button>)}
    </div>
    {kind !== 0 && <p>{tr("Bốn vạch Balmer của hydro ở khoảng 410, 434, 486 và 656 nm. So sánh vạch sáng trên nền tối với vạch tối trên nền liên tục. Mũi tên chỉ bước sóng đang chọn.", "Four hydrogen Balmer lines near 410, 434, 486 and 656 nm. Compare bright lines on a dark background with dark lines on a continuum. The pointer tracks the selected wavelength.")}</p>}
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 86" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <defs>
          <linearGradient id="visible-spectrum-band" x1="0" x2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="18%" stopColor="#2563eb" />
            <stop offset="34%" stopColor="#16a34a" />
            <stop offset="48%" stopColor="#eab308" />
            <stop offset="62%" stopColor="#f97316" />
            <stop offset="78%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>
        <rect x="24" y="26" width="272" height="30" rx="4" fill={kind === 1 ? "#101622" : "url(#visible-spectrum-band)"} />
        {kind !== 0 && [410,434,486,656].map((nm,j) => <rect key={nm} x={24+272*(nm-380)/370-1.5} y="26" width="3" height="30"
          fill={kind === 2 ? "#101622" : ["#ab7bff","#828aff","#46e3ff","#ff4949"][j]} />)}
        <line x1={markerX} y1="16" x2={markerX} y2={kind ? 25 : 58} stroke="currentColor" strokeWidth="2" />
        <polygon points={`${markerX},8 ${markerX - 5},17 ${markerX + 5},17`} fill="currentColor" />
        <text x="24" y="74" fontSize="11" fill="currentColor">380 nm</text>
        <text x="296" y="74" fontSize="11" fill="currentColor" textAnchor="end">750 nm</text>
      </svg>
      <figcaption className="lecture-note">{tr(
        "Màu trên màn hình chỉ là xấp xỉ; vùng nhìn thấy của mắt người nằm trong khoảng 380–750 nm.",
        "Screen colours are approximate; human visible light lies roughly between 380 and 750 nm.",
      )}</figcaption>
    </figure>
    <p>
      {tr("Bước sóng đang chọn:", "Selected wavelength:")} {textWavelength} nm · {tr("màu xấp xỉ:", "approximate colour:")} {color}
    </p>
    <p>
      {tr("Năng lượng photon:", "Photon energy:")} <output>{formatFixed(energy, lang, 3)} eV</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: 550 nm cho khoảng 2,254 eV; 400 nm cho khoảng 3,100 eV; 700 nm cho khoảng 1,771 eV.",
      "Check: 550 nm gives about 2.254 eV; 400 nm gives about 3.100 eV; 700 nm gives about 1.771 eV.",
    )}</p>
  </fieldset>;
}

const RADIATION_LEFT = 20;
const RADIATION_RIGHT = 300;
const RADIATION_LOG_MIN = Math.log10(100);
const RADIATION_LOG_MAX = Math.log10(20000);

function radiationX(wavelengthNm: number) {
  const fraction = (Math.log10(wavelengthNm) - RADIATION_LOG_MIN) / (RADIATION_LOG_MAX - RADIATION_LOG_MIN);
  return RADIATION_LEFT + (RADIATION_RIGHT - RADIATION_LEFT) * fraction;
}

function RadiationLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [temperature, setTemperature] = useState(5772);
  const lambdaMax = wienWavelengthNm(temperature);
  const flux = blackbodyFluxWm2(temperature);
  const markerX = radiationX(lambdaMax);
  const chartLabel = tr(
    `Thang bước sóng từ 100 nm đến 20 µm; vạch đánh dấu bước sóng đỉnh ${formatFixed(lambdaMax, lang, 0)} nm ở nhiệt độ ${formatFixed(temperature, lang, 0)} K`,
    `Wavelength scale from 100 nm to 20 µm; marker for the peak wavelength ${formatFixed(lambdaMax, lang, 0)} nm at ${formatFixed(temperature, lang, 0)} K`,
  );
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · vật đen phát bức xạ", "Lab · blackbody radiation")}</legend>
    <p>{tr(
      "Kéo nhiệt độ tuyệt đối để xem bước sóng đỉnh dịch chuyển và tổng công suất phát trên mỗi mét vuông thay đổi ra sao. Mô hình là vật đen lý tưởng.",
      "Adjust the absolute temperature to see the peak wavelength shift and how the total power emitted per square metre changes. This is an ideal blackbody model.",
    )}</p>
    <Slider label={tr("Nhiệt độ tuyệt đối T (K)", "Absolute temperature T (K)")} lang={lang} min={300} max={10000} value={temperature} set={setTemperature} />
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 88" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <defs>
          <linearGradient id="thermal-radiation-band" x1="0" x2="1">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="20%" stopColor="#7c3aed" />
            <stop offset="25.2%" stopColor="#7c3aed" />
            <stop offset="28%" stopColor="#2563eb" />
            <stop offset="31%" stopColor="#16a34a" />
            <stop offset="33.5%" stopColor="#eab308" />
            <stop offset="36%" stopColor="#f97316" />
            <stop offset="38%" stopColor="#dc2626" />
            <stop offset="42%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#3f3f46" />
          </linearGradient>
        </defs>
        <rect x="20" y="22" width="280" height="30" rx="4" fill="url(#thermal-radiation-band)" />
        <line x1={markerX} y1="14" x2={markerX} y2="58" stroke="currentColor" strokeWidth="2" />
        <polygon points={`${markerX},6 ${markerX - 5},15 ${markerX + 5},15`} fill="currentColor" />
        <text x="20" y="76" fontSize="11" fill="currentColor">100 nm</text>
        <text x="300" y="76" fontSize="11" fill="currentColor" textAnchor="end">20 µm</text>
      </svg>
      <figcaption className="lecture-note">{tr(
        "Thang bước sóng xếp theo lũy thừa bậc hai (từ tia cực tím bên trái, qua dải màu nhìn thấy, tới hồng ngoại bên phải).",
        "The wavelength scale is logarithmic (ultraviolet on the left, the narrow visible band, then infrared on the right).",
      )}</figcaption>
    </figure>
    <p>
      {tr("Bước sóng đỉnh và công suất phát trên mỗi mét vuông:", "Peak wavelength and power emitted per square metre:")}{" "}
      <output>{formatFixed(lambdaMax, lang, 0)} nm · {formatScientific(flux, lang, 2)} W/m²</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: Mặt Trời ở 5772 K cho bước sóng đỉnh khoảng 502 nm và công suất khoảng 6,29 × 10⁷ W/m²; cơ thể ở 310 K cho khoảng 9,35 µm, trong vùng hồng ngoại.",
      "Check: the Sun at 5772 K peaks near 502 nm and emits about 6.29 × 10⁷ W/m²; a body at 310 K peaks near 9.35 µm, in the infrared.",
    )}</p>
  </fieldset>;
}

function InterferenceLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [wavelength, setWavelength] = useState(600);
  const [separation, setSeparation] = useState(0.5);
  const [distance, setDistance] = useState(2);
  const spacing = fringeSpacingMm(wavelength, separation, distance);
  const chartLabel = tr(
    `Hình ảnh vân giao thoa hai khe: các vạch sáng cách nhau ${formatFixed(spacing, lang, 2)} mm, vân trung tâm ở giữa`,
    `Double-slit interference pattern: bright fringes spaced ${formatFixed(spacing, lang, 2)} mm apart, central fringe in the middle`,
  );
  const gradient = useId();
  const [zoom, setZoom] = useState(1);
  // Keep at most 18 periods visible, even on narrow screens.
  const halfWidth = Math.min(20, 9 * spacing) / zoom;
  const edge = formatShort(halfWidth, lang);
  const period = 136 * spacing / halfWidth;
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · hai khe Young", "Lab · Young's double slit")}</legend>
    <p>{tr(
      "Kéo bước sóng, khoảng cách hai khe và khoảng cách tới màn để xem khoảng vân thay đổi. Mô hình dùng ánh sáng đơn sắc, hai khe kết hợp và góc nhỏ.",
      "Adjust wavelength, slit separation and screen distance to see the fringe spacing change. The model assumes monochromatic light, coherent slits and small angles.",
    )}</p>
    <Slider label={tr("Bước sóng λ (nm)", "Wavelength λ (nm)")} lang={lang} min={400} max={700} step={10} value={wavelength} set={setWavelength} />
    <Slider label={tr("Khoảng cách hai khe d (mm)", "Slit separation d (mm)")} lang={lang} min={0.1} max={1} step={0.05} value={separation} set={setSeparation} />
    <Slider label={tr("Khoảng cách tới màn L (m)", "Distance to screen L (m)")} lang={lang} min={0.5} max={3} step={0.1} value={distance} set={setDistance} />
    <div className="read-switch" role="group" aria-label={tr("Độ phóng đại", "Magnification")}>
      {[1, 2, 4].map(k => <button key={k} type="button" aria-pressed={zoom === k} onClick={() => setZoom(k)}>
        {k === 1 ? tr("Tự động", "Auto") : tr("Phóng ", "Zoom ") + k + "×"}
      </button>)}
    </div>
    <p className="lecture-note">{tr(
      "Khung nhìn tự thu hẹp khi vân sít nhau. Phóng to chỉ đổi thang đo, không đổi khoảng vân.",
      "The view narrows automatically for fine fringes. Zoom changes the scale, not the fringe spacing.",
    )}</p>
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 104" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <rect x="24" y="24" width="272" height="52" rx="2" fill="currentColor" fillOpacity="0.08" />
        <defs>
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse" spreadMethod="repeat"
            x1={160} x2={160 + period} y1={0} y2={0}>
            {Array.from({ length: 33 }, (_, j) => <stop key={j} offset={j / 32}
              stopColor="var(--accent)" stopOpacity={0.08 + 0.82 * Math.cos(Math.PI * j / 32) ** 2} />)}
          </linearGradient>
        </defs>
        <rect x="24" y="24" width="272" height="52" fill={`url(#${gradient})`} />
        <text x="24" y="94" fontSize="11" fill="currentColor">−{edge} mm</text>
        <text x="160" y="94" fontSize="11" fill="currentColor" textAnchor="middle">0</text>
        <text x="296" y="94" fontSize="11" fill="currentColor" textAnchor="end">+{edge} mm</text>
      </svg>
      <figcaption className="lecture-note">{tr(
        "Sơ đồ cường độ sáng trên màn: vạch càng đậm là vân sáng càng mạnh; vân trung tâm nằm tại 0.",
        "Schematic light intensity on the screen: darker marks mean brighter fringes; the central fringe sits at 0.",
      )}</figcaption>
    </figure>
    <p>
      {tr("Khoảng vân trên màn:", "Fringe spacing on the screen:")} <output>{formatFixed(spacing, lang, 2)} mm</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: 600 nm, hai khe cách 0,50 mm, màn cách 2,0 m cho khoảng vân 2,40 mm. Tăng khoảng cách hai khe thì vân sít lại.",
      "Check: 600 nm light, slits 0.50 mm apart and a screen 2.0 m away give a 2.40 mm fringe spacing. Moving the slits farther apart makes the fringes closer together.",
    )}</p>
  </fieldset>;
}

function CurrentLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [mode, setMode] = useState<"ac" | "dc">("ac");
  const [voltage, setVoltage] = useState(220);
  const [resistance, setResistance] = useState(484);
  const isAc = mode === "ac";
  const peak = peakFromRms(voltage);
  const current = resistorCurrent(voltage, resistance);
  const power = resistorPower(voltage, resistance);
  const acCurve = Array.from({ length: 121 }, (_, index) => {
    const x = 24 + 272 * index / 120;
    const y = 50 - 30 * Math.sin(2 * Math.PI * 2 * index / 120);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const rmsOffset = 30 / Math.SQRT2;
  const chartLabel = isAc
    ? tr(
      `Dạng sóng xoay chiều hình sin hai chu kỳ; biên độ U₀ xấp xỉ ${formatFixed(peak, lang, 1)} V, hai đường đứt ngang là ±U_rms`,
      `Sinusoidal alternating waveform over two cycles; peak value U₀ about ${formatFixed(peak, lang, 1)} V, dashed horizontal lines are ±U_rms`,
    )
    : tr(
      `Dạng sóng một chiều phẳng; điện áp không đổi U bằng ${formatFixed(voltage, lang, 1)} V`,
      `Flat direct-current waveform; constant voltage U equals ${formatFixed(voltage, lang, 1)} V`,
    );
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · dòng điện một chiều và xoay chiều", "Lab · direct and alternating current")}</legend>
    <p>{tr(
      "Chọn dòng xoay chiều hình sin hoặc dòng một chiều, rồi kéo điện áp và điện trở. Với điện trở thuần, cùng điện áp hiệu dụng cho cùng công suất trung bình, nhưng dạng sóng khác nhau.",
      "Choose sinusoidal alternating current or direct current, then adjust voltage and resistance. For a pure resistor, the same RMS voltage gives the same average power, but the waveforms differ.",
    )}</p>
    <div className="read-switch" style={{ margin: "8px 0" }}>
      <button type="button" aria-pressed={isAc} onClick={() => setMode("ac")}>{tr("Xoay chiều (AC)", "Alternating current (AC)")}</button>
      <button type="button" aria-pressed={!isAc} onClick={() => setMode("dc")}>{tr("Một chiều (DC)", "Direct current (DC)")}</button>
    </div>
    <Slider
      label={isAc ? tr("Điện áp hiệu dụng U_rms (V)", "RMS voltage U_rms (V)") : tr("Điện áp một chiều U (V)", "Direct voltage U (V)")}
      lang={lang}
      min={10}
      max={300}
      value={voltage}
      set={setVoltage}
    />
    <Slider label={tr("Điện trở R (Ω)", "Resistance R (Ω)")} lang={lang} min={10} max={1000} value={resistance} set={setResistance} />
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 100" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        <line x1="24" y1="50" x2="296" y2="50" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />
        {isAc ? <>
          <line x1="24" y1={50 - rmsOffset} x2="296" y2={50 - rmsOffset} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
          <line x1="24" y1={50 + rmsOffset} x2="296" y2={50 + rmsOffset} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
          <polyline points={acCurve} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </> : <line x1="24" y1="26" x2="296" y2="26" stroke="var(--accent)" strokeWidth="2" />}
        <text x="8" y="54" fontSize="11" fill="currentColor">0</text>
        <text x="298" y="54" fontSize="11" fill="currentColor">t</text>
      </svg>
      <figcaption className="lecture-note">{isAc
        ? tr("Đường liền là điện áp tức thời u(t); hai đường đứt ngang là +U_rms và −U_rms.", "The solid curve is instantaneous voltage u(t); the two dashed horizontal lines are +U_rms and −U_rms.")
        : tr("Điện áp một chiều không đổi theo thời gian; đường đứt ngang là mức 0.", "Direct voltage stays constant in time; the dashed horizontal line is zero.")}</figcaption>
    </figure>
    <p>
      <output>{isAc
        ? `U₀ ≈ ${formatFixed(peak, lang, 1)} V · I_rms ≈ ${formatFixed(current, lang, 3)} A · P ≈ ${formatFixed(power, lang, 1)} W`
        : `U = ${formatFixed(voltage, lang, 1)} V · I = ${formatFixed(current, lang, 3)} A · P = ${formatFixed(power, lang, 1)} W`}</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: lưới 220 V hiệu dụng có biên độ khoảng 311 V; với điện trở 484 Ω, dòng hiệu dụng khoảng 0,455 A và công suất trung bình 100 W.",
      "Check: a 220 V RMS mains supply has a peak of about 311 V; across a 484 Ω resistor the RMS current is about 0.455 A and the average power is 100 W.",
    )}</p>
  </fieldset>;
}

function MagneticLab({ lang }: { lang: Lang }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [current, setCurrent] = useState(10);
  const [distanceCm, setDistanceCm] = useState(10);
  const field = straightWireFieldMicroTesla(current, distanceCm / 100);
  const textField = formatFixed(field, lang, 1);
  const chartLabel = tr(
    `Các đường sức từ đồng tâm quanh dây dẫn, chiều ngược kim đồng hồ khi dòng điện hướng ra phía người nhìn; I = ${formatShort(current, lang)} A, r = ${formatShort(distanceCm, lang)} cm, B = ${textField} µT`,
    `Concentric magnetic field lines around a wire, counterclockwise with current toward the viewer; I = ${formatShort(current, lang)} A, r = ${formatShort(distanceCm, lang)} cm, B = ${textField} µT`,
  );
  const centerX = 160;
  const centerY = 52;
  const radii = [12, 22, 32, 42];
  return <fieldset>
    <legend>{tr("Phòng thí nghiệm · từ trường của dây dẫn thẳng", "Lab · magnetic field of a straight wire")}</legend>
    <p>{tr(
      "Kéo cường độ dòng điện và khoảng cách tới dây để xem độ lớn từ trường. Công thức dùng cho dây thẳng rất dài trong không khí.",
      "Adjust the current and the distance from the wire to see the field strength. The formula applies to a very long straight wire in air.",
    )}</p>
    <Slider label={tr("Cường độ dòng điện I (A)", "Current I (A)")} lang={lang} min={1} max={20} value={current} set={setCurrent} />
    <Slider label={tr("Khoảng cách tới dây r (cm)", "Distance from wire r (cm)")} lang={lang} min={1} max={50} value={distanceCm} set={setDistanceCm} />
    <figure style={{ margin: "12px 0" }}>
      <svg viewBox="0 0 320 108" role="img" aria-label={chartLabel} style={{ display: "block", width: "100%", maxWidth: 380, height: "auto" }}>
        {radii.map((radius, index) => <g key={radius}>
          <circle cx={centerX} cy={centerY} r={radius} fill="none" stroke="var(--accent)" strokeOpacity={0.9 - index * 0.18} strokeWidth="1.5" />
          <polygon
            points={`${centerX - 6},${centerY - radius} ${centerX + 2},${centerY - radius - 4} ${centerX + 2},${centerY - radius + 4}`}
            fill="var(--accent)"
            fillOpacity={0.9 - index * 0.18}
          />
        </g>)}
        <circle cx={centerX} cy={centerY} r="4.5" fill="var(--accent)" />
      </svg>
      <figcaption className="lecture-note">{tr(
        "Nhìn từ phía đầu dây với dòng điện hướng ra phía người nhìn, các đường sức quay ngược chiều kim đồng hồ (quy tắc bàn tay phải). Hình vẽ là sơ đồ, không theo tỉ lệ khoảng cách.",
        "Viewed from the end where the current comes toward you, the field lines run counterclockwise (right-hand grip rule). The drawing is schematic, not to scale for distance.",
      )}</figcaption>
    </figure>
    <p>
      {tr("Độ lớn từ trường tại điểm cách dây:", "Magnetic field strength at a point from the wire:")} <output>{textField} µT</output>
    </p>
    <p>{tr(
      "Ví dụ kiểm tra: dòng 10 A tại khoảng cách 10 cm cho 20,0 µT; tại 5 cm cho 40,0 µT. Từ trường Trái Đất ở bề mặt khoảng 25–65 µT.",
      "Check: a 10 A current gives 20.0 µT at 10 cm and 40.0 µT at 5 cm. Earth's surface field is about 25–65 µT.",
    )}</p>
  </fieldset>;
}

function OpticsLab({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  const [reverse, setReverse] = useState(false);
  const [angle, setAngle] = useState(30);
  const rad = angle * Math.PI / 180;
  const sine = Math.sin(rad) * (reverse ? 1.5 : 1 / 1.5);
  const r = sine > 1 ? null : Math.asin(sine);
  const air = vi ? "Không khí" : "Air";
  const glass = vi ? "Thủy tinh" : "Glass";
  const top = reverse ? glass : air;
  const bottom = reverse ? air : glass;
  const label = (vi ? "Góc phản xạ " : "Reflection ") + angle + "° · " +
    (r === null ? (vi ? "Phản xạ toàn phần" : "Total internal reflection")
      : (vi ? "Góc khúc xạ " : "Refraction ") + formatFixed(r * 180 / Math.PI, lang, 2) + "°");
  return <fieldset>
    <legend>{vi ? "Đường đi của tia sáng" : "Ray paths"}</legend>
    <button type="button" onClick={() => setReverse(!reverse)}>{vi ? "Đổi chiều truyền sáng" : "Reverse light direction"}</button>
    <Slider label={vi ? "Góc tới (°)" : "Incidence (°)"} lang={lang} min={0} max={89} value={angle} set={setAngle} />
    <svg viewBox="0 0 320 200" role="img" aria-label={top + " → " + bottom + " · " + label} style={{width:"100%",maxWidth:460,display:"block"}}>
      <rect y={reverse ? 0 : 100} width="320" height="100" fill="#389eca" opacity=".16"/>
      <path d="M0 100H320" stroke="currentColor"/>
      <path d="M160 0V200" stroke="currentColor" strokeDasharray="4 4"/>
      <g fill="currentColor" fontSize="11"><text x="4" y="15">{top}</text><text x="4" y="193">{bottom}</text></g>
      {[angle,-angle,...(r === null ? [] : [r*180/Math.PI-180])].map((deg,j) => {
        const color = ["#d97706","#db477d","#1683cf"][j];
        return <g key={j} transform={"translate(160 100) rotate(" + (-deg) + ")"}>
          <path d="M0 0V-92" stroke={color} strokeWidth="2.5"/>
          <path d="M0 -6L5 5H-5Z" fill={color} transform={j === 0 ? "translate(0 -60) rotate(180)" : "translate(0 -38)"}/>
        </g>;
      })}
    </svg>
    <output>{label}</output>
    <p>{vi ? "Nét đứt là pháp tuyến. Tia tới màu cam, tia phản xạ màu hồng, tia khúc xạ màu xanh. Thử chiếu từ thủy tinh ra không khí ở 41° rồi 42°." : "The dashed line is the normal. Orange is incident, pink reflected and blue transmitted. Try glass to air at 41° and then 42°."}</p>
  </fieldset>;
}

function MotionLab({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  const [osc, setOsc] = useState(true);
  const [t, setT] = useState(0);
  const pi = Math.PI;
  const rows = osc ? [
    {unit:"x (m)", scale:2, f:(u:number) => 2*Math.cos(pi*u)},
    {unit:"v (m/s)", scale:2*pi, f:(u:number) => -2*pi*Math.sin(pi*u)},
    {unit:"a (m/s²)", scale:2*pi*pi, f:(u:number) => -2*pi*pi*Math.cos(pi*u)},
  ] : [
    {unit:"x (m)", scale:4, f:(u:number) => 4*u-u*u},
    {unit:"v (m/s)", scale:4, f:(u:number) => 4-2*u},
    {unit:"a (m/s²)", scale:4, f:() => -2},
  ];
  const label = rows.map(({unit,f}) => unit + " = " + formatFixed(Number(f(t).toFixed(2)),lang,2)).join(" · ");
  return <fieldset>
    <legend>{vi ? "Chuyển động một chiều" : "One-dimensional motion"}</legend>
    <div className="read-switch">
      <button type="button" aria-pressed={osc} onClick={() => setOsc(true)}>{vi ? "Dao động điều hòa" : "Harmonic motion"}</button>
      <button type="button" aria-pressed={!osc} onClick={() => setOsc(false)}>{vi ? "Gia tốc không đổi" : "Constant acceleration"}</button>
    </div>
    <p>{osc ? "x = 2 cos(πt) · v = −2π sin(πt) · a = −π²x" : "x = 4t − t² · v = 4 − 2t · a = −2"}</p>
    <Slider label={vi ? "Thời gian (s)" : "Time (s)"} lang={lang} min={0} max={4} step={0.05} value={t} set={setT}/>
    <svg role="img" aria-label={label} viewBox="0 0 320 250" style={{width:"100%",maxWidth:520,display:"block"}}>
      {rows.map(({unit,f,scale},j) => {
        const y = (u:number) => 40+76*j-30*f(u)/scale;
        const color = ["#148979","#327ed4","#d95b32"][j];
        return <g key={unit}>
          <text x="1" y={40+76*j} fontSize="11" fill="currentColor">{unit}</text>
          <path d={"M56 "+(40+76*j)+"H304"} stroke="currentColor" opacity=".4"/>
          <polyline fill="none" stroke={color} strokeWidth="2" points={Array.from({length:161},(_,k) => [56+62*k/40,y(k/40)].join(",")).join(" ")}/>
          <circle cx={56+62*t} cy={y(t)} r="4" fill={color}/>
        </g>;
      })}
      <line x1={56+62*t} x2={56+62*t} y1="6" y2="226" stroke="currentColor" strokeDasharray="3 3"/>
      {[0,1,2,3,4].map(u => <text key={u} x={56+62*u} y="243" fill="currentColor" fontSize="11" textAnchor="middle">{u}s</text>)}
    </svg>
    <output>{label}</output>
    <p>{vi ? "Mỗi đường ngang là mức 0. Ba trục dọc dùng thang đo riêng. Kéo đến lúc v bằng 0 và xem dấu của a." : "Each horizontal line marks zero. Vertical scales differ. Move to a time when v is zero and check the sign of a."}</p>
  </fieldset>;
}

export function PhysicsConceptsLab({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<PhysicsConceptId>("spectrum");
  const i = lang === "vi" ? 0 : 1;
  const tr = (vi: string, en: string) => i ? en : vi;
  const concept = physicsConcepts.find((item) => item.id === selected) ?? physicsConcepts[0]!;

  return <section className="policy" id="vat-ly-song-dien-tu" aria-labelledby="physics-concepts-title">
    <h2 id="physics-concepts-title">{tr("Vật lý sóng, bức xạ và điện từ", "Waves, radiation and electromagnetism")}</h2>
    <p>{tr(
      "Từ đường đi của ánh sáng đến chuyển động của vật, hãy thay đổi thông số rồi đối chiếu hình vẽ với phương trình.",
      "Explore light paths and motion by changing the controls and comparing each diagram with its equations.",
    )}</p>
    <p className="lecture-note">{tr(
      "Đây là các mô hình vật lý với số liệu lý tưởng hóa để học; khi áp dụng thực tế cần kiểm tra điều kiện và đơn vị.",
      "These are physics models with idealized teaching values; check the conditions and units before applying them in practice.",
    )}</p>
    <div className="read-switch">
      {physicsConcepts.map((item, n) => <button
        key={item.id}
        type="button"
        aria-pressed={item.id === selected}
        onClick={() => setSelected(item.id)}
      >
        {n + 1}. {item.label[i]}
      </button>)}
    </div>
    <article aria-labelledby={`physics-concept-${concept.id}`} style={{ marginTop: 16 }}>
      <h3 id={`physics-concept-${concept.id}`}>{concept.title[i]}</h3>
      <p><strong>{tr("Khái niệm:", "Concept:")}</strong> <MathText text={concept.core[i]} /></p>
      <p><strong>{tr("Công thức:", "Formulas:")}</strong> <MathText text={concept.formula[i]} /></p>
      <p><strong>{tr("Ứng dụng:", "Applications:")}</strong> <MathText text={concept.use[i]} /></p>
      <p><strong>{tr("Giới hạn:", "Limits:")}</strong> <MathText text={concept.limits[i]} /></p>
      <p className="lecture-note"><strong>{tr("Ví dụ", "Example")}</strong> · <MathText text={concept.example[i]} /></p>
      {concept.id === "spectrum" && <SpectrumLab lang={lang} />}
      {concept.id === "radiation" && <RadiationLab lang={lang} />}
      {concept.id === "interference" && <InterferenceLab lang={lang} />}
      {concept.id === "current" && <CurrentLab lang={lang} />}
      {concept.id === "magnetic" && <MagneticLab lang={lang} />}
      {concept.id === "optics" && <OpticsLab lang={lang} />}
      {concept.id === "motion" && <MotionLab lang={lang} />}
      <Exercise key={concept.id} drill={concept.drill} lang={lang} />
    </article>
    <details>
      <summary>{tr("Tài liệu tham khảo", "References")}</summary>
      <ul>{physicsConceptReferences.map((reference) => <li key={reference}>{reference}</li>)}</ul>
    </details>
  </section>;
}
