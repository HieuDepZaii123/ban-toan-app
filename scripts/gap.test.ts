import assert from "node:assert/strict";
import katex from "katex";
import { isSharedCorrect, sharedDrill } from "../src/content/sharedDrill.ts";
import { withPick, withoutMiss, type MissRow } from "../src/lib/missBook.ts";
import { sciences } from "../src/science/catalog.ts";
import { scienceLessons } from "../src/science/lessons.ts";
import { scienceMore } from "../src/science/more.ts";
import { scienceWorked } from "../src/science/worked.ts";
import { foot, midpoint } from "../src/workshop/plane.ts";

assert.equal(sharedDrill.length, 36);
assert.equal(sharedDrill[0]?.answer, 2);
assert.equal(isSharedCorrect(0, 2), true);
assert.equal(isSharedCorrect(0, 0), false);
assert.equal(new Set(sharedDrill.map((item) => item.id)).size, sharedDrill.length);
for (const item of sharedDrill) {
  assert.ok(item.steps.length >= 2, item.id);
  for (const tex of [item.prompt, ...item.choices, ...item.steps].join(" ").match(/\$[^$]+\$/g) ?? []) {
    katex.renderToString(tex.slice(1, -1), { throwOnError: true });
  }
}

const wrong = withPick([], sharedDrill[0]!, 0);
assert.equal(wrong.length, 1);
assert.equal(wrong[0]?.chosen, "$81$ m²");
assert.equal(withPick(wrong, sharedDrill[0]!, 2).length, 0);
assert.equal(withoutMiss(wrong, "rao").length, 0);
const kept: MissRow[] = wrong;
assert.equal(withoutMiss(kept, "khac").length, 1);

const mid = midpoint({ x: 0, y: 0 }, { x: 4, y: 2 });
assert.equal(mid.x, 2);
assert.equal(mid.y, 1);
const hit = foot({ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 2, y: 3 });
assert.equal(hit.x, 2);
assert.equal(hit.y, 0);

const practiceAreas = Object.keys(scienceMore).map(id => ({ id: id as keyof typeof scienceMore }));
assert.equal(practiceAreas.length, 9);
assert.deepEqual(Object.keys(scienceMore).sort(), Object.keys(scienceWorked).sort());
for (const area of sciences) {
  const lesson = scienceLessons[area.id];
  for (const layer of [lesson.basic, lesson.exam, lesson.adv]) {
    assert.ok(layer.bits.length >= 1, area.id);
    assert.ok(layer.drill.steps.length >= 1, area.id);
    assert.ok(layer.drill.answer.length > 0, area.id);
  }
}
for (const area of practiceAreas) {
  for (const key of ["basic", "exam", "adv"] as const) {
    const more = scienceMore[area.id][key];
    assert.ok(more.bits.length >= 3, `${area.id}/${key} cần thêm ít nhất ba ý`);
    assert.ok(more.drills.length >= 2, `${area.id}/${key} cần thêm ít nhất hai bài luyện`);
    for (const drill of more.drills) {
      assert.ok(drill.steps.length >= 2 && drill.answer.length > 0, `${area.id}/${key}: ${drill.q}`);
      assert.equal(drill.calc === undefined, drill.num === undefined, `${area.id}/${key}: num và calc phải đi cùng nhau`);
      if (drill.calc && drill.num !== undefined) {
        assert.ok(Math.abs(drill.calc() - drill.num) < 1e-9, `${area.id}/${key} tính lại ra ${drill.calc()}, khác ${drill.num}: ${drill.q}`);
        assert.ok(drill.answer.includes(String(drill.num).replace(".", ",")), `${area.id}/${key} đáp số không chứa ${drill.num}: ${drill.q}`);
      }
    }
  }
}
for (const area of practiceAreas) {
  for (const key of ["basic", "exam", "adv"] as const) {
    const item = scienceWorked[area.id][key];
    assert.ok(item.steps.length >= 2 && item.pitfall.length > 20, `${area.id}/${key}: ví dụ có lời giải thiếu bước hoặc lỗi hay gặp`);
    assert.ok(Math.abs(item.calc() - item.num) < 1e-9, `${area.id}/${key} ví dụ có lời giải tính lại ra ${item.calc()}, khác ${item.num}`);
    assert.ok(item.answer.includes(String(item.num).replace(".", ",")), `${area.id}/${key}: đáp số không chứa ${item.num}`);
    for (const step of item.steps) assert.ok(step.why.length >= 20, `${area.id}/${key}: lý do cụt`);
  }
}
assert.equal(scienceLessons.python.basic.drill.answer, "55");
assert.equal(scienceLessons["vat-ly"].basic.drill.answer, "5");
assert.equal(scienceLessons.hoa.adv.drill.answer, "2");
assert.equal(scienceLessons.chuyen.adv.drill.answer, "9");

// Mỗi đoạn code trong mảng Khoa học có bản ghi chạy từng bước, và bản ghi khớp lần chạy mới nhất.
{
  const { traces } = await import("../src/science/CodeTrace.tsx");
  const codes = [
    ...Object.values(scienceLessons).flatMap((lesson) => [lesson.basic.code, lesson.exam.code, lesson.adv.code]),
    ...Object.values(scienceMore).flatMap((area) => [area.basic.code, area.exam.code, area.adv.code]),
  ].filter((code): code is string => typeof code === "string");
  for (const code of codes) assert.ok(traces.some((item) => item.code === code), `thiếu bản ghi chạy từng bước cho: ${code.split("\n")[0]}`);
  const { execFileSync } = await import("node:child_process");
  execFileSync("python3", ["scripts/make_traces.py", "--check"], { stdio: "inherit" });
}
console.log("gap ok");
