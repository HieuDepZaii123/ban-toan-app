/**
 * Câu đoán nhanh ở đầu mỗi bài Toán: mọi chủ đề đều có, đủ hai thứ tiếng,
 * công thức hợp lệ, ba lựa chọn khác nhau, và đáp số được kiểm bằng sympy.
 * Chạy: tsx scripts/hooks.test.ts
 */
import { execFileSync } from "node:child_process";
import { cards } from "../src/content/cards.ts";
import { hooks } from "../src/topic/hooks.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
const assert = (cond: boolean, message: string) => { if (!cond) fails.push(message); };
const checks: { where: string; expr: string; expect: string }[] = [];

for (const card of cards) {
  const hook = hooks[card.id];
  assert(Boolean(hook), `${card.id}: chưa có câu đoán nhanh`);
  if (!hook) continue;
  assert(hook.checks.length >= 1, `${card.id}: thiếu phép kiểm`);
  assert(new Set(hook.options.map((x) => x.vi)).size === 3 && new Set(hook.options.map((x) => x.en)).size === 3, `${card.id}: ba lựa chọn phải khác nhau`);
  for (const text of [hook.ask, hook.why, hook.lead]) {
    fails.push(...mathProblems(card.id, text.vi), ...mathProblems(`${card.id} en`, text.en));
    assert(MARK.test(text.vi), `${card.id}: thiếu dấu tiếng Việt: ${text.vi.slice(0, 40)}`);
    assert(!MARK.test(text.en), `${card.id}: bản tiếng Anh còn chữ Việt: ${text.en.slice(0, 40)}`);
  }
  for (const option of hook.options) {
    fails.push(...mathProblems(card.id, option.vi), ...mathProblems(`${card.id} en`, option.en));
    assert(!MARK.test(option.en), `${card.id}: lựa chọn tiếng Anh còn chữ Việt: ${option.en}`);
  }
  hook.checks.forEach((check) => checks.push({ where: card.id, ...check }));
}
for (const id of Object.keys(hooks)) assert(cards.some((card) => card.id === id), `${id}: không có chủ đề này`);

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
execFileSync("python3", ["scripts/dang_sympy.py"], { input: JSON.stringify(checks), stdio: ["pipe", "inherit", "inherit"] });
console.log(`câu đoán nhanh ok: ${cards.length} chủ đề, ${checks.length} phép kiểm`);
