import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { OXYZ_PRESETS, show, solveOxyz, type OxyzGiven, type OxyzSolved, type P3 } from "./oxyzSolver.ts";
import "./triangleSolver.css";

const NAMES = ["A", "B", "C", "D"] as const;
const AXES = ["x", "y", "z"] as const;
type Name = (typeof NAMES)[number];
type Fields = Record<string, string>;

function parse(text: string | undefined): number | undefined {
  const clean = (text ?? "").trim().replace(",", ".");
  if (clean === "") return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : Number.NaN;
}

function toFields(given: OxyzGiven): Fields {
  const out: Fields = {};
  for (const n of NAMES) for (const a of AXES) out[`${n}${a}`] = given[n] ? String(given[n]![a]).replace(".", ",") : "";
  return out;
}

const W = 360;
const H = 320;
const PAD = 24;
/** Phép chiếu xiên quen thuộc trong sách giáo khoa: Ox chéo xuống trái, Oy sang phải, Oz lên trên. */
const project = (p: P3) => ({ x: p.y - 0.5 * p.x, y: 0.42 * p.x - p.z });

function Space({ s, showFoot, label }: { s: OxyzSolved; showFoot: boolean; label: string }) {
  const points: P3[] = [s.A, s.B, ...(s.C ? [s.C] : []), ...(s.D ? [s.D] : []), ...(showFoot && s.foot ? [s.foot] : [])];
  const reach = Math.max(2, ...points.flatMap((p) => [Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)])) + 1;
  const ends: P3[] = [
    { x: reach, y: 0, z: 0 },
    { x: 0, y: reach, z: 0 },
    { x: 0, y: 0, z: reach },
    { x: 0, y: 0, z: 0 },
  ];
  const flat = [...points, ...ends].map(project);
  const xs = flat.map((p) => p.x), ys = flat.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const scale = Math.min((W - 2 * PAD) / (x1 - x0 || 1), (H - 2 * PAD) / (y1 - y0 || 1));
  const P = (p: P3) => {
    const q = project(p);
    return { x: PAD + (q.x - x0) * scale + (W - 2 * PAD - (x1 - x0) * scale) / 2, y: PAD + (q.y - y0) * scale + (H - 2 * PAD - (y1 - y0) * scale) / 2 };
  };
  const O = P({ x: 0, y: 0, z: 0 });
  const seg = (p: P3, q: P3, cls: string, key: string) => {
    const a = P(p), b = P(q);
    return <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={cls} />;
  };
  const dot = (p: P3, name: string, cls = "tri-dot") => {
    const q = P(p);
    return (
      <g key={name}>
        <circle cx={q.x} cy={q.y} r="3.5" className={cls} />
        <text x={q.x + 6} y={q.y - 6} className="tri-name">{name}</text>
      </g>
    );
  };
  const tri = s.C && !s.collinear ? [P(s.A), P(s.B), P(s.C)] : null;
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {ends.slice(0, 3).map((e, i) => {
        const q = P(e);
        return (
          <g key={AXES[i]}>
            <line x1={O.x} y1={O.y} x2={q.x} y2={q.y} className="coord-axis" />
            <text x={q.x + (i === 0 ? -10 : 6)} y={q.y + (i === 2 ? -4 : 12)} className="coord-tick">{AXES[i]}</text>
          </g>
        );
      })}
      <text x={O.x - 12} y={O.y + 4} className="coord-tick">O</text>
      {tri ? <polygon points={tri.map((p) => `${p.x},${p.y}`).join(" ")} className="tri-shape" /> : seg(s.A, s.B, "circ-chord", "ab")}
      {s.C && s.collinear ? seg(s.B, s.C, "circ-chord", "bc") : null}
      {s.D && s.C ? [seg(s.D, s.A, "circ-radius", "da"), seg(s.D, s.B, "circ-radius", "db"), seg(s.D, s.C, "circ-radius", "dc")] : null}
      {showFoot && s.D && s.foot ? seg(s.D, s.foot, "tri-h", "dh") : null}
      {dot(s.A, "A")}
      {dot(s.B, "B")}
      {s.C ? dot(s.C, "C") : null}
      {s.D ? dot(s.D, "D") : null}
      {showFoot && s.foot ? dot(s.foot, "H", "coord-extra") : null}
    </svg>
  );
}

/** Tọa độ trong không gian Oxyz: nhập điểm, xem hình chiếu xiên và lời giải từng bước. */
export function OxyzSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState<Fields>(() => toFields(OXYZ_PRESETS[0]!.given));
  const [showFoot, setShowFoot] = useState(true);
  const given: OxyzGiven = {};
  for (const n of NAMES) {
    const vals = AXES.map((a) => parse(fields[`${n}${a}`]));
    if (vals.every((v) => v === undefined)) continue;
    given[n] = vals.every((v) => v !== undefined) ? { x: vals[0]!, y: vals[1]!, z: vals[2]! } : { x: Number.NaN, y: Number.NaN, z: Number.NaN };
  }
  const result = solveOxyz(given);
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Tọa độ không gian Oxyz", "Coordinates in space")}</h3>
      <p className="lecture-note">
        {tr(
          "Nhập tọa độ hai đến bốn điểm. Với ba điểm, Xưởng hình lập phương trình mặt phẳng; thêm điểm D để tính thể tích tứ diện, khoảng cách, hình chiếu và góc.",
          "Enter two to four points. Three points give the plane; add D for the tetrahedron volume, distance, projection and angle.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {OXYZ_PRESETS.map((preset) => (
          <button key={preset.label} type="button" onClick={() => setFields(toFields(preset.given))}>
            {preset.label}
          </button>
        ))}
        <button type="button" onClick={() => setFields(toFields({}))}>
          {tr("Xóa hết", "Clear")}
        </button>
      </div>
      <div className="coord-fields oxyz-fields">
        {NAMES.map((n: Name) => (
          <fieldset key={n}>
            <legend>
              {tr("Điểm", "Point")} {n}
              {n === "C" || n === "D" ? tr(" (không bắt buộc)", " (optional)") : ""}
            </legend>
            {AXES.map((a) => (
              <label key={a}>
                <span>{a}</span>
                <input inputMode="decimal" aria-label={`${a} ${n}`} value={fields[`${n}${a}`] ?? ""} onChange={(event) => setFields({ ...fields, [`${n}${a}`]: event.target.value })} />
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
          {result.solved.foot ? (
            <div className="chips" role="group" aria-label={tr("Hiện thêm trên hình", "Show on the figure")}>
              <button type="button" aria-pressed={showFoot} onClick={() => setShowFoot(!showFoot)}>
                {tr("Hình chiếu H của D", "Projection H of D")}
              </button>
            </div>
          ) : null}
          <Space
            s={result.solved}
            showFoot={showFoot}
            label={`${tr("Hệ trục Oxyz với", "Axes Oxyz with")} ${NAMES.flatMap((n) => {
              const p = result.solved[n];
              return p ? [`${n}(${show(p.x)}; ${show(p.y)}; ${show(p.z)})`] : [];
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
