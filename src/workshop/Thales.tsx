import { useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { show } from "./exactForm.ts";
import {
  SIMILAR_KEYS, SIMILAR_PRESETS, SIMILAR_TEX, solveSimilar, solveThales, THALES_KEYS, THALES_PRESETS, THALES_TEX,
  type Known, type Propagated,
} from "./thales.ts";
import "./triangleSolver.css";

type Mode = "ta-let" | "dong-dang";
type Pt = { x: number; y: number };

function parse(text: string): number | undefined {
  const clean = text.trim().replace(",", ".");
  if (clean === "") return undefined;
  const frac = /^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(clean);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const v = Number(clean);
  return Number.isFinite(v) ? v : Number.NaN;
}

/** Số đưa vào ô nhập: số thập phân hữu hạn giữ nguyên, phân số tuần hoàn ghi dạng n/d. */
function asText(v: number): string {
  if (Number.isInteger(v * 1000)) return String(v).replace(".", ",");
  for (let d = 2; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return `${Math.round(v * d)}/${d}`;
  return String(Number(v.toFixed(4))).replace(".", ",");
}

function fill<K extends string>(keys: readonly K[], given: Known<K>): Record<K, string> {
  const out = {} as Record<K, string>;
  for (const k of keys) {
    const v = given[k];
    out[k] = v === undefined ? "" : asText(v);
  }
  return out;
}

/** Ba đỉnh tam giác có cạnh $c = AB$, $b = AC$, $a = BC$, $A$ ở trên, $B$ trái, $C$ phải. */
function place(a: number, b: number, c: number): [Pt, Pt, Pt] | null {
  const x = (c * c + a * a - b * b) / (2 * a);
  const y2 = c * c - x * x;
  if (!(y2 > 0)) return null;
  return [{ x, y: -Math.sqrt(y2) }, { x: 0, y: 0 }, { x: a, y: 0 }];
}

function fit(points: Pt[], box: { x: number; y: number; w: number; h: number }, scale?: number): Pt[] {
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const w = Math.max(...xs) - Math.min(...xs) || 1, h = Math.max(...ys) - Math.min(...ys) || 1;
  const k = scale ?? Math.min(box.w / w, box.h / h);
  const ox = box.x + (box.w - w * k) / 2 - Math.min(...xs) * k, oy = box.y + box.h - Math.max(...ys) * k;
  return points.map((p) => ({ x: ox + p.x * k, y: oy + p.y * k }));
}

const W = 340, H = 240;
const label = (p: Pt, name: string, dx = 0, dy = 0) => (
  <text x={p.x + dx} y={p.y + dy} textAnchor="middle" className="tri-name">{name}</text>
);

function ThalesDrawing({ v, title, note }: { v: Known<(typeof THALES_KEYS)[number]>; title: string; note: string }) {
  const k = v.k ?? 0.5;
  const real = v.AB && v.AC && v.BC ? place(v.BC, v.AC, v.AB) : null;
  const base = real ?? place(6, 5, 4.5)!;
  const [A, B, C] = fit(base, { x: 30, y: 28, w: W - 60, h: H - 64 });
  const D = { x: A!.x + (B!.x - A!.x) * k, y: A!.y + (B!.y - A!.y) * k };
  const E = { x: A!.x + (C!.x - A!.x) * k, y: A!.y + (C!.y - A!.y) * k };
  return (
    <figure className="tri-figure">
      <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
        <path d={`M${A!.x},${A!.y} L${B!.x},${B!.y} L${C!.x},${C!.y} Z`} className="tri-shape" />
        <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} className="tri-m" />
        {[D, E].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3" className="tri-dot" />)}
        {label(A!, "A", 0, -8)}{label(B!, "B", -8, 16)}{label(C!, "C", 8, 16)}{label(D, "D", -12, 4)}{label(E, "E", 12, 4)}
      </svg>
      {!real && <figcaption className="tri-small">{note}</figcaption>}
    </figure>
  );
}

function SimilarDrawing({ v, title, note }: { v: Known<(typeof SIMILAR_KEYS)[number]>; title: string; note: string }) {
  const k = v.k ?? 1.5;
  const real = v.AB && v.BC && v.CA ? place(v.BC, v.CA, v.AB) : null;
  const base = real ?? place(5, 4, 3.4)!;
  const big = base.map((p) => ({ x: p.x * k, y: p.y * k }));
  const span = Math.max(...base.map((p) => p.x)) * (1 + k) + 2;
  const scale = Math.min((W - 50) / span, (H - 60) / Math.max(...big.map((p) => -p.y), ...base.map((p) => -p.y)));
  const left = fit(base, { x: 20, y: 30, w: Math.max(...base.map((p) => p.x)) * scale, h: H - 60 }, scale);
  const right = fit(big, { x: W - 20 - Math.max(...big.map((p) => p.x)) * scale, y: 30, w: Math.max(...big.map((p) => p.x)) * scale, h: H - 60 }, scale);
  const tri = (p: Pt[]) => `M${p[0]!.x},${p[0]!.y} L${p[1]!.x},${p[1]!.y} L${p[2]!.x},${p[2]!.y} Z`;
  return (
    <figure className="tri-figure">
      <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
        <path d={tri(left)} className="tri-shape" />
        <path d={tri(right)} className="tri-shape" />
        {label(left[0]!, "A", 0, -8)}{label(left[1]!, "B", -8, 16)}{label(left[2]!, "C", 8, 16)}
        {label(right[0]!, "A'", 0, -8)}{label(right[1]!, "B'", -8, 16)}{label(right[2]!, "C'", 8, 16)}
      </svg>
      {!real && <figcaption className="tri-small">{note}</figcaption>}
    </figure>
  );
}

function Result<K extends string>({ result, keys, tex, tr }: { result: Propagated<K>; keys: readonly K[]; tex: Record<K, string>; tr: (vi: string, en: string) => string }) {
  if (!result.ok) return <p className="tri-alert" role="status"><MathText text={result.message} /></p>;
  return (
    <>
      <dl className="tri-facts">
        {keys.map((k) => (
          <div key={k}><dt><MathText text={`$${tex[k]}$`} /></dt><dd>{result.values[k] === undefined ? "?" : show(result.values[k]!)}</dd></div>
        ))}
      </dl>
      {result.missing.length > 0 && (
        <p className="tri-note" role="status">
          <MathText text={tr(
            `Chưa đủ dữ kiện để tìm $${result.missing.map((k) => tex[k]).join(", ")}$. Nhập thêm một số trong nhóm này.`,
            `Not enough data for $${result.missing.map((k) => tex[k]).join(", ")}$. Enter one more of them.`,
          )} />
        </p>
      )}
      {result.steps.length > 0 && <>
        <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
        <ol className="tri-steps">{result.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
      </>}
    </>
  );
}

/** Định lí Ta-lét và tam giác đồng dạng: nhập số đã biết, tìm phần còn lại, có lời giải. */
export function Thales() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [mode, setMode] = useState<Mode>("ta-let");
  const [tl, setTl] = useState(() => fill(THALES_KEYS, THALES_PRESETS[0]!.given));
  const [sm, setSm] = useState(() => fill(SIMILAR_KEYS, SIMILAR_PRESETS[0]!.given));
  const read = <K extends string>(keys: readonly K[], f: Record<K, string>) => {
    const out: Known<K> = {};
    for (const k of keys) { const v = parse(f[k]); if (v !== undefined) out[k] = v; }
    return out;
  };
  const thales = solveThales(read(THALES_KEYS, tl));
  const similar = solveSimilar(read(SIMILAR_KEYS, sm));
  const sketch = tr("Hình minh họa: chưa đủ ba cạnh nên hình dạng chưa đúng tỉ lệ đề.", "Sketch only: without all three sides the shape is not to scale.");
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Định lí Ta-lét và tam giác đồng dạng", "Thales' theorem and similar triangles")}</h3>
      <div className="chips" role="group" aria-label={tr("Dạng bài", "Problem kind")}>
        <button type="button" aria-pressed={mode === "ta-let"} onClick={() => setMode("ta-let")}>{tr("Ta-lét: DE ∥ BC", "Thales: DE ∥ BC")}</button>
        <button type="button" aria-pressed={mode === "dong-dang"} onClick={() => setMode("dong-dang")}>{tr("Hai tam giác đồng dạng", "Similar triangles")}</button>
      </div>
      {mode === "ta-let" ? (
        <>
          <p className="lecture-note">{tr(
            "D thuộc cạnh AB, E thuộc cạnh AC, DE song song BC. Nhập các số đã biết, k = AD/AB có thể ghi dạng phân số như 2/3. Nhập đủ AD, DB, AE, EC để kiểm tra DE có song song BC không.",
            "D lies on AB, E on AC, and DE ∥ BC. Enter what you know; k = AD/AB may be a fraction like 2/3. Enter AD, DB, AE, EC to test whether DE ∥ BC.",
          )}</p>
          <div className="chips" role="group" aria-label={tr("Bài mẫu Ta-lét", "Thales examples")}>
            {THALES_PRESETS.map((p) => <button key={p.label} type="button" onClick={() => setTl(fill(THALES_KEYS, p.given))}>{p.label}</button>)}
            <button type="button" onClick={() => setTl(fill(THALES_KEYS, {}))}>{tr("Xóa hết", "Clear")}</button>
          </div>
          <div className="tri-fields">
            {THALES_KEYS.map((k) => (
              <label key={k}><span>{k === "k" ? tr("Tỉ số k = AD/AB", "Ratio k = AD/AB") : THALES_TEX[k]}</span>
                <input inputMode="decimal" value={tl[k]} onChange={(e) => setTl({ ...tl, [k]: e.target.value })} /></label>
            ))}
          </div>
          {thales.ok && <ThalesDrawing v={thales.values} title={tr("Tam giác ABC với DE song song BC", "Triangle ABC with DE parallel to BC")} note={sketch} />}
          <Result result={thales} keys={THALES_KEYS} tex={THALES_TEX} tr={tr} />
        </>
      ) : (
        <>
          <p className="lecture-note">{tr(
            "Tam giác A'B'C' đồng dạng với tam giác ABC theo tỉ số k = A'B'/AB. Nhập các cạnh, chu vi P, P' hoặc diện tích S, S' đã biết.",
            "Triangle A'B'C' is similar to ABC with ratio k = A'B'/AB. Enter known sides, perimeters P, P' or areas S, S'.",
          )}</p>
          <div className="chips" role="group" aria-label={tr("Bài mẫu đồng dạng", "Similarity examples")}>
            {SIMILAR_PRESETS.map((p) => <button key={p.label} type="button" onClick={() => setSm(fill(SIMILAR_KEYS, p.given))}>{p.label}</button>)}
            <button type="button" onClick={() => setSm(fill(SIMILAR_KEYS, {}))}>{tr("Xóa hết", "Clear")}</button>
          </div>
          <div className="tri-fields">
            {SIMILAR_KEYS.map((k) => (
              <label key={k}><span>{k === "k" ? tr("Tỉ số k = A'B'/AB", "Ratio k = A'B'/AB") : SIMILAR_TEX[k]}</span>
                <input inputMode="decimal" value={sm[k]} onChange={(e) => setSm({ ...sm, [k]: e.target.value })} /></label>
            ))}
          </div>
          {similar.ok && <SimilarDrawing v={similar.values} title={tr("Hai tam giác đồng dạng ABC và A'B'C'", "Similar triangles ABC and A'B'C'")} note={sketch} />}
          <Result result={similar} keys={SIMILAR_KEYS} tex={SIMILAR_TEX} tr={tr} />
        </>
      )}
    </section>
  );
}
