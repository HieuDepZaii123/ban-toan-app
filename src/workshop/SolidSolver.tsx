import { useId, useMemo, useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { names, SHAPES, solveSolid, type P3, type Solved } from "./solidSolver.ts";
import "./triangleSolver.css";

const W = 380;
const H = 340;
const PAD = 28;
/** Phép chiếu xiên như sách giáo khoa: Ax sang phải, Ay chạy chếch vào trong, Az lên trên. */
const project = (p: P3) => ({ x: p.x + 0.45 * p.y, y: -(p.z + 0.3 * p.y) });
const VIEW: P3 = { x: 0.45, y: -1, z: 0.3 };
const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const mean = (ps: P3[]): P3 => ({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, y: ps.reduce((s, p) => s + p.y, 0) / ps.length, z: ps.reduce((s, p) => s + p.z, 0) / ps.length });

function Figure({ s, highlight, label }: { s: Solved; highlight: string; label: string }) {
  const { built, P } = s;
  const solidNames = Object.keys(built.P);
  const centre = mean(solidNames.map((n) => built.P[n]!));
  const visible = built.faces.map((f) => {
    const pts = f.map((n) => built.P[n]!);
    let n = cross(sub(pts[1]!, pts[0]!), sub(pts[2]!, pts[0]!));
    if (dot(n, sub(mean(pts), centre)) < 0) n = { x: -n.x, y: -n.y, z: -n.z };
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
  const all = Object.values(P);
  const flat = all.map(project);
  const xs = flat.map((p) => p.x), ys = flat.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((W - 2 * PAD) / (x1 - x0 || 1), (H - 2 * PAD) / (y1 - y0 || 1));
  const at = (p: P3) => {
    const q = project(p);
    return { x: PAD + (q.x - x0) * k + (W - 2 * PAD - (x1 - x0) * k) / 2, y: PAD + (q.y - y0) * k + (H - 2 * PAD - (y1 - y0) * k) / 2 };
  };
  const mid = at(centre);
  const seg = (a: string, b: string, cls: string, key: string) => {
    const p = at(P[a]!), q = at(P[b]!);
    return <line key={key} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className={cls} />;
  };
  const marks = highlight ? s.answers.find((a) => a.query === highlight && !("error" in a)) : undefined;
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {marks && "marks" in marks
        ? marks.marks.map((m, i) =>
            m.kind === "plane" ? (
              <polygon key={`p${i}`} points={m.ns.map((n) => `${at(P[n]!).x},${at(P[n]!).y}`).join(" ")} className="solid-plane" />
            ) : null,
          )
        : null}
      {[...edges.values()].map((e) => seg(e.a, e.b, e.seen ? "solid-edge" : "solid-hidden", `${e.a}${e.b}`))}
      {built.inner.map(([a, b]) => seg(a, b, "solid-hidden", `in${a}${b}`))}
      {marks && "marks" in marks
        ? marks.marks.map((m, i) =>
            m.kind === "line" ? seg(m.ns[0]!, m.ns[1]!, "solid-line", `l${i}`) : m.kind === "plane" ? m.ns.map((n, j) => seg(n, m.ns[(j + 1) % m.ns.length]!, "solid-plane-edge", `pe${i}${j}`)) : null,
          )
        : null}
      {Object.entries(P).map(([name, p]) => {
        const q = at(p);
        const dx = q.x - mid.x, dy = q.y - mid.y;
        const d = Math.hypot(dx, dy) || 1;
        const extra = !built.P[name];
        const hot = marks && "marks" in marks && marks.marks.some((m) => m.kind === "point" && m.ns[0] === name);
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

/** Hình chóp, lăng trụ: thể tích, khoảng cách và góc cho bài nâng cao bằng phương pháp tọa độ hóa. */
export function SolidSolver() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [shapeId, setShapeId] = useState(SHAPES[0]!.id);
  const shape = SHAPES.find((x) => x.id === shapeId)!;
  const [mode, setMode] = useState(shape.modes[0]!.id);
  const [values, setValues] = useState<Record<string, string>>({});
  const [unit, setUnit] = useState("a");
  const [aux, setAux] = useState(shape.aux);
  const [queries, setQueries] = useState(shape.questions.join("\n"));
  const [focus, setFocus] = useState(shape.questions[0]!);
  const md = shape.modes.find((m) => m.id === mode) ?? shape.modes[0]!;

  const pick = (next: string) => {
    const sh = SHAPES.find((x) => x.id === next)!;
    setShapeId(next);
    setMode(sh.modes[0]!.id);
    setValues({});
    setAux(sh.aux);
    setQueries(sh.questions.join("\n"));
    setFocus(sh.questions[0]!);
  };
  const result = useMemo(() => solveSolid(shapeId, values, mode, unit, aux, queries), [shapeId, values, mode, unit, aux, queries]);
  const field = (f: { key: string; label: string; kind: string; init: string }) => (
    <label key={`${shapeId}-${mode}-${f.key}`} className="solid-field">
      <span>
        {f.label}
        {f.kind === "deg" ? " (độ)" : ""}
      </span>
      <input inputMode={f.kind === "deg" ? "decimal" : "text"} aria-label={f.label} value={values[f.key] ?? f.init} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
    </label>
  );

  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Hình chóp, lăng trụ", "Pyramids and prisms")}</h3>
      <p className="lecture-note">
        {tr(
          "Chọn hình, nhập dữ kiện theo a, rồi gõ câu hỏi như trong đề: d(A, (SBC)), d(AB, SC), góc(SC, (ABCD)), góc((SBC), (ABCD)). Xưởng hình gắn hệ trục, tính bằng véctơ và đưa kết quả về dạng như a√6/3.",
          "Pick a solid, enter the data in terms of a, then type questions as in the exam: d(A, (SBC)), d(AB, SC), góc(SC, (ABCD)). Answers come out in exact form.",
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
          <input aria-label="a" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="a" />
        </label>
        {shape.fields.map(field)}
        <label className="solid-field">
          <span>{tr("Dữ kiện thêm", "Extra datum")}</span>
          <select aria-label={tr("Dữ kiện thêm", "Extra datum")} value={md.id} onChange={(e) => setMode(e.target.value)}>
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
          <Figure s={result.solved} highlight={focus} label={`${shape.title} ${tr("Đang tô", "Highlighted")}: ${focus}`} />
          <dl className="tri-facts coord-facts">
            {result.solved.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <h4>{tr("Đáp số", "Answers")}</h4>
          <ul className="solid-answers">
            {result.solved.answers.map((an) =>
              "error" in an ? (
                <li key={an.query} className="solid-error">
                  <strong>{an.query}</strong>: <MathText text={an.error} />
                </li>
              ) : (
                <li key={an.query}>
                  <details open={an.query === focus} onToggle={(e) => (e.currentTarget.open ? setFocus(an.query) : undefined)}>
                    <summary>
                      <span>{an.label}</span> <strong>= {an.value}</strong>
                    </summary>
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
          <p className="lecture-note">
            {tr("Điểm trong hình", "Points")}: {names(Object.keys(result.solved.P).join(" ")).join(", ")}
          </p>
        </>
      )}
    </section>
  );
}
