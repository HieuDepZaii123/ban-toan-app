import { useId, useState, type ReactNode } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { show } from "./exactForm.ts";
import { ANGLE_SHAPES, solveAngles, type AngleMode } from "./circleAngles.ts";
import "./triangleSolver.css";

type Pt = { x: number; y: number };
const W = 320, H = 300, RS = 100, CX = W / 2, CY = H / 2;
/** Điểm trên đường tròn ở góc t độ, đo ngược chiều kim đồng hồ như trong toán. */
const on = (t: number, r = RS, c: Pt = { x: CX, y: CY }): Pt => ({ x: c.x + r * Math.cos((t * Math.PI) / 180), y: c.y - r * Math.sin((t * Math.PI) / 180) });

function cross(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  const a = p1.x * p2.y - p1.y * p2.x, b = p3.x * p4.y - p3.y * p4.x;
  return { x: (a * (p3.x - p4.x) - (p1.x - p2.x) * b) / d, y: (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / d };
}

const seg = (p: Pt, q: Pt, cls = "", key?: string) => <line key={key} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className={cls || undefined} stroke="currentColor" />;
const dot = (p: Pt, name: string, out: Pt = { x: CX, y: CY }) => {
  const dx = p.x - out.x, dy = p.y - out.y, d = Math.hypot(dx, dy) || 1;
  return <g key={name}><circle cx={p.x} cy={p.y} r="3" className="tri-dot" />
    <text x={p.x + (dx / d) * 14} y={p.y + (dy / d) * 14 + 4} textAnchor="middle" className="tri-name">{name}</text></g>;
};
/** Cung đậm từ góc t1 đến t2 (ngược chiều kim đồng hồ). */
const arcPath = (t1: number, t2: number, r = RS, c: Pt = { x: CX, y: CY }) => {
  const p = on(t1, r, c), q = on(t2, r, c), span = ((t2 - t1) % 360 + 360) % 360;
  return `M${p.x},${p.y} A${r},${r} 0 ${span > 180 ? 1 : 0} 0 ${q.x},${q.y}`;
};
const thick = (t1: number, t2: number, key: string) => <path key={key} d={arcPath(t1, t2)} className="circ-arc" fill="none" />;

function scene(mode: AngleMode, v: Record<string, number>): ReactNode[] {
  const O = { x: CX, y: CY };
  const circle = <circle key="c" cx={CX} cy={CY} r={RS} className="tri-circle" />;
  if (mode === "chan-cung") {
    const arc = v.arc!, a1 = -90 - arc / 2, a2 = -90 + arc / 2;
    const A = on(a1), B = on(a2), M = on(90), P = on(-90);
    const r = { x: A.x - CX, y: A.y - CY };
    let t = { x: -r.y, y: r.x };
    if (t.x * (P.x - A.x) + t.y * (P.y - A.y) < 0) t = { x: -t.x, y: -t.y };
    const n = Math.hypot(t.x, t.y), X = { x: A.x + (t.x / n) * 90, y: A.y + (t.y / n) * 90 };
    return [circle, thick(a1, a2, "arc"), seg(A, B, "", "ab"), seg(M, A, "tri-m", "ma"), seg(M, B, "tri-m", "mb"), seg(A, X, "tri-h", "ax"),
      ...(arc <= 180 ? [seg(O, A, "tri-l", "oa"), seg(O, B, "tri-l", "ob")] : []),
      dot(A, "A"), dot(B, "B"), dot(M, "M"), dot(O, "O", { x: CX, y: CY - 1 }), dot(X, "x", A)];
  }
  if (mode === "dinh-trong") {
    const g = (360 - v.x! - v.y!) / 2, a = 200;
    const A = on(a), C = on(a + v.x!), B = on(a + v.x! + g), D = on(a + v.x! + g + v.y!);
    const E = cross(A, B, C, D);
    return [circle, thick(a, a + v.x!, "x"), thick(a + v.x! + g, a + v.x! + g + v.y!, "y"), seg(A, B, "", "ab"), seg(C, D, "", "cd"),
      dot(A, "A"), dot(B, "B"), dot(C, "C"), dot(D, "D"), dot(E, "E", { x: E.x, y: E.y - 1 })];
  }
  if (mode === "dinh-ngoai") {
    const g = (360 - v.x! - v.y!) / 2, a = 180 - v.y! / 2;
    const A = on(a), C = on(a + v.y!), D = on(a + v.y! + g), B = on(a + v.y! + g + v.x!);
    const E = cross(A, B, C, D);
    // Thu nhỏ để điểm E ngoài đường tròn vẫn nằm trong khung.
    const pts = [A, B, C, D, E, O];
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    const k = Math.min(1, (W - 40) / (Math.max(...xs) - Math.min(...xs)), (H - 40) / (Math.max(...ys) - Math.min(...ys)));
    const mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
    const f = (p: Pt) => ({ x: W / 2 + (p.x - mx) * k, y: H / 2 + (p.y - my) * k });
    const [a2, b2, c2, d2, e2, o2] = pts.map(f) as [Pt, Pt, Pt, Pt, Pt, Pt];
    const r = RS * k;
    return [<circle key="c" cx={o2.x} cy={o2.y} r={r} className="tri-circle" />,
      <path key="x" d={arcPath(a + v.y! + g, a + v.y! + g + v.x!, r, o2)} className="circ-arc" fill="none" />,
      <path key="y" d={arcPath(a, a + v.y!, r, o2)} className="circ-arc" fill="none" />,
      seg(e2, b2, "", "eb"), seg(e2, d2, "", "ed"),
      dot(a2, "A", o2), dot(b2, "B", o2), dot(c2, "C", o2), dot(d2, "D", o2), dot(e2, "E", o2)];
  }
  if (mode === "tiep-tuyen") {
    const k = Math.min((W - 60) / (v.d! + v.R!), (H - 40) / (2 * v.R! + 1e-9), 200);
    const c = { x: 30 + v.R! * k, y: CY }, r = v.R! * k;
    const M = { x: c.x + v.d! * k, y: CY };
    const phi = (Math.acos(v.R! / v.d!) * 180) / Math.PI;
    const A = on(phi, r, c), B = on(-phi, r, c);
    return [<circle key="c" cx={c.x} cy={c.y} r={r} className="tri-circle" />, seg(M, A, "", "ma"), seg(M, B, "", "mb"),
      seg(c, A, "tri-l", "oa"), seg(c, B, "tri-l", "ob"), seg(c, M, "tri-h", "om"), seg(A, B, "tri-m", "ab"),
      dot(c, "O", { x: c.x + 1, y: c.y }), dot(A, "A", c), dot(B, "B", c), dot(M, "M", c)];
  }
  // Tứ giác nội tiếp: chọn bốn cung AB, BC, CD, DA khớp các góc đã tính.
  const A2 = 2 * v.A!, B2 = 2 * v.B!;
  const lo = Math.max(0, A2 + B2 - 360), hi = Math.min(A2, B2);
  const cd = (lo + hi) / 2, bc = A2 - cd, da = B2 - cd;
  const t0 = 200, A = on(t0), B = on(t0 + (360 - bc - cd - da)), C = on(t0 + 360 - cd - da), D = on(t0 + 360 - da);
  return [circle, <polygon key="q" points={[A, B, C, D].map((p) => `${p.x},${p.y}`).join(" ")} className="tri-shape" />,
    dot(A, "A"), dot(B, "B"), dot(C, "C"), dot(D, "D")];
}

function parse(text: string | undefined): number | undefined {
  const clean = (text ?? "").trim().replace(",", ".");
  if (clean === "") return undefined;
  const v = Number(clean);
  return Number.isFinite(v) ? v : Number.NaN;
}

function example(mode: AngleMode): Record<string, string> {
  const shape = ANGLE_SHAPES.find((s) => s.mode === mode)!;
  return Object.fromEntries(shape.fields.map((f) => [f.key, shape.example[f.key] === undefined ? "" : String(shape.example[f.key]).replace(".", ",")]));
}

/** Góc với đường tròn: năm dạng bài lớp 9, mỗi dạng có hình vẽ và lời giải. */
export function CircleAngles() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [mode, setMode] = useState<AngleMode>("chan-cung");
  const [fields, setFields] = useState(() => example("chan-cung"));
  const shape = ANGLE_SHAPES.find((s) => s.mode === mode)!;
  const values: Record<string, number | undefined> = {};
  for (const f of shape.fields) values[f.key] = parse(fields[f.key]);
  const result = solveAngles(mode, values);
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Góc với đường tròn", "Angles and circles")}</h3>
      <div className="chips" role="group" aria-label={tr("Chọn dạng", "Choose a kind")}>
        {ANGLE_SHAPES.map((s) => (
          <button key={s.mode} type="button" aria-pressed={s.mode === mode} onClick={() => { setMode(s.mode); setFields(example(s.mode)); }}>
            {tr(s.vi, s.en)}
          </button>
        ))}
      </div>
      <p className="lecture-note">{tr(...shape.hint)}</p>
      <div className="tri-fields">
        {shape.fields.map((f) => (
          <label key={f.key}><span>{tr(f.vi, f.en)}</span>
            <input inputMode="decimal" value={fields[f.key] ?? ""} onChange={(e) => setFields({ ...fields, [f.key]: e.target.value })} /></label>
        ))}
      </div>
      {!result.ok ? (
        <p className="tri-alert" role="status"><MathText text={result.message} /></p>
      ) : (
        <>
          <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr(`Hình vẽ: ${shape.vi}`, `Figure: ${shape.en}`)}>
            {scene(mode, result.solved.values)}
          </svg>
          <dl className="tri-facts">
            {result.solved.facts.map((f) => <div key={f.key}><dt>{f.label}</dt><dd>{show(f.value)}{f.unit ?? ""}</dd></div>)}
          </dl>
          <h4>{tr("Lời giải từng bước", "Step by step")}</h4>
          <ol className="tri-steps">{result.solved.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
        </>
      )}
    </section>
  );
}
