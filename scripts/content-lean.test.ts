/**
 * Kiểm chứng nội dung bằng Lean 4 (lõi, không Mathlib).
 * 1. Biên dịch mọi tệp lean/content/*.lean: định lý tổng quát và ví dụ của các dạng bài, cấm sorry và cảnh báo.
 * 2. Chuyển mọi phép kiểm SymPy dạng số học (số hữu tỉ, đa thức, vectơ) của dạng bài, bài nâng cao,
 *    dạng bài lớp 1–12, chuyên đề mở rộng và tám năng lực tư duy sang Lean và chứng minh. Phép kiểm ngoài phạm vi để SymPy kiểm.
 * Lean: biến LEAN_BIN, hoặc LEAN_BIN_DIR/lean, hoặc lean trên PATH.
 * Chạy: tsx scripts/content-lean.test.ts
 */
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { allDang, collectChecks } from "../src/content/dang/index.ts";
import { allNangCao, nangCaoChecks } from "../src/content/nangCao/index.ts";
import { collectDangChecks } from "../src/content/grades/dang/index.ts";
import { chuyenDe } from "../src/science/chuyenDe.ts";
import { collectNangLucChecks } from "../src/content/nangLuc/index.ts";

const lean = process.env.LEAN_BIN ?? (process.env.LEAN_BIN_DIR ? join(process.env.LEAN_BIN_DIR, "lean") : "lean");
const dir = "lean/content";
const files = readdirSync(dir).filter((name) => name.endsWith(".lean")).sort();
const fails: string[] = [];
for (const name of files) {
  try {
    execFileSync(lean, ["-DwarningAsError=true", join(dir, name)], { stdio: "pipe" });
  } catch (error) {
    const out = error as { stdout?: Buffer; stderr?: Buffer; message: string };
    fails.push(`${name}:\n${out.stdout?.toString() ?? ""}${out.stderr?.toString() ?? out.message}`);
  }
}
if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`lean ok: ${files.length} tệp định lý trong ${dir}`);

const checks: { where: string; expr: string; expect: string }[] = [];
for (const topic of allDang) collectChecks(topic).forEach((c) => checks.push({ where: `dạng ${topic.id}`, ...c }));
for (const topic of allNangCao) nangCaoChecks(topic).forEach((c) => checks.push({ where: `nâng cao ${topic.id}`, ...c }));
checks.push(...collectDangChecks());
for (const item of chuyenDe) item.luyen.forEach((d) => d.checks.forEach((c) => checks.push({ where: `chuyên đề ${item.id}`, ...c })));
checks.push(...collectNangLucChecks());
execFileSync("python3", ["scripts/lean_checks.py"], {
  input: JSON.stringify(checks),
  stdio: ["pipe", "inherit", "inherit"],
  env: { ...process.env, LEAN_BIN: lean },
});
