/**
 * Bài nâng cao: mỗi chủ đề có hướng giải tổng quát, ứng dụng thực tế, kỹ năng và bài giải theo các bước,
 * văn phong như dạng bài, và mọi đáp số được kiểm bằng sympy.
 * Chạy: tsx scripts/nangcao.test.ts
 */
import { execFileSync } from "node:child_process";
import { cards } from "../src/content/cards.ts";
import { allNangCao, nangCaoChecks } from "../src/content/nangCao/index.ts";
import { loadNangCao, NANG_CAO_IDS } from "../src/content/nangCao/load.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const BAD = /dễ thấy|hiển nhiên|\bem\b|\\dfrac/i;

function prose(where: string, text: string): void {
  fails.push(...mathProblems(where, text));
  assert(MARK.test(text), `${where} thiếu dấu tiếng Việt`);
  assert(!BAD.test(text), `${where} còn từ cấm hoặc \\dfrac`);
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    assert(!sentence.trim().startsWith("$"), `${where} mở câu bằng ký hiệu: ${sentence.slice(0, 40)}`);
  }
}

const university = new Set<string>(cards.filter((card) => card.grade === "university").map((card) => card.id));
assert(allNangCao.length === cards.length, "mỗi chủ đề có bài nâng cao");
assert(NANG_CAO_IDS.length === allNangCao.length, "load.ts có đủ chủ đề");
for (const card of cards) assert(allNangCao.some((topic) => topic.id === card.id), `thiếu ${card.id}`);
for (const topic of allNangCao) assert((await loadNangCao(topic.id)) === topic, `${topic.id}: load.ts trả đúng bài`);

const checks: { where: string; expr: string; expect: string }[] = [];
for (const topic of allNangCao) {
  const problems = topic.huong.flatMap((huong) => huong.bai);
  const least = university.has(topic.id) ? 2 : 4;
  assert(problems.length >= least, `${topic.id} cần ít nhất ${least} bài nâng cao`);
  assert(university.has(topic.id) || topic.huong.length >= 2, `${topic.id} cần ít nhất hai hướng giải`);
  for (const huong of topic.huong) {
    const at = `${topic.id} ${huong.name}`;
    for (const text of [huong.dauHieu, huong.bay, huong.ungDung, huong.kyNang]) prose(at, text);
    assert(huong.buoc.length >= 3, `${at} cần ít nhất ba bước tổng quát`);
    for (const step of huong.buoc) {
      prose(`${at} bước`, step);
      assert(/[.!?]$/.test(step.trim()), `${at} bước thiếu dấu chấm`);
    }
    assert(huong.bai.length >= 1, `${at} chưa có bài`);
    for (const item of huong.bai) {
      assert(item.sao !== undefined && item.sao >= 4, `${at} bài nâng cao phải từ bốn sao`);
      for (const text of [item.prompt, item.think, item.answer]) prose(`${at} bài`, text);
      assert(item.answer.trim().endsWith("."), `${at} đáp số thiếu chấm`);
      assert(item.steps.length >= 2, `${at} lời giải thiếu bước`);
      for (const step of item.steps) {
        prose(`${at} khẳng định`, step.claim);
        prose(`${at} lý do`, step.why);
        assert(step.why.trim().length >= 24 && /[.!?]$/.test(step.why.trim()), `${at} lý do cụt: ${step.why}`);
      }
      const pack = [...(item.check ? [item.check] : []), ...(item.checks ?? [])];
      assert(pack.length >= 1, `${at} bài thiếu phép kiểm`);
      for (const check of pack) {
        assert(check.expr.replace(/\s/g, "") !== check.expect.replace(/\s/g, ""), `${at} phép kiểm không kiểm gì`);
      }
    }
  }
  nangCaoChecks(topic).forEach((check, index) => checks.push({ where: `${topic.id}#${index}`, ...check }));
}

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}

execFileSync("python3", ["scripts/dang_sympy.py"], {
  input: JSON.stringify(checks),
  stdio: ["pipe", "inherit", "inherit"],
});
console.log(`nâng cao ok: ${allNangCao.length} chủ đề, ${checks.length} phép kiểm`);
