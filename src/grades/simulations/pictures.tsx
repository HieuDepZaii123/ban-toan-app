import { Dot, Line } from "../../simulations/Marks.tsx";
import { clay, ink, path, polar, series, soft, teal } from "../../simulations/plot.ts";
import type { Point } from "../../simulations/model.ts";

export function text(x: number, y: number, value: string | number, size = 17) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight="600" textAnchor="middle" fill={ink}>
      {value}
    </text>
  );
}

export function counters(n: number, total = 10, columns = 5) {
  const rows = Math.ceil(total / columns);
  const gap = Math.min(330 / columns, 167 / rows, 54);
  return (
    <>
      {series(total).map((i) => (
        <circle
          key={i}
          cx={200 + ((i % columns) - (columns - 1) / 2) * gap}
          cy={108 + (Math.floor(i / columns) - (rows - 1) / 2) * gap}
          r={gap * 0.35}
          fill={i < n ? teal : "none"}
          stroke={i < n ? teal : soft}
          strokeWidth="2"
        />
      ))}
      {text(200, 225, n + " / " + total, 21)}
    </>
  );
}

export function places(value: number) {
  const digits = String(value).split("");
  const step = Math.min(320 / digits.length, 82);
  return (
    <>
      {digits.map((digit, i) => {
        const x = 200 + (i - (digits.length - 1) / 2) * step;
        return (
          <g key={i}>
            <Line from={[x, 32]} to={[x, 185]} color={soft} width={1} />
            {series(+digit).map((j) => (
              <rect key={j} x={x - 15} y={170 - j * 16} rx={5} width={30} height={13} fill={i % 2 ? clay : teal} />
            ))}
            {text(x, 215, digit, 23)}
          </g>
        );
      })}
    </>
  );
}

export function bars(values: number[], names: string[] = [], joined = false) {
  const peak = Math.max(...values, 1);
  const width = 330 / values.length;
  const points: Point[] = values.map((v, i) => [35 + width * (i + 0.5), 192 - (146 * v) / peak]);
  return (
    <>
      <Line from={[29, 192]} to={[371, 192]} color={soft} />
      {joined && <path d={path(points)} stroke={teal} strokeWidth={3} fill="none" />}
      {points.map(([x, y], i) => (
        <g key={i}>
          {joined ? (
            <Dot at={[x, y]} r={6} />
          ) : (
            <rect x={x - width * 0.31} y={y} width={width * 0.62} height={192 - y} rx={4} fill={i === 0 ? clay : teal} />
          )}
          {text(x, y - 13, Math.round(values[i]! * 100) / 100)}
          {text(x, 217, names[i] ?? String.fromCharCode(i + 65))}
        </g>
      ))}
    </>
  );
}

export function strip(part: number, total: number, y = 100) {
  const width = 320 / total;
  return (
    <g>
      {series(total).map((i) => (
        <rect
          key={i}
          x={40 + width * i}
          y={y}
          width={width - 2}
          height={42}
          rx={3}
          fill={i < part ? teal : "none"}
          stroke={soft}
        />
      ))}
      {text(200, y + 66, part + "/" + total)}
    </g>
  );
}

export function pie(share: number) {
  const [x, y] = polar(200, 121, 91, 90 - share * 360);
  return (
    <>
      <circle cx="200" cy="121" r="91" fill={teal} fillOpacity=".14" stroke={teal} strokeWidth="2" />
      {share === 1 ? (
        <circle cx="200" cy="121" r="91" fill={clay} />
      ) : (
        <path d={`M200 121V30 A91 91 0 ${share > 0.5 ? 1 : 0} 1 ${x} ${y}Z`} fill={clay} />
      )}
      <Dot at={[200, 121]} />
    </>
  );
}

export function ruler(n: number, min = 0, max = 10, compare = 0) {
  const x = (u: number) => 35 + (330 * (u - min)) / (max - min);
  const ticks = max - min < 1 ? 5 : max - min <= 5 ? Math.round((max - min) * 2) : 10;
  return (
    <>
      <Line from={[35, 139]} to={[365, 139]} color={soft} />
      {series(ticks + 1).map((i) => {
        const p = min + (i * (max - min)) / ticks;
        return (
          <g key={i}>
            <Line from={[x(p), 132]} to={[x(p), 148]} color={soft} width={1.4} />
            {text(x(p), 170, Number(p.toFixed(2)), 14)}
          </g>
        );
      })}
      <Line from={[x(compare), 105]} to={[x(n), 105]} width={9} />
      <Dot at={[x(compare), 105]} />
      <Dot at={[x(n), 105]} r={8} color={clay} />
      {text(x(n), 76, n)}
    </>
  );
}

export function face(hour: number) {
  return (
    <>
      <circle cx="200" cy="124" r="108" fill="none" stroke={soft} strokeWidth="2" />
      {series(12).map((i) => {
        const [x, y] = polar(200, 124, 90, 90 - i * 30);
        return <g key={i}>{text(x, y + 5, i || 12, 16)}</g>;
      })}
      <Line from={[200, 124]} to={polar(200, 124, 57, 90 - hour * 30)} width={7} />
      <Line from={[200, 124]} to={polar(200, 124, 76, 90 - hour * 360)} width={4} color={clay} />
      <Dot at={[200, 124]} />
    </>
  );
}

export function polygon(sides: number, radius = 94) {
  const points = series(sides).map((i) => polar(200, 121, radius, 90 + (i * 360) / sides));
  return (
    <>
      <path d={path(points, true)} fill={teal} fillOpacity=".15" stroke={teal} strokeWidth="3" />
      {points.map((p, i) => (
        <Dot key={i} at={p} color={clay} />
      ))}
    </>
  );
}

export function rectangle(w: number, h: number, shift = 0) {
  const x = 200 - (w + shift) / 2;
  const y = 123 - h / 2;
  return (
    <>
      <path
        d={path(
          [
            [x, y + h],
            [x + w, y + h],
            [x + w + shift, y],
            [x + shift, y],
          ],
          true,
        )}
        stroke={teal}
        strokeWidth={3}
        fill={teal}
        fillOpacity=".12"
      />
      <Line from={[x + shift, y]} to={[x + shift, y + h]} dash="4 4" color={clay} />
      {text(x + shift + w / 2, y - 10, "a")}
      {text(x + shift - 14, 128, "h")}
    </>
  );
}

export function circle(r: number, tangent = false) {
  return (
    <>
      <circle cx="180" cy="124" r={r} fill={teal} fillOpacity=".12" stroke={teal} strokeWidth="3" />
      <Line from={[180, 124]} to={[180 + r, 124]} color={clay} />
      <Dot at={[180, 124]} />
      <Dot at={[180 + r, 124]} color={clay} />
      {tangent && <Line from={[180 + r, 27]} to={[180 + r, 221]} />}
      {text(180 + r / 2, 109, "r")}
    </>
  );
}

export function angle(degrees: number, project = false) {
  const c: Point = [200, 124];
  const tip = polar(...c, 96, degrees);
  return (
    <>
      <circle cx={200} cy={124} r={96} stroke={soft} fill="none" opacity={0.4} />
      <Line from={[87, 124]} to={[317, 124]} color={soft} width={1.5} />
      {project && (
        <>
          <Line from={[200, 18]} to={[200, 230]} color={soft} width={1.5} />
          <Line from={tip} to={[tip[0], 124]} color={clay} dash="4 3" />
        </>
      )}
      <path d={path(series(61).map((i) => polar(...c, 34, (i * degrees) / 60)))} stroke={clay} strokeWidth="3" fill="none" />
      <Line from={c} to={tip} width={4} />
      <Dot at={tip} color={clay} />
      <Dot at={c} />
      {text(345, 43, degrees + "°")}
    </>
  );
}

export function triangle(x: number, y: number, twin = false) {
  const a: Point = [twin ? 22 : 66, 202],
    b: Point = [twin ? 168 : 334, 202],
    c: Point = [x, y];
  const pts = [a, b, c];
  return (
    <>
      <path d={path(pts, true)} fill={teal} fillOpacity=".14" stroke={teal} strokeWidth={3} />
      <Line from={c} to={[c[0], 202]} color={clay} dash="4 4" />
      {twin && (
        <path
          d={path(
            pts.map(([u, v]) => [400 - u, v]),
            true,
          )}
          stroke={clay}
          strokeWidth={3}
          fill={clay}
          fillOpacity=".12"
        />
      )}
      {pts.map((p, i) => (
        <Dot key={i} at={p} />
      ))}
    </>
  );
}
