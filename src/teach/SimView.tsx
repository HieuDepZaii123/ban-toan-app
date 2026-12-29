import { useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactElement } from "react";
import { freshSeed, mulberry32 } from "../lib/prng.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { describeChance, theory, trial, type Trial } from "./chance.ts";
import { compileWithParams, paramValues } from "./expr.ts";
import type { ChanceSim, GraphSim, ParamName, Pt, Sim, TriangleSim } from "./model.ts";
import { bisectorFoot, centers, foot, measure, mid } from "./triangle.ts";
import { num } from "./util.ts";

const COLORS = ["var(--accent)", "var(--clay)", "#6b5bd6"];

/** Mô phỏng giáo viên dựng, chạy ngay trên máy người mở. `onSim` cho trình soạn nhận vị trí kéo mới. */
export function SimView({ sim, onSim }: { sim: Sim; onSim?: (next: Sim) => void }) {
  if (sim.type === "graph") return <GraphView sim={sim} />;
  if (sim.type === "triangle") return <TriangleView sim={sim} onSim={onSim} />;
  return <ChanceView sim={sim} />;
}

// ---------- Đồ thị có thanh trượt ----------

const W = 360;
const H = 240;
const PAD = 26;

function ticks(lo: number, hi: number): number[] {
  const span = hi - lo;
  const raw = span / 8;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((k) => k * mag).find((k) => span / k <= 10) ?? 10 * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e9) / 1e9);
  return out;
}

function GraphView({ sim }: { sim: GraphSim }) {
  const lang = useLang();
  const [moved, setMoved] = useState<Partial<Record<ParamName, number>>>({});
  const clip = `teach-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const values = paramValues(sim.params, moved);
  const [xMin, xMax, yMin, yMax] = sim.view;
  const sx = (x: number) => PAD + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD);
  const curves = sim.exprs.map((expr) => ({ expr, fn: compileWithParams(expr, values) }));
  const paths = curves.map(({ fn }) => {
    if (!fn) return "";
    let d = "";
    let pen = false;
    const samples = 400;
    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const y = fn(x);
      const ok = Number.isFinite(y) && y > yMin - (yMax - yMin) * 2 && y < yMax + (yMax - yMin) * 2;
      if (!ok) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${sx(x).toFixed(2)} ${sy(y).toFixed(2)}`;
      pen = true;
    }
    return d;
  });
  const bad = curves.filter((item) => !item.fn).map((item) => item.expr);
  const label = sim.exprs.map((expr) => `y = ${expr}`).join("; ");
  return (
    <div className="teach-sim">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(lang, `Đồ thị ${label}`, `Graph of ${label}`)} className="teach-plot">
        <defs>
          <clipPath id={clip}><rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} /></clipPath>
        </defs>
        {ticks(xMin, xMax).map((v) => (
          <g key={`x${v}`}>
            <line x1={sx(v)} x2={sx(v)} y1={PAD} y2={H - PAD} className="teach-grid" />
            {v !== 0 ? <text x={sx(v)} y={Math.min(H - PAD, Math.max(PAD, sy(0))) + 12} className="teach-tick" textAnchor="middle">{num(lang, v)}</text> : null}
          </g>
        ))}
        {ticks(yMin, yMax).map((v) => (
          <g key={`y${v}`}>
            <line y1={sy(v)} y2={sy(v)} x1={PAD} x2={W - PAD} className="teach-grid" />
            {v !== 0 ? <text y={sy(v) + 4} x={Math.min(W - PAD, Math.max(PAD, sx(0))) - 4} className="teach-tick" textAnchor="end">{num(lang, v)}</text> : null}
          </g>
        ))}
        {yMin <= 0 && yMax >= 0 ? <line x1={PAD} x2={W - PAD} y1={sy(0)} y2={sy(0)} className="teach-axis" /> : null}
        {xMin <= 0 && xMax >= 0 ? <line y1={PAD} y2={H - PAD} x1={sx(0)} x2={sx(0)} className="teach-axis" /> : null}
        <g clipPath={`url(#${clip})`}>
          {paths.map((d, at) => (d ? <path key={at} d={d} fill="none" stroke={COLORS[at % COLORS.length]} strokeWidth={2.4} /> : null))}
        </g>
      </svg>
      <ul className="teach-legend">
        {sim.exprs.map((expr, at) => (
          <li key={at}><i style={{ background: COLORS[at % COLORS.length] }} aria-hidden="true" /> y = {expr}</li>
        ))}
      </ul>
      {bad.length ? <p className="doc-figure-error" role="note">{t(lang, `Chưa đọc được: ${bad.join("; ")}. Viết như 2x^2 - 3x + 1, sin(x), sqrt(x).`, `Could not read: ${bad.join("; ")}. Write like 2x^2 - 3x + 1, sin(x), sqrt(x).`)}</p> : null}
      {sim.params.length ? (
        <div className="teach-sliders">
          {sim.params.map((p) => (
            <label key={p.name}>
              <span><b>{p.name}</b> = {num(lang, values[p.name], 3)}</span>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.step}
                value={values[p.name]}
                aria-label={t(lang, `Tham số ${p.name}`, `Parameter ${p.name}`)}
                onChange={(event) => setMoved({ ...moved, [p.name]: Number(event.target.value) })}
              />
            </label>
          ))}
          {Object.keys(moved).length ? <button type="button" className="text-btn" onClick={() => setMoved({})}>{t(lang, "Về giá trị ban đầu", "Back to the start values")}</button> : null}
        </div>
      ) : null}
    </div>
  );
}

// ---------- Dựng hình tam giác ----------

const S = 30;
const M = 15;
const px = (p: Pt): Pt => [M + p[0] * S, M + (10 - p[1]) * S];
const NAMES = ["A", "B", "C"] as const;

function TriangleView({ sim, onSim }: { sim: TriangleSim; onSim?: (next: Sim) => void }) {
  const lang = useLang();
  const [own, setOwn] = useState<[Pt, Pt, Pt] | null>(null);
  const pts = onSim ? sim.points : own ?? sim.points;
  const svg = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const snapTo = sim.grid ? 0.5 : 0.05;
  const place = (index: number, p: Pt) => {
    const clamped: Pt = [Math.min(10, Math.max(0, Math.round(p[0] / snapTo) * snapTo)), Math.min(10, Math.max(0, Math.round(p[1] / snapTo) * snapTo))];
    const next = pts.map((q, at) => (at === index ? clamped : q)) as [Pt, Pt, Pt];
    if (onSim) onSim({ ...sim, points: next });
    else setOwn(next);
  };
  const toWorld = (event: PointerEvent<SVGSVGElement>): Pt | null => {
    const el = svg.current;
    const ctm = el?.getScreenCTM();
    if (!el || !ctm) return null;
    const pt = el.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const local = pt.matrixTransform(ctm.inverse());
    return [(local.x - M) / S, 10 - (local.y - M) / S];
  };
  const canDrag = sim.drag || !!onSim;
  const onKey = (index: number) => (event: KeyboardEvent<SVGGElement>) => {
    const step = sim.grid ? 0.5 : 0.1;
    const moves: Record<string, Pt> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    const d = moves[event.key];
    if (!d || !canDrag) return;
    event.preventDefault();
    const p = pts[index]!;
    place(index, [p[0] + d[0], p[1] + d[1]]);
  };
  const m = measure(pts);
  const c = centers(pts);
  const [A, B, C] = pts;
  const seg = (p: Pt, q: Pt, cls: string, key: string) => {
    const [x1, y1] = px(p);
    const [x2, y2] = px(q);
    return <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} className={cls} />;
  };
  const lines: ReactElement[] = [];
  const has = (name: TriangleSim["lines"][number]) => sim.lines.includes(name);
  const vertices: Array<[Pt, Pt, Pt, string]> = [[A, B, C, "A"], [B, C, A, "B"], [C, A, B, "C"]];
  for (const [p, q1, q2, name] of vertices) {
    if (has("median")) lines.push(seg(p, mid(q1, q2), "teach-l1", `m${name}`));
    if (has("altitude")) lines.push(seg(p, foot(p, q1, q2), "teach-l2", `h${name}`));
    if (has("bisector")) lines.push(seg(p, bisectorFoot(p, q1, q2), "teach-l3", `b${name}`));
  }
  if (has("midline")) {
    lines.push(seg(mid(A, B), mid(A, C), "teach-l1", "mlA"), seg(mid(A, B), mid(B, C), "teach-l1", "mlB"), seg(mid(B, C), mid(A, C), "teach-l1", "mlC"));
  }
  if (c && has("perp")) {
    for (const [p, q, key] of [[A, B, "AB"], [B, C, "BC"], [C, A, "CA"]] as const) lines.push(seg(mid(p, q), c.O, "teach-l3", `p${key}`));
  }
  const rows: Array<[string, string]> = [];
  if (sim.measures.includes("sides")) rows.push(["AB", num(lang, m.c)], ["BC", num(lang, m.a)], ["CA", num(lang, m.b)]);
  if (sim.measures.includes("angles")) rows.push([t(lang, "Góc A", "Angle A"), `${num(lang, m.A, 1)}°`], [t(lang, "Góc B", "Angle B"), `${num(lang, m.B, 1)}°`], [t(lang, "Góc C", "Angle C"), `${num(lang, m.C, 1)}°`]);
  if (sim.measures.includes("perimeter")) rows.push([t(lang, "Chu vi", "Perimeter"), num(lang, m.perimeter)]);
  if (sim.measures.includes("area")) rows.push([t(lang, "Diện tích", "Area"), num(lang, m.area)]);
  if (c && has("circum")) rows.push([t(lang, "Bán kính ngoại tiếp R", "Circumradius R"), num(lang, c.R)]);
  if (c && has("incircle")) rows.push([t(lang, "Bán kính nội tiếp r", "Inradius r"), num(lang, c.r)]);
  const size = 10 * S + 2 * M;
  return (
    <div className="teach-sim teach-tri">
      <svg
        ref={svg}
        viewBox={`0 0 ${size} ${size}`}
        className="teach-plot"
        role="group"
        aria-label={t(lang, "Tam giác ABC kéo được đỉnh", "Triangle ABC with draggable corners")}
        onPointerMove={(event) => {
          if (dragging === null) return;
          const p = toWorld(event);
          if (p) place(dragging, p);
        }}
        onPointerUp={() => setDragging(null)}
        onPointerLeave={() => setDragging(null)}
      >
        {sim.grid ? Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <line x1={M + i * S} x2={M + i * S} y1={M} y2={M + 10 * S} className="teach-grid" />
            <line y1={M + i * S} y2={M + i * S} x1={M} x2={M + 10 * S} className="teach-grid" />
          </g>
        )) : null}
        {c && has("circum") ? <circle cx={px(c.O)[0]} cy={px(c.O)[1]} r={c.R * S} className="teach-circle" /> : null}
        {c && has("incircle") ? <circle cx={px(c.I)[0]} cy={px(c.I)[1]} r={c.r * S} className="teach-circle is-in" /> : null}
        <polygon points={pts.map((p) => px(p).join(",")).join(" ")} className="teach-triangle" />
        {lines}
        {pts.map((p, index) => {
          const [x, y] = px(p);
          const name = NAMES[index]!;
          return (
            <g
              key={name}
              tabIndex={canDrag ? 0 : -1}
              role={canDrag ? "slider" : undefined}
              aria-label={t(lang, `Đỉnh ${name} (${num(lang, p[0])}; ${num(lang, p[1])})`, `Corner ${name} (${num(lang, p[0])}, ${num(lang, p[1])})`)}
              aria-valuetext={`${num(lang, p[0])}; ${num(lang, p[1])}`}
              className={canDrag ? "teach-handle" : undefined}
              onKeyDown={onKey(index)}
              onPointerDown={(event) => {
                if (!canDrag) return;
                (event.target as Element).setPointerCapture?.(event.pointerId);
                setDragging(index);
              }}
            >
              <circle cx={x} cy={y} r={canDrag ? 9 : 4} className="teach-vertex" />
              <text x={x + 10} y={y - 10} className="teach-name">{name}</text>
            </g>
          );
        })}
      </svg>
      {rows.length ? (
        <dl className="teach-measures" aria-live="polite">
          {rows.map(([key, value]) => (
            <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      ) : null}
      {!c ? <p className="lecture-note">{t(lang, "Ba điểm đang thẳng hàng, chưa thành tam giác.", "The three points are in a line; this is not a triangle yet.")}</p> : null}
      {canDrag && !onSim ? <p className="lecture-note">{t(lang, "Kéo các đỉnh, hoặc chọn một đỉnh rồi dùng phím mũi tên.", "Drag the corners, or focus one and use the arrow keys.")}</p> : null}
      {own && !onSim ? <button type="button" className="text-btn" onClick={() => setOwn(null)}>{t(lang, "Về hình ban đầu", "Back to the start")}</button> : null}
    </div>
  );
}

// ---------- Thí nghiệm xác suất ----------

const HISTORY = 400;

function ChanceView({ sim }: { sim: ChanceSim }) {
  const lang = useLang();
  const rng = useMemo(() => mulberry32(freshSeed()), []);
  const [state, setState] = useState<{ runs: number; hits: number; last: Trial[]; path: number[] }>({ runs: 0, hits: 0, last: [], path: [] });
  const truth = theory(sim);
  const text = describeChance(sim);
  const run = (count: number) => {
    let { runs, hits } = state;
    const last = [...state.last];
    const path = [...state.path];
    const every = Math.max(1, Math.ceil((runs + count) / HISTORY));
    for (let i = 0; i < count; i += 1) {
      const result = trial(sim, rng);
      runs += 1;
      if (result.hit) hits += 1;
      last.push(result);
      if (runs % every === 0 || i === count - 1) path.push(hits / runs);
    }
    setState({ runs, hits, last: last.slice(-24), path: path.length > HISTORY ? path.filter((_, at) => at % 2 === 0 || at === path.length - 1) : path });
  };
  const freq = state.runs ? state.hits / state.runs : 0;
  const cw = 360, ch = 140, pad = 22;
  const line = state.path.map((v, at) => `${at ? "L" : "M"}${(pad + (at / Math.max(1, state.path.length - 1)) * (cw - 2 * pad)).toFixed(1)} ${(ch - pad - v * (ch - 2 * pad)).toFixed(1)}`).join("");
  const yOf = (v: number) => ch - pad - v * (ch - 2 * pad);
  return (
    <div className="teach-sim teach-chance">
      <p><b>{lang === "en" ? text.setup[1] : text.setup[0]}.</b> {t(lang, "Biến cố", "Event")}: {lang === "en" ? text.event[1] : text.event[0]}.</p>
      <p className="class-actions">
        {[1, 10, 100, 1000].map((count) => (
          <button key={count} type="button" onClick={() => run(count)}>{t(lang, `Thử ${count} lần`, `Run ${count}`)}</button>
        ))}
        <button type="button" disabled={!state.runs} onClick={() => setState({ runs: 0, hits: 0, last: [], path: [] })}>{t(lang, "Làm lại", "Reset")}</button>
      </p>
      <p className="teach-outcomes" aria-label={t(lang, "Các lần gần nhất", "Latest outcomes")}>
        {state.last.map((item, at) => <span key={at} className={item.hit ? "is-hit" : ""}>{item.shown}</span>)}
      </p>
      <svg viewBox={`0 0 ${cw} ${ch}`} className="teach-plot" role="img" aria-label={t(lang, `Tần suất sau ${state.runs} lần thử là ${num(lang, freq, 3)}`, `Frequency after ${state.runs} runs is ${num(lang, freq, 3)}`)}>
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={pad} x2={cw - pad} y1={yOf(v)} y2={yOf(v)} className="teach-grid" />
            <text x={pad - 4} y={yOf(v) + 4} className="teach-tick" textAnchor="end">{num(lang, v, 1)}</text>
          </g>
        ))}
        {sim.theory ? <line x1={pad} x2={cw - pad} y1={yOf(truth.value)} y2={yOf(truth.value)} className="teach-theory" /> : null}
        {line ? <path d={line} fill="none" stroke="var(--accent)" strokeWidth={2} /> : null}
      </svg>
      <dl className="teach-measures" aria-live="polite">
        <div><dt>{t(lang, "Số lần thử", "Runs")}</dt><dd>{state.runs}</dd></div>
        <div><dt>{t(lang, "Số lần biến cố xảy ra", "Times the event happened")}</dt><dd>{state.hits}</dd></div>
        <div><dt>{t(lang, "Tần suất", "Frequency")}</dt><dd>{state.runs ? num(lang, freq, 3) : "—"}</dd></div>
        {sim.theory ? <div><dt>{t(lang, "Xác suất lý thuyết", "Probability")}</dt><dd>{truth.num}/{truth.den} ≈ {num(lang, truth.value, 3)}</dd></div> : null}
      </dl>
    </div>
  );
}
