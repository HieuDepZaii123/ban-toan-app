import { useId, useMemo, useState, type ReactNode } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { askVec, parseVecDefs, VEC_PRESETS, type Arrow, type V2 } from "./vectors.ts";
import "./triangleSolver.css";

const W = 380;
const H = 320;
const PAD = 20;
const COLORS = ["#2f7de1", "#d9822b", "#2e9e6b", "#9b59b6"];

function Plot({ points, arrows, label }: { points: { name: string; p: V2 }[]; arrows: Arrow[]; label: string }) {
  const all: V2[] = [{ x: 0, y: 0 }, ...points.map((q) => q.p), ...arrows.flatMap((a) => [a.from, a.to])];
  let x0 = Math.min(...all.map((p) => p.x)), x1 = Math.max(...all.map((p) => p.x));
  let y0 = Math.min(...all.map((p) => p.y)), y1 = Math.max(...all.map((p) => p.y));
  const m = Math.max(1, 0.12 * Math.max(x1 - x0, y1 - y0, 4));
  [x0, x1, y0, y1] = [x0 - m, x1 + m, y0 - m, y1 + m];
  const k = Math.min((W - 2 * PAD) / (x1 - x0), (H - 2 * PAD) / (y1 - y0));
  const ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const P = (p: V2) => ({ x: ox + (p.x - x0) * k, y: H - oy - (p.y - y0) * k });
  const span = Math.max(x1 - x0, y1 - y0);
  const step = [1, 2, 5, 10, 20, 50].find((s) => span / s <= 14) ?? 100;
  const grid: ReactNode[] = [];
  for (let t = Math.ceil(x0 / step) * step; t <= x1; t += step) grid.push(<line key={`gx${t}`} x1={P({ x: t, y: 0 }).x} y1={P({ x: t, y: y0 }).y} x2={P({ x: t, y: 0 }).x} y2={P({ x: t, y: y1 }).y} className="eq-grid" />);
  for (let t = Math.ceil(y0 / step) * step; t <= y1; t += step) grid.push(<line key={`gy${t}`} x1={P({ x: x0, y: t }).x} y1={P({ x: 0, y: t }).y} x2={P({ x: x1, y: t }).x} y2={P({ x: 0, y: t }).y} className="eq-grid" />);
  const O = P({ x: 0, y: 0 });
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <defs>
        {COLORS.map((c, i) => (
          <marker key={c} id={`vec-head-${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={c} />
          </marker>
        ))}
      </defs>
      {grid}
      <line x1={P({ x: x0, y: 0 }).x} y1={O.y} x2={P({ x: x1, y: 0 }).x} y2={O.y} className="coord-axis" />
      <line x1={O.x} y1={P({ x: 0, y: y0 }).y} x2={O.x} y2={P({ x: 0, y: y1 }).y} className="coord-axis" />
      <text x={P({ x: x1, y: 0 }).x - 10} y={O.y + 14} className="coord-tick">x</text>
      <text x={O.x + 6} y={P({ x: 0, y: y1 }).y + 12} className="coord-tick">y</text>
      <text x={O.x - 12} y={O.y + 14} className="coord-tick">O</text>
      {arrows.map((a, i) => {
        const A = P(a.from), B = P(a.to), c = COLORS[i % COLORS.length];
        return (
          <g key={`a${i}`}>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="vec-arrow" style={{ stroke: c }} markerEnd={`url(#vec-head-${i % COLORS.length})`} />
            <text x={(A.x + B.x) / 2 + 6} y={(A.y + B.y) / 2 - 6} className="solid-plane-name" style={{ fill: c }}>
              {a.name}
            </text>
          </g>
        );
      })}
      {points.map(({ name, p }) => {
        const q = P(p);
        return (
          <g key={name}>
            <circle cx={q.x} cy={q.y} r={3.5} className="tri-dot" />
            <text x={q.x + 6} y={q.y - 6} className="tri-name">
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Vectơ trong mặt phẳng tọa độ: tọa độ, độ dài, tích vô hướng, góc, thẳng hàng, điểm thỏa đẳng thức. */
export function VectorTool() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [defsText, setDefs] = useState(VEC_PRESETS[0]!.defs);
  const [questions, setQuestions] = useState(VEC_PRESETS[0]!.questions);
  const [focus, setFocus] = useState<string | null>(null);
  const parsed = useMemo(() => parseVecDefs(defsText), [defsText]);
  const answers = useMemo(
    () =>
      questions
        .split(/\n+/)
        .map((q) => q.trim())
        .filter(Boolean)
        .map((q) => ({ q, a: askVec(parsed.env, q) })),
    [parsed, questions],
  );
  const hot = answers.find((x) => x.q === focus)?.a;
  const arrows = hot && typeof hot !== "string" ? hot.arrows : [];
  const points = parsed.defs.flatMap((d) => (d.kind === "point" ? [{ name: d.name, p: d.p }] : []));
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Vectơ", "Vectors")}</h3>
      <p className="lecture-note">
        {tr(
          "Mỗi dòng một dữ kiện: điểm A(1; 2), vectơ u = (2; -1) hoặc u = 2AB - 3AC, điểm M: MA + 2MB = 0, M: trung điểm AB, G: trọng tâm ABC, D: ABCD hình bình hành. Rồi hỏi tọa độ(2AB - AC), độ dài(AB), tích vô hướng(AB, AC), góc(AB, AC), cùng phương(u, v), thẳng hàng(A, B, C), phân tích(u, AB, AC).",
          "One datum per line: points, vectors in coordinates or as combinations like 2AB − 3AC, and points defined by a vector equation. Then ask for coordinates, length, dot product, angle, collinearity or a decomposition.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {VEC_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setDefs(p.defs);
              setQuestions(p.questions);
              setFocus(null);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <label className="solid-area">
        <span>{tr("Dữ kiện (mỗi dòng một dữ kiện)", "Data (one per line)")}</span>
        <textarea rows={5} aria-label={tr("Dữ kiện", "Data")} value={defsText} onChange={(e) => setDefs(e.target.value)} />
      </label>
      <label className="solid-area">
        <span>{tr("Câu hỏi (mỗi dòng một câu)", "Questions (one per line)")}</span>
        <textarea rows={4} aria-label={tr("Câu hỏi", "Questions")} value={questions} onChange={(e) => setQuestions(e.target.value)} />
      </label>
      {parsed.errors.map((e) => (
        <p key={e} className="tri-alert" role="status">
          <MathText text={e} />
        </p>
      ))}
      <Plot points={points} arrows={arrows} label={`${tr("Hình vectơ", "Vector figure")}${focus ? `: ${focus}` : ""}`} />
      {parsed.defs.some((d) => d.steps.length) ? (
        <>
          <h4>{tr("Dựng điểm và vectơ", "Points and vectors built")}</h4>
          <ul className="solid-answers">
            {parsed.defs
              .filter((d) => d.steps.length)
              .map((d) => (
                <li key={d.name}>
                  <ol className="tri-steps">
                    {d.steps.map((s, i) => (
                      <li key={i}>
                        <MathText text={s} />
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
          </ul>
        </>
      ) : null}
      <h4>{tr("Đáp số", "Answers")}</h4>
      <ul className="solid-answers">
        {answers.map(({ q, a }) =>
          typeof a === "string" ? (
            <li key={q} className="solid-error">
              <strong>{q}</strong>: <MathText text={a} />
            </li>
          ) : (
            <li key={q}>
              <details open={focus === q} onToggle={(e) => (e.currentTarget.open ? setFocus(q) : focus === q ? setFocus(null) : undefined)}>
                <summary>
                  <span>{a.label}</span> <strong>{a.value.startsWith("≈") ? a.value : `= ${a.value}`}</strong>
                </summary>
                <ol className="tri-steps">
                  {a.steps.map((s, i) => (
                    <li key={i}>
                      <MathText text={s} />
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
