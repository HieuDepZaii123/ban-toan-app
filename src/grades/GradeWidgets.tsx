import { useState } from "react";
import type { GradeWidget } from "../content/grades/types.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";

export function GradeWidgetView({ kind, lang = "vi" }: { kind: GradeWidget; lang?: Lang }) {
  if (kind === "quadratic-general") return <GeneralQuadratic lang={lang} />;
  if (kind === "fraction") return <FractionBar lang={lang} />;
  if (kind === "line") return <NumberLine lang={lang} />;
  if (kind === "linear") return <LinearSlider lang={lang} />;
  if (kind === "area") return <AreaDemo lang={lang} />;
  if (kind === "circle") return <CircleDrag lang={lang} />;
  if (kind === "unit-circle") return <UnitCircleDemo lang={lang} />;
  return <QuadraticSlider lang={lang} />;
}

function AreaDemo({ lang }: { lang: Lang }) {
  const [shape, setShape] = useState<"triangle" | "trapezoid">("triangle");
  const [base, setBase] = useState(6);
  const [top, setTop] = useState(3);
  const [height, setHeight] = useState(4);
  const topBase = Math.min(top, base);
  const area = shape === "triangle" ? (base * height) / 2 : ((base + topBase) * height) / 2;
  const left = 30;
  const right = left + base * 18;
  const apexX = (left + right) / 2;
  const topWidth = topBase * 18;
  const topLeft = (left + right - topWidth) / 2;
  const topRight = topLeft + topWidth;
  const topY = 96 - height * 11;
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Chọn hình rồi đổi kích thước để thấy diện tích thay đổi.", "Choose a shape, then change its size to see the area change.")}</p>
      <div role="group" aria-label={t(lang, "Chọn hình tính diện tích", "Choose a shape to measure")}>
        <button type="button" aria-pressed={shape === "triangle"} onClick={() => setShape("triangle")}>{t(lang, "Tam giác", "Triangle")}</button>
        <button type="button" aria-pressed={shape === "trapezoid"} onClick={() => setShape("trapezoid")}>{t(lang, "Hình thang", "Trapezoid")}</button>
      </div>
      <svg viewBox="0 0 280 120" role="img" aria-label={shape === "triangle" ? t(lang, `Tam giác đáy ${base}, chiều cao ${height}, diện tích ${area}`, `Triangle with base ${base}, height ${height}, area ${area}`) : t(lang, `Hình thang hai đáy ${base} và ${topBase}, chiều cao ${height}, diện tích ${area}`, `Trapezoid with bases ${base} and ${topBase}, height ${height}, area ${area}`)}>
        {shape === "triangle" ? (
          <polygon points={`${left},96 ${right},96 ${apexX},${topY}`} className="grade-stroke" fill="var(--accent-soft)" />
        ) : (
          <polygon points={`${left},96 ${right},96 ${topRight},${topY} ${topLeft},${topY}`} className="grade-stroke" fill="var(--accent-soft)" />
        )}
        <line x1={apexX} y1="96" x2={apexX} y2={topY} className="grade-stroke" strokeDasharray="4 3" />
        <circle cx={left} cy="96" r="3" className="grade-ink" />
        <circle cx={right} cy="96" r="3" className="grade-ink" />
        <text x={apexX + 4} y={(96 + topY) / 2} className="grade-ink">h={height}</text>
        <text x={apexX - 10} y="112" className="grade-ink">{t(lang, "đáy", "base")}={base}</text>
        {shape === "trapezoid" ? <text x={apexX - 10} y={topY - 5} className="grade-ink">{t(lang, "đáy", "base")}={topBase}</text> : null}
      </svg>
      <label className="grade-ask">{t(lang, "Đáy", "Base")} <input type="range" min={2} max={10} step={1} value={base} aria-valuemin={2} aria-valuemax={10} aria-valuenow={base} onChange={(e) => setBase(Number(e.target.value))} /></label>
      {shape === "trapezoid" ? <label className="grade-ask">{t(lang, "Đáy nhỏ", "Top base")} <input type="range" min={1} max={base} step={1} value={topBase} aria-valuemin={1} aria-valuemax={base} aria-valuenow={topBase} onChange={(e) => setTop(Number(e.target.value))} /></label> : null}
      <label className="grade-ask">{t(lang, "Chiều cao", "Height")} <input type="range" min={1} max={6} step={1} value={height} aria-valuemin={1} aria-valuemax={6} aria-valuenow={height} onChange={(e) => setHeight(Number(e.target.value))} /></label>
      <p>{shape === "triangle"
        ? t(lang, `Diện tích = đáy × chiều cao ÷ 2 = ${base} × ${height} ÷ 2 = ${area}.`, `Area = base × height ÷ 2 = ${base} × ${height} ÷ 2 = ${area}.`)
        : t(lang, `Diện tích = (đáy lớn + đáy nhỏ) × chiều cao ÷ 2 = (${base} + ${topBase}) × ${height} ÷ 2 = ${area}.`, `Area = (base + top base) × height ÷ 2 = (${base} + ${topBase}) × ${height} ÷ 2 = ${area}.`)}</p>
    </div>
  );
}

function UnitCircleDemo({ lang }: { lang: Lang }) {
  const [degrees, setDegrees] = useState(60);
  const radians = (degrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const cx = 140;
  const cy = 104;
  const radius = 76;
  const px = cx + radius * cos;
  const py = cy - radius * sin;
  const arcX = cx + 22 * cos;
  const arcY = cy - 22 * sin;
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Trên đường tròn đơn vị, hoành độ là cos θ và tung độ là sin θ.", "On the unit circle, the x-coordinate is cos θ and the y-coordinate is sin θ.")}</p>
      <svg viewBox="0 0 280 210" role="img" aria-label={t(lang, `Góc ${degrees} độ, điểm trên đường tròn đơn vị có tọa độ (${cos.toFixed(2)}, ${sin.toFixed(2)})`, `Angle ${degrees} degrees; the point on the unit circle has coordinates (${cos.toFixed(2)}, ${sin.toFixed(2)})`)}>
        <line x1="38" y1={cy} x2="242" y2={cy} className="grade-stroke" />
        <line x1={cx} y1="12" x2={cx} y2="196" className="grade-stroke" />
        <circle cx={cx} cy={cy} r={radius} className="grade-stroke" fill="none" />
        <path d={`M ${cx + 22} ${cy} A 22 22 0 ${degrees > 180 ? 1 : 0} 0 ${arcX} ${arcY}`} className="grade-ink" fill="none" />
        <line x1={cx} y1={cy} x2={px} y2={py} className="grade-stroke" />
        <line x1={px} y1={py} x2={px} y2={cy} className="grade-stroke" strokeDasharray="4 3" />
        <line x1={cx} y1={cy} x2={px} y2={cy} className="grade-stroke" strokeDasharray="4 3" />
        <circle cx={px} cy={py} r="5" className="grade-ink" />
        <text x={cos < 0 ? cx - radius / 2 + 5 : cx + radius / 2 - 5} y={cy + 15} className="grade-ink">cos θ</text>
        <text x={px + 5} y={py - 5} className="grade-ink">P</text>
        <text x="244" y={cy - 4} className="grade-ink">x</text>
        <text x={cx + 4} y="14" className="grade-ink">y</text>
      </svg>
      <label className="grade-ask">
        {t(lang, "Góc θ", "Angle θ")}
        <input type="range" min={0} max={360} step={15} value={degrees} aria-valuemin={0} aria-valuemax={360} aria-valuenow={degrees} onChange={(event) => setDegrees(Number(event.target.value))} />
      </label>
      <p>θ = {degrees}°. cos θ ≈ {cos.toFixed(2)}; sin θ ≈ {sin.toFixed(2)}.</p>
    </div>
  );
}

/** Kéo bán kính: thấy rõ chu vi, diện tích và đường kính đổi thế nào. */
function CircleDrag({ lang }: { lang: Lang }) {
  const [r, setR] = useState(2);
  const px = r * 14;
  const area = 3.14 * r * r;
  const circ = 2 * 3.14 * r;
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Kéo bán kính để thấy đường kính, chu vi và diện tích đổi thế nào (lấy π = 3,14).", "Drag the radius to see how the diameter, circumference and area change (using π = 3.14).")}</p>
      <svg viewBox="0 0 280 140" role="img" aria-label={t(lang, `Hình tròn bán kính ${r}, đường kính ${2 * r}`, `Circle with radius ${r}, diameter ${2 * r}`)}>
        <line x1="140" y1="70" x2={140 + px} y2="70" className="grade-stroke" />
        <line x1={140 - px} y1="70" x2={140 + px} y2="70" className="grade-stroke" strokeDasharray="4 3" />
        <circle cx="140" cy="70" r={px} className="grade-stroke" fill="var(--accent-soft)" />
        <circle cx="140" cy="70" r="4" className="grade-ink" />
        <circle cx={140 + px} cy="70" r="4" className="grade-ink" />
      </svg>
      <label className="grade-ask">{t(lang, "Bán kính", "Radius")} <input type="range" min={1} max={5} step={1} value={r} aria-valuemin={1} aria-valuemax={5} aria-valuenow={r} onChange={(e) => setR(Number(e.target.value))} /></label>
      <p>{t(lang, `Đường kính = ${2 * r}. Chu vi = 2πr ≈ ${circ.toFixed(1)}. Diện tích = πr² ≈ ${area.toFixed(1)}.`, `Diameter = ${2 * r}. Circumference = 2πr ≈ ${circ.toFixed(1)}. Area = πr² ≈ ${area.toFixed(1)}.`)}</p>
    </div>
  );
}

function FractionBar({ lang }: { lang: Lang }) {
  const [parts, setParts] = useState(4);
  const [filled, setFilled] = useState(1);
  const safeFilled = Math.min(filled, parts);
  const width = 280 / parts;
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Thanh phần: tô một số phần bằng nhau.", "Fraction bar: shade some equal parts.")}</p>
      <svg viewBox="0 0 280 48" role="img" aria-label={t(lang, `Đã tô ${safeFilled} trên ${parts} phần bằng nhau`, `${safeFilled} of ${parts} equal parts shaded`)}>
        {Array.from({ length: parts }, (_, index) => (
          <rect key={index} x={index * width + 1} y="8" width={Math.max(width - 2, 1)} height="32" className="grade-stroke" fill={index < safeFilled ? "var(--accent)" : "none"} />
        ))}
      </svg>
      <label className="grade-ask">
        {t(lang, "Số phần bằng nhau", "Number of equal parts")}
        <input type="range" min={1} max={8} value={parts} aria-valuemin={1} aria-valuemax={8} aria-valuenow={parts} onChange={(event) => setParts(Number(event.target.value))} />
      </label>
      <label className="grade-ask">
        {t(lang, "Số phần được tô", "Number of shaded parts")}
        <input type="range" min={0} max={parts} value={safeFilled} aria-valuemin={0} aria-valuemax={parts} aria-valuenow={safeFilled} onChange={(event) => setFilled(Number(event.target.value))} />
      </label>
      <p>{t(lang, `Đang tô ${safeFilled} phần trong ${parts} phần bằng nhau.`, `Shading ${safeFilled} of ${parts} equal parts.`)}</p>
    </div>
  );
}

function NumberLine({ lang }: { lang: Lang }) {
  const [value, setValue] = useState(0);
  const x = 20 + ((value + 5) / 10) * 240;
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Trục số từ −5 đến 5.", "Number line from −5 to 5.")}</p>
      <svg viewBox="0 0 280 64" role="img" aria-label={t(lang, `Điểm đang chọn là ${value}`, `The chosen point is ${value}`)}>
        <line x1="20" y1="32" x2="260" y2="32" className="grade-stroke" />
        {Array.from({ length: 11 }, (_, index) => {
          const tick = 20 + index * 24;
          return <line key={tick} x1={tick} y1="26" x2={tick} y2="38" className="grade-stroke" />;
        })}
        <circle cx={x} cy="32" r="7" className="grade-ink" />
      </svg>
      <label className="grade-ask">
        {t(lang, "Chọn số", "Choose a number")}
        <input type="range" min={-5} max={5} step={1} value={value} aria-valuemin={-5} aria-valuemax={5} aria-valuenow={value} onChange={(event) => setValue(Number(event.target.value))} />
      </label>
      <p>{t(lang, `Số đang chọn là ${value}.`, `The chosen number is ${value}.`)}</p>
    </div>
  );
}

function LinearSlider({ lang }: { lang: Lang }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const points = [-2, -1, 0, 1, 2].map((x) => ({ x, y: a * x + b }));
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Đồ thị của hàm số bậc nhất khi đổi hệ số.", "The graph of a linear function as its coefficients change.")}</p>
      <Graph points={points} label={t(lang, `Đồ thị y bằng ${a} x cộng ${b}`, `Graph of y = ${a}x + ${b}`)} />
      <label className="grade-ask">
        {t(lang, "Hệ số a", "Coefficient a")}
        <input type="range" min={-3} max={3} step={1} value={a} aria-valuemin={-3} aria-valuemax={3} aria-valuenow={a} onChange={(event) => setA(Number(event.target.value))} />
      </label>
      <label className="grade-ask">
        {t(lang, "Số hạng b", "Constant b")}
        <input type="range" min={-3} max={3} step={1} value={b} aria-valuemin={-3} aria-valuemax={3} aria-valuenow={b} onChange={(event) => setB(Number(event.target.value))} />
      </label>
      <p>{t(lang, `Tại x bằng 1, y bằng ${a + b}.`, `At x = 1, y = ${a + b}.`)}</p>
    </div>
  );
}

function QuadraticSlider({ lang }: { lang: Lang }) {
  const [a, setA] = useState(1);
  const points = [-2, -1, 0, 1, 2].map((x) => ({ x, y: a * x * x }));
  return (
    <div className="grade-widget">
      <p className="lecture-note">{t(lang, "Đồ thị của y bằng a x bình khi đổi hệ số a.", "The graph of y = ax² as coefficient a changes.")}</p>
      <Graph points={points} label={t(lang, `Đồ thị y bằng ${a} x bình`, `Graph of y = ${a}x²`)} />
      <label className="grade-ask">
        {t(lang, "Hệ số a", "Coefficient a")}
        <input type="range" min={-2} max={2} step={1} value={a} aria-valuemin={-2} aria-valuemax={2} aria-valuenow={a} onChange={(event) => setA(Number(event.target.value))} />
      </label>
      <p>{a === 0 ? t(lang, "Đồ thị là trục hoành, không có đỉnh parabol.", "The graph is the x-axis and has no parabola vertex.") : t(lang, `Tại x bằng 2, y bằng ${a * 4}. Đỉnh vẫn ở gốc tọa độ.`, `At x = 2, y = ${a * 4}. The vertex stays at the origin.`)}</p>
    </div>
  );
}

function Graph({ points, label }: { points: { x: number; y: number }[]; label: string }) {
  const max = Math.max(4, ...points.map((point) => Math.abs(point.y)));
  const xy = points.map((point) => {
    const x = 140 + point.x * 40;
    const y = 70 - (point.y / max) * 50;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 280 140" role="img" aria-label={label}>
      <line x1="20" y1="70" x2="260" y2="70" className="grade-stroke" />
      <line x1="140" y1="12" x2="140" y2="128" className="grade-stroke" />
      <polyline points={xy} className="grade-stroke" fill="none" />
    </svg>
  );
}

// Slider coefficients are integers. Keep non-integral coordinates and roots exact.
function ratio(numerator: number, denominator: number): string {
  const value = numerator / denominator;
  if (Number.isInteger(value)) return String(value);
  const sign = denominator < 0 ? -1 : 1;
  return `${sign * numerator}/${Math.abs(denominator)}`;
}

function GeneralQuadratic({ lang }: { lang: Lang }) {
  const [coefficients, setCoefficients] = useState({ a: 1, b: -3, c: 2 });
  const { a, b, c } = coefficients;
  const delta = b * b - 4 * a * c;
  const points = Array.from({ length: 81 }, (_, i) => {
    const x = -2 + i / 20;
    return { x, y: a * x * x + b * x + c };
  });
  return <div className="grade-widget">
    <Graph points={points} label={`y = ${a}x² + ${b}x + ${c}`} />
    {(["a", "b", "c"] as const).map(key => <label key={key}>{t(lang, "Hệ số", "Coefficient")} {key}
      <input type="range" min={-5} max={5} step={1} value={coefficients[key]}
        onChange={event => setCoefficients(previous => ({ ...previous, [key]: Number(event.target.value) }))} />
    </label>)}
    {a === 0 ? (
      <p>{t(lang, "Không phải phương trình bậc hai.", "This is not a quadratic equation.")} {b !== 0
        ? `x = ${ratio(-c, b)}`
        : c === 0 ? t(lang, "Vô số nghiệm.", "Infinitely many solutions.") : t(lang, "Vô nghiệm.", "No solution.")}</p>
    ) : <>
      <p>Delta = {delta}. {delta < 0 ? t(lang, "Vô nghiệm thực.", "No real roots.") : delta === 0
        ? t(lang, "Nghiệm kép.", "One repeated root.") : t(lang, "Hai nghiệm thực phân biệt.", "Two distinct real roots.")}</p>
      {delta >= 0 && <p>Viète: {t(lang, "tổng hai nghiệm", "sum of roots")} = {ratio(-b, a)}; {t(lang, "tích hai nghiệm", "product of roots")} = {ratio(c, a)}.</p>}
      <p>{t(lang, "Đỉnh", "Vertex")} ({ratio(-b, 2 * a)}; {ratio(-delta, 4 * a)}).</p>
    </>}
  </div>;
}
