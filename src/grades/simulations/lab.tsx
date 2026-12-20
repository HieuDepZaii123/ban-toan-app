import type { ReactNode } from "react";
import type { Label } from "../../simulations/catalog.ts";
import { context, slider, type Context, type Experiment } from "../../simulations/model.ts";
import { chart, clay, series, teal } from "../../simulations/plot.ts";
import { Axes, Dot, Line } from "../../simulations/Marks.tsx";

type Caption = `${string}|${string}`;
type Scale = [min: number, max: number, start: number, solution: number, step?: number];
export type Draw = (x: number, y: number, ctx: Context) => ReactNode;
type Activity = Experiment & { title: Label };
export type Labs = Record<string, Activity>;

function label(pair: Caption): Label {
  const split = pair.indexOf("|");
  return [pair.slice(0, split), pair.slice(split + 1)];
}

// The same sampled values drive the graph, the slider and the challenge.
// Keep discrete outcomes as dots, e.g. the number of possible permutations.
function plot(scale: Scale, fn: (x: number) => number) {
  const [min, max, , , step = 1] = scale;
  const xs = series(Math.round((max - min) / step) + 1).map((i) => min + i * step);
  const ys = xs.map(fn);
  const low = Math.min(0, ...ys);
  const high = Math.max(0, ...ys);
  const padding = (high - low || 1) * 0.14;
  const space = (max - min) * 0.08;
  const g = chart(min - space, max + space, low - padding, high + padding);
  const render: Draw = (x, y, { f }) => (
    <Axes
      g={g}
      xs={[
        [min, f(min)],
        [max, f(max)],
      ]}
      ys={[
        [low, f(low)],
        [high, f(high)],
      ]}
      xLabel="x"
      yLabel="y"
    >
      {xs.map((u, i) => (
        <Dot key={i} at={g.at(u, ys[i]!)} r={xs.length > 45 ? 2 : 4} />
      ))}
      <Line from={g.at(x, 0)} to={g.at(x, y)} color={clay} dash="4 3" />
      <Line from={[g.left, g.y(y)]} to={g.at(x, y)} color={teal} dash="4 4" />
      <Dot at={g.at(x, y)} color={clay} r={6} />
    </Axes>
  );
  return { render, g };
}

// # is the current input. Only the displayed expression is interpolated.
// Each result is calculated numerically, including at the endpoints.
export function lab(
  input: Caption,
  scale: Scale,
  output: Caption,
  fn: (n: number) => number,
  expression: string | ((input: number, ctx: Context) => string),
  prompt: Caption,
  picture?: Draw,
): Activity {
  const [min, max, start, solution, step = 1] = scale;
  const from = label(input);
  const to = label(output);
  const goal = fn(solution);
  const graph = picture ? undefined : plot(scale, fn);
  function formula(x: number, ctx: Context) {
    const { f, t } = ctx;
    const arg = x < 0 ? "(" + f(x) + ")" : f(x);
    if (typeof expression === "function") return expression(x, ctx);
    const template = expression.replace(/^max/, t("Số lớn hơn trong ", "Larger of "));
    return t(template.replace(/(\d)\.(\d)/g, "$1,$2"), template).replaceAll("#", arg);
  }
  const near = solution > start ? solution - step : solution + step;
  const target = (i: 0 | 1) => {
    const { approx } = context(i ? "en" : "vi", {});
    const result = approx(goal, 3);
    return to[i] + (result.startsWith("≈") ? " " : " = ") + result;
  };
  return {
    title: [from[0] + " → " + to[0], from[1] + " → " + to[1]],
    controls: { x: slider(...from, start, min, max, step) },
    sweep: "x",
    question: label(prompt),
    goal: [`Tìm giá trị để đạt “${target(0)}”.`, `Find an input that gives “${target(1)}”.`],
    hint: [
      `Thử đặt ${from[0].toLowerCase()} ở ${context("vi", {}).f(near)} rồi tiến một nấc ${solution > start ? "sang phải" : "sang trái"}.`,
      `Try ${from[1].toLowerCase()} at ${context("en", {}).f(near)}, then move one step ${solution > start ? "right" : "left"}.`,
    ],
    examples: [
      { label: [`Thử ${context("vi", {}).f(min)}`, `Try ${min}`], values: { x: min } },
      { label: [`Thử ${context("vi", {}).f(max)}`, `Try ${max}`], values: { x: max } },
    ],
    frame(ctx) {
      const { get, t, f, approx } = ctx;
      const x = get("x");
      const y = fn(x);
      const next = x >= max - step / 2 ? x - step : x + step;
      const answer = approx(y, 3);
      const equation = formula(x, ctx) + (answer.startsWith("≈") ? " " : " = ") + answer;
      return {
        art: picture ? picture(x, y, ctx) : graph!.render(x, y, ctx),
        handles: graph ? [{ at: graph.g.at(x, y), move: (px) => ({ x: graph.g.point(px, 0)[0] }), alt: true }] : undefined,
        equation,
        metrics: [
          [t(...from), f(x)],
          [t(...to), answer],
        ],
        description: `${t(...from)} ${f(x)}. ${t(...to)} ${answer}.`,
        insight: t(
          `Khi đổi từ ${f(x)} sang ${f(next)}, kết quả chuyển từ ${answer} sang ${approx(fn(next), 3)}.`,
          `Changing ${f(x)} to ${f(next)} takes the result from ${answer} to ${approx(fn(next), 3)}.`,
        ),
        reached: Math.abs(y - goal) < 1e-8,
      };
    },
  };
}
