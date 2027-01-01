/**
 * Phương pháp giải: cấu trúc, KaTeX, và đáp số qua sympy.
 * Run with: tsx scripts/methods.test.ts
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { methodEn, guideEn } from "../src/methods/methods-en.ts";
import katex from "katex";
import { cards } from "../src/content/cards.ts";
import { methodsData } from "../src/methods/catalog.ts";
import { MARK } from "./testkit.ts";

const IDS = new Set<string>(cards.map((card) => card.id));
const methodIds = new Set(methodsData.methods.map((item) => item.id));

assert.equal(methodsData.methods.length, 60);
assert.equal(methodIds.size, methodsData.methods.length);
for (const id of methodIds) {
  assert.ok(methodsData.guide.some(row => row.methodId === id), id);
  assert.ok(guideEn(id), id);
  const en = methodEn(id);
  assert.ok(en, id);
  const method = methodsData.methods.find(m => m.id === id)!;
  for (const example of method.examples) assert.ok(en.examples[example.id], example.id);
  for (const item of method.practice) assert.ok(en.practice[item.id], item.id);
  // Bản dịch phải đủ từng dòng và không sót tiếng Việt.
  for (const key of ["spot", "thinking", "care", "mistakes"] as const) assert.equal(en[key].length, method[key].length, `${id} ${key}`);
  if (en.formulas) assert.equal(en.formulas.length, method.formulas.length, `${id} formulas`);
  else assert.doesNotMatch(method.formulas.join(" "), MARK, `${id} công thức có chữ Việt nhưng chưa dịch`);
  for (const example of method.examples) assert.equal(en.examples[example.id]?.steps.length, example.steps.length, example.id);
  for (const item of method.practice) assert.equal(en.practice[item.id]?.steps.length, item.steps.length, item.id);
  for (const link of method.links) assert.ok(en.links[link.href], `${id} ${link.href}`);
  assert.doesNotMatch(JSON.stringify([en, guideEn(id)]), MARK, `${id} bản tiếng Anh còn chữ Việt`);
  for (const tex of JSON.stringify(en).replaceAll("\\\\", "\\").match(/\$[^$]+\$/g) ?? []) {
    katex.renderToString(tex.slice(1,-1), { throwOnError: true });
  }
}

/** Trang lớp hoặc trang dạng bài của lớp đó. */
const gradePage = (href: string) => /^\/kien-thuc\/([1-9]|1[0-2])(\/dang)?$/.test(href);

for (const row of methodsData.guide) {
  assert.ok(methodIds.has(row.methodId), row.methodId);
  const topic = row.topicHref.match(/^\/t\/([^/]+)$/);
  assert.ok((topic && IDS.has(topic[1] ?? "")) || gradePage(row.topicHref), row.topicHref);
}

for (const method of methodsData.methods) {
  for (const plain of [method.title, method.titleEn, method.blurb, ...method.examples.map((item) => item.title)]) {
    assert.ok(!plain.includes("$"), `${method.id}: "${plain}" hiện dạng chữ thường nên không được có công thức`);
  }
  if (method.grade) assert.ok(method.links.some((link) => link.href === `/kien-thuc/${method.grade}/dang`), `${method.id} sai lớp`);
  assert.ok(method.examples.length >= 2, method.id);
  assert.ok(method.practice.length >= 2, method.id);
  assert.ok(method.spot.length >= 2 && method.thinking.length >= 2 && method.care.length >= 2, method.id);
  assert.match([method.title, ...method.spot, ...method.thinking].join(" "), MARK, method.id);
  const blob = [
    method.title,
    ...method.spot,
    ...method.thinking,
    ...method.care,
    ...method.formulas,
    ...method.examples.flatMap((item) => [item.prompt, item.result, ...item.steps]),
    ...method.practice.flatMap((item) => [item.prompt, item.answer, ...item.steps]),
    ...method.mistakes,
  ].join(" ");
  for (const tex of blob.match(/\$[^$]+\$/g) ?? []) {
    katex.renderToString(tex.slice(1, -1), { throwOnError: true });
  }
  for (const link of method.links) {
    const topic = link.href.match(/^\/t\/([^/]+)$/);
    const self = link.href.match(/^\/phuong-phap\/([^/]+)$/);
    assert.ok((topic && IDS.has(topic[1] ?? "")) || (self && methodIds.has(self[1] ?? "")) || gradePage(link.href), link.href);
  }
  assert.ok(method.verify.length >= method.examples.length, method.id);
}

assert.ok(methodsData.methods.some((item) => item.id === "luong-giac" && item.care.some((line) => line.includes("\\cos\\theta\\ge 0"))));
assert.ok(methodsData.methods.some((item) => item.id === "doi-bien" && item.formulas.some((line) => line.includes("g(a)"))));
assert.ok(methodsData.methods.some((item) => item.id === "tung-phan" && item.formulas.some((line) => line.includes("uv"))));

execFileSync("python3", ["scripts/methods_sympy.py", "src/methods/methods.json"], { stdio: "inherit" });
console.log("methods ok");
