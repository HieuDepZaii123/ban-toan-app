import { useId, useMemo, useState, type ReactNode } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { AREA_PRESETS, peval, ptex, region, type P } from "./integralGeometry.ts";
import "./triangleSolver.css";

const W = 380;
const H = 320;
const PAD = 18;

function Plot({ f, g, a, b, spin, label }: { f: P; g: P; a: number; b: number; spin: boolean; label: string }) {
  const span = b - a;
  const x0 = Math.min(a - 0.35 * span, 0), x1 = Math.max(b + 0.35 * span, 0);
  const N = 160;
  const xs = Array.from({ length: N + 1 }, (_, i) => x0 + ((x1 - x0) * i) / N);
  const inside = Array.from({ length: N + 1 }, (_, i) => a + (span * i) / N);
  const ys = [0, ...inside.flatMap((x) => [peval(f, x), peval(g, x)])];
  if (spin) ys.push(...ys.map((y) => -y));
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  const pad = Math.max(0.5, 0.25 * (y1 - y0));
  [y0, y1] = [y0 - pad, y1 + pad];
  const kx = (W - 2 * PAD) / (x1 - x0), ky = (H - 2 * PAD) / (y1 - y0);
  const X = (x: number) => PAD + (x - x0) * kx;
  const Y = (y: number) => H - PAD - (y - y0) * ky;
  // Ngoài khung thì cắt bằng clipPath, không ép phẳng đường cong.
  const clampY = (y: number) => Math.max(y0 - 4 * (y1 - y0), Math.min(y1 + 4 * (y1 - y0), y));
  const path = (p: P) => xs.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(clampY(peval(p, x))).toFixed(1)}`).join("");
  const shade = (sign: 1 | -1) =>
    [...inside.map((x) => `${X(x)},${Y(sign * peval(f, x))}`), ...[...inside].reverse().map((x) => `${X(x)},${Y(sign * peval(g, x))}`)].join(" ");
  const step = [0.5, 1, 2, 5, 10, 20].find((s) => (x1 - x0) / s <= 14) ?? 50;
  const grid: ReactNode[] = [];
  for (let t = Math.ceil(x0 / step) * step; t <= x1; t += step) grid.push(<line key={`gx${t}`} x1={X(t)} y1={Y(y0)} x2={X(t)} y2={Y(y1)} className="eq-grid" />);
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <defs>
        <clipPath id="int-clip">
          <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} />
        </clipPath>
      </defs>
      {grid}
      <line x1={X(x0)} y1={Y(0)} x2={X(x1)} y2={Y(0)} className="coord-axis" />
      <line x1={X(0)} y1={Y(y0)} x2={X(0)} y2={Y(y1)} className="coord-axis" />
      <text x={X(x1) - 10} y={Y(0) + 14} className="coord-tick">x</text>
      <text x={X(0) + 6} y={Y(y1) + 12} className="coord-tick">y</text>
      {spin ? <polygon points={shade(-1)} className="int-mirror" /> : null}
      <polygon points={shade(1)} className="int-region" />
      <g clipPath="url(#int-clip)">
        <path d={path(f)} className="eq-curve" style={{ stroke: "#2f7de1" }} />
        <path d={path(g)} className="eq-curve" style={{ stroke: "#d9822b" }} />
      </g>
      {[a, b].map((x, i) => (
        <g key={i}>
          <line x1={X(x)} y1={Y(y0)} x2={X(x)} y2={Y(y1)} className="int-bound" />
          <text x={X(x) + 4} y={H - 4} className="coord-tick">
            x = {String(Math.round(x * 100) / 100).replace(".", ",").replace("-", "−")}
          </text>
        </g>
      ))}
    </svg>
  );
}

const plainP = (p: P) => ptex(p).replace(/\^\{(\d+)\}/g, "^$1").replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2");

/** Diện tích hình phẳng và thể tích khối tròn xoay quanh Ox bằng tích phân. */
export function IntegralArea() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const first = AREA_PRESETS[0]!;
  const [f, setF] = useState(first.f);
  const [g, setG] = useState(first.g);
  const [a, setA] = useState(first.a);
  const [b, setB] = useState(first.b);
  const [spin, setSpin] = useState(false);
  const r = useMemo(() => region(f, g, a, b), [f, g, a, b]);
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Diện tích, thể tích bằng tích phân", "Area and volume by integrals")}</h3>
      <p className="lecture-note">
        {tr(
          "Nhập hai đồ thị đa thức y = f(x), y = g(x) (để g = 0 nếu là trục hoành). Bỏ trống hai cận thì Xưởng hình lấy hai giao điểm ngoài cùng. Kết quả gồm diện tích hình phẳng và thể tích khối tròn xoay khi quay hình quanh trục Ox.",
          "Enter two polynomial graphs (g = 0 for the x-axis). Leave the bounds empty to use the outermost intersections. You get the area and the volume of revolution about the x-axis.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {AREA_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setF(p.f);
              setG(p.g);
              setA(p.a);
              setB(p.b);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="solid-fields">
        <label className="solid-field">
          <span>y = f(x)</span>
          <input aria-label="f(x)" value={f} onChange={(e) => setF(e.target.value)} />
        </label>
        <label className="solid-field">
          <span>y = g(x)</span>
          <input aria-label="g(x)" value={g} onChange={(e) => setG(e.target.value)} />
        </label>
        <label className="solid-field">
          <span>{tr("Từ x = (để trống: tự tìm)", "From x = (blank: auto)")}</span>
          <input aria-label={tr("Cận dưới", "Lower bound")} value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label className="solid-field">
          <span>{tr("Đến x =", "To x =")}</span>
          <input aria-label={tr("Cận trên", "Upper bound")} value={b} onChange={(e) => setB(e.target.value)} />
        </label>
      </div>
      {typeof r === "string" ? (
        <p className="tri-alert" role="status">
          <MathText text={r} />
        </p>
      ) : (
        <>
          <div className="solid-stage">
            <Plot f={r.f} g={r.g} a={r.a} b={r.b} spin={spin} label={`${tr("Hình phẳng giữa", "Region between")} y = ${plainP(r.f)}, y = ${plainP(r.g)}`} />
            <button type="button" className="solid-ball-toggle" aria-pressed={spin} onClick={() => setSpin(!spin)}>
              {spin ? tr("Ẩn hình đối xứng qua Ox", "Hide the mirror image") : tr("Xem mặt cắt khối tròn xoay", "Show the solid's cross-section")}
            </button>
          </div>
          <dl className="tri-facts coord-facts">
            <div>
              <dt>{tr("Diện tích hình phẳng", "Area")}</dt>
              <dd>{r.areaText}</dd>
            </div>
            <div>
              <dt>{tr("Thể tích khi quay quanh Ox", "Volume about the x-axis")}</dt>
              <dd>{r.volumeText}</dd>
            </div>
          </dl>
          <h4>{tr("Diện tích", "Area")}</h4>
          <ol className="tri-steps">
            {r.steps.map((s, i) => (
              <li key={i}>
                <MathText text={s} />
              </li>
            ))}
          </ol>
          <h4>{tr("Thể tích khối tròn xoay", "Volume of revolution")}</h4>
          <ol className="tri-steps">
            {r.volumeSteps.map((s, i) => (
              <li key={i}>
                <MathText text={s} />
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
