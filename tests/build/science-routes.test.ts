import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { sciences } from "../../src/science/catalog.ts";

const dist = resolve("dist");
const rewrites = (JSON.parse(await readFile("vercel.json", "utf8")) as {
  rewrites: Array<{ source: string; destination: string }>;
}).rewrites;
assert.ok(rewrites.some(({ source, destination }) =>
  source === "/en/khoa-hoc" && destination === "/en/khoa-hoc/index.html",
));
assert.ok(rewrites.some(({ source, destination }) =>
  source === "/en/khoa-hoc/:id" && destination === "/en/khoa-hoc/:id/index.html",
));

for (const science of sciences) {
  const file = resolve(dist, "en", "khoa-hoc", science.id, "index.html");
  const html = await readFile(file, "utf8");
  assert.match(html, /<html lang="en">/, science.id);
  assert.match(html, /<div id="root">/, science.id);
  assert.doesNotMatch(html, /class="seo-content"/, science.id);
  assert.match(html, /<script type="module"[^>]+src="\/assets\//, science.id);
  assert.ok(html.includes(science.titleEn), `${science.id}: missing English page title`);
}

console.log(`English science routes ok (${sciences.length} topic pages)`);
