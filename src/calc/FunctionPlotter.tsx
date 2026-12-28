import { slots, type Registers, type Slot } from "./memory.ts";
import { useEffect, useMemo, useRef, type PointerEvent, useState } from "react";
import { Graph } from "../labs/Graph.tsx";
import { drawAxes, drawGrid, makeMap, paintBase, readColors, strokeFn } from "../labs/draw.ts";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { compileCurve, findIntersections, formatCalc, type CalcMode } from "./evaluate.ts";
import { findExtrema, panBy, slopeAt, zoomAt, MAX_RADIUS, MIN_RADIUS, type PlotView } from "./plotView.ts";

const plotKey = "ban-toan-calc-plot";
const pad = 32;

type PlotState = { expressions: string[]; a: number; radius: number; cx: number; cy: number };

function readPlot(): PlotState {
  try {
    const data = JSON.parse(localStorage.getItem(plotKey) || "null");
    if (Array.isArray(data?.expressions) && data.expressions.length === 2 &&
        data.expressions.every((v: unknown) => typeof v === "string" && v.length <= 160) &&
        Number.isFinite(data.a) && Math.abs(data.a) <= 10 &&
        Number.isFinite(data.radius) && data.radius >= MIN_RADIUS && data.radius <= MAX_RADIUS) {
      const centre = (value: unknown) => typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 1000 ? value : 0;
      return { expressions: data.expressions, a: data.a, radius: data.radius, cx: centre(data.cx), cy: centre(data.cy) };
    }
  } catch { /* start with the demo */ }
  return { expressions: ["a*x", "x^2"], a: 1, radius: 5, cx: 0, cy: 0 };
}

function reducedMotion() {
  if (document.documentElement.dataset.motion === "reduce") return true;
  try { return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false; } catch { return false; }
}

type PlotProps = { mode: CalcMode; registers: Registers; slot: Slot; save: (value: number) => void };

export function FunctionPlotter({ mode, registers, slot, save }: PlotProps) {
  const en = useLang() === "en";
  const [plot, setPlot] = useState(readPlot);
  const {expressions, a, radius, cx, cy} = plot;
  const [trace, setTrace] = useState(cx);
  const [temporary, setTemporary] = useState(false);
  const [tool, setTool] = useState<"trace" | "pan">("trace");
  const [tangent, setTangent] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [canAnimate] = useState(() => !reducedMotion());
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const plotRef = useRef(plot);
  plotRef.current = plot;
  function update(changes: Partial<typeof plot>) {
    const next = {...plot, ...changes};
    setPlot(next);
    try {
      localStorage.setItem(plotKey, JSON.stringify(next));
      setTemporary(false);
    } catch { setTemporary(true); }
  }
  /** Toạ độ toán học của một điểm trên khung vẽ. */
  function toMath(event: { clientX: number; clientY: number }, canvas: HTMLCanvasElement) {
    const box = canvas.getBoundingClientRect();
    const innerW = Math.max(1, box.width - 2 * pad);
    const innerH = Math.max(1, box.height - 2 * pad);
    const yMax = radius * innerH / innerW;
    return {
      x: cx + radius * (2 * (event.clientX - box.left - pad) / innerW - 1),
      y: cy - yMax * (2 * (event.clientY - box.top - pad) / innerH - 1),
      unit: (2 * radius) / innerW,
    };
  }
  function tracePointer(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLCanvasElement)) return;
    const box = event.target.getBoundingClientRect();
    if (box.width <= 2 * pad) return;
    const { x } = toMath(event, event.target);
    setTrace(Math.max(cx - radius, Math.min(cx + radius, x)));
  }
  function setView(next: PlotView) {
    update({ radius: next.radius, cx: next.cx, cy: next.cy });
    setTrace((value) => Math.max(next.cx - next.radius, Math.min(next.cx + next.radius, value)));
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLCanvasElement)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.target.setPointerCapture?.(event.pointerId);
    if (pointers.current.size === 2) {
      const [p, q] = [...pointers.current.values()];
      pinch.current = Math.hypot(p!.x - q!.x, p!.y - q!.y);
      return;
    }
    if (tool === "trace") tracePointer(event);
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLCanvasElement)) return;
    const before = pointers.current.get(event.pointerId);
    if (!before) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [p, q] = [...pointers.current.values()];
      const distance = Math.hypot(p!.x - q!.x, p!.y - q!.y);
      if (distance > 0) {
        const middle = toMath({ clientX: (p!.x + q!.x) / 2, clientY: (p!.y + q!.y) / 2 }, event.target);
        setView(zoomAt({ cx, cy, radius }, pinch.current / distance, middle.x, middle.y));
        pinch.current = distance;
      }
      return;
    }
    if (tool === "pan") {
      const { unit } = toMath(event, event.target);
      setView(panBy({ cx, cy, radius }, -(event.clientX - before.x) * unit, (event.clientY - before.y) * unit));
    } else tracePointer(event);
  }
  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  }
  const wheel = useRef<(event: globalThis.WheelEvent) => void>(() => {});
  wheel.current = (event) => {
    // Chỉ phóng bằng con lăn khi giữ Ctrl hoặc đang ở chế độ dời khung, để cuộn trang vẫn bình thường.
    if (!(event.target instanceof HTMLCanvasElement) || !(event.ctrlKey || event.metaKey || tool === "pan")) return;
    event.preventDefault();
    const point = toMath(event, event.target);
    setView(zoomAt({ cx, cy, radius }, Math.exp(event.deltaY * 0.0015), point.x, point.y));
  };
  useEffect(() => {
    const node = wrap.current;
    if (!node) return;
    // Gắn trực tiếp với passive: false; React gắn sự kiện lăn ở chế độ thụ động nên không chặn được cuộn trang.
    const listener = (event: globalThis.WheelEvent) => wheel.current(event);
    node.addEventListener("wheel", listener, { passive: false });
    return () => node.removeEventListener("wheel", listener);
  }, []);
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    let direction = 1;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let next = plotRef.current.a + direction * dt * 2;
      if (next > 5) { next = 5; direction = -1; }
      if (next < -5) { next = -5; direction = 1; }
      setPlot((value) => ({ ...value, a: Math.round(next * 100) / 100 }));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const curves = useMemo(() => expressions.map(expr => compileCurve(expr, mode, registers)), [expressions, mode, registers]);
  const crossings = useMemo(() => {
    if (!curves[0] || !curves[1]) return [];
    return findIntersections(curves[0], curves[1], a, cx - radius, cx + radius);
  }, [curves, a, radius, cx]);
  const zeros = useMemo(() => {
    const out: { label: string; points: typeof crossings }[] = [];
    curves.forEach((curve, i) => {
      if (curve) out.push({ label: i === 0 ? "f" : "g", points: findIntersections(curve, () => 0, a, cx - radius, cx + radius) });
    });
    return out.filter(item => item.points.length > 0);
  }, [curves, a, radius, cx]);
  const extrema = useMemo(() => curves.map((curve, i) => ({
    label: i === 0 ? "f" : "g",
    points: curve ? findExtrema(curve, a, cx - radius, cx + radius) : [],
  })).filter(item => item.points.length > 0), [curves, a, radius, cx]);
  const title = en ? "Compare functions" : "So sánh hàm số";
  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const colors = readColors();

    const yMax = radius * Math.max(1, height - 2 * pad) / Math.max(1, width - 2 * pad);
    const x0 = cx - radius, x1 = cx + radius, y0 = cy - yMax, y1 = cy + yMax;
    const map = makeMap(width, height, pad, x0, x1, y0, y1);
    paintBase(ctx, width, height, colors);
    drawGrid(ctx, map, x0, x1, y0, y1, colors);
    drawAxes(ctx, map, x0, x1, y0, y1, colors, "x", "y", width, pad);
    ctx.save();
    ctx.strokeStyle = colors.ink;
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(map.x(trace), pad);
    ctx.lineTo(map.x(trace), height - pad);
    ctx.stroke();
    ctx.restore();
    curves.forEach((curve, i) => {
      if (!curve) return;
      const color = i === 0 ? colors.curve : colors.alt;
      const visibleValue = (x: number) => {
        const y = curve(x, a);
        return Math.abs(y - cy) <= yMax * 1.05 ? y : NaN;
      };
      ctx.save();
      if (i === 1) ctx.setLineDash([5, 4]);
      strokeFn(ctx, map, width, height, pad, x0, x1, visibleValue, color);
      ctx.restore();
      const y = curve(trace, a);
      if (tangent && Number.isFinite(y)) {
        const slope = slopeAt(curve, trace, a, 2 * radius);
        if (Number.isFinite(slope)) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(pad, pad, width - 2 * pad, height - 2 * pad);
          ctx.clip();
          ctx.strokeStyle = color;
          ctx.globalAlpha = 0.7;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([2, 3]);
          ctx.beginPath();
          ctx.moveTo(map.x(x0), map.y(y + slope * (x0 - trace)));
          ctx.lineTo(map.x(x1), map.y(y + slope * (x1 - trace)));
          ctx.stroke();
          ctx.restore();
        }
      }
      if (Math.abs(y - cy) <= yMax && Math.abs(trace - cx) <= radius) {
        ctx.beginPath();
        ctx.arc(map.x(trace), map.y(y), 4, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
      }
    });
    extrema.forEach(item => item.points.forEach(point => {
      if (Math.abs(point.y - cy) > yMax) return;
      ctx.save();
      ctx.fillStyle = colors.bg;
      ctx.strokeStyle = colors.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const px = map.x(point.x), py = map.y(point.y), r = 5;
      if (point.kind === "max") { ctx.moveTo(px, py - r); ctx.lineTo(px + r, py + r * 0.7); ctx.lineTo(px - r, py + r * 0.7); }
      else { ctx.moveTo(px, py + r); ctx.lineTo(px + r, py - r * 0.7); ctx.lineTo(px - r, py - r * 0.7); }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }));
    crossings.forEach(point => {
      if (Math.abs(point.x - cx) > radius || Math.abs(point.y - cy) > yMax) return;
      ctx.beginPath();
      ctx.arc(map.x(point.x), map.y(point.y), 5, 0, 2 * Math.PI);
      ctx.fillStyle = colors.ink;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(map.x(point.x), map.y(point.y), 5, 0, 2 * Math.PI);
      ctx.strokeStyle = colors.bg;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  };
  function zoom(factor: number) {
    setView(zoomAt({ cx, cy, radius }, factor, cx, cy));
  }
  const presets = [
    ["a*x", "x^2"],
    ["x^2-4", "a*x+1"],
    mode === "deg" ? ["sin(60*x)", "cos(60*x)"] : ["sin(x)", "cos(x)"],
    ["1/x", "a*x"],
    ["sqrt(x)", "abs(x-2)"],
    ["x^3-3*x", "a*x"],
    ["2^x", "log(x)/log(2)"],
  ];
  const names = en ? ["Default", "Parabola", "Waves", "Reciprocal", "Square root", "Cubic and extrema", "Exponential and log"] :
    ["Mặc định", "Parabol", "Sóng sin và cos", "Hàm nghịch đảo", "Căn bậc hai", "Bậc ba và cực trị", "Mũ và lôgarit"];
  return <section id="calc-plot" tabIndex={-1} className="calc" aria-label={title}
    style={{scrollMarginTop:100, overflowWrap:"anywhere", gridTemplateColumns:"minmax(0,1fr)"}}>
    <h2>{title}</h2>
    <p>{en ? "Enter functions of x. Use * for multiplication and a for a shared parameter." : "Nhập hàm theo x. Dùng * để nhân và a làm tham số chung."} ({mode.toUpperCase()})</p>
    <label>{en ? "Plot a preset" : "Vẽ nhanh"} <select value="" onChange={event => {
      const i = Number(event.target.value);
      update({expressions:presets[i]!, a:1, radius:5, cx:0, cy:0});
      setTrace(0);
    }}>
      <option value="" disabled>{en ? "Choose a pair" : "Chọn cặp hàm"}</option>
      {names.map((name,i) => <option value={i} key={name}>{name}</option>)}
    </select></label>
    <small>{en ? "Solid f · Dashed g. Try M*x+B with stored values." : "Nét liền f · Nét đứt g. Thử M*x+B sau khi lưu M và B."}</small>
    <small>{slots.map(key => key + " = " + (registers[key] === undefined ? "—" : formatCalc(registers[key]))).join(" · ")}</small>
    {temporary && <small role="status">{en ? "Plot settings could not be saved." : "Không lưu được thiết lập đồ thị."}</small>}
    {expressions.map((expr, i) => <div key={i}>
      <label>{i === 0 ? "f(x)" : "g(x)"} = <input value={expr} maxLength={160}
        onChange={event => update({expressions:expressions.map((old, j) => j === i ? event.target.value : old)})} /></label>
      {expr.trim() && !curves[i] && <span role="status">{en ? "Check the expression and memory slots." : "Kiểm tra biểu thức và các ô nhớ."}</span>}
    </div>)}
    <small>{tool === "pan"
      ? (en ? "Drag to move the view. Pinch with two fingers, or use the mouse wheel, to zoom." : "Kéo để dời khung. Chụm hai ngón hoặc lăn chuột để phóng to, thu nhỏ.")
      : (en ? "Tap the plot to trace x, or use the slider. Pinch with two fingers to zoom." : "Chạm vào đồ thị để dò x hoặc dùng thanh trượt. Chụm hai ngón để phóng to, thu nhỏ.")}</small>
    <div className="calc-mode" role="group" aria-label={en ? "Plot tool" : "Công cụ đồ thị"}>
      <button type="button" aria-pressed={tool === "trace"} onClick={() => setTool("trace")}>{en ? "Trace" : "Dò điểm"}</button>
      <button type="button" aria-pressed={tool === "pan"} onClick={() => setTool("pan")}>{en ? "Move view" : "Dời khung"}</button>
      <button type="button" aria-pressed={tangent} onClick={() => setTangent(value => !value)}>{en ? "Tangent" : "Tiếp tuyến"}</button>
    </div>
    <div ref={wrap} className="graph-wrap" style={{touchAction: tool === "pan" ? "none" : "pan-y"}} onPointerDown={onPointerDown}
      onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}><Graph draw={draw} label={title} /></div>
    <div className="calc-mode">
      <button type="button" disabled={radius <= MIN_RADIUS} onClick={() => zoom(0.5)}>{en ? "Zoom in" : "Phóng to"}</button>
      <button type="button" disabled={radius >= MAX_RADIUS} onClick={() => zoom(2)}>{en ? "Zoom out" : "Thu nhỏ"}</button>
      <button type="button" onClick={() => setView({ cx: 0, cy: 0, radius: 5 })}>{en ? "Reset view" : "Khung mặc định"}</button>
    </div>
    <Slider label="a" min={-10} max={10} step={0.1} value={a} onChange={value => { setPlaying(false); update({a:value}); }} />
    {canAnimate && <div className="calc-mode">
      <button type="button" aria-pressed={playing} onClick={() => setPlaying(value => !value)}>
        {playing ? (en ? "Stop a" : "Dừng a") : (en ? "Play a from −5 to 5" : "Cho a chạy từ −5 đến 5")}
      </button>
    </div>}
    <Slider label="x" min={cx - radius} max={cx + radius} step={radius / 100} value={trace} onChange={setTrace} />
    <dl className="readout">{curves.map((curve, i) => <div key={i}>
      <dt>{i === 0 ? "f" : "g"}({formatCalc(trace)})</dt>
      <dd>{curve ? formatCalc(curve(trace, a)) || (en ? "Undefined" : "Không xác định") : "—"}</dd>
    </div>)}
    {tangent && curves.map((curve, i) => {
      const slope = curve ? slopeAt(curve, trace, a, 2 * radius) : NaN;
      return <div key={`d${i}`}>
        <dt>{i === 0 ? "f" : "g"}′({formatCalc(trace)})</dt>
        <dd>{Number.isFinite(slope) ? formatCalc(Math.round(slope * 1e6) / 1e6) : (en ? "No tangent" : "Không có tiếp tuyến")}</dd>
      </div>;
    })}</dl>
    <div className="calc-mode">
      {curves.map((curve,i) => {
        const y = curve?.(trace, a);
        return <button key={i} type="button" className="text-btn" disabled={!Number.isFinite(y)}
          onClick={() => save(y!)}>{i ? "g(x)" : "f(x)"} → {slot}</button>;
      })}
    </div>
    <small>{en ? "Saving updates every formula using this slot." : "Khi lưu, mọi công thức dùng ô này sẽ được tính lại."}</small>
    <details className="calc-help">
      <summary>{en ? "Value table" : "Bảng giá trị"}</summary>
      <small>{en ? "Select x to trace. A dash marks a missing or undefined value." : "Chọn x để dò điểm. Dấu — chỉ giá trị thiếu hoặc không xác định."}</small>
      <table style={{width:"100%",tableLayout:"fixed",textAlign:"center",fontVariantNumeric:"tabular-nums"}}>
        <thead><tr><th>x</th><th>f(x)</th><th>g(x)</th></tr></thead>
        <tbody>{Array.from({length:11}, (_,i) => {
          const x = cx + (i-5)*radius/5;
          return <tr key={i}><th scope="row"><button type="button" className="text-btn" aria-pressed={x === trace}
            onClick={() => setTrace(x)}>{formatCalc(x)}</button></th>
            {curves.map((curve,j) => <td key={j}>{curve ? formatCalc(curve(x,a)) || "—" : "—"}</td>)}</tr>;
        })}</tbody>
      </table>
    </details>
    <div className="crossings">
      <b>{en ? "Approximate intersections" : "Giao điểm gần đúng"}</b>
      {crossings.length === 0
        ? <span>{en ? "None detected" : "Chưa dò thấy"}</span>
        : <ul>{crossings.map((point, i) => <li key={`${point.x}-${i}`}>
            <button type="button"
              onClick={() => { setTrace(Math.min(cx + radius, Math.max(cx - radius, point.x))); }}
              aria-label={en ? `Trace intersection ${formatCalc(point.x)}` : `Dò giao điểm ${formatCalc(point.x)}`}>
              ({formatCalc(point.x)}; {formatCalc(point.y)})
            </button>
          </li>)}</ul>}
      <small>{en ? "Sampling can miss roots, especially tangencies." : "Phép dò có thể bỏ sót nghiệm, nhất là tại tiếp điểm."}</small>
    </div>
    {zeros.length > 0 && <div className="crossings">
      <b>{en ? "Approximate zeros" : "Nghiệm gần đúng"}</b>
      <ul>{zeros.map(item => <li key={item.label}>{item.label}: {item.points.map(point => formatCalc(point.x)).join(", ")}</li>)}</ul>
    </div>}
    {extrema.length > 0 && <div className="crossings">
      <b>{en ? "Approximate extrema" : "Cực trị gần đúng"}</b>
      <ul>{extrema.map(item => <li key={item.label}>{item.label}: {item.points.map((point, i) => <button key={i} type="button" className="text-btn"
        onClick={() => setTrace(point.x)}>
        {point.kind === "max" ? (en ? "max" : "cực đại") : (en ? "min" : "cực tiểu")} ({formatCalc(Math.round(point.x * 1e6) / 1e6)}; {formatCalc(Math.round(point.y * 1e6) / 1e6)})
      </button>)}</li>)}</ul>
    </div>}
  </section>;
}
