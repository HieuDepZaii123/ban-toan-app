/**
 * Hiểu dễ: mỗi khái niệm trọng tâm có đủ nhịp ý chính, ngoài đời, áp dụng, làm thử,
 * lỗi hay gặp và tự kiểm, đủ hai thứ tiếng với cùng những con số,
 * công thức hợp lệ, không lộ chữ nội bộ, và mọi đáp số được kiểm bằng sympy.
 * Chạy: tsx scripts/plain.test.ts
 */
import { execFileSync } from "node:child_process";
import { cards } from "../src/content/cards.ts";
import { loadPlain, PLAIN_TOPICS } from "../src/content/plain/load.ts";
import type { Pair, PlainConcept } from "../src/content/plain/types.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
const assert = (cond: boolean, message: string) => { if (!cond) fails.push(message); };
const checks: { where: string; expr: string; expect: string }[] = [];

/** Tên tệp, mã chủ đề hay tên biến lọt ra chữ người học đọc. */
const LEAK = /\.(?:txt|tsx?|json|md)\b|\b[a-z]+-[a-z]+-[a-z]+\b|\b[a-z]{2,}[A-Z][A-Za-z]*\b|advanced/;

function outsideMath(text: string): string {
  return text.replace(/\$[^$]*\$/g, " ");
}

/** Những con số trong một câu, viết chung một kiểu để so bản Việt với bản Anh. */
function numbersOf(text: string, lang: "vi" | "en"): string[] {
  let s = text.replace(/\{,\}/g, ".").replace(/\\,/g, "");
  s = s.replace(/(\d) (?=\d{3}\b)/g, "$1");
  s = lang === "vi" ? s.replace(/(\d),(?=\d)/g, "$1.") : s.replace(/(\d),(?=\d{3}\b)/g, "$1");
  return [...s.matchAll(/\d+(?:\.\d+)?/g)].map((m) => m[0]).sort();
}

function textProblems(where: string, text: string): string[] {
  const out: string[] = [];
  if (text.trim() === "") out.push(`${where}: trống`);
  if (text.includes("$$")) out.push(`${where}: "$$"`);
  if ((text.match(/\$/g) ?? []).length % 2 === 1) out.push(`${where}: thiếu dấu $`);
  for (const [, math = ""] of text.matchAll(/\$([^$]*)\$/g)) {
    if ([...math].some((char) => (char.codePointAt(0) ?? 0) < 32)) out.push(`${where}: ký tự điều khiển trong $…$`);
    if (/(^|[^\\])%/.test(math)) out.push(`${where}: dấu % chưa thoát`);
    if (/(?:-\s*\+|\+\s*-|-\s*-)/.test(math.replace(/\\[a-zA-Z]+/g, "a"))) out.push(`${where}: dấu lạ trong ${math}`);
  }
  const outside = outsideMath(text);
  if (/\\(?:frac|dfrac|sqrt|times|cdot|neq|infty|le|ge)\b/.test(outside)) out.push(`${where}: lệnh TeX nằm ngoài $…$`);
  if (LEAK.test(outside)) out.push(`${where}: lộ chữ nội bộ: ${outside.match(LEAK)?.[0]}`);
  return out;
}

function pair(where: string, text: Pair, prose: boolean): void {
  fails.push(...textProblems(`${where} vi`, text.vi), ...textProblems(`${where} en`, text.en));
  fails.push(...mathProblems(`${where} vi`, text.vi), ...mathProblems(`${where} en`, text.en));
  if (prose) assert(MARK.test(text.vi), `${where}: bản tiếng Việt thiếu dấu: ${text.vi.slice(0, 50)}`);
  assert(!MARK.test(text.en), `${where}: bản tiếng Anh còn chữ Việt: ${text.en.slice(0, 50)}`);
  const vi = numbersOf(text.vi, "vi").join(" ");
  const en = numbersOf(text.en, "en").join(" ");
  assert(vi === en, `${where}: số liệu hai bản khác nhau: [${vi}] và [${en}]`);
}

function concept(where: string, item: PlainConcept): void {
  pair(`${where}.name`, item.name, true);
  pair(`${where}.idea`, item.idea, true);
  pair(`${where}.life`, item.life, true);
  assert(item.use.length >= 2 && item.use.length <= 4, `${where}: cách áp dụng nên có 2 đến 4 bước`);
  item.use.forEach((step, i) => pair(`${where}.use[${i}]`, step, true));
  pair(`${where}.worked.ask`, item.worked.ask, true);
  assert(item.worked.steps.length >= 2, `${where}: bài làm thử cần ít nhất hai bước`);
  item.worked.steps.forEach((step, i) => pair(`${where}.worked.steps[${i}]`, step, false));
  pair(`${where}.worked.answer`, item.worked.answer, false);
  pair(`${where}.trap`, item.trap, true);
  pair(`${where}.check.ask`, item.check.ask, true);
  pair(`${where}.check.why`, item.check.why, true);
  item.check.options.forEach((option, i) => pair(`${where}.check.options[${i}]`, option, false));
  assert(new Set(item.check.options.map((x) => x.vi)).size === 3 && new Set(item.check.options.map((x) => x.en)).size === 3, `${where}: ba lựa chọn phải khác nhau`);
  assert([0, 1, 2].includes(item.check.answer), `${where}: đáp án ngoài ba lựa chọn`);
  assert(item.checks.length >= 2, `${where}: cần ít nhất hai phép kiểm sympy`);
  item.checks.forEach((check) => checks.push({ where, ...check }));
}

let total = 0;
for (const id of PLAIN_TOPICS) {
  assert(cards.some((card) => card.id === id), `${id}: không có chủ đề này`);
  const items = await loadPlain(id);
  assert(items.length >= 2, `${id}: cần ít nhất hai khái niệm`);
  assert(new Set(items.map((item) => item.id)).size === items.length, `${id}: trùng mã khái niệm`);
  for (const item of items) concept(`${id}.${item.id}`, item);
  total += items.length;
}
for (const id of ["exp", "survey", "integral", "probability", "thong-ke"]) {
  assert(PLAIN_TOPICS.includes(id), `${id}: chủ đề lớp 12 chưa có phần Hiểu dễ`);
}
assert((await loadPlain("no-such-topic")).length === 0, "chủ đề lạ phải trả về danh sách rỗng");

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
execFileSync("python3", ["scripts/dang_sympy.py"], { input: JSON.stringify(checks), stdio: ["pipe", "inherit", "inherit"] });
console.log(`hiểu dễ ok: ${PLAIN_TOPICS.length} chủ đề, ${total} khái niệm, ${checks.length} phép kiểm`);
