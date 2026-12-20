/** Vercel compiles API entries with the root options, separately from tsc -b. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import ts from "typescript";

const root = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
assert.ok(!root.error, "Cannot read the root tsconfig.json");
const { compilerOptions } = root.config;
assert.ok(compilerOptions.target && compilerOptions.module && compilerOptions.strict,
  "Set the server target, module and strictness explicitly to avoid the builder's fallback options");

const files = ts.sys.readDirectory("api", [".ts"]);
assert.ok(files.length, "No API handlers found");
const parsed = ts.parseJsonConfigFileContent({ compilerOptions, files }, ts.sys, process.cwd());
const program = ts.createProgram(parsed.fileNames, parsed.options);
const diagnostics = [...parsed.errors, ...ts.getPreEmitDiagnostics(program)];
const emitted = new Set<string>();
const result = program.emit(undefined, (file, code) => {
  if (!file.endsWith(".js")) return;
  emitted.add(resolve(file));
  assert.doesNotMatch(code, /(?:from\s+|import\s*\()["']\.{1,2}\/[^"']+\.ts["']/, file + " still imports TypeScript");
});
diagnostics.push(...result.diagnostics);
if (diagnostics.length) {
  throw new Error(ts.formatDiagnostics(diagnostics, {
    getCanonicalFileName: (name) => name,
    getCurrentDirectory: () => process.cwd(),
    getNewLine: () => "\n",
  }));
}
assert.ok(!result.emitSkipped, "API JavaScript was not emitted");
for (const entry of files) {
  assert.ok(emitted.has(resolve(entry.replace(/\.ts$/, ".js"))), `Missing JavaScript for ${entry}`);
}
console.log(`API build ok: ${files.length} handlers, ${emitted.size} modules checked in memory`);
