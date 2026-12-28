import { useId, useMemo, useState, type ReactNode } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { ask, describe, EQ_PRESETS, parseDefs, type Obj, type V3 } from "./spaceEquations.ts";
import "./triangleSolver.css";

const W = 380;
const H = 340;
const PAD = 24;
const COLORS = ["#2f7de1", "#d9822b", "#2e9e6b", "#9b59b6", "#c0392b"];
/** Phép chiếu xiên của sách: Ox chéo xuống trái, Oy sang phải, Oz lên trên. */
const project = (p: V3) => ({ x: p.y - 0.5 * p.x, y: 0.42 * p.x - p.z });
const add = (a: V3, b: V3): V3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
const mul = (a: V3, k: number): V3 => ({ x: a.x * k, y: a.y * k, z: a.z * k });
const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: V3, b: V3): V3 => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const unit = (a: V3) => mul(a, 1 / (Math.hypot(a.x, a.y, a.z) || 1));

function Scene({ objs, hot, label }: { objs: Obj[]; hot: Obj[]; label: string }) {
  const all = [...objs, ...hot];
  const anchors: V3[] = [{ x: 0, y: 0, z: 0 }];
  for (const o of all) {
    if (o.kind === "point") anchors.push(o.p);
    if (o.kind === "line") anchors.push(o.p);
    if (o.kind === "sphere") anchors.push(o.c);
  }
  const focus = mul(anchors.reduce(add, { x: 0, y: 0, z: 0 }), 1 / anchors.length);
  const spread = Math.max(3, ...anchors.map((p) => Math.hypot(p.x - focus.x, p.y - focus.y, p.z - focus.z)), ...all.map((o) => (o.kind === "sphere" ? o.R * 1.2 : 0)));
  const size = spread * 0.9;
  const planePts = (o: Extract<Obj, { kind: "plane" }>) => {
    const n = unit(o.n);
    const c = add(focus, mul(n, -(dot(o.n, focus) + o.d) / Math.hypot(o.n.x, o.n.y, o.n.z)));
    const helper = Math.abs(n.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
    const u = unit(cross(n, helper)), w = cross(n, u);
    return [add(c, add(mul(u, size), mul(w, size))), add(c, add(mul(u, -size), mul(w, size))), add(c, add(mul(u, -size), mul(w, -size))), add(c, add(mul(u, size), mul(w, -size)))];
  };
  const lineEnds = (o: Extract<Obj, { kind: "line" }>) => {
    const u = unit(o.u);
    const t = dot({ x: focus.x - o.p.x, y: focus.y - o.p.y, z: focus.z - o.p.z }, u);
    const m = add(o.p, mul(u, t));
    return [add(m, mul(u, -size * 1.3)), add(m, mul(u, size * 1.3))] as const;
  };
  const cloud: V3[] = [...anchors];
  for (const o of all) {
    if (o.kind === "plane") cloud.push(...planePts(o));
    if (o.kind === "line") cloud.push(...lineEnds(o));
    if (o.kind === "sphere") for (const d of [-1, 1]) cloud.push(add(o.c, { x: 0, y: d * o.R, z: 0 }), add(o.c, { x: 0, y: 0, z: d * o.R }));
  }
  const axisLen = Math.max(2, ...cloud.flatMap((p) => [Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)])) * 0.6;
  const axes: V3[] = [{ x: axisLen, y: 0, z: 0 }, { x: 0, y: axisLen, z: 0 }, { x: 0, y: 0, z: axisLen }];
  const flat = [...cloud, ...axes].map(project);
  const xs = flat.map((p) => p.x), ys = flat.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((W - 2 * PAD) / (x1 - x0 || 1), (H - 2 * PAD) / (y1 - y0 || 1));
  const P = (p: V3) => {
    const q = project(p);
    return { x: PAD + (q.x - x0) * k + (W - 2 * PAD - (x1 - x0) * k) / 2, y: PAD + (q.y - y0) * k + (H - 2 * PAD - (y1 - y0) * k) / 2 };
  };
  const O = P({ x: 0, y: 0, z: 0 });
  const draw = (o: Obj, i: number, isHot: boolean): ReactNode => {
    const color = isHot ? "#c4552a" : COLORS[i % COLORS.length];
    if (o.kind === "point") {
      const q = P(o.p);
      return (
        <g key={`p${o.name}${isHot}`}>
          <circle cx={q.x} cy={q.y} r={isHot ? 4.5 : 3.5} className={isHot ? "solid-hot" : "tri-dot"} />
          <text x={q.x + 6} y={q.y - 6} className="tri-name">{o.name}</text>
        </g>
      );
    }
    if (o.kind === "plane") {
      const pts = planePts(o).map(P);
      const t = pts[1]!;
      return (
        <g key={`pl${o.name}${isHot}`}>
          <polygon points={pts.map((p) => `${p.x},${p.y}`).join(" ")} className="solid-note-plane" style={{ fill: color, stroke: color }} />
          <text x={t.x + 4} y={t.y + 14} className="solid-plane-name" style={{ fill: color }}>({o.name})</text>
        </g>
      );
    }
    if (o.kind === "line") {
      const [a, b] = lineEnds(o).map(P) as [{ x: number; y: number }, { x: number; y: number }];
      return (
        <g key={`l${o.name}${isHot}`}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="eq-line" style={{ stroke: color }} />
          <text x={a.x + (b.x - a.x) * 0.12 + 7} y={a.y + (b.y - a.y) * 0.12} className="tri-name" style={{ fill: color }}>{o.name}</text>
        </g>
      );
    }
    const c = P(o.c);
    const ring = Array.from({ length: 49 }, (_, j) => P(add(o.c, { x: o.R * Math.cos((j * Math.PI) / 24), y: o.R * Math.sin((j * Math.PI) / 24), z: 0 })));
    return (
      <g key={`s${o.name}${isHot}`}>
        <circle cx={c.x} cy={c.y} r={o.R * k} className="solid-sphere-outline" />
        <polyline points={ring.map((p) => `${p.x},${p.y}`).join(" ")} className="solid-sphere-ring" />
        <circle cx={c.x} cy={c.y} r={3} className="tri-dot" />
        <text x={c.x + 6} y={c.y - 6} className="tri-name">I</text>
        <text x={c.x + o.R * k * 0.72} y={c.y - o.R * k * 0.72} className="solid-plane-name" style={{ fill: "#2f7de1" }}>({o.name})</text>
      </g>
    );
  };
  const order = (o: Obj) => ({ plane: 0, sphere: 1, line: 2, point: 3 })[o.kind];
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {axes.map((e, i) => {
        const q = P(e);
        return (
          <g key={`ax${i}`}>
            <line x1={O.x} y1={O.y} x2={q.x} y2={q.y} className="coord-axis" />
            <text x={q.x + (i === 0 ? -10 : 6)} y={q.y + (i === 2 ? -4 : 12)} className="coord-tick">{"xyz"[i]}</text>
          </g>
        );
      })}
      <text x={O.x - 12} y={O.y + 4} className="coord-tick">O</text>
      {[...objs].sort((a, b) => order(a) - order(b)).map((o, i) => draw(o, i, false))}
      {hot.map((o, i) => draw(o, i, true))}
    </svg>
  );
}

/** Phương trình mặt phẳng, đường thẳng, mặt cầu: gõ đề như trong sách, hỏi như trong đề thi. */
export function SpaceEquations() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [defsText, setDefs] = useState(EQ_PRESETS[0]!.defs);
  const [questions, setQuestions] = useState(EQ_PRESETS[0]!.questions);
  const [focus, setFocus] = useState<string | null>(null);
  const parsed = useMemo(() => parseDefs(defsText), [defsText]);
  const answers = useMemo(
    () =>
      questions
        .split(/\n+/)
        .map((q) => q.trim())
        .filter(Boolean)
        .map((q) => ({ q, a: ask(parsed.defs, q) })),
    [parsed, questions],
  );
  const hotAnswer = answers.find((x) => x.q === focus && typeof x.a !== "string")?.a;
  const hot = hotAnswer && typeof hotAnswer !== "string" ? hotAnswer.extra : [];
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Phương trình trong Oxyz", "Equations in space")}</h3>
      <p className="lecture-note">
        {tr(
          "Mỗi dòng một dữ kiện: điểm A(1; 2; 3), mặt phẳng (P): x + 2y - 2z + 3 = 0, đường thẳng d: x = 1 + 2t, y = t, z = 2 - t hoặc (x - 1)/2 = y/1 = (z - 2)/(-1), mặt cầu (S): (x - 1)^2 + y^2 + z^2 = 9. Cũng dựng được từ dữ kiện: (Q): qua A, B, C; d: qua A vuông góc (P); (S): tâm I tiếp xúc (P).",
          "One datum per line: a point, a plane, a line (parametric or symmetric form) or a sphere, or build one from the data, such as a plane through three points or a line through A perpendicular to (P).",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {EQ_PRESETS.map((p) => (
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
        <textarea rows={4} aria-label={tr("Câu hỏi", "Questions")} value={questions} onChange={(e) => setQuestions(e.target.value)} placeholder={"d(A, (P))\ngóc(d, (P))\ngiao(d, (P))\nchiếu(A, (P))\nđối xứng(A, d)\nvị trí((S), (P))\ntiếp diện((S), M)\nmin(MA + MB, (P))"} />
      </label>
      {parsed.errors.map((e) => (
        <p key={e} className="tri-alert" role="status">
          <MathText text={e} />
        </p>
      ))}
      {parsed.defs.length ? (
        <>
          <Scene objs={parsed.defs.map((d) => d.obj)} hot={hot} label={`${tr("Hình trong không gian", "Figure in space")}${focus ? `: ${focus}` : ""}`} />
          <h4>{tr("Phương trình", "Equations")}</h4>
          <ul className="solid-answers">
            {parsed.defs.map((d) => (
              <li key={d.obj.name}>
                <MathText text={`$${describe(d.obj).tex}$`} />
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
