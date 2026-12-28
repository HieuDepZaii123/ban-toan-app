import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,writeFileSync,rmSync,readdirSync,statSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {gzipSync,zstdCompressSync} from "node:zlib";
import {tarHeader} from "../server/tarStream.mjs";
import {unpackLean} from "../server/leanRuntime.ts";

const root = mkdtempSync(join(tmpdir(),"bt-lean-test-"));
try {
  const dir = join(root,"out");
  const file = join(root,"sample.zst");
  const entry = (name:string, data:Buffer) =>
    Buffer.concat([tarHeader(name,data.length,0o644),data,Buffer.alloc((512-data.length%512)%512)]);
  const data = Buffer.alloc(800003,7);
  const tar = Buffer.concat([entry("lib/lean/Init.olean",data),entry("bin/check",Buffer.from("ok")),Buffer.alloc(1024)]);
  for (const [archive,bytes] of [[file,zstdCompressSync(tar)],[file+".gz",gzipSync(tar)]] as const) {
    writeFileSync(archive,bytes);
    await unpackLean(archive,dir);
    assert.deepEqual(readFileSync(join(dir,"lib/lean/Init.olean")),data);
    assert.equal(readFileSync(join(dir,"bin/check"),"utf8"),"ok");
  }
  writeFileSync(file,zstdCompressSync(tar.subarray(0,2048)));
  await assert.rejects(unpackLean(file,dir),/Truncated/);
  writeFileSync(file,zstdCompressSync(entry("../out-other/data",data)));
  await assert.rejects(unpackLean(file,dir),/Invalid Lean archive path/);
  if (process.argv.includes("--bundle")) {
    const out = join(root,"bundle");
    const start = performance.now();
    await unpackLean("api/lean-core.tar.zst",out);
    const ms = performance.now()-start;
    const files = readdirSync(out,{recursive:true,withFileTypes:true}).filter(f=>f.isFile());
    const size = files.reduce((n,f)=>n+statSync(join(f.parentPath,f.name)).size,0);
    assert.equal(files.length,1757);
    assert.equal(size,474988832);
    console.log("Linux Lean bundle",files.length,size,ms,"ms");
  }
  console.log("Lean runtime archive checks passed");
} finally {
  rmSync(root,{recursive:true,force:true});
}
