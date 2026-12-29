/**
 * Bài thư viện Python (math, NumPy, SymPy, pandas, Matplotlib, SciPy): cấu trúc, KaTeX, liên kết,
 * đáp số bài luyện và kết quả đã lưu. Không cần mạng. Kết quả chạy thật do pylibs-pyodide.test.ts kiểm.
 * Run with: tsx scripts/pylibs.test.ts
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { pyLibraries } from "../src/science/pyLibs/libraries.ts";
import { pyLibHref, pyLibTopics } from "../src/science/pyLibs/pyLibIndex.ts";
import { PYODIDE_VERSION } from "../src/science/pyLibs/runtime.ts";
import { CORE_MB, LIBRARY_MB } from "../src/science/pyLibs/sizes.ts";
import outputs from "../src/science/pyLibs/outputs.json";
import { programTopics } from "../src/science/programmingIndex.ts";
import { scienceById } from "../src/science/catalog.ts";
import { topicById } from "../src/content/catalog.ts";
import { searchSite } from "../src/lib/search.ts";
import { BLANK, leanDrills, leanExamples, tactics } from "../src/science/mathlib/lessons.ts";
import { leanWebHref } from "../src/science/mathlib/leanWeb.ts";
import { MARK, mathProblems } from "./testkit.ts";

const stored = outputs as Record<string, { stdout: string; figure?: string }>;
const fails: string[] = [];
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

assert.equal(pkg.dependencies.pyodide, PYODIDE_VERSION, "Trình duyệt và CI phải dùng cùng bản Pyodide");
assert.deepEqual(pyLibraries.map(item => item.id), pyLibTopics.map(item => item.id));
assert.ok(CORE_MB > 0);

const exampleIds = new Set<string>();
const drillIds = new Set<string>();
/** Cùng quy tắc với ô trả lời: số nguyên, thập phân hoặc phân số. */
function exact(raw: string): [bigint, bigint] | null {
  const fraction = /^(-?\d+)\/(\d+)$/.exec(raw);
  if (fraction) return BigInt(fraction[2]!) === 0n ? null : [BigInt(fraction[1]!), BigInt(fraction[2]!)];
  const decimal = /^(-?\d+)(?:\.(\d+))?$/.exec(raw);
  return decimal ? [BigInt(decimal[1]! + (decimal[2] ?? "")), 10n ** BigInt((decimal[2] ?? "").length)] : null;
}

function checkPair(label: string, pair: readonly [string, string]) {
  const [vi, en] = pair;
  for (const [lang, text] of [["vi", vi], ["en", en]] as const) {
    if (!text.trim() || text.includes("�")) fails.push(`${label} ${lang}: trống hoặc lỗi mã`);
    if (text.split("$").length % 2 === 0) fails.push(`${label} ${lang}: thiếu dấu $`);
    fails.push(...mathProblems(`${label} ${lang}`, text));
    if (lang === "en" && MARK.test(text.replace(/Bàn Toán/g, ""))) fails.push(`${label}: chữ Việt trong bản tiếng Anh`);
  }
}

function checkHref(label: string, href: string) {
  const url = new URL(href, "https://ban-toan.local");
  const topic = /^\/t\/([^/]+)$/.exec(url.pathname);
  const science = /^\/khoa-hoc\/([^/]+)$/.exec(url.pathname);
  if (topic) {
    if (!topicById(topic[1]!)) fails.push(`${label}: không có chủ đề ${href}`);
  } else if (science) {
    if (!scienceById(science[1]!)) fails.push(`${label}: không có khoa học ${href}`);
    const bai = url.searchParams.get("bai");
    if (bai && !programTopics.some(item => item.id === bai)) fails.push(`${label}: không có bài ${href}`);
  } else fails.push(`${label}: liên kết lạ ${href}`);
}

for (const library of pyLibraries) {
  assert.ok(library.examples.length >= 3, library.id);
  assert.ok(library.drills.length >= 2, library.id);
  assert.ok(library.id in LIBRARY_MB, library.id);
  assert.equal(library.packages.length === 0, library.id === "math");
  for (const pair of [library.purpose, library.when, library.avoid]) checkPair(library.id, pair);
  for (const example of library.examples) {
    assert.ok(!exampleIds.has(example.id), example.id);
    exampleIds.add(example.id);
    checkPair(example.id, example.title);
    checkPair(example.id, example.note);
    checkPair(example.id, example.lesson.label);
    checkHref(example.id, example.lesson.href);
    assert.ok(example.code.trim() && !/\t/.test(example.code), example.id);
    for (const name of library.packages) {
      const module = name === "matplotlib" ? "matplotlib.pyplot" : name;
      if (!example.code.includes("import " + module) && !example.code.includes("from " + module)) fails.push(`${example.id}: không import ${module}`);
    }
    const saved = stored[example.id];
    if (!saved) { fails.push(`${example.id}: thiếu kết quả trong outputs.json`); continue; }
    if (!saved.stdout.trim()) fails.push(`${example.id}: kết quả rỗng`);
    const draws = /plt\.(plot|hist|bar|scatter)\(/.test(example.code);
    if (draws !== Boolean(saved.figure)) fails.push(`${example.id}: hình đã lưu không khớp mã`);
    if (saved.figure && !existsSync(new URL(`../public/hinh-python/${saved.figure}`, import.meta.url))) fails.push(`${example.id}: thiếu ${saved.figure}`);
  }
  for (const drill of library.drills) {
    assert.ok(!drillIds.has(drill.id), drill.id);
    drillIds.add(drill.id);
    if (!exact(drill.answer)) fails.push(`${drill.id}: đáp số không phải số hoặc phân số: ${drill.answer}`);
    assert.equal(drill.steps.length, drill.stepsEn.length, drill.id);
    checkPair(drill.id, [drill.q, drill.qEn]);
    drill.steps.forEach((step, i) => checkPair(drill.id, [step, drill.stepsEn[i]!]));
    assert.ok(drill.check.includes("print("), drill.id);
  }
}
for (const id of Object.keys(stored)) if (!exampleIds.has(id)) fails.push(`outputs.json thừa ${id}`);

// Bài Mathlib (Lean): chữ, liên kết, đáp số. Lean biên dịch mã trong scripts/mathlib-lessons.test.ts.
assert.ok(leanExamples.length >= 6 && leanDrills.length >= 3);
for (const tactic of tactics) checkPair(tactic.name, tactic.what);
for (const example of leanExamples) {
  assert.ok(!exampleIds.has(example.id), example.id);
  exampleIds.add(example.id);
  for (const pair of [example.title, example.note, example.lesson.label]) checkPair(example.id, pair);
  checkHref(example.id, example.lesson.href);
  assert.match(example.code, /^import Mathlib\./, example.id);
  assert.ok(/:= by|:= [A-Za-z]/.test(example.code), example.id);
  const href = new URL(leanWebHref(example.code));
  assert.equal(href.origin, "https://live.lean-lang.org");
  assert.equal(decodeURIComponent(href.hash.slice("#code=".length)), example.code);
}
for (const drill of leanDrills) {
  checkPair(drill.id, [drill.q, drill.qEn]);
  drill.steps.forEach((step, i) => checkPair(drill.id, [step, drill.stepsEn[i]!]));
  assert.ok(drill.q.includes(BLANK) && drill.qEn.includes(BLANK) && drill.template.includes(BLANK), drill.id);
  assert.ok(drill.template.endsWith(drill.q.slice(drill.q.indexOf("example"))), drill.id + ": đề phải trùng mã được kiểm");
  if (!exact(drill.answer)) fails.push(`${drill.id}: đáp số không phải số`);
}

for (const topic of pyLibTopics) {
  for (const lang of ["vi", "en"] as const) {
    const query = topic.id === "math" ? topic[lang] : pyLibraries.find(item => item.id === topic.id)!.name;
    const results = await searchSite(query, lang);
    if (!results.some(item => item.href === pyLibHref(topic.id))) fails.push(`tìm kiếm "${query}" không ra ${topic.id}`);
  }
}
for (const lang of ["vi", "en"] as const) {
  const results = await searchSite("Mathlib", lang);
  if (!results.some(item => item.href === "/khoa-hoc/python?thu-vien=mathlib")) fails.push("tìm kiếm Mathlib không ra bài Lean");
}

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`pylibs ok (${pyLibraries.length} thư viện Python và Mathlib, ${exampleIds.size} ví dụ, ${drillIds.size + leanDrills.length} bài luyện)`);
