import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { show } from "./exactForm.ts";
import { RIGHT_PRESETS, solveRight, type RightGiven, type RightKey, type RightSolved } from "./rightTriangle.ts";
import "./triangleSolver.css";

const FIELDS: { key: RightKey; vi: string; en: string }[] = [
  { key: "a", vi: "Cạnh huyền BC", en: "Hypotenuse BC" },
  { key: "c", vi: "Cạnh AB", en: "Leg AB" },
  { key: "b", vi: "Cạnh AC", en: "Leg AC" },
  { key: "h", vi: "Đường cao AH", en: "Altitude AH" },
  { key: "p", vi: "Hình chiếu BH", en: "Projection BH" },
  { key: "q", vi: "Hình chiếu CH", en: "Projection CH" },
  { key: "B", vi: "Góc B (độ)", en: "Angle B (°)" },
  { key: "C", vi: "Góc C (độ)", en: "Angle C (°)" },
];
type Fields = Record<RightKey, string>;

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const v = Number(clean);
  return Number.isFinite(v) ? v : Number.NaN;
}

function toFields(given: RightGiven): Fields {
  const out = { a: "", b: "", c: "", h: "", p: "", q: "", B: "", C: "" };
  for (const f of FIELDS) if (given[f.key] !== undefined) out[f.key] = String(given[f.key]).replace(".", ",");
  return out;
}

const W = 340, H = 240, PAD = 34;

function Drawing({ s, label }: { s: RightSolved; label: string }) {
  const k = Math.min((W - 2 * PAD) / s.a, (H - 2 * PAD - 10) / s.h);
  const x0 = (W - s.a * k) / 2, y0 = H - PAD;
  const B = { x: x0, y: y0 }, C = { x: x0 + s.a * k, y: y0 };
  const Hp = { x: x0 + s.p * k, y: y0 }, A = { x: Hp.x, y: y0 - s.h * k };
  const m = 9;
  // Ô vuông góc tại A: dọc theo AB và AC.
  const u = { x: (B.x - A.x) / (s.c * k), y: (B.y - A.y) / (s.c * k) };
  const v = { x: (C.x - A.x) / (s.b * k), y: (C.y - A.y) / (s.b * k) };
  const sqA = `M${A.x + u.x * m},${A.y + u.y * m} L${A.x + (u.x + v.x) * m},${A.y + (u.y + v.y) * m} L${A.x + v.x * m},${A.y + v.y * m}`;
  const sqH = `M${Hp.x - m},${y0} L${Hp.x - m},${y0 - m} L${Hp.x},${y0 - m}`;
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <path d={`M${A.x},${A.y} L${B.x},${B.y} L${C.x},${C.y} Z`} className="tri-shape" />
      <line x1={A.x} y1={A.y} x2={Hp.x} y2={Hp.y} className="tri-h" />
      <path d={sqA} fill="none" stroke="currentColor" />
      <path d={sqH} fill="none" stroke="currentColor" />
      <text x={A.x} y={A.y - 8} textAnchor="middle" className="tri-name">A</text>
      <text x={B.x - 6} y={B.y + 16} textAnchor="middle" className="tri-name">B</text>
      <text x={C.x + 6} y={C.y + 16} textAnchor="middle" className="tri-name">C</text>
      <text x={Hp.x} y={y0 + 16} textAnchor="middle" className="tri-name">H</text>
      <text x={(A.x + B.x) / 2 - 8} y={(A.y + B.y) / 2} textAnchor="end" className="tri-small">{show(s.c)}</text>
      <text x={(A.x + C.x) / 2 + 8} y={(A.y + C.y) / 2} className="tri-small">{show(s.b)}</text>
      <text x={Hp.x + 5} y={(A.y + y0) / 2} className="tri-small">{show(s.h)}</text>
      <text x={B.x + 26} y={B.y - 6} className="tri-small">{show(s.B)}°</text>
    </svg>
  );
}

/** Tam giác vuông: hệ thức lượng và tỉ số lượng giác của góc nhọn, từ hai yếu tố đã biết. */
export function RightTriangle() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [fields, setFields] = useState<Fields>(() => toFields(RIGHT_PRESETS[0]!.given));
  const [pick, setPick] = useState(0);
  const given: RightGiven = {};
  for (const f of FIELDS) {
    const v = parse(fields[f.key]);
    if (v !== undefined) given[f.key] = v;
  }
  const result = solveRight(given);
  const s = result.ok ? result.solutions[Math.min(pick, result.solutions.length - 1)]! : null;
  const edit = (next: Fields) => { setFields(next); setPick(0); };
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Tam giác vuông và hệ thức lượng", "Right triangles")}</h3>
      <p className="lecture-note">
        {tr(
          "Tam giác ABC vuông tại A, đường cao AH. Nhập hai yếu tố, trong đó có ít nhất một độ dài. Xưởng hình tìm mọi cạnh, hình chiếu, góc, tỉ số lượng giác và ghi rõ dùng hệ thức nào.",
          "Triangle ABC has its right angle at A and altitude AH. Enter two elements, at least one a length. The workshop finds every side, projection, angle and trig ratio, naming each relation it uses.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {RIGHT_PRESETS.map((preset) => (
          <button key={preset.label} type="button" onClick={() => edit(toFields(preset.given))}>{preset.label}</button>
        ))}
        <button type="button" onClick={() => edit(toFields({}))}>{tr("Xóa hết", "Clear")}</button>
      </div>
      <div className="tri-fields">
        {FIELDS.map((f) => (
          <label key={f.key}>
            <span>{tr(f.vi, f.en)}</span>
            <input inputMode="decimal" value={fields[f.key]} onChange={(e) => edit({ ...fields, [f.key]: e.target.value })} />
          </label>
        ))}
      </div>
      {!result.ok || !s ? (
        <p className="tri-alert" role="status"><MathText text={result.ok ? "" : result.message} /></p>
      ) : (
        <>
          {result.solutions.length > 1 && (
            <div className="chips" role="group" aria-label={tr("Hai cách đặt tên", "Two labellings")}>
              <p className="tri-note">{tr("Có hai tam giác thỏa đề, đối xứng nhau (đổi vai B và C).", "Two triangles fit, mirror images with B and C swapped.")}</p>
              {result.solutions.map((sol, i) => (
                <button key={i} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
                  BH ≈ {show(sol.p)}
                </button>
              ))}
            </div>
          )}
          <Drawing s={s} label={tr(
            `Tam giác ABC vuông tại A, BC = ${show(s.a)}, AB = ${show(s.c)}, AC = ${show(s.b)}, đường cao AH = ${show(s.h)}`,
            `Right triangle ABC at A, BC = ${show(s.a)}, AB = ${show(s.c)}, AC = ${show(s.b)}, altitude AH = ${show(s.h)}`,
          )} />
          <dl className="tri-facts">
            <div><dt>BC</dt><dd>{show(s.a)}</dd></div>
            <div><dt>AB</dt><dd>{show(s.c)}</dd></div>
            <div><dt>AC</dt><dd>{show(s.b)}</dd></div>
            <div><dt>AH</dt><dd>{show(s.h)}</dd></div>
            <div><dt>BH</dt><dd>{show(s.p)}</dd></div>
            <div><dt>CH</dt><dd>{show(s.q)}</dd></div>
            <div><dt>{tr("Góc B", "Angle B")}</dt><dd>{show(s.B)}°</dd></div>
            <div><dt>{tr("Góc C", "Angle C")}</dt><dd>{show(s.C)}°</dd></div>
            <div><dt>{tr("Diện tích", "Area")}</dt><dd>{show(s.area)}</dd></div>
            <div><dt>{tr("Chu vi", "Perimeter")}</dt><dd>{show(s.perimeter)}</dd></div>
            <div><dt>R</dt><dd>{show(s.R)}</dd></div>
            <div><dt>r</dt><dd>{show(s.r)}</dd></div>
          </dl>
          <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
          <ol className="tri-steps">
            {s.steps.map((step, i) => <li key={i}><MathText text={step} /></li>)}
          </ol>
          <details>
            <summary>{tr("Các hệ thức cần nhớ", "Relations to remember")}</summary>
            <MathText text={"$AB^2 = BC\\cdot BH$, $AC^2 = BC\\cdot CH$, $AH^2 = BH\\cdot CH$, $BC\\cdot AH = AB\\cdot AC$, $\\frac{1}{AH^2} = \\frac{1}{AB^2} + \\frac{1}{AC^2}$, $AB = BC\\sin C = BC\\cos B = AC\\tan C$."} />
          </details>
        </>
      )}
    </section>
  );
}
