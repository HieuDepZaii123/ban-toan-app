import { useContext, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { RouteContext } from "../lib/routeContext.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { SHAPES, parseLength, plain, solveSolid, type Answer, type P3 } from "./solidSolver.ts";
import {
  PITCH_LIMIT,
  add,
  blend,
  dot,
  edgesSeen,
  len,
  lookFrom,
  mean,
  mul,
  parallelSlice,
  screenAxes,
  sub,
  unit,
  visualize,
  type Arg,
  type Corner,
  type Look,
} from "./spaceView.ts";
import "./triangleSolver.css";
import "./spaceView.css";

const W = 360;
const H = 330;
const START: Look = { yaw: 0.6, pitch: 0.36 };
const STEP = (8 * Math.PI) / 180;

const EN: Record<string, [string, string]> = {
  "chop-deu-4": ["Regular square pyramid", "Regular pyramid S.ABCD with square base ABCD of side a and centre O."],
  "chop-deu-3": ["Regular triangular pyramid", "Regular pyramid S.ABC with equilateral base of side a and centre O."],
  "chop-vuong-hcn": ["Pyramid, SA ⊥ rectangular base", "Pyramid S.ABCD, rectangular base ABCD, SA perpendicular to the base."],
  "chop-vuong-tg": ["Pyramid, SA ⊥ right-triangle base", "Pyramid S.ABC, base right-angled at B, SA perpendicular to the base."],
  "lang-tru-deu-3": ["Regular triangular prism", "Regular prism ABC.A'B'C' with equilateral base of side a."],
  hop: ["Cuboid, cube", "Cuboid ABCD.A'B'C'D' (a cube when all three edges are equal)."],
};

const clampPitch = (p: number) => Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, p));
const reduced = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const isAnswer = (a: Answer | { query: string; error: string }): a is Answer => !("error" in a);

/**
 * Nhìn hình không gian: xoay tự do bằng một ngón tay, chụm hai ngón để phóng to, xem từng bước dựng
 * chân đường vuông góc, hình chiếu và giao tuyến, rồi bấm một nút để quay tới hướng nhìn làm góc hoặc
 * độ dài hiện đúng kích thước. Thêm lát cắt song song đáy để thấy vì sao thể tích chóp bằng một phần ba.
 */
export function SpaceView() {
  const lang = useLang();
  const vi = lang !== "en";
  const tr = (a: string, b: string) => (vi ? a : b);
  const id = useId();
  const route = useContext(RouteContext);
  const [shapeId, setShapeId] = useState(SHAPES[0]!.id);
  const shape = SHAPES.find((s) => s.id === shapeId)!;
  const heightMode = shape.modes.find((m) => m.id === "height")!;
  const [hText, setH] = useState(heightMode.field.init);
  const [mode, setMode] = useState<"ask" | "cut" | "own">("ask");
  // Tự dựng hình: dữ kiện, điểm thêm và câu hỏi do người học tự đặt.
  const [ownMode, setOwnMode] = useState(shape.modes[0]!.id);
  const [ownValues, setOwnValues] = useState<Record<string, string>>({});
  const [ownAux, setOwnAux] = useState(shape.aux);
  const [ownQ, setOwnQ] = useState(shape.questions[0]!);
  const [qi, setQi] = useState(0);
  const [step, setStep] = useState(0);
  const [look, setLook] = useState<Look>(START);
  const [zoom, setZoom] = useState(1);
  const [spin, setSpin] = useState(false);
  const [hint, setHint] = useState(false);
  const [cutAt, setCutAt] = useState(40);
  const lookRef = useRef(look);
  useEffect(() => {
    lookRef.current = look;
  }, [look]);
  const anim = useRef(0);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<number | null>(null);

  const hValue = parseLength(hText, 1);
  const result = useMemo(
    () => mode === "own"
      ? solveSolid(shapeId, ownValues, ownMode, "a", ownAux, ownQ)
      : solveSolid(shapeId, { [heightMode.field.key]: hText }, heightMode.id, "a", shape.aux, shape.questions.join("\n")),
    [mode, shapeId, hText, heightMode, shape, ownValues, ownMode, ownAux, ownQ],
  );
  const ownMd = shape.modes.find((m) => m.id === ownMode) ?? shape.modes[0]!;
  const ownErrors = mode === "own" && result.ok ? result.solved.answers.filter((a) => !isAnswer(a)) as { query: string; error: string }[] : [];
  // Tên các điểm người học tự thêm, để luôn hiện nhãn của chúng trên hình.
  const ownNames = mode === "own" ? ownAux.split(/[\n;]+/).map((l) => /^\s*([A-Z]'?)/.exec(l.replace(/[’′`´]/g, "'"))?.[1]).filter((n): n is string => !!n) : [];
  const solved = result.ok ? result.solved : null;
  const answers = solved ? solved.answers.filter(isAnswer) : [];
  const current = answers[Math.min(qi, answers.length - 1)];
  // Tên đỉnh, tâm và cỡ của khối: cố định khi xoay, để hình không nhảy.
  const geo = useMemo(() => {
    if (!result.ok) return { names: [] as string[], centre: { x: 0, y: 0, z: 0 }, size: 1 };
    const { P, built } = result.solved;
    const names = [...new Set(built.faces.flat())];
    const centre = mean(names.map((n) => P[n]!));
    return { names, centre, size: Math.max(...names.map((n) => len(sub(P[n]!, centre)))) };
  }, [result]);
  const solidNames = geo.names;
  const size = geo.size;
  const visual = useMemo(() => {
    if (!result.ok || mode === "cut") return null;
    const list = result.solved.answers.filter(isAnswer);
    const a = list[Math.min(qi, list.length - 1)];
    if (!a) return null;
    return visualize(result.solved.P, a.marks.slice(0, 2) as [Arg, Arg], a.label.startsWith("góc"), a.value, 2 * geo.size);
  }, [result, qi, mode, geo]);
  const last = visual ? visual.steps.length - 1 : 0;
  const shown = Math.min(step, last);
  const slice = solved && mode === "cut" ? parallelSlice(solved.built, cutAt / 100) : null;

  // Xoay tự động và chuyển hướng nhìn mượt; dừng ngay khi người học chạm vào hình.
  useEffect(() => {
    if (!spin) return;
    let frame = 0;
    const tick = () => {
      setLook((l) => ({ ...l, yaw: l.yaw + 0.008 }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spin]);
  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  function turnTo(target: Look) {
    cancelAnimationFrame(anim.current);
    setSpin(false);
    if (reduced() || typeof requestAnimationFrame === "undefined") {
      setLook(target);
      return;
    }
    const from = lookRef.current;
    const t0 = performance.now();
    const run = (now: number) => {
      const s = Math.min(1, (now - t0) / 750);
      setLook(blend(from, target, s));
      if (s < 1) anim.current = requestAnimationFrame(run);
    };
    anim.current = requestAnimationFrame(run);
  }

  function pickShape(next: string) {
    const sh = SHAPES.find((s) => s.id === next)!;
    setShapeId(next);
    setH(sh.modes.find((m) => m.id === "height")!.field.init);
    setQi(0);
    setStep(0);
    setHint(false);
    setOwnMode(sh.modes[0]!.id);
    setOwnValues({});
    setOwnAux(sh.aux);
    setOwnQ(sh.questions[0]!);
  }
  /** Thêm một dòng mẫu, đặt tên điểm mới chưa dùng. */
  function addPoint(kind: "mid" | "centroid" | "foot" | "ratio") {
    const used = new Set([...solidNames, ...ownNames, ...Object.keys(solved?.P ?? {})]);
    const n = ["M", "N", "P", "Q", "K", "E", "F", "G", "H", "J", "L", "T"].find((x) => !used.has(x)) ?? "X";
    const [a, b, c] = solidNames;
    const top = solidNames[solidNames.length - 1]!;
    const face = solved?.built.faces.find((f) => !f.includes(a!)) ?? solidNames.slice(1, 4);
    const line = kind === "mid" ? `${n}: trung điểm ${top}${b}`
      : kind === "centroid" ? `${n}: trọng tâm ${a}${b}${c}`
      : kind === "foot" ? `${n}: hình chiếu ${a} lên (${face.slice(0, 3).join("")})`
      : `${n}: trên ${top}${c}, ${top}${n} = 2${n}${c}`;
    setOwnAux((t) => (t.trim() ? `${t.trimEnd()}\n${line}` : line));
  }

  /* ---------- Chiếu lên màn hình ---------- */
  const { e, r, u } = screenAxes(look);
  const centre = geo.centre;
  const scale = ((Math.min(W, H) / 2 - 30) / (size || 1)) * zoom;
  const at = (p: P3) => {
    const q = sub(p, centre);
    return { x: W / 2 + dot(q, r) * scale, y: H / 2 - dot(q, u) * scale, z: dot(q, e) };
  };
  const pts = (ps: P3[]) => ps.map((p) => at(p)).map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");
  const line = (a: P3, b: P3, cls: string, key: string) => {
    const p = at(a), q = at(b);
    return <line key={key} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className={cls} />;
  };
  const mark = 0.12 * size;
  const rightMark = (c: Corner, key: string) => {
    const a = mul(unit(sub(c.a, c.v)), mark), b = mul(unit(sub(c.b, c.v)), mark);
    return <polyline key={key} points={pts([add(c.v, a), add(add(c.v, a), b), add(c.v, b)])} className="solid-right" />;
  };
  const angleMark = (c: Corner) => {
    const a = unit(sub(c.a, c.v));
    const raw = unit(sub(c.b, c.v));
    const w = unit(sub(raw, mul(a, dot(raw, a))));
    const total = Math.acos(Math.max(-1, Math.min(1, dot(a, raw))));
    const arc = Array.from({ length: 17 }, (_, i) => {
      const t = (total * i) / 16;
      return add(c.v, add(mul(a, 1.7 * mark * Math.cos(t)), mul(w, 1.7 * mark * Math.sin(t))));
    });
    const tip = at(add(c.v, add(mul(a, 2.6 * mark * Math.cos(total / 2)), mul(w, 2.6 * mark * Math.sin(total / 2)))));
    return (
      <g key="angle">
        <polyline points={pts(arc)} className="solid-angle" />
        <text x={tip.x - 4} y={tip.y + 5} className="solid-angle-name">φ</text>
      </g>
    );
  };

  /* ---------- Thao tác chạm ---------- */
  function down(ev: ReactPointerEvent<SVGSVGElement>) {
    cancelAnimationFrame(anim.current);
    setSpin(false);
    ev.currentTarget.setPointerCapture?.(ev.pointerId);
    pointers.current.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    pinch.current = null;
  }
  function move(ev: ReactPointerEvent<SVGSVGElement>) {
    const before = pointers.current.get(ev.pointerId);
    if (!before) return;
    const now = { x: ev.clientX, y: ev.clientY };
    pointers.current.set(ev.pointerId, now);
    if (pointers.current.size === 1) {
      const dx = now.x - before.x, dy = now.y - before.y;
      setLook((l) => ({ yaw: l.yaw - dx * 0.011, pitch: clampPitch(l.pitch + dy * 0.011) }));
    } else if (pointers.current.size === 2) {
      const [p, q] = [...pointers.current.values()];
      const d = Math.hypot(p!.x - q!.x, p!.y - q!.y);
      if (pinch.current) setZoom((z) => Math.max(0.5, Math.min(3, z * (d / pinch.current!))));
      pinch.current = d;
    }
  }
  function up(ev: ReactPointerEvent<SVGSVGElement>) {
    pointers.current.delete(ev.pointerId);
    pinch.current = null;
  }
  function key(ev: KeyboardEvent<SVGSVGElement>) {
    const k = ev.key;
    if (k === "ArrowLeft") setLook((l) => ({ ...l, yaw: l.yaw + STEP }));
    else if (k === "ArrowRight") setLook((l) => ({ ...l, yaw: l.yaw - STEP }));
    else if (k === "ArrowUp") setLook((l) => ({ ...l, pitch: clampPitch(l.pitch + STEP) }));
    else if (k === "ArrowDown") setLook((l) => ({ ...l, pitch: clampPitch(l.pitch - STEP) }));
    else if (k === "+" || k === "=") setZoom((z) => Math.min(3, z * 1.15));
    else if (k === "-") setZoom((z) => Math.max(0.5, z / 1.15));
    else return;
    ev.preventDefault();
    setSpin(false);
  }

  /* ---------- Vẽ ---------- */
  let figure: ReactNode = null;
  if (solved) {
    const { built } = solved;
    const faces = built.faces
      .map((f) => ({ f, z: f.reduce((sum, n) => sum + at(built.P[n]!).z, 0) / f.length }))
      .sort((a, b) => a.z - b.z);
    const edges = edgesSeen(built.P, built.faces, e);
    const segs = visual ? visual.segs.filter((s) => s.step <= shown) : [];
    const rights = visual ? visual.rights.filter((c) => c.step <= shown) : [];
    const planes = visual ? visual.planes.filter((p) => p.step <= shown) : [];
    const angle = visual?.angle && visual.angle.step <= shown ? visual.angle : null;
    // Một điểm mới hiện ra cùng bước với nét đầu tiên đi qua nó.
    const appear = (p: P3) => {
      const near = (q: P3) => len(sub(p, q)) < 1e-6 * Math.max(1, size);
      const all = [...(visual?.segs ?? []).flatMap((s) => [{ p: s.a, s: s.step }, { p: s.b, s: s.step }]), ...(visual?.rights ?? []).map((c) => ({ p: c.v, s: c.step })), ...(visual?.angle ? [{ p: visual.angle.v, s: visual.angle.step }] : [])];
      return Math.min(...all.filter((x) => near(x.p)).map((x) => x.s), 1);
    };
    const labels: { name: string; p: P3; hot: boolean }[] = [
      ...solidNames.map((n) => ({ name: n, p: built.P[n]!, hot: false })),
      ...[...new Set([...(visual ? visual.named : []), ...ownNames])].filter((n) => !solidNames.includes(n) && solved.P[n]).map((n) => ({ name: n, p: solved.P[n]!, hot: false })),
      ...(visual ? Object.entries(visual.points).filter(([, p]) => appear(p) <= shown).map(([name, p]) => ({ name, p, hot: true })) : []),
    ];
    const mid = at(centre);
    // Các điểm chồng lên nhau trên màn hình (như A và B khi nhìn dọc AB) dùng chung một nhãn "A, B".
    const groups: { names: string[]; q: { x: number; y: number }; hot: boolean }[] = [];
    for (const { name, p, hot } of labels) {
      const q = at(p);
      const same = groups.find((g) => Math.hypot(g.q.x - q.x, g.q.y - q.y) < 7);
      if (same) {
        if (!same.names.includes(name)) same.names.push(name);
        same.hot ||= hot;
      } else groups.push({ names: [name], q, hot });
    }
    figure = (
      <>
        {faces.map(({ f }, i) => (
          <polygon key={`f${i}`} points={pts(f.map((n) => built.P[n]!))} className="sv-face" />
        ))}
        {planes.map((p, i) => (
          <polygon key={`p${i}`} points={pts(p.pts)} className="solid-plane" />
        ))}
        {slice && <polygon points={pts(slice.pts)} className="sv-slice" />}
        {edges.map((ed) => line(built.P[ed.a]!, built.P[ed.b]!, ed.seen ? "solid-edge" : "solid-hidden", `${ed.a}-${ed.b}`))}
        {built.inner.map(([a, b]) => line(built.P[a]!, built.P[b]!, "solid-hidden", `in${a}${b}`))}
        {segs.map((s, i) => line(s.a, s.b, `sv-${s.role}`, `s${i}`))}
        {rights.map((c, i) => rightMark(c, `r${i}`))}
        {angle && angleMark(angle)}
        {groups.map(({ names, q, hot }) => {
          const dx = q.x - mid.x, dy = q.y - mid.y;
          const d = Math.hypot(dx, dy) || 1;
          const text = names.join(", ");
          // Nhãn nằm phía ngoài hình; nhãn dài (nhiều điểm trùng nhau khi nhìn dọc) neo theo phía để không đè lên hình.
          const side = dx / d;
          const anchor = side < -0.4 ? "end" : side > 0.4 ? "start" : "middle";
          return (
            <g key={`n${names.join("")}`}>
              <circle cx={q.x} cy={q.y} r={hot ? 4.6 : 3.2} className={hot ? "solid-hot" : "tri-dot"} />
              <text x={q.x + side * 11} y={q.y + (dy / d) * 14 + 5} textAnchor={anchor} className="tri-name">{text}</text>
            </g>
          );
        })}
      </>
    );
  }

  const [nameVi, titleVi] = [shape.name, shape.title];
  const [nameEn, titleEn] = EN[shape.id] ?? [shape.name, shape.title];
  const caption = visual ? (vi ? visual.steps[shown]![0] : visual.steps[shown]![1]) : "";
  const qLabel = (q: string) => (vi ? q : q.replace(/^góc/, "angle"));
  const deg = (x: number) => Math.round(((x * 180) / Math.PI) % 360);
  const sliceRatio = slice ? slice.ratio : 0;

  return (
    <section className="tool-card sv">
      <h3 id={`${id}-t`}>{tr("Nhìn hình không gian", "See space geometry")}</h3>
      <p>{tr("Chọn một khối quen thuộc trong đề THPT, xoay nó bằng tay và xem từng bước dựng hình cho góc, khoảng cách, lát cắt.", "Pick a solid from typical exam problems, turn it by hand, and watch each construction step for angles, distances and slices.")}</p>

      <div className="read-switch sv-shapes" role="group" aria-label={tr("Chọn khối", "Choose a solid")}>
        {SHAPES.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === shapeId} onClick={() => pickShape(s.id)}>
            {vi ? s.name : (EN[s.id]?.[0] ?? s.name)}
          </button>
        ))}
      </div>
      <p className="solid-title">{tr(titleVi, titleEn)}</p>

      {mode !== "own" && <label className="sv-range">
        <span>{tr("Chiều cao", "Height")} h = {Number.isFinite(hValue) ? plain(hValue, 1, true) : hText}</span>
        <input type="range" min={0.3} max={2.5} step={0.05} value={Number.isFinite(hValue) ? hValue : 1}
          aria-valuetext={Number.isFinite(hValue) ? plain(hValue, 1, true) : hText}
          onChange={(ev) => setH(String(Number(ev.target.value)))} />
      </label>}

      <div className="read-switch" role="group" aria-label={tr("Chế độ", "Mode")}>
        <button type="button" aria-pressed={mode === "ask"} onClick={() => setMode("ask")}>{tr("Góc và khoảng cách", "Angles and distances")}</button>
        <button type="button" aria-pressed={mode === "cut"} onClick={() => setMode("cut")}>{tr("Lát cắt và thể tích", "Slices and volume")}</button>
        <button type="button" aria-pressed={mode === "own"} onClick={() => { setMode("own"); setQi(0); setStep(0); setHint(false); }}>{tr("Tự dựng hình", "Build your own")}</button>
      </div>

      {mode === "own" && (
        <div className="sv-own">
          <p>{tr("Đặt dữ kiện theo đề của bạn, thêm điểm và gõ câu hỏi. Độ dài viết theo a, như 2a, a√3 hoặc a√3/2.", "Enter your problem's data, add points and type questions. Write lengths in terms of a, like 2a, a√3 or a√3/2.")}</p>
          <div className="sv-own-fields">
            {shape.fields.map((f) => (
              <label key={f.key} className="sv-range">
                <span>{f.label}</span>
                <input type="text" inputMode="text" value={ownValues[f.key] ?? f.init} onChange={(ev) => setOwnValues((v) => ({ ...v, [f.key]: ev.target.value }))} />
              </label>
            ))}
            <label className="sv-range">
              <span>{tr("Đề cho thêm", "Also given")}</span>
              <select value={ownMd.id} onChange={(ev) => { setOwnMode(ev.target.value); setOwnValues((v) => { const next = { ...v }; delete next[ownMd.field.key]; return next; }); }}>
                {shape.modes.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </label>
            <label className="sv-range">
              <span>{ownMd.field.label}{ownMd.field.kind === "deg" ? " (°)" : ""}</span>
              <input type="text" inputMode={ownMd.field.kind === "deg" ? "decimal" : "text"} value={ownValues[ownMd.field.key] ?? ownMd.field.init} onChange={(ev) => setOwnValues((v) => ({ ...v, [ownMd.field.key]: ev.target.value }))} />
            </label>
          </div>
          <label className="sv-range">
            <span>{tr("Điểm thêm (mỗi dòng một điểm)", "Extra points (one per line)")}</span>
            <textarea rows={3} value={ownAux} onChange={(ev) => setOwnAux(ev.target.value)}
              placeholder={"M: trung điểm SC\nG: trọng tâm SAB\nH: hình chiếu A lên (SBC)\nN: trên SB, SN = 2NB"} />
          </label>
          <div className="solid-turn" role="group" aria-label={tr("Thêm nhanh một điểm", "Quick-add a point")}>
            <button type="button" onClick={() => addPoint("mid")}>+ {tr("trung điểm", "midpoint")}</button>
            <button type="button" onClick={() => addPoint("centroid")}>+ {tr("trọng tâm", "centroid")}</button>
            <button type="button" onClick={() => addPoint("foot")}>+ {tr("hình chiếu", "projection")}</button>
            <button type="button" onClick={() => addPoint("ratio")}>+ {tr("chia đoạn", "divide a segment")}</button>
          </div>
          <label className="sv-range">
            <span>{tr("Câu hỏi của bạn (mỗi dòng một câu)", "Your questions (one per line)")}</span>
            <textarea rows={2} value={ownQ} onChange={(ev) => { setOwnQ(ev.target.value); setStep(0); }}
              placeholder={"d(M, (SAB))\ngóc(SC, (ABCD))\nd(AB, SC)"} />
          </label>
          <div className="solid-turn" role="group" aria-label={tr("Câu hỏi mẫu", "Sample questions")}>
            {shape.questions.slice(0, 4).map((q) => (
              <button key={q} type="button" onClick={() => setOwnQ((t) => (t.trim() ? `${t.trimEnd()}\n${q}` : q))}>+ {qLabel(q)}</button>
            ))}
          </div>
          {ownErrors.map((e) => <p key={e.query} className="solid-error" role="alert"><MathText text={`${e.query}: ${e.error}`} /></p>)}
          {result.ok && result.solved.steps.length > 0 && (
            <details className="sv-own-notes">
              <summary>{tr("Hình bạn vừa dựng", "Your figure")}</summary>
              <ul>{result.solved.steps.map((st, i) => <li key={i}><MathText text={st} /></li>)}</ul>
            </details>
          )}
        </div>
      )}

      {!result.ok && <p className="solid-error" role="alert"><MathText text={result.message} /></p>}

      {mode !== "cut" && answers.length > 0 && (
        <label className="sv-range">
          <span>{tr("Câu hỏi", "Question")}</span>
          <select value={Math.min(qi, answers.length - 1)} onChange={(ev) => { setQi(Number(ev.target.value)); setStep(0); setHint(false); }}>
            {answers.map((a, i) => <option key={a.query} value={i}>{qLabel(a.label)}</option>)}
          </select>
        </label>
      )}

      <div className="sv-stage">
        <svg className="tri-svg sv-svg" viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0}
          aria-label={`${tr(nameVi, nameEn)}. ${tr("Hướng nhìn", "View")} ${deg(look.yaw)}°, ${tr("nghiêng", "tilt")} ${deg(look.pitch)}°. ${caption}`}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
          {figure}
        </svg>
        <p className="sv-tip">{tr("Kéo một ngón để xoay, chụm hai ngón để phóng to. Trên máy tính dùng phím mũi tên và + −.", "Drag with one finger to turn, pinch to zoom. On a computer use the arrow keys and + −.")}</p>
        <div className="solid-turn">
          {visual && (
            <button type="button" onClick={() => { turnTo(lookFrom(visual.view)); setHint(true); setStep(last); }}>
              {visual.kind === "angle" ? tr("Nhìn đúng góc", "True angle view") : tr("Nhìn đúng độ dài", "True length view")}
            </button>
          )}
          {mode === "cut" && <button type="button" onClick={() => turnTo({ yaw: look.yaw, pitch: 0.12 })}>{tr("Nhìn ngang", "Side view")}</button>}
          <button type="button" onClick={() => turnTo({ yaw: look.yaw, pitch: PITCH_LIMIT })}>{tr("Nhìn từ trên", "Top view")}</button>
          <button type="button" onClick={() => { turnTo(START); setZoom(1); setHint(false); }}>{tr("Góc nhìn ban đầu", "Reset view")}</button>
          <button type="button" aria-pressed={spin} onClick={() => setSpin(!spin)}>{tr("Tự xoay", "Auto-rotate")}</button>
          <button type="button" aria-label={tr("Phóng to", "Zoom in")} onClick={() => setZoom((z) => Math.min(3, z * 1.2))}>+</button>
          <button type="button" aria-label={tr("Thu nhỏ", "Zoom out")} onClick={() => setZoom((z) => Math.max(0.5, z / 1.2))}>−</button>
        </div>
      </div>

      {visual && (
        <div className="sv-steps">
          <p className="sv-count">{tr("Bước", "Step")} {shown + 1}/{last + 1}</p>
          <p aria-live="polite" className="sv-caption">{caption}</p>
          {shown === last && current && <p className="sv-value"><strong>{qLabel(current.label)} = {current.value}</strong></p>}
          {hint && <p className="sv-hint">{vi ? visual.viewHint[0] : visual.viewHint[1]}</p>}
          <div className="solid-turn">
            <button type="button" disabled={shown === 0} onClick={() => setStep(shown - 1)}>{tr("Bước trước", "Back")}</button>
            <button type="button" disabled={shown === last} onClick={() => setStep(shown + 1)}>{tr("Bước tiếp", "Next step")}</button>
            <button type="button" disabled={shown === last} onClick={() => setStep(last)}>{tr("Hiện hết", "Show all")}</button>
          </div>
          <ul className="sv-legend" aria-label={tr("Chú thích màu", "Colour key")}>
            <li><span className="sv-key sv-key-given" />{tr("đối tượng trong đề", "objects in the question")}</li>
            <li><span className="sv-key sv-key-perp" />{tr("đường vuông góc", "perpendicular")}</li>
            <li><span className="sv-key sv-key-proj" />{visual.kind === "angle" ? tr("hình chiếu, cạnh thứ hai của góc", "projection, second arm of the angle") : tr("nét dựng thêm", "construction")}</li>
            <li><span className="sv-key sv-key-help" />{tr("kéo dài, giao tuyến", "extension, intersection line")}</li>
          </ul>
          <button type="button" className="sv-link" onClick={() => {
            const url = "/xuong-hinh?khu=bai-tap&cong-cu=chop-lang-tru";
            if (route) route.go(url);
            else window.location.assign(url);
          }}>{tr("Xem lời giải bằng tọa độ trong Hình chóp, lăng trụ", "See the coordinate solution in Pyramids and prisms")}</button>
        </div>
      )}

      {mode === "cut" && solved && slice && (
        <div className="sv-steps">
          <label className="sv-range">
            <span>{tr("Độ cao lát cắt", "Slice height")}: {cutAt}% h</span>
            <input type="range" min={0} max={100} step={1} value={cutAt} onChange={(ev) => setCutAt(Number(ev.target.value))} />
          </label>
          <p aria-live="polite">
            {slice.pyramid
              ? tr(
                  `Lát cắt song song đáy đồng dạng với đáy, tỉ số k = ${String(+(1 - cutAt / 100).toFixed(2)).replace(".", ",")}. Diện tích lát cắt bằng k² = ${String(+sliceRatio.toFixed(4)).replace(".", ",")} lần đáy, tức ${plain(sliceRatio * solved.built.baseArea, 2, true)}.`,
                  `A slice parallel to the base is similar to it with ratio k = ${+(1 - cutAt / 100).toFixed(2)}. Its area is k² = ${+sliceRatio.toFixed(4)} times the base, ${plain(sliceRatio * solved.built.baseArea, 2, true)}.`,
                )
              : tr(
                  `Mọi lát cắt song song đáy của lăng trụ đều bằng đáy: diện tích luôn là ${plain(solved.built.baseArea, 2, true)}.`,
                  `Every slice of a prism parallel to its base equals the base: the area is always ${plain(solved.built.baseArea, 2, true)}.`,
                )}
          </p>
          <SliceChart pyramid={slice.pyramid} at={cutAt / 100} label={tr("Diện tích lát cắt theo độ cao", "Slice area against height")} />
          <p>
            <MathText text={slice.pyramid
              ? tr("Xếp chồng các lát mỏng thì được thể tích. Với $B$ là diện tích đáy: $V = \\int_0^h S(z)\\,dz = Bh\\int_0^1 (1-t)^2\\,dt = \\frac{1}{3}Bh$. Kéo lát cắt lên tới đỉnh thì phần tô dưới đường cong chiếm đúng một phần ba hình chữ nhật.", "Stack thin slices to get the volume. With base area $B$: $V = \\int_0^h S(z)\\,dz = Bh\\int_0^1 (1-t)^2\\,dt = \\frac{1}{3}Bh$. Drag the slice up to the apex and the shaded region fills exactly a third of the rectangle.")
              : tr("Xếp chồng các lát bằng nhau: $V = \\int_0^h B\\,dz = Bh$, với $B$ là diện tích đáy.", "Stack equal slices: $V = \\int_0^h B\\,dz = Bh$, where $B$ is the base area.")} />
          </p>
        </div>
      )}
    </section>
  );
}

/** Đồ thị nhỏ S(t)/B theo t, tô phần đã cắt qua để thấy diện tích dưới đường cong. */
function SliceChart({ pyramid, at, label }: { pyramid: boolean; at: number; label: string }) {
  const w = 240, h = 120, pad = 22;
  const X = (t: number) => pad + t * (w - 2 * pad);
  const Y = (v: number) => h - pad - v * (h - 2 * pad);
  const f = (t: number) => (pyramid ? (1 - t) ** 2 : 1);
  const curve = Array.from({ length: 41 }, (_, i) => i / 40).map((t) => `${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`).join(" ");
  const fill = [`${X(0)},${Y(0)}`, ...Array.from({ length: 41 }, (_, i) => (i / 40) * at).map((t) => `${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`), `${X(at)},${Y(0)}`].join(" ");
  return (
    <svg className="sv-chart" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      <rect x={X(0)} y={Y(1)} width={X(1) - X(0)} height={Y(0) - Y(1)} className="sv-chart-box" />
      <polygon points={fill} className="sv-chart-fill" />
      <polyline points={curve} className="sv-chart-curve" />
      <line x1={X(at)} y1={Y(0)} x2={X(at)} y2={Y(1)} className="sv-chart-now" />
      <text x={X(0)} y={h - 6} className="sv-chart-text">0</text>
      <text x={X(1) - 6} y={h - 6} className="sv-chart-text">h</text>
      <text x={4} y={Y(1) + 4} className="sv-chart-text">B</text>
    </svg>
  );
}
