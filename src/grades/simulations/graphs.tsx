import { Axes, Dot, Line } from "../../simulations/Marks.tsx";
import { chart, clay, ink, path, teal } from "../../simulations/plot.ts";
import { text } from "./pictures.tsx";

type Interval = [number, number];
type Fn = (x: number) => number;
export function curve(x: number, fn: Fn, xs: Interval, ys: Interval, second?: Fn, mirror = false) {
  const g = chart(...xs, ...ys);
  const y = fn(x);
  return (
    <Axes g={g} xs={xs} ys={ys}>
      <path d={g.curve(fn)} fill="none" stroke={teal} strokeWidth="3" />
      {second && <path d={g.curve(second)} fill="none" stroke={clay} strokeWidth="2.5" />}
      <Line from={g.at(x, 0)} to={g.at(x, y)} dash="5 3" color={ink} />
      {mirror && (
        <>
          <Dot at={g.at(-x, y)} />
          <Line from={g.at(-x, y)} to={g.at(x, y)} dash="4 4" />
        </>
      )}
      <Dot at={g.at(x, y)} r={6} color={clay} />
    </Axes>
  );
}

export function venn(overlap: number) {
  const d = 85 - 5 * overlap;
  return (
    <>
      <circle cx={200 - d} cy="126" r="85" fill={teal} fillOpacity=".18" stroke={teal} strokeWidth="2" />
      <circle cx={200 + d} cy="126" r="85" fill={clay} fillOpacity=".18" stroke={clay} strokeWidth="2" />
      {text(92, 127, 10 - overlap)}
      {text(200, 127, overlap)}
      {text(308, 127, 10 - overlap)}
      {text(110, 29, "A")}
      {text(290, 29, "B")}
    </>
  );
}

export function box(h: number, pyramid = false) {
  const base: [number, number][] = [
    [66, 201],
    [249, 201],
    [331, 147],
    [148, 147],
  ];
  const top: [number, number][] = pyramid ? [[200, 174 - h]] : base.map(([x, y]) => [x, y - h]);
  return (
    <>
      <path d={path(base, true)} fill={teal} fillOpacity=".18" stroke={teal} strokeWidth="2" />
      <path d={path(top, true)} fill={clay} fillOpacity=".18" stroke={clay} strokeWidth="2" />
      {base.map((p, i) => (
        <Line key={i} from={p} to={top[pyramid ? 0 : i]!} color={teal} dash={i === 3 ? "4 4" : undefined} />
      ))}
      <Line from={[200, 174]} to={[200, 174 - h]} dash="5 3" color={clay} />
      {text(215, 169 - h / 2, "h")}
    </>
  );
}

export function planePoint(x: number, y: number, bound: number, shade = false) {
  const g = chart(-1, bound + 1, -1, bound + 1, true);
  return (
    <Axes g={g} xs={[0, bound]} ys={[bound]}>
      {shade && (
        <path d={path([g.at(0, 0), g.at(bound, 0), g.at(0, bound)], true)} fill={teal} fillOpacity=".18" stroke={teal} />
      )}
      <Line from={g.at(0, 0)} to={g.at(x, y)} width={3} />
      <Line from={g.at(x, 0)} to={g.at(x, y)} dash="3 4" color={clay} />
      <Dot at={g.at(x, y)} color={clay} r={6} />
    </Axes>
  );
}
