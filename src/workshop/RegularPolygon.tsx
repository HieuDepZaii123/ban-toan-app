import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { show } from "./exactForm.ts";
import { POLY_KEYS, POLY_PRESETS, solvePolygon, type PolyGiven, type PolySolved } from "./regularPolygon.ts";
import "./triangleSolver.css";

type Key = "n" | (typeof POLY_KEYS)[number];
const FIELDS: { key: Key; vi: string; en: string }[] = [
  { key: "n", vi: "Số cạnh n", en: "Number of sides n" },
  { key: "a", vi: "Cạnh a", en: "Side a" },
  { key: "R", vi: "Bán kính ngoại tiếp R", en: "Circumradius R" },
  { key: "r", vi: "Bán kính nội tiếp r", en: "Inradius r" },
  { key: "P", vi: "Chu vi P", en: "Perimeter P" },
  { key: "S", vi: "Diện tích S", en: "Area S" },
];

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const v = Number(clean);
  return Number.isFinite(v) ? v : Number.NaN;
}

function toFields(given: PolyGiven): Record<Key, string> {
  const out = { n: "", a: "", R: "", r: "", P: "", S: "" };
  for (const f of FIELDS) if (given[f.key] !== undefined) out[f.key] = String(given[f.key]).replace(".", ",");
  return out;
}

const W = 300, H = 300, RS = 118;

function Drawing({ s, label }: { s: PolySolved; label: string }) {
  const cx = W / 2, cy = H / 2;
  // Cạnh AB nằm ngang ở dưới để thấy trung đoạn OM thẳng đứng.
  const at = (i: number) => {
    const t = Math.PI / 2 + Math.PI / s.n + (2 * Math.PI * i) / s.n;
    return { x: cx + RS * Math.cos(t), y: cy + RS * Math.sin(t) };
  };
  const pts = Array.from({ length: s.n }, (_, i) => at(i));
  const A = pts[s.n - 1]!, B = pts[0]!;
  const ri = RS * Math.cos(Math.PI / s.n);
  const M = { x: cx, y: cy + ri };
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <circle cx={cx} cy={cy} r={RS} className="tri-circle" />
      <circle cx={cx} cy={cy} r={ri} className="tri-circle tri-in" />
      <path d={`M${pts.map((p) => `${p.x},${p.y}`).join(" L")} Z`} className="tri-shape" />
      <line x1={cx} y1={cy} x2={A.x} y2={A.y} className="tri-m" />
      <line x1={cx} y1={cy} x2={B.x} y2={B.y} className="tri-m" />
      <line x1={cx} y1={cy} x2={M.x} y2={M.y} className="tri-h" />
      <circle cx={cx} cy={cy} r="3" className="tri-dot" />
      <circle cx={M.x} cy={M.y} r="3" className="tri-dot" />
      <text x={cx + 6} y={cy - 6} className="tri-name">O</text>
      <text x={A.x + (A.x < cx ? -10 : 10)} y={A.y + 14} textAnchor="middle" className="tri-name">A</text>
      <text x={B.x + (B.x < cx ? -10 : 10)} y={B.y + 14} textAnchor="middle" className="tri-name">B</text>
      <text x={M.x} y={M.y + 16} textAnchor="middle" className="tri-name">M</text>
    </svg>
  );
}

/** Đa giác đều: từ số cạnh và một đại lượng, tìm cạnh, hai bán kính, chu vi, diện tích, góc. */
export function RegularPolygon() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState(() => toFields(POLY_PRESETS[0]!.given));
  const given: PolyGiven = {};
  for (const f of FIELDS) {
    const v = parse(fields[f.key]);
    if (v !== undefined) given[f.key] = v;
  }
  const result = solvePolygon(given);
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Đa giác đều", "Regular polygons")}</h3>
      <p className="lecture-note">{tr(
        "Nhập số cạnh n và một trong năm đại lượng: cạnh, bán kính đường tròn ngoại tiếp, bán kính đường tròn nội tiếp, chu vi hoặc diện tích. Xưởng hình tìm phần còn lại qua tam giác cân OAB.",
        "Enter n and one of side, circumradius, inradius, perimeter or area. The workshop finds the rest through the isosceles triangle OAB.",
      )}</p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {POLY_PRESETS.map((p) => <button key={p.label} type="button" onClick={() => setFields(toFields(p.given))}>{p.label}</button>)}
        <button type="button" onClick={() => setFields(toFields({}))}>{tr("Xóa hết", "Clear")}</button>
      </div>
      <div className="tri-fields">
        {FIELDS.map((f) => (
          <label key={f.key}><span>{tr(f.vi, f.en)}</span>
            <input inputMode={f.key === "n" ? "numeric" : "decimal"} value={fields[f.key]} onChange={(e) => setFields({ ...fields, [f.key]: e.target.value })} /></label>
        ))}
      </div>
      {!result.ok ? (
        <p className="tri-alert" role="status"><MathText text={result.message} /></p>
      ) : (
        <>
          <Drawing s={result.solved} label={tr(
            `Đa giác đều ${result.solved.n} cạnh, cạnh ${show(result.solved.a)}, nội tiếp đường tròn bán kính ${show(result.solved.R)}`,
            `Regular ${result.solved.n}-gon with side ${show(result.solved.a)} in a circle of radius ${show(result.solved.R)}`,
          )} />
          <dl className="tri-facts">
            <div><dt>a</dt><dd>{show(result.solved.a)}</dd></div>
            <div><dt>R</dt><dd>{show(result.solved.R)}</dd></div>
            <div><dt>r</dt><dd>{show(result.solved.r)}</dd></div>
            <div><dt>P</dt><dd>{show(result.solved.P)}</dd></div>
            <div><dt>S</dt><dd>{show(result.solved.S)}</dd></div>
            <div><dt>{tr("Góc ở tâm", "Central angle")}</dt><dd>{show(result.solved.central)}°</dd></div>
            <div><dt>{tr("Góc trong", "Interior angle")}</dt><dd>{show(result.solved.interior)}°</dd></div>
            <div><dt>{tr("Đường chéo", "Diagonals")}</dt><dd>{result.solved.diagonals}</dd></div>
          </dl>
          <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
          <ol className="tri-steps">{result.solved.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
        </>
      )}
    </section>
  );
}
