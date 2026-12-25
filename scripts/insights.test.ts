/**
 * Thẻ kiến thức theo chương (lớp 1–12): cấu trúc, liên kết bài học, bản dịch bốn thứ tiếng
 * và đối chiếu đáp án/ ví dụ bằng SymPy.
 * Chạy: tsx scripts/insights.test.ts
 */
import { execFileSync } from "node:child_process";
import { gradeBooks } from "../src/content/grades/index.ts";
import { findLesson } from "../src/content/grades/lessons.ts";
import { primaryInsights } from "../src/content/insights/primary.ts";
import { middleInsights } from "../src/content/insights/middle.ts";
import { highInsights } from "../src/content/insights/high.ts";
import type { Insight, Reading } from "../src/content/insights/types.ts";
import { insightChecks } from "./insightChecks.ts";

const fails: string[] = [];
function check(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const bands = [
  ["primary", primaryInsights],
  ["middle", middleInsights],
  ["high", highInsights],
] as const;

const insights: Record<string, Insight> = {};
const seen = new Set<string>();
for (const [band, items] of bands) {
  for (const [key, item] of Object.entries(items)) {
    check(!seen.has(key), `${band}: trùng khóa ${key}`);
    seen.add(key);
    insights[key] = item;
  }
}

const chapters = new Map<string, { grade: number; lessonIds: Set<string> }>();
let chapterCount = 0;
for (const book of gradeBooks) {
  for (const chapter of book.chapters) {
    chapterCount++;
    chapters.set(`${book.grade}/${chapter.id}`, {
      grade: book.grade,
      lessonIds: new Set(chapter.lessons.map((lesson) => lesson.id)),
    });
  }
}

check(seen.size === chapterCount, `Số thẻ (${seen.size}) khác số chương (${chapterCount})`);
for (const key of chapters.keys()) check(key in insights, `Thiếu thẻ cho chương ${key}`);
for (const key of Object.keys(insights)) check(chapters.has(key), `Thẻ thừa hoặc sai khóa: ${key}`);

const placeholders = /^(?:todo|tbd|\.\.\.|…|-+)$/i;
function checkReading(where: string, row: Reading): void {
  check(Array.isArray(row) && row.length === 4, `${where}: cần đủ 4 thứ tiếng`);
  if (!Array.isArray(row)) return;
  row.forEach((text, index) => {
    check(typeof text === "string", `${where}[${index}]: không phải chuỗi`);
    if (typeof text !== "string") return;
    const trimmed = text.trim();
    check(trimmed.length >= 2, `${where}[${index}]: rỗng hoặc quá ngắn`);
    check(!placeholders.test(trimmed), `${where}[${index}]: còn chỗ trống ${trimmed}`);
  });
}

let sympyRows = 0;
const rows: { where: string; expr: string; expect: string }[] = [];

for (const [key, item] of Object.entries(insights)) {
  const chapter = chapters.get(key);
  checkReading(`${key}: idea`, item.idea);
  checkReading(`${key}: question`, item.question);
  checkReading(`${key}: hint`, item.hint);
  checkReading(`${key}: takeaway`, item.takeaway);

  check(typeof item.example === "string" && item.example.trim().length > 0, `${key}: thiếu ví dụ`);
  check(Array.isArray(item.steps) && item.steps.length === 2, `${key}: cần đúng 2 bước giải`);
  if (Array.isArray(item.steps)) {
    item.steps.forEach((step, index) => check(typeof step === "string" && step.trim().length > 0, `${key}: bước ${index + 1} rỗng`));
  }

  check(Array.isArray(item.choices) && item.choices.length === 4, `${key}: cần đúng 4 lựa chọn`);
  if (Array.isArray(item.choices)) {
    item.choices.forEach((choice, index) => check(typeof choice === "string" && choice.trim().length > 0, `${key}: lựa chọn ${index} rỗng`));
    check(new Set(item.choices).size === 4, `${key}: các lựa chọn bị trùng`);
  }
  check(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, `${key}: đáp án sai chỉ số`);

  check(typeof item.link === "string" && item.link.startsWith(key.slice(0, key.indexOf("/") + 1)), `${key}: liên kết khác lớp`);
  if (chapter) {
    const lessonId = item.link.slice(item.link.indexOf("/") + 1);
    check(chapter.lessonIds.has(lessonId), `${key}: bài liên kết ${item.link} không thuộc chương`);
    const book = gradeBooks.find((candidate) => candidate.grade === chapter.grade)!;
    const found = findLesson(book, lessonId);
    check(found?.chapter.lessons.some((lesson) => lesson.id === lessonId) === true, `${key}: findLesson không thấy ${lessonId}`);
  }

  const triple = insightChecks[key];
  check(triple !== undefined, `${key}: thiếu phép kiểm SymPy`);
  if (triple && item.choices && item.choices[item.answer] !== undefined) {
    const [answerExpr, exampleExpr, expected] = triple;
    check(answerExpr.length > 0 && exampleExpr.length > 0 && expected.length > 0, `${key}: phép kiểm SymPy rỗng`);
    rows.push({
      where: `${key} · đáp án`,
      expr: answerExpr,
      expect: item.choices[item.answer].replace(/,/g, "."),
    });
    rows.push({ where: `${key} · ví dụ`, expr: exampleExpr, expect: expected });
    sympyRows += 2;
  }
}

for (const key of Object.keys(insightChecks)) {
  check(key in insights, `Phép kiểm SymPy thừa: ${key}`);
}

if (fails.length > 0) {
  console.error(fails.slice(0, 60).join("\n"));
  if (fails.length > 60) console.error(`… và ${fails.length - 60} lỗi nữa`);
  process.exit(1);
}

execFileSync(process.platform === "win32" ? "python" : "python3", ["scripts/dang_sympy.py"], {
  input: JSON.stringify(rows),
  stdio: ["pipe", "inherit", "inherit"],
});
console.log(`insights ok: ${seen.size} chương, ${Object.keys(insightChecks).length} thẻ, ${sympyRows} phép kiểm SymPy`);
