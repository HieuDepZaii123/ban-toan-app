import { readFileSync } from "node:fs";
import { tutorMath } from "../../server/chat/tutorMath.ts";
const problems = readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/).map(s=>JSON.parse(s));
let total=0,correct=0,blank=0,review=0;
const seen=new Set();
for(const {answer} of problems) for(const [,expr,key] of answer.matchAll(/<<([0-9+*/(). -]+)=(-?\d+)>>/g)){
 if(seen.has(expr)) continue;
 seen.add(expr);
 const reply=tutorMath([{role:"user",content:expr}],"en","solve","ask").fallback;
 total++;
 if(!reply){blank++;continue;}
 const value=reply.match(/Answer:\s*\$?(-?\d+)\$?\.?\s*$/i)?.[1];
 if(!value){review++;continue;}
 if(Number(value)===Number(key)) correct++;
}
console.log({total,correct,blank,review,mismatch:total-correct-blank-review});
