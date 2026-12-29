import { describe, expect, it } from "vitest";
import { buildStudyPlan } from "./studyPlan.ts";

const DAY = 86_400_000;
const TODAY = Date.UTC(2027, 0, 4);
const ALL = ["a", "b", "c", "d", "e", "f"];

describe("buildStudyPlan", () => {
  it("covers every week up to the exam, with the last week for papers only", () => {
    const plan = buildStudyPlan(TODAY, TODAY + 50 * DAY, [{ topic: "d", lost: 3 }, { topic: "b", lost: 1 }], ALL);
    expect(plan).toHaveLength(8);
    expect(plan[0]!.topics).toEqual(["d", "b"]);
    expect(plan.at(-1)).toMatchObject({ finalWeek: true, topics: [], mockPapers: 2 });
    const studied = new Set(plan.flatMap((week) => week.topics));
    for (const topic of ALL) expect(studied.has(topic)).toBe(true);
  });

  it("returns nothing once the exam day has passed", () => {
    expect(buildStudyPlan(TODAY, TODAY - DAY, [], ALL)).toEqual([]);
  });

  it("works with no mock exams sat yet", () => {
    const plan = buildStudyPlan(TODAY, TODAY + 10 * DAY, [], ALL);
    expect(plan[0]!.topics).toEqual(["a", "b"]);
  });
});
