import {gradePractice} from "../../src/grades/practiceBank.ts";
import {tutorMath} from "../../server/chat/tutorMath.ts";
import {writeFileSync} from "node:fs";
const rows=gradePractice.map(({id,grade,prompt,choices,answer})=>{
 const reply=tutorMath([{role:"user",content:prompt}],"vi","solve","ask").fallback;
 return {id,grade,prompt,expected:choices[answer],reply};
});
writeFileSync(process.argv[2],JSON.stringify(rows,null,2));
console.log(rows.length,rows.filter(x=>x.reply).length);
