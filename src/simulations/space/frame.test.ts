import { expect, test } from "vitest";
import { simulations, type SimulationId } from "../catalog.ts";
import { makeFrame } from "./frame.ts";
import { axes, checkAnswer, format } from "./model.ts";
import { spaceTitles } from "./titles.ts";

// Reference calculations independent of the scene builder, including edge cases.
type Check = (a: number, b: number) => [number, number];
const series = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const checks: Record<SimulationId, Check> = {
  add: (a, b) => [a + b, 5 - a + (5 - b)],
  subtract: (a, b) => [a - b, a + 2 - b],
  multiply: (a, b) => [a * b, a * b - b],
  divide: (a, b) => [(a - (a % b)) / b, a - b * Math.floor(a / b)],
  mean: (a, b) => [(a + b) / 2, Math.max(a, b) - (a + b) / 2],
  discount: (a, b) => [a * b * 0.01, 2 * a * (1 - b / 100)],
  gcd: (a, b) => {
    const d = series(Math.min(a, b))
      .filter((k) => !(a % k || b % k))
      .at(-1)!;
    return [d, (a / d) * (b / d)];
  },
  angles: (a, b) => [180 - (a + b), 180 - (180 - a - b)],
  fractions: (a, b) => [a * b, 6 * b - a * b],
  motion: (a, b) => [b / (a - 8), b + (8 * b) / (a - 8)],
  pythagoras: (a, b) => [Math.sqrt(a * a + b * b), 0.5 * a * b],
  discriminant: (a, b) => [(-2 * a) ** 2 - 4 * b, 1 + Math.sign(a * a - b)],
  quadratic: (a, b) => [a * b, 2 * b - b / a],
  ineq: (a, b) => {
    const limit = series(61).find((n) => n * a + b > 60)!;
    return [limit - 1, b + limit * a - 60];
  },
  exp: (a, b) => [a * 2 ** b, 20 * Math.log2(4 * 2 ** b)],
  sequence: (a, b) => {
    const rows = series(b).map((i) => a + 2 * (i - 1));
    return [rows.at(-1)!, rows.reduce((s, n) => s + n, 0)];
  },
  trig: (a, b) => [
    1 + a * (1 + Math.sin((b * Math.PI) / 6)),
    a * Math.abs(Math.cos((b * Math.PI) / 6)),
  ],
  limit: (a, b) => [
    a * 0.5 ** b,
    series(b + 1).reduce((s, i) => s + a / 2 ** i, 0),
  ],
  derivative: (a, b) => [
    a * a * b - 4 * a * b * b + 4 * b ** 3,
    a * a - 8 * a * b + 12 * b * b,
  ],
  survey: (a, b) => [4 * a, 2 + Math.sign(4 * a * a - b * b)],
  integral: (a, b) => {
    const volume = (u: number) => a * u + ((b - a) * u * u) / 16;
    return [volume(8), volume(4)];
  },
  vector: (a, b) => [
    Math.sqrt(a * a + b * b),
    a + b - Math.sqrt(a * a + b * b),
  ],
  analytic: (a, b) => [
    Math.sqrt(4 * a * a - 4 * b * b),
    2 * a - Math.sqrt(4 * a * a - 4 * b * b),
  ],
  triangle: (a, b) => [(b / 3) * a * a, Math.sqrt(b * b + (a * a) / 4)],
  combo: (a, b) => [series(a - 1).reduce((s, k) => s + k, 0) * b, a * b - b],
  probability: (a, b) => {
    const total = series(6)
      .filter((k) => k >= a)
      .flatMap((k) => series(6).map((j) => j + k));
    return [
      total.length,
      (100 * total.filter((n) => n === b).length) / total.length,
    ];
  },
  "thong-ke": (a, b) => {
    const data = series(5).map((i) => a + (i - 3) * b);
    return [
      data.reduce((s, x) => s + x, 0) / 5,
      data.reduce((s, x) => s + (x - a) ** 2, 0) / 5,
    ];
  },
  "linear-algebra": (a, b) => [(2 * a + 2 * (a + b) - 2 * b) / 2, a + b],
  "calculus-advanced": (a, b) => [a * a + b * b, 0.6 * 2 * a + 0.8 * 2 * b],
  growth: (a, b) => [
    10 * (1 + a / 100) ** b,
    10 * (1 + a / 100) ** b - 10 * (1 + (a / 100) * b),
  ],
  secant: (a, b) => [((a + b / 10) ** 2 - a * a) / (b / 10), b / 10],
  riemann: (a, b) => [
    b ** 3 / 3 - b ** 3 / (12 * a * a),
    (100 * (b ** 3 / (12 * a * a))) / (b ** 3 / 3),
  ],
  coins: (a, b) => [a * b, Math.sqrt(10 * b * (a / 10) * (1 - a / 10))],
  bayes: (a, b) => {
    const fp = (10000 - 100 * a) * (1 - (90 + b) / 100);
    return [fp, (100 * 90 * a) / (90 * a + fp)];
  },
  distributions: (a, b) => [(a * b) / 10, a * (b / 10) * (1 - b / 10)],
  sectors: (a, b) => {
    // Diện tích đa giác đều theo công thức dây giày, không qua sin của góc ở tâm.
    const n = 2 * a;
    const pts = series(n).map((k) => [b * Math.cos((2 * Math.PI * k) / n), b * Math.sin((2 * Math.PI * k) / n)]);
    const area = Math.abs(pts.reduce((s, [u, v], i) => { const [p, q] = pts[(i + 1) % n]!; return s + u! * q! - p! * v!; }, 0)) / 2;
    return [area, Math.PI * b * b - area];
  },
  cylinder: (a, b) => {
    const n = 2 * a, half = Math.PI / n;
    // Đáy tam giác: đáy là dây cung 2r·sin(π/n), chiều cao r·cos(π/n).
    const base = n * 0.5 * (2 * 2 * Math.sin(half)) * (2 * Math.cos(half));
    return [base * b, 4 * Math.PI * b];
  },
<<<<<<< HEAD
  compose: (a, b) => {
    // Đếm nghiệm bằng biệt thức của x³ − 3x − u: Δ = 4·27 − 27u² dương thì ba nghiệm.
    const count = (u: number) => { const d = 108 - 27 * u * u; return d > 0 ? 3 : d === 0 ? 2 : 1; };
    const us = b === 1 ? (a === 0 ? [0] : [a, -a]) : b === 2 ? (a === 0 ? [0] : [Math.sqrt(a), -Math.sqrt(a)]) : a > 0 ? [Math.log(a) / Math.log(2)] : [];
    return [us.reduce((s, u) => s + count(u), 0), [2, 4, 0.25][b - 1]!];
  },
  limits: (a, b) => {
    const h = b / 10;
    return a === 1 ? [1, -1] : a === 2 ? [h, -h] : [1 / Math.sqrt(h), -1 / Math.sqrt(h)];
  },
  differential: (a, b) => [2 * a * (b / 10) + (b / 10) ** 2, 2 * a * (b / 10)],
  basis: (a, b) => [Math.hypot(a, b, 2), a + b + 2],
=======
>>>>>>> origin/main
  sphere: (a, b) => {
    // Quy tắc điểm giữa lệch đúng 2πr³ : (3n²) với hàm bậc hai.
    const exact = (4 / 3) * Math.PI * b ** 3;
    return [exact + (2 * Math.PI * b ** 3) / (3 * a * a), 50 / (a * a)];
  },
  "probability-advanced": (a, b) => {
    let scores = [0];
    for (let i = 0; i < a; i++) scores = scores.flatMap((x) => [x, x + b]);
    const mean = scores.reduce((s, x) => s + x, 0) / scores.length;
    return [
      mean,
      scores.reduce((s, x) => s + (x - mean) ** 2, 0) / scores.length,
    ];
  },
};

// The third, everyday problem, checked by counting or by a different route than extra.ts.
const third: Record<SimulationId, (a: number, b: number) => number> = {
  add: (a, b) => a + b - 2 * Math.floor((a + b) / 2),
  subtract: (_a, b) => series(b).length * 5,
  multiply: (a, b) => series(a - 1).length * b * 20,
  divide: (a, b) => b - (a % b),
  mean: (a, b) => 2 * ((a + b) / 2),
  discount: (a, b) => 3 * (a - a * (1 - b / 100)),
  gcd: (a, b) => series(a).length * series(b).length,
  angles: (a) => 90 + (90 - a),
  fractions: (a) => (a / 6) * 100,
  motion: (a, b) => (b / (a - 8)) * 8,
  pythagoras: (a, b) => a + b + Math.hypot(a, b),
  discriminant: (a, b) =>
    Math.min(
      ...series(41).map((i) => {
        const x = a + (i - 21) / 10;
        return x * x - 2 * a * x + b;
      }),
    ),
  growth: (a) => 10 * (1 + a / 100) - 10,
  secant: (a, b) => (2 * a + b / 10) * (b / 10),
  coins: (a, b) => 10 * b - 10 * b * (a / 10),
  riemann: (_a, b) => b ** 2,
  bayes: (a, b) =>
    ((10000 * a) / 100) * 0.9 + (10000 - 100 * a) * (1 - (90 + b) / 100),
  quadratic: (a) => 4 * a - 2 * a,
  ineq: (a, b) => b + a * (series(61).find((n) => n * a + b > 60)! - 1),
  exp: (a, b) => 2 * (a * 2 ** b),
  sequence: (a, b) => 50 * series(b).reduce((s, i) => s + a + 2 * (i - 1), 0),
  trig: (a) => a + 1 + a,
  limit: (a) => a - a / 2,
  derivative: (a, b) => a * a - 4 * a * b + 4 * b * b,
  survey: (a) =>
    Math.max(
      ...series(201).map((i) => {
        const x = -2 + (i - 1) / 100;
        return x < 0 ? a * (x ** 3 - 3 * x) : -Infinity;
      }),
    ),
  integral: (a, b) => a + (b - a) / 2,
  vector: (a, b) => (Math.atan(b / a) * 180) / Math.PI,
  analytic: (a, b) => a - Math.abs(b),
  triangle: (a) => a ** 2,
  combo: (a, b) => (((a + 1) * a) / 2 - (a * (a - 1)) / 2) * b,
  probability: (a, b) =>
    series(6).filter((k) => k >= a && b - k >= 1 && b - k <= 6).length,
  "thong-ke": (a, b) => a + 2 * b - (a - 2 * b),
  "linear-algebra": (a, b) => a * 2 + b,
  "calculus-advanced": (a, b) => Math.hypot(2 * a, 2 * b),
  "probability-advanced": (a, b) => b * a,
  distributions: (a, b) => Math.sqrt((a * b * (10 - b)) / 100),
<<<<<<< HEAD
  compose: (_a, b) => (b === 1 ? 2 : 4),
  limits: (a, b) => (a === 1 ? 2 : a === 2 ? (2 * b) / 10 : 2 * Math.sqrt(10 / b)),
  differential: (_a, b) => (b * b) / 100,
  basis: (a) => 0 - a,
=======
>>>>>>> origin/main
  sectors: (_a, b) => Math.PI * 2 * b,
  cylinder: (_a, b) => Math.PI * 2 * 2 * b * 1000,
  sphere: (_a, b) => 2 * Math.PI * b * (2 * b),
};

test.each(simulations)(
  "all three applied problems follow all slider positions for $id",
  ({ id }) => {
    const [x, y] = axes[id];
    expect(spaceTitles[id].every(Boolean)).toBe(true);
    const initial = makeFrame(id, x[4], y[4], "vi");
    const en = makeFrame(id, x[4], y[4], "en");
    expect(initial.shapes.length).toBeGreaterThan(0);
    expect(initial.shapes).toEqual(en.shapes);
    expect(initial.shapes).not.toEqual(makeFrame(id, x[2], y[2], "vi").shapes);
    expect(initial.tasks).toHaveLength(3);
    for (let i = 0; i < 3; i++) {
      expect(en.tasks[i]!.prompt).not.toBe(initial.tasks[i]!.prompt);
      expect(en.tasks[i]!.answer).toBe(initial.tasks[i]!.answer);
    }
    for (let a = x[2]; a <= x[3]; a++)
      for (let b = y[2]; b <= y[3]; b++) {
        const frame = makeFrame(id, a, b, "vi");
        const expected = [...checks[id](a, b), third[id](a, b)];
        for (const [i, q] of frame.tasks.entries()) {
          expect(q.answer).toBeCloseTo(expected[i]!, 8);
          expect(checkAnswer(format(q.answer, "vi"), q.answer)).toBe(true);
          expect(checkAnswer(format(q.answer, "en"), q.answer)).toBe(true);
          expect(checkAnswer(String(q.answer + 1), q.answer)).toBe(false);
        }
        const valid = frame.shapes.every((shape) => {
          if (shape.kind === "box")
            return (
              shape.size.every((v) => v > 0) &&
              shape.center.every(Number.isFinite)
            );
          if (shape.kind === "ball")
            return shape.radius > 0 && shape.center.every(Number.isFinite);
          if (shape.kind === "rod")
            return (
              shape.radius > 0 &&
              [...shape.from, ...shape.to].every(Number.isFinite)
            );
          return shape.points.flat().every(Number.isFinite);
        });
        expect(valid).toBe(true);
      }
  },
);
test("rejects empty, malformed and non-decimal inputs even when the answer is zero", () => {
  for (const s of ["", "  ", "-", "0x0", "0,0.0", "0 kg", "Infinity", "0e2"])
    expect(checkAnswer(s, 0)).toBe(false);
  expect(checkAnswer("0.004", 0)).toBe(false);
  expect(checkAnswer("-2,75", -2.75)).toBe(true);
  expect(checkAnswer("1.41", Math.SQRT2)).toBe(true);
  expect(checkAnswer("1.42", Math.SQRT2)).toBe(false);
});
