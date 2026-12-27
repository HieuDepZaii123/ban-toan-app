import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useCalm, useClock } from "../labs/clock.ts";
import { readParams, writeParams } from "../lib/store.ts";
import { Live } from "../ui/Live.tsx";
import { useLang } from "../ui/useLang.ts";
import { simulations, titleFor, type SimulationId } from "./catalog.ts";
import { experiments } from "./experiments.ts";
import { Dot } from "./Marks.tsx";
import { bounds, context, normalize, settings, type Experiment as Spec, type Frame, type Handle, type Values } from "./model.ts";
import { clay, teal } from "./plot.ts";
import { spaceTitles } from "./space/titles.ts";
import "./simulations.css";

function MovePoint({ handle, change }: { handle: Handle; change: (patch: Values) => void }) {
  const color = handle.alt ? clay : teal;
  const [x, y] = handle.at;
  const active = useRef<number | null>(null);
  function move(event: PointerEvent<SVGGElement>) {
    if (active.current !== event.pointerId) return;
    const svg = event.currentTarget.ownerSVGElement;
    const transform = svg?.getScreenCTM();
    if (!svg || !transform) return;
    const cursor = svg.createSVGPoint();
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    const pos = cursor.matrixTransform(transform.inverse());
    change(handle.move(pos.x, pos.y));
  }
  // Every drag has a labelled keyboard and single-pointer alternative in the controls.
  return <g className="sim-handle" aria-hidden="true"
    onPointerDown={event => {
      if (event.button !== 0 || !event.isPrimary) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      active.current = event.pointerId;
    }}
    onPointerMove={move}
    onPointerUp={() => { active.current = null; }}
    onLostPointerCapture={() => { active.current = null; }}
    onPointerCancel={() => { active.current = null; }}>
    <circle cx={x} cy={y} r="17" fill="transparent" />
    <circle cx={x} cy={y} r="10" stroke={color} strokeWidth="1.5" fill={color} fillOpacity=".12" />
    <Dot at={handle.at} color={color} r={5.7} />
  </g>;
}

function Readings({ frame, pinned }: { frame: Frame; pinned?: Frame }) {
  const previous = useLang() === "vi" ? "Đã ghim" : "Pinned";
  return <dl className="sim-readings">
    {frame.metrics.map(([label, value], i) => <div key={i}>
      <dt>{label}</dt>
      <dd>{value}</dd>
      {pinned && <dd className="sim-was">{previous} · {pinned.metrics[i]?.[1]}</dd>}
    </div>)}
  </dl>;
}

export function ExperimentSession({ id, title, spec }: { id: string; title: string; spec: Spec }) {
  const lang = useLang();
  const l = lang === "vi" ? 0 : 1;
  const uid = useId();
  const key = `sim:${id}`;
  const [values, setValues] = useState(() => {
    const { initial, ranges } = settings(spec);
    return normalize(spec, readParams(key, initial, ranges));
  });
  const [saved, setSaved] = useState<Values>();
  const [play, setPlay] = useState<{ start: number; paused: boolean }>();
  const calm = useCalm();
  const ctx = context(lang, values);
  const { t, f } = ctx;
  const frame = spec.frame(ctx);
  const pinned = saved && spec.frame(context(lang, saved));
  const sweep = spec.sweep;
  const control = spec.controls[sweep]!;
  const { min, max, step } = bounds(control, values);
  if (calm && play && !play.paused) setPlay({ ...play, paused: true });
  const running = !!play && !play.paused && !calm;
  const start = play?.start ?? min;
  const activeValue = useRef(values[sweep]);
  function change(patch: Partial<Values>) {
    setPlay(undefined);
    const next = normalize(spec, { ...values, ...patch });
    setValues(next);
    writeParams(key, next);
  }
  // Keep animation frames local. Only an edit, pause or completed run updates the notebook.
  useClock(running, Math.max(1200, 5500 * (max - start) / Math.max(step, max - min)), false, u => {
    const value = start + step * Math.round(u * (max - start) / step);
    if (activeValue.current === value) return;
    activeValue.current = value;
    setValues(prev => normalize(spec, { ...prev, [sweep]: value }));
  }, () => change({ [sweep]: max }));

  function toggle() {
    if (running) {
      setPlay({ start, paused: true });
      writeParams(key, values);
    } else {
      const from = play?.paused && values[sweep]! < max ? values[sweep]! : min;
      activeValue.current = from;
      setValues(normalize(spec, { ...values, [sweep]: from }));
      setPlay({ start: from, paused: false });
    }
  }
  function stepOnce() {
    change({ [sweep]: values[sweep]! >= max ? min : values[sweep]! + step });
  }
  const summary = (state: Values) => Object.entries(spec.controls).map(([k, item]) =>
    `${item.label[l]} ${item.choices?.[state[k]!]?.[l] ?? f(state[k]!) + (item.unit ?? "")}`).join(" · ");
  const feedback = frame.reached ? t("Đã đạt mục tiêu", "Goal met") : t("Thử thách", "Challenge");
  return <section className="sim-experiment" aria-labelledby={uid} data-experiment={id}>
    <header className="sim-heading">
      <h2 id={uid}>{title}</h2>
      <p>{spec.question[l]}</p>
    </header>
    <div className="sim-grid">
      <div className="sim-measure">
        <figure className="sim-paper">
          <svg className="sim-graph" viewBox="0 0 400 248" role="img" aria-label={frame.description}>
            {frame.art}
            {frame.handles?.map((handle, i) => <MovePoint key={i} handle={handle} change={change}/>)}
          </svg>
          <figcaption>{frame.equation}</figcaption>
        </figure>
        <Readings frame={frame} pinned={pinned}/>
      </div>
      <div className="sim-adjust">
        <div className="sim-actions">
          {calm ? <button type="button" className="sim-primary" onClick={stepOnce} disabled={min === max}>
            {t("Tiến một bước", "Step forward")}
          </button> : <button type="button" className="sim-primary" disabled={min === max} onClick={toggle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={running ? "M3 2h4v12H3zM10 2h4v12h-4z" : "M3 1.5 14 8 3 14.5z"}/>
            </svg>
            {running ? t("Tạm dừng", "Pause") : play?.paused ? t("Tiếp tục", "Resume") : t("Chạy", "Play")}
          </button>}
          {!calm && <button type="button" onClick={stepOnce} disabled={min === max}>{t("Từng bước", "Step")}</button>}
          <button type="button" onClick={() => { change(settings(spec).initial); setSaved(undefined); }}>{t("Đặt lại", "Reset")}</button>
        </div>
        <p className="sim-small">{min === max
          ? t("Thay đổi giá trị đầu tiên để mở lại thanh kéo.", "Adjust the first value to enable this slider.")
          : t(`Tham số chạy · ${control.label[0]}`, `Playback · ${control.label[1]}`)}
          {frame.handles && `. ${t("Có thể kéo điểm trên hình.", "You can drag the plotted point.")}`}
        </p>
        {Object.entries(spec.controls).map(([k, item]) => {
          const range = bounds(item, values);
          const val = values[k]!;
          const text = f(val) + (item.unit ?? "");
          return item.choices ? <fieldset className="sim-choices" key={k}>
            <legend>{item.label[l]}</legend>
            <div>{item.choices.map((option, i) =>
              <button type="button" key={i} aria-pressed={val === i} onClick={() => change({ [k]: i })}>{option[l]}</button>)}</div>
          </fieldset> : <div key={k} className="sim-field">
            <div><label htmlFor={`${uid}-${k}`}>{item.label[l]}</label><b>{text}</b></div>
            <input type="range" id={`${uid}-${k}`} min={range.min} max={range.max} step={range.step}
              disabled={range.min === range.max} value={val} aria-valuetext={text}
              style={{ backgroundSize: `${100 * (val - range.min) / (range.max - range.min || 1)}% 4px` }}
              onChange={e => change({ [k]: e.currentTarget.valueAsNumber })}/>
          </div>;
        })}
        <div className="sim-examples">
          {spec.random && <button type="button" onClick={() => change({ seed: (ctx.seed + 1) >>> 0 })}>{t("Lấy mẫu mới", "Resample")}</button>}
          {spec.examples.map(({ label, values: patch }, i) =>
            <button type="button" key={i} onClick={() => change(patch)}>{label[l]}</button>)}
        </div>
        <div className="sim-pins">
          <button type="button" aria-pressed={!!saved} onClick={() => setSaved(saved ? undefined : values)}>
            {saved ? t("Bỏ ghim", "Unpin") : t("Ghim kết quả", "Pin results")}
          </button>
          {saved && <button type="button" onClick={() => change(saved)}>{t("Dùng lại", "Restore")}</button>}
          <p className="sim-small">{saved ? summary(saved) : t("Ghim một lần thử rồi đổi giá trị để so sánh.", "Pin a trial and change a value to compare.")}</p>
        </div>
      </div>
    </div>
    <div className="sim-notes">
      <div>
        <h3>{t("Đọc kết quả", "What to notice")}</h3>
        <p>{frame.insight}</p>
      </div>
      <div className={`sim-challenge${frame.reached ? " sim-success" : ""}`}>
        <h3>{frame.reached && <span aria-hidden="true">✓ </span>}{feedback}</h3>
        <p>{spec.goal[l]}</p>
        <details><summary>{t("Gợi ý", "Hint")}</summary><p>{spec.hint[l]}</p></details>
      </div>
    </div>
    <Live text={`${frame.description} ${frame.metrics.map(row => row.join(" ")).join(". ")}. ${feedback}.`}/>
  </section>;
}

export function Experiment({ id }: { id: SimulationId }) {
  return <div className="sim-shell"><ExperimentSession key={id} id={id} spec={experiments[id]} title={titleFor(id, useLang())}/></div>;
}

export function SimulationShelf({ id, onSelect, back, space = false, children }: {
  space?: boolean; children?: ReactNode;
  id: SimulationId; onSelect: (id: SimulationId) => void; back?: ReactNode;
}) {
  const l = useLang() === "vi" ? 0 : 1;
  const index = simulations.findIndex(item => item.id === id);
  const count = simulations.length;
  const groups = [...new Set(simulations.map(item => item.group[l]))];
  return <div className="sim-shelf">
    <div className="sim-nav">
      <label><span>{l ? "Simulations" : "Mô phỏng"} · {index + 1}/{count}</span>
        <select aria-label={l ? "Choose a simulation" : "Chọn mô phỏng"} value={id}
          onChange={e => onSelect(e.currentTarget.value as SimulationId)}>
          {groups.map(group => <optgroup label={group} key={group}>
            {simulations.filter(item => item.group[l] === group).map(item =>
              <option key={item.id} value={item.id}>{item.subject[l]} · {space ? spaceTitles[item.id][l] : item.title[l]}</option>)}
          </optgroup>)}
        </select>
      </label>
      <div>
        <button type="button" onClick={() => onSelect(simulations[(index + count - 1) % count]!.id)}
          aria-label={l ? "Previous simulation" : "Mô phỏng trước"}>←</button>
        <button type="button" onClick={() => onSelect(simulations[(index + 1) % count]!.id)}
          aria-label={l ? "Next simulation" : "Mô phỏng tiếp theo"}>→</button>
      </div>
      {back}
    </div>
    {children ?? <Experiment id={id}/>}
  </div>;
}
