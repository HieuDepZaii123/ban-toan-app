/**
 * Đề luyện chung và luyện nhanh lớp 1–12: id ổn định, đáp số sympy.
 * Run with: tsx scripts/practice.test.ts
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import katex from "katex";
import { execFileSync } from "node:child_process";
import { sharedDrill } from "../src/content/sharedDrill.ts";
import { gradePractice, handPractice, questionsForGrade } from "../src/grades/practiceBank.ts";
import { dangOf, gradeDangs } from "../src/grades/dangTable.ts";
import { advancedTemplateKeys, templateKeyOf, thptTopics } from "../src/grades/practiceGen.ts";
import { originalPracticeId } from "../src/grades/practiceId.ts";
import { displayOrder } from "../src/lib/prng.ts";
import { answerGrade, emptyGradeBag, gradeIndex, gradePickKey, parseGradeBag, rememberGrade } from "../src/grades/practiceStore.ts";
import { resolveDrillIndex } from "../src/lib/drillPlace.ts";
import { checkMarked, checkShape, sympyRows } from "./questionCheck.ts";

const OLD = ["rao", "bayes", "cuc-tri", "sin3", "cheo", "tiep", "tich", "csc", "lai", "log", "chop", "kc", "nu", "cos", "tich0", "doan", "c52", "sinpi", "cau36", "bp1", "tb99", "lne", "hop3", "tru20", "tan45", "bac1"];
const ADDED = ["hs-gtln", "hs-tong", "lg-hai-mu", "lg-max", "tp-dien-tich", "tp-tung-phan", "hh-cau-v", "hh-duong", "xs-tong7", "tk-trung-vi"];

assert.deepEqual(sharedDrill.slice(0, 26).map((item) => item.id), OLD);
assert.deepEqual(sharedDrill.slice(26).map((item) => item.id), ADDED);
assert.equal(sharedDrill.length, 36);
for (const item of sharedDrill.slice(26)) {
  assert.ok(item.steps.length >= 3, item.id);
  assert.equal(new Set(item.choices).size, 4, item.id);
}

const HAND = ["l1-cong", "l1-tru", "l1-qua", "l1-lon"];
assert.deepEqual(handPractice.slice(0, 4).map((item) => item.id), HAND);
const handCounts = [9, 9, 9, 9, 9, 9, 9, 13, 17, 25, 31, 51];
assert.equal(handPractice.length, 200);
for (let grade = 1; grade <= 12; grade++) {
  const apps = questionsForGrade(grade).filter(q => q.id.startsWith(`l${grade}-vd-`));
  assert.equal(apps.length, 2);
  assert.equal(checkMarked(apps), 2);
  for (const q of apps) assert.ok(dangOf(grade, q.id), q.id);
}
assert.deepEqual(gradePractice.slice(0, handPractice.length), handPractice);
const upperCount = (grade: number) => thptTopics.filter((t) => t.grade === grade).reduce((n, t) => n + t.keys.length * 10, 0);
assert.equal(gradePractice.length, handPractice.length + 9 * 100 + [10, 11, 12].reduce((n, g) => n + upperCount(g), 0) + 60);
for (let grade = 1; grade <= 9; grade += 1) {
  const rows = questionsForGrade(grade);
  assert.equal(handPractice.filter((item) => item.grade === grade).length, handCounts[grade - 1], `lớp ${grade} câu viết tay`);
  assert.equal(rows.length, handCounts[grade - 1]! + (grade <= 3 ? 120 : 100), `lớp ${grade}: số câu không đúng`);
  assert.ok(rows.every((item) => item.grade === grade), `lớp ${grade} lẫn lớp khác`);
  checkShape(rows, `lớp ${grade}`);
}
for (let grade = 10; grade <= 12; grade += 1) {
  const rows = questionsForGrade(grade);
  assert.equal(handPractice.filter((item) => item.grade === grade).length, handCounts[grade - 1], `lớp ${grade} câu viết tay`);
  assert.ok(upperCount(grade) >= 150);
  assert.equal(rows.length, handCounts[grade - 1]! + upperCount(grade), `lớp ${grade} cần ít nhất 150 câu sinh`);
  assert.ok(rows.every((item) => item.grade === grade), `lớp ${grade} lẫn lớp khác`);
  checkShape(rows, `lớp ${grade}`);
}
assert.equal(new Set(gradePractice.map((item) => item.id)).size, gradePractice.length);
assert.ok(checkMarked(gradePractice.slice(handPractice.length)) >= 1000, "số được quá ít đáp án");

const restoredTemplates = {
  tong3: [1, "d1-cong-ba-so"],
  tien: [1, "d1-tien"],
  trunho2: [2, "d2-tru-ba-so"],
  phan: [2, "d2-mot-phan"],
  chia3: [3, "d3-nhan-chia"],
  do: [3, "d3-do"],
} as const;
const keys = new Set(Object.keys(restoredTemplates));
const additions = new Set(handPractice.slice(48));
const legacy = gradePractice.filter((q) => !additions.has(q) && !keys.has(templateKeyOf(q.id)) && !advancedTemplateKeys.has(templateKeyOf(q.id)));
assert.equal(legacy.length, 1398);
// The current IDs separate grade practice from THPT. All generated upper-grade rows
// must still resolve to the same templates, categories and display order as the original IDs.
for (const grade of [10, 11, 12]) {
  const questions = questionsForGrade(grade);
  const ids = questions.map((q) => q.id);
  const generated = questions.filter((q) => q.id.startsWith("quick-"));
  assert.equal(generated.length, upperCount(grade));
  for (const q of generated) {
    const original = q.id.slice("quick-".length);
    assert.equal(originalPracticeId(q.id), original);
    assert.ok(original.startsWith(`l${grade}-`), q.id);
    assert.ok(templateKeyOf(q.id), q.id);
    assert.equal(templateKeyOf(q.id), templateKeyOf(original));
    assert.ok(dangOf(grade, q.id), q.id);
    assert.equal(dangOf(grade, q.id), dangOf(grade, original));

    const oldKey = gradePickKey(grade, original);
    const newKey = gradePickKey(grade, q.id);
    const previous = (q.answer + 1) % 4;
    // Existing answers in the new namespace must win, regardless of insertion order.
    for (const picks of [{ [oldKey]: previous }, { [oldKey]: previous, [newKey]: q.answer }, { [newKey]: q.answer, [oldKey]: previous }]) {
      const saved = parseGradeBag(JSON.stringify({ at: { [grade]: original }, picks }));
      assert.equal(ids[gradeIndex(ids, saved, grade)], q.id);
      assert.equal(saved.picks[newKey], picks[newKey] ?? previous);
    }
  }
}
// Keep #80's checksum intact: only undo the storage prefix when comparing to 271a4db.
const snapshot = JSON.stringify(legacy.map((q) => [originalPracticeId(q.id), q.prompt, q.choices, q.answer])) + "\n";
assert.equal(createHash("sha256").update(snapshot).digest("hex"), "1f36d988beff565d0e645417e61b4f60d5b281238f781f3f480666532e9e3291");
const du = legacy.find((q) => q.id === "l3-du-1");
assert.ok(du);
assert.match(du.prompt, /105\\div 8/);
assert.equal(du.answer, 1);
assert.equal(displayOrder(du.id, du.choices.length)[3], du.answer); // saved display D

function checkStepMath(tex: string, id: string) {
  const math = tex.replace(/\\times/g, "*").replace(/\\div/g, "/").replace(/\s/g, "");
  if (!math.includes("=")) return;
  function value(expr: string) {
    if (/^\d+(?:[+-]\d+)*$/.test(expr)) return (expr.match(/[+-]?\d+/g) ?? []).reduce((a, b) => a + Number(b), 0);
    const m = /^(\d+)([*/])(\d+)$/.exec(expr);
    assert.ok(m, `${id}: phép tính chưa có kiểm tra độc lập: ${expr}`);
    return m[2] === "*" ? Number(m[1]) * Number(m[3]) : Number(m[1]) / Number(m[3]);
  }
  const sides = math.split("=").map(value);
  assert.ok(sides.every((side) => side === sides[0]), `${id}: sai phép tính ${tex}`);
}

for (const [key, [grade, category]] of Object.entries(restoredTemplates)) {
  const rows = questionsForGrade(grade).filter((q) => templateKeyOf(q.id) === key);
  assert.deepEqual(rows.map((q) => q.id), Array.from({ length: 10 }, (_, i) => `l${grade}-${key}-${i + 1}`));
  assert.equal(new Set(rows.map((q) => q.prompt)).size, 10, key);
  assert.deepEqual(gradeDangs(grade).filter((d) => d.keys.includes(key)).map((d) => d.id), [category]);
  for (const q of rows) {
    assert.equal(dangOf(grade, q.id)?.id, category, q.id);
    const ns = [...q.prompt.matchAll(/\d+/g)].map((m) => Number(m[0]));
    const [a = NaN, b = NaN, c = NaN] = ns;
    let result: number;
    let unit = "";
    if (key === "tong3" || key === "tien") {
      assert.equal(ns.length, key === "tong3" ? 3 : 2, q.id);
      result = ns.reduce((x, y) => x + y, 0);
      assert.ok(result <= 100, q.id);
      unit = key === "tien" ? " nghìn đồng" : "";
    } else if (key === "trunho2") {
      assert.ok(a >= 100 && a < 1000 && b >= 10 && b < 100 && a % 10 < b % 10, q.id);
      assert.ok(Math.floor(a / 10) % 10 > Math.floor(b / 10), q.id);
      result = a - b;
    } else if (key === "phan") {
      assert.match(q.prompt, /Một phần (hai|năm)/);
      const denominator = q.prompt.includes("phần hai") ? 2 : 5;
      result = a / denominator;
      unit = " viên bi";
    } else if (key === "chia3") {
      assert.ok(a >= 100 && a < 1000 && b >= 2 && b <= 9 && a % b === 0, q.id);
      result = a / b;
    } else {
      assert.equal(ns.length, 3, q.id); // đề không được ghi sẵn kết quả
      result = Math.max(a, b, c);
      unit = " cm";
    }
    assert.ok(Number.isInteger(result), q.id);
    assert.equal(q.choices[q.answer], `$${result}$${unit}`, q.id);
    assert.equal(new Set(q.choices).size, 4, q.id);
    for (const part of [q.prompt, ...q.choices, ...q.steps]) {
      const tokens = part.split("$");
      assert.equal(tokens.length % 2, 1, `${q.id}: thiếu dấu đóng công thức`);
      for (const [i, tex] of tokens.entries()) {
        if (i % 2 !== 1) continue;
        katex.renderToString(tex, { throwOnError: true, strict: "error" });
        if (q.steps.includes(part)) checkStepMath(tex, q.id);
      }
    }
  }
}

const ids = sharedDrill.map((item) => item.id);
assert.equal(resolveDrillIndex(ids, "5", null), 5);
assert.equal(resolveDrillIndex(ids, "0", "bac1"), ids.indexOf("bac1"));
assert.equal(resolveDrillIndex(ids, "99", "khong-co"), 0);
assert.equal(resolveDrillIndex([...ids, "sau-nay"], "26", "hs-gtln"), ids.indexOf("hs-gtln"));

const bag = answerGrade(rememberGrade(emptyGradeBag(), 1, "l1-cong"), 1, "l1-cong", 0);
assert.equal(bag.picks[gradePickKey(1, "l1-cong")], 0);
assert.equal(gradeIndex(["l1-tru", "l1-cong"], bag, 1), 1);
const restored = parseGradeBag(JSON.stringify(bag));
assert.equal(restored.at["1"], "l1-cong");
assert.equal(restored.picks[gradePickKey(1, "l1-cong")], 0);

const thpt = [
  { where: "hs-gtln", lhs: "Max((-x**2+4*x).subs(x,0), (-x**2+4*x).subs(x,2), (-x**2+4*x).subs(x,3))", rhs: "4" },
  { where: "hs-tong", lhs: "sum(solve(x**2-5*x+6, x))", rhs: "5" },
  { where: "lg-hai-mu", lhs: "cos(pi/6)", rhs: "sqrt(3)/2" },
  { where: "lg-max", lhs: "sqrt(3**2+4**2)", rhs: "5" },
  { where: "tp-dien-tich", lhs: "integrate(x-x**2,(x,0,1))", rhs: "Rational(1,6)" },
  { where: "tp-tung-phan", lhs: "integrate(x*exp(x),(x,0,1))", rhs: "1" },
  { where: "hh-cau-v", lhs: "Rational(4,3)*pi*8", rhs: "32*pi/3" },
  { where: "hh-duong", lhs: "Abs(-10)/sqrt(9+16)", rhs: "2" },
  { where: "xs-tong7", lhs: "Rational(6,36)", rhs: "Rational(1,6)" },
  { where: "tk-trung-vi", lhs: "(5+7)/2", rhs: "6" },
];
const rows = [
  ...thpt,
  ...sympyRows(gradePractice),
];
execFileSync(process.platform === "win32" ? "python" : "python3", ["scripts/practice_sympy.py"], { input: JSON.stringify(rows), stdio: ["pipe", "inherit", "inherit"] });
console.log("practice bank ok");

