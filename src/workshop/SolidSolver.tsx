import { useEffect, useId, useMemo, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { NOTES, type Mark } from "./solidNotes.ts";
import { readCut, section } from "./solidSection.ts";
import { SHAPES, solveSolid, texA, type P3, type Solved } from "./solidSolver.ts";
import type { Sphere } from "./solidSphere.ts";
import "./triangleSolver.css";

const W = 380;
const H = 340;
const PAD = 30;
const VIEW: P3 = { x: 0.45, y: -1, z: 0.3 };
const PLANE_COLORS = ["#2f7de1", "#d9822b", "#2e9e6b", "#9b59b6", "#c0392b"];
const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const add = (p: P3, q: P3): P3 => ({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z });
const mul = (p: P3, k: number): P3 => ({ x: p.x * k, y: p.y * k, z: p.z * k });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const unit = (u: P3) => mul(u, 1 / (len(u) || 1));
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const mean = (ps: P3[]): P3 => mul(ps.reduce(add, { x: 0, y: 0, z: 0 }), 1 / ps.length);
const planeKey = (ns: string[]) => ns.join("");

type FigMark = { kind: Mark["kind"] | "point"; ns: string[] };
type Focus = { kind: "q"; id: string } | { kind: "h"; i: number } | { kind: "cut" };

/** Mặt phẳng cắt mẫu cho từng hình, dùng điểm phụ có sẵn của hình đó. */
const CUTS: Record<string, string> = { "chop-deu-4": "A, B, M", "chop-deu-3": "M, B, C", "chop-vuong-hcn": "B, C, M", "chop-vuong-tg": "S, M, B", "lang-tru-deu-3": "A, B, M", hop: "A, B, M" };

function Figure({ s, marks, planes, turn, label, extra, ball }: { s: Solved; marks: FigMark[]; planes: string[][]; turn: number; label: string; extra: Record<string, P3>; ball?: Sphere }) {
  const { built } = s;
  const solidNames = [...new Set(built.faces.flat())];
  const pivot = mean(solidNames.map((n) => built.P[n]!));
  const c = Math.cos((turn * Math.PI) / 180), sn = Math.sin((turn * Math.PI) / 180);
  /** Xoay quanh trục đứng qua tâm khối, rồi chiếu xiên như sách giáo khoa. */
  const rot = (p: P3): P3 => {
    const d = sub(p, pivot);
    return { x: pivot.x + d.x * c - d.y * sn, y: pivot.y + d.x * sn + d.y * c, z: p.z };
  };
  const project = (p: P3) => ({ x: p.x + 0.45 * p.y, y: -(p.z + 0.3 * p.y) });
  const R: Record<string, P3> = Object.fromEntries(Object.entries({ ...s.P, ...extra }).map(([n, p]) => [n, rot(p)]));
  const centre = mean(solidNames.map((n) => R[n]!));
  const visible = built.faces.map((f) => {
    const pts = f.map((n) => R[n]!);
    let n = cross(sub(pts[1]!, pts[0]!), sub(pts[2]!, pts[0]!));
    if (dot(n, sub(mean(pts), centre)) < 0) n = mul(n, -1);
    return dot(n, VIEW) > 1e-9;
  });
  const edges = new Map<string, { a: string; b: string; seen: boolean }>();
  built.faces.forEach((f, i) =>
    f.forEach((a, k) => {
      const b = f[(k + 1) % f.length]!;
      const key = [a, b].sort().join("|");
      const e = edges.get(key) ?? { a, b, seen: false };
      e.seen ||= visible[i]!;
      edges.set(key, e);
    }),
  );
  // Khung cố định cho mọi góc xoay để hình không nhảy khi xoay.
  const reach = Math.max(...Object.values(s.P).map((p) => Math.hypot(p.x - pivot.x, p.y - pivot.y)));
  const corners: P3[] = [];
  for (const p of Object.values(s.P)) for (const t of [0, 1, 2, 3, 4, 5, 6, 7]) corners.push({ x: pivot.x + reach * Math.cos((t * Math.PI) / 4), y: pivot.y + reach * Math.sin((t * Math.PI) / 4), z: p.z });
  if (ball) {
    // Mặt cầu có thể lớn hơn khối: nới khung để thấy trọn đường tròn.
    const far = Math.hypot(ball.center.x - pivot.x, ball.center.y - pivot.y) + ball.R;
    for (const z of [ball.center.z - ball.R, ball.center.z, ball.center.z + ball.R]) for (let t = 0; t < 8; t++) corners.push({ x: pivot.x + far * Math.cos((t * Math.PI) / 4), y: pivot.y + far * Math.sin((t * Math.PI) / 4), z });
  }
  const flat = corners.map(project);
  const xs = flat.map((p) => p.x), ys = flat.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((W - 2 * PAD) / (x1 - x0 || 1), (H - 2 * PAD) / (y1 - y0 || 1));
  const at = (p: P3) => {
    const q = project(p);
    return { x: PAD + (q.x - x0) * k + (W - 2 * PAD - (x1 - x0) * k) / 2, y: PAD + (q.y - y0) * k + (H - 2 * PAD - (y1 - y0) * k) / 2 };
  };
  const mid = at(centre);
  const has = (ns: string[]) => ns.every((n) => R[n]);
  const seg = (a: string, b: string, cls: string, key: string) => {
    const p = at(R[a]!), q = at(R[b]!);
    return <line key={key} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className={cls} />;
  };
  const poly = (ns: string[]) => ns.map((n) => `${at(R[n]!).x},${at(R[n]!).y}`).join(" ");
  const size = 0.18 * Math.max(...Object.values(s.P).map((p) => len(sub(p, pivot))));
  const corner = (m: FigMark, key: string) => {
    const [X, V, Y] = m.ns.map((n) => R[n]!);
    if (!X || !V || !Y) return null;
    const u = unit(sub(X, V)), w = unit(sub(Y, V));
    if (m.kind === "right") {
      const pts = [add(V, mul(u, size)), add(add(V, mul(u, size)), mul(w, size)), add(V, mul(w, size))].map(at);
      return <polyline key={key} points={pts.map((p) => `${p.x},${p.y}`).join(" ")} className="solid-right" />;
    }
    const w2 = unit(sub(w, mul(u, dot(w, u))));
    const total = Math.acos(Math.max(-1, Math.min(1, dot(u, w))));
    const arc = Array.from({ length: 13 }, (_, i) => {
      const t = (total * i) / 12;
      return at(add(V, add(mul(u, size * 1.6 * Math.cos(t)), mul(w2, size * 1.6 * Math.sin(t)))));
    });
    const tip = at(add(V, add(mul(u, size * 2.2 * Math.cos(total / 2)), mul(w2, size * 2.2 * Math.sin(total / 2)))));
    return (
      <g key={key}>
        <polyline points={arc.map((p) => `${p.x},${p.y}`).join(" ")} className="solid-angle" />
        <text x={tip.x - 4} y={tip.y + 4} className="solid-angle-name">
          φ
        </text>
      </g>
    );
  };
  const sphere = (() => {
    if (!ball) return null;
    const o = rot(ball.center);
    const q = at(o);
    const ring = Array.from({ length: 49 }, (_, i) => at({ x: o.x + ball.R * Math.cos((i * Math.PI) / 24), y: o.y + ball.R * Math.sin((i * Math.PI) / 24), z: o.z }));
    const top = solidNames.find((n) => n === "S") ?? solidNames[0]!;
    // Phép chiếu xiên làm đường viền mặt cầu hơi dẹt; vẽ đường tròn đủ lớn để mọi đỉnh nằm trên hoặc trong nó.
    const outline = Math.max(ball.R * k, ...solidNames.map((n) => Math.hypot(at(R[n]!).x - q.x, at(R[n]!).y - q.y)));
    const t = at(R[top]!);
    return (
      <g className="solid-sphere">
        <circle cx={q.x} cy={q.y} r={outline} className="solid-sphere-outline" />
        <polyline points={ring.map((p) => `${p.x},${p.y}`).join(" ")} className="solid-sphere-ring" />
        <line x1={q.x} y1={q.y} x2={t.x} y2={t.y} className="solid-sphere-radius" />
        <circle cx={q.x} cy={q.y} r={3.2} className="solid-hot" />
        <text x={q.x + 6} y={q.y - 6} className="tri-name">
          {ball.name}
        </text>
      </g>
    );
  })();
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {sphere}
      {planes.filter(has).map((ns, i) => (
        <polygon key={`a${planeKey(ns)}`} points={poly(ns)} className="solid-note-plane" style={{ fill: PLANE_COLORS[i % PLANE_COLORS.length] }} />
      ))}
      {marks.filter((m) => m.kind === "plane" && has(m.ns)).map((m, i) => (
        <polygon key={`p${i}`} points={poly(m.ns)} className="solid-plane" />
      ))}
      {[...edges.values()].map((e) => seg(e.a, e.b, e.seen ? "solid-edge" : "solid-hidden", `${e.a}${e.b}`))}
      {built.inner.map(([a, b]) => seg(a, b, "solid-hidden", `in${a}${b}`))}
      {marks.filter((m) => m.kind === "plane" && has(m.ns)).flatMap((m, i) => m.ns.map((n, j) => seg(n, m.ns[(j + 1) % m.ns.length]!, "solid-plane-edge", `pe${i}${j}`)))}
      {marks.filter((m) => m.kind === "line" && has(m.ns)).map((m, i) => seg(m.ns[0]!, m.ns[1]!, "solid-line", `l${i}`))}
      {marks.filter((m) => (m.kind === "right" || m.kind === "angle") && has(m.ns)).map((m, i) => corner(m, `c${i}`))}
      {planes.filter(has).map((ns, i) => {
        const q = at(mean(ns.map((n) => R[n]!)));
        return (
          <text key={`t${planeKey(ns)}`} x={q.x} y={q.y} textAnchor="middle" className="solid-plane-name" style={{ fill: PLANE_COLORS[i % PLANE_COLORS.length] }}>
            ({planeKey(ns)})
          </text>
        );
      })}
      {Object.entries(R).map(([name, p]) => {
        const q = at(p);
        const dx = q.x - mid.x, dy = q.y - mid.y;
        const d = Math.hypot(dx, dy) || 1;
        const extra = !built.P[name];
        const hot = marks.some((m) => m.kind === "point" && m.ns[0] === name);
        return (
          <g key={name}>
            <circle cx={q.x} cy={q.y} r={hot ? 5 : 3.2} className={hot ? "solid-hot" : extra ? "coord-extra" : "tri-dot"} />
            <text x={q.x + (dx / d) * 13 - 5} y={q.y + (dy / d) * 13 + 5} className="tri-name">
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Hình chóp, lăng trụ: giả thiết và tác động, mặt phẳng có chú thích, khoảng cách và góc cho bài nâng cao. */
export function SolidSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [shapeId, setShapeId] = useState(SHAPES[0]!.id);
  const shape = SHAPES.find((x) => x.id === shapeId)!;
  const notes = NOTES[shapeId]!;
  const [mode, setMode] = useState(shape.modes[0]!.id);
  const [values, setValues] = useState<Record<string, string>>({});
  const [unitText, setUnit] = useState("a");
  const [aux, setAux] = useState(shape.aux);
  const [queries, setQueries] = useState(shape.questions.join("\n"));
  const [focus, setFocus] = useState<Focus>({ kind: "h", i: 0 });
  const [planesOn, setPlanesOn] = useState<string[]>([]);
  const [turn, setTurn] = useState(0);
  const [spin, setSpin] = useState(false);
  const [ballOn, setBallOn] = useState(false);
  const [cut, setCut] = useState(CUTS[SHAPES[0]!.id] ?? "");
  const md = shape.modes.find((m) => m.id === mode) ?? shape.modes[0]!;

  useEffect(() => {
    if (!spin) return;
    const timer = window.setInterval(() => setTurn((t) => (t >= 180 ? -180 : t + 3)), 60);
    return () => window.clearInterval(timer);
  }, [spin]);

  const pick = (next: string) => {
    const sh = SHAPES.find((x) => x.id === next)!;
    setShapeId(next);
    setMode(sh.modes[0]!.id);
    setValues({});
    setAux(sh.aux);
    setQueries(sh.questions.join("\n"));
    setCut(CUTS[next] ?? "");
    setFocus({ kind: "h", i: 0 });
    setPlanesOn([]);
  };
  const result = useMemo(() => solveSolid(shapeId, values, mode, unitText, aux, queries), [shapeId, values, mode, unitText, aux, queries]);
  const modeNote = notes.modes[md.id];
  const hyps = [...notes.base, ...(modeNote ? [modeNote] : [])];
  let marks: FigMark[] = [];
  let extra: Record<string, P3> = {};
  const symbolic = unitText.trim() === "" || /^a$/i.test(unitText.trim());
  const cutResult = result.ok && cut.trim() ? section(result.solved.built, result.solved.P, readCut(cut), (x) => texA(x, 2, symbolic)) : null;
  if (result.ok) {
    if (focus.kind === "cut") {
      if (cutResult && typeof cutResult !== "string") {
        marks = [{ kind: "plane", ns: cutResult.names }];
        extra = cutResult.points;
      }
    } else if (focus.kind === "h") marks = hyps[focus.i]?.marks ?? [];
    else {
      const an = result.solved.answers.find((a) => a.query === focus.id);
      marks = an && !("error" in an) ? an.marks : [];
      extra = an && !("error" in an) ? (an.extra ?? {}) : {};
    }
  }
  const shownPlanes = notes.planes.filter((p) => planesOn.includes(planeKey(p.ns))).map((p) => p.ns);
  const focusName = focus.kind === "cut" ? tr("thiết diện", "cross-section") : focus.kind === "q" ? focus.id : (hyps[focus.i]?.title.replace(/\\varphi/g, "φ").replace(/\\perp/g, "⊥").replace(/\$|\\/g, "") ?? "");
  const field = (f: { key: string; label: string; kind: string; init: string }) => {
    const value = values[f.key] ?? f.init;
    return (
      <label key={`${shapeId}-${mode}-${f.key}`} className="solid-field">
        <span>
          {f.label}
          {f.kind === "deg" ? " (độ)" : ""}
        </span>
        <input inputMode={f.kind === "deg" ? "decimal" : "text"} aria-label={f.label} value={value} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
        {f.kind === "deg" ? (
          <input
            type="range"
            min={5}
            max={85}
            step={1}
            aria-label={`${f.label}: ${tr("kéo để mô phỏng", "drag to simulate")}`}
            value={Number(value.replace(",", ".")) || 45}
            onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
          />
        ) : null}
      </label>
    );
  };

  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Hình chóp, lăng trụ", "Pyramids and prisms")}</h3>
      <p className="lecture-note">
        {tr(
          "Chọn hình, nhập dữ kiện theo a, rồi gõ câu hỏi như trong đề: d(A, (SBC)), d(AB, SC), góc(SC, (ABCD)), góc((SBC), (ABCD)). Bấm vào một giả thiết để xem nó tác động lên hình thế nào, bật các mặt phẳng để xem chú thích, kéo thanh góc hoặc xoay hình để mô phỏng.",
          "Pick a solid, enter the data in terms of a, then type questions as in the exam. Tap a hypothesis to see what it does to the figure, switch planes on for notes, drag the angle or turn the figure to simulate.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Loại hình", "Solid")}>
        {SHAPES.map((sh) => (
          <button key={sh.id} type="button" aria-pressed={sh.id === shapeId} onClick={() => pick(sh.id)}>
            {sh.name}
          </button>
        ))}
      </div>
      <p className="solid-title">{shape.title}</p>
      <div className="solid-fields">
        <label className="solid-field">
          <span>{tr("Giá trị a", "Value of a")}</span>
          <input aria-label="a" value={unitText} onChange={(e) => setUnit(e.target.value)} placeholder="a" />
        </label>
        {shape.fields.map(field)}
        <label className="solid-field">
          <span>{tr("Dữ kiện thêm", "Extra datum")}</span>
          <select
            aria-label={tr("Dữ kiện thêm", "Extra datum")}
            value={md.id}
            onChange={(e) => {
              setMode(e.target.value);
              setFocus({ kind: "h", i: notes.base.length });
            }}
          >
            {shape.modes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        {field(md.field)}
      </div>
      <label className="solid-area">
        <span>{tr("Điểm phụ (mỗi dòng một điểm)", "Extra points (one per line)")}</span>
        <textarea rows={2} aria-label={tr("Điểm phụ", "Extra points")} value={aux} onChange={(e) => setAux(e.target.value)} placeholder={"M: trung điểm SC\nG: trọng tâm SAB\nH: hình chiếu A lên (SBC)"} />
      </label>
      <label className="solid-area">
        <span>{tr("Câu hỏi (mỗi dòng một câu)", "Questions (one per line)")}</span>
        <textarea rows={4} aria-label={tr("Câu hỏi", "Questions")} value={queries} onChange={(e) => setQueries(e.target.value)} />
      </label>
      {!result.ok ? (
        <p className="tri-alert" role="status">
          <MathText text={result.message} />
        </p>
      ) : (
        <>
          <div className="solid-stage">
            <Figure
              s={result.solved}
              marks={marks}
              extra={extra}
              planes={shownPlanes}
              turn={turn}
              ball={ballOn && typeof result.solved.sphere !== "string" ? result.solved.sphere : undefined}
              label={`${shape.title} ${tr("Đang tô", "Highlighted")}: ${ballOn ? tr("mặt cầu ngoại tiếp", "circumscribed sphere") : focusName}`}
            />
            <div className="solid-turn">
              <label>
                <span>{tr("Xoay hình", "Turn")}</span>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={1}
                  aria-label={tr("Góc xoay hình", "Turn angle")}
                  value={turn}
                  onChange={(e) => {
                    setSpin(false);
                    setTurn(Number(e.target.value));
                  }}
                />
              </label>
              <button type="button" aria-pressed={spin} onClick={() => setSpin(!spin)}>
                {spin ? tr("Dừng xoay", "Stop") : tr("Tự xoay", "Spin")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpin(false);
                  setTurn(0);
                }}
              >
                {tr("Về góc nhìn sách", "Textbook view")}
              </button>
            </div>
          </div>
          <h4>{tr("Giả thiết và tác động", "Hypotheses and their effect")}</h4>
          <ol className="solid-hyps">
            {hyps.map((h, i) => (
              <li key={`${md.id}-${i}`}>
                <button type="button" aria-pressed={focus.kind === "h" && focus.i === i} onClick={() => setFocus({ kind: "h", i })}>
                  <MathText text={h.title} />
                </button>
                {focus.kind === "h" && focus.i === i ? (
                  <ul>
                    {h.effects.map((e, j) => (
                      <li key={j}>
                        <MathText text={e} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
          {result.solved.derived.length ? (
            <details className="solid-derived">
              <summary>
                {tr("Bộ suy luận rút ra thêm", "What the reasoner derives")} ({result.solved.derived.length})
              </summary>
              <ul>
                {result.solved.derived.slice(0, 12).map((t, i) => (
                  <li key={i}>
                    <MathText text={t} />
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          <h4>{tr("Các mặt phẳng", "Planes")}</h4>
          <div className="chips" role="group" aria-label={tr("Bật mặt phẳng trên hình", "Show planes")}>
            {notes.planes.map((p) => {
              const key = planeKey(p.ns);
              const on = planesOn.includes(key);
              return (
                <button key={key} type="button" aria-pressed={on} onClick={() => setPlanesOn(on ? planesOn.filter((x) => x !== key) : [...planesOn, key])}>
                  ({key})
                </button>
              );
            })}
          </div>
          {shownPlanes.length ? (
            <ul className="solid-plane-notes">
              {notes.planes
                .filter((p) => planesOn.includes(planeKey(p.ns)))
                .map((p, i) => (
                  <li key={planeKey(p.ns)}>
                    <span className="solid-swatch" style={{ background: PLANE_COLORS[i % PLANE_COLORS.length] }} />
                    <strong>({planeKey(p.ns)})</strong> <MathText text={p.note} />
                  </li>
                ))}
            </ul>
          ) : null}
          <dl className="tri-facts coord-facts">
            {result.solved.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <h4>{tr("Mặt cầu ngoại tiếp", "Circumscribed sphere")}</h4>
          {typeof result.solved.sphere === "string" ? (
            <p className="lecture-note">
              <MathText text={result.solved.sphere} />
            </p>
          ) : (
            <>
              <button type="button" className="solid-ball-toggle" aria-pressed={ballOn} onClick={() => setBallOn(!ballOn)}>
                {ballOn ? tr("Ẩn mặt cầu trên hình", "Hide the sphere") : tr("Vẽ mặt cầu lên hình", "Draw the sphere")}
              </button>
              <ol className="tri-steps">
                {result.solved.sphere.steps.map((step, i) => (
                  <li key={i}>
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </>
          )}
          <h4>{tr("Thiết diện", "Cross-section")}</h4>
          <label className="solid-field solid-cut">
            <span>{tr("Mặt phẳng cắt qua ba điểm", "Cutting plane through three points")}</span>
            <input
              aria-label={tr("Mặt phẳng cắt", "Cutting plane")}
              value={cut}
              placeholder="A, B, M"
              onChange={(e) => {
                setCut(e.target.value);
                setFocus({ kind: "cut" });
              }}
            />
          </label>
          {cutResult === null ? null : typeof cutResult === "string" ? (
            <p className="tri-alert" role="status">
              <MathText text={cutResult} />
            </p>
          ) : (
            <>
              <button type="button" className="solid-ball-toggle" aria-pressed={focus.kind === "cut"} onClick={() => setFocus(focus.kind === "cut" ? { kind: "h", i: 0 } : { kind: "cut" })}>
                {focus.kind === "cut" ? tr("Ẩn thiết diện trên hình", "Hide the cross-section") : tr("Tô thiết diện lên hình", "Shade the cross-section")}
              </button>
              <ol className="tri-steps">
                {cutResult.steps.map((step, i) => (
                  <li key={i}>
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </>
          )}
          <h4>{tr("Đáp số", "Answers")}</h4>
          <ul className="solid-answers">
            {result.solved.answers.map((an) =>
              "error" in an ? (
                <li key={an.query} className="solid-error">
                  <strong>{an.query}</strong>: <MathText text={an.error} />
                </li>
              ) : (
                <li key={an.query}>
                  <details open={focus.kind === "q" && focus.id === an.query} onToggle={(e) => (e.currentTarget.open ? setFocus({ kind: "q", id: an.query }) : undefined)}>
                    <summary>
                      <span>{an.label}</span> <strong>= {an.value}</strong>
                    </summary>
                    {an.synthetic ? (
                      <>
                        <p className="solid-method">{tr("Lời giải hình học", "Synthetic solution")}</p>
                        <ol className="tri-steps">
                          {an.synthetic.map((step, i) => (
                            <li key={i}>
                              <MathText text={step} />
                            </li>
                          ))}
                        </ol>
                        <p className="solid-method">{tr("Kiểm tra bằng tọa độ", "Check with coordinates")}</p>
                      </>
                    ) : (
                      <p className="solid-method">{tr("Lời giải bằng tọa độ", "Coordinate solution")}</p>
                    )}
                    <ol className="tri-steps">
                      {an.steps.map((step, i) => (
                        <li key={i}>
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                  </details>
                </li>
              ),
            )}
          </ul>
          <h4>{tr("Dựng hình và thể tích", "Setup and volume")}</h4>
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
