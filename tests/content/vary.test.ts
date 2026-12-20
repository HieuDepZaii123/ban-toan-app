/**
 * 500 seeds per generator: independent answer, distinct finite choices, KaTeX.
 * The correct slot never repeats, and over a long run it stays near uniform.
 * Run with: tsx tests/content/vary.test.ts
 */
import { cards, QUESTION_TOTAL } from "../../src/content/cards.ts";
import { loadTopic } from "../../src/content/loadTopic.ts";
import { mulberry32, nextPos, slotRng } from "../../src/lib/prng.ts";
import { sessionQuestions } from "../../src/topic/show.ts";
import { expectCorrect } from "../shared/oracle.ts";
import { MARK, mathProblems } from "../shared/testkit.ts";

const SEEDS = 500;
const fails: string[] = [];

function assert(cond: boolean, message: string): void {
  if (!cond && fails.length < 40) fails.push(message);
}

const checkedText = new Set<string>();
function checkTex(label: string, text: string): boolean {
  if (checkedText.has(text)) return false;
  const problems = mathProblems(label, text, { strict: "ignore" });
  for (const problem of problems) assert(false, problem);
  if (problems.length === 0) checkedText.add(text);
  return problems.length > 0;
}

const banks = await Promise.all(cards.map((card) => loadTopic(card.id)));

let generators = 0;
for (const bank of banks) {
  const ids = new Set(bank.questions.map((question) => question.id));
  assert(bank.vary.length === bank.questions.length, `vary count ${bank.vary.length} != ${bank.questions.length}`);
  assert(new Set(bank.vary.map((item) => item.id)).size === bank.vary.length, "duplicate vary ids");
  for (const spec of bank.vary) {
    generators += 1;
    const published = bank.questions.find((question) => question.id === spec.id);
    assert(published !== undefined && ids.has(spec.id), `${spec.id} is not on the sheet`);
    if (!published) continue;
    const concept = spec.kind === "concept";
    const dss = spec.kind === "dss";
    assert(spec.kind === published.kind, `${spec.id} kind mismatch`);
    const canonical = spec.draw(() => 0);
    assert(canonical.stem.prompt === published.prompt, `${spec.id} canonical prompt drifted`);
    assert(canonical.stem.promptEn === published.promptEn, `${spec.id} canonical English prompt drifted`);
    assert(canonical.stem.choices.join("\n") === published.choices.join("\n"), `${spec.id} canonical choices drifted`);
    assert(canonical.stem.choicesEn.join("\n") === published.choicesEn.join("\n"), `${spec.id} canonical English choices drifted`);
    if (!concept && !dss) {
      const canonicalAnswer = expectCorrect(spec.id, canonical.params);
      assert(canonicalAnswer.vi === published.choices[0], `${spec.id} oracle vi ${canonicalAnswer.vi} != ${published.choices[0]}`);
      assert(canonicalAnswer.en === published.choicesEn[0], `${spec.id} oracle en ${canonicalAnswer.en} != ${published.choicesEn[0]}`);
    }

    const prompts = new Set<string>();
    const answers = new Set<string>();
    let bad = 0;
    for (let seed = 1; seed <= SEEDS; seed += 1) {
      const draw = spec.draw(mulberry32(seed));
      const stem = draw.stem;
      prompts.add(stem.prompt);
      const label = `${spec.id}#${seed}`;
      if (concept) {
        answers.add(stem.choices[0]);
        if (stem.kind !== "concept") {
          assert(false, `${label} lost kind`);
          bad += 1;
        }
      } else if (dss) {
        answers.add(stem.choices.join("\n"));
        if (stem.kind !== "dss" || !stem.verdicts?.includes("thieu") || stem.reasons?.length !== 4 || stem.reasonsEn?.length !== 4) {
          assert(false, `${label} dss stem is incomplete`);
          bad += 1;
        }
      } else {
        const expected = expectCorrect(spec.id, draw.params);
        if (stem.choices[0] !== expected.vi || stem.choicesEn[0] !== expected.en) {
          assert(false, `${label} answer ${stem.choices[0]} / ${stem.choicesEn[0]} != ${expected.vi} / ${expected.en}`);
          bad += 1;
        }
      }
      if (new Set(stem.choices).size !== 4 || new Set(stem.choicesEn).size !== 4) {
        assert(false, `${label} choices are not distinct: ${stem.choices.join(" | ")} || ${stem.choicesEn.join(" | ")}`);
        bad += 1;
      }
      const blobs = [stem.prompt, stem.promptEn, stem.hint, stem.hintEn, ...stem.choices, ...stem.choicesEn, ...stem.steps, ...stem.stepsEn, ...(stem.reasons ?? []), ...(stem.reasonsEn ?? [])];
      if (blobs.some((text) => text.length === 0 || /(?:^|[^a-zA-Z])(?:NaN|Infinity)(?:[^a-zA-Z]|$)/.test(text))) {
        assert(false, `${label} has an empty or non-finite value`);
        bad += 1;
      }
      if (Object.values(draw.params).some((value) => !Number.isFinite(value))) {
        assert(false, `${label} param is not finite`);
        bad += 1;
      }
      if (stem.steps.length !== 3 || stem.stepsEn.length !== 3) {
        assert(false, `${label} needs 3 steps`);
        bad += 1;
      }
      const vi = [stem.prompt, stem.hint, ...stem.steps].join(" ");
      if (!MARK.test(vi)) {
        assert(false, `${label} Vietnamese copy has no diacritics`);
        bad += 1;
      }
      if (blobs.some((blob) => checkTex(label, blob))) bad += 1;
      if (bad >= 3) break;
    }
    if (concept) {
      assert(prompts.size === 1, `${spec.id} concept prompt changed`);
      assert(answers.size > 1, `${spec.id} never changed the true statement`);
    } else if (dss) {
      if (Object.keys(canonical.params).length > 0) {
        assert(prompts.size > 1, `${spec.id} never changed its numbers`);
      }
      assert(answers.size > 1, `${spec.id} never changed its statements`);
    } else if (spec.fixed) {
      assert(prompts.size === 1, `${spec.id} fixed question changed its prompt`);
    } else {
      assert(prompts.size > 1, `${spec.id} never changed its numbers`);
    }
  }
}

// The answer slot must not be predictable from the question's numbers (both come from one seed).
{
  let leaky = 0;
  let checked = 0;
  for (const bank of banks) {
    for (const spec of bank.vary) {
      if (spec.fixed || spec.kind) continue;
      const slots = new Map<string, Set<number>>();
      for (let seed = 1; seed <= 600; seed += 1) {
        const key = JSON.stringify(spec.draw(mulberry32(seed)).params);
        const set = slots.get(key) ?? new Set<number>();
        set.add(nextPos(undefined, slotRng(seed)));
        slots.set(key, set);
      }
      checked += 1;
      if ([...slots.values()].every((set) => set.size === 1)) leaky += 1;
    }
  }
  assert(checked > 20 && leaky === 0, `${leaky} of ${checked} generators let the numbers reveal the answer slot`);
}

const posRng = mulberry32(20260323);
let prev: number | undefined;
const counts = [0, 0, 0, 0];
const STEPS = 8000;
for (let i = 0; i < STEPS; i += 1) {
  const pos = nextPos(prev, posRng);
  if (prev !== undefined && pos === prev) assert(false, `position repeated ${pos}`);
  const bin = counts[pos];
  if (bin === undefined) assert(false, `position ${pos} is outside 0–3`);
  else counts[pos] = bin + 1;
  prev = pos;
}
for (const count of counts) {
  const freq = count / STEPS;
  assert(Math.abs(freq - 0.25) <= 0.04, `position frequency ${freq} is outside 0.25 ± 0.04`);
}

const memory = new Map<string, string>();
Object.assign(globalThis, {
  sessionStorage: {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memory.set(key, value);
    },
    removeItem: (key: string) => {
      memory.delete(key);
    },
    clear: () => memory.clear(),
    key: () => null,
    get length() {
      return memory.size;
    },
  },
});
const sheet = [
  { id: "a" },
  { id: "b" },
  { id: "c" },
  { id: "d" },
  { id: "e" },
  { id: "f" },
];
const firstOrder = sessionQuestions("ineq", sheet).map((item) => item.id);
const secondOrder = sessionQuestions("ineq", sheet).map((item) => item.id);
assert(firstOrder.join() === secondOrder.join(), "a session keeps the question order");
assert([...firstOrder].sort().join() === "a,b,c,d,e,f", "the session order is a permutation");
let moved = false;
for (let i = 0; i < 8 && !moved; i += 1) {
  memory.delete("ban-toan-qorder:ineq");
  const again = sessionQuestions("ineq", sheet).map((item) => item.id);
  moved = again.join() !== firstOrder.join();
}
assert(moved, "a new session reshuffles the questions");

assert(generators === QUESTION_TOTAL, `expected ${QUESTION_TOTAL} generators, saw ${generators}`);

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`vary ok (${generators} generators, ${SEEDS} seeds)`);
