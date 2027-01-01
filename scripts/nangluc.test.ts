/**
 * Tám năng lực tư duy (src/content/nangLuc): đủ bài cho mỗi khối lớp, hai ngôn ngữ khớp công thức,
 * đáp án hợp lệ, phản ví dụ thật sự làm câu nói sai, bài chứng minh có định lý Lean, số liệu qua SymPy.
 * Chạy: tsx scripts/nangluc.test.ts
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseNumericAnswer } from "../src/lib/parseNumericAnswer.ts";
import { BAND_GRADES, BANDS, collectNangLucChecks, COMPETENCIES, competencyTags, itemsFor, NANG_LUC_ITEMS, THINK_KIND_COMPETENCY, type Bi } from "../src/content/nangLuc/index.ts";
import { KIND_LABEL } from "../src/content/think/index.ts";

const fails: string[] = [];
const fail = (where: string, what: string): void => {
  fails.push(`${where}: ${what}`);
};
const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const formulas = (text: string): string =>
  (text.match(/\$[^$]+\$/g) ?? []).map((m) => m.replace(/\{,\}/g, ".").replace(/;/g, ",").replace(/\\ |\s+/g, "")).sort().join(" ");

function bi(where: string, text: Bi | undefined, min = 6): void {
  if (!text?.vi || !text.en) return fail(where, "thiếu một ngôn ngữ");
  if (text.vi.length < min || text.en.length < min) fail(where, "quá ngắn");
  const proseVi = text.vi.replace(/\$[^$]+\$/g, "");
  const proseEn = text.en.replace(/\$[^$]+\$/g, "");
  if (/[A-Za-z]{3}/.test(proseVi.replace(/\b(cm|km|m)\b/g, "")) && !VI.test(proseVi)) fail(where, `bản Việt thiếu dấu: ${text.vi}`);
  if (VI.test(proseEn)) fail(where, `bản Anh còn chữ Việt: ${text.en}`);
  if (/\{,\}/.test(text.en)) fail(where, "bản Anh còn dấu phẩy thập phân");
  if (/\\dfrac/.test(text.vi + text.en)) fail(where, "dùng \\dfrac");
  if (/—/.test(text.vi + text.en)) fail(where, "có gạch ngang dài");
  if ((text.vi.match(/\$/g) ?? []).length % 2 || (text.en.match(/\$/g) ?? []).length % 2) fail(where, "dấu $ lẻ");
  const a = formulas(text.vi);
  const c = formulas(text.en);
  if (a !== c) fail(where, `công thức khác nhau\n    vi: ${a}\n    en: ${c}`);
}

// Đường dẫn liên quan phải là trang có thật.
const ROUTES = new Set(["/to-mo", "/tu-duy", "/khong-may-tinh", "/phuong-phap", "/vi-sao", "/sang-tao", "/khoa-hoc/python", "/khoa-hoc/doi-song"]);
const WORKSHOP = readFileSync("src/workshop/WorkshopPage.tsx", "utf8");
const LEAN = readFileSync("lean/content/NangLuc.lean", "utf8");
const leanNames = new Set([...LEAN.matchAll(/^theorem (\w+)/gm)].map((m) => m[1]));

function route(where: string, href: string): void {
  const [path, query] = href.split("?");
  if (path === "/xuong-hinh" && query) {
    const params = new URLSearchParams(query);
    for (const key of ["khu", "cong-cu"]) {
      const id = params.get(key);
      if (!id || !WORKSHOP.includes(`id: "${id}"`)) fail(where, `Xưởng hình không có ${key}=${id}`);
    }
    return;
  }
  if (!ROUTES.has(path!)) fail(where, `đường dẫn lạ ${href}`);
}

if (COMPETENCIES.length !== 8) fail("năng lực", `cần đúng 8, có ${COMPETENCIES.length}`);
if (new Set(COMPETENCIES.map((c) => c.id)).size !== COMPETENCIES.length) fail("năng lực", "trùng mã");
for (const c of COMPETENCIES) {
  const where = `năng lực ${c.id}`;
  bi(`${where} tên`, c.name, 4);
  if (!c.name.fr || !c.name.ja) fail(where, "thiếu tên tiếng Pháp hoặc tiếng Nhật");
  bi(`${where} ngắn`, c.short, 20);
  bi(`${where} là gì`, c.what, 80);
  bi(`${where} vì sao`, c.why, 60);
  if (c.signs.length < 2) fail(where, "cần ít nhất 2 dấu hiệu");
  c.signs.forEach((s, i) => bi(`${where} dấu hiệu ${i + 1}`, s, 10));
  bi(`${where} ví dụ tên`, c.example.title, 4);
  bi(`${where} ví dụ đề`, c.example.prompt, 30);
  if (c.example.steps.length < 2) fail(where, "ví dụ cần ít nhất 2 bước");
  c.example.steps.forEach((s, i) => bi(`${where} ví dụ bước ${i + 1}`, s, 10));
  bi(`${where} ví dụ đáp`, c.example.answer, 10);
  if (c.example.lean && !leanNames.has(c.example.lean)) fail(where, `Lean không có định lý ${c.example.lean}`);
  if (c.related.length < 2) fail(where, "cần ít nhất 2 liên kết tới phần sẵn có");
  c.related.forEach((r, i) => {
    route(`${where} liên kết ${i + 1}`, r.href);
    bi(`${where} liên kết ${i + 1}`, r.label, 4);
    bi(`${where} liên kết ${i + 1} ghi chú`, r.note, 10);
  });
  for (const band of BANDS) {
    const list = itemsFor(c.id, band);
    if (list.length < 3) fail(`${where} ${band}`, `cần ít nhất 3 bài, có ${list.length}`);
  }
}
for (const kind of Object.keys(KIND_LABEL)) {
  if (!(kind in THINK_KIND_COMPETENCY)) fail("kho Tư duy", `loại ${kind} chưa gắn năng lực`);
}

const ids = new Set<string>();
for (const item of NANG_LUC_ITEMS) {
  const where = `bài ${item.id}`;
  if (ids.has(item.id)) fail(where, "trùng mã");
  ids.add(item.id);
  if (!/^[a-z0-9-]+$/.test(item.id)) fail(where, "mã chỉ dùng chữ thường, số và gạch nối");
  if (!item.id.startsWith(item.competency)) fail(where, `mã phải bắt đầu bằng ${item.competency}`);
  if (!BAND_GRADES[item.band].includes(item.grade)) fail(where, `lớp ${item.grade} không thuộc khối ${item.band}`);
  bi(`${where} tên`, item.title, 4);
  bi(`${where} đề`, item.prompt, 20);
  if (/^\$/.test(item.prompt.vi.trim()) || /^\$/.test(item.prompt.en.trim())) fail(where, "đề mở đầu bằng kí hiệu");
  item.shown?.forEach((s, i) => bi(`${where} dòng ${i + 1}`, s, 4));
  bi(`${where} gợi ý`, item.hint, 10);
  if (item.solution.length < 1) fail(where, "thiếu lời giải");
  item.solution.forEach((s, i) => bi(`${where} lời giải ${i + 1}`, s, 10));
  bi(`${where} rút ra`, item.takeaway, 20);
  if (item.limits) bi(`${where} giới hạn`, item.limits, 30);
  const ask = item.ask;
  if (ask.type === "choice") {
    if (ask.options.length < 2 || ask.options.length > 4) fail(where, "cần 2–4 phương án");
    if (!Number.isInteger(ask.correct) || ask.correct < 0 || ask.correct >= ask.options.length) fail(where, "đáp án ngoài phương án");
    ask.options.forEach((o, i) => bi(`${where} phương án ${i + 1}`, o, 1));
    if (new Set(ask.options.map((o) => o.vi)).size !== ask.options.length) fail(where, "phương án trùng nhau");
  } else if (ask.type === "number") {
    if (parseNumericAnswer(ask.value) === null) fail(where, `đáp số không đọc được: ${ask.value}`);
    if (!item.checks.length) fail(where, "bài nhập số cần phép kiểm SymPy");
    if (ask.unit) bi(`${where} đơn vị`, ask.unit, 1);
  } else if (ask.type === "flaw") {
    if (!item.shown || item.shown.length < 2) fail(where, "bài tìm lỗi cần ít nhất 2 dòng lập luận");
    else if (ask.correct < 0 || ask.correct >= item.shown.length) fail(where, "dòng sai ngoài lập luận");
  } else if (ask.type === "counter") {
    if (!ask.breaks(ask.model)) fail(where, `phản ví dụ mẫu ${ask.model} không làm câu nói sai`);
    if (ask.model < ask.min || ask.model > ask.max) fail(where, "phản ví dụ mẫu ngoài khoảng nhập");
    if (ask.holds.length < 2) fail(where, "cần ít nhất 2 số mà câu nói vẫn đúng");
    ask.holds.forEach((n) => {
      if (ask.breaks(n)) fail(where, `${n} được ghi là câu nói đúng nhưng lại là phản ví dụ`);
    });
  } else if (ask.type === "order") {
    if (ask.steps.length < 3 || ask.steps.length > 5) fail(where, "chứng minh cần 3–5 bước");
    ask.steps.forEach((s, i) => bi(`${where} bước ${i + 1}`, s, 10));
    if (new Set(ask.steps.map((s) => s.vi)).size !== ask.steps.length) fail(where, "bước trùng nhau");
  }
  if (item.competency === "chung-minh" && !item.lean) fail(where, "bài chứng minh cần định lý Lean");
  if (item.lean && !leanNames.has(item.lean)) fail(where, `Lean không có định lý ${item.lean}`);
  if (item.competency === "mo-hinh" && !item.limits) fail(where, "bài mô hình hóa cần nói giới hạn của mô hình");
  if (item.competency === "so-sanh") {
    if (!item.methods || item.methods.length < 2) fail(where, "cần ít nhất 2 cách giải");
    item.methods?.forEach((m, i) => {
      bi(`${where} cách ${i + 1} tên`, m.name, 4);
      m.steps.forEach((s, k) => bi(`${where} cách ${i + 1} bước ${k + 1}`, s, 10));
    });
    if (!item.followUp) fail(where, "cần câu hỏi chọn cách");
  }
  if (item.followUp) {
    const f = item.followUp;
    bi(`${where} câu hỏi thêm`, f.prompt, 10);
    bi(`${where} vì sao`, f.why, 20);
    if (f.correct < 0 || f.correct >= f.options.length) fail(where, "đáp án câu hỏi thêm ngoài phương án");
  }
}
// Phản ví dụ mẫu cho số Fermat và các số nguyên tố.
const fermat = NANG_LUC_ITEMS.find((item) => item.id === "phan-vi-du-fermat");
if (fermat?.ask.type !== "counter" || fermat.ask.breaks(4) || !fermat.ask.breaks(5)) fail("phan-vi-du-fermat", "kiểm số Fermat sai");

const tags = competencyTags();
if (tags.length !== NANG_LUC_ITEMS.length || new Set(tags.map((t) => t.item)).size !== tags.length) fail("nhãn năng lực", "mỗi bài cần đúng một nhãn riêng");

if (fails.length) {
  console.error(fails.slice(0, 60).join("\n"));
  console.error(`nangluc: ${fails.length} lỗi`);
  process.exit(1);
}
const checks = collectNangLucChecks();
execFileSync("python3", ["scripts/dang_sympy.py"], { input: JSON.stringify(checks), stdio: ["pipe", "inherit", "inherit"] });
console.log(`nangluc ok: ${COMPETENCIES.length} năng lực, ${NANG_LUC_ITEMS.length} bài, ${checks.length} phép kiểm, ${leanNames.size} định lý Lean`);
