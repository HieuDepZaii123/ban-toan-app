import {readFileSync,writeFileSync} from 'node:fs';
import {tutorMath} from '../../server/chat/tutorMath.ts';
const data=readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).map(s=>JSON.parse(s));
const rows=data.map(({question,answer},i)=>{
 const reply=tutorMath([{role:'user',content:question}],'en','solve','ask').fallback;
 const predicted=reply?.match(/Answer:\s*\$?(-?[\d,]+(?:\.\d+)?)(?=\$|\s|$)/i)?.[1]?.replaceAll(',','');
 const expected=answer.split('#### ').pop().trim().replaceAll(',','');
 return {id:i+1,expected,predicted,reply,status:!reply?'blank':!predicted?'review':Number(predicted)===Number(expected)?'match':'wrong'};
});
console.log(Object.fromEntries(['blank','review','match','wrong'].map(k=>[k,rows.filter(r=>r.status===k).length])));
writeFileSync(process.argv[3],JSON.stringify(rows,null,2));
