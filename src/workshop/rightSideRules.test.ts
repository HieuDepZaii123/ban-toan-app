import { expect, test, vi } from "vitest";
import { deduce, canonicalKey, explainSynthetic } from "./deductive.ts";
import { rightSideRules } from "./rightSideRules.ts";

test("two right isosceles triangles on opposite ends of AB", () => {
  const db = deduce([
    { shape: "rightIso", anchors: ["A", "B"], outputs: { C: "C" }, sides: 3 },
    { shape: "rightIso", anchors: ["B", "A"], outputs: { C: "D" }, sides: 3 },
  ]);
  const proof = explainSynthetic("equal", ["B", "C", "A", "D"], db);
  expect(proof?.some((s) => s.en.includes("both legs"))).toBe(true);
  expect(
    explainSynthetic("congruent", ["A", "B", "C", "B", "A", "D"], db),
  ).toBeTruthy();
  expect(
    explainSynthetic("similar", ["A", "B", "C", "B", "A", "D"], db),
  ).toBeTruthy();
  expect(
    explainSynthetic("equalArea", ["A", "B", "C", "B", "A", "D"], db),
  ).toBeTruthy();
});
function fixture() {
  return deduce([
    { shape: "right", anchors: ["A", "B"], outputs: { C: "C" }, sides: 3 },
    { shape: "right", anchors: ["D", "E"], outputs: { C: "F" }, sides: 3 },
  ]);
}
function run(...given: string[]) {
  const db = fixture();
  for (const s of given) {
    const key = canonicalKey("equal", [...s]);
    db.facts.set(key, {
      key,
      kind: "equal",
      names: [...s],
      vi: s,
      en: s,
      deps: [],
    });
  }
  const emit = vi.fn();
  rightSideRules(db, canonicalKey, emit);
  return emit;
}
test.each([
  ["BCEF", "ABDE", "ACDF"],
  ["BCFE", "ABDF", "ACDE"],
  ["ACDF", "ABDE", "BCEF"],
])("match sides %s and %s", (a, b, c) => {
  const calls = run(a, b).mock.calls;
  expect(calls).toHaveLength(1);
  expect(canonicalKey("equal", calls[0]!.slice(1, 5))).toBe(
    canonicalKey("equal", [...c]),
  );
  expect(calls[0]![7]).toHaveLength(4);
});
test("one equality or hypotenuse matched to a leg cannot certify congruence", () => {
  expect(run("BCEF")).not.toHaveBeenCalled();
  expect(run("ABEF", "BCDE")).not.toHaveBeenCalled();
  expect(run("ABDE", "ACDE")).not.toHaveBeenCalled();
});
test("respect admissibility filter", () => {
  const db = deduce(
    [
      { shape: "rightIso", anchors: ["A", "B"], outputs: { C: "C" }, sides: 3 },
      { shape: "rightIso", anchors: ["B", "A"], outputs: { C: "D" }, sides: 3 },
    ],
    (f) => f.kind !== "perpendicular",
  );
  expect(db.facts.has(canonicalKey("equal", [..."BCAD"]))).toBe(false);
});
