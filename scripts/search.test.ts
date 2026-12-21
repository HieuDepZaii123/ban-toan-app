/**
 * Browser search: folded words, multi-term matching and ranked cross-site results.
 * Run with: tsx scripts/search.test.ts
 */
import assert from "node:assert/strict";
import { searchFormulas } from "../src/content/formulaBook.ts";
import { matchesTerms, searchTerms } from "../src/lib/text.ts";
import { SEARCH_SUGGESTIONS, searchSite } from "../src/lib/search.ts";

assert.deepEqual(searchTerms("Đạo hàm, Viète / Bayes"), ["dao", "ham", "viete", "bayes"]);
assert.equal(matchesTerms("Đạo hàm và tích phân", ["dao", "tich"]), true);
assert.equal(matchesTerms("Đạo hàm và tích phân", ["dao", "khong"]), false);

const viete = searchFormulas("viete");
assert.equal(viete.length, 1);
assert.equal(viete[0]!.title, "Đại số");
assert.equal(viete[0]!.items.some((item) => item.name === "Viète"), true);
assert.equal(searchFormulas("bat thuc").some((group) => group.items.some((item) => item.name === "Bất đẳng thức")), true);
for (const [query, name] of [["lang tru", "Khối đa diện"], ["regular tetrahedron", "Khối đa diện"], ["khối nón", "Khối tròn xoay"], ["cylinder", "Khối tròn xoay"]] as const) {
  assert.ok(searchFormulas(query).some((group) => group.items.some((item) => item.name === name)), query);
  assert.ok((await searchSite(query, "vi")).some((item) => item.kind === "formula" && item.title === name), query);
}

for (const lang of ["vi", "en"] as const) {
  for (const suggestion of SEARCH_SUGGESTIONS) {
    const results = await searchSite(suggestion[lang], lang, 8);
    assert.ok(results.length > 0, `Empty suggestion: ${suggestion[lang]}`);
  }
  for (const query of ["Cauchy", "Cauchy–Schwarz", "AM-GM", "Cô-si", "bất đẳng thức Cauchy", "Cauchy inequality"]) {
    assert.equal((await searchSite(query, lang, 1))[0]?.href, "/t/ineq", `${lang}: ${query}`);
  }
}

const derivative = await searchSite("dao ham", "vi", 10);
assert.equal(derivative[0]?.id, "topic:derivative");
assert.ok(derivative.some((item) => item.kind === "formula"));
assert.ok(derivative.some((item) => item.kind === "lesson"));

const median = await searchSite("trung vi", "vi", 10);
assert.ok(median.length > 0);
assert.ok(median.some((item) => item.id === "science:du-lieu" || item.kind === "lesson"));

const stats = await searchSite("thong ke", "vi", 10);
assert.ok(stats.some((item) => item.id === "science:thong-ke"));

const drawdown = await searchSite("drawdown", "vi", 8);
assert.equal(drawdown.find((item) => item.id === "science:case:sut-giam")?.href, "/khoa-hoc/dinh-luong?case=sut-giam");
assert.ok(drawdown.some((item) => item.id === "science:project:dinh-luong" && item.href === "/khoa-hoc/dinh-luong?du-an=1"));
assert.ok((await searchSite("on-time duplicate", "en", 8)).some((item) => item.id === "science:project:du-lieu"));

const retrieval = await searchSite("roediger", "en", 8);
assert.ok(retrieval.some((item) => item.id === "science:study:retrieval" && item.href === "/khoa-hoc?phan=ky-nang"));
const skills = await searchSite("ky nang hoc", "vi", 20);
for (const track of ["ke-toan", "du-lieu", "may-hoc", "dinh-luong", "thuat-toan", "lap-trinh-web"]) {
  assert.ok(skills.some((item) => item.id === `science:study:track:${track}` && item.href === `/khoa-hoc/${track}?phan=ky-nang`), track);
}

assert.deepEqual(await searchSite("zzz khong co tu nay", "vi", 10), []);
assert.deepEqual(await searchSite("   ", "vi", 10), []);

console.log(`search ok (${derivative.length} results for dao ham)`);
