import { expect, test } from "vitest";
import { roundValues } from "./roundValues.ts";
import { grade } from "./triangleCenters.ts";
import { solid, unfold, len, sub, pairs } from "./polyhedron.ts";
test.each([0, 1, 2, 3, 4])("rigid faces, hinge and final net %i", (k) => {
  const b = solid(k, 4, 6);
  for (const f of [0, 0.25, 0.6, 1]) {
    const m = unfold(b, f);
    m.forEach((face, i) =>
      pairs(face).forEach(([p, q], j) => {
        const [a, c] = pairs(b.faces[i]!)[j]!;
        expect(len(sub(q, p))).toBeCloseTo(len(sub(c, a)), 9);
        if (f === 1) expect(len(sub(p, b.net[i]![j]!))).toBeLessThan(1e-8);
      }),
    );
    if (k !== 2 && k !== 4)
      expect(len(sub(m.at(-1)![0]!, m[1]![3]!))).toBeLessThan(1e-8);
  }
});
test.each([0, 1, 2])("round solid volumes %i", (k) => {
  const a = roundValues(k, 3, 6, 0),
    b = roundValues(k, 3, 6, 1),
    c = roundValues(k, 3, 6, 0.5);
  expect(a.below).toBeCloseTo(0);
  expect(b.below).toBeCloseTo(a.V);
  expect(c.below).toBeCloseTo(a.V * (k === 1 ? 7 / 8 : 0.5));
  expect(c.radius).toBeCloseTo(k === 1 ? 1.5 : 3);
});
test.each([0, 1, 2, 3])("accept all three pairs for center %i", (k) => {
  for (const x of [125, 190, 240, 355])
    for (const [a, b] of [
      [0, 1],
      [1, 2],
      [0, 2],
    ] as const)
      expect(grade(x, k, [3 * k + a, 3 * k + b]).proved).toBe(true);
});
test("accidental coincidence in symmetric triangle", () => {
  expect(grade(240, 0, [0, 5])).toMatchObject({ equal: true, proved: false });
  expect(grade(190, 0, [0, 5]).equal).toBe(false);
});
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { RoundLab } from "./RoundLab.tsx";
import { Studio } from "./Studio.tsx";
test("reopen cone with partial net", () => {
  setLang("en");
  render(<RoundLab />);
  const click = (s: string) => fireEvent.click(screen.getByText(s));
  click("Cone");
  fireEvent.change(screen.getByLabelText(/Unfold/), {
    target: { value: "57" },
  });
  click("Save round solid");
  click("Sphere");
  click("Load round solid");
  expect(screen.getByLabelText(/Unfold/)).toHaveValue("57");
  expect(screen.getByText("Cone")).toHaveAttribute("aria-pressed", "true");
});
test("polyhedron hinge can be adjusted and restored", () => {
  setLang("en");
  render(<Studio />);
  const click = (s: string) => fireEvent.click(screen.getByText(s));
  click("Net");
  fireEvent.change(screen.getByLabelText(/Unfold/), {
    target: { value: "37" },
  });
  click("Save solid");
  click("Slice");
  click("Load solid");
  expect(screen.getByLabelText(/Unfold/)).toHaveValue("37");
});
