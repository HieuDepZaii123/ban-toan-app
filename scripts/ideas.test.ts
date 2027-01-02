/**
 * Research briefs stay concrete, and the right menu only links to real routes.
 * Run with: tsx scripts/ideas.test.ts
 */
import assert from "node:assert/strict";
import katex from "katex";
import { studyBriefs } from "../src/research/briefs.ts";
import { researchIdeas } from "../src/research/ideas.ts";
import { MENU_LINKS, menuArea } from "../src/ui/navLinks.ts";
import { englishHref, routePath } from "../src/lib/langPath.ts";
import { BARE, MARK } from "./testkit.ts";

const ROUTES = new Set([
  "/",
  "/blog",
  "/hom-nay",
  "/bam-lop",
  "/lop-hoc",
  "/kien-thuc",
  "/dai-hoc",
  "/soan-tai-lieu",
  "/chinh-sach",
  "/tai-khoan",
  "/lo-trinh",
  "/bai-mau",
  "/on-tron",
  "/the-cong-thuc",
  "/thi-thu",
  "/de-thi",
  "/cham-bai",
  "/phu-huynh",
  "/on-loi-sai",
  "/tai-lieu",
  "/xuong-hinh",
  "/sang-tao",
  "/luyen",
  "/luyen-lop",
  "/luyen-thpt",
  "/phuong-phap",
  "/hoc-lech",
  "/so-loi",
  "/phan-tich-dinh-luong",
  "/thi-nghiem",
  "/tu-duy",
  "/nang-luc",
  "/vi-sao",
  "/khong-may-tinh",
  "/to-mo",
  "/quoc-te",
  "/phan-tich-thpt",
  "/danh-gia",
  "/so-cong-thuc",
  "/may-tinh",
  "/quan-ly-tai-chinh",
  "/bao-cao-tai-chinh",
  "/nghien-cuu",
  "/khoa-hoc",
  "/gioi-thieu",
  "/gioi-thieu-ban-be",
  "/nang-cap",
]);
const STUDY_IDS = new Set<string>(studyBriefs.map((item) => item.id));

assert.ok(researchIdeas.filter((item) => item.kind === "y-tuong").length >= 4);
assert.ok(researchIdeas.filter((item) => item.kind === "chu-de").length >= 4);
assert.equal(new Set(researchIdeas.map((item) => item.id)).size, researchIdeas.length);

for (const idea of researchIdeas) {
  assert.ok(idea.steps.length >= 3 && idea.steps.length <= 4, idea.id);
  const blob = [idea.title, idea.question, idea.method, ...idea.steps].join(" ");
  assert.match(blob, MARK, idea.id);
  assert.equal(BARE.test(blob), false, idea.id);
  for (const tex of blob.match(/\$[^$]+\$/g) ?? []) {
    katex.renderToString(tex.slice(1, -1), { throwOnError: true });
  }
  if (!idea.href) continue;
  const url = new URL(idea.href, "https://ban-toan.local");
  const topic = url.pathname.match(/^\/t\/([^/]+)$/);
  assert.ok(topic || ROUTES.has(url.pathname), idea.href);
  const study = url.searchParams.get("n");
  if (study) assert.ok(STUDY_IDS.has(study), study);
}

for (const link of MENU_LINKS) assert.ok(ROUTES.has(link.href), link.href);
const workshop = MENU_LINKS.find(link => link.id === "workshop");
assert.ok(workshop);
assert.equal(englishHref("/en", workshop.href), "/en/xuong-hinh");
assert.equal(menuArea(routePath("/en/xuong-hinh")), "workshop");
assert.match(MENU_LINKS.map((link) => link.label).join(" "), MARK);

console.log(`ideas ok (${researchIdeas.length} briefs, ${MENU_LINKS.length} menu links)`);
