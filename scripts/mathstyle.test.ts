/**
 * Quy ước trình bày toán bằng KaTeX trên toàn bộ nội dung.
 * Chạy: tsx scripts/mathstyle.test.ts   (thêm --list để in hết lỗi)
 */
import { readFileSync } from "node:fs";
import { MATH, mathIssues, proseIssues } from "./mathStyle.ts";
import { loadSources } from "./mathSources.ts";

const sources = await loadSources(process.cwd());
// The generated books also appear under lopNN.extended.ts after adding extra chapters.
// Count the same source string once. A different file, rule, or expression is a new finding.
const baseline = new Map<string, Set<string>>();
if (process.argv.includes("--check-new")) {
  const data: Record<string, string[]> = JSON.parse(readFileSync(new URL("./mathstyle-baseline.json", import.meta.url), "utf8"));
  for (const [rule, rows] of Object.entries(data)) baseline.set(rule, new Set(rows));
}
const inherited = new Set<string>();
function report(rule: string, row: string) {
  const key = row.replace(/(\/lop\d\d)\.extended\.ts:/, "$1.ts:");
  if (baseline.get(rule)?.has(key)) {
    inherited.add(rule + "\n" + key);
    return;
  }
  byRule.set(rule, [...(byRule.get(rule) ?? []), row]);
}
const byRule = new Map<string, string[]>();
let maths = 0;
for (const source of sources) {
  for (const text of source.strings) {
    for (const tex of text.match(MATH) ?? []) {
      maths += 1;
      for (const issue of mathIssues(tex, source.level, source.allowTimes, false, source.combo)) {
        report(issue.rule, `${source.file}: ${tex}`);
      }
    }
    if (source.prose) {
      for (const issue of proseIssues(text)) report(issue.rule, `${source.file}: ${text}`);
    }
  }
  for (const text of source.english) {
    for (const tex of text.match(MATH) ?? []) {
      maths += 1;
      for (const issue of mathIssues(tex, source.level, source.allowTimes, true, source.combo)) {
        report(issue.rule, `${source.file} (EN): ${tex}`);
      }
    }
  }
}

if (inherited.size) console.warn("Existing math formatting findings from the parent branches:", inherited.size, "· npm run test:math for the full audit");
if (byRule.size) {
  const all = process.argv.includes("--list");
  for (const [rule, rows] of byRule) {
    console.error(`\n${rows.length} chỗ: ${rule}`);
    for (const row of all ? rows : rows.slice(0, 8)) console.error(`   ${row}`);
  }
  console.error("\nSửa tự động phần sửa được: npm run fix:math");
  process.exit(1);
}
console.log(`mathstyle ok: ${maths} công thức trong ${sources.length} nguồn`);
