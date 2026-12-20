/**
 * Every sheet as the app mounts it (base + concept + dss through loadTopic):
 * unique ids, one vary per question, the correct choice stored first, and
 * card counts matching the catalog. This catches content that would show
 * "Không dựng được câu này" or collide inside the notebook.
 * Run with: tsx tests/content/pack.test.ts
 */
import { cards, QUESTION_TOTAL } from "../../src/content/cards.ts";
import type { CardId } from "../../src/content/cards.ts";
import { loadTopic } from "../../src/content/loadTopic.ts";

const fails: string[] = [];

function assert(cond: boolean, message: string): void {
  if (!cond && fails.length < 40) fails.push(message);
}

let total = 0;
for (const card of cards) {
  const pack = await loadTopic(card.id as CardId);
  total += pack.questions.length;
  const ids = new Set(pack.questions.map((question) => question.id));
  assert(ids.size === pack.questions.length, `${card.id}: duplicate question ids (${pack.questions.length - ids.size})`);
  assert(card.questions === pack.questions.length, `${card.id}: card says ${card.questions} questions, sheet has ${pack.questions.length}`);

  const varys = new Map(pack.vary.map((spec) => [spec.id, spec]));
  assert(varys.size === pack.vary.length, `${card.id}: duplicate vary ids`);
  for (const id of varys.keys()) assert(ids.has(id), `${card.id}: vary ${id} has no question`);

  for (const question of pack.questions) {
    const spec = varys.get(question.id);
    assert(spec !== undefined, `${card.id}: ${question.id} has no vary`);
    if (!spec) continue;
    if (question.kind !== "dss" && question.kind !== "concept") {
      assert(question.answer === 0, `${card.id}: ${question.id} answer is ${question.answer}; the correct choice must be first`);
    }
    const stem = spec.draw(() => 0).stem;
    assert(stem.prompt === question.prompt, `${card.id}: ${question.id} canonical prompt drifted`);
    assert(stem.choices.join("\n") === question.choices.join("\n"), `${card.id}: ${question.id} canonical choices drifted`);
  }
}

assert(total === QUESTION_TOTAL, `QUESTION_TOTAL ${QUESTION_TOTAL} != ${total}`);

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`pack ok (${cards.length} chuyên đề, ${total} câu)`);
