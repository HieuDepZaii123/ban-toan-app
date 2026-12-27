import assert from "node:assert/strict";
import {createServer} from "vite";
import {boardLean,boardSource,hostedVerifier,LeanUnavailable} from "../server/boardLean.ts";
import {derive} from "../src/workshop/linkedFigures.ts";
import {boardSnapshots} from "./board-snapshots.ts";
import {ptolemyCases} from "./board-ptolemy.ts";
import {ptolemyEquality} from "../src/workshop/quadrilateral.ts";
import "./lean-runtime.test.ts";
import {execFileSync} from "node:child_process";
import {existsSync} from "node:fs";
import {join} from "node:path";

// Check the universal implication once, not on every interactive request.
const local = "../lean-4.24.0-windows/bin";
const bin = process.env.LEAN_BIN_DIR || (existsSync(local) ? local : "");
const proof = execFileSync(join(bin,process.platform === "win32" ? "lean.exe" : "lean"),
  ["-j1","-M640","-DwarningAsError=true","lean/Ptolemy.lean"], {encoding:"utf8",timeout:300000});
assert.match(proof,/^'ptolemy' depends on axioms: \[propext, Classical.choice, Quot.sound\]/m);
assert.match(proof,/^'ptolemy3D' depends on axioms: \[propext, Classical.choice, Quot.sound\]/m);
console.log("2D and 3D Ptolemy inequality and equality conditions verified");
const a={x:1,y:2},b={x:7,y:4};
const pts:Record<string,{x:number;y:number}>={A:a,B:b,...derive("square",[a,b])!};
const path=(s:string)=>[...s].map(name=>({name,...pts[name]!}));
const links=[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D",O:"O"}}];
const sample={kind:"perpendicular",path:path("ABBC"),links};
assert.throws(()=>boardSource({...sample,path:[{name:"x; sorry",...a},...path("BBC")]}));
const vite = await createServer({
  configFile: false,
  plugins: [boardLean()],
  // This server tests only the API. The application entry needs the separate PWA plugin.
  optimizeDeps: { noDiscovery: true },
  server: { host: "127.0.0.1", port: 17371, open: false },
});
try{
  await vite.listen();
  const origin=vimOrigin();
  function vimOrigin(){return new URL(vite.resolvedUrls!.local[0]!).origin}
  const post=(data:unknown,from=origin)=>fetch(origin+"/api/board-lean",{method:"POST",headers:{origin:from,"Content-Type":"application/json"},body:JSON.stringify(data)});
  assert.equal((await post(sample,"https://example.org")).status,403);
  const warm = (from:string,body?:string) => fetch(origin+"/api/board-lean",{
    method:"POST",headers:{origin:from,"Content-Type":"application/json","X-Lean-Prepare":"1"},body,
  });
  assert.equal((await warm("https://example.org")).status,403);
  assert.equal((await warm(origin,"{}")).status,400);
  assert.equal((await warm(origin)).status,204);
  for(const [kind,order,scope,verified] of [
    ["perpendicular","ABBC","construction",true],
    ["equal","ABAC","construction",false],
    ["midpoint","ACO","construction",true],
    ["cyclic","ABCD","construction",true],
    ["parallel","ABCD","snapshot",true],
    ["perpendicular","ABCD","snapshot",false]
  ] as const){
    const r=await post({kind,path:path(order),links:scope==="construction"?links:[],inputs:path("AB")});
    const actual=await r.json();
    console.log(kind,order,actual);
    assert.deepEqual(actual,{scope,verified});
  }
  let count = 0;
  for (const {request, verified} of boardSnapshots()) {
    const label = request.kind + " snapshot " + verified;
    const response = await post(request);
    assert.equal(response.status, 200, label);
    assert.deepEqual(await response.json(), {scope:"snapshot", verified}, label);
    count++;
  }
  console.log(count, "Lean coordinate checks passed");
  for (const {label,request,verified} of ptolemyCases()) {
    if (!request.links.length) assert.equal(ptolemyEquality(request.path),verified,label);
    const response = await post(request);
    assert.equal(response.status,200,label);
    assert.deepEqual(await response.json(),{scope:request.links.length?"construction":"snapshot",verified},label);
    console.log("Ptolemy",label,verified);
  }
  const spatial = path("ABCD").map((p,z)=>({...p,z}));
  for (const bad of [
    {kind:"ptolemy",path:spatial,links},
    {kind:"cyclic",path:spatial,links:[]},
    {kind:"ptolemy",path:[...spatial.slice(0,3),...path("D")],links:[]},
    {kind:"ptolemy",path:spatial.map(p=>({...p,z:"1"})),links:[]},
    {kind:"ptolemy",path:spatial.map(p=>({...p,name:"A",x:0,y:0})),links:[]},
  ]) assert.equal((await post(bad)).status,400);
  const crossed = await post({kind:"ptolemy", path:path("ACBD"), links});
  assert.equal(crossed.status, 400);
  assert.deepEqual(await crossed.json(), {error:"degenerate"});
}finally{await vite.close()}

// A serverless build has no Lean worker. It may confirm only goals already
// recorded in the generated catalog from an earlier Lean verification.
const savedVercel = process.env.VERCEL;
const savedBin = process.env.LEAN_BIN_DIR;
process.env.VERCEL = "1";
delete process.env.LEAN_BIN_DIR;
try {
  const verify = hostedVerifier();
  const catalog = {scope:"construction",verified:true,via:"catalog"};
  assert.deepEqual(await verify(sample), catalog,
    "catalog accepts a proof already checked with Lean");
  const diagonal = {kind:"midpoint",path:path("ACO"),links};
  await assert.rejects(() => verify(diagonal), {issue:"incomplete"});
  assert.deepEqual(await verify({...diagonal, inputs:path("B")}), catalog);
  await assert.rejects(() => verify({...diagonal, inputs:[{name:"B", x:8, y:4}]}),
    {issue:"inconsistent"}, "check the coordinates before looking up a proof");
  await assert.rejects(() => verify({kind:"equal",path:path("ABAC"),links}),
    LeanUnavailable, "catalog rejects a goal that was never checked");
  await assert.rejects(() => verify({kind:"perpendicular",path:path("ABCD"),links:[],inputs:path("AB")}),
    LeanUnavailable, "catalog does not replace a new coordinate snapshot");
  const savedFetch = globalThis.fetch;
  try {
    const remote = hostedVerifier("https://lean.example.invalid", "test-only");
    globalThis.fetch = async () => Response.json({scope:"construction", verified:false});
    assert.deepEqual(await remote(sample), {scope:"construction",verified:false},
      "a live rejection takes precedence over the catalog");
    globalThis.fetch = async () => new Response(null, {status:503});
    assert.deepEqual(await remote(sample), catalog);
  } finally {
    globalThis.fetch = savedFetch;
  }
} finally {
  if (savedVercel === undefined) delete process.env.VERCEL; else process.env.VERCEL = savedVercel;
  if (savedBin === undefined) delete process.env.LEAN_BIN_DIR; else process.env.LEAN_BIN_DIR = savedBin;
}
console.log("board catalog fallback ok");
