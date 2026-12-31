/**
 * Chuyên đề mở rộng ở các môn ứng dụng: đủ hai thứ tiếng, công thức hợp lệ,
 * có ứng dụng và kỹ năng, và mọi đáp số được kiểm bằng sympy.
 * Chạy: tsx scripts/chuyende.test.ts
 */
import { execFileSync } from "node:child_process";
import { chuyenDe } from "../src/science/chuyenDe.ts";
import { sciences } from "../src/science/catalog.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
const assert = (cond: boolean, message: string) => { if (!cond) fails.push(message); };
const checks: { where: string; expr: string; expect: string }[] = [];
const ids = new Set<string>();

for (const item of chuyenDe) {
  assert(!ids.has(item.id), `${item.id} trùng id`);
  ids.add(item.id);
  assert(sciences.some((s) => s.id === item.area), `${item.id}: môn ${item.area} không có`);
  assert(item.giaiThich.vi.length >= 3 && item.giaiThich.vi.length === item.giaiThich.en.length, `${item.id}: giải thích cần ít nhất ba đoạn, đủ hai thứ tiếng`);
  assert(item.luyen.length >= 1, `${item.id}: chưa có bài luyện`);
  const vi = [item.title[0], ...item.giaiThich.vi, item.ungDung[0], item.kyNang[0]];
  const en = [item.title[1], ...item.giaiThich.en, item.ungDung[1], item.kyNang[1]];
  if (item.phanBien) {
    assert(item.phanBien.vi.length >= 1 && item.phanBien.vi.length === item.phanBien.en.length, `${item.id}: góc nhìn phản biện cần đủ hai thứ tiếng`);
    vi.push(...item.phanBien.vi);
    en.push(...item.phanBien.en);
  }
  for (const src of item.nguon ?? []) {
    assert(src.label.trim().length > 0 && /^https:\/\/[^\s]+$/.test(src.url), `${item.id}: nguồn cần nhãn và địa chỉ https`);
  }
  if (item.id.startsWith("fake-")) {
    assert(!!item.phanBien && (item.nguon?.length ?? 0) >= 2, `${item.id}: chuyên đề kể lại sách phải có góc nhìn phản biện và ít nhất hai nguồn`);
  }
  item.luyen.forEach((drill, index) => {
    assert(drill.steps.length >= 2 && drill.steps.length === drill.stepsEn.length, `${item.id}#${index}: lời giải cần ít nhất hai bước, đủ hai thứ tiếng`);
    assert(drill.checks.length >= 1, `${item.id}#${index}: thiếu phép kiểm`);
    vi.push(drill.q, drill.answer, ...drill.steps);
    en.push(drill.qEn, drill.answerEn, ...drill.stepsEn);
    drill.checks.forEach((check) => checks.push({ where: `${item.id}#${index}`, ...check }));
  });
  for (const text of vi) {
    fails.push(...mathProblems(item.id, text));
    assert(MARK.test(text), `${item.id}: thiếu dấu tiếng Việt: ${text.slice(0, 40)}`);
  }
  for (const text of en) {
    fails.push(...mathProblems(`${item.id} en`, text));
    assert(!MARK.test(text), `${item.id}: bản tiếng Anh còn chữ Việt: ${text.slice(0, 40)}`);
  }
}

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
execFileSync("python3", ["scripts/dang_sympy.py"], { input: JSON.stringify(checks), stdio: ["pipe", "inherit", "inherit"] });
console.log(`chuyên đề ok: ${chuyenDe.length} chuyên đề, ${checks.length} phép kiểm`);
