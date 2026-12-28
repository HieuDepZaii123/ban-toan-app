import { type ReactNode, useId, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { ROUND_KINDS, solveRound, type RoundKind, type RoundSolved } from "./roundSolver.ts";
import "./triangleSolver.css";

const W = 340;
const H = 320;
const PAD = 26;
/** Độ dẹt của elip khi vẽ đường tròn nằm ngang, như hình trong sách. */
const FLAT = 0.3;

function Figure({ s, label }: { s: RoundSolved; label: string }) {
  const { kind, r, h } = s;
  // Khung: rộng 2r, cao h (nón, trụ) hoặc 2R (cầu), cộng phần elip.
  const top = kind === "cau" ? r : h + FLAT * r;
  const bottom = kind === "cau" ? -r : -FLAT * r;
  const k = Math.min((W - 2 * PAD) / (2 * r), (H - 2 * PAD) / (top - bottom));
  const at = (x: number, y: number) => ({ x: W / 2 + x * k, y: PAD + (top - y) * k + (H - 2 * PAD - (top - bottom) * k) / 2 });
  /** Điểm trên mặt phẳng ngang ở cao độ y; z dương là phía người xem. */
  const flat = (x: number, z: number, y: number) => at(x, y - FLAT * z);
  const arc = (y: number, rad: number, front: boolean) =>
    Array.from({ length: 25 }, (_, i) => {
      const t = (Math.PI * i) / 24;
      return flat(rad * Math.cos(t), (front ? 1 : -1) * rad * Math.sin(t), y);
    })
      .map((p) => `${p.x},${p.y}`)
      .join(" ");
  const ellipse = (y: number, rad: number, key: string, hidden = true) => (
    <g key={key}>
      <polyline points={arc(y, rad, true)} className="solid-edge round-curve" />
      <polyline points={arc(y, rad, false)} className={hidden ? "solid-hidden round-curve" : "solid-edge round-curve"} />
    </g>
  );
  const seg = (a: { x: number; y: number }, b: { x: number; y: number }, cls: string, key: string) => <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={cls} />;
  const name = (p: { x: number; y: number }, text: string, dx = 6, dy = -6) => (
    <g key={`n${text}`}>
      <circle cx={p.x} cy={p.y} r={3} className="tri-dot" />
      <text x={p.x + dx} y={p.y + dy} className="tri-name">
        {text}
      </text>
    </g>
  );
  const poly = (pts: { x: number; y: number }[], cls: string, key: string) => <polygon key={key} points={pts.map((p) => `${p.x},${p.y}`).join(" ")} className={cls} />;
  const items: ReactNode[] = [];
  const cut = s.chord !== undefined && s.offset !== undefined;
  if (kind === "non") {
    const S = at(0, h), O = at(0, 0), A = at(-r, 0), B = at(r, 0);
    if (cut) {
      const M = flat(-s.chord!, s.offset!, 0), N = flat(s.chord!, s.offset!, 0), K = flat(0, s.offset!, 0);
      items.push(poly([S, M, N], "solid-plane", "cut"), seg(M, N, "solid-line", "mn"), seg(S, K, "solid-line", "sk"), seg(O, K, "solid-hidden", "ok"), name(M, "M", -14, 14), name(N, "N", 4, 14), name(K, "K", 4, 14));
    } else items.push(poly([S, A, B], "solid-plane", "axial"));
    items.push(ellipse(0, r, "base"), seg(S, A, "solid-edge", "sa"), seg(S, B, "solid-edge", "sb"), seg(S, O, "solid-hidden", "so"), seg(A, B, "solid-hidden", "ab"), name(S, "S"), name(O, "O", 6, -4), name(A, "A", -14, 4), name(B, "B", 6, 4));
  } else if (kind === "tru") {
    const O = at(0, 0), O2 = at(0, h), A = at(-r, 0), B = at(r, 0), A2 = at(-r, h), B2 = at(r, h);
    if (cut) {
      const M = flat(-s.chord!, s.offset!, 0), N = flat(s.chord!, s.offset!, 0), M2 = flat(-s.chord!, s.offset!, h), N2 = flat(s.chord!, s.offset!, h);
      items.push(poly([M, N, N2, M2], "solid-plane", "cut"), seg(M, N, "solid-line", "mn"), seg(M2, N2, "solid-line", "mn2"), name(M, "M", -14, 14), name(N, "N", 4, 14));
    } else items.push(poly([A, B, B2, A2], "solid-plane", "axial"));
    items.push(ellipse(0, r, "base"), ellipse(h, r, "top", false), seg(A, A2, "solid-edge", "l"), seg(B, B2, "solid-edge", "r"), seg(O, O2, "solid-hidden", "axis"), name(O, "O", 6, -4), name(O2, "O'", 6, -4));
  } else {
    const O = at(0, 0);
    items.push(<circle key="ball" cx={O.x} cy={O.y} r={r * k} className="solid-sphere-outline" />, ellipse(0, r, "eq"), name(O, "O"));
    if (cut) {
      const Hc = at(0, s.offset!), M = at(s.chord!, s.offset!);
      items.push(ellipse(s.offset!, s.chord!, "cut", false), seg(O, Hc, "solid-line", "oh"), seg(Hc, M, "solid-line", "hm"), seg(O, M, "solid-sphere-radius", "om"), name(Hc, "H"), name(M, "M", 6, 4));
    }
  }
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {items}
    </svg>
  );
}

/** Bài tập nón, trụ, cầu: dữ kiện kiểu đề thi, thiết diện, lời giải từng bước. */
export function RoundSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [kind, setKind] = useState<RoundKind>("non");
  const def = ROUND_KINDS.find((k) => k.id === kind)!;
  const [mode, setMode] = useState(def.modes[0]!.id);
  const [values, setValues] = useState<Record<string, string>>({});
  const [unit, setUnit] = useState("a");
  const [cutOn, setCut] = useState(false);
  const md = def.modes.find((m) => m.id === mode) ?? def.modes[0]!;
  const result = solveRound(kind, md.id, values, unit, cutOn);
  const pick = (next: RoundKind) => {
    setKind(next);
    setMode(ROUND_KINDS.find((k) => k.id === next)!.modes[0]!.id);
    setValues({});
    setCut(false);
  };
  const field = (f: { key: string; label: string; kind: string; init: string }) => (
    <label key={`${kind}-${md.id}-${f.key}`} className="solid-field">
      <span>
        {f.label}
        {f.kind === "deg" ? " (độ)" : ""}
      </span>
      <input aria-label={f.label} value={values[f.key] ?? f.init} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
    </label>
  );
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Nón, trụ, cầu", "Cones, cylinders, spheres")}</h3>
      <p className="lecture-note">
        {tr(
          "Chọn khối và kiểu dữ kiện như trong đề, nhập theo a (hoặc bằng số). Bật thiết diện để xem mặt phẳng cắt khối và cách tính diện tích của nó.",
          "Pick a solid and the kind of data the problem gives, in terms of a or as numbers. Switch on a cross-section to see the cutting plane and how its area is found.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Loại khối", "Solid")}>
        {ROUND_KINDS.map((k) => (
          <button key={k.id} type="button" aria-pressed={k.id === kind} onClick={() => pick(k.id)}>
            {k.name}
          </button>
        ))}
      </div>
      <p className="solid-title">{def.title}</p>
      <div className="solid-fields">
        <label className="solid-field">
          <span>{tr("Giá trị a", "Value of a")}</span>
          <input aria-label="a" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="a" />
        </label>
        <label className="solid-field">
          <span>{tr("Dữ kiện", "Given")}</span>
          <select aria-label={tr("Dữ kiện", "Given")} value={md.id} onChange={(e) => setMode(e.target.value)}>
            {def.modes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        {md.fields.map(field)}
      </div>
      {def.cut ? (
        <div className="solid-fields">
          <label className="solid-check">
            <input type="checkbox" checked={cutOn} onChange={(e) => setCut(e.target.checked)} /> {def.cutLabel}
          </label>
          {cutOn ? field(def.cut) : null}
        </div>
      ) : null}
      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : (
        <>
          <Figure s={result.solved} label={`${def.title}${cutOn ? ` ${def.cutLabel}` : ""}`} />
          <dl className="tri-facts coord-facts">
            {result.solved.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <h4>{tr("Lời giải", "Solution")}</h4>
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
