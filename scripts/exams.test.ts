/**
 * Thư viện đề thi: đủ đề cho mỗi lớp, mỗi chương, mỗi chủ đề; cấu trúc và thang điểm đúng; và đáp số của
 * mọi câu có trong đề được tính lại bằng SymPy.
 * Chạy: tsx scripts/exams.test.ts
 */
import { execFileSync } from "node:child_process";
import { cards } from "../src/content/cards.ts";
import { gradeBooks } from "../src/content/grades/index.ts";
import type { GradeCheck } from "../src/content/grades/types.ts";
import { buildExam, fitsShort, scoreExam, type ExamItem, type ExamPaper, type ExamSources } from "../src/exams/build.ts";
import { examHref, gradeExams, topicExam, VARIANTS, type ExamDef } from "../src/exams/catalog.ts";
import { HAND_EXAM_ITEMS } from "../src/exams/handwritten.ts";
import { thptBank, thptById } from "../src/thpt/bank.ts";
import { sympyRows } from "./questionCheck.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const sources: ExamSources = {
  books: gradeBooks,
  thpt: thptBank,
  hand: HAND_EXAM_ITEMS,
  topicNames: Object.fromEntries(cards.map((card) => [card.id, card.title])),
};

const defs: ExamDef[] = [];
for (const book of gradeBooks) {
  const list = gradeExams(book);
  defs.push(...list);
  for (const kind of ["giua-hk1", "cuoi-hk1", "giua-hk2", "cuoi-hk2"]) assert(list.some((def) => def.kind === kind), `lớp ${book.grade}: thiếu đề ${kind}`);
  assert(book.grade !== 9 || list.some((def) => def.kind === "vao-10"), "lớp 9: thiếu đề ôn thi vào lớp 10");
  for (const chapter of book.chapters) assert(list.some((def) => def.id === `chuong-${chapter.id}`), `lớp ${book.grade}: chương ${chapter.id} chưa có đề`);
  // Hai học kì không bỏ sót chương nào của chương trình, và mỗi chương chỉ ở một học kì.
  const terms = list.filter((def) => def.kind === "cuoi-hk1" || def.kind === "cuoi-hk2").flatMap((def) => def.scope);
  assert(new Set(terms).size === terms.length, `lớp ${book.grade}: một chương nằm ở cả hai học kì`);
  const missing = book.chapters.filter((chapter) => !terms.includes(`${book.grade}/${chapter.id}`) && chapter.id !== "kiem-dinh");
  assert(missing.length === 0, `lớp ${book.grade}: chương chưa vào học kì nào: ${missing.map((chapter) => chapter.id).join(", ")}`);
  for (const def of list) {
    const known = new Set(book.chapters.map((chapter) => `${book.grade}/${chapter.id}`));
    assert(def.scope.length > 0 && def.scope.every((scope) => known.has(scope)), `${def.id} lớp ${book.grade}: phạm vi có chương lạ`);
  }
}
for (const card of cards) defs.push(topicExam({ id: card.id, name: card.title, nameEn: card.titleEn, grade: card.grade }, gradeBooks));

const hrefs = defs.map((def) => examHref(def));
assert(new Set(hrefs).size === hrefs.length, "trùng đường dẫn đề");

// Câu viết tay chỉ gắn vào phạm vi có thật: một chủ đề trong cards.ts hoặc một chương của sách.
const scopes = new Set([...cards.map((card) => `u/${card.id}`), ...gradeBooks.flatMap((book) => book.chapters.map((chapter) => `${book.grade}/${chapter.id}`))]);
for (const scope of Object.keys(HAND_EXAM_ITEMS)) assert(scopes.has(scope), `câu viết tay gắn vào phạm vi lạ ${scope}`);

for (const def of defs) {
  for (const [lang, title] of Object.entries(def.titles)) assert(title.trim().length > 0, `${def.id}: thiếu tên ${lang}`);
  assert(MARK.test(def.titles.vi), `${def.id}: tên tiếng Việt thiếu dấu`);
  assert(/[\u3040-\u30ff\u4e00-\u9fff]/.test(def.titles.ja), `${def.id}: tên tiếng Nhật chưa có chữ Nhật`);
  assert(Math.abs(def.parts.reduce((sum, part) => sum + part.points, 0) - 10) < 1e-9, `${def.id}: cấu trúc không đủ 10 điểm`);
}

function drillKey(key: string): { checks: GradeCheck[]; value?: number; tolerance?: number; prompt?: string } | null {
  const hand = /^h:(.+)\/(\d+)$/.exec(key);
  if (hand) {
    const item = HAND_EXAM_ITEMS[hand[1]!]?.[Number(hand[2])];
    if (!item) return null;
    return item.kind === "number" ? { checks: item.checks, value: item.value, tolerance: item.tolerance } : { checks: item.checks };
  }
  const match = /^(\d+)\/(.+)\/([dv])(\d+)$/.exec(key);
  if (!match) return null;
  const book = gradeBooks.find((item) => item.grade === Number(match[1]));
  const lesson = book?.chapters.flatMap((chapter) => chapter.lessons).find((item) => item.id === match[2]);
  if (!lesson) return null;
  if (match[3] === "v") {
    const example = lesson.examples[Number(match[4])];
    return example ? { checks: example.checks } : null;
  }
  const drill = lesson.drills[Number(match[4])];
  if (!drill) return null;
  return drill.ask?.kind === "number" ? { checks: drill.checks, value: drill.ask.value, tolerance: drill.ask.tolerance, prompt: drill.prompt } : { checks: drill.checks };
}

const used = new Map<string, ExamItem>();
let papers = 0;
const exact = () => true;

function checkPaper(paper: ExamPaper): void {
  const { def } = paper;
  const where = `${def.kind === "chu-de" ? "chủ đề" : `lớp ${def.grade}`} ${def.id} đề ${paper.variant}`;
  papers += 1;
  const items = paper.parts.flatMap((part) => part.items);
  assert(items.length > 0, `${where}: đề rỗng`);
  assert(new Set(items.map((item) => item.key)).size === items.length, `${where}: một câu xuất hiện hai lần`);
  const points = paper.parts.reduce((sum, part) => sum + part.each * part.items.length, 0);
  assert(Math.abs(points - 10) <= 0.1, `${where}: tổng điểm ${points}, không phải 10`);
  for (const part of paper.parts) assert(part.items.length > 0, `${where}: phần ${part.kind} rỗng`);
  if (def.bo2025) {
    // Đề học kì lớp 10–12 giữ đúng cấu trúc 2025: 12 câu bốn phương án, 4 câu bốn ý, 6 câu trả lời ngắn.
    const [tn, ds, tln] = paper.parts;
    assert(tn?.kind === "tn" && tn.items.length === 12 && tn.items.every((item) => item.kind === "choice" && item.options.length === 4), `${where}: Phần I phải có 12 câu bốn phương án`);
    assert(ds?.kind === "ds" && ds.items.length === 4 && ds.items.every((item) => item.kind === "truefalse" && item.statements.length === 4), `${where}: Phần II phải có 4 câu bốn ý`);
    assert(tln?.kind === "tln" && tln.items.length === 6 && tln.items.every((item) => item.kind === "number" && item.ask.kind === "number" && fitsShort(item.ask.value)), `${where}: Phần III phải có 6 câu trả lời ngắn`);
  }
  if (def.kind === "giua-hk1" || def.kind === "cuoi-hk1" || def.kind === "giua-hk2" || def.kind === "cuoi-hk2" || def.kind === "vao-10") {
    for (const spec of def.parts) {
      const part = paper.parts.find((item) => item.kind === spec.kind);
      assert((part?.items.length ?? 0) === spec.count, `${where}: phần ${spec.kind} có ${part?.items.length ?? 0}/${spec.count} câu`);
    }
  }
  if (def.kind === "chu-de") {
    for (const spec of def.parts) assert(paper.parts.find((item) => item.kind === spec.kind)?.items.length === spec.count, `${where}: phần ${spec.kind} chưa đủ câu`);
  }
  for (const item of items) {
    const inScope = item.source.grade === null ? def.scope.includes(`u/${item.source.chapterId}`) : def.scope.includes(`${item.source.grade}/${item.source.chapterId}`);
    assert(inScope, `${where}: câu ${item.key} ngoài phạm vi đề`);
    assert(item.prompt.trim().length > 0 && item.answer.trim().length > 0, `${where}: câu ${item.key} thiếu đề hoặc đáp án`);
    if (item.kind === "choice") assert(item.correct >= 0 && item.correct < item.options.length && new Set(item.options).size === item.options.length, `${where}: câu ${item.key} phương án lỗi`);
    if (item.kind === "truefalse") assert(item.truth.length === item.statements.length, `${where}: câu ${item.key} thiếu đáp án ý`);
    if (item.kind === "essay") assert(item.steps.length > 0, `${where}: câu tự luận ${item.key} thiếu lời giải`);
    used.set(item.key, item);
  }
  // Làm đúng mọi câu tự chấm và tự chấm đúng mọi câu tự luận thì được 10 điểm; bỏ trống thì 0.
  const perfect = Object.fromEntries(items.map((item) => [item.key, item.kind === "choice" ? { choice: item.correct } : item.kind === "truefalse" ? { marks: item.truth } : item.kind === "number" ? { text: "x" } : { self: 1 as const }]));
  assert(scoreExam(paper, perfect, exact).total === 10, `${where}: làm đúng hết mà không được 10`);
  assert(scoreExam(paper, {}, exact).total === 0, `${where}: bỏ trống mà vẫn có điểm`);
}

for (const def of defs) {
  const first = buildExam(def, sources, 1);
  assert(JSON.stringify(buildExam(def, sources, 1)) === JSON.stringify(first), `${def.id}: cùng mã đề mà ra đề khác`);
  for (let variant = 1; variant <= VARIANTS; variant += 1) checkPaper(variant === 1 ? first : buildExam(def, sources, variant));
  if (def.kind !== "chuong") {
    const keys = (paper: ExamPaper) => paper.parts.flatMap((part) => part.items.map((item) => item.key)).join();
    assert(keys(first) !== keys(buildExam(def, sources, 2)), `${def.id}: mã đề 1 và 2 giống hệt nhau`);
  }
}

// Văn bản câu viết tay: có dấu tiếng Việt và công thức KaTeX đọc được.
for (const [scope, items] of Object.entries(HAND_EXAM_ITEMS)) {
  items.forEach((item, index) => {
    const where = `viết tay ${scope}#${index}`;
    const texts = [item.prompt, item.answer, ...(item.kind === "truefalse" ? [...item.statements, ...item.reasons] : item.kind === "choice" ? [...item.options, ...item.solution] : item.solution)];
    assert(MARK.test(texts.join(" ")), `${where}: thiếu dấu tiếng Việt`);
    for (const text of texts) fails.push(...mathProblems(where, text));
    if (item.kind === "truefalse") {
      assert(item.statements.length === 4 && item.truth.length === 4 && item.reasons.length === 4 && item.checks.length === 4, `${where}: câu Đúng/Sai cần bốn ý, bốn lí do và bốn phép kiểm`);
      assert(item.truth.some(Boolean) && item.truth.some((truth) => !truth), `${where}: cần ít nhất một ý đúng và một ý sai`);
      const letters = item.truth.map((truth, at) => `ý ${"abcd"[at]} ${truth ? "đúng" : "sai"}`).join(", ");
      assert(item.answer.toLowerCase() === `${letters}.`, `${where}: dòng đáp án không khớp các ý: ${item.answer}`);
    }
    if (item.kind === "choice") assert(item.options.length === 4 && item.solution.length > 0, `${where}: câu nhiều lựa chọn cần bốn phương án và lời giải`);
    if (item.kind === "number") assert(fitsShort(item.value), `${where}: đáp số quá dài cho phiếu trả lời`);
  });
}

if (fails.length > 0) {
  console.error(fails.slice(0, 80).join("\n"));
  console.error(`${fails.length} lỗi`);
  process.exit(1);
}

// Mọi câu đã dùng trong đề, và mọi câu viết tay, được SymPy tính lại.
const checks: { where: string; expr: string; expect: string }[] = [];
const values: { where: string; value: number; tolerance?: number; expects: string[]; exprs: string[]; prompt?: string }[] = [];
const keys = new Set([...used.keys(), ...Object.entries(HAND_EXAM_ITEMS).flatMap(([scope, items]) => items.map((_, index) => `h:${scope}/${index}`))]);
const thptUsed = [...keys].filter((key) => key.startsWith("thpt:")).map((key) => thptById.get(key.slice(5)));
if (thptUsed.some((question) => question === undefined)) fails.push("không tìm thấy câu THPT gốc");
for (const key of keys) {
  if (key.startsWith("thpt:")) continue;
  const found = drillKey(key);
  if (!found) {
    fails.push(`không tìm thấy câu gốc của ${key}`);
    continue;
  }
  if (found.checks.length === 0) fails.push(`${key}: câu không có phép kiểm`);
  found.checks.forEach((check, index) => checks.push({ where: `${key}#${index}`, expr: check.expr, expect: check.expect }));
  if (found.value !== undefined) values.push({ where: key, value: found.value, tolerance: found.tolerance ?? 0.001, expects: found.checks.map((check) => check.expect), exprs: found.checks.map((check) => check.expr), prompt: found.prompt });
}
if (fails.length > 0) {
  console.error(fails.slice(0, 80).join("\n"));
  process.exit(1);
}
console.log(`exams: ${defs.length} đề, ${papers} mã đề, ${keys.size} câu; SymPy kiểm ${checks.length} phép kiểm, ${values.length} đáp số, ${thptUsed.length} câu THPT`);
const python = process.platform === "win32" ? "python" : "python3";
execFileSync(python, ["scripts/exams_sympy.py"], { input: JSON.stringify({ checks, values }), stdio: ["pipe", "inherit", "inherit"] });
// Câu của ngân hàng THPT dùng đúng bộ đối chiếu của ngân hàng đó.
execFileSync(python, ["scripts/practice_sympy.py"], { input: JSON.stringify(sympyRows(thptUsed.filter((question) => question !== undefined))), stdio: ["pipe", "inherit", "inherit"] });
console.log("exams ok");
