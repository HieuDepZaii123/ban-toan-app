import { expect, test } from "vitest";
import { SHAPES, solveSolid } from "./solidSolver.ts";

const solve = (id: string, mode: string, questions: string, aux = "", values: Record<string, string> = {}) => {
  const r = solveSolid(id, values, mode, "a", aux, questions);
  if (!r.ok) throw new Error(r.message);
  return r.solved.answers.map((a) => {
    if ("error" in a) throw new Error(a.error);
    return a;
  });
};

test("derives BC ⊥ (SAB) and the altitude AH for d(A, (SBC))", () => {
  const [a] = solve("chop-vuong-hcn", "sc-angle", "d(A, (SBC))");
  const text = a!.synthetic!.join("\n");
  expect(text).toContain("BC \\perp (SAB)");
  expect(text).toContain("(SBC) \\perp (SAB)");
  expect(text).toContain("AH \\perp (SBC)");
  expect(a!.synthetic!.at(-1)).toContain("\\frac{2a\\sqrt{5}}{5}");
  expect(a!.extra!.H).toBeDefined();
});

test("moves the point: d(A, (SCD)) = 2 d(O, (SCD)) in a regular pyramid", () => {
  const [a] = solve("chop-deu-4", "edge-angle", "d(A, (SCD))");
  const text = a!.synthetic!.join("\n");
  expect(text).toContain("cắt $(SCD)$ tại $C$");
  expect(text).toContain("= 2$");
  expect(text).toContain("\\frac{a\\sqrt{42}}{7}");
});

test("skew lines reduce to a parallel plane", () => {
  const [a] = solve("chop-deu-4", "edge-angle", "d(AB, SC)");
  expect(a!.synthetic![0]).toContain("AB \\parallel CD \\subset (SCD)");
});

test("angles use the projection and the three perpendiculars theorem", () => {
  const [line, planes] = solve("chop-vuong-hcn", "sc-angle", "góc(SC, (SAB))\ngóc((SBD), (ABCD))");
  expect(line!.synthetic!.join("\n")).toContain("hình chiếu của $SC$ là $SB$");
  const t = planes!.synthetic!.join("\n");
  expect(t).toContain("BD \\perp (SAE)");
  expect(t).toContain("\\widehat{SEA}");
});

test("a cube uses AC ⊥ BD only because AB = AD", () => {
  const [cube] = solve("hop", "height", "d(A, (A'BD))");
  expect(cube!.synthetic!.join("\n")).toContain("(ACC'A')");
  const [box] = solve("hop", "height", "d(A, (A'BD))", "", { b: "2a" });
  expect(box!.synthetic).toBeUndefined();
});

test("every synthetic distance ends on the same value as the coordinate check", () => {
  for (const shape of SHAPES)
    for (const mode of shape.modes) {
      const answers = solve(shape.id, mode.id, shape.questions.join("\n"), shape.aux);
      for (const a of answers) {
        if (!a.synthetic || !a.label.startsWith("d(")) continue;
        const coord = /= ([^=]+)\$\.$/.exec(a.steps.at(-1)!)![1]!;
        expect(a.synthetic.at(-1), `${shape.id}/${mode.id} ${a.query}`).toContain(coord);
      }
    }
});
