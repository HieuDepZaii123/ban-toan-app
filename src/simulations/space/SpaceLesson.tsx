import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useCalm, useClock } from "../../labs/clock.ts";
import { readParams, writeParams } from "../../lib/store.ts";
import { toTex } from "../../lib/tex.ts";
import { MathText } from "../../ui/MathText.tsx";
import { useLang } from "../../ui/useLang.ts";
import type { SimulationId } from "../catalog.ts";
import { spaceTitles } from "./titles.ts";
import { axes, checkAnswer, format, type Shape, type Task } from "./model.ts";
import { makeFrame } from "./frame.ts";
import type { mountScene } from "./scene.ts";
import "./space.css";

type Viewer = ReturnType<typeof mountScene>;

function Viewport({ shapes, title }: { shapes: Shape[]; title: string }) {
  const en = useLang() === "en";
  const calm = useCalm();
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<Viewer | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [svg, setSvg] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);
  const [spin, setSpin] = useState(false);
  const hintId = useId();
  useEffect(() => {
    let live = true;
    import("./scene.ts")
      .then(({ mountScene }) => {
        if (!live || !host.current) return;
        view.current = mountScene(
          host.current,
          () => {
            setStatus("loading");
            setSpin(false);
            setSvg(true);
          },
          svg,
        );
        setStatus("ready");
      })
      .catch(() => {
        if (live) setStatus("failed");
      });
    return () => {
      live = false;
      view.current?.dispose();
      view.current = null;
    };
  }, [svg, attempt]);
  useEffect(() => {
    if (status === "ready") view.current?.setModel(shapes);
  }, [shapes, status, svg]);
  useEffect(() => {
    if (!spin || calm) return;
    let previous = performance.now();
    let timer = 0;
    const rotate = (now: number) => {
      view.current?.orbit(Math.min(now - previous, 64) * 0.00042, 0);
      previous = now;
      timer = requestAnimationFrame(rotate);
    };
    timer = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(timer);
  }, [spin, calm]);
  const reset = () => {
    setSpin(false);
    view.current?.reset();
  };
  return (
    <div className="space-view">
      <div
        className="space-plot"
        tabIndex={0}
        role="group"
        aria-label={title}
        aria-describedby={hintId}
        onKeyDown={(e) => {
          if (e.key === "Home") {
            e.preventDefault();
            reset();
            return;
          }
          const x =
            Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft");
          const y = Number(e.key === "ArrowUp") - Number(e.key === "ArrowDown");
          if (!x && !y) return;
          e.preventDefault();
          setSpin(false);
          view.current?.orbit(x * 0.18, y * 0.18);
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || status !== "ready") return;
          setSpin(false);
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          const prev = drag.current;
          if (prev?.id !== e.pointerId) return;
          view.current?.orbit(
            (prev.x - e.clientX) * 0.012,
            (e.clientY - prev.y) * 0.012,
          );
          prev.x = e.clientX;
          prev.y = e.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div ref={host} className="space-canvas" aria-hidden="true" />
        {status === "loading" && (
          <span role="status">{en ? "Loading model…" : "Đang dựng hình…"}</span>
        )}
        {status === "failed" && (
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setAttempt((n) => n + 1);
            }}
          >
            {en ? "Retry loading model" : "Tải lại mô hình"}
          </button>
        )}
      </div>
      <div className="space-tools">
        <button
          type="button"
          aria-label={en ? "Zoom out" : "Thu nhỏ"}
          onClick={() => view.current?.zoom(1 / 1.2)}
        >
          −
        </button>
        <button
          type="button"
          aria-label={en ? "Zoom in" : "Phóng to"}
          onClick={() => view.current?.zoom(1.2)}
        >
          +
        </button>
        {!calm && (
          <button
            type="button"
            aria-pressed={spin}
            onClick={() => setSpin(!spin)}
          >
            {spin ? (en ? "Pause" : "Dừng xoay") : en ? "Spin" : "Tự xoay"}
          </button>
        )}
        <button type="button" onClick={reset}>
          {en ? "Reset view" : "Góc nhìn gốc"}
        </button>
      </div>
      <p id={hintId} className="space-tip">
        {en
          ? "Drag or use the arrow keys to rotate."
          : "Kéo hình hoặc dùng phím mũi tên để xoay."}
      </p>
    </div>
  );
}

function Question({
  item,
  n,
  solved,
  onSolve,
  signed,
}: {
  signed: boolean;
  item: Task;
  n: number;
  solved: boolean;
  onSolve: () => void;
}) {
  const lang = useLang();
  const en = lang === "en";
  const [input, setInput] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<"empty" | "retry" | null>(null);
  const [tried, setTried] = useState(false);
  const uid = useId();
  const answer = format(item.answer, lang);
  return (
    <form
      className="space-task"
      data-done={solved}
      aria-labelledby={uid}
      onSubmit={(event) => {
        event.preventDefault();
        if (solved) return;
        if (!input.trim()) {
          setError("empty");
          return;
        }
        setTried(true);
        if (!checkAnswer(input, item.answer)) {
          setError("retry");
          return;
        }
        setError(null);
        onSolve();
      }}
    >
      <h4 id={uid}>
        {en ? "Problem" : "Bài"} {n}
      </h4>
      <label htmlFor={uid + "-answer"}>
        <MathText text={item.prompt} />
      </label>
      <div className="space-entry">
        {signed && !solved && (
          <button
            type="button"
            aria-label={en ? "Change sign" : "Đổi dấu"}
            onClick={() => {
              field.current?.focus();
              setInput((value) =>
                value.startsWith("-") ? value.slice(1) : "-" + value,
              );
              setError(null);
            }}
          >
            ±
          </button>
        )}
        <input
          ref={field}
          id={uid + "-answer"}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={en ? "Answer" : "Đáp số"}
          value={solved ? answer : input}
          readOnly={solved}
          aria-invalid={!!error}
          aria-describedby={uid + "-result"}
          onChange={(e) => {
            setInput(e.currentTarget.value.replace("−", "-"));
            setError(null);
          }}
        />
        <button className="sim-primary" type="submit" disabled={solved}>
          {solved ? (en ? "Solved" : "Đã giải") : en ? "Check" : "Kiểm tra"}
        </button>
      </div>
      <div id={uid + "-result"} role="status">
        {solved
          ? en
            ? "Correct!"
            : "Chính xác!"
          : error === "empty"
            ? en
              ? "Enter an answer."
              : "Hãy nhập đáp số."
            : error === "retry"
              ? en
                ? "Try again or open the hint."
                : "Thử lại hoặc mở gợi ý nhé."
              : null}
      </div>
      {!solved && (
        <details>
          <summary>{en ? "Hint" : "Gợi ý"}</summary>
          <MathText text={item.hint} />
        </details>
      )}
      {(solved || tried) && (
        <details open={solved}>
          <summary>{en ? "Worked answer" : "Lời giải"}</summary>
          <p>
            <MathText text={item.hint} />
          </p>
          <p>
            <MathText text={toTex(item.work)} />
          </p>
          <strong>
            {en ? "Answer" : "Đáp số"} {answer}
          </strong>
        </details>
      )}
    </form>
  );
}

export default function SpaceLesson({ id }: { id: SimulationId }) {
  const lang = useLang();
  const en = lang === "en";
  const [x, y] = axes[id];
  const title = spaceTitles[id][en ? 1 : 0];
  const key = "sim3d:" + id;
  const [state, setState] = useState(() => {
    const saved = readParams(
      key,
      { a: x[4], b: y[4], done: 0 },
      { a: [x[2], x[3], 1], b: [y[2], y[3], 1], done: [0, 3, 1] },
    );
    return { a: saved.a!, b: saved.b!, done: saved.done! };
  });
  const { a, b, done } = state;
  const frame = useMemo(() => makeFrame(id, a, b, lang), [id, a, b, lang]);
  // A demonstration is transient. Keep the saved values, drafts and score untouched.
  const calm = useCalm();
  const [sample, setSample] = useState<number | null>(null);
  const active = sample !== null && !calm;
  useClock(
    active,
    Math.min(12000, 850 * (y[3] - y[2] + 1)),
    false,
    (u) => {
      setSample(Math.min(y[3], y[2] + Math.floor(u * (y[3] - y[2] + 1))));
    },
    () => setSample(null),
  );
  const current = active ? makeFrame(id, a, sample, lang) : frame;
  const uid = useId();
  function update(next: typeof state) {
    setState(next);
    writeParams(key, next);
  }
  const count = frame.tasks.filter((_, i) => done & (1 << i)).length;
  return (
    <section
      className="sim-shell space-lesson"
      data-space={id}
      aria-labelledby={uid}
    >
      <header className="sim-heading">
        <h2 id={uid}>{title}</h2>
      </header>
      <div className="space-grid">
        <Viewport shapes={current.shapes} title={title} />
        <div className="space-controls">
          <p>
            <MathText text={current.caption} />
          </p>
          {[x, y].map(([vi, english, min, max], i) => {
            const value = i ? (active ? sample : b) : a;
            return (
              <div key={i} className="space-field">
                <div>
                  <label htmlFor={uid + i}>{en ? english : vi}</label>
                  <output htmlFor={uid + i}>{value}</output>
                </div>
                <input
                  id={uid + i}
                  type="range"
                  disabled={active}
                  min={min}
                  max={max}
                  value={value}
                  onChange={(e) =>
                    update({
                      ...state,
                      [i ? "b" : "a"]: e.currentTarget.valueAsNumber,
                      done: 0,
                    })
                  }
                />
              </div>
            );
          })}
          <div className="space-demo">
            {!calm && (
              <button
                type="button"
                className="sim-primary"
                aria-pressed={active}
                onClick={() => setSample(active ? null : y[2])}
              >
                {active
                  ? en
                    ? "Stop demo"
                    : "Dừng thử"
                  : en
                    ? "Run demo"
                    : "Chạy thử"}
              </button>
            )}
            <button
              type="button"
              disabled={active}
              onClick={() =>
                update({
                  a: a === x[3] ? x[2] : a + 1,
                  b: b === y[3] ? y[2] : b + 1,
                  done: 0,
                })
              }
            >
              {en ? "New values" : "Đổi số liệu"}
            </button>
          </div>
          <p className="space-tip" role="status">
            {active
              ? en
                ? "The second slider is moving. Stop to return to your problems."
                : "Thanh trượt thứ hai đang thay đổi. Dừng để trở về bài đang làm."
              : en
                ? "Changing values starts a new set of problems."
                : "Đổi số liệu để làm lại ba bài với đề mới."}
          </p>
        </div>
      </div>
      <div hidden={active}>
        <div className="space-progress">
          <h3>{en ? "Apply it" : "Bài tập vận dụng"}</h3>
          <span>
            {`${en ? "Solved" : "Đã giải"} ${count}/${frame.tasks.length}`}
          </span>
        </div>
        <p className="space-tip">
          {en
            ? "Enter numbers only. Round to two decimal places if needed."
            : "Chỉ nhập số. Nếu cần, làm tròn đến hai chữ số thập phân."}
        </p>
        <div className="space-pair">
          {frame.tasks.map((item, i) => (
            <Question
              key={[a, b, i].join("/")}
              item={item}
              n={i + 1}
              solved={!!(done & (1 << i))}
              signed={
                (id === "discriminant" && (i === 0 || i === 2)) ||
                ((id === "derivative" || id === "calculus-advanced") && i === 1)
              }
              onSolve={() => update({ ...state, done: done | (1 << i) })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
