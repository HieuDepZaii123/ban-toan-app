import type { Lang } from "../lib/math.ts";
import { network, type Picture } from "./programmingExamples.ts";

const range = (count: number) => Array.from({ length: count }, (_, index) => index);
const axis = "var(--muted)", teal = "var(--accent)", clay = "var(--clay)";

export function ProgramFigure({ picture: p, lang, caption }: { picture: Picture; lang: Lang; caption: string }) {
  const vi = lang === "vi";
  if (p.kind === "cells") {
    return (
      <div className="prog-cells" style={{ gridTemplateColumns: `repeat(${p.columns}, minmax(0,1fr))` }}>
        {p.labels.map((value, i) => {
          const state = p.active?.includes(i) ? "current" : p.muted?.includes(i) ? "out" : p.marked?.includes(i) ? "keep" : "";
          return <span key={i} data-state={state}>
            {state === "out" ? <del>{value}</del> : state === "current" ? <strong>{value}</strong> : value}
          </span>;
        })}
      </div>
    );
  }
  const label = p.kind === "network" ? caption + " · " + (vi ? "Khoảng cách " : "Distances ") + p.dist.map((d, i) =>
    `${i}: ${d < 0 ? vi ? "chưa thăm" : "unseen" : d}`).join(", ") : caption;
  return <svg viewBox="0 0 320 184" className="prog-figure" role="img" aria-label={label}>
    <Plot picture={p} vi={vi} />
  </svg>;
}

function Plot({ picture: p, vi }: { picture: Exclude<Picture, { kind: "cells" }>; vi: boolean }) {
  switch (p.kind) {
    case "sum": {
      const w = 270 / Math.max(1, p.n);
      const y = (i: number) => 158 - 132 * i / Math.max(1, p.n);
      return <>
        <path d="M20 12V158H300" fill="none" stroke={axis} />
        {range(p.n).map(k => {
          const i = k + 1, x = 24 + w * k;
          const ink = i === p.i ? clay : teal;
          return <g key={k}>
            <rect x={x} y={y(i)} width={w - 3} height={158 - y(i)} rx="2" fill={ink} opacity={i <= p.i ? 1 : 0.14} />
            {(p.n <= 12 || i === p.i || i === p.n) && <text x={x + w / 2 - 1} y={175}>{i}</text>}
          </g>;
        })}
        <text x="32" textAnchor="start" y="20" fill={teal}>s = {p.i * (p.i + 1) / 2}</text>
      </>;
    }
    case "clock": {
      const pt = (h: number, r: number) => {
        const a = Math.PI * h / 12;
        return { x: 160 + r * Math.sin(a), y: 92 - r * Math.cos(a) };
      };
      const end = pt(p.hour, 56);
      return <>
        <circle cx="160" cy="92" r="68" stroke={axis} fill="var(--sheet)" />
        {range(24).map(h => <g key={h}>
          <circle cx={pt(h, 63).x} cy={pt(h, 63).y} r={h % 3 === 0 ? 2.5 : 1} fill={axis} />
          {h % 3 === 0 && <text {...pt(h, 80)} dy="4">{h}</text>}
        </g>)}
        <line x1="160" y1="92" x2={end.x} y2={end.y} stroke={clay} strokeWidth="3" />
        <circle cx={end.x} cy={end.y} r="5" fill={clay} />
        <circle cx="160" cy="92" r="4" fill={teal} />
      </>;
    }
    case "point": {
      const x = 160 + 12 * p.x, y = 92 - 12 * p.y;
      return <>
        <path d="M56 92H264M160 6V178" stroke={axis} />
        <text x="276" y="96">x</text><text x="148" y="14">y</text>
        <circle cx="160" cy="92" r={p.circle ? 60 : 12 * Math.sqrt(13)} fill="none" stroke={teal} strokeDasharray={p.circle ? undefined : "4 3"} />
        <path d={`M160 92H${x}V${y}`} fill="none" stroke={axis} strokeDasharray="3 3" />
        <line x1="160" y1="92" x2={x} y2={y} stroke={clay} strokeWidth="2" />
        <circle cx={x} cy={y} r="4" fill={clay} />
        <text x={x + (p.x >= 0 ? 12 : -12)} textAnchor={p.x >= 0 ? "start" : "end"} y={y - 5}>({p.x}, {p.y})</text>
      </>;
    }
    case "parabola": {
      const f = (x: number) => (p.a * x + p.b) * x + p.c;
      // A linear equation can have a root at ±9 even with the small slider limits.
      const extent = !p.a && p.b && Math.abs(p.c / p.b) > 7 ? 10 : 7.5;
      const x = (u: number) => 160 + 142 * u / extent;
      const scale = Math.max(10, Math.abs(p.c) + 1, p.a ? Math.abs(f(-p.b / (2 * p.a))) + 1 : 0);
      const y = (v: number) => 89 - 78 * v / scale;
      // A quadratic Bézier curve traces the polynomial exactly, even for a double root.
      const left = y(f(-extent)), right = y(f(extent));
      const middle = 2 * y(p.c) - (left + right) / 2;
      const ticks = extent === 10 ? [-9, -6, -3, 0, 3, 6, 9] : [-6, -4, -2, 0, 2, 4, 6];
      return <>
        <path d="M12 89H306M160 4V175" fill="none" stroke={axis} />
        <path d={`M18 ${left}Q160 ${middle} 302 ${right}`} fill="none" stroke={teal} strokeWidth="2.5" />
        {ticks.map(k => <g key={k}>
          <path d={`M${x(k)} 86v6`} stroke={axis} /><text x={x(k)} y="106">{k}</text>
        </g>)}
        <text x="308" y="80">x</text><text x="149" y="14">y</text>
        {p.roots.map(root => <circle key={root} cx={x(root)} cy="89" r="4" fill={clay} />)}
      </>;
    }
    case "integral":
      return <>
        <path d="M32 12V158H300" fill="none" stroke={axis} />
        <text x="24" y="173">0</text><text x="292" y="173">1</text><text x="18" y="26">1</text>
        {range(p.n).map(k => {
          const h = 136 * ((k + 1) / p.n) ** 2;
          return <rect key={k} x={32 + 260 * k / p.n} y={158 - h} width={260 / p.n} height={h}
            fill={k + 1 === p.i ? clay : teal} opacity={k < p.i ? 0.68 : 0.1}
            stroke="var(--sheet)" strokeWidth={0.5} />;
        })}
        <path d="M32 158Q162 158 292 22" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <text x="78" y="34">y = x²</text>
      </>;
    case "interval": {
      const mark = 28 + 264 * (Math.sqrt(2) - p.lo) / (p.hi - p.lo);
      return <>
        <text x="160" y="22">{vi ? "Phóng to đoạn còn lại" : "Zoomed remaining interval"}</text>
        <path d="M28 88H292M28 78V98M292 78V98M160 74V102" stroke={teal} strokeWidth="2" />
        <path d={`M${mark} 60V88`} stroke={clay} strokeWidth="2" /><text x={mark} y="52" fill={clay}>√2</text>
        <text x="28" y="119" textAnchor="start">{p.lo}</text><text x="292" y="119" textAnchor="end">{p.hi}</text>
        <text x="160" y="154">{vi ? "Trung điểm" : "Midpoint"} = {(p.lo + p.hi) / 2}</text>
      </>;
    }
    case "network": {
      const coords: [number, number][] = [[26, 83], [110, 33], [110, 125], [205, 33], [205, 125], [294, 83]];
      return <>
        {network.flatMap((neighbours, i) => neighbours.filter(j => i < j).map(j =>
          <line key={i + "-" + j} x1={coords[i]![0]} y1={coords[i]![1]} x2={coords[j]![0]} y2={coords[j]![1]} stroke={axis} strokeWidth="1.5" />))}
        {coords.map(([x, y], i) => <g key={i}>
          {i === p.target && <circle cx={x} cy={y} r="22" fill="none" stroke={clay} strokeWidth="2" strokeDasharray="3 2" />}
          <circle cx={x} cy={y} r="16" fill={p.current === i ? teal : "var(--sheet)"} stroke={teal} />
          <text x={x} y={y + 4} fill={i === p.current ? "var(--on-accent)" : "currentColor"}>{i}</text>
          <text x={x} y={y + 36}>d={p.dist[i] === -1 ? "·" : p.dist[i]}</text>
        </g>)}
      </>;
    }
  }
}
