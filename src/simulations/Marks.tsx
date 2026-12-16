import { useId, type ReactNode } from "react";
import type { Point } from "./model.ts";
import { ink, paper, path, soft, teal, type Chart } from "./plot.ts";

type Tick = number | [number, string];
function tickValue(tick: Tick): [number, string] {
  return typeof tick === "number" ? [tick, String(tick).replace("-", "−")] : tick;
}

/** Coordinates in a 400 × 248 viewBox. Tick labels stay outside the plot, including at the origin. */
export function Axes({ g, xs, ys, xLabel = "x", yLabel = "y", children }: {
  g: Chart; xs: Tick[]; ys: Tick[]; xLabel?: string; yLabel?: string; children: ReactNode;
}) {
  const id = useId();
  const zeroX = g.x(Math.max(g.xMin, Math.min(g.xMax, 0)));
  const zeroY = g.y(Math.max(g.yMin, Math.min(g.yMax, 0)));
  return <>
    <defs>
      <clipPath id={id}>
        <rect x={g.left - 1} y={g.top - 1} width={g.right - g.left + 2} height={g.bottom - g.top + 2} />
      </clipPath>
    </defs>
    <g fill={soft} textAnchor="middle" fontSize="14">
      {xs.map(tickValue).map(([v, label]) => <g key={v}>
        <path d={`M${g.x(v)} ${g.top}V${g.bottom}`} stroke="var(--plot-grid)" />
        <text x={g.x(v)} y={g.bottom + 21}>{label}</text>
      </g>)}
      {ys.map(tickValue).map(([v, label]) => <g key={v}>
        <path d={`M${g.left} ${g.y(v)}H${g.right}`} stroke="var(--plot-grid)" />
        <text x={g.left - 7} y={g.y(v) + 5} textAnchor="end">{label}</text>
      </g>)}
    </g>
    <path d={`M${g.left} ${zeroY}H${g.right}M${zeroX} ${g.top}V${g.bottom}`} fill="none" stroke={soft} strokeWidth="1.3"/>
    <g clipPath={`url(#${id})`}>{children}</g>
    <g fill={ink} fontSize="14" fontWeight="600" textAnchor="middle">
      <text x={g.right + 12} y={zeroY + 4}>{xLabel}</text>
      <text x={zeroX} y={g.top - 5}>{yLabel}</text>
    </g>
  </>;
}

export function Line({ from, to, color = teal, dash, width = 2.4 }: {
  from: Point; to: Point; color?: string; dash?: string; width?: number;
}) {
  return <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={width}
    strokeDasharray={dash} strokeLinecap="round" />;
}

export function Dot({ at, color = teal, r = 4.5 }: { at: Point; color?: string; r?: number }) {
  return <circle cx={at[0]} cy={at[1]} r={r} fill={color} stroke={paper} strokeWidth="1.4" />;
}

export function Arrow({ from, to, color = teal }: { from: Point; to: Point; color?: string }) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.001) return <Dot at={to} color={color} />;
  const u = dx / len, v = dy / len;
  const head = Math.min(10, len * 0.6);
  const base: Point = [to[0] - head * u, to[1] - head * v];
  return <>
    <Line from={from} to={base} color={color} width={3}/>
    <path d={path([to, [base[0] + head * v * 0.46, base[1] - head * u * 0.46],
      [base[0] - head * v * 0.46, base[1] + head * u * 0.46]], true)} fill={color} />
  </>;
}

export function LabelAt({ at, children, color = ink, size = 16, anchor = "middle" }: {
  at: Point; children: ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end";
}) {
  return <text x={at[0]} y={at[1]} fill={color} fontSize={size} fontWeight="600" textAnchor={anchor}
    stroke={paper} strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" dominantBaseline="central">
    {children}
  </text>;
}
