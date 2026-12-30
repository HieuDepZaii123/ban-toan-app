import { afterEach, expect, test } from "vitest";
import { nextPick, pickItem, targetStars } from "./adaptive.ts";
import { conceptById, conceptOfSkill, prerequisiteSkills } from "./graph.ts";
import { bktStep, guessFor, learnLog, MASTERED, recordLearn, resetLearnForTest, skillStates, markLearnExposure, clearLearnLog, parseLog, type LearnRow } from "./mastery.ts";
import { outcomeFor, setOutcomeSinkForTest, setSharing, startOutcomes, type OutcomeEvent } from "./outcomes.ts";
import { DAY_MS, dueItems, retryItems } from "./retry.ts";

const T0 = 1_800_000_000_000;
const row = (s: string, index: number, ok: boolean, t: number, m: LearnRow["m"] = "a", g = 0.05): LearnRow => ({ s, i: `${s}#${index}`, ok, t, m, g });

afterEach(() => {
  clearLearnLog();
  resetLearnForTest();
  setOutcomeSinkForTest(null);
});

test("BKT: right answers raise mastery, wrong ones lower it, easy guesses count for less", () => {
  let p = 0.25;
  const steps: number[] = [];
  for (let i = 0; i < 6; i += 1) steps.push((p = bktStep(p, true, 0.05)));
  expect(steps.every((value, i) => i === 0 || value > steps[i - 1]!)).toBe(true);
  expect(steps[1]).toBeLessThan(MASTERED);
  expect(steps[2]).toBeGreaterThanOrEqual(MASTERED);
  expect(bktStep(0.8, false, 0.05)).toBeLessThan(0.8);
  // A right answer on a 1-in-2 choice says less than a right typed number.
  expect(bktStep(0.25, true, guessFor({ kind: "choice", options: ["Có.", "Không."] }))).toBeLessThan(bktStep(0.25, true, guessFor({ kind: "number" })));
});

test("prerequisites: the earlier lesson of the chapter first, then the lessons of the needed concept", () => {
  expect(prerequisiteSkills("tru-10")[0]).toBe("cong-10");
  const needs = prerequisiteSkills("cong-10");
  expect(needs.length).toBeGreaterThan(0);
  expect(conceptOfSkill(needs[0]!)?.id).toBe("1.so-10");
  // The first lesson of grade 12 function analysis reaches back to grade 11 derivatives.
  const first = conceptById.get("12.khao-sat")!.lessons[0]!.id;
  expect(prerequisiteSkills(first).some((id) => conceptOfSkill(id)?.id === "11.dao-ham")).toBe(true);
});

test("difficulty follows mastery", () => {
  expect(targetStars(0.2)).toBe(1);
  expect(targetStars(0.6)).toBe(2);
  expect(targetStars(0.9)).toBe(3);
  expect(pickItem("cong-10", [], 0.2)?.stars).toBe(1);
  expect(pickItem("o-trong-10", [], 0.9)?.stars).toBe(3);
  // An item just seen is avoided.
  const first = pickItem("cong-10", [], 0.2)!;
  expect(pickItem("cong-10", [], 0.2, [`cong-10#${first.index}`])?.index).not.toBe(first.index);
});

test("adaptive: start, detour to a weak prerequisite, come back, then move on", () => {
  const start = nextPick([], { concept: "1.cong-tru" }, []);
  expect(start).toMatchObject({ skill: "cong-10", why: "start", stars: 1 });
  // Three misses in a row on cong-10: go back to counting (1.so-10).
  const misses = [row("cong-10", 0, false, T0), row("cong-10", 1, false, T0 + 1), row("cong-10", 2, false, T0 + 2)];
  const detour = nextPick(misses, { concept: "1.cong-tru" }, start!.stack)!;
  expect(detour.why).toBe("prereq");
  expect(detour.from).toBe("cong-10");
  expect(conceptOfSkill(detour.skill)?.id).toBe("1.so-10");
  expect(detour.stack).toEqual(["cong-10", detour.skill]);
  // Solid on the prerequisite: back to cong-10.
  const solid = [...misses, ...[0, 1, 2].map((i) => row(detour.skill, i, true, T0 + 10 + i, "p"))];
  expect(skillStates(solid).get(detour.skill)!.p).toBeGreaterThanOrEqual(0.8);
  const back = nextPick(solid, { concept: "1.cong-tru" }, detour.stack)!;
  expect(back).toMatchObject({ skill: "cong-10", why: "back", from: detour.skill, stack: ["cong-10"] });
  // Repetition after errors is practice, not fresh evidence. Keep the learner on the current lesson.
  const mastered = [...solid, ...[0, 1, 2, 3, 0, 1].map((i, k) => row("cong-10", i, true, T0 + 100 + k))];
  expect(skillStates(mastered).get("cong-10")!.p).toBeLessThan(MASTERED);
  expect(nextPick(mastered, { concept: "1.cong-tru" }, back.stack)).toMatchObject({ skill: "cong-10", index: 4 });
});

test("retry: wrong first and due now, right ones spaced 1, 3, 7 days", () => {
  const rows = [row("cong-10", 0, true, T0), row("cong-10", 1, false, T0 + 5), row("tru-10", 0, true, T0 + 9)];
  expect(dueItems(rows, T0 + 10).map((item) => item.item)).toEqual(["cong-10#1"]);
  expect(dueItems(rows, T0 + DAY_MS + 10).map((item) => item.item)).toEqual(["cong-10#1", "cong-10#0", "tru-10#0"]);
  const spaced = [row("cong-10", 0, true, T0), row("cong-10", 0, true, T0 + DAY_MS), row("cong-10", 0, true, T0 + 4 * DAY_MS)];
  expect(retryItems(spaced)[0]).toMatchObject({ box: 2, due: T0 + 11 * DAY_MS, tries: 3, right: 3 });
  expect(retryItems([...spaced, row("cong-10", 0, false, T0 + 11 * DAY_MS)])[0]).toMatchObject({ box: 0, lastOk: false });
});

test("outcomes: nothing is sent unless the learner turns sharing on, and only the listed fields", async () => {
  const sent: OutcomeEvent[][] = [];
  setOutcomeSinkForTest(async (_learner, events) => { sent.push(events); return true; });
  startOutcomes();
  recordLearn({ s: "cong-10", i: "cong-10#0", ok: true, m: "l", g: 0.05 });
  await Promise.resolve();
  expect(sent).toHaveLength(0);
  setSharing(true);
  recordLearn({ s: "cong-10", i: "cong-10#0", ok: false, m: "r", g: 0.05, t: Date.now() + 3 * DAY_MS });
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(sent.flat()).toHaveLength(1);
  const event = sent.flat()[0]!;
  expect(Object.keys(event).sort()).toEqual(["gap", "item", "mastery", "mode", "n", "ok", "skill"]);
  expect(event).toMatchObject({ skill: "cong-10", item: "cong-10#0", ok: false, mode: "r", gap: 3, n: 2 });
  expect(event.mastery % 5).toBe(0);
  expect(learnLog()).toHaveLength(2);
  setSharing(false);
});

test("an outcome carries the gap since the same exercise and the attempt number on the skill", () => {
  const before = [row("cong-10", 0, true, T0), row("cong-10", 1, true, T0 + DAY_MS)];
  expect(outcomeFor(row("cong-10", 0, true, T0 + 8 * DAY_MS), before, 0.97)).toEqual({ skill: "cong-10", item: "cong-10#0", ok: true, mode: "a", mastery: 90, gap: 8, n: 3 });
});


test("two lucky numeric answers and repeat farming cannot mark practice-ready", () => {
  const pair = [row("cong-10", 0, true, T0), row("cong-10", 1, true, T0 + 1)];
  const repeated = [...pair, ...Array.from({ length: 20 }, (_, i) => row("cong-10", i % 2, true, T0 + 2 + i, "r"))];
  expect(skillStates(pair).get("cong-10")).toMatchObject({ fresh: 2, freshRight: 2, p: 0.9 });
  expect(skillStates(repeated).get("cong-10")).toMatchObject({ fresh: 2, freshRight: 2, p: 0.9 });
  expect(nextPick(repeated, { concept: "1.cong-tru" }, ["cong-10"])?.skill).toBe("cong-10");
  expect(pickItem("cong-10", repeated, 0.9)?.index).toBe(2);
});

test("the first new wrong answer cannot turn into evidence through a memorized retry", () => {
  const rows = [row("cong-10", 0, false, T0), row("cong-10", 0, true, T0 + 1)];
  expect(skillStates(rows).get("cong-10")).toMatchObject({ fresh: 1, freshRight: 0 });
  expect(skillStates(rows).get("cong-10")!.p).toBeLessThan(0.4);
});

test("three new unaided correct answers allow practice progression, not verified telemetry", () => {
  const rows = [0, 1, 2].map((i) => row("cong-10", i, true, T0 + i));
  const state = skillStates(rows).get("cong-10")!;
  expect(state.p).toBeGreaterThanOrEqual(MASTERED);
  expect(nextPick(rows, { concept: "1.cong-tru" }, ["cong-10"])).toMatchObject({ skill: "tru-10", why: "next" });
  expect(outcomeFor(rows[2]!, rows.slice(0, 2), state.p).mastery).toBe(90);
  const missed = [...rows, row("cong-10", 0, false, T0 + 3, "r"), row("cong-10", 0, true, T0 + 4, "r")];
  expect(skillStates(missed).get("cong-10")!.p).toBeLessThan(0.8);
});

test("assisted, legacy lesson, retry-only and already-seen rows cannot promote mastery", () => {
  const rows = [
    { ...row("cong-10", 0, true, T0, "l"), assisted: true },
    row("cong-10", 1, true, T0 + 1, "l"),
    row("cong-10", 2, true, T0 + 2, "r"),
    { ...row("cong-10", 3, true, T0 + 3), first: false },
    row("cong-10", 0, true, T0 + 4),
  ];
  expect(skillStates(rows).get("cong-10")).toMatchObject({ fresh: 0, freshRight: 0, p: 0.2, n: 5 });
  expect(nextPick(rows, { skill: "cong-10" }, ["cong-10"])?.index).toBe(4);
});

test("exposure persists without recording an attempt and blocks later evidence after reload", () => {
  markLearnExposure("cong-10#0");
  expect(learnLog()).toHaveLength(0);
  resetLearnForTest(); // simulates cleared in-memory exposure cache
  recordLearn({ s: "cong-10", i: "cong-10#0", ok: true, m: "a", g: 0.05 });
  expect(learnLog()[0]).toMatchObject({ assisted: true, first: true });
  expect(skillStates(learnLog()).get("cong-10")?.fresh).toBe(0);
});

test("logged repeat remains ineligible after original row is evicted", () => {
  recordLearn({ s: "cong-10", i: "cong-10#0", ok: true, m: "a", g: 0.05 });
  resetLearnForTest();
  recordLearn({ s: "cong-10", i: "cong-10#0", ok: true, m: "a", g: 0.05 });
  expect(learnLog()[0]).toMatchObject({ first: false });
  expect(skillStates(learnLog()).get("cong-10")?.fresh).toBe(0);
});

test("invalid guess is rejected by persisted log and cannot produce NaN", () => {
  expect(parseLog(JSON.stringify([{ ...row("cong-10", 0, true, T0), g: null }]))).toHaveLength(0);
  expect(Number.isFinite(bktStep(0.2, true, Number.NaN))).toBe(true);
});

test("exhausted small bank is review, not mastery or unexplained advancement", () => {
  const rows = [0, 1, 2, 3, 4].map((i) => row("cong-10", i, true, T0 + i, "r"));
  expect(nextPick(rows, { skill: "cong-10" }, ["cong-10"], [])?.why).toBe("review");
});

test("exhausted prerequisite can return without claiming mastery", () => {
  const rows = [0, 1, 2, 3, 4].map(i => row("thu-tu-10", i, true, T0 + i, "r"));
  const pick = nextPick(rows, { skill: "cong-10" }, ["cong-10", "thu-tu-10"]);
  expect(pick).toMatchObject({ skill: "cong-10", why: "back-review" });
});
