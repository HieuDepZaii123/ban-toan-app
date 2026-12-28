import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { COORD_PRESETS, show, solveCoord, type CoordGiven, type CoordSolved } from "./coordSolver.ts";
import type { Pt } from "./plane.ts";
import "./triangleSolver.css";

const NAMES = ["A", "B", "C"] as const;
type Name = (typeof NAMES)[number];
type Fields = Record<`${Name}${"x" | "y"}`, string>;
type Layer = "circle" | "centroid" | "height";

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : Number.NaN;
}

function toFields(given: CoordGiven): Fields {
  const out = { Ax: "", Ay: "", Bx: "", By: "", Cx: "", Cy: "" };
  for (const n of NAMES) {
    const p = given[n];
    if (p) {
      out[`${n}x`] = String(p.x).replace(".", ",");
      out[`${n}y`] = String(p.y).replace(".", ",");
    }
  }
  return out;
}

const W = 360;
const H = 320;
const PAD = 26;

function Grid({ s, layers, label }: { s: CoordSolved; layers: Set<Layer>; label: string }) {
  const pts: Pt[] = [s.A, s.B, ...(s.C ? [s.C] : []), { x: 0, y: 0 }];
  const t = s.triangle;
  if (t && layers.has("circle")) pts.push({ x: t.O.x - t.R, y: t.O.y - t.R }, { x: t.O.x + t.R, y: t.O.y + t.R });
  if (t && layers.has("height")) pts.push(t.footC);
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x0 = Math.floor(Math.min(...xs)) - 1, x1 = Math.ceil(Math.max(...xs)) + 1;
  const y0 = Math.floor(Math.min(...ys)) - 1, y1 = Math.ceil(Math.max(...ys)) + 1;
  const scale = Math.min((W - 2 * PAD) / (x1 - x0), (H - 2 * PAD) / (y1 - y0));
  const ox = (W - (x1 - x0) * scale) / 2, oy = (H - (y1 - y0) * scale) / 2;
  const P = (p: Pt): Pt => ({ x: ox + (p.x - x0) * scale, y: oy + (y1 - p.y) * scale });
  const step = Math.max(1, Math.ceil(28 / scale));
  const ticksX: number[] = [], ticksY: number[] = [];
  for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) ticksX.push(x);
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) ticksY.push(y);
  const origin = P({ x: 0, y: 0 });
  const dot = (p: Pt, name: string, cls = "tri-dot") => {
    const q = P(p);
    return (
      <g key={name}>
        <circle cx={q.x} cy={q.y} r="3.5" className={cls} />
        <text x={q.x + 6} y={q.y - 6} className="tri-name">{name}</text>
      </g>
    );
  };
  const a = P(s.A), b = P(s.B), c = s.C ? P(s.C) : null;
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {ticksX.map((x) => (
        <line key={`gx${x}`} x1={P({ x, y: y0 }).x} y1={P({ x, y: y0 }).y} x2={P({ x, y: y1 }).x} y2={P({ x, y: y1 }).y} className="coord-grid" />
      ))}
      {ticksY.map((y) => (
        <line key={`gy${y}`} x1={P({ x: x0, y }).x} y1={P({ x: x0, y }).y} x2={P({ x: x1, y }).x} y2={P({ x: x1, y }).y} className="coord-grid" />
      ))}
      <line x1={P({ x: x0, y: 0 }).x} y1={origin.y} x2={P({ x: x1, y: 0 }).x} y2={origin.y} className="coord-axis" />
      <line x1={origin.x} y1={P({ x: 0, y: y0 }).y} x2={origin.x} y2={P({ x: 0, y: y1 }).y} className="coord-axis" />
      {ticksX.filter((x) => x !== 0).map((x) => (
        <text key={`tx${x}`} x={P({ x, y: 0 }).x} y={origin.y + 13} textAnchor="middle" className="coord-tick">{x}</text>
      ))}
      {ticksY.filter((y) => y !== 0).map((y) => (
        <text key={`ty${y}`} x={origin.x - 5} y={P({ x: 0, y }).y + 4} textAnchor="end" className="coord-tick">{y}</text>
      ))}
      <text x={origin.x - 5} y={origin.y + 13} textAnchor="end" className="coord-tick">O</text>
      {t && layers.has("circle") ? <circle cx={P(t.O).x} cy={P(t.O).y} r={t.R * scale} className="tri-circle" /> : null}
      {c && !s.collinear ? <polygon points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`} className="tri-shape" /> : <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="circ-chord" />}
      {c && s.collinear ? <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} className="circ-chord" /> : null}
      {t && layers.has("height") ? <line x1={c!.x} y1={c!.y} x2={P(t.footC).x} y2={P(t.footC).y} className="tri-h" /> : null}
      {dot(s.A, "A")}
      {dot(s.B, "B")}
      {s.C ? dot(s.C, "C") : null}
      {dot(s.M, "M", "coord-extra")}
      {t && layers.has("centroid") ? dot(t.G, "G", "coord-extra") : null}
      {t && layers.has("circle") ? dot(t.O, "I", "coord-extra") : null}
      {t && layers.has("height") ? dot(t.footC, "K", "coord-extra") : null}
    </svg>
  );
}

/** Hình học tọa độ Oxy: nhập tọa độ, xem trên lưới và đọc lời giải từng bước. */
export function CoordSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState<Fields>(() => toFields(COORD_PRESETS[1]!.given));
  const [layers, setLayers] = useState<Set<Layer>>(() => new Set<Layer>(["circle"]));
  const given: CoordGiven = {};
  for (const n of NAMES) {
    const x = parse(fields[`${n}x`]), y = parse(fields[`${n}y`]);
    if (x !== undefined && y !== undefined) given[n] = { x, y };
    else if (x !== undefined || y !== undefined) given[n] = { x: Number.NaN, y: Number.NaN };
  }
  const result = solveCoord(given);
  const toggle = (key: Layer) =>
    setLayers((old) => {
      const next = new Set(old);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Hình học tọa độ Oxy", "Coordinate geometry")}</h3>
      <p className="lecture-note">
        {tr(
          "Nhập tọa độ hai hoặc ba điểm. Xưởng hình vẽ trên lưới tọa độ và tính độ dài, trung điểm, phương trình đường thẳng, diện tích, các tâm và khoảng cách.",
          "Enter two or three points. The workshop plots them and finds lengths, midpoints, the line, the area, the centres and distances.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {COORD_PRESETS.map((preset) => (
          <button key={preset.label} type="button" onClick={() => setFields(toFields(preset.given))}>
            {preset.label}
          </button>
        ))}
        <button type="button" onClick={() => setFields(toFields({}))}>
          {tr("Xóa hết", "Clear")}
        </button>
      </div>
      <div className="coord-fields">
        {NAMES.map((n) => (
          <fieldset key={n}>
            <legend>
              {tr("Điểm", "Point")} {n}
              {n === "C" ? tr(" (không bắt buộc)", " (optional)") : ""}
            </legend>
            {(["x", "y"] as const).map((axis) => (
              <label key={axis}>
                <span>{axis}</span>
                <input
                  inputMode="decimal"
                  aria-label={`${axis} ${n}`}
                  value={fields[`${n}${axis}`]}
                  onChange={(event) => setFields({ ...fields, [`${n}${axis}`]: event.target.value })}
                />
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : (
        <>
          {result.solved.triangle ? (
            <div className="chips" role="group" aria-label={tr("Hiện thêm trên hình", "Show on the figure")}>
              <button type="button" aria-pressed={layers.has("circle")} onClick={() => toggle("circle")}>
                {tr("Đường tròn ngoại tiếp", "Circumcircle")}
              </button>
              <button type="button" aria-pressed={layers.has("centroid")} onClick={() => toggle("centroid")}>
                {tr("Trọng tâm", "Centroid")}
              </button>
              <button type="button" aria-pressed={layers.has("height")} onClick={() => toggle("height")}>
                {tr("Đường cao từ C", "Altitude from C")}
              </button>
            </div>
          ) : null}
          <Grid
            s={result.solved}
            layers={layers}
            label={`${tr("Lưới tọa độ với", "Coordinate grid with")} ${NAMES.flatMap((n) => {
              const p = result.solved[n];
              return p ? [`${n}(${show(p.x)}; ${show(p.y)})`] : [];
            }).join(", ")}`}
          />
          <dl className="tri-facts coord-facts">
            {result.solved.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
          <ol className="tri-steps">
            {result.solved.steps.map((step, i) => (
              <li key={i}>
                <MathText text={step} />
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
