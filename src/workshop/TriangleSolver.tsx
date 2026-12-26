import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { foot, midpoint, triangleCenters, type Pt } from "./plane.ts";
import { solveTriangle, TRIANGLE_PRESETS, vertices, type Given, type Solution } from "./triangleSolver.ts";
import "./triangleSolver.css";

const FIELDS = [
  { key: "a", vi: "Cạnh a = BC", en: "Side a = BC" },
  { key: "b", vi: "Cạnh b = CA", en: "Side b = CA" },
  { key: "c", vi: "Cạnh c = AB", en: "Side c = AB" },
  { key: "A", vi: "Góc A (độ)", en: "Angle A (°)" },
  { key: "B", vi: "Góc B (độ)", en: "Angle B (°)" },
  { key: "C", vi: "Góc C (độ)", en: "Angle C (°)" },
] as const;
type Key = (typeof FIELDS)[number]["key"];

const LAYERS = [
  { key: "h", vi: "Đường cao", en: "Altitudes" },
  { key: "m", vi: "Trung tuyến", en: "Medians" },
  { key: "l", vi: "Phân giác", en: "Bisectors" },
  { key: "O", vi: "Đường tròn ngoại tiếp", en: "Circumcircle" },
  { key: "I", vi: "Đường tròn nội tiếp", en: "Incircle" },
] as const;
type Layer = (typeof LAYERS)[number]["key"];

/** Hiển thị số kiểu Việt Nam, làm tròn 2 chữ số. */
function show(x: number): string {
  return String(Number(x.toFixed(2))).replace(".", ",");
}

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : Number.NaN;
}

function toFields(given: Given): Record<Key, string> {
  const out = { a: "", b: "", c: "", A: "", B: "", C: "" };
  for (const f of FIELDS) {
    const v = given[f.key];
    if (v !== undefined) out[f.key] = String(v).replace(".", ",");
  }
  return out;
}

const W = 360;
const H = 260;
const PAD = 34;

function Drawing({ t, layers, label }: { t: Solution; layers: Set<Layer>; label: string }) {
  const v = vertices(t);
  const pts: Pt[] = [v.A, v.B, v.C];
  // Khi hiện đường tròn ngoại tiếp, khung hình phải chứa cả đường tròn.
  const model = layers.has("O") ? triangleCenters(v.A, v.B, v.C) : null;
  if (model) {
    const R = t.extras.R;
    pts.push({ x: model.O.x - R, y: model.O.y - R }, { x: model.O.x + R, y: model.O.y + R });
  }
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const pad = model ? 8 : PAD;
  const scale = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const P = (p: Pt): Pt => ({ x: W / 2 + (p.x - cx) * scale, y: H / 2 - (p.y - cy) * scale });
  const A = P(v.A), B = P(v.B), C = P(v.C);
  const side = (p: Pt, q: Pt, text: string, away: Pt) => {
    const m = midpoint(p, q);
    const dx = m.x - away.x, dy = m.y - away.y, d = Math.hypot(dx, dy) || 1;
    return (
      <text x={m.x + (dx / d) * 14} y={m.y + (dy / d) * 14 + 4} textAnchor="middle" className="tri-len">
        {text}
      </text>
    );
  };
  const named = (p: Pt, name: string, centre: Pt) => {
    const dx = p.x - centre.x, dy = p.y - centre.y, d = Math.hypot(dx, dy) || 1;
    return (
      <text x={p.x + (dx / d) * 14} y={p.y + (dy / d) * 14 + 5} textAnchor="middle" className="tri-name">
        {name}
      </text>
    );
  };
  const g = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const corners: [Pt, Pt, Pt, number][] = [
    [A, B, C, t.A],
    [B, C, A, t.B],
    [C, A, B, t.C],
  ];
  const lines: { p: Pt; q: Pt; cls: string }[] = [];
  if (layers.has("h")) for (const [p, q, r] of corners) lines.push({ p, q: foot(q, r, p), cls: "tri-h" });
  if (layers.has("m")) for (const [p, q, r] of corners) lines.push({ p, q: midpoint(q, r), cls: "tri-m" });
  if (layers.has("l"))
    for (const [p, q, r] of corners) {
      const pq = Math.hypot(q.x - p.x, q.y - p.y), pr = Math.hypot(r.x - p.x, r.y - p.y), k = pq / (pq + pr);
      lines.push({ p, q: { x: q.x + (r.x - q.x) * k, y: q.y + (r.y - q.y) * k }, cls: "tri-l" });
    }
  const centres = triangleCenters(A, B, C);
  const a = Math.hypot(B.x - C.x, B.y - C.y), b = Math.hypot(A.x - C.x, A.y - C.y), c = Math.hypot(A.x - B.x, A.y - B.y);
  const I = { x: (a * A.x + b * B.x + c * C.x) / (a + b + c), y: (a * A.y + b * B.y + c * C.y) / (a + b + c) };
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {layers.has("O") && centres ? (
        <>
          <circle cx={centres.O.x} cy={centres.O.y} r={t.extras.R * scale} className="tri-circle" />
          <circle cx={centres.O.x} cy={centres.O.y} r="3" className="tri-dot" />
          <text x={centres.O.x + 6} y={centres.O.y - 6} className="tri-small">O</text>
        </>
      ) : null}
      {layers.has("I") ? (
        <>
          <circle cx={I.x} cy={I.y} r={t.extras.r * scale} className="tri-circle tri-in" />
          <circle cx={I.x} cy={I.y} r="3" className="tri-dot" />
          <text x={I.x + 6} y={I.y - 6} className="tri-small">I</text>
        </>
      ) : null}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} className="tri-shape" />
      {lines.map((line, i) => (
        <line key={i} x1={line.p.x} y1={line.p.y} x2={line.q.x} y2={line.q.y} className={line.cls} />
      ))}
      {corners.map(([p, q, r, angle], i) => {
        const u = Math.atan2(q.y - p.y, q.x - p.x), w = Math.atan2(r.y - p.y, r.x - p.x);
        let d = w - u;
        while (d <= -Math.PI) d += 2 * Math.PI;
        while (d > Math.PI) d -= 2 * Math.PI;
        const rad = 20, s = { x: p.x + rad * Math.cos(u), y: p.y + rad * Math.sin(u) }, e = { x: p.x + rad * Math.cos(u + d), y: p.y + rad * Math.sin(u + d) };
        const mid = u + d / 2;
        return (
          <g key={i}>
            <path d={`M${s.x},${s.y} A${rad},${rad} 0 0 ${d > 0 ? 1 : 0} ${e.x},${e.y}`} className="tri-arc" />
            <text x={p.x + 36 * Math.cos(mid)} y={p.y + 36 * Math.sin(mid) + 4} textAnchor="middle" className="tri-small">
              {show(angle)}°
            </text>
          </g>
        );
      })}
      {side(B, C, show(t.a), g)}
      {side(C, A, show(t.b), g)}
      {side(A, B, show(t.c), g)}
      {named(A, "A", g)}
      {named(B, "B", g)}
      {named(C, "C", g)}
    </svg>
  );
}

/**
 * Bộ giải tam giác của Xưởng hình: nhập ba yếu tố, xem hình vẽ đúng tỉ lệ, các đường đặc biệt
 * và lời giải từng bước theo định lí sin, côsin.
 */
export function TriangleSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState<Record<Key, string>>(() => toFields(TRIANGLE_PRESETS[1]!.given));
  const [layers, setLayers] = useState<Set<Layer>>(() => new Set<Layer>(["h"]));
  const [pick, setPick] = useState(0);
  const given: Given = {};
  for (const f of FIELDS) {
    const v = parse(fields[f.key]);
    if (v !== undefined) given[f.key] = v;
  }
  const result = solveTriangle(given);
  const solution = result.ok ? (result.solutions[pick] ?? result.solutions[0]) : undefined;
  const toggle = (key: Layer) =>
    setLayers((old) => {
      const next = new Set(old);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Giải tam giác", "Solve a triangle")}</h3>
      <p className="lecture-note">
        {tr(
          "Nhập ba yếu tố đã biết, trong đó có ít nhất một cạnh. Xưởng hình vẽ đúng tỉ lệ và tìm mọi cạnh, góc còn lại.",
          "Enter three known parts, at least one of them a side. The workshop draws it to scale and finds the rest.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {TRIANGLE_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setFields(toFields(preset.given));
              setPick(0);
            }}
          >
            {preset.label}
          </button>
        ))}
        <button type="button" onClick={() => setFields(toFields({}))}>
          {tr("Xóa hết", "Clear")}
        </button>
      </div>
      <div className="tri-fields">
        {FIELDS.map((f) => (
          <label key={f.key}>
            <span>{tr(f.vi, f.en)}</span>
            <input
              inputMode="decimal"
              value={fields[f.key]}
              onChange={(event) => {
                setFields({ ...fields, [f.key]: event.target.value });
                setPick(0);
              }}
            />
          </label>
        ))}
      </div>

      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : solution ? (
        <>
          {result.note ? (
            <p className="tri-note" role="status">{result.note}</p>
          ) : (
            <p className="tri-note" role="status">
              {tr(`Tam giác ${solution.extras.kind}.`, `A triangle (${solution.extras.kind}).`)}
            </p>
          )}
          {result.solutions.length > 1 ? (
            <div className="chips" role="group" aria-label={tr("Chọn tam giác", "Choose triangle")}>
              {result.solutions.map((_, i) => (
                <button key={i} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
                  {tr(`Tam giác ${i + 1}`, `Triangle ${i + 1}`)}
                </button>
              ))}
            </div>
          ) : null}
          <div className="chips" role="group" aria-label={tr("Hiện thêm trên hình", "Show on the figure")}>
            {LAYERS.map((layer) => (
              <button key={layer.key} type="button" aria-pressed={layers.has(layer.key)} onClick={() => toggle(layer.key)}>
                {tr(layer.vi, layer.en)}
              </button>
            ))}
          </div>
          <Drawing
            t={solution}
            layers={layers}
            label={tr(
              `Tam giác ABC với a = ${show(solution.a)}, b = ${show(solution.b)}, c = ${show(solution.c)}`,
              `Triangle ABC with a = ${show(solution.a)}, b = ${show(solution.b)}, c = ${show(solution.c)}`,
            )}
          />
          <table className="tri-table">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">A</th>
                <th scope="col">B</th>
                <th scope="col">C</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{tr("Cạnh đối diện", "Opposite side")}</th>
                <td>{show(solution.a)}</td>
                <td>{show(solution.b)}</td>
                <td>{show(solution.c)}</td>
              </tr>
              <tr>
                <th scope="row">{tr("Góc", "Angle")}</th>
                <td>{show(solution.A)}°</td>
                <td>{show(solution.B)}°</td>
                <td>{show(solution.C)}°</td>
              </tr>
              <tr>
                <th scope="row">{tr("Đường cao", "Altitude")}</th>
                {solution.extras.heights.map((x, i) => <td key={i}>{show(x)}</td>)}
              </tr>
              <tr>
                <th scope="row">{tr("Trung tuyến", "Median")}</th>
                {solution.extras.medians.map((x, i) => <td key={i}>{show(x)}</td>)}
              </tr>
              <tr>
                <th scope="row">{tr("Phân giác", "Bisector")}</th>
                {solution.extras.bisectors.map((x, i) => <td key={i}>{show(x)}</td>)}
              </tr>
            </tbody>
          </table>
          <dl className="tri-facts">
            <div><dt>{tr("Chu vi", "Perimeter")}</dt><dd>{show(solution.extras.perimeter)}</dd></div>
            <div><dt>{tr("Diện tích", "Area")}</dt><dd>{show(solution.extras.area)}</dd></div>
            <div><dt>R</dt><dd>{show(solution.extras.R)}</dd></div>
            <div><dt>r</dt><dd>{show(solution.extras.r)}</dd></div>
          </dl>
          <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
          <ol className="tri-steps">
            {solution.steps.map((step, i) => (
              <li key={i}>
                <MathText text={step} />
              </li>
            ))}
          </ol>
        </>
      ) : null}
    </section>
  );
}
