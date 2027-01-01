import { expect, test } from "vitest";
import { SHAPES, solveSolid, type Answer } from "./solidSolver.ts";
import { cross, dot, eyeOf, len, lookFrom, parallelSlice, sub, unit, visualize, type Arg, type Corner } from "./spaceView.ts";

const solve = (id: string, query: string) => {
  const shape = SHAPES.find((s) => s.id === id)!;
  const r = solveSolid(id, {}, "height", "a", shape.aux, query);
  if (!r.ok) throw new Error(r.message);
  const a = r.solved.answers[0] as Answer;
  const v = visualize(r.solved.P, a.marks.slice(0, 2) as [Arg, Arg], a.label.startsWith("góc"), a.value, 2);
  if (!v) throw new Error(query);
  return { a, v, solved: r.solved };
};
const degrees = (c: Corner) =>
  (Math.acos(dot(unit(sub(c.a, c.v)), unit(sub(c.b, c.v)))) * 180) / Math.PI;

test("every exam question on every solid gets a drawing that agrees with the computed answer", () => {
  for (const shape of SHAPES) {
    const r = solveSolid(shape.id, {}, "height", "a", shape.aux, shape.questions.join("\n"));
    expect(r.ok).toBe(true);
    if (!r.ok) continue;
    for (const a of r.solved.answers) {
      if ("error" in a) continue;
      const v = visualize(r.solved.P, a.marks.slice(0, 2) as [Arg, Arg], a.label.startsWith("góc"), a.value, 2);
      expect(v, `${shape.id} ${a.query}`).not.toBeNull();
      if (v!.angle && a.value.endsWith("°")) expect(degrees(v!.angle)).toBeCloseTo(Number(a.value.replace("°", "").replace(",", ".")), 1);
      // Hướng nhìn đúng kích thước: vuông góc với mặt phẳng chứa góc, hoặc vuông góc với đoạn cần đo.
      if (v!.angle) expect(Math.abs(dot(unit(cross(sub(v!.angle.a, v!.angle.v), sub(v!.angle.b, v!.angle.v))), v!.view))).toBeCloseTo(1, 6);
      const perp = v!.segs.find((s) => s.role === "perp");
      if (perp && v!.kind === "distance") expect(Math.abs(dot(unit(sub(perp.a, perp.b)), v!.view))).toBeLessThan(1e-6);
      expect(v!.steps.at(-1)![0]).toContain(a.value);
    }
  }
});

test("the angle between SC and the base follows the textbook: foot A, projection CA, angle SCA", () => {
  const { v } = solve("chop-vuong-hcn", "góc(SC, (ABCD))");
  expect(Object.keys(v.points)).toEqual([]);
  expect(v.steps[1]![0]).toContain("hạ SA vuông góc");
  expect(v.steps[2]![0]).toContain("CA là hình chiếu");
  expect(v.steps[3]![0]).toContain("góc SCA");
});

test("the dihedral angle uses the midpoint of CD and the centre O, viewed along CD", () => {
  const { v, solved } = solve("chop-deu-4", "góc((SCD), (ABCD))");
  expect(v.steps[3]![0]).toContain("góc SIO");
  const cd = unit(sub(solved.P.D!, solved.P.C!));
  expect(Math.abs(dot(cd, v.view))).toBeCloseTo(1, 6);
});

test("skew lines show their common perpendicular with the right length", () => {
  const { v } = solve("chop-deu-4", "d(AB, SC)");
  const perp = v.segs.find((s) => s.role === "perp")!;
  expect(len(sub(perp.a, perp.b))).toBeCloseTo((2 * Math.sqrt(5)) / 5, 9);
});

test("looking from a direction and reading it back gives the same direction", () => {
  for (const d of [{ x: 1, y: 2, z: 3 }, { x: -1, y: 0.5, z: 0.2 }, { x: 0, y: -1, z: 0 }]) {
    expect(len(sub(eyeOf(lookFrom(d)), unit(d)))).toBeLessThan(1e-9);
  }
});

test("slices of a pyramid shrink with the square of the ratio; prism slices stay equal", () => {
  const pyramid = solveSolid("chop-deu-4", {}, "height", "a", "", "");
  const prism = solveSolid("lang-tru-deu-3", {}, "height", "a", "", "");
  if (!pyramid.ok || !prism.ok) throw new Error("solve");
  expect(parallelSlice(pyramid.solved.built, 0.5).ratio).toBeCloseTo(0.25);
  const top = parallelSlice(pyramid.solved.built, 1).pts;
  expect(len(sub(top[0]!, pyramid.solved.P.S!))).toBeLessThan(1e-9);
  expect(parallelSlice(prism.solved.built, 0.3).ratio).toBe(1);
  expect(parallelSlice(prism.solved.built, 0.3).pts[0]!.z).toBeCloseTo(0.3 * prism.solved.built.height);
});

test("own points can divide a segment in a ratio and feed a question", () => {
  const shape = SHAPES.find((s) => s.id === "chop-vuong-hcn")!;
  const r = solveSolid(shape.id, {}, "height", "a", "N: trên SC, SN = 2NC\nK: SK = 1/3 SD", "d(N, (ABCD))\nd(K, (ABCD))");
  if (!r.ok) throw new Error(r.message);
  const [n, k] = r.solved.answers as Answer[];
  // SA = a√2, nên N cách đáy SA/3 và K cách đáy 2SA/3.
  expect(n!.value).toBe("a√2/3");
  expect(k!.value).toBe("2a√2/3");
  const v = visualize(r.solved.P, n!.marks.slice(0, 2) as [Arg, Arg], false, n!.value, 2);
  expect(v!.steps.at(-1)![0]).toContain("a√2/3");
  expect(r.solved.steps.join(" ")).toContain("$N$ nằm trên $SC$");
});
