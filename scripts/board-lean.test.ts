import assert from "node:assert/strict";
import {createServer} from "vite";
import {boardLean,boardSource,hostedVerifier,LeanBusy,LeanUnavailable} from "../server/boardLean.ts";
import {makeBoardRequest,prepareBoard} from "../src/workshop/boardRequest.ts";
import {circleCertificate} from "../src/workshop/leanCircle.ts";
import {geometry} from "../src/workshop/leanGeometry.ts";
import {examples,prepareExample,type Example} from "../src/workshop/theoremExamples.ts";
import {derive} from "../src/workshop/linkedFigures.ts";
const a={x:1,y:2},b={x:7,y:4};
const pts:Record<string,{x:number;y:number}>={A:a,B:b,...derive("square",[a,b])!};
const path=(s:string)=>[...s].map(name=>({name,...pts[name]!}));
const links=[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D",O:"O"}}];
const sample={kind:"perpendicular",path:path("ABBC"),links};
assert.throws(()=>boardSource({...sample,path:[{name:"x; sorry",...a},...path("BBC")]}));
// A reported point inside the numeric tolerance is still the midpoint of
// AA, so M=A. Never certify a theorem from a generated assumption 0 ≠ 0.
const coincident = {
  kind:"midpoint",
  path:[{name:"A",x:0,y:0},{name:"B",x:1e-14,y:0},{name:"M",x:5e-15,y:0}],
  links:[{shape:"mid",anchors:["A","A"],outputs:{M:"M"}}],
};
assert.throws(() => prepareBoard(coincident), {issue:"degenerate"});
assert.throws(() => geometry("midpoint", [["0","0"],["1","0"],["0","0"]]), {issue:"degenerate"});

function request(id: Example) {
  const example = prepareExample(id, {points: [], links: [], segs: [], circles: []});
  assert(example, id);
  const {board,order} = example;
  const selected = order.map(n => board.points.find(p => p.name === n)!);
  return makeBoardRequest(examples[id][2], selected, board.links, board.points);
}

// A coincidence of two independently defined circles is not a shared
// construction hypothesis, even if the coordinates currently match.
const splitCircle = request("ptolemy");
const tip = splitCircle.inputs!.find(p => p.name === splitCircle.links[1]!.anchors[3])!;
splitCircle.inputs!.push({...tip,name:"R2"});
splitCircle.links[1]!.anchors[3] = "R2";
assert.equal(boardSource(splitCircle).scope, "snapshot");
const changedFoot = request("simson");
const apex = changedFoot.links.at(-1)!.anchors[2]!;
const simsonBoard = prepareExample("simson",{points:[],links:[],segs:[],circles:[]})!.board;
const vertex = simsonBoard.points.find(p => p.name === apex)!;
changedFoot.inputs!.push({...vertex,name:"D2"});
changedFoot.links.at(-1)!.anchors[2] = "D2";
assert.equal(circleCertificate(prepareBoard(changedFoot)), undefined);
const ninePoint = boardSource(request("ninePoint"));
assert.equal(ninePoint.scope, "construction");
assert.match(ninePoint.source, /clear h\d+/);

// Simulate only the remote transport. The tests below run the real Lean binary.
const originalFetch = globalThis.fetch;
try {
  const verify = hostedVerifier("https://worker.invalid", "test-only");
  globalThis.fetch = async () => Response.json({scope:"snapshot",verified:true});
  assert.deepEqual(await verify(sample), {scope:"snapshot",verified:true});
  globalThis.fetch = async () => Response.json({scope:"construction",verified:true});
  await assert.rejects(verify({...sample,links:[]}), LeanUnavailable);
  await assert.rejects(verify(splitCircle), LeanUnavailable);
  globalThis.fetch = async () => Response.json({scope:"construction",verified:"false"});
  await assert.rejects(verify(sample), LeanUnavailable);
  for (const via of ["catalog", "anything", null]) {
    globalThis.fetch = async () => Response.json({scope:"construction", verified:true, via});
    await assert.rejects(verify(sample), LeanUnavailable);
  }
  globalThis.fetch = async () => new Response(null,{status:429});
  await assert.rejects(verify(sample), LeanBusy);
} finally {
  globalThis.fetch = originalFetch;
}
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
  assert.deepEqual(await verify(request("varignon")), catalog);
  await assert.rejects(verify(splitCircle), LeanUnavailable, "a snapshot cannot use a construction proof");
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
    globalThis.fetch = async () => {throw new TypeError("worker offline")};
    assert.deepEqual(await remote(sample), catalog);
    globalThis.fetch = async () => new Response(null, {status:400});
    await assert.rejects(remote(sample), LeanUnavailable);
  } finally {
    globalThis.fetch = savedFetch;
  }
} finally {
  if (savedVercel === undefined) delete process.env.VERCEL; else process.env.VERCEL = savedVercel;
  if (savedBin === undefined) delete process.env.LEAN_BIN_DIR; else process.env.LEAN_BIN_DIR = savedBin;
}
console.log("board catalog fallback ok");

const vite = await createServer({
  configFile: false,
  plugins: [boardLean()],
  // This server tests only the API. The application entry needs the separate PWA plugin.
  optimizeDeps: { noDiscovery: true },
  server: { host: "127.0.0.1", port: 17371, open: false, watch: null },
});
try{
  await vite.listen();
  const origin=vimOrigin();
  function vimOrigin(){return new URL(vite.resolvedUrls!.local[0]!).origin}
  const post=(data:unknown,from=origin)=>fetch(origin+"/api/board-lean",{method:"POST",headers:{origin:from,"Content-Type":"application/json"},body:JSON.stringify(data)});
  assert.equal((await post(sample,"https://example.org")).status,403);
  const impossible = await post(coincident);
  assert.equal(impossible.status,400);
  assert.deepEqual(await impossible.json(),{error:"degenerate"});
  const incomplete = await post({...request("varignon"), inputs:[]});
  assert.equal(incomplete.status,400);
  assert.deepEqual(await incomplete.json(),{error:"incomplete"});
  const crossing = await post({kind:"ptolemy",path:path("ACBD"),links:[]});
  assert.equal(crossing.status,400);
  assert.deepEqual(await crossing.json(),{error:"degenerate"});
  for(const [kind,order,scope,verified] of [
    ["perpendicular","ABBC","construction",true],
    ["equal","ABAC","construction",false],
    ["midpoint","ACO","construction",true],
    ["cyclic","ABCD","construction",true],
    ["parallel","ABCD","snapshot",true],
    ["ptolemy","ABCD","snapshot",true],
    ["perpendicular","ABCD","snapshot",false]
  ] as const){
    const r=await post({kind,path:path(order),links:scope==="construction"?links:[],inputs:path("AB")});
    const actual=await r.json();
    console.log(kind,order,actual);
    assert.deepEqual(actual,{scope,verified});
  }
  const perturbed = path("ABCD");
  perturbed[2]!.x += 0.000001;
  const nearMiss = await post({kind:"ptolemy",path:perturbed,links:[]});
  assert.deepEqual(await nearMiss.json(),{scope:"snapshot",verified:false});
  for (const id of Object.keys(examples) as Example[]) {
    const res = await post(request(id));
    const result = await res.json();
    console.log(id, result);
    assert.deepEqual(result, {scope:"construction",verified:true}, id);
  }
}finally{await vite.close()}
