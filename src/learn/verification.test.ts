import { expect, test } from "vitest";
import { verifyMastery, type Probe, type ProbeResult } from "./verification.ts";
const T = 1_800_000_000_000;
const form: Probe[] = [
  { id: "d1@1", family: "direct-symbol", kind: "direct", delayed: false },
  { id: "d2@1", family: "direct-representation", kind: "direct", delayed: false },
  { id: "t1@1", family: "new-context", kind: "transfer", delayed: false },
  { id: "t2@1", family: "reverse-model", kind: "transfer", delayed: true },
];
const results: ProbeResult[] = form.map(p => ({ id: p.id, first: true, unseen: true, assisted: false, correct: true, at: T + (p.delayed ? 86_400_000 : 1) }));
test("a complete independent form confirms mastery and permits one direct slip", () => {
  expect(verifyMastery(form, results, T)).toBe("confirmed");
  expect(verifyMastery(form, results.map((r, i) => ({ ...r, correct: i !== 0 })), T)).toBe("confirmed");
});
test("memorized direct answers cannot substitute for novel transfer", () => {
  expect(verifyMastery(form, results.map((r, i) => ({ ...r, correct: i < 2 })), T)).toBe("not-confirmed");
  expect(verifyMastery(form, results.map((r, i) => ({ ...r, correct: i !== 3 })), T)).toBe("not-confirmed");
});
test("duplicates, shared families, assistance, prior exposure and missing delay are insufficient", () => {
  expect(verifyMastery(form, [results[0]!, results[0]!, ...results.slice(2)], T)).toBe("insufficient");
  expect(verifyMastery(form.map((p, i) => i === 1 ? { ...p, family: form[0]!.family } : p), results, T)).toBe("insufficient");
  for (const change of [{ assisted: true }, { unseen: false }, { first: false }, { at: T + 1 }]) {
    expect(verifyMastery(form, results.map((r, i) => i === 3 ? { ...r, ...change } : r), T)).toBe("insufficient");
  }
  expect(verifyMastery(form, results.slice(0, 2), T)).toBe("insufficient");
});
