/**
 * Bản đồ kiến thức: đủ mọi chương của sách lớp 1–12, mỗi quan hệ tiên quyết trỏ tới chương có thật ở lớp
 * thấp hơn hoặc cùng lớp, không có vòng, chỉ chương đầu tiên của lớp 1 không cần gì trước, và bản tóm tắt
 * src/learn/skillIndex.generated.ts khớp sách.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { gradeBooks } from "../src/content/grades/index.ts";
import { CONCEPT_LINKS, allNeeds, conceptGrade, conceptLinkById } from "../src/learn/conceptMap.ts";

execFileSync(process.execPath, ["--import", "tsx", "scripts/build-skill-index.ts"], { stdio: "inherit" });

const chapters = gradeBooks.flatMap((book) => book.chapters.map((chapter) => `${book.grade}.${chapter.id}`));
assert.equal(new Set(chapters).size, chapters.length, "chapter ids are unique within a grade");
assert.deepEqual([...CONCEPT_LINKS.map((row) => row.id)].sort(), [...chapters].sort(), "every chapter is on the map, and nothing else");
assert.equal(new Set(CONCEPT_LINKS.map((row) => row.id)).size, CONCEPT_LINKS.length, "no concept twice");

const lessons = gradeBooks.flatMap((book) => book.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id)));
assert.equal(new Set(lessons).size, lessons.length, "lesson ids are unique across grades: they are the skill ids");

const order = new Map(CONCEPT_LINKS.map((row, index) => [row.id, index]));
for (const row of CONCEPT_LINKS) {
  assert.ok(row.needs.length <= 4, `${row.id}: at most four direct prerequisites`);
  if (row.id !== "1.so-10") assert.ok(row.needs.length > 0, `${row.id} needs at least one earlier concept`);
  for (const need of row.needs) {
    assert.ok(conceptLinkById.has(need), `${row.id} needs unknown ${need}`);
    assert.ok(conceptGrade(need) <= conceptGrade(row.id), `${row.id} needs a later grade (${need})`);
    assert.ok((order.get(need) ?? Infinity) < (order.get(row.id) ?? -1), `${row.id} needs ${need}, which is listed after it`);
  }
  assert.ok(!allNeeds(row.id).includes(row.id), `${row.id} is in a cycle`);
}
// Mỗi lớp từ 2 trở đi dựng trên lớp trước: có ít nhất một khái niệm cần khái niệm của lớp dưới.
for (let grade = 2; grade <= 12; grade += 1) {
  assert.ok(CONCEPT_LINKS.some((row) => conceptGrade(row.id) === grade && row.needs.some((need) => conceptGrade(need) < grade)), `grade ${grade} links back to earlier grades`);
}
// Đến lớp 12, đạo hàm phải nối về tận phép đếm lớp 1.
assert.ok(allNeeds("12.khao-sat").includes("1.so-10"), "the map is connected from grade 12 back to grade 1");

// Luyện thích ứng và Làm lại chấm theo ask.value: mọi câu điền số được đối chiếu bằng SymPy.
const numeric = gradeBooks.flatMap((book) => book.chapters.flatMap((chapter) => chapter.lessons.flatMap((lesson) => lesson.drills.flatMap((drill, index) => {
  const ask = drill.ask;
  const where = `${lesson.id}#${index}`;
  const expects = drill.checks.map((check) => check.expect);
  if (ask?.kind === "number") return [{ where, value: ask.value, tol: ask.tolerance ?? 0.001, expects }];
  if (ask?.kind === "reducedFraction") return [{ where, value: ask.numerator / ask.denominator, tol: 1e-9, expects }];
  return [];
}))));
execFileSync(process.platform === "win32" ? "python" : "python3", ["-I", "scripts/adaptive_sympy.py"], { input: JSON.stringify(numeric), stdio: ["pipe", "inherit", "inherit"] });
for (const book of gradeBooks) for (const chapter of book.chapters) for (const lesson of chapter.lessons) lesson.drills.forEach((drill, index) => {
  const ask = drill.ask;
  if (ask?.kind === "choice") assert.ok(ask.correct >= 0 && ask.correct < ask.options.length, `${lesson.id}#${index}: correct option out of range`);
  if (ask?.kind === "truefalse") assert.equal(ask.truth.length, ask.statements.length, `${lesson.id}#${index}: one truth per statement`);
});

const edges = CONCEPT_LINKS.reduce((n, row) => n + row.needs.length, 0);
console.log(`concept map ok: ${CONCEPT_LINKS.length} khái niệm, ${lessons.length} kỹ năng, ${edges} quan hệ tiên quyết`);
