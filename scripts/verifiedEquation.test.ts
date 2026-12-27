import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import katex from "katex";
import { checkWithSympy } from "../server/chat/sympyCheck.ts";
import { verifiedEquation, type Certificate } from "../server/chat/verifiedEquation.ts";
import { localReply } from "../src/chat/localTutor.ts";
import { handleChat, type ChatEnv } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";

const problem = "Giải phương trình √(x+1) = x−1";
const messages = [{ role:"user" as const, content:problem }];
const result = localReply(messages,"vi","solve","ask");
assert.match(result,/x=0\$ bị loại/);
assert.ok(result.endsWith("$S=\\{3\\}$."));
assert.equal(verifiedEquation("\\sqrt{x+1}=x-1",false),result);
assert.ok(localReply([...messages,{role:"assistant",content:"..."},{role:"user",content:"gợi ý tiếp"}],"vi","hint","ask").includes("Bình phương"));
for (const [s,part] of [
  ["sqrt(x+1)=x","\\frac{1+\\sqrt{5}}{2}"],
  ["(x-1)/(x-1)=2","mẫu bằng 0"],
  ["\\frac{x-1}{x-1}=1","x\\ne 1"],
  ["|x-2|=2-x","x\\le 2"],
  ["|2x+4|=0","S=\\{-2\\}"],
  ["sqrt(4)=-2","Vô nghiệm"],
  ["sqrt(4x-4)=x","S=\\{2\\}"],
  ["1/x=x","S=\\{-1;\\,1\\}"],
  ["Solve abs(x)=-1","No real solution"],
] as const) {
  const reply = verifiedEquation(s,false)!;
  assert.ok(reply.includes(part),reply);
  for (const m of reply.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1]!,{throwOnError:true});
}
for (const s of ["|x|=1 nếu x>0","1/x=x+1=2","sqrt(x+1)=x-1, x<0","√(x³)=x","1/x+1=3","|x|=1 2"])
  assert.equal(verifiedEquation(s,false),undefined);
const extended = [
  ["√(x²)=x","x\\ge 0"],
  ["sqrt(x^2+5)=x+1","S=\\{2\\}"],
  ["|x²-5|=4","S=\\{-3;\\,3;\\,-1;\\,1\\}"],
  ["(x²-1)/(x-1)=2","Vô nghiệm"],
  ["(x²-1)/(x-1)=x+1","x\\ne 1"],
  ["|0,5x-1|=1.5","S=\\{5;\\,-1\\}"],
  ["sqrt(0.25x+1)=0.5x","\\frac{1+\\sqrt{17}}{2}"],
  ["\\sqrt{x^{2}-4}=0","S=\\{-2;\\,2\\}"],
  ["|x²-1|=x","\\sqrt{5}"],
  ["(x²+1)/(x+1)=0.5x","Vô nghiệm"],
  ["|x²+1|=-2","Vô nghiệm"],
  ["(x²+1)/(0)=x","Vô nghiệm"],
] as const;
const certs: Certificate[] = [];
for (const [s,part] of extended) {
  const response = verifiedEquation(s,false,false,false,c=>certs.push(c));
  assert.ok(response?.includes(part),s+" "+response);
  assert.equal(localReply([{role:"user",content:s}],"vi","solve","ask"),response);
  assert.equal(await checkWithSympy(certs.at(-1)!), "match",s);
}
assert.equal(certs.length,extended.length);
assert.equal(await checkWithSympy({...certs[1]!,solutions:[]}),"mismatch");
console.log("Runtime SymPy OK",extended.length);
let calls = 0;
const env: ChatEnv = { now: Date.now, mode:"live", quota:createQuota(), premium:async()=>true,
  freeDaily:8,premiumDaily:40,windowLimit:10,windowMs:60000,complete:async()=>{calls++;return "wrong";} };
async function post(mode:string,parent=false) {
  return handleChat(new Request("http://localhost/api/chat",{method:"POST",body:JSON.stringify({messages,mode,parent,license:"fixture"})}),env);
}
assert.equal((await (await post("solve")).json()).reply,result);
assert.doesNotMatch((await (await post("hint")).json()).reply,/S=|x=3/);
assert.equal((await post("solve",true)).status,403);
assert.equal(calls,0);

// Compare complete solution sets for three families with independently solved real equations.
const rows = [];
for(let n=1;n<=12;n++) {
  for(const s of ["sqrt(x+"+(n*n-n)+")=x","|2x-"+n+"|="+n,"("+n*n+")/x=x"]) {
    rows.push([s,verifiedEquation(s,false)!.split("\n").at(-1)]);
  }
}
execFileSync(process.platform==="win32"?"python":"python3",["-c",String.raw`
import json, sys, sympy as sp
x=sp.Symbol("x",real=True)
for i,(s,answer) in enumerate(json.load(sys.stdin)):
    n=i//3+1
    eq=[sp.sqrt(x+n*n-n)-x,sp.Abs(2*x-n)-n,n*n/x-x][i%3]
    expected=sp.solveset(eq,x,domain=sp.S.Reals)
    assert answer.startswith("$S=\\{") and answer.endswith("\\}$."),s
    actual=sp.FiniteSet(*map(int,answer[5:-4].split(";\\,")))
    assert actual==expected,(s,actual,expected)
`],{input:JSON.stringify(rows)});
console.log("Verified equations OK",rows.length);
