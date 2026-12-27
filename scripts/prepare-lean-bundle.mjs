// Build-time provisioning of the minimal Linux Lean 4 core.
// Pinned official release, SHA256 checked, no external CLI tools required.
import {createHash} from "node:crypto";
import {createWriteStream, existsSync, mkdirSync, statSync, createReadStream} from "node:fs";
import {constants, createGzip, createZstdCompress, createZstdDecompress} from "node:zlib";
import {pipeline} from "node:stream/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {tarHeader, readTar} from "../server/tarStream.mjs";

const RELEASE = "https://github.com/leanprover/lean4/releases/download/v4.24.0/lean-4.24.0-linux.tar.zst";
const SHA256 = "b14f5e5159219dd1a1956c3b806813319f5e94ccd5bdfd56f54520609a5bb5ec";
const PREFIX = "lean-4.24.0-linux/";
// Keep gzip for CI's tar -xzf. Vercel uses native Zstd.
const fast = process.argv.includes("--zstd");
const OUT = fast ? "api/lean-core.tar.zst" : "api/lean-core.tar.gz";

function keep(path) {
  const rel = path.startsWith(PREFIX) ? path.slice(PREFIX.length) : path;
  if (rel === "bin/lean") return rel;
  if (rel.startsWith("lib/lean/Init/") && !rel.endsWith(".ilean")) return rel;
  if (/^lib\/lean\/Init(\.olean|\.ir|\.olean\.private|\.olean\.server)$/.test(rel)) return rel;
  if (/^lib\/lean\/libleanshared(_[12])?\.so$/.test(rel) || rel === "lib/lean/libInit_shared.so") return rel;
  return null;
}

if (existsSync(OUT) && statSync(OUT).size > 50_000_000) {
  console.log("Lean core bundle already present:", OUT);
  process.exit(0);
}

const archive = join(tmpdir(), "bantoan-lean-4.24.0-linux.tar.zst");
if (!existsSync(archive) || statSync(archive).size !== 459625674) {
  console.log("Downloading pinned Lean 4.24.0 Linux release...");
  const res = await fetch(RELEASE);
  if (!res.ok || !res.body) throw new Error("Lean release download failed: " + res.status);
  await pipeline(res.body, createWriteStream(archive));
}
const hash = createHash("sha256");
await pipeline(createReadStream(archive), hash);
if (hash.digest("hex") !== SHA256) throw new Error("Lean release checksum mismatch");

mkdirSync("api", {recursive: true});
const pack = fast
  ? createZstdCompress({params: {[constants.ZSTD_c_compressionLevel]: 6}})
  : createGzip({level: 6});
let count = 0;
let bytes = 0;
async function* bundle() {
  const unpack = createZstdDecompress({chunkSize: 256 * 1024});
  for await (const entry of readTar(createReadStream(archive).pipe(unpack))) {
    const rel = keep(entry.name);
    if (!rel) continue;
    yield tarHeader(rel, entry.size, entry.mode);
    yield* entry.chunks;
    const pad = (512 - (entry.size % 512)) % 512;
    if (pad) yield Buffer.alloc(pad);
    count += 1;
    bytes += entry.size;
  }
  yield Buffer.alloc(1024);
}
await pipeline(bundle(), pack, createWriteStream(OUT));
console.log("Prepared Lean core bundle: %d files, %d bytes uncompressed -> %s", count, bytes, OUT);
