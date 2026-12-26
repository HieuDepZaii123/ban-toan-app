import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { CIRCLE_PRESETS, solveCircle, type CircleGiven, type CircleSolved } from "./circleSolver.ts";
import "./triangleSolver.css";

const FIELDS = [
  { key: "R", vi: "Bán kính R", en: "Radius R" },
  { key: "alpha", vi: "Góc ở tâm α (độ)", en: "Central angle α (°)" },
  { key: "chord", vi: "Dây cung AB", en: "Chord AB" },
  { key: "d", vi: "Khoảng cách d từ tâm đến dây", en: "Distance d from centre to chord" },
] as const;
type Key = (typeof FIELDS)[number]["key"];
type Fill = "sector" | "segment";

function show(x: number): string {
  return String(Number(x.toFixed(2))).replace(".", ",");
}

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : Number.NaN;
}

function toFields(given: CircleGiven): Record<Key, string> {
  const out = { R: "", alpha: "", chord: "", d: "" };
  for (const f of FIELDS) {
    const v = given[f.key];
    if (v !== undefined) out[f.key] = String(v).replace(".", ",");
  }
  return out;
}

const W = 320;
const H = 300;
const RS = 115;

function Drawing({ s, fill, label }: { s: CircleSolved; fill: Fill; label: string }) {
  const cx = W / 2, cy = H / 2;
  const at = (deg: number, r = RS) => ({ x: cx + r * Math.cos((deg * Math.PI) / 180), y: cy - r * Math.sin((deg * Math.PI) / 180) });
  const A = at(-90 - s.alpha / 2);
  const B = at(-90 + s.alpha / 2);
  const large = s.alpha > 180 ? 1 : 0;
  const arc = `A${RS},${RS} 0 ${large} 0 ${B.x},${B.y}`;
  const M = { x: cx, y: cy + (s.d / s.R) * RS };
  const outA = at(-90 - s.alpha / 2, RS + 16);
  const outB = at(-90 + s.alpha / 2, RS + 16);
  const arcLabel = at(-90, RS + 18);
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <circle cx={cx} cy={cy} r={RS} className="tri-circle" />
      <path d={fill === "sector" ? `M${cx},${cy} L${A.x},${A.y} ${arc} Z` : `M${A.x},${A.y} ${arc} Z`} className="tri-shape circ-fill" />
      <path d={`M${A.x},${A.y} ${arc}`} className="circ-arc" />
      <line x1={cx} y1={cy} x2={A.x} y2={A.y} className="circ-radius" />
      <line x1={cx} y1={cy} x2={B.x} y2={B.y} className="circ-radius" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="circ-chord" />
      {Math.abs(s.d) > 1e-9 ? <line x1={cx} y1={cy} x2={M.x} y2={M.y} className="tri-h" /> : null}
      <circle cx={cx} cy={cy} r="3" className="tri-dot" />
      <text x={cx + 6} y={cy - 6} className="tri-name">O</text>
      <text x={outA.x} y={outA.y + 5} textAnchor="middle" className="tri-name">A</text>
      <text x={outB.x} y={outB.y + 5} textAnchor="middle" className="tri-name">B</text>
      <text x={arcLabel.x} y={arcLabel.y + 4} textAnchor="middle" className="tri-small">ℓ ≈ {show(s.arc)}</text>
      <text x={cx + 8} y={(cy + M.y) / 2 + 4} className="tri-small">d ≈ {show(Math.abs(s.d))}</text>
      <text x={cx - 8} y={cy + 18} textAnchor="end" className="tri-small">{show(s.alpha)}°</text>
    </svg>
  );
}

/** Dây cung, cung và hình quạt: nhập hai đại lượng, xem hình và lời giải từng bước. */
export function CircleSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState<Record<Key, string>>(() => toFields(CIRCLE_PRESETS[0]!.given));
  const [fill, setFill] = useState<Fill>("sector");
  const given: CircleGiven = {};
  for (const f of FIELDS) {
    const v = parse(fields[f.key]);
    if (v !== undefined) given[f.key] = v;
  }
  const result = solveCircle(given);
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Dây cung, cung và hình quạt", "Chords, arcs and sectors")}</h3>
      <p className="lecture-note">
        {tr(
          "Nhập hai trong bốn đại lượng. Xưởng hình vẽ hình, tìm hai đại lượng còn lại, độ dài cung, diện tích hình quạt và hình viên phân.",
          "Enter two of the four quantities. The workshop draws it and finds the rest, the arc length and the sector and segment areas.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {CIRCLE_PRESETS.map((preset) => (
          <button key={preset.label} type="button" onClick={() => setFields(toFields(preset.given))}>
            {preset.label}
          </button>
        ))}
        <button type="button" onClick={() => setFields(toFields({}))}>
          {tr("Xóa hết", "Clear")}
        </button>
      </div>
      <div className="tri-fields circ-fields">
        {FIELDS.map((f) => (
          <label key={f.key}>
            <span>{tr(f.vi, f.en)}</span>
            <input inputMode="decimal" value={fields[f.key]} onChange={(event) => setFields({ ...fields, [f.key]: event.target.value })} />
          </label>
        ))}
      </div>
      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : (
        <>
          <div className="chips" role="group" aria-label={tr("Tô màu", "Shade")}>
            <button type="button" aria-pressed={fill === "sector"} onClick={() => setFill("sector")}>
              {tr("Hình quạt", "Sector")}
            </button>
            <button type="button" aria-pressed={fill === "segment"} onClick={() => setFill("segment")}>
              {tr("Hình viên phân", "Segment")}
            </button>
          </div>
          <Drawing
            s={result.solved}
            fill={fill}
            label={tr(
              `Đường tròn tâm O bán kính ${show(result.solved.R)}, góc ở tâm ${show(result.solved.alpha)} độ`,
              `Circle with centre O, radius ${show(result.solved.R)}, central angle ${show(result.solved.alpha)} degrees`,
            )}
          />
          <dl className="tri-facts circ-facts">
            <div><dt>R</dt><dd>{show(result.solved.R)}</dd></div>
            <div><dt>α</dt><dd>{show(result.solved.alpha)}°</dd></div>
            <div><dt>AB</dt><dd>{show(result.solved.chord)}</dd></div>
            <div><dt>d</dt><dd>{show(Math.abs(result.solved.d))}</dd></div>
            <div><dt>{tr("Độ dài cung", "Arc length")}</dt><dd>{show(result.solved.arc)}</dd></div>
            <div><dt>{tr("Hình quạt", "Sector")}</dt><dd>{show(result.solved.sector)}</dd></div>
            <div><dt>{tr("Hình viên phân", "Segment")}</dt><dd>{show(result.solved.segment)}</dd></div>
            <div><dt>{tr("Diện tích hình tròn", "Circle area")}</dt><dd>{show(result.solved.area)}</dd></div>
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
