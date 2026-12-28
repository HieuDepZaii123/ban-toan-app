import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import type { Pt } from "./plane.ts";
import { QUAD_SHAPES, solveQuad, type QuadKind } from "./quadSolver.ts";
import "./triangleSolver.css";

function show(x: number): string {
  return String(Number(x.toFixed(2))).replace(".", ",");
}

function parse(text: string | undefined): number | undefined {
  const clean = (text ?? "").trim().replace(",", ".");
  if (clean === "") return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : Number.NaN;
}

function exampleFields(kind: QuadKind): Record<string, string> {
  const shape = QUAD_SHAPES.find((s) => s.kind === kind)!;
  return Object.fromEntries(shape.fields.map((f) => [f.key, shape.example[f.key] === undefined ? "" : String(shape.example[f.key]).replace(".", ",")]));
}

const W = 360;
const H = 240;
const PAD = 34;

function Drawing({ points, label }: { points: [Pt, Pt, Pt, Pt]; label: string }) {
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const scale = Math.min((W - 2 * PAD) / (x1 - x0 || 1), (H - 2 * PAD) / (y1 - y0 || 1));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const P = points.map((p) => ({ x: W / 2 + (p.x - cx) * scale, y: H / 2 - (p.y - cy) * scale }));
  const [A, B, C, D] = P as [Pt, Pt, Pt, Pt];
  const centre = { x: (A.x + B.x + C.x + D.x) / 4, y: (A.y + B.y + C.y + D.y) / 4 };
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <polygon points={P.map((p) => `${p.x},${p.y}`).join(" ")} className="tri-shape" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} className="tri-m" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} className="tri-l" />
      {P.map((p, i) => {
        const dx = p.x - centre.x, dy = p.y - centre.y, d = Math.hypot(dx, dy) || 1;
        return (
          <text key={i} x={p.x + (dx / d) * 16} y={p.y + (dy / d) * 16 + 5} textAnchor="middle" className="tri-name">
            {"ABCD"[i]}
          </text>
        );
      })}
    </svg>
  );
}

/** Tứ giác đặc biệt: chọn hình, nhập vài số đo, xem hình, các số đo còn lại và lời giải. */
export function QuadSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [kind, setKind] = useState<QuadKind>("thoi");
  const [fields, setFields] = useState<Record<string, string>>(() => exampleFields("thoi"));
  const shape = QUAD_SHAPES.find((s) => s.kind === kind)!;
  const values: Record<string, number | undefined> = {};
  for (const f of shape.fields) values[f.key] = parse(fields[f.key]);
  const result = solveQuad(kind, values);
  const pick = (next: QuadKind) => {
    setKind(next);
    setFields(exampleFields(next));
  };
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Tứ giác đặc biệt", "Special quadrilaterals")}</h3>
      <div className="chips" role="group" aria-label={tr("Chọn hình", "Choose shape")}>
        {QUAD_SHAPES.map((s) => (
          <button key={s.kind} type="button" aria-pressed={s.kind === kind} onClick={() => pick(s.kind)}>
            {tr(s.vi, s.en)}
          </button>
        ))}
      </div>
      <p className="lecture-note">{shape.hint}</p>
      <div className="tri-fields circ-fields">
        {shape.fields.map((f) => (
          <label key={f.key}>
            <span>{tr(f.vi, f.en)}</span>
            <input inputMode="decimal" value={fields[f.key] ?? ""} onChange={(event) => setFields({ ...fields, [f.key]: event.target.value })} />
          </label>
        ))}
      </div>
      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : (
        <>
          <Drawing points={result.solved.points} label={tr(`${shape.vi} ABCD với hai đường chéo AC và BD`, `${shape.en} ABCD with diagonals AC and BD`)} />
          <dl className="tri-facts">
            {result.solved.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {show(fact.value)}
                  {fact.unit ?? ""}
                </dd>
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
