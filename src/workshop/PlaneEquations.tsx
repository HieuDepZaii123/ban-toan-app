import { useId, useMemo, useState, type ReactNode } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { ask2, describe2, OXY_PRESETS, parseDefs2, type Shape, type V2 } from "./planeEquations.ts";
import "./triangleSolver.css";

const W = 380;
const H = 340;
const PAD = 20;
const COLORS = ["#2f7de1", "#d9822b", "#2e9e6b", "#9b59b6", "#c0392b"];

/** Các điểm mẫu của một đường cong để vẽ, chia thành từng nhánh. */
function samples(o: Shape, span: number): V2[][] {
  const N = 120;
  if (o.kind === "circle") return [Array.from({ length: N + 1 }, (_, i) => ({ x: o.c.x + o.R * Math.cos((2 * Math.PI * i) / N), y: o.c.y + o.R * Math.sin((2 * Math.PI * i) / N) }))];
  if (o.kind === "ellipse") return [Array.from({ length: N + 1 }, (_, i) => ({ x: o.c.x + o.a * Math.cos((2 * Math.PI * i) / N), y: o.c.y + o.b * Math.sin((2 * Math.PI * i) / N) }))];
  if (o.kind === "hyperbola") {
    const U = Math.acosh(Math.max(1.5, span / o.a));
    return [1, -1].map((s) =>
      Array.from({ length: N + 1 }, (_, i) => {
        const u = -U + (2 * U * i) / N;
        const along = s * o.a * Math.cosh(u), across = o.b * Math.sinh(u);
        return o.axis === "x" ? { x: o.c.x + along, y: o.c.y + across } : { x: o.c.x + across, y: o.c.y + along };
      }),
    );
  }
  if (o.kind === "parabola") {
    const S = Math.max(span, Math.abs(o.p) * 2);
    return [
      Array.from({ length: N + 1 }, (_, i) => {
        const s = -S + (2 * S * i) / N, along = (s * s) / (2 * o.p);
        return o.axis === "x" ? { x: o.c.x + along, y: o.c.y + s } : { x: o.c.x + s, y: o.c.y + along };
      }),
    ];
  }
  return [];
}

function Plot({ objs, hot, label }: { objs: Shape[]; hot: Shape[]; label: string }) {
  const keyPts: V2[] = [{ x: 0, y: 0 }];
  for (const o of [...objs, ...hot]) {
    if (o.kind === "point") keyPts.push(o.p);
    if (o.kind === "circle") keyPts.push({ x: o.c.x - o.R, y: o.c.y - o.R }, { x: o.c.x + o.R, y: o.c.y + o.R });
    if (o.kind === "ellipse") keyPts.push({ x: o.c.x - o.a, y: o.c.y - o.b }, { x: o.c.x + o.a, y: o.c.y + o.b });
    if (o.kind === "hyperbola") keyPts.push(o.axis === "x" ? { x: o.c.x - 2 * o.a, y: o.c.y - o.b * 1.5 } : { x: o.c.x - o.b * 1.5, y: o.c.y - 2 * o.a }, o.axis === "x" ? { x: o.c.x + 2 * o.a, y: o.c.y + o.b * 1.5 } : { x: o.c.x + o.b * 1.5, y: o.c.y + 2 * o.a });
    if (o.kind === "parabola") keyPts.push(o.c, o.axis === "x" ? { x: o.c.x + 2 * o.p, y: o.c.y + 2 * Math.abs(o.p) } : { x: o.c.x + 2 * Math.abs(o.p), y: o.c.y + 2 * o.p });
  }
  let x0 = Math.min(...keyPts.map((p) => p.x)), x1 = Math.max(...keyPts.map((p) => p.x));
  let y0 = Math.min(...keyPts.map((p) => p.y)), y1 = Math.max(...keyPts.map((p) => p.y));
  const m = Math.max(1, 0.15 * Math.max(x1 - x0, y1 - y0, 4));
  [x0, x1, y0, y1] = [x0 - m, x1 + m, y0 - m, y1 + m];
  const k = Math.min((W - 2 * PAD) / (x1 - x0), (H - 2 * PAD) / (y1 - y0));
  const ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const P = (p: V2) => ({ x: ox + (p.x - x0) * k, y: H - oy - (p.y - y0) * k });
  const span = Math.max(x1 - x0, y1 - y0);
  const O = P({ x: 0, y: 0 });
  const step = [1, 2, 5, 10, 20, 50].find((s) => span / s <= 14) ?? 100;
  const ticks: ReactNode[] = [];
  for (let t = Math.ceil(x0 / step) * step; t <= x1; t += step) {
    const q = P({ x: t, y: 0 });
    ticks.push(<line key={`gx${t}`} x1={q.x} y1={P({ x: t, y: y0 }).y} x2={q.x} y2={P({ x: t, y: y1 }).y} className="eq-grid" />);
  }
  for (let t = Math.ceil(y0 / step) * step; t <= y1; t += step) {
    const q = P({ x: 0, y: t });
    ticks.push(<line key={`gy${t}`} x1={P({ x: x0, y: t }).x} y1={q.y} x2={P({ x: x1, y: t }).x} y2={q.y} className="eq-grid" />);
  }
  const draw = (o: Shape, i: number, isHot: boolean): ReactNode => {
    const color = isHot ? "#c4552a" : COLORS[i % COLORS.length];
    if (o.kind === "point") {
      const q = P(o.p);
      return (
        <g key={`p${o.name}${isHot}${i}`}>
          <circle cx={q.x} cy={q.y} r={isHot ? 4.5 : 3.5} className={isHot ? "solid-hot" : "tri-dot"} />
          <text x={q.x + 6} y={q.y - 6} className="tri-name">{o.name}</text>
        </g>
      );
    }
    if (o.kind === "line") {
      // Cắt đường thẳng ax + by + c = 0 theo khung nhìn.
      const ends: V2[] = [];
      const { x: a, y: b } = o.n, c = o.c;
      if (Math.abs(b) > 1e-12) for (const x of [x0, x1]) ends.push({ x, y: -(a * x + c) / b });
      if (Math.abs(a) > 1e-12) for (const y of [y0, y1]) ends.push({ x: -(b * y + c) / a, y });
      const inside = ends.filter((p) => p.x >= x0 - 1e-9 && p.x <= x1 + 1e-9 && p.y >= y0 - 1e-9 && p.y <= y1 + 1e-9);
      if (inside.length < 2) return null;
      inside.sort((p, q) => p.x - q.x || p.y - q.y);
      const A = P(inside[0]!), B = P(inside[inside.length - 1]!);
      return (
        <g key={`l${o.name}${isHot}${i}`}>
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="eq-line" style={{ stroke: color }} />
          <text x={A.x + (B.x - A.x) * 0.88 + 4} y={A.y + (B.y - A.y) * 0.88 - 6} className="tri-name" style={{ fill: color }}>{o.name}</text>
        </g>
      );
    }
    const parts = samples(o, span).map((pts) => pts.filter((p) => p.x >= x0 - span && p.x <= x1 + span && p.y >= y0 - span && p.y <= y1 + span).map(P));
    // Chỗ đặt tên: góc trên trái của elip, đường tròn; cạnh đỉnh của hypebol; điểm (p/2; p) của parabol.
    const spot: V2 =
      o.kind === "circle" ? { x: o.c.x - o.R * 0.75, y: o.c.y + o.R * 0.75 }
      : o.kind === "ellipse" ? { x: o.c.x - o.a * 0.75, y: o.c.y + o.b * 0.75 }
      : o.kind === "hyperbola" ? (o.axis === "x" ? { x: o.c.x + o.a, y: o.c.y } : { x: o.c.x, y: o.c.y + o.a })
      : o.kind === "parabola" ? (o.axis === "x" ? { x: o.c.x + o.p / 2, y: o.c.y + Math.abs(o.p) } : { x: o.c.x + Math.abs(o.p), y: o.c.y + o.p / 2 })
      : { x: 0, y: 0 };
    const at = P(spot);
    const dx = o.kind === "hyperbola" && o.axis === "x" ? 8 : o.kind === "circle" || o.kind === "ellipse" ? -30 : 8;
    const tag = { x: Math.min(W - 34, Math.max(4, at.x + dx)), y: Math.min(H - 6, Math.max(14, at.y + (o.kind === "hyperbola" ? 16 : -6))) };
    return (
      <g key={`c${o.name}${isHot}${i}`}>
        {parts.map((pts, j) => (
          <polyline key={j} points={pts.map((p) => `${p.x},${p.y}`).join(" ")} className="eq-curve" style={{ stroke: color }} />
        ))}
        <text x={tag.x} y={tag.y} className="solid-plane-name" style={{ fill: color }}>({o.name})</text>
      </g>
    );
  };
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <defs>
        <clipPath id="eq-clip">
          <rect x={0} y={0} width={W} height={H} />
        </clipPath>
      </defs>
      {ticks}
      <line x1={P({ x: x0, y: 0 }).x} y1={O.y} x2={P({ x: x1, y: 0 }).x} y2={O.y} className="coord-axis" />
      <line x1={O.x} y1={P({ x: 0, y: y0 }).y} x2={O.x} y2={P({ x: 0, y: y1 }).y} className="coord-axis" />
      <text x={P({ x: x1, y: 0 }).x - 10} y={O.y + 14} className="coord-tick">x</text>
      <text x={O.x + 6} y={P({ x: 0, y: y1 }).y + 12} className="coord-tick">y</text>
      <text x={O.x - 12} y={O.y + 14} className="coord-tick">O</text>
      <g clipPath="url(#eq-clip)">
        {objs.filter((o) => o.kind !== "point").map((o, i) => draw(o, i, false))}
        {hot.map((o, i) => draw(o, i, true))}
        {objs.filter((o) => o.kind === "point").map((o, i) => draw(o, i, false))}
      </g>
    </svg>
  );
}

/** Phương trình đường thẳng, đường tròn, elip, hypebol, parabol trong Oxy. */
export function PlaneEquations() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [defsText, setDefs] = useState(OXY_PRESETS[0]!.defs);
  const [questions, setQuestions] = useState(OXY_PRESETS[0]!.questions);
  const [focus, setFocus] = useState<string | null>(null);
  const parsed = useMemo(() => parseDefs2(defsText), [defsText]);
  const answers = useMemo(
    () =>
      questions
        .split(/\n+/)
        .map((q) => q.trim())
        .filter(Boolean)
        .map((q) => ({ q, a: ask2(parsed.defs, q) })),
    [parsed, questions],
  );
  const hotAnswer = answers.find((x) => x.q === focus)?.a;
  const hot = hotAnswer && typeof hotAnswer !== "string" ? hotAnswer.extra : [];
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Phương trình trong Oxy", "Equations in the plane")}</h3>
      <p className="lecture-note">
        {tr(
          "Mỗi dòng một dữ kiện: điểm A(1; 2), đường thẳng d: 3x - 4y + 5 = 0 (hoặc y = 2x + 1, hoặc x = 1 + 2t, y = 3 - t), đường tròn (C): (x - 1)^2 + y^2 = 4, elip (E): x^2/25 + y^2/9 = 1, hypebol, parabol (P): y^2 = 8x. Cũng dựng được: d: qua A, B; Δ: qua A vuông góc d; (C): tâm I tiếp xúc d; (T): qua A, B, C.",
          "One datum per line: a point, a line (general, slope or parametric form), a circle, an ellipse, a hyperbola or a parabola, or build one from the data, such as a line through A perpendicular to d or a circle through three points.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {OXY_PRESETS.map((p) => (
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
        <textarea rows={4} aria-label={tr("Câu hỏi", "Questions")} value={questions} onChange={(e) => setQuestions(e.target.value)} placeholder={"d(A, d)\ngóc(d1, d2)\ngiao(d, (C))\nchiếu(A, d)\nđối xứng(A, d)\nvị trí(d, (C))\ntiếp tuyến((C), M)\nyếu tố((E))"} />
      </label>
      {parsed.errors.map((e) => (
        <p key={e} className="tri-alert" role="status">
          <MathText text={e} />
        </p>
      ))}
      {parsed.defs.length ? (
        <>
          <Plot objs={parsed.defs.map((d) => d.obj)} hot={hot} label={`${tr("Hình trong mặt phẳng Oxy", "Figure in the plane")}${focus ? `: ${focus}` : ""}`} />
          <h4>{tr("Phương trình", "Equations")}</h4>
          <ul className="solid-answers">
            {parsed.defs.map((d) => (
              <li key={d.obj.name}>
                <MathText text={`$${describe2(d.obj).tex}$`} />
                {d.steps.length ? (
                  <ol className="tri-steps">
                    {d.steps.map((s, i) => (
                      <li key={i}>
                        <MathText text={s} />
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ul>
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
        </>
      ) : null}
    </section>
  );
}
