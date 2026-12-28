// Extract the bundled Lean 4 core to /tmp once per serverless instance.
// Keeps the function bundle small while still running the real Lean binary.
import {closeSync, createReadStream, existsSync, mkdirSync, openSync, writeFileSync} from "node:fs";
import {createGunzip, createZstdDecompress} from "node:zlib";
import {tmpdir} from "node:os";
import {dirname, join, resolve, sep} from "node:path";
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
  if (!pending) pending = extract().catch(() => false).finally(() => { pending = null; });
  return pending;
}

async function extract(): Promise<boolean> {
  const fast = resolve("api/lean-core.tar.zst");
  const archive = process.env.LEAN_CORE_ARCHIVE || (existsSync(fast) ? fast : resolve("api/lean-core.tar.gz"));
  if (!existsSync(archive)) return false;
  await unpackLean(archive, DIR);
  if (!publishEnv()) return false;
  writeFileSync(READY, "");
  return true;
}

// One stream for the archive. Write each decoded buffer directly instead
// of constructing thousands of pipelines and scheduling one write per sector.
export async function unpackLean(archive: string, root: string) {
  const chunkSize = 256 * 1024;
  const decoder = archive.endsWith(".zst") ? createZstdDecompress({chunkSize}) : createGunzip({chunkSize});
  const input = createReadStream(archive, {highWaterMark:chunkSize});
  input.on("error", e => decoder.destroy(e));
  const directories = new Set<string>();
  try {
    for await (const entry of readTar(input.pipe(decoder))) {
      const target = resolve(root, entry.name);
      if (!target.startsWith(resolve(root) + sep)) throw new Error("Invalid Lean archive path");
      const dir = dirname(target);
      if (!directories.has(dir)) {
        mkdirSync(dir, {recursive:true});
        directories.add(dir);
      }
      const fd = openSync(target, "w", entry.mode & 0o777);
      try {
        for await (const chunk of entry.chunks) writeFileSync(fd, chunk);
      } finally {
        closeSync(fd);
      }
    }
  } finally {
    input.destroy();
    decoder.destroy();
  }
}
