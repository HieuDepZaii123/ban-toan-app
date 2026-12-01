/**
 * Browser search: folded words, multi-term matching and ranked cross-site results.
 * Run with: tsx scripts/search.test.ts
 */
import assert from "node:assert/strict";
import { searchFormulas } from "../src/content/formulaBook.ts";
import { matchesTerms, searchTerms } from "../src/lib/text.ts";
import { searchSite } from "../src/lib/search.ts";

assert.deepEqual(searchTerms("Đạo hàm, Viète / Bayes"), ["dao", "ham", "viete", "bayes"]);
assert.equal(matchesTerms("Đạo hàm và tích phân", ["dao", "tich"]), true);
assert.equal(matchesTerms("Đạo hàm và tích phân", ["dao", "khong"]), false);

const viete = searchFormulas("viete");
assert.equal(viete.length, 1);
assert.equal(viete[0]!.title, "Đại số");
assert.equal(viete[0]!.items.some((item) => item.name === "Viète"), true);
assert.equal(searchFormulas("bat thuc").some((group) => group.items.some((item) => item.name === "Bất đẳng thức")), true);

const derivative = await searchSite("dao ham", "vi", 10);
assert.equal(derivative[0]?.id, "topic:derivative");
assert.ok(derivative.some((item) => item.kind === "formula"));
assert.ok(derivative.some((item) => item.kind === "lesson"));

const median = await searchSite("trung vi", "vi", 10);
assert.ok(median.length > 0);
assert.ok(median.some((item) => item.id === "science:du-lieu" || item.kind === "lesson"));

const stats = await searchSite("thong ke", "vi", 10);
assert.ok(stats.some((item) => item.id === "science:thong-ke"));

assert.deepEqual(await searchSite("zzz khong co tu nay", "vi", 10), []);
assert.deepEqual(await searchSite("   ", "vi", 10), []);

console.log(`search ok (${derivative.length} results for dao ham)`);
