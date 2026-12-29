/**
 * Biên dịch mọi đoạn mã Lean trong bài Mathlib (src/science/mathlib/lessons.ts) với Lean 4.24 và
 * Mathlib cố định trong lean/lake-manifest.json. Bài luyện phải qua với đáp số đúng và bị từ chối với đáp số sai.
 * Cần lake (cài qua elan, hoặc đặt LEAN_BIN_DIR). Lần đầu cần mạng để tải bộ đệm Mathlib.
 * Run with: tsx scripts/mathlib-lessons.test.ts   (thêm --no-fetch khi đã có bộ đệm)
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { delimiter, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BLANK, leanDrills, leanExamples } from "../src/science/mathlib/lessons.ts";

const cwd = fileURLToPath(new URL("../lean/", import.meta.url));
const bin = process.env.LEAN_BIN_DIR;
const env = { ...process.env, MATHLIB_NO_CACHE_ON_UPDATE: "1", ...(bin ? { PATH: bin + delimiter + process.env.PATH } : {}) };

function lake(args: string[], quiet = false) {
  const result = spawnSync("lake", args, { cwd, env, encoding: "utf8", stdio: quiet ? "pipe" : "inherit", maxBuffer: 1 << 26 });
  if (result.error) throw result.error;
  return { ok: result.status === 0, output: (result.stdout ?? "") + (result.stderr ?? "") };
}

const snippets: { id: string; code: string; expect: "pass" | "fail" }[] = [];
for (const example of leanExamples) snippets.push({ id: example.id, code: example.code, expect: "pass" });
for (const drill of leanDrills) {
  assert.equal(drill.template.split(BLANK).length, 2, drill.id + ": cần đúng một chỗ trống");
  assert.match(drill.answer, /^\d+$/, drill.id);
  snippets.push({ id: drill.id, code: drill.template.replace(BLANK, drill.answer), expect: "pass" });
  snippets.push({ id: drill.id + "-sai", code: drill.template.replace(BLANK, String(Number(drill.answer) + 1)), expect: "fail" });
}

const modules = new Set<string>();
for (const { id, code } of snippets) {
  assert.doesNotMatch(code, /\b(sorry|admit|axiom|native_decide)\b/, id + ": không được bỏ qua chứng minh");
  const imports = [...code.matchAll(/^import (\S+)$/gm)].map(match => match[1]!);
  assert.ok(imports.length > 0 && imports.every(name => name.startsWith("Mathlib.")), id + ": chỉ import từ Mathlib");
  imports.forEach(name => modules.add(name));
}

if (!process.argv.includes("--no-fetch")) {
  const fetched = lake(["exe", "cache", "get", ...modules]);
  assert.ok(fetched.ok, "Không tải được bộ đệm Mathlib");
}

const dir = resolve(cwd, ".lake", "lessons");
mkdirSync(dir, { recursive: true });
const fails: string[] = [];
for (const { id, code, expect } of snippets) {
  const file = resolve(dir, id.replace(/[^a-z0-9]+/gi, "_") + ".lean");
  writeFileSync(file, code + "\n");
  const { ok, output } = lake(["env", "lean", "-DwarningAsError=true", file], true);
  if (ok !== (expect === "pass")) fails.push(`${id}: mong ${expect === "pass" ? "qua" : "bị từ chối"}\n${output.trim()}`);
  else console.log(`${expect === "pass" ? "✓" : "✗ (đúng là bị từ chối)"} ${id}`);
}

if (fails.length) {
  console.error(fails.join("\n\n"));
  process.exit(1);
}
console.log(`mathlib lessons ok (${leanExamples.length} ví dụ, ${leanDrills.length} bài luyện, ${modules.size} mô-đun Mathlib)`);
