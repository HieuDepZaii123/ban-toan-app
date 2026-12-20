import assert from "node:assert/strict";
import test from "node:test";
import { suspectSteps } from "../../src/chat/checkDraft.ts";

test("GSM8K 611: check US currency groups without guessing decimal commas", () => {
  const draft = "- $194 × 150 = $28,300\n- $194 × 490 = $9,306\n- $28,300 - $9,306 = $19,094";
  assert.equal(suspectSteps(draft).length, 3);
  assert.deepEqual(suspectSteps("- $28,300 - $9,306 = $18,994\n$1,234.50 + $1 = $1,235.50"), []);
  assert.deepEqual(suspectSteps("1,200 = 1.2\n$1,23 = $8\n$1,234,56 = $0"), []);
});

test("GSM8K 265: Markdown currency bullets", () => {
  assert.deepEqual(suspectSteps("   - $100 + $125 = $225\n   - $225 + $175 = $400"), []);
});
test("negative sign, including spaced unary minus", () => {
  assert.deepEqual(suspectSteps("- 100 + 125 = 25\n−100 + 125 = 25"), []);
  assert.deepEqual(suspectSteps("-100 + 125 = 225"), ["-100 + 125 = 225"]);
});
test("GSM8K 101 and 199: real arithmetic errors with and without bullets", () => {
  for (const marker of ["", "- ", "* ", "• "]) {
    for (const line of ["20 + 5 + 600 + 60 = 745", "60 + 40 + 200 = 200"]) {
      assert.equal(suspectSteps(marker + line).length, 1);
    }
  }
});
