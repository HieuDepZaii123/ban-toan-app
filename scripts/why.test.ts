/**
 * Vì sao công thức đúng (src/content/whyFormula.ts) và Vòng không máy tính (src/content/noCalc.ts):
 * hai ngôn ngữ khớp công thức, KaTeX dựng được, mỗi bước có hai lựa chọn sai khác bước đúng,
 * mục sổ công thức có thật, đẳng thức đúng và bẫy sai qua sympy, đáp số tính nhẩm qua sympy.
 * Chạy: tsx scripts/why.test.ts
 */
import { execFileSync } from "node:child_process";
import { formulaGroups } from "../src/content/formulaBook.ts";
import { fracValue, makeRound, MENTAL_KINDS, SANITY_KINDS, type Bi as NBi } from "../src/content/noCalc.ts";
import { choiceOrder, WHY_FORMULAS, type Bi } from "../src/content/whyFormula.ts";
import { mathProblems } from "./testkit.ts";

const fails: string[] = [];
const fail = (where: string, what: string): void => {
  fails.push(`${where}: ${what}`);
};
const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const formulas = (text: string): string =>
  (text.match(/\$[^$]+\$/g) ?? []).map((m) => m.replace(/\{,\}/g, ".").replace(/;/g, ",").replace(/\\ |\s+/g, "")).sort().join(" ");

function bi(where: string, text: Bi | NBi, min = 2): void {
  if (!text.vi || !text.en) return fail(where, "thiếu một ngôn ngữ");
  if (text.vi.length < min || text.en.length < min) fail(where, "quá ngắn");
  const proseVi = text.vi.replace(/\$[^$]+\$/g, "");
  const proseEn = text.en.replace(/\$[^$]+\$/g, "");
  if (/[A-Za-z]{4}/.test(proseVi) && !VI.test(proseVi)) fail(where, `bản Việt thiếu dấu: ${text.vi}`);
  if (VI.test(proseEn)) fail(where, `bản Anh còn chữ Việt: ${text.en}`);
  if (/\{,\}/.test(text.en)) fail(where, "bản Anh còn dấu phẩy thập phân");
  if (/\\dfrac/.test(text.vi + text.en)) fail(where, "dùng \\dfrac");
  const a = formulas(text.vi);
  const c = formulas(text.en);
  if (a !== c) fail(where, `công thức khác nhau\n    vi: ${a}\n    en: ${c}`);
  for (const p of [...mathProblems(`${where} vi`, text.vi), ...mathProblems(`${where} en`, text.en)]) fails.push(p);
}

type Row = { where: string; expr: string; expect: string; differ?: boolean };
const rows: Row[] = [];

// Vì sao công thức đúng.
const bookKeys = new Set(formulaGroups.flatMap((g) => g.items.map((i) => `${g.title}|${i.name}`)));
const ids = new Set<string>();
if (WHY_FORMULAS.length < 15) fail("vì sao", `cần ít nhất 15 công thức, có ${WHY_FORMULAS.length}`);
for (const f of WHY_FORMULAS) {
  const w = `vì sao ${f.id}`;
  if (ids.has(f.id)) fail(w, "trùng id");
  ids.add(f.id);
  if (!/^[a-z0-9-]+$/.test(f.id)) fail(w, "id phải là chữ thường không dấu");
  bi(`${w} tên`, f.name, 4);
  bi(`${w} chuyện`, f.story, 60);
  bi(`${w} quên thì`, f.rebuild, 20);
  bi(`${w} thử hỏi`, f.tryIt.ask, 10);
  bi(`${w} thử giải`, f.tryIt.explain, 10);
  if (!f.book.length) fail(w, "chưa gắn vào sổ công thức");
  for (const key of f.book) if (!bookKeys.has(key)) fail(w, `không có mục sổ công thức ${key}`);
  if (f.steps.length < 3 || f.steps.length > 4) fail(w, `cần 3–4 bước, có ${f.steps.length}`);
  f.steps.forEach((s, i) => {
    const sw = `${w} bước ${i + 1}`;
    bi(`${sw} hỏi`, s.ask, 6);
    bi(`${sw} đúng`, s.right, 2);
    bi(`${sw} vì sao`, s.because, 15);
    const texts = [s.right.vi, ...s.wrong.map((c) => c.text.vi)];
    if (new Set(texts).size !== 3) fail(sw, "lựa chọn trùng nhau");
    s.wrong.forEach((c, k) => {
      bi(`${sw} sai ${k + 1}`, c.text, 2);
      bi(`${sw} sai ${k + 1} vì`, c.why, 15);
    });
    const order = choiceOrder(f.id, i);
    if ([...order].sort().join() !== "0,1,2") fail(sw, "thứ tự lựa chọn hỏng");
  });
  // Đáp án đúng không được luôn đứng một chỗ.
  const firsts = f.steps.map((_, i) => choiceOrder(f.id, i).indexOf(0));
  if (f.steps.length >= 3 && new Set(firsts).size === 1) fail(w, "bước đúng luôn ở cùng một vị trí");
  if (f.ideas.length < 2) fail(w, "cần ít nhất 2 ý chính");
  f.ideas.forEach((idea, k) => bi(`${w} ý ${k + 1}`, idea, 10));
  if (!f.checks.length) fail(w, "thiếu phép kiểm sympy");
  if (!f.traps.length) fail(w, "thiếu bẫy sympy");
  f.checks.forEach(([expr, expect], k) => rows.push({ where: `${w} kiểm ${k + 1}`, expr, expect }));
  f.traps.forEach(([expr, expect], k) => rows.push({ where: `${w} bẫy ${k + 1}`, expr, expect, differ: true }));
  if (!Number.isFinite(f.tryIt.answer)) fail(w, "đáp số thử không phải số");
  rows.push({ where: `${w} đáp số thử`, expr: f.tryIt.expr, expect: String(f.tryIt.answer) });
}

// Vòng không máy tính: nhiều hạt giống, cả hai cấp.
let items = 0;
const seenTopics = new Set<string>();
for (const level of ["thcs", "thpt"] as const) {
  for (let seed = 1; seed <= 150; seed += 1) {
    const round = makeRound(seed, level);
    const w = `vòng ${level}#${seed}`;
    if (round.length !== 10) fail(w, `có ${round.length} câu`);
    const mental = round.filter((x) => x.kind === "mental");
    if (mental.length !== 7) fail(w, `có ${mental.length} câu nhẩm`);
    if (new Set(mental.map((x) => x.topic)).size !== 7) fail(w, "câu nhẩm trùng dạng");
    round.forEach((item, i) => {
      const iw = `${w} câu ${i + 1} ${item.topic}`;
      items += 1;
      seenTopics.add(item.topic);
      if (((i + 1) % 3 === 0) !== (item.kind === "sanity")) fail(iw, "câu soát máy phải ở vị trí 3, 6, 9");
      bi(`${iw} đề`, item.prompt, 8);
      if (item.kind === "mental") {
        bi(`${iw} mẹo`, item.trick, 15);
        if (!Number.isInteger(item.answer.n) || !Number.isInteger(item.answer.d) || item.answer.d <= 0) fail(iw, "đáp số không phải phân số tối giản");
        rows.push({ where: `${iw} mẹo`, expr: item.check[0], expect: item.check[1] });
        rows.push({ where: `${iw} đáp số`, expr: item.check[0], expect: `Rational(${item.answer.n},${item.answer.d})` });
        if (item.guess) {
          const g = item.guess;
          bi(`${iw} đoán hỏi`, g.ask, 8);
          g.options.forEach((o, k) => bi(`${iw} đoán ${k + 1}`, o, 2));
          if (new Set(g.options.map((o) => o.vi)).size !== g.options.length) fail(iw, "lựa chọn đoán trùng");
          if (g.right < 0 || g.right >= g.options.length) fail(iw, "chỉ số đoán sai");
          const x = fracValue(item.answer);
          if (x > 0) {
            // Lựa chọn đúng phải gần đáp số nhất khi so theo bậc độ lớn.
            const vals = g.options.map((o) => Number(o.en.replace(/^about /, "").replace(/,/g, "")));
            const dist = vals.map((v) => Math.abs(Math.log10(v) - Math.log10(x)));
            if (dist[g.right]! > Math.min(...dist) + 1e-12 || dist[g.right]! > 0.5) fail(iw, `đoán cỡ sai: ${vals} cho ${x}`);
          }
        }
      } else {
        bi(`${iw} vì sao`, item.why, 15);
        const same = item.shownValue.n === item.correct.n && item.shownValue.d === item.correct.d;
        if (same !== item.plausible) fail(iw, "nhãn hợp lý sai");
        if (!same && Math.abs(fracValue(item.shownValue) - fracValue(item.correct)) < 1e-9) fail(iw, "số sai trùng số đúng");
        rows.push({ where: `${iw} đáp số`, expr: item.check[0], expect: item.check[1] });
        rows.push({ where: `${iw} đúng`, expr: item.check[1], expect: `Rational(${item.correct.n},${item.correct.d})` });
      }
    });
  }
}
for (const k of [...MENTAL_KINDS, ...SANITY_KINDS]) if (!seenTopics.has(k)) fail("vòng", `dạng ${k} không bao giờ xuất hiện`);

if (fails.length) {
  console.error(fails.slice(0, 60).join("\n"));
  console.error(`why: ${fails.length} lỗi`);
  process.exit(1);
}
// Bớt trùng lặp trước khi gửi sympy.
const unique = [...new Map(rows.map((r) => [`${r.expr}|${r.expect}|${r.differ ?? false}`, r])).values()];
execFileSync("python3", ["scripts/why_sympy.py"], { input: JSON.stringify(unique), stdio: ["pipe", "inherit", "inherit"] });
console.log(`why ok: ${WHY_FORMULAS.length} công thức, ${items} câu không máy tính, ${unique.length} phép kiểm`);
