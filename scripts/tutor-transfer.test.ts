/**
 * One skill, many problem statements. Checks the shared skill ids, that every reworded and renumbered problem
 * has the right answer, that training never sees the transfer set, and that the app's retrieval finds the same
 * skill when a problem is reworded.
 * Run with: tsx scripts/tutor-transfer.test.ts
 */
import assert from "node:assert/strict";
import { allSkills, skillOf } from "../src/content/skills.ts";
import { evaluate, close } from "../src/lib/mathEval.ts";
import { mathText } from "../src/lib/errorCauses.ts";
import { skillCues } from "../src/lib/skillCues.ts";
import { FAMILIES, HELD_FRAMINGS, TRAIN_FRAMINGS, TRAIN_SEEDS, TRANSFER_SEEDS, variants, wrongVariants } from "./tutor/variants.ts";
import { scoreHandwritten, scoreTransfer } from "./tutor/transfer-eval.ts";
import { setCueWeight } from "../server/chat/grounding.ts";

// Skill ids: unique, readable, and every tutor card that is one skill maps to one.
const skills = allSkills();
assert.ok(skills.length > 800, `skills ${skills.length}`);
assert.equal(new Set(skills.map((s) => s.id)).size, skills.length);
for (const s of skills) assert.match(s.id, s.kind === "lesson" ? /^[a-z0-9-]+$/ : /^[a-z0-9-]+(\/[a-z0-9-]+)+$/, s.id);
// Grade lessons use the bare lesson id, as the knowledge map does.
assert.equal(skillOf("b:8:binh-phuong-tong"), "binh-phuong-tong");
assert.ok(skills.filter((s) => s.kind === "lesson").every((s) => !/-\d+$/.test(s.id) || s.id === s.ref.split(":")[2]), "lesson ids are not renamed");
const ids = new Set(skills.map((s) => s.id));
for (const f of FAMILIES) assert.ok(ids.has(f.skill), `${f.id} → ${f.skill}`);

// Answers: substitute back into the stated equation for the families that state one.
for (const v of variants([...TRAIN_SEEDS, ...TRANSFER_SEEDS], [0])) {
  const eq = /(?:phương trình|thỏa)\s*([^=]+)=\s*([^.]+)\./u.exec(v.prompt);
  if (!eq || !["linear", "quadratic-roots", "sqrt-equation"].includes(v.family)) continue;
  const [l, r] = [eq[1]!, eq[2]!].map((s) => mathText(s).replace(/\s+/g, ""));
  assert.ok(close(evaluate(l!, v.answer), evaluate(r!, v.answer)), `${v.prompt} → ${v.answer}`);
}
for (const v of variants(TRAIN_SEEDS, [0])) {
  if (v.family === "pythagoras" || v.family === "law-of-cosines") assert.ok(Number.isInteger(v.answer));
  if (v.family === "triangle-angle") assert.ok(v.answer > 0 && v.answer < 180);
}

// The transfer set is never trained on: other seeds and other wordings.
const train = new Set(variants(TRAIN_SEEDS, TRAIN_FRAMINGS).map((v) => v.prompt));
const held = variants(TRANSFER_SEEDS, HELD_FRAMINGS);
assert.equal(held.length, FAMILIES.length * TRANSFER_SEEDS.length * HELD_FRAMINGS.length);
for (const v of held) assert.ok(!train.has(v.prompt), v.prompt);
assert.ok(wrongVariants(TRAIN_SEEDS).length >= 180, "wrong attempts the rules can label");

// Structural cues name the skill whatever the wording.
assert.ok(skillCues("Với t thỏa t² + 12 = 7t, tìm giá trị lớn nhất của t.").some((c) => /bậc hai/.test(c)));
assert.ok(skillCues("Dãy 3, 8, 13, ... Số đứng ở vị trí thứ 9 là bao nhiêu?").some((c) => /cấp số cộng/.test(c)));
assert.ok(skillCues("Một mảnh đất tam giác có hai cạnh 5 m và 8 m, hợp với nhau góc 60°.").some((c) => /cosin/.test(c)));
assert.deepEqual(skillCues("Chào bạn"), []);

// Retrieval finds the same skill on reworded problems, better than without the cues.
setCueWeight(0);
const before = scoreTransfer(), beforeHand = scoreHandwritten();
setCueWeight(0.3);
const after = scoreTransfer(), afterHand = scoreHandwritten();
assert.ok(after.onSkillHeld >= before.onSkillHeld + 15, `held ${before.onSkillHeld} → ${after.onSkillHeld}`);
assert.ok(afterHand.onSkill >= beforeHand.onSkill + 10, `hand-written ${beforeHand.onSkill} → ${afterHand.onSkill}`);
console.log(`tutor transfer: ok (${skills.length} skill ids; same skill found on unseen wordings ${before.onSkillHeld}% → ${after.onSkillHeld}%, hand-written rewordings ${beforeHand.onSkill}% → ${afterHand.onSkill}%)`);
