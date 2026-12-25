/**
 * Mỗi bài lớp 1 đến lớp 12 có đúng một ví dụ thực tế, phép tính kiểm tra chạy được và lời giải ghi đúng kết quả.
 * Run with: tsx scripts/real-world.test.ts
 */
import assert from "node:assert/strict";
import { gradeBooks } from "../src/content/grades/index.ts";
import { evaluateCalc, formatValue, realWorldFor, realWorldRows } from "../src/content/grades/realWorld.ts";
import { MARK } from "./testkit.ts";

const ids = gradeBooks.flatMap((book) => book.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => `${book.grade}/${lesson.id}`)));
assert.deepEqual(Object.keys(realWorldRows).sort(), [...ids].sort(), "mỗi bài có đúng một ví dụ thực tế");

const fields = new Map<string, number>();
for (const [key, [field, situation, solution, calc]] of Object.entries(realWorldRows)) {
  const value = evaluateCalc(calc);
  assert.ok(Number.isFinite(value), `${key}: phép tính không ra số`);
  const flat = solution.replace(/\s|\\,/g, "").replace(/\{,\}/g, ",").replace(/−/g, "-");
  const shown = formatValue(value).replace("−", "-");
  assert.ok(flat.includes(shown), `${key}: lời giải không ghi kết quả ${shown}`);
  assert.ok(MARK.test(situation) && MARK.test(solution), `${key}: thiếu dấu tiếng Việt`);
  for (const text of [field, situation, solution]) {
    assert.doesNotMatch(text, /dễ thấy|hiển nhiên|\\dfrac/i, `${key}: còn từ cấm`);
  }
  for (const sentence of `${situation} ${solution}`.split(/(?<=[.!?])\s+/)) {
    assert.ok(!sentence.startsWith("$"), `${key}: câu mở bằng ký hiệu`);
  }
  fields.set(field, (fields.get(field) ?? 0) + 1);
}

assert.throws(() => evaluateCalc("alert(1)"));
assert.throws(() => evaluateCalc("globalThis.x"));
assert.equal(formatValue(112.5), "112,5");
assert.equal(formatValue(-6.5), "−6,5");
assert.equal(realWorldFor(8, "pitago")?.value, 21);
assert.equal(realWorldFor(99, "khong-co"), undefined);

console.log(`real-world ok (${ids.length} bài, ${fields.size} lĩnh vực đời sống)`);
