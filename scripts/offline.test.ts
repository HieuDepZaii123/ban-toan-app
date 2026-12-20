import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { offlineReader } from "./build/offlineReader.ts";
import { routeGroup } from "./build/offlineShell.ts";
import { checkDocument, protectScripts, staticPolicy } from "./build/scriptPolicy.ts";
import { separateTables } from "./vendorData.ts";
import { topics } from "../src/content/catalog.ts";

assert.equal(routeGroup("C:\\app\\src\\content\\grades\\lop10.ts"), "grade-10");
assert.equal(routeGroup("/app/src/content/i18n/grades/grade-12.json"), "grade-12");
assert.equal(routeGroup("/app/src/labs/ShapeLab.tsx"), "topic-triangle");
assert.equal(routeGroup("/app/src/content/vary/dss/sequence.ts"), "topic-sequence");
assert.equal(routeGroup("/app/src/pages/WorkshopPage.tsx"), "xuong-hinh");
assert.equal(routeGroup("/app/src/docs/pdf.ts"), undefined);

const shell = '<meta charset="UTF-8" /><script>one()\r\ntwo()</script><script src="/local.js"></script>';
const protectedHtml = protectScripts(shell);
assert.ok(protectedHtml.indexOf("Content-Security-Policy") < protectedHtml.indexOf("<script>"));
assert.match(protectedHtml, /script-src 'self' 'sha256-[A-Za-z0-9+/]{43}='/);
assert.doesNotMatch(protectedHtml, /unsafe-(inline|eval)/);
assert.equal(protectedHtml.replace("\r\n", "\n"), protectScripts(shell.replace("\r\n", "\n")));
assert.throws(() => protectScripts("<script>one()</script>"));
const fixture = protectedHtml.replace('src="/local.js"', 'type="module" crossorigin src="/assets/example.js"');
checkDocument("shell", fixture);
checkDocument("translation", staticPolicy + '<script type="application/ld+json">{"name":"Translated"}</script>');
assert.throws(() => checkDocument("missing", "<main>Page</main>"), /policy/);
assert.throws(() => checkDocument("modified", fixture.replace("one()", "changed()")), /inline script/);
assert.throws(() => checkDocument("external", fixture.replace("/assets/example.js", "https://example.invalid/app.js")), /Unexpected script/);
assert.throws(() => checkDocument("static", staticPolicy + '<script type="module" src="/assets/a.js"></script>'), /Unexpected script/);
assert.throws(() => checkDocument("late", "<script>early()</script>" + fixture), /too late/);
assert.throws(() => checkDocument("relaxed", fixture.replace("'self'", "*")), /policy/);
const table = JSON.stringify({ font: "A".repeat(520) });
const fonts = separateTables(`const a = ${table}, b = [makeTable(), ${table}];`, "fonts");
assert.equal(fonts?.body, `const a = __btTables[0], b = [makeTable(), ${table}];`);
assert.equal(fonts?.data, `export default [${table}];`);
const parser = separateTables('loadGrammarFromJson("first"); loadGrammarFromJson(variable); loadGrammarFromJson("last");', "grammars");
assert.equal(parser?.body, "loadGrammarFromJson(__btTables[0]); loadGrammarFromJson(variable); loadGrammarFromJson(__btTables[1]);");
assert.equal(parser?.data, 'export default ["first",\n"last"];');
assert.equal(separateTables("const a = [other];", "fonts"), null);

const reader = offlineReader();
assert.match(reader.html, /<script src="\/offline-reader\.js"><\/script>/);
assert.doesNotMatch(reader.html, /<script>/);
checkDocument("offline.html", protectScripts('<meta charset="UTF-8" />' + reader.html));
const packed = /atob\("([A-Za-z0-9+/=]+)"\)/.exec(reader.script)?.[1];
assert.ok(packed);
const html = gunzipSync(Buffer.from(packed, "base64")).toString("utf8");
const pages = new Map<string, string>();
for (const [, route, body] of html.matchAll(/<template data-path="([^"]+)"[^>]*>(.*?)<\/template>/gs)) {
  assert.ok(route && body);
  assert.equal(pages.has(route), false, route);
  pages.set(route, body);
}
assert.equal(pages.size, 2 * (topics.length + 13));
for (const prefix of ["", "/en"]) {
  const paths = [...topics.map(t => "/t/" + t.id), "/so-cong-thuc",
    ...Array.from({ length: 12 }, (_, i) => "/kien-thuc/" + (i + 1))];
  for (const path of paths) {
    const sheet = pages.get(prefix + path);
    assert.ok(sheet, prefix + path);
    assert.match(sheet, /<h1>.+?<\/h1>/);
    assert.doesNotMatch(sheet, /<(?:script|iframe)\b|katex-error/i);
    if (path === "/so-cong-thuc") assert.match(sheet, /<math\b/);
  }
}
console.log("Offline route groups, vendor tables and " + pages.size + " bilingual summaries OK");
