import {expect, test} from "vitest";
import {gradeWritten} from "./writtenProof.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";

const points: Named[] = [
  {name: "A", x: 0, y: 0},
  {name: "B", x: 4, y: 0},
  {name: "M", x: 2, y: 0},
];
const links: FigureLink[] = [{shape: "mid", anchors: ["A", "B"], outputs: {M: "M"}, sides: 2}];

test("grades a complete Vietnamese midpoint proof line by line", () => {
  const result = gradeWritten(
    "M là trung điểm của AB vì cách dựng\nAM = MB vì trung điểm",
    {kind: "equal", names: ["A", "M", "M", "B"]},
    points,
    links,
    true,
  );
  expect(result.complete).toBe(true);
  expect(result.lines.map((line) => line.valid)).toEqual([true, true]);
  expect(result.lines[0]!.message).toBe("Bước hợp lệ.");
});

test("grades an English proof and reports an unsupported or false line", () => {
  const goal = {kind: "midpoint" as const, names: ["A", "B", "M"]};
  expect(
    gradeWritten("M is the midpoint of AB by construction", goal, points, links, false).complete,
  ).toBe(true);
  const bad = gradeWritten(
    "M is the midpoint of AB by construction\nAB = AM by construction",
    {kind: "equal", names: ["A", "B", "A", "M"]},
    points,
    links,
    false,
  );
  expect(bad.complete).toBe(false);
  expect(bad.lines[0]!.valid).toBe(true);
  expect(bad.lines[1]!.valid).toBe(false);
  expect(bad.lines[1]!.message).toBe("Contradicts the current coordinates.");
});

test("rejects empty, unknown-point, missing-reason and goal-mismatch input", () => {
  const goal = {kind: "midpoint" as const, names: ["A", "B", "M"]};
  expect(gradeWritten("", goal, points, links, false).lines).toEqual([]);
  expect(gradeWritten("M is the midpoint of AB by construction", goal, points, links, false).lines).toHaveLength(1);
  const unknown = gradeWritten("N is the midpoint of AB by construction", goal, points, links, false);
  expect(unknown.lines[0]!.message).toBe("Unknown point on this board.");
  const noReason = gradeWritten("M is the midpoint of AB", goal, points, links, false);
  expect(noReason.lines[0]!.message).toBe("Missing reason after “by”.");
  const wrongGoal = gradeWritten(
    "M is the midpoint of AB by construction",
    {kind: "equal", names: ["A", "M", "M", "B"]},
    points,
    links,
    false,
  );
  expect(wrongGoal.lines[0]!.valid).toBe(true);
  expect(wrongGoal.complete).toBe(false);
});
