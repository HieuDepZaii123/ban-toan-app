/**
 * Chạy mọi ví dụ và bài luyện trong bài thư viện Python bằng chính Pyodide mà trình duyệt dùng,
 * rồi so kết quả in ra với outputs.json từng ký tự. Đo luôn dung lượng tải để kiểm tra sizes.ts.
 * Cần mạng lần đầu: các gói (NumPy, SymPy, pandas, Matplotlib, SciPy) tải từ jsDelivr, kiểm sha256.
 * Run with: tsx scripts/pylibs-pyodide.test.ts        (thêm --write để ghi lại outputs.json)
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { loadPyodide } from "pyodide";
import { pyLibraries } from "../src/science/pyLibs/libraries.ts";
import { COLLECT_FIGURES, MATPLOTLIB_SETUP, PYODIDE_INDEX, PYODIDE_VERSION } from "../src/science/pyLibs/runtime.ts";
import { CORE_MB, LIBRARY_MB } from "../src/science/pyLibs/sizes.ts";

const write = process.argv.includes("--write");
const base = new URL("../node_modules/pyodide/", import.meta.url);
const dir = fileURLToPath(base);
const outputsUrl = new URL("../src/science/pyLibs/outputs.json", import.meta.url);
const outputs = JSON.parse(await readFile(outputsUrl, "utf8")) as Record<string, { stdout: string; figure?: string }>;

const { version } = JSON.parse(await readFile(new URL("package.json", base), "utf8"));
assert.equal(version, PYODIDE_VERSION);
type Entry = { file_name: string; sha256: string; depends: string[] };
const { packages: lock } = JSON.parse(await readFile(new URL("pyodide-lock.json", base), "utf8")) as { packages: Record<string, Entry> };

function closure(names: readonly string[]) {
  const seen = new Set<string>();
  const visit = (name: string) => {
    if (seen.has(name)) return;
    assert.ok(lock[name], "Pyodide không có gói " + name);
    seen.add(name);
    lock[name]!.depends.forEach(visit);
  };
  names.forEach(visit);
  return seen;
}

/** Tải một gói vào thư mục Pyodide (giống scripts/prepare-sympy.mjs) và trả về kích thước byte. */
async function fetchPackage(name: string) {
  const { file_name, sha256 } = lock[name]!;
  const dest = new URL(file_name, base);
  const valid = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex") === sha256;
  const existing = await readFile(dest).catch(() => null);
  if (existing && valid(existing)) return existing.length;
  const response = await fetch(PYODIDE_INDEX + file_name);
  if (!response.ok) throw Error(file_name + " HTTP " + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!valid(bytes)) throw Error("Sai sha256: " + file_name);
  await writeFile(dest, bytes);
  return bytes.length;
}

const MB = 1024 * 1024;
const fails: string[] = [];
const sizes = new Map<string, number>();
const all = closure(pyLibraries.flatMap(item => item.packages));
for (const name of all) sizes.set(name, await fetchPackage(name));

// Dung lượng: lõi và phần thêm của từng thư viện phải gần với số hiện trên trang.
let core = 0;
for (const file of ["pyodide.asm.wasm", "pyodide.asm.js", "python_stdlib.zip", "pyodide-lock.json", "pyodide.js"]) {
  core += (await stat(new URL(file, base))).size;
}
const near = (label: string, shown: number, bytes: number) => {
  const real = bytes / MB;
  console.log(`${label}: ${real.toFixed(1)} MB (trang ghi ${shown})`);
  if (Math.abs(real - shown) > Math.max(1, real * 0.15)) fails.push(`${label}: trang ghi ${shown} MB, thực tế ${real.toFixed(1)} MB`);
};
near("Python", CORE_MB, core);
for (const library of pyLibraries) {
  near(library.id, LIBRARY_MB[library.id], [...closure(library.packages)].reduce((sum, name) => sum + sizes.get(name)!, 0));
}

const py = await loadPyodide({ indexURL: dir, packageCacheDir: dir });
let out = "";
py.setStdout({ batched: (text: string) => { out += text + "\n"; } });
py.setStderr({ batched: (text: string) => { out += text + "\n"; } });
await py.loadPackage([...all], { messageCallback: () => {} });
await py.runPythonAsync(MATPLOTLIB_SETUP);

/** Chạy như pyWorker.ts: bảng biến mới, rồi gom hình. */
async function run(code: string) {
  out = "";
  const scope = py.toPy({ __name__: "__main__" });
  await py.runPythonAsync(code, { globals: scope });
  const figures = JSON.parse(String(await py.runPythonAsync(COLLECT_FIGURES))) as string[];
  return { stdout: out.replace(/\n$/, ""), figures };
}

function exact(raw: string): [bigint, bigint] {
  const fraction = /^(-?\d+)\/(\d+)$/.exec(raw);
  if (fraction) return [BigInt(fraction[1]!), BigInt(fraction[2]!)];
  const decimal = /^(-?\d+)(?:\.(\d+))?$/.exec(raw);
  assert.ok(decimal, "không đọc được số: " + raw);
  return [BigInt(decimal[1]! + (decimal[2] ?? "")), 10n ** BigInt((decimal[2] ?? "").length)];
}

let examples = 0;
let drills = 0;
for (const library of pyLibraries) {
  for (const example of library.examples) {
    const { stdout, figures } = await run(example.code);
    examples++;
    const saved = outputs[example.id];
    if (write) outputs[example.id] = { ...saved, stdout };
    else if (saved?.stdout !== stdout) fails.push(`${example.id}: Pyodide in ra\n${stdout}\n--- nhưng outputs.json ghi\n${saved?.stdout}`);
    if (figures.length !== (saved?.figure ? 1 : 0)) fails.push(`${example.id}: ${figures.length} hình`);
  }
  for (const drill of library.drills) {
    const { stdout } = await run(drill.check);
    drills++;
    const [a, b] = exact(stdout.trim());
    const [c, d] = exact(drill.answer);
    if (a * d !== b * c) fails.push(`${drill.id}: mã in ${stdout.trim()}, đáp số ghi ${drill.answer}`);
  }
}

if (write) await writeFile(outputsUrl, JSON.stringify(outputs, null, 2) + "\n");
if (fails.length) {
  console.error(fails.join("\n\n"));
  process.exit(1);
}
console.log(`pylibs pyodide ok (${examples} ví dụ, ${drills} bài luyện, Pyodide ${version})`);
