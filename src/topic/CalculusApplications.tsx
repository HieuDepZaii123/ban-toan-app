import { useState } from "react";
import { derivativePractice, integralPractice, calculusAdvancedPractice } from "../content/vary/calculusPractice.ts";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import "./calculusApplications.css";

type Pair = [string, string];
type Model = {
  title: Pair;
  problem: Pair;
  input: Pair;
  unit: string;
  result: Pair;
  outputUnit: string;
  initial: number;
  max: number;
  ceiling: number;
  target: number;
  value: (x: number) => number;
  explain: Pair;
  links: typeof derivativePractice.links;
};

const models = {
  derivative: {
    title: ["Rào vườn sát tường", "Fencing a garden"],
    problem: [
      "Một cạnh vườn hình chữ nhật dựa vào tường. Dùng hết 24 m rào cho ba cạnh còn lại. Kéo thanh trượt để tìm chiều sâu vuông góc với tường cho diện tích lớn nhất.",
      "One side of a rectangular garden lies along a wall. Use all 24 m of fencing for the other three sides. Find the depth perpendicular to the wall that maximizes area.",
    ],
    input: ["Chiều sâu", "Depth"], unit: "m", result: ["Diện tích", "Area"], outputUnit: "m²",
    initial: 3, max: 12, ceiling: 80, target: 72,
    value: x => x * (24 - 2 * x),
    explain: [
      "Chiều ngang còn $24-2x$ mét. Từ $A(x)=x(24-2x)$ suy ra $A'(x)=24-4x$. Đạo hàm đổi từ dương sang âm tại $x=6$. Vườn rộng $12$ m và sâu $6$ m đạt $72$ m².",
      "The width is $24-2x$ metres. From $A(x)=x(24-2x)$ we get $A'(x)=24-4x$. The derivative changes from positive to negative at $x=6$. A width of $12$ m and depth of $6$ m yield $72$ m².",
    ],
    links: derivativePractice.links,
  },
  integral: {
    title: ["Khi nào cần tắt máy bơm?", "When should the pump stop?"],
    problem: [
      "Bể rỗng chứa tối đa 48 lít. Lưu lượng ở phút thứ $t$ là $8+2t$ lít/phút. Chọn lúc tắt bơm để bể vừa đầy. Đồ thị tính cả nước đã tràn.",
      "An empty tank holds 48 litres. Flow at minute $t$ is $8+2t$ litres per minute. Stop the pump just as the tank fills. The graph includes any overflow.",
    ],
    input: ["Thời gian bơm", "Pumping time"], unit: "min", result: ["Đã bơm", "Pumped"], outputUnit: "L",
    initial: 2, max: 6, ceiling: 90, target: 48,
    value: t => 8 * t + t * t,
    explain: [
      "Tổng lượng nước đã bơm là $V(t)=\\int_0^t(8+2s)\\,ds=8t+t^2$. Giải $V(t)=48$ được $t=4$ hoặc $t=-12$. Chỉ nhận $4$ phút vì thời gian không âm và lưu lượng luôn dương.",
      "Total delivery is $V(t)=\\int_0^t(8+2s)\\,ds=8t+t^2$. Solving $V(t)=48$ gives $t=4$ or $t=-12$. Only $4$ minutes is feasible since time is nonnegative and flow stays positive.",
    ],
    links: integralPractice.links,
  },
  "calculus-advanced": {
    title: ["Một cốc nước nguội dần", "Cooling a cup of water"],
    problem: [
      "Nước ban đầu ở 60 °C, phòng ở 20 °C. Cứ 10 phút, chênh lệch nhiệt độ giảm một nửa. Tìm thời điểm nước đạt 30 °C.",
      "Water starts at 60 °C in a room at 20 °C. The temperature difference halves every 10 minutes. Find the time when the water reaches 30 °C.",
    ],
    input: ["Thời gian", "Time"], unit: "min", result: ["Nhiệt độ", "Temperature"], outputUnit: "°C",
    initial: 10, max: 40, ceiling: 65, target: 30,
    value: t => 20 + 40 * 2 ** (-t / 10),
    explain: [
      "Với mô hình $T'=-(\\ln 2)(T-20)/10$, nghiệm là $T(t)=20+40\\cdot 2^{-t/10}$. Chênh lệch giảm từ $40$ xuống $10$ độ sau hai lần giảm một nửa, tức $20$ phút.",
      "The model $T'=-(\\ln 2)(T-20)/10$ gives $T(t)=20+40\\cdot 2^{-t/10}$. The difference falls from $40$ to $10$ degrees after two halvings, or $20$ minutes.",
    ],
    links: calculusAdvancedPractice.links,
  },
} satisfies Record<string, Model>;

type Topic = keyof typeof models;

function feedback(id: Topic, value: number, lang: number) {
  if (id === "derivative") {
    const slope = 24 - 4 * value;
    return [
      `Rộng ${24 - 2 * value} m · A′ = ${slope}. ${slope > 0 ? "Tăng chiều sâu để được thêm diện tích." : slope < 0 ? "Thử giảm chiều sâu." : "Đã đạt diện tích lớn nhất."}`,
      `Width ${24 - 2 * value} m · A′ = ${slope}. ${slope > 0 ? "Increase the depth for more area." : slope < 0 ? "Try less depth." : "Maximum area reached."}`,
    ][lang];
  }
  if (id === "integral") {
    const excess = models.integral.value(value) - models.integral.target;
    if (excess === 0) return ["Bể vừa đầy. Tắt bơm ngay lúc này.", "Exactly full. Stop the pump now."][lang];
    return excess > 0 ? [`Đã tràn ${excess} lít.`, `${excess} litres overflowed.`][lang]
      : [`Còn thiếu ${-excess} lít.`, `${-excess} litres still needed.`][lang];
  }
  const temp = models[id].value(value);
  if (temp === models[id].target) return ["Vừa đạt 30 °C.", "Exactly 30 °C."][lang];
  return temp > models[id].target ? ["Nước vẫn nóng hơn 30 °C.", "Still warmer than 30 °C."][lang]
    : ["Nước đã nguội dưới 30 °C.", "Already below 30 °C."][lang];
}

function Curve({ model, x, locale }: { model: Model; x: number; locale: 0 | 1 }) {
  const px = (u: number) => 38 + 258 * u / model.max;
  const py = (v: number) => 128 - 110 * v / model.ceiling;
  const line = Array.from({ length: 81 }, (_, i) => {
    const u = i * model.max / 80;
    return `${px(u)},${py(model.value(u))}`;
  }).join(" ");
  const y = py(model.value(x));
  return (
    <svg viewBox="0 0 326 159" role="img" aria-label={`${model.result[locale]} (${model.outputUnit}) / ${model.input[locale]} (${model.unit})`}>
      <path d="M38 12 V128 H304" fill="none" stroke="var(--muted)" />
      <g fontSize="12" fill="currentColor">
        <text x="30" y="15" textAnchor="end">{model.outputUnit}</text>
        <text x="30" y={py(model.target) + 4} textAnchor="end">{model.target}</text>
        <text x="38" y="146" textAnchor="middle">0</text>
        <text x="167" y="146" textAnchor="middle">{model.max / 2}</text>
        <text x="296" y="146" textAnchor="middle">{model.max}</text>
        <text x="318" y="146" textAnchor="middle">{model.unit}</text>
      </g>
      <path d={`M38 ${py(model.target)} H296`} stroke="var(--clay)" strokeDasharray="4 4" />
      <polyline points={line} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <path d={`M${px(x)} 128 V${y}`} stroke="var(--ink-soft)" strokeDasharray="2 3" />
      <circle cx={px(x)} cy={y} r="5" fill="var(--clay)" stroke="var(--sheet)" strokeWidth="1.5" />
    </svg>
  );
}

export default function CalculusApplications({ topicId }: { topicId: Topic }) {
  const locale = useLang() === "en" ? 1 : 0;
  const model = models[topicId];
  const [x, setX] = useState(model.initial);
  const unit = model.unit === "min" && !locale ? "phút" : model.unit;
  const y = model.value(x);
  const result = new Intl.NumberFormat(locale ? "en" : "vi", { maximumFractionDigits: 1 }).format(y);
  return (
    <section className="calc-apply" aria-labelledby="calc-heading">
      <h2 id="calc-heading">{locale ? "Practice and applications" : "Bài tập và ứng dụng"}</h2>
      <div className="calc-model">
        <h3>{model.title[locale]}</h3>
        <p><MathText text={model.problem[locale]} /></p>
        <Curve model={model} x={x} locale={locale} />
        <div className="calc-pair">
          <label htmlFor="calc-input">{model.input[locale]} <strong>{x} {unit}</strong></label>
          <span>{model.result[locale]} <strong>{Number.isInteger(y * 10) ? "" : "≈ "}{result} {model.outputUnit}</strong></span>
        </div>
        <input id="calc-input" type="range" min={0} max={model.max} step={1} value={x}
          aria-valuetext={`${x} ${unit}`} onChange={e => setX(e.currentTarget.valueAsNumber)} />
        <p role="status" aria-atomic="true">
          <span className="calc-reading">{model.result[locale]} {result} {model.outputUnit}. </span>
          {feedback(topicId, x, locale)}
        </p>
        <details>
          <summary>{locale ? "See the reasoning" : "Xem cách giải"}</summary>
          <MathText text={model.explain[locale]} />
        </details>
      </div>
      <p>{locale ? "Pick a problem. Use New numbers to try another version." : "Chọn bài để làm. Bấm Đề mới để luyện với số liệu khác."}</p>
      <ol>
        {model.links.map(({ id, title }) => (
          <li key={id}><A href={`/t/${topicId}?tab=lam&q=${id}`}>{title[locale]}</A></li>
        ))}
      </ol>
    </section>
  );
}
