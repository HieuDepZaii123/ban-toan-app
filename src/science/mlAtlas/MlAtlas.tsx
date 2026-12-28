import katex from "katex";
import { useMemo, useState } from "react";
import { MathText } from "../../ui/MathText.tsx";
import { Slider } from "../../ui/Slider.tsx";
import { Exercise } from "../ScienceExercise.tsx";
import { algorithms, known, taskNames, type Algorithm, type Level, type Task } from "./algorithms.ts";
import { demos, type Metric, type Pair, type Plot } from "./compute.ts";
import "./mlAtlas.css";

type Lang = "vi" | "en";
const pick = (pair: Pair, lang: Lang) => (lang === "en" ? pair[1] : pair[0]);
const num = (x: number, digits: number, lang: Lang) => {
  if (!Number.isFinite(x)) return "—";
  const text = String(Number(x.toFixed(digits))).replace("-", "−");
  return lang === "en" ? text : text.replace(".", ",");
};
const metricText = (m: Metric, lang: Lang) =>
  (Array.isArray(m.value) ? pick(m.value, lang) : num(m.value, m.digits ?? 2, lang)) + (m.unit ? pick(m.unit, lang) : "");
/** Mở thẻ thuật toán trước khi trình duyệt cuộn tới nó. */
const openCard = (id: string) => {
  const card = document.getElementById(`ml-${id}`);
  if (card instanceof HTMLDetailsElement) card.open = true;
};
const LEVEL_TAB: Record<"basic" | "exam" | "adv", Pair> = { basic: ["Cơ bản", "Foundations"], exam: ["Chuẩn thi", "Exam practice"], adv: ["Nâng cao", "Advanced"] };
const grade = (level: Level, kind: "explain" | "data" | "speed"): Pair =>
  kind === "data"
    ? (level === 3 ? ["Ít", "Little"] : level === 2 ? ["Vừa", "Moderate"] : ["Rất nhiều", "A lot"])
    : (level === 3 ? ["Cao", "High"] : level === 2 ? ["Vừa", "Medium"] : ["Thấp", "Low"]);

/** Thêm 16 thuật toán học máy: giải thích, mô phỏng, đánh giá và trường hợp sử dụng. */
export function MlAtlas({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <section className="ml-atlas" aria-labelledby="ml-atlas-title">
      <h2 id="ml-atlas-title">{en ? "16 more machine-learning algorithms: understand, judge, choose" : "Thêm 16 thuật toán học máy: hiểu, đánh giá và chọn đúng việc"}</h2>
      <p>{en
        ? "Each algorithm starts with a short story, then the idea, the maths, a simulation you can move, a worked example, an honest evaluation and the cases where it fits or does not. Every numeric answer is checked by computer."
        : "Mỗi thuật toán mở đầu bằng một câu chuyện ngắn, rồi tới ý tưởng, phần toán, mô phỏng để bạn kéo thử, ví dụ tính tay, phần đánh giá thẳng thắn và những trường hợp nên hay không nên dùng. Mọi đáp số đều được máy kiểm tra lại."}</p>
      <Chooser lang={lang} />
      {algorithms.map((algo) => <Card key={algo.id} algo={algo} lang={lang} />)}
      <Compare lang={lang} />
    </section>
  );
}

function Chooser({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const [task, setTask] = useState<Task>("class");
  const [explain, setExplain] = useState(false);
  const [little, setLittle] = useState(false);
  const fits = (fit: Algorithm["fit"], tasks: Task[]) => tasks.includes(task) && (!explain || fit.explain === 3) && (!little || fit.data >= 2);
  const fresh = algorithms.filter((a) => fits(a.fit, a.tasks));
  const old = known.filter((k) => fits(k.fit, k.tasks));
  return (
    <fieldset className="ml-chooser">
      <legend>{en ? "Which algorithm suits my problem?" : "Bài toán của tôi hợp với thuật toán nào?"}</legend>
      <div className="ml-tasks" role="group" aria-label={en ? "What do you want to do?" : "Bạn muốn làm gì?"}>
        {(Object.keys(taskNames) as Task[]).map((key) => (
          <button key={key} type="button" aria-pressed={task === key} onClick={() => setTask(key)}>{pick(taskNames[key], lang)}</button>
        ))}
      </div>
      <label><input type="checkbox" checked={explain} onChange={(e) => setExplain(e.currentTarget.checked)} /> {en ? "I must explain each decision to people" : "Tôi phải giải thích từng quyết định cho người khác"}</label>
      <label><input type="checkbox" checked={little} onChange={(e) => setLittle(e.currentTarget.checked)} /> {en ? "I only have a few hundred examples" : "Tôi chỉ có vài trăm mẫu dữ liệu"}</label>
      <div role="status" className="ml-picks">
        {fresh.length + old.length === 0 ? (
          <p>{en ? "No algorithm here meets every condition. Relax one condition, or collect more data." : "Chưa có thuật toán nào ở đây đáp ứng mọi điều kiện. Thử bỏ bớt một điều kiện, hoặc thu thêm dữ liệu."}</p>
        ) : (
          <ul>
            {fresh.map((a) => (
              <li key={a.id}><a href={`#ml-${a.id}`} onClick={() => openCard(a.id)}>{pick(a.title, lang)}</a>: <MathText text={pick(a.strengths[0]!, lang)} /> <em><MathText text={pick(a.use[0]!, lang)} /></em></li>
            ))}
            {old.map((k) => (
              <li key={k.lab}><strong>{`${pick(k.title, lang)} · ${pick(LEVEL_TAB[k.level], lang)}`}</strong>: {pick(k.plus, lang)} <em>{pick(k.use, lang)}</em></li>
            ))}
          </ul>
        )}
      </div>
    </fieldset>
  );
}

function Card({ algo, lang }: { algo: Algorithm; lang: Lang }) {
  const en = lang === "en";
  const demo = demos[algo.id]!;
  const [value, setValue] = useState(demo.slider.initial);
  const result = useMemo(() => demo.run(value), [demo, value]);
  const tex = Array.isArray(algo.math) ? pick(algo.math, lang) : algo.math;
  const formula = useMemo(() => katex.renderToString(tex, { displayMode: true, throwOnError: false, output: "htmlAndMathml" }), [tex]);
  const say = (pair: Pair) => <MathText text={pick(pair, lang)} />;
  return (
    <details className="ml-card" id={`ml-${algo.id}`}>
      <summary>
        <strong>{pick(algo.title, lang)}</strong>
        <small>{algo.tasks.map((t) => pick(taskNames[t], lang)).join(" · ")}</small>
      </summary>
      <p className="ml-story"><b>{en ? "Story. " : "Câu chuyện. "}</b>{say(algo.story)}</p>
      <h3>{en ? "The idea" : "Ý tưởng"}</h3>
      <p>{say(algo.idea)}</p>
      <h3>{en ? "The maths behind it" : "Toán phía sau"}</h3>
      <div className="ml-formula" dangerouslySetInnerHTML={{ __html: formula }} />
      <p>{say(algo.mathNote)}</p>
      <div className="ml-demo">
        <Chart plot={result.plot} lang={lang} title={pick(algo.title, lang)} caption={result.metrics.map((m) => `${pick(m.label, lang)} ${metricText(m, lang)}`).join(". ")} />
        <div>
          <Slider label={pick(demo.slider.label, lang)} value={value} min={demo.slider.min} max={demo.slider.max} step={demo.slider.step} onChange={setValue} />
          <dl className="ml-metrics" role="status">
            {result.metrics.map((m) => (
              <div key={m.label[0]}><dt>{pick(m.label, lang)}</dt><dd>{metricText(m, lang)}</dd></div>
            ))}
          </dl>
          <p className="ml-note">{pick(result.note, lang)}</p>
          <button type="button" className="text-btn" onClick={() => setValue(demo.slider.initial)}>{en ? "Reset" : "Đặt lại"}</button>
        </div>
      </div>
      <h3>{en ? "Worked example" : "Ví dụ tính tay"}</h3>
      <p>{say(algo.example)}</p>
      <h3>{en ? "Evaluation" : "Đánh giá"}</h3>
      <div className="ml-eval">
        <div>
          <h4>{en ? "Strengths" : "Điểm mạnh"}</h4>
          <ul>{algo.strengths.map((s) => <li key={s[0]}>{say(s)}</li>)}</ul>
        </div>
        <div>
          <h4>{en ? "Weaknesses" : "Điểm yếu"}</h4>
          <ul>{algo.weaknesses.map((s) => <li key={s[0]}>{say(s)}</li>)}</ul>
        </div>
      </div>
      <dl className="ml-facts">
        <div><dt>{en ? "Computing cost" : "Chi phí tính toán"}</dt><dd>{say(algo.cost)}</dd></div>
        <div><dt>{en ? "Data it needs" : "Cần bao nhiêu dữ liệu"}</dt><dd>{say(algo.data)}</dd></div>
        <div><dt>{en ? "When it fails" : "Khi nào thất bại"}</dt><dd>{say(algo.fails)}</dd></div>
        <div><dt>{en ? "Easy to explain · speed" : "Dễ giải thích · tốc độ"}</dt><dd>{pick(grade(algo.fit.explain, "explain"), lang)} · {pick(grade(algo.fit.speed, "speed"), lang)}</dd></div>
      </dl>
      <h3>{en ? "Use cases" : "Trường hợp sử dụng"}</h3>
      <ul>{algo.use.map((u) => <li key={u[0]}>{say(u)}</li>)}</ul>
      <p><b>{en ? "Avoid it when: " : "Không nên dùng khi: "}</b>{say(algo.avoid)}</p>
      <Exercise drill={algo.drill} lang={lang} />
    </details>
  );
}

const W = 400, H = 240, L = 46, R = 12, T = 14, B = 34;
const COLORS = ["var(--mla-blue)", "var(--mla-orange)", "var(--mla-teal)", "var(--mla-purple)"];
const tone = (g: number) => (g < 0 ? "var(--mla-grey)" : COLORS[g % COLORS.length]!);

function Chart({ plot, lang, title, caption }: { plot: Plot; lang: Lang; title: string; caption: string }) {
  const label = `${title}. ${caption}.`;
  if (plot.kind === "bars") {
    const n = plot.bars.length;
    const y = (v: number) => T + (H - T - B) * (1 - (v - plot.yMin) / (plot.yMax - plot.yMin));
    const slot = (W - L - R) / Math.max(n, 1);
    const zero = y(Math.max(plot.yMin, Math.min(plot.yMax, 0)));
    const clamp = (v: number) => Math.max(plot.yMin, Math.min(plot.yMax, v));
    return (
      <figure className="ml-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          {[plot.yMin, (plot.yMin + plot.yMax) / 2, plot.yMax].map((v) => (
            <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="grid" /><text x={L - 6} y={y(v) + 4} textAnchor="end">{num(v, 2, lang)}</text></g>
          ))}
          <line x1={L} x2={W - R} y1={zero} y2={zero} className="axis-line" />
          {plot.bars.map((bar, i) => {
            const x = L + slot * i + slot * 0.18, w = slot * 0.64;
            const top = y(Math.max(0, clamp(bar.value))), bottom = y(Math.min(0, clamp(bar.value)));
            return (
              <g key={bar.label[0] + i}>
                {bar.ghost !== undefined ? <rect x={x} width={w} y={y(Math.max(0, clamp(bar.ghost)))} height={Math.max(0, y(Math.min(0, clamp(bar.ghost))) - y(Math.max(0, clamp(bar.ghost))))} className="ghost" /> : null}
                <rect x={x + w * 0.15} width={w * 0.7} y={top} height={Math.max(0, bottom - top)} fill={bar.hot ? "var(--mla-orange)" : "var(--mla-blue)"} />
                <text x={x + w / 2} y={H - B + 14} textAnchor="middle" className="tick">{pick(bar.label, lang).slice(0, 18)}</text>
              </g>
            );
          })}
          <text x={L} y={T - 3} className="axis">{pick(plot.yLabel, lang)}</text>
        </svg>
      </figure>
    );
  }
  const yMin = plot.kind === "lines" ? plot.yMin : 0;
  const x = (u: number) => L + ((W - L - R) * u) / plot.xMax;
  const y = (v: number) => T + (H - T - B) * (1 - (v - yMin) / (plot.yMax - yMin));
  const inside = (u: number, v: number) => Number.isFinite(u) && Number.isFinite(v) && u >= -1e-9 && u <= plot.xMax + 1e-9 && v >= yMin - 1e-9 && v <= plot.yMax + 1e-9;
  const grid = (
    <>
      {[yMin, (yMin + plot.yMax) / 2, plot.yMax].map((v) => (
        <g key={`y${v}`}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="grid" /><text x={L - 6} y={y(v) + 4} textAnchor="end">{num(v, 2, lang)}</text></g>
      ))}
      {[0, plot.xMax / 2, plot.xMax].map((u) => <text key={`x${u}`} x={x(u)} y={H - B + 16} textAnchor="middle">{num(u, 2, lang)}</text>)}
      <text x={W - R} y={H - 4} textAnchor="end" className="axis">{pick(plot.xLabel, lang)}</text>
      <text x={L} y={T - 3} className="axis">{pick(plot.yLabel, lang)}</text>
    </>
  );
  if (plot.kind === "points") {
    return (
      <figure className="ml-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          {grid}
          {(plot.segments ?? []).map(([a, b, c, d], i) => <line key={i} x1={x(a)} y1={y(b)} x2={x(c)} y2={y(d)} className="seg" />)}
          {plot.points.filter((p) => inside(p.x, p.y)).map((p, i) => <circle key={i} cx={x(p.x)} cy={y(p.y)} r={5} fill={tone(p.g)} className="dot" />)}
        </svg>
      </figure>
    );
  }
  return (
    <figure className="ml-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
        {grid}
        {plot.series.map((s, k) => {
          let d = "";
          let pen = false;
          for (const [u, v] of s.pts) {
            if (!inside(u, v)) { pen = false; continue; }
            d += `${pen ? "L" : "M"}${x(u).toFixed(1)} ${y(v).toFixed(1)}`;
            pen = true;
          }
          return <path key={s.name[0]} d={d} fill="none" stroke={COLORS[k % COLORS.length]} strokeWidth="2.4" strokeDasharray={s.dashed ? "6 4" : undefined} />;
        })}
        {(plot.dots ?? []).filter((p) => inside(p.x, p.y)).map((p, i) => <circle key={i} cx={x(p.x)} cy={y(p.y)} r={4.5} fill={tone(p.g)} className="dot" />)}
        {plot.mark && inside(plot.mark[0], plot.mark[1]) ? <circle cx={x(plot.mark[0])} cy={y(plot.mark[1])} r={6} className="mark" /> : null}
      </svg>
      <figcaption className="ml-key">
        {plot.series.map((s, k) => <span key={s.name[0]}><i style={{ borderTopColor: COLORS[k % COLORS.length], borderTopStyle: s.dashed ? "dashed" : "solid" }} />{pick(s.name, lang)}</span>)}
      </figcaption>
    </figure>
  );
}

function Compare({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const rows = [
    ...algorithms.map((a) => ({ key: a.id, title: a.title, tasks: a.tasks, fit: a.fit, isNew: true })),
    // Ghi kèm mức bài để phân biệt với tiêu đề bài gốc ở các tab phía trên.
    ...known.map((k) => ({ key: k.lab, title: [`${k.title[0]} · ${LEVEL_TAB[k.level][0]}`, `${k.title[1]} · ${LEVEL_TAB[k.level][1]}`] as Pair, tasks: k.tasks, fit: k.fit, isNew: false })),
  ];
  return (
    <details className="ml-compare">
      <summary><strong>{en ? `Compare all ${rows.length} algorithms` : `So sánh cả ${rows.length} thuật toán`}</strong></summary>
      <p>{en
        ? "Ratings are rules of thumb for typical use, not fixed laws. Always compare against a simple baseline on held-out data."
        : "Mức đánh giá là kinh nghiệm cho trường hợp thường gặp, không phải quy luật cố định. Luôn so với một mô hình đơn giản trên dữ liệu kiểm tra tách riêng."}</p>
      <div className="ml-table">
        <table>
          <thead>
            <tr>
              <th scope="col">{en ? "Algorithm" : "Thuật toán"}</th>
              <th scope="col">{en ? "Main job" : "Việc chính"}</th>
              <th scope="col">{en ? "Easy to explain" : "Dễ giải thích"}</th>
              <th scope="col">{en ? "Data needed" : "Dữ liệu cần"}</th>
              <th scope="col">{en ? "Speed" : "Tốc độ"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{r.isNew ? <a href={`#ml-${r.key}`} onClick={() => openCard(r.key)}>{pick(r.title, lang)}</a> : pick(r.title, lang)}</th>
                <td>{pick(taskNames[r.tasks[0]!], lang)}</td>
                <td>{pick(grade(r.fit.explain, "explain"), lang)}</td>
                <td>{pick(grade(r.fit.data, "data"), lang)}</td>
                <td>{pick(grade(r.fit.speed, "speed"), lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
