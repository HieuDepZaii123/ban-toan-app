import { Arrow, Axes, Dot, Line } from "./Marks.tsx";
import { transform } from "./math.ts";
import { clay, path, soft, teal, type Chart } from "./plot.ts";

export function MatrixPlot({ g, a, b, c, d }: { g: Chart; a: number; b: number; c: number; d: number }) {
  const { apply } = transform(a, b, c, d);
  const map = (x: number, y: number) => g.at(...apply(x, y));
  return <Axes g={g} xs={[-4, -2, 0, 2, 4]} ys={g.yMax >= 4 ? [-4, -2, 0, 2, 4] : [-2, 0, 2]}>
    <rect x={g.x(0)} y={g.y(1)} width={g.sx} height={g.sy} stroke={soft} strokeWidth="2" strokeDasharray="4 3" fill="none"/>
    <path d={path([map(0, 0), map(1, 0), map(1, 1), map(0, 1)], true)} fill={teal} fillOpacity=".17" stroke={teal} strokeWidth="2"/>
    <Line from={map(.5, 0)} to={map(.5, 1)} width={1.3} dash="2 3"/>
    <Line from={map(0, .5)} to={map(1, .5)} width={1.3} dash="2 3"/>
    <Line from={map(1, 0)} to={map(1, 1)} color={clay} width={2}/>
    <Arrow from={map(0, 0)} to={map(1, 0)}/>
    <Arrow from={map(0, 0)} to={map(0, 1)} color={clay}/>
    <Dot at={map(1, 1)} r={3.5} color={soft}/>
  </Axes>;
}
