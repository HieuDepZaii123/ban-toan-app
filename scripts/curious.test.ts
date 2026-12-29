/**
 * Góc tò mò (src/curious): mỗi câu đố và mỗi điểm trên thanh trượt được tính lại độc lập bằng
 * SymPy, chữ hai ngôn ngữ không lẫn nhau, đường dẫn trỏ tới trang có thật, và ô trả lời đọc được
 * cách viết số của người Việt. Chạy: tsx scripts/curious.test.ts
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PUZZLES, isRight, puzzleIndexOn, readNumber, vnDay } from "../src/curious/puzzles.ts";
import { WONDERS, birthday, compound, foldThickness, fmt, handshakes, harmonic, montySwitch, riceGrains, ropeGap } from "../src/curious/wonders.ts";
import { cards } from "../src/content/cards.ts";

const fails: string[] = [];
const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const PAGES = new Set(["/kien-thuc", "/xuong-hinh", "/thi-nghiem", "/tu-duy", ...cards.map((card) => `/t/${card.id}`)]);

function bi(where: string, text: { vi: string; en: string }): void {
  if (!text.vi.trim() || !text.en.trim()) fails.push(`${where}: thiếu chữ`);
  if (VI.test(text.en.replace(/đồng|Bàn Toán|An|Bình/g, ""))) fails.push(`${where}: bản tiếng Anh còn chữ Việt: ${text.en}`);
  if (/\d\.\d/.test(text.vi)) fails.push(`${where}: bản tiếng Việt dùng dấu chấm thập phân: ${text.vi}`);
  if (/\d,\d(?!\d\d)/.test(text.en) && !/\(\d,\d\)/.test(text.en)) fails.push(`${where}: bản tiếng Anh dùng dấu phẩy thập phân: ${text.en}`);
}

const ids = new Set<string>();
for (const p of PUZZLES) {
  if (ids.has(p.id)) fails.push(`trùng mã ${p.id}`);
  ids.add(p.id);
  for (const key of ["title", "ask", "hint", "why", "more"] as const) bi(`${p.id}.${key}`, p[key]);
  if (p.unit) bi(`${p.id}.unit`, p.unit);
  if (!PAGES.has(p.href)) fails.push(`${p.id}: đường dẫn lạ ${p.href}`);
  if (!isRight(p, p.answer)) fails.push(`${p.id}: đáp số không tự khớp`);
  if (isRight(p, p.answer + 1)) fails.push(`${p.id}: sai số quá rộng`);
}
assert.ok(PUZZLES.length >= 30, "cần ít nhất 30 câu đố cho một tháng");

for (const w of WONDERS) {
  if (ids.has(w.id)) fails.push(`trùng mã ${w.id}`);
  ids.add(w.id);
  for (const key of ["title", "ask", "why", "more"] as const) bi(`${w.id}.${key}`, w[key]);
  w.options.forEach((option, i) => bi(`${w.id}.options[${i}]`, option));
  if (!w.options[w.answer]) fails.push(`${w.id}: phương án đúng không tồn tại`);
  if (!PAGES.has(w.href)) fails.push(`${w.id}: đường dẫn lạ ${w.href}`);
  if (w.start < 0 || w.start >= w.steps.length) fails.push(`${w.id}: vị trí đầu ngoài thanh trượt`);
  for (const x of w.steps) {
    for (const en of [false, true]) {
      const text = `${w.input(x, en)} ${w.output(x, en)}`;
      if (/NaN|Infinity|undefined/.test(text)) fails.push(`${w.id} tại ${x}: ${text}`);
      if (en && VI.test(text.replace(/đồng/g, ""))) fails.push(`${w.id} tại ${x}: bản Anh còn chữ Việt: ${text}`);
    }
  }
}

// Thanh trượt ra kết quả nào thì gửi đi kiểm bằng SymPy kết quả đó.
const compute: Record<string, (x: number) => number> = {
  "sinh-nhat": birthday,
  "gap-giay": foldThickness,
  "soi-day": ropeGap,
  "hat-gao": riceGrains,
  "monty-hall": montySwitch,
  "so-e": compound,
  "dieu-hoa": harmonic,
  "bat-tay-lop": handshakes,
};
const wonders: Record<string, [number, number][]> = {};
for (const w of WONDERS) {
  const f = compute[w.id];
  if (!f) {
    fails.push(`${w.id}: chưa có hàm tính để kiểm`);
    continue;
  }
  wonders[w.id] = w.steps.map((x) => [x, f(x)]);
}
const puzzles = Object.fromEntries(PUZZLES.map((p) => [p.id, p.answer]));
const tol = Object.fromEntries(PUZZLES.map((p) => [p.id, p.tol ?? 0]));
execFileSync("python3", ["scripts/curious_sympy.py"], { input: JSON.stringify({ puzzles, wonders, tol }), stdio: ["pipe", "inherit", "inherit"] });

// Ô trả lời đọc được cách viết số quen thuộc.
assert.equal(readNumber("7,5"), 7.5);
assert.equal(readNumber("7.5"), 7.5);
assert.equal(readNumber(" 5 050 "), 5050);
assert.equal(readNumber("5.050"), 5050);
assert.equal(readNumber("87,5%"), 87.5);
assert.equal(readNumber("abc"), null);
assert.equal(readNumber(""), null);
assert.equal(readNumber("1,2,3"), null);

// Câu đố đổi lúc nửa đêm giờ Việt Nam, không theo giờ UTC.
const vnMidnight = Date.UTC(2026, 11, 28, 17, 0, 0);
assert.equal(vnDay(vnMidnight) - vnDay(vnMidnight - 1), 1);
assert.notEqual(puzzleIndexOn(vnMidnight), puzzleIndexOn(vnMidnight - 1));
assert.equal(puzzleIndexOn(vnMidnight), puzzleIndexOn(vnMidnight + 23 * 3600 * 1000));

assert.equal(fmt(1234.5, 1, false), "1 234,5");
assert.equal(fmt(1234.5, 1, true), "1,234.5");

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`curious: ${PUZZLES.length} câu đố, ${WONDERS.length} điều bất ngờ đều đạt`);
