import { slots, type Registers, type Slot } from "./memory.ts";
import { useMemo, type PointerEvent, useState } from "react";
import { Graph } from "../labs/Graph.tsx";
import { drawAxes, drawGrid, makeMap, paintBase, readColors, strokeFn } from "../labs/draw.ts";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { compileCurve, findIntersections, formatCalc, type CalcMode } from "./evaluate.ts";

const plotKey = "ban-toan-calc-plot";
const pad = 32;

function readPlot() {
  try {
    const data = JSON.parse(localStorage.getItem(plotKey) || "null");
    if (Array.isArray(data?.expressions) && data.expressions.length === 2 &&
        data.expressions.every((v: unknown) => typeof v === "string" && v.length <= 160) &&
        Number.isFinite(data.a) && Math.abs(data.a) <= 10 &&
        [0.625,1.25,2.5,5,10,20,40].includes(data.radius)) {
      return data as {expressions: string[]; a: number; radius: number};
    }
  } catch { /* start with the demo */ }
  return { expressions: ["a*x", "x^2"], a: 1, radius: 5 };
}

type PlotProps = { mode: CalcMode; registers: Registers; slot: Slot; save: (value: number) => void };

export function FunctionPlotter({ mode, registers, slot, save }: PlotProps) {
  const en = useLang() === "en";
  const [plot, setPlot] = useState(readPlot);
  const {expressions, a, radius} = plot;
  const [trace, setTrace] = useState(0);
  const [temporary, setTemporary] = useState(false);
  function update(changes: Partial<typeof plot>) {
    const next = {...plot, ...changes};
    setPlot(next);
    try {
      localStorage.setItem(plotKey, JSON.stringify(next));
      setTemporary(false);
    } catch { setTemporary(true); }
  }
  function tracePointer(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLCanvasElement)) return;
    const box = event.target.getBoundingClientRect();
    if (box.width <= 2 * pad) return;
    const x = radius * (2 * (event.clientX - box.left - pad) / (box.width - 2 * pad) - 1);
    setTrace(Math.max(-radius, Math.min(radius, x)));
  }
  const curves = useMemo(() => expressions.map(expr => compileCurve(expr, mode, registers)), [expressions, mode, registers]);
  const crossings = useMemo(() => {
    if (!curves[0] || !curves[1]) return [];
    return findIntersections(curves[0], curves[1], a, -radius, radius);
  }, [curves, a, radius]);
  const zeros = useMemo(() => {
    const out: { label: string; points: typeof crossings }[] = [];
    curves.forEach((curve, i) => {
      if (curve) out.push({ label: i === 0 ? "f" : "g", points: findIntersections(curve, () => 0, a, -radius, radius) });
    });
    return out.filter(item => item.points.length > 0);
  }, [curves, a, radius]);
  const title = en ? "Compare functions" : "So sánh hàm số";
  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const colors = readColors();

    const yMax = radius * Math.max(1, height - 2 * pad) / Math.max(1, width - 2 * pad);
    const map = makeMap(width, height, pad, -radius, radius, -yMax, yMax);
    paintBase(ctx, width, height, colors);
    drawGrid(ctx, map, -radius, radius, -yMax, yMax, colors);
    drawAxes(ctx, map, -radius, radius, -yMax, yMax, colors, "x", "y", width, pad);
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
        return Math.abs(y) <= yMax * 1.05 ? y : NaN;
      };
      ctx.save();
      if (i === 1) ctx.setLineDash([5, 4]);
      strokeFn(ctx, map, width, height, pad, -radius, radius, visibleValue, color);
      ctx.restore();
      const y = curve(trace, a);
      if (Math.abs(y) <= yMax && Math.abs(trace) <= radius) {
        ctx.beginPath();
        ctx.arc(map.x(trace), map.y(y), 4, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
      }
    });
    crossings.forEach(point => {
      if (Math.abs(point.x) > radius || Math.abs(point.y) > yMax) return;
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
  function zoom(next: number) {
    update({radius:next});
    setTrace(Math.min(next, Math.max(-next, trace)));
  }
  const presets = [
    ["a*x", "x^2"],
    ["x^2-4", "a*x+1"],
    mode === "deg" ? ["sin(60*x)", "cos(60*x)"] : ["sin(x)", "cos(x)"],
    ["1/x", "a*x"],
    ["sqrt(x)", "abs(x-2)"],
  ];
  const names = en ? ["Default", "Parabola", "Waves", "Reciprocal", "Square root"] :
    ["Mặc định", "Parabol", "Sóng sin và cos", "Hàm nghịch đảo", "Căn bậc hai"];
  return <section id="calc-plot" tabIndex={-1} className="calc" aria-label={title}
    style={{scrollMarginTop:100, overflowWrap:"anywhere", gridTemplateColumns:"minmax(0,1fr)"}}>
    <h2>{title}</h2>
    <p>{en ? "Enter functions of x. Use * for multiplication and a for a shared parameter." : "Nhập hàm theo x. Dùng * để nhân và a làm tham số chung."} ({mode.toUpperCase()})</p>
    <label>{en ? "Plot a preset" : "Vẽ nhanh"} <select value="" onChange={event => {
      const i = Number(event.target.value);
      update({expressions:presets[i]!, a:1, radius:5});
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
    <small>{en ? "Tap the plot to trace x, or use the slider." : "Chạm vào đồ thị để dò x hoặc dùng thanh trượt."}</small>
    <div className="graph-wrap" style={{touchAction:"pan-y"}} onPointerDown={tracePointer}
      onPointerMove={event => { if (event.buttons === 1) tracePointer(event); }}><Graph draw={draw} label={title} /></div>
    <div className="calc-mode">
      <button type="button" disabled={radius <= 0.625} onClick={() => zoom(radius / 2)}>{en ? "Zoom in" : "Phóng to"}</button>
      <button type="button" disabled={radius >= 40} onClick={() => zoom(radius * 2)}>{en ? "Zoom out" : "Thu nhỏ"}</button>
      <button type="button" onClick={() => zoom(5)}>{en ? "Reset view" : "Khung mặc định"}</button>
    </div>
    <Slider label="a" min={-10} max={10} step={0.1} value={a} onChange={value => update({a:value})} />
    <Slider label="x" min={-radius} max={radius} step={radius / 100} value={trace} onChange={setTrace} />
    <dl className="readout">{curves.map((curve, i) => <div key={i}>
      <dt>{i === 0 ? "f" : "g"}({formatCalc(trace)})</dt>
      <dd>{curve ? formatCalc(curve(trace, a)) || (en ? "Undefined" : "Không xác định") : "—"}</dd>
    </div>)}</dl>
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
          const x = (i-5)*radius/5;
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
              onClick={() => { setTrace(Math.min(radius, Math.max(-radius, point.x))); }}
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
  </section>;
}
