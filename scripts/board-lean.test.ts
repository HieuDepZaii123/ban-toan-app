import assert from "node:assert/strict";
import {createServer} from "vite";
import {boardLean,boardSource} from "../server/boardLean.ts";
import {derive} from "../src/workshop/linkedFigures.ts";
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
}finally{await vite.close()}
