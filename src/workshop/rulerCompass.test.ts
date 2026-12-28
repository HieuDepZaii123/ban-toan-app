import { expect, test } from "vitest";
import { CHALLENGES } from "./challenges.ts";
import { apply, build, decode, encode, start, type Board, type P, type Step } from "./rulerCompass.ts";

const find = (b: Board, p: P) => b.points.findIndex((q) => Math.hypot(q.x - p.x, q.y - p.y) < 1e-3);

function solve(id: string): { board: Board; steps: Step[] } {
  const c = CHALLENGES.find((x) => x.id === id)!;
  const board = start(c.points, c.lines);
  const steps: Step[] = [];
  for (const [kind, u, v] of c.solution) {
    const i = find(board, u), j = find(board, v);
    expect(i, `${id}: point for step ${steps.length + 1}`).toBeGreaterThanOrEqual(0);
    expect(j, `${id}: point for step ${steps.length + 1}`).toBeGreaterThanOrEqual(0);
    const step: Step = kind === "line" ? { kind, a: i, b: j } : { kind, c: i, p: j };
    expect(apply(board, step)).toBe(true);
    steps.push(step);
  }
  return { board, steps };
}

test.each(CHALLENGES.map((c) => c.id))("challenge %s is solvable in its target number of steps", (id) => {
  const c = CHALLENGES.find((x) => x.id === id)!;
  expect(c.done(start(c.points, c.lines))).toBe(false);
  const { board, steps } = solve(id);
  expect(steps).toHaveLength(c.par);
  expect(c.done(board)).toBe(true);
});

test("two circles of radius AB meet at the two apexes of the equilateral triangles", () => {
  const board = start([{ x: 0, y: 0 }, { x: 2, y: 0 }]);
  apply(board, { kind: "circle", c: 0, p: 1 });
  apply(board, { kind: "circle", c: 1, p: 0 });
  const ys = board.points.slice(2).map((p) => p.y).sort((a, b) => a - b);
  expect(board.points.slice(2).every((p) => Math.abs(p.x - 1) < 1e-9)).toBe(true);
  expect(ys[0]).toBeCloseTo(-Math.sqrt(3));
  expect(ys[1]).toBeCloseTo(Math.sqrt(3));
});

test("a step that repeats a figure, or uses one point twice, is refused and changes nothing", () => {
  const board = start([{ x: 0, y: 0 }, { x: 2, y: 0 }], [[0, 1]]);
  expect(apply(board, { kind: "line", a: 1, b: 0 })).toBe(false);
  expect(apply(board, { kind: "circle", c: 0, p: 0 })).toBe(false);
  expect(apply(board, { kind: "circle", c: 0, p: 9 })).toBe(false);
  expect(board.objects).toHaveLength(1);
  expect(board.points).toHaveLength(2);
});

test("a share code rebuilds the same steps and rejects anything else", () => {
  const { steps } = solve("tam-giac-deu");
  const code = encode(steps);
  expect(decode(code)).toEqual(steps);
  const c = CHALLENGES[0]!;
  expect(c.done(build(c.points, c.lines, decode(code)).board)).toBe(true);
  expect(decode("l0-1.x2")).toEqual([]);
  expect(decode("<script>")).toEqual([]);
  expect(build(c.points, c.lines, decode("c0-1.c0-7")).used).toBe(1);
});
