/**
 * Toán cho người học lệch: cấu trúc, liên kết, cách viết công thức và đáp số qua sympy.
 * Run with: tsx scripts/hoclech.test.ts
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import katex from "katex";
import { cards } from "../src/content/cards.ts";
import { hocLech } from "../src/hoclech/catalog.ts";
import { MENU_LINKS } from "../src/ui/navLinks.ts";
import { MATH, mathIssues, proseIssues } from "./mathStyle.ts";
import { BARE, MARK } from "./testkit.ts";

const TOPICS = new Set<string>(cards.map((card) => card.id));
const ROUTES = new Set(["/tu-duy", "/phuong-phap", "/so-cong-thuc", "/xuong-hinh"]);

assert.equal(hocLech.paths.length, 5);
assert.equal(new Set(hocLech.paths.map((item) => item.id)).size, hocLech.paths.length);
assert.equal(hocLech.gentle.length, hocLech.gentleEn.length);
assert.ok(MENU_LINKS.some((link) => link.href === "/hoc-lech"), "menu link");

const problems: string[] = [];
let bridges = 0;
for (const path of hocLech.paths) {
  assert.match(path.id, /^[a-z-]+$/, path.id);
  assert.ok(path.titleEn && path.blurbEn && path.subjectEn, path.id);
  assert.ok(path.bridges.length >= 4, path.id);
  assert.equal(new Set(path.bridges.map((item) => item.id)).size, path.bridges.length, path.id);
  for (const bridge of path.bridges) {
    bridges += 1;
    const where = `${path.id}/${bridge.id}`;
    assert.ok(bridge.example.steps.length >= 2 && bridge.practice.steps.length >= 2, where);
    assert.ok(bridge.verify.length >= 2, `${where}: ít nhất hai phép kiểm sympy`);
    const href = bridge.link.href;
    const topic = href.match(/^\/t\/([^/]+)$/);
    const grade = href.match(/^\/kien-thuc\/(\d+)$/);
    assert.ok(
      (topic && TOPICS.has(topic[1] ?? "")) || (grade && Number(grade[1]) >= 1 && Number(grade[1]) <= 12) || ROUTES.has(href),
      `${where}: ${href}`,
    );
    const texts = [
      bridge.title,
      bridge.know,
      bridge.math,
      bridge.aside ?? "",
      bridge.example.prompt,
      bridge.example.result,
      ...bridge.example.steps,
      bridge.practice.prompt,
      bridge.practice.answer,
      ...bridge.practice.steps,
      bridge.link.label,
    ];
    const blob = texts.join(" ");
    assert.match(blob, MARK, where);
    assert.equal(BARE.test(blob), false, `${where}: chữ không dấu`);
    for (const text of texts) {
      for (const issue of proseIssues(text)) problems.push(`${where}: ${issue.rule}: ${text}`);
      for (const tex of text.match(MATH) ?? []) {
        katex.renderToString(tex.slice(1, -1), { throwOnError: true });
        if (MARK.test(tex)) problems.push(`${where}: chữ tiếng Việt trong công thức: ${tex}`);
        for (const issue of mathIssues(tex, "upper")) problems.push(`${where}: ${issue.rule}: ${tex}`);
      }
    }
  }
}
for (const text of [hocLech.lead, ...hocLech.gentle, ...hocLech.paths.flatMap((item) => [item.title, item.blurb, item.opener])]) {
  for (const issue of proseIssues(text)) problems.push(`${issue.rule}: ${text}`);
}
assert.deepEqual(problems, []);
assert.equal(bridges, 20);

execFileSync("python3", ["scripts/hoclech_sympy.py", "src/hoclech/paths.json"], { stdio: "inherit" });
console.log(`hoclech ok (${hocLech.paths.length} môn, ${bridges} cầu nối)`);
