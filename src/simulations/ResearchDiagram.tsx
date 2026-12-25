import { binom } from "../lib/math.ts";
import { transformedSample } from "../research/thong-ke.ts";
import { useLang } from "../ui/useLang.ts";
import { Axes, Dot, Line } from "./Marks.tsx";
import { geometric, gradient, transform } from "./math.ts";
import { context, type Values } from "./model.ts";
import { chart, clay, matrixChart, path, teal } from "./plot.ts";
import { MatrixPlot } from "./MatrixPlot.tsx";
import "./simulations.css";

// Read exactly the preset and controls used by "Record". Do not write experiment state here.
export default function ResearchDiagram({ studyId, values }: { studyId: string; values: Values }) {
  const { t, f, approx } = context(useLang(), values);
  let art, caption: string;
  if (studyId === "thong-ke-r-shift" || studyId === "thong-ke-r-scale") {
    const shift = studyId === "thong-ke-r-shift";
    const sample = shift ? transformedSample(1, values.k!) : transformedSample(values.s!, 0);
    const g = chart(0, 5.5, -11, 11);
    art = <Axes g={g} xs={[1, 2, 3, 4, 5]} ys={[-10, -5, 0, 5, 10]} xLabel="x" yLabel="x′">
      <Line from={g.at(0, sample.mean)} to={g.at(5.5, sample.mean)} color={clay} dash="5 5"/>
      {sample.values.map((v, i) => <g key={i}>
        <Line from={g.at(i + 1, sample.mean)} to={g.at(i + 1, v)} width={1.5}/>
        <Dot at={g.at(i + 1, v)} r={5}/>
      </g>)}
    </Axes>;
    const list = sample.values.map(x => f(x)).join(" · ");
    caption = t(
      `Dãy mới ${list}. Nét đứt chỉ trung bình ${f(sample.mean)}. Phương sai ${f(sample.variance)}, độ lệch chuẩn ${approx(sample.sd, 4)}.`,
      `New values ${list}. The dashed line marks the mean ${f(sample.mean)}. Variance ${f(sample.variance)}, standard deviation ${approx(sample.sd, 4)}.`,
    );
  } else if (studyId === "la-r-det" || studyId === "la-r-eigen") {
    const first = studyId === "la-r-det";
    const a = first ? values.k! : 1, d = first ? 1 : 3, b = first ? 0 : values.t!;
    const { area } = transform(a, b, 0, d);
    const g = matrixChart(a, b, 0, d);
    art = <MatrixPlot g={g} a={a} b={b} c={0} d={d}/>;
    caption = first
      ? t(`Hình vuông nét đứt biến thành hình chữ nhật ${f(a)} × 1. Diện tích bằng ${f(area)}.`, `The dashed unit square maps to a ${f(a)} × 1 rectangle with area ${f(area)}.`)
      : t(`Hai cột của ma trận là (1; 0) và (${f(b)}; 3). Đổi t làm cạnh thứ hai nghiêng đi, hai phần tử trên đường chéo vẫn là 1 và 3.`, `Columns are (1, 0) and (${f(b)}, 3). Changing t tilts the second edge while diagonal entries stay at 1 and 3.`);
  } else if (studyId === "ca-r-geom") {
    const r = values.r!;
    const { sums, last, limit } = geometric(r, 20);
    if (limit === null) return null;
    const top = Math.max(1, limit);
    const g = chart(0, 21, 0, top * 1.1);
    const points = sums.map((v, i) => g.at(i + 1, v));
    art = <Axes g={g} xs={[1, 5, 10, 15, 20]} ys={[0, Math.floor(top)]} xLabel="n" yLabel="Sₙ">
      <Line from={g.at(0, limit)} to={g.at(21, limit)} color={clay} dash="5 5"/>
      <path d={path(points)} stroke={teal} fill="none" strokeWidth="1.7"/>
      {points.map((point, i) => <Dot key={i} at={point} r={3.8}/>)}
    </Axes>;
    caption = t(
      `Tổng 20 số hạng đầu là ${approx(last, 4)}. Nét đứt chỉ giới hạn ${approx(limit, 4)} được ghi vào bảng.`,
      `The first 20 terms sum to ${approx(last, 4)}. The dashed line marks the limit ${approx(limit, 4)} recorded in the table.`,
    );
  } else if (studyId === "ca-r-partial") {
    const a = values.a!;
    const { z, dy } = gradient(1, 1, a);
    const g = chart(-1.8, 1.8, -7, 9);
    art = <Axes g={g} xs={[-1, 0, 1]} ys={[-6, -3, 0, 3, 6]} xLabel="y" yLabel="z">
      <path d={g.curve(y => 1 + a * y ** 2)} fill="none" stroke={teal} strokeWidth="3"/>
      <path d={g.curve(y => z + dy * (y - 1))} fill="none" stroke={clay} strokeWidth="2.5" strokeDasharray="6 4"/>
      <Dot at={g.at(1, z)} color={clay} r={6}/>
    </Axes>;
    caption = t(`Giữ x = 1. Tại y = 1, tiếp tuyến nét đứt của z = 1 + ay² có hệ số góc ${f(dy)}. Bảng ghi dùng sai phân gần đúng.`, `Fix x = 1. At y = 1, the dashed tangent to z = 1 + ay² has slope ${f(dy)}. Recorded differences approximate this value.`);
  } else if (studyId === "pa-r-bernoulli" || studyId === "pa-r-binomial" || studyId === "pa-r-variance" || studyId === "pa-r-at-least-one") {
    const n = studyId === "pa-r-binomial" ? 10 : studyId === "pa-r-at-least-one" ? 3 : 1;
    const p = values.p!;
    if (!(p >= 0 && p <= 1)) return null;
    const heights = Array.from({ length: n + 1 }, (_, k) => binom(n, k, p));
    const g = chart(-.6, n + .6, 0, 1.1);
    const width = Math.min(60, g.sx * .7);
    art = <Axes g={g} xs={n === 10 ? [0, 2, 4, 6, 8, 10] : heights.map((_, k) => k)} ys={[0, [.5, f(.5)], 1]} xLabel="k" yLabel="P">
      {heights.map((v, k) => <rect key={k} x={g.x(k) - width / 2} y={g.y(v)} width={width} height={v * g.sy} fill={n === 3 && k === 0 ? clay : teal}/>)}
      {n !== 3 && <Line from={g.at(n * p, 0)} to={g.at(n * p, 1.1)} color={clay} dash="5 4"/>}
    </Axes>;
    if (n === 3) {
      const success = heights.slice(1).reduce((sum, pk) => sum + pk, 0);
      caption = t(
        `Cột k = 0 biểu diễn xác suất cả ba lần đều thất bại ${approx(heights[0]!, 4)}. Tổng ba cột còn lại là ${approx(success, 4)}.`,
        `The bar at k = 0 shows the probability of three failures ${approx(heights[0]!, 4)}. The other three bars sum to ${approx(success, 4)}.`,
      );
    } else if (studyId === "pa-r-variance") {
      caption = t(
        `Nét đứt chỉ kỳ vọng ${f(p)}. Phương sai ${f(p * (1 - p), 4)}.`,
        `The dashed line marks the mean ${f(p)}. Variance ${f(p * (1 - p), 4)}.`,
      );
    } else caption = n === 1
      ? t(`P(X = 0) = ${f(1 - p)} và P(X = 1) = ${f(p)}. Nét đứt chỉ kỳ vọng.`, `P(X = 0) = ${f(1 - p)} and P(X = 1) = ${f(p)}. The dashed line marks the expectation.`)
      : t(`Xác suất có k lần thành công trong 10 phép thử độc lập với p = ${f(p)}. Nét đứt tại kỳ vọng ${f(n * p)}. Phương sai ${f(n * p * (1 - p), 3)}.`, `Probability of k successes in ten independent trials with p = ${f(p)}. Dashed line at mean ${f(n * p)}. Variance ${f(n * p * (1 - p), 3)}.`);
  } else return null;

  return <figure className="sim-research">
    <svg viewBox="0 0 400 248" className="sim-graph" role="img" aria-label={caption}>{art}</svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}
