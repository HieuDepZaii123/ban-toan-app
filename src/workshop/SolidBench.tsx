import { dimension } from "./dimensions.ts";
import { StudyButton } from "./FigureStudy.tsx";
import { solidStudy } from "./solidStudy.ts";
import { SolidGuide, MoreSolids } from "./SolidGuide.tsx";
import { ParameterPractice } from "./ParameterPractice.tsx";
import type { LessonModel } from "../grades/lessonSolids.ts";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { ScreenPoint, createSolidScene } from "./solid3d.ts";
import "./solid3d.css";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { GeoQuiz } from "./GeoQuiz.tsx";
import {
  SOLID_LABEL,
  solidFormula,
  solidMesh,
  solidSurface,
  solidVolume,
  usesB,
  usesH,
  type SolidKind,
  type SolidParams,
} from "./solids.ts";


// Map SolidKind to accessibility description
const SOLID_DESCRIPTIONS: Record<SolidKind, { vi: string; en: string }> = {
  tru: {
    vi: "Hình trụ - một khối có hai đáy tròn vuông góc và bề mặt tác tròn.",
    en: "Cylinder - a solid with two circular bases perpendicular to the lateral surface.",
  },
  non: {
    vi: "Hình nón - một khối có đáy tròn và đỉnh cao tại trung tâm.",
    en: "Cone - a solid with a circular base and a vertex at the top center.",
  },
  cau: {
    vi: "Hình cầu - khối hoàn toàn tròn đều, mọi điểm trên bề mặt cách tâm cùng một khoảng.",
    en: "Sphere - a perfectly round solid where all surface points are equidistant from the center.",
  },
  lang: {
    vi: "Lăng trụ tam giác - khối có đáy tam giác và mặt tác chữ nhật.",
    en: "Triangular prism - a solid with a triangular base and rectangular lateral faces.",
  },
  chop: {
    vi: "Hình chóp - khối có đáy vuông và đỉnh cao tại trung tâm.",
    en: "Pyramid - a solid with a square base and a vertex at the top center.",
  },
  tu: {
    vi: "Tứ diện đều - khối có 4 mặt tam giác đều.",
    en: "Regular tetrahedron - a solid with 4 equilateral triangular faces.",
  },
  hop: {
    vi: "Hộp chữ nhật - khối có 6 mặt vuông chữ nhật.",
    en: "Rectangular box - a solid with 6 rectangular faces.",
  },
  prism: { vi: "Hình hộp chữ nhật.", en: "Rectangular prism." },
  lap: {
    vi: "Lập phương (cube) - khối có 6 mặt vuông bằng nhau.",
    en: "Cube - a solid with 6 equal square faces.",
  },
};

const MAX_UNDO_STEPS = 20;

const KINDS: SolidKind[] = ["tru", "non", "cau", "lang", "chop", "tu", "hop", "lap"];

const START: SolidParams = { a: 3, b: 4, h: 5 };

type View = { kind: SolidKind; params: SolidParams };

function project(x: number, y: number, z: number, yaw: number, pitch: number, zoom: number, cx: number, cy: number) {
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const x1 = x * cyaw - z * syaw;
  const z1 = x * syaw + z * cyaw;
  const y1 = y * cp - z1 * sp;
  const z2 = y * sp + z1 * cp;
  const scale = 26 * zoom;
  return { x: cx + x1 * scale, y: cy - y1 * scale, z: z2 };
}

function Icon({ kind }: { kind: SolidKind }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 };
  if (kind === "tru") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <ellipse cx="16" cy="8" rx="8" ry="3" {...common} />
        <path d="M8 8 v14 a8 3 0 0 0 16 0 V8" {...common} />
      </svg>
    );
  }
  if (kind === "non") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <ellipse cx="16" cy="24" rx="9" ry="3" {...common} />
        <path d="M7 24 L16 6 L25 24" {...common} />
      </svg>
    );
  }
  if (kind === "cau") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="9" {...common} />
        <ellipse cx="16" cy="16" rx="9" ry="3.5" {...common} />
      </svg>
    );
  }
  if (kind === "lang") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 22 L16 8 L26 22 Z M6 22 L10 26 L20 12 L16 8 M26 22 L20 26 L10 26" {...common} />
      </svg>
    );
  }
  if (kind === "chop") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 24 L24 24 L20 18 L4 18 Z M8 24 L16 8 L24 24 M4 18 L16 8" {...common} />
      </svg>
    );
  }
  if (kind === "tu") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 24 L26 24 L16 8 Z M16 8 L18 22 M6 24 L18 22 M26 24 L18 22" {...common} />
      </svg>
    );
  }
  if (kind === "lap") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 10 H22 V24 H8 Z M22 10 L26 14 V28 L22 24 M8 10 L12 14 H26" {...common} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 14 L20 10 L26 16 L14 20 Z M8 14 V22 L14 28 V20 M14 28 L26 24 V16" {...common} />
    </svg>
  );
}

function Stage({ view, yaw, pitch, zoom, labels, axes, onRotate }: { view: View; yaw: number; pitch: number; zoom: number; labels: boolean; axes: boolean; onRotate: (dyaw: number, dpitch: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const paint = () => {
      const rect = node.getBoundingClientRect();
      const width = rect.width || 280;
      const height = 320;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.round(width * dpr);
      node.height = Math.round(height * dpr);
      node.style.height = `${height}px`;
      const ctx = node.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1c1915";
      const teal = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0e6b5e";
      const bg = getComputedStyle(document.documentElement).getPropertyValue("--plot-bg").trim() || "#fbf8f2";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      const mesh = solidMesh(view.kind, view.params);
      const cx = width / 2;
      const cy = height / 2;
      // Use one scale for all axes and fit the bounding sphere at every rotation.
      const center = [0, 1, 2].map(i => {
        const values = mesh.verts.map(v => v[i]!);
        return (Math.min(...values) + Math.max(...values)) / 2;
      });
      const local = mesh.verts.map(v =>
        [v[0] - center[0]!, v[1] - center[1]!, v[2] - center[2]!] as const);
      const radius = Math.max(...local.map(v => Math.hypot(...v)));
      const fit = zoom * Math.max(1, Math.min(width, height) - 54) / (52 * radius);
      const pts = local.map(v => project(...v, yaw, pitch, fit, cx, cy));
      if (axes) {
        const axisZoom = Math.max(0.1, Math.min(1, (Math.min(width, height) - 30) / 208));
        const origin = project(0, 0, 0, yaw, pitch, axisZoom, cx, cy);
        const axis = (x: number, y: number, z: number, name: string) => {
          const tip = project(x, y, z, yaw, pitch, axisZoom, cx, cy);
          ctx.strokeStyle = ink;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          ctx.lineTo(tip.x, tip.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.fillStyle = ink;
          ctx.font = "12px sans-serif";
          ctx.fillText(name, tip.x + 4, tip.y);
        };
        axis(4, 0, 0, "x");
        axis(0, 4, 0, "y");
        axis(0, 0, 4, "z");
      }
      ctx.strokeStyle = teal;
      ctx.lineWidth = 1.8;
      for (const [i, j] of mesh.edges) {
        const a = pts[i];
        const b = pts[j];
        if (!a || !b) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      if (labels) {
        ctx.fillStyle = ink;
        ctx.font = "12px sans-serif";
        pts.forEach((point, index) => {
          if (pts.length > 16 && index % Math.ceil(pts.length / 12) !== 0) return;
          ctx.fillText(String(index + 1), point.x + 8, point.y - 8 - (index % 2) * 10);
        });
      }
    };
    paint();
    const observer = new ResizeObserver(() => paint());
    observer.observe(node);
    return () => observer.disconnect();
  }, [view, yaw, pitch, zoom, labels, axes]);

  return (
    <canvas
      ref={canvas}
      className="plane-canvas"
      aria-label={SOLID_LABEL[view.kind]}
      onPointerDown={(event) => {
        drag.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event: ReactPointerEvent<HTMLCanvasElement>) => {
        const current = drag.current;
        if (!current) return;
        onRotate((event.clientX - current.x) * 0.01, (event.clientY - current.y) * 0.01);
        drag.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
    />
  );
}

/** Máy có vẽ được WebGL không. Không có thì bàn khối dùng bản khung dây như trước. */
function webglReady(): boolean {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl"));
  } catch {
    return false;
  }
}

function cssColor(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

type StageProps = { view: View; yaw: number; pitch: number; zoom: number; labels: boolean; axes: boolean; onRotate: (dyaw: number, dpitch: number) => void };

/** Khối có mặt, ánh sáng và chiều sâu, vẽ bằng three.js. Nạp three.js chỉ khi cần; lỗi thì quay về khung dây. */
function ThreeStage({ view, yaw, pitch, zoom, labels, axes, onRotate, onFail }: StageProps & { onFail: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const scene = useRef<ReturnType<typeof createSolidScene> | null>(null);
  const [ready, setReady] = useState(false);
  const [marks, setMarks] = useState<ScreenPoint[]>([]);
  const failed = useRef(onFail);
  failed.current = onFail;

  useEffect(() => {
    let alive = true;
    import("./solid3d.ts").then((module) => {
      const node = canvas.current;
      if (!alive || !node) return;
      try {
        scene.current = module.createSolidScene(node);
        setReady(true);
      } catch {
        failed.current();
      }
    }, () => { if (alive) failed.current(); });
    return () => {
      alive = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    const node = canvas.current;
    if (!ready || !node) return;
    const paint = () => {
      const colors = { ink: cssColor("--ink", "#1c1915"), accent: cssColor("--accent", "#0e6b5e"), bg: cssColor("--plot-bg", "#fbf8f2") };
      const next = scene.current?.draw(view, { yaw, pitch, zoom, axes }, colors, labels) ?? [];
      setMarks(next);
    };
    paint();
    const observer = new ResizeObserver(() => paint());
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready, view, yaw, pitch, zoom, labels, axes]);

  return (
    <div className="solid-3d">
      <canvas
        ref={canvas}
        className="plane-canvas"
        aria-label={SOLID_LABEL[view.kind]}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event: ReactPointerEvent<HTMLCanvasElement>) => {
          const current = drag.current;
          if (!current) return;
          onRotate((event.clientX - current.x) * 0.01, (event.clientY - current.y) * 0.01);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      />
      <div className="solid-3d-marks" aria-hidden="true">
        {marks.map((mark) => (
          <span key={mark.text} style={{ left: mark.x, top: mark.y }} data-axis={/^[xyz]$/.test(mark.text) || undefined}>{mark.text}</span>
        ))}
      </div>
    </div>
  );
}

function Bench({ title, view, setView, lessonStart }: { title: string; view: View; setView: (next: View) => void; lessonStart?: SolidParams }) {
  const [yaw, setYaw] = useState(0.7);
  const [pitch, setPitch] = useState(0.45);
  const [zoom, setZoom] = useState(1);
  const [labels, setLabels] = useState(true);
  const [axes, setAxes] = useState(true);
  const [spin, setSpin] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [canSolid] = useState(webglReady);
  const [solid, setSolid] = useState(canSolid);
  const [undoStack, setUndoStack] = useState<View[]>([]);
  const [redoStack, setRedoStack] = useState<View[]>([]);

  useEffect(() => {
    if (!spin) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setYaw((value) => value + dt * 0.7);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spin]);

  const lang = useLang();
  const area = solidSurface(view.kind, view.params);
  const roundedArea = Number(area.toFixed(2));
  const surface = roundedArea.toLocaleString(lang, { maximumFractionDigits: 2, useGrouping: false }).replace(",", "{,}");
  const surfaceRelation = area === roundedArea ? "=" : "\\approx ";

  function editView(next: View) {
    setUndoStack(history => [...history, view].slice(-MAX_UNDO_STEPS));
    setRedoStack([]);
    setView(next);
  }
  function handleUndo() {
    const previous = undoStack.at(-1);
    if (!previous) return;
    setRedoStack(history => [...history, view]);
    setUndoStack(history => history.slice(0, -1));
    setView(previous);
  }
  function handleRedo() {
    const next = redoStack.at(-1);
    if (!next) return;
    setUndoStack(history => [...history, view]);
    setRedoStack(history => history.slice(0, -1));
    setView(next);
  }
  const setKind = (kind: SolidKind) => { if (kind !== view.kind) editView({ ...view, kind }); };
  const setParam = (key: keyof SolidParams, value: number) => editView({ ...view, params: { ...view.params, [key]: value } });

  function stepsText() {
    const v = +solidVolume(view.kind, view.params).toFixed(4);
    const s = +solidSurface(view.kind, view.params).toFixed(4);
    const a = view.params.a;
    const b = view.params.b;
    const h = view.params.h;

    if (view.kind === "tru") {
      return `Thể tích trụ: V = π · r² · h = π · ${a}² · ${b} ≈ ${v} cm³. Diện tích bề mặt: S = 2πr² (đáy) + 2πrh (mặt bên) = 2π${a}² + 2π${a}·${b} ≈ ${s} cm².`;
    }
    if (view.kind === "non") {
      const slant = +Math.hypot(a, b).toFixed(4);
      return `Thể tích nón: V = (1/3)πr²h = (1/3)π${a}²·${b} ≈ ${v} cm³. Diện tích bề mặt: S = πr² (đáy) + πrℓ (mặt bên) = π${a}² + π${a}·${slant} ≈ ${s} cm².`;
    }
    if (view.kind === "cau") {
      return `Thể tích cầu: V = (4/3)πr³ = (4/3)π${a}³ ≈ ${v} cm³. Diện tích bề mặt: S = 4πr² = 4π${a}² ≈ ${s} cm².`;
    }
    if (view.kind === "lang") {
      const hyp = +Math.hypot(a, b).toFixed(4);
      return `Diện tích đáy = ½ × ${a} × ${b} = ${a*b/2} cm². V = ${a*b/2} × ${h} = ${v} cm³. Hai đáy tam giác và ba mặt bên chữ nhật cho S = 2 × ${a*b/2} + (${a} + ${b} + ${hyp}) × ${h} ≈ ${s} cm².`;
    }
    if (view.kind === "chop") {
      const faceSlant = +Math.hypot(b, a / 2).toFixed(4);
      return `Hình chóp: Diện tích đáy = ${a}². Thể tích V = (1/3)×${a}²×${b} ≈ ${v} cm³. Diện tích bề mặt: đáy ${a}² + 4×(½×${a}×${faceSlant}) ≈ ${s} cm².`;
    }
    if (view.kind === "tu") {
      return `Tứ diện đều: Bốn mặt, mỗi mặt là tam giác đều. Cạnh ${a}. Thể tích V = (a³√2)/12 ≈ ${v} cm³. Diện tích bề mặt = √3·${a}² ≈ ${s} cm².`;
    }
    if (view.kind === "lap") {
      return `Lập phương (cube): V = ${a}³ = ${v} cm³. Diện tích bề mặt = 6×${a}² = ${s} cm². Đường chéo không gian d = ${a}√3.`;
    }
    if (view.kind === "prism" || view.kind === "hop") {
      return `Hình hộp chữ nhật: V = ${a}×${b}×${h} = ${v} cm³. Diện tích bề mặt = 2(${a}×${b} + ${a}×${h} + ${b}×${h}) = ${s} cm².`;
    }
    return "";
  }

  return (
    <section className="solid-bench" aria-label={title}>
      <h2>{title}</h2>
      <StudyButton data={solidStudy(view.kind,view.params,lang==="vi")}/>
      {/* Hiện mô tả dễ cận cho người看不见 */}
      <p className="sr-only">{t(lang, SOLID_DESCRIPTIONS[view.kind].vi, SOLID_DESCRIPTIONS[view.kind].en)}</p>
      {!lessonStart && <div className="solid-kinds" role="toolbar" aria-label="Dạng khối">
        {KINDS.map((kind) => (
          <button key={kind} type="button" className="solid-kind" aria-pressed={view.kind === kind} onClick={() => setKind(kind)}>
            <Icon kind={kind} />
            {t(lang, SOLID_LABEL[kind], kind === "tru" ? "Cylinder" : kind === "non" ? "Cone" : kind === "cau" ? "Sphere" : kind === "lang" ? "Prism" : kind === "chop" ? "Pyramid" : kind === "tu" ? "Tetrahedron" : kind === "hop" ? "Box" : "Cube")}
          </button>
        ))}
      </div>}
      <div className="read-switch" role="navigation" aria-label={t(lang, "Công cụ điều khiển", "Control toolbar")}>
        <button type="button" onClick={() => setZoom((value) => Math.min(4, value + 0.2))} aria-label={t(lang, "Phóng to", "Zoom in")}>{t(lang, "Phóng to", "Zoom in")}</button>
        <button type="button" onClick={() => setZoom((value) => Math.max(0.2, value - 0.2))} aria-label={t(lang, "Thu nhỏ", "Zoom out")}>{t(lang, "Thu nhỏ", "Zoom out")}</button>
        <button type="button" onClick={() => setZoom(1)}>{t(lang, "Vừa khung", "Fit to view")}</button>
        <button type="button" onClick={() => setYaw((value) => value - Math.PI / 12)} aria-label={t(lang, "Xoay trái", "Rotate left")}>{t(lang, "Xoay trái", "Rotate left")}</button>
        <button type="button" onClick={() => setYaw((value) => value + Math.PI / 12)} aria-label={t(lang, "Xoay phải", "Rotate right")}>{t(lang, "Xoay phải", "Rotate right")}</button>
        <button type="button" aria-pressed={spin} onClick={() => setSpin((value) => !value)} aria-label={spin ? t(lang, "Dừng xoay", "Stop spin") : t(lang, "Tự xoay", "Spin")}>{spin ? t(lang, "Dừng xoay", "Stop spin") : t(lang, "Tự xoay", "Spin")}</button>
        <button type="button" aria-pressed={labels} onClick={() => setLabels((value) => !value)} aria-label={t(lang, "Nhãn điểm", "Labels")}>{t(lang, "Nhãn điểm", "Labels")}</button>
        <button type="button" aria-pressed={axes} onClick={() => setAxes((value) => !value)} aria-label={t(lang, "Trục", "Axes")}>{t(lang, "Trục", "Axes")}</button>
        {canSolid ? (
          <button type="button" aria-pressed={solid} onClick={() => setSolid((value) => !value)}>
            {t(lang, "Khối 3D", "3D solid")}
          </button>
        ) : null}
        <button type="button" aria-pressed={showSteps} onClick={() => setShowSteps((value) => !value)} aria-label={showSteps ? t(lang, "Ẩn bước giải", "Hide steps") : t(lang, "Hiện bước giải", "Show steps")}>{showSteps ? t(lang, "Ẩn bước giải", "Hide steps") : t(lang, "Hiện bước giải", "Show steps")}</button>
        <button type="button" disabled={!undoStack.length} onClick={handleUndo}>{t(lang, "Hoàn tác", "Undo")}</button>
        <button type="button" disabled={!redoStack.length} onClick={handleRedo}>{t(lang, "Làm lại", "Redo")}</button>
      </div>
      {(() => {
        const stage: StageProps = {
          view, yaw, pitch, zoom, labels, axes,
          onRotate: (dyaw, dpitch) => {
            setSpin(false);
            setYaw((value) => value + dyaw);
            setPitch((value) => Math.max(-1.2, Math.min(1.2, value + dpitch)));
          },
        };
        return solid ? <ThreeStage {...stage} onFail={() => setSolid(false)} /> : <Stage {...stage} />;
      })()}
      <p className="lecture-note">{t(lang, "Kéo trên hình để xoay. Thanh trượt đổi đúng số trong công thức.", "Drag the figure to rotate. The sliders change the numbers in the formula.")}</p>
      <label className="solid-slider">a
        <input type="range" {...dimension} value={view.params.a} aria-label="Thanh a" onChange={(event) => setParam("a", Number(event.target.value))} />
        <span>{view.params.a}</span>
      </label>
      {usesB(view.kind) ? (
        <label className="solid-slider">b
          <input type="range" {...dimension} value={view.params.b} aria-label="Thanh b" onChange={(event) => setParam("b", Number(event.target.value))} />
          <span>{view.params.b}</span>
        </label>
      ) : null}
      {usesH(view.kind) ? (
        <label className="solid-slider">h
          <input type="range" {...dimension} value={view.params.h} aria-label="Thanh h" onChange={(event) => setParam("h", Number(event.target.value))} />
          <span>{view.params.h}</span>
        </label>
      ) : null}
      <p><MathText text={lessonStart && (view.kind === "hop" || view.kind === "lap") ? `$V=${view.kind === "lap" ? view.params.a + "^3" : [view.params.a, view.params.b, view.params.h].join("\\times ")}=${solidVolume(view.kind, view.params)}\\,\\mathrm{cm}^3$` : solidFormula(view.kind, view.params)} /></p>
      <p>{t(lang, "Diện tích toàn phần", "Total surface area")}: <MathText text={`$S${surfaceRelation}${surface}\\,\\mathrm{cm}^2$`} /></p>
      {showSteps && <p className="lecture-note steps-text">{stepsText()}</p>}
      <SolidGuide kind={view.kind} params={view.params} />
    </section>
  );
}

export function LessonSolid({ model }: { model: LessonModel }) {
  const lang = useLang();
  const [view, setView] = useState<View>(model);
  const title = model.kind === "lang" ? t(lang, "Lăng trụ đứng đáy tam giác vuông", "Right triangular prism")
    : model.kind === "chop" ? t(lang, "Hình chóp đều đáy vuông", "Regular square pyramid")
    : model.kind === "tru" ? t(lang, "Hình trụ (cm)", "Cylinder (cm)")
    : model.kind === "non" ? t(lang, "Hình nón (cm)", "Cone (cm)")
    : model.kind === "cau" ? t(lang, "Hình cầu (cm)", "Sphere (cm)")
    : t(lang, "Mô hình 3D (cm)", "3D model (cm)");
  return <Bench title={title} view={view} setView={setView} lessonStart={model.params} />;
}

export function SolidBench() {
  const lang = useLang();
  const [main, setMain] = useState<View>({ kind: "chop", params: { ...START, a: 6, b: 4 } });
  const [compare, setCompare] = useState(false);
  const [other, setOther] = useState<View>({ kind: "lang", params: { a: 3, b: 4, h: 6 } });
  return (
    <div>
      <div className="read-switch">
        <button type="button" aria-pressed={compare} onClick={() => setCompare((value) => !value)}>{compare ? t(lang, "Ẩn so sánh", "Hide compare") : t(lang, "So sánh cạnh nhau", "Compare side by side")}</button>
      </div>
      <div className={compare ? "solid-compare" : ""}>
        <Bench title={compare ? t(lang, "Hình A", "Solid A") : t(lang, "Khối đang xem", "Current solid")} view={main} setView={setMain} />
        {compare ? <Bench title={t(lang, "Hình B", "Solid B")} view={other} setView={setOther} /> : null}
      </div>
      <MoreSolids />
      <ParameterPractice />
      <GeoQuiz onShow={(item) => setMain({ kind: item.kind, params: { ...item.params } })} />
    </div>
  );
}
