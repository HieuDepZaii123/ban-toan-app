// Build-time provisioning of the minimal Linux Lean 4 core.
// Pinned official release, SHA256 checked, no external CLI tools required.
import {createHash} from "node:crypto";
import {createWriteStream, existsSync, mkdirSync, statSync, createReadStream} from "node:fs";
import {createGzip, createZstdDecompress} from "node:zlib";
import {pipeline} from "node:stream/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {tarHeader, readTar} from "../server/tarStream.mjs";

const RELEASE = "https://github.com/leanprover/lean4/releases/download/v4.24.0/lean-4.24.0-linux.tar.zst";
const SHA256 = "b14f5e5159219dd1a1956c3b806813319f5e94ccd5bdfd56f54520609a5bb5ec";
const PREFIX = "lean-4.24.0-linux/";
const OUT = "api/lean-core.tar.gz";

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
const pack = createGzip({level: 6});
const output = createWriteStream(OUT);
const writing = pipeline(pack, output);
let count = 0;
let bytes = 0;
try {
  for await (const entry of readTar(createReadStream(archive).pipe(createZstdDecompress()))) {
    const rel = keep(entry.name);
    if (!rel) continue;
    pack.write(tarHeader(rel, entry.size, entry.mode));
    for await (const chunk of entry.chunks) pack.write(chunk);
    const pad = (512 - (entry.size % 512)) % 512;
    if (pad) pack.write(Buffer.alloc(pad));
    count += 1;
    bytes += entry.size;
  }
  pack.write(Buffer.alloc(1024));
  pack.end();
  await writing;
} catch (error) {
  pack.destroy();
  throw error;
}
console.log("Prepared Lean core bundle: %d files, %d bytes uncompressed -> %s", count, bytes, OUT);
