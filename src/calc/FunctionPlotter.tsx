import { useMemo, useState } from "react";
import { Graph } from "../labs/Graph.tsx";
import { drawAxes, drawGrid, makeMap, paintBase, readColors, strokeFn } from "../labs/draw.ts";
import { useLang } from "../ui/useLang.ts";
import { Slider } from "../ui/Slider.tsx";
import { compileCurve, findIntersections, formatCalc, type CalcMode } from "./evaluate.ts";

export function FunctionPlotter({ mode }: { mode: CalcMode }) {
  const en = useLang() === "en";
  const [expressions, setExpressions] = useState(["a*x", "x^2"]);
  const [a, setA] = useState(1);
  const [radius, setRadius] = useState(5);
  const [trace, setTrace] = useState(0);
  const curves = useMemo(() => expressions.map(expr => compileCurve(expr, mode)), [expressions, mode]);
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
    const pad = 32;
    const yMax = radius * Math.max(1, height - 2 * pad) / Math.max(1, width - 2 * pad);
    const map = makeMap(width, height, pad, -radius, radius, -yMax, yMax);
    paintBase(ctx, width, height, colors);
    drawGrid(ctx, map, -radius, radius, -yMax, yMax, colors);
    drawAxes(ctx, map, -radius, radius, -yMax, yMax, colors, "x", "y", width, pad);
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
    setRadius(next);
    setTrace(Math.min(next, Math.max(-next, trace)));
  }
  return <section className="calc" aria-label={title}>
    <h2>{title}</h2>
    <p>{en ? "Enter functions of x. Use * for multiplication and a for a shared parameter." : "Nhập hàm theo x. Dùng * để nhân và a làm tham số chung."} ({mode.toUpperCase()})</p>
    {expressions.map((expr, i) => <div key={i}>
      <label>{i === 0 ? "f(x)" : "g(x)"} = <input value={expr} maxLength={160}
        onChange={event => setExpressions(expressions.map((old, j) => j === i ? event.target.value : old))} /></label>
      {expr.trim() && !curves[i] && <span role="status">{en ? "Check the expression." : "Kiểm tra biểu thức."}</span>}
    </div>)}
    <div className="graph-wrap"><Graph draw={draw} label={title} /></div>
    <div className="calc-mode">
      <button type="button" disabled={radius <= 0.625} onClick={() => zoom(radius / 2)}>{en ? "Zoom in" : "Phóng to"}</button>
      <button type="button" disabled={radius >= 40} onClick={() => zoom(radius * 2)}>{en ? "Zoom out" : "Thu nhỏ"}</button>
      <button type="button" onClick={() => zoom(5)}>{en ? "Reset view" : "Khung mặc định"}</button>
    </div>
    <Slider label="a" min={-10} max={10} step={0.1} value={a} onChange={setA} />
    <Slider label="x" min={-radius} max={radius} step={radius / 100} value={trace} onChange={setTrace} />
    <dl className="readout">{curves.map((curve, i) => <div key={i}>
      <dt>{i === 0 ? "f" : "g"}({formatCalc(trace)})</dt>
      <dd>{curve ? formatCalc(curve(trace, a)) || (en ? "Undefined" : "Không xác định") : "—"}</dd>
    </div>)}</dl>
    <div className="crossings">
      <b>{en ? "Approximate intersections" : "Giao điểm gần đúng"}</b>
      {crossings.length === 0
        ? <span>{en ? "None in view" : "Không có trong khung"}</span>
        : <ul>{crossings.map((point, i) => <li key={`${point.x}-${i}`}>
            <button type="button"
              onClick={() => { setTrace(Math.min(radius, Math.max(-radius, point.x))); }}
              aria-label={en ? `Trace intersection ${formatCalc(point.x)}` : `Dò giao điểm ${formatCalc(point.x)}`}>
              ({formatCalc(point.x)}; {formatCalc(point.y)})
            </button>
          </li>)}</ul>}
      <small>{en ? "Sign-change roots only; tangency is not reported." : "Chỉ nghiệm đổi dấu; điểm tiếp xúc không được báo."}</small>
    </div>
    {zeros.length > 0 && <div className="crossings">
      <b>{en ? "Approximate zeros" : "Nghiệm gần đúng"}</b>
      <ul>{zeros.map(item => <li key={item.label}>{item.label}: {item.points.map(point => formatCalc(point.x)).join(", ")}</li>)}</ul>
    </div>}
  </section>;
}
