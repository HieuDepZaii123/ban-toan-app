import assert from "node:assert/strict";
import { handleChat, type ChatEnv } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";
import { advancedAnswer } from "../server/chat/sympyCheck.ts";
import katex from "katex";

const env:ChatEnv = {mode:"live",now:Date.now,premium:async()=>true,quota:createQuota(),
  freeDaily:10,premiumDaily:50,windowLimit:40,windowMs:60000,complete:async()=>"model"};
async function chat(content:string,mode="solve") {
  const body = {license:"fixture",mode,messages:[{role:"user",content}],language:"vi"};
  const response = await handleChat(new Request("http://localhost/api/chat",{method:"POST",body:JSON.stringify(body)}),env);
  assert.equal(response.status,200);
  return (await response.json()).reply as string;
}
const cases = [
 ["Giải phương trình x^5-x-1=0","1.167303978"],
 ["x^4-5x^2+4=0","phân biệt 4"],
 ["x^8+1=0","Không có nghiệm thực"],
 ["x^3-8x-8=0","phân biệt 3"],
 ["x^3-8x-16=0","phân biệt 1"],
 ["(x-2)^3=0","phân biệt 1"],
 ["Giải hệ x^2+y^2=25;xy=12","-4"],
 ["x²+y²=25\nx+y=7","7 - x"],
 ["Chứng minh x^4+1≥2x^2","bội chẵn"],
 ["Chứng minh x^2+y^2>=2xy","Hoàn thành bình phương"],
 ["Chứng minh (x+y)^3=x^3+y^3","Phản ví dụ"],
 ["prove (x+y)^2=x^2+2xy+y^2","coefficients vanish"],
 ["prove x^4>0","fails on"],
 ["√(x+1)=x-1","thỏa phương trình gốc"]
] as const;
for(const [input,expected] of cases){
  const answer=await chat(input);
  assert.ok(answer.includes(expected),input+" => "+answer);
  for(const match of answer.matchAll(/\$([^$]+)\$/g)) katex.renderToString(match[1]!,{throwOnError:true});
}
assert.doesNotMatch(await chat("x^5-x-1=0","hint"),/1\.167/);
for(const s of ["x^5=0 if x>1","x^99=1","x^3=1/0","x^3=1.2","x^3=1; y=4; x=3"])
  assert.equal(await advancedAnswer(s,false,false),undefined);
console.log("Advanced chat OK",cases.length);
