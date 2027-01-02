/**
 * Toán theo chương trình các nước (src/intl): mỗi đáp số được tính lại độc lập bằng verify(),
 * mọi công thức dựng được bằng KaTeX ở chế độ nghiêm, chữ đúng ngôn ngữ của chương trình
 * (không lẫn tiếng Việt, bản Nhật có chữ Nhật), mã không trùng và ô trả lời đọc đúng cách gõ số.
 * Chạy: tsx scripts/intl.test.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import katex from "katex";
import { CURRICULA, isRight, readAnswer } from "../src/intl/curricula.ts";
import type { Curriculum, Lesson } from "../src/intl/types.ts";

const fails: string[] = [];
// Chữ chỉ tiếng Việt có (tiếng Pháp không dùng các chữ này).
const VI = /[ăạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđơưãõìíòóúý]/i;
const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;

function prose(text: string): string {
  return text.replace(/\$[^$]+\$/g, " ");
}

function checkText(where: string, text: string, c: Curriculum): void {
  if (!text.trim()) return void fails.push(`${where}: rỗng`);
  if (/\$/.test(text.replace(/\$[^$]+\$/g, ""))) fails.push(`${where}: dấu $ lẻ`);
  // Chuỗi thường (không String.raw) nuốt dấu gạch chéo: "\\t" thành tab, "\\d" thành "d".
  if (/[\t\f\v\b\r]/.test(text)) fails.push(`${where}: có ký tự điều khiển, có lẽ thiếu String.raw`);
  for (const math of text.match(/\$[^$]+\$/g) ?? []) {
    if (/(^|[^\\a-zA-Z])(dfrac|frac|sqrt|mathrm|operatorname|infty|limits|overrightarrow|displaystyle)/.test(math)) fails.push(`${where}: lệnh KaTeX mất dấu gạch chéo ở ${math}`);
    try {
      katex.renderToString(math.slice(1, -1), { throwOnError: true, strict: "error" });
    } catch (error) {
      fails.push(`${where}: KaTeX lỗi ở ${math}: ${(error as Error).message}`);
    }
  }
  const words = prose(text);
  if (VI.test(words)) fails.push(`${where}: lẫn chữ Việt: ${text}`);
  if (c.lang === "ja" && words.replace(/\b(?:cm|mm|km|m|L|kg|g)\b/g, "").replace(/[\s\d.,:;()（）、。「」・→←−+\-=<>]/g, "").length > 0 && !JA.test(words)) fails.push(`${where}: bản Nhật không có chữ Nhật: ${text}`);
  if (c.lang !== "ja" && JA.test(words)) fails.push(`${where}: lẫn chữ Nhật`);
  // Pháp dùng dấu phẩy thập phân trong công thức; Anh, Mỹ, Úc, Nhật dùng dấu chấm.
  const mathOnly = (text.match(/\$[^$]+\$/g) ?? []).join(" ");
  if (c.lang === "fr" && /\d\.\d/.test(mathOnly)) fails.push(`${where}: bản Pháp dùng dấu chấm thập phân: ${mathOnly}`);
  if (c.lang !== "fr" && /\d\{,\}(?!\d{3}(?!\d))\d/.test(mathOnly)) fails.push(`${where}: dấu phẩy thập phân kiểu Pháp ngoài bản Pháp`);
}

function checkLesson(c: Curriculum, lesson: Lesson, ids: Set<string>): void {
  const at = `${c.id}/${lesson.id}`;
  if (!c.levels.some((level) => level.id === lesson.level)) fails.push(`${at}: cấp học lạ ${lesson.level}`);
  for (const key of ["title", "ref", "summary"] as const) checkText(`${at}.${key}`, lesson[key], c);
  if (lesson.sections.length < 2) fails.push(`${at}: cần ít nhất 2 mục lý thuyết`);
  lesson.sections.forEach((s, i) => {
    checkText(`${at}.sections[${i}].heading`, s.heading, c);
    s.body.forEach((p, j) => checkText(`${at}.sections[${i}].body[${j}]`, p, c));
  });
  checkText(`${at}.example.ask`, lesson.example.ask, c);
  lesson.example.steps.forEach((step, i) => checkText(`${at}.example.steps[${i}]`, step, c));
  if (lesson.exercises.length < 3) fails.push(`${at}: cần ít nhất 3 bài tập`);
  for (const ex of lesson.exercises) {
    const where = `${at}/${ex.id}`;
    if (ids.has(ex.id)) fails.push(`trùng mã bài tập ${ex.id}`);
    ids.add(ex.id);
    checkText(`${where}.ask`, ex.ask, c);
    checkText(`${where}.hint`, ex.hint, c);
    ex.solution.forEach((line, i) => checkText(`${where}.solution[${i}]`, line, c));
    const computed = ex.verify();
    if (!Number.isFinite(computed)) fails.push(`${where}: verify() không ra số`);
    else if (!isRight(ex, computed)) fails.push(`${where}: đáp số ${ex.answer} khác giá trị tính lại ${computed}`);
    if (!isRight(ex, ex.answer)) fails.push(`${where}: đáp số không tự khớp`);
    if (isRight(ex, ex.answer + Math.max(0.1, 2 * (ex.tol ?? 0)))) fails.push(`${where}: sai số quá rộng`);
    const tol = ex.tol ?? 1e-6;
    if (tol > 0.05 * Math.max(1, Math.abs(ex.answer))) fails.push(`${where}: sai số ${tol} quá lớn so với đáp số`);
  }
}

const lessonIds = new Set<string>();
const exerciseIds = new Set<string>();
assert.deepEqual(CURRICULA.map((c) => c.id), ["phap", "nhat", "my", "anh", "uc"]);
assert.deepEqual(CURRICULA.map((c) => c.lang), ["fr", "ja", "en", "en", "en"]);
for (const c of CURRICULA) {
  for (const key of ["name", "summary"] as const) checkText(`${c.id}.${key}`, c[key], c);
  c.levels.forEach((level) => { checkText(`${c.id}.level ${level.id}`, level.name, c); checkText(`${c.id}.level ${level.id}.note`, level.note, c); });
  if (c.lessons.length < 6) fails.push(`${c.id}: cần ít nhất 6 bài`);
  if (!c.sources.length) fails.push(`${c.id}: thiếu nguồn chính thức`);
  for (const s of c.sources) if (!/^https:\/\/[a-z0-9.-]+\//.test(s.url)) fails.push(`${c.id}: đường dẫn nguồn lạ ${s.url}`);
  for (const level of c.levels) if (!c.lessons.some((lesson) => lesson.level === level.id)) fails.push(`${c.id}: cấp ${level.id} chưa có bài`);
  for (const lesson of c.lessons) {
    const key = `${c.id}/${lesson.id}`;
    if (lessonIds.has(key)) fails.push(`trùng mã bài ${key}`);
    if (!/^[a-z0-9-]+$/.test(lesson.id)) fails.push(`${key}: mã bài phải là chữ thường không dấu`);
    lessonIds.add(key);
    checkLesson(c, lesson, exerciseIds);
  }
}

// Ô trả lời: dấu phẩy thập phân, phân số, số toàn khổ của bàn phím Nhật, dấu trừ Unicode.
assert.equal(readAnswer("0,47"), 0.47);
assert.equal(readAnswer("5/16"), 5 / 16);
assert.equal(readAnswer("３２/３"), 32 / 3);
assert.equal(readAnswer("−64"), -64);
assert.equal(readAnswer(" 9 879 "), 9879);
assert.equal(readAnswer("abc"), null);

// Mỗi đường dẫn của mảng đều được Vercel đưa về ứng dụng, cả bản /en.
const config: { rewrites: { source: string; destination: string }[] } = JSON.parse(readFileSync("vercel.json", "utf8"));
for (const source of ["/quoc-te/:c", "/quoc-te/:c/:l", "/en/quoc-te", "/en/quoc-te/:c", "/en/quoc-te/:c/:l"]) {
  assert.equal(config.rewrites.find((r) => r.source === source)?.destination, "/index.html", `thiếu rewrite ${source}`);
}

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
const exercises = CURRICULA.reduce((n, c) => n + c.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
console.log(`intl: ${CURRICULA.length} chương trình, ${lessonIds.size} bài, ${exercises} bài tập đều khớp.`);
