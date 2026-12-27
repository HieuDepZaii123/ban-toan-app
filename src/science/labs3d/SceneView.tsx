import { useEffect, useId, useRef, useState } from "react";
import type { Lang } from "../../lib/math.ts";
import { local } from "./display.ts";
import { specs, timeline, type Model } from "./models.ts";
import type { Engine, ViewAction, Viewer } from "./viewport.ts";

const keyActions: Record<string, ViewAction> = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
  "+": "near", "=": "near", "-": "far", Home: "reset",
};

function defaultPlayback(model: Model) {
  return (model.id === "membrane" || model.id === "helix") &&
    typeof window !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

const ticks = 160;
const clockFormat = {
  vi: new Intl.NumberFormat("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
};

export function SceneView({ model, lang, description, legend, viewReset }: {
  model: Model; lang: Lang; description: string; legend: string; viewReset: number;
}) {
  const { text: t, read } = local(lang);
  const host = useRef<HTMLDivElement>(null);
  const ref = useRef<Viewer | null>(null);
  const scrubber = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [engine, setEngine] = useState<Engine | "loading" | "error">("loading");
  const [lite, setLite] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [motion, setMotion] = useState<Partial<Record<Model["id"], boolean>>>({});
  const infoId = useId();
  const sweep = timeline(model);
  const animated = !!sweep;
  const playing = motion[model.id] ?? defaultPlayback(model);
  const toggle = (on: boolean) => setMotion(old => old[model.id] === on ? old : { ...old, [model.id]: on });
  const ready = engine === "svg" || engine === "webgl";

  // No Three.js dependency in the main science code path. Delay even this import until near the bench.
  useEffect(() => {
    const node = host.current;
    if (!node || typeof requestAnimationFrame !== "function") return;
    let disposed = false, started = false;
    const launch = (useSvg = lite) => {
      if (started || disposed) return;
      started = true;
      import("./viewport.ts").then(({ mountViewer }) => {
        if (disposed) return;
        // Update just the slider and its readout, without rendering the notebook on each frame.
        ref.current = mountViewer(node, useSvg, setEngine, (phase, current, language) => {
          const time = timeline(current);
          if (!time || !scrubber.current || !clock.current) return;
          const label = clockFormat[language].format(phase * time.end) + " " + time.unit;
          scrubber.current.value = String(Math.round(phase * ticks));
          scrubber.current.setAttribute("aria-valuetext", label);
          clock.current.textContent = label;
        });
      }).catch(() => { if (!disposed) setEngine("error"); });
    };
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { launch(); observer?.disconnect(); }
    }, { rootMargin: "250px" }) : null;
    if (observer) observer.observe(node);
    else launch();
    // Some embedded views stop reporting intersections when their compositor
    // is unavailable. A visible notebook should still offer the SVG drawing.
    const fallback = observer && window.setTimeout(() => {
      if (started || disposed || document.hidden) return;
      const box = node.getBoundingClientRect();
      if (box.height > 0 && box.top < window.innerHeight && box.bottom > 0) {
        observer.disconnect();
        launch(true);
      }
    }, 1500);
    return () => {
      disposed = true;
      if (fallback) window.clearTimeout(fallback);
      observer?.disconnect();
      ref.current?.destroy();
      ref.current = null;
    };
  }, [attempt, lite]);

  useEffect(() => {
    if (ready) ref.current?.show(model, lang);
  }, [model, lang, engine, ready]);

  useEffect(() => {
    if (ready) ref.current?.play(playing);
  }, [playing, engine, ready]);

  useEffect(() => {
    if (viewReset) ref.current?.move("reset");
  }, [viewReset]);

  useEffect(() => {
    const pref = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!pref) return;
    const reduce = () => { if (pref.matches) setMotion({ [model.id]: false }); };
    pref.addEventListener?.("change", reduce);
    return () => pref.removeEventListener?.("change", reduce);
  }, [model.id]);

  function move(action: ViewAction) {
    if (action === "step" || (!animated && action !== "near" && action !== "far")) toggle(false);
    ref.current?.move(action);
  }

  const button = (action: ViewAction, name: string, symbol?: string) => (
    <button type="button" onClick={() => move(action)} disabled={!ready}
      title={name} aria-label={name} className={symbol ? "bt3-symbol" : undefined}>{symbol ?? name}</button>
  );
  return (
    <div className="bt3-figure" data-engine={engine}>
      <div className="bt3-plate">
        <div className="bt3-stage" ref={host} role="img" aria-label={read(specs[model.id].title) + ". " + description}
          aria-describedby={infoId} tabIndex={0}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const action = Object.hasOwn(keyActions, event.key) && keyActions[event.key];
            if (action) { event.preventDefault(); move(action); }
          }}
          onPointerDown={() => { if (!animated && playing) toggle(false); }} />
        <div className="bt3-stamp" aria-hidden="true">Three.js{engine === "svg" ? " · SVG" : ""}</div>
        {engine === "loading" && <p className="bt3-overlay" role="status">{t("Đang dựng hình…", "Building the scene…")}</p>}
        {engine === "error" && <div className="bt3-overlay" role="alert">
          <p>{t("Chưa tải được hình. Bạn vẫn có thể đổi số liệu và làm bài.", "The scene could not load. The controls and questions still work.")}</p>
          <button type="button" onClick={() => { setLite(true); setAttempt(n => n + 1); setEngine("loading"); }}>
            {t("Thử lại bằng SVG", "Retry with SVG")}
          </button>
        </div>}
        <div className="bt3-zoom">
          {button("near", t("Phóng to", "Zoom in"), "+")}
          {button("far", t("Thu nhỏ", "Zoom out"), "−")}
        </div>
        <span className="bt3-gesture" id={infoId}>{t("Kéo hoặc dùng phím mũi tên để xoay", "Drag or use arrow keys to rotate")}</span>
      </div>
      <div role="group" aria-label={t("Góc nhìn và chuyển động", "View and motion")} className="bt3-tools">
        <button type="button" className="bt3-play" disabled={!ready} onClick={() => toggle(!playing)}>
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          {playing ? t("Tạm dừng", "Pause") : animated ? t("Phát", "Play") : t("Xoay tự động", "Auto-rotate")}
        </button>
        {animated && button("step", t("Tiến một khung", "Step forward"), "▹│")}
        {button("top", t("Từ trên", "Top"))}
        {button("front", t("Mặt trước", "Front"))}
        {button("reset", t("Góc ban đầu", "Reset view"), "↺")}
      </div>
      {sweep && <label className="bt3-time">
        <span>{t("Tua", "Seek")}</span>
        <input type="range" ref={scrubber} min="0" max={ticks} defaultValue="0" step="1" disabled={!ready}
          aria-label={t("Thời gian mô phỏng", "Simulation time")}
          onPointerDown={() => { if (playing) toggle(false); }}
          onChange={event => {
            toggle(false);
            ref.current?.seek(event.currentTarget.valueAsNumber / ticks);
          }} />
        <span aria-hidden="true"><span ref={clock} /> / {clockFormat[lang].format(sweep.end)} {sweep.unit}</span>
      </label>}
      <p className="bt3-key">{legend}</p>
    </div>
  );
}
