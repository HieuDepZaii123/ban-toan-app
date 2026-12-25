// Extract the bundled Lean 4 core to /tmp once per serverless instance.
// Keeps the function bundle small while still running the real Lean binary.
import {createReadStream, createWriteStream, existsSync, mkdirSync} from "node:fs";
import {createGunzip} from "node:zlib";
import {pipeline} from "node:stream/promises";
import {tmpdir} from "node:os";
import {join, resolve} from "node:path";
import {readTar} from "./tarStream.mjs";

const DIR = join(tmpdir(), "bantoan-lean-4.24.0");
const READY = join(DIR, ".ready");
let pending: Promise<boolean> | null = null;

function publishEnv(): boolean {
  const bin = join(DIR, "bin");
  const lib = join(DIR, "lib/lean");
  const lean = join(bin, process.platform === "win32" ? "lean.exe" : "lean");
  if (!existsSync(lean) || !existsSync(join(lib, "Init.olean"))) return false;
  process.env.LEAN_BIN_DIR = bin;
  process.env.LEAN_PATH = lib;
  process.env.LD_LIBRARY_PATH = lib;
  return true;
}

export function leanRuntimeEnv(): Promise<boolean> {
  if (process.env.LEAN_BIN_DIR && existsSync(join(process.env.LEAN_BIN_DIR, process.platform === "win32" ? "lean.exe" : "lean")))
    return Promise.resolve(true);
  if (existsSync(READY) && publishEnv()) return Promise.resolve(true);
  if (!pending) pending = extract().catch(() => false);
  return pending;
}

async function extract(): Promise<boolean> {
  const archive = process.env.LEAN_CORE_ARCHIVE || resolve("api/lean-core.tar.gz");
  if (!existsSync(archive)) return false;
  mkdirSync(DIR, {recursive: true});
  for await (const entry of readTar(createReadStream(archive).pipe(createGunzip()))) {
    const target = resolve(DIR, entry.name);
    if (!target.startsWith(DIR)) return false;
    mkdirSync(resolve(target, ".."), {recursive: true});
    await pipeline(entry.chunks, createWriteStream(target, {mode: entry.mode || 0o644}));
  }
  if (!publishEnv()) return false;
  createWriteStream(READY).end();
  return true;
}
