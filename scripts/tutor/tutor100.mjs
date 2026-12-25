import {readFileSync,writeFileSync} from 'node:fs';
import {tutorMath} from '../../server/chat/tutorMath.ts';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const extra=process.argv.includes("--transfer");
const data=readFileSync(new URL(extra?'./transfer40.json':'./tutor100.json',import.meta.url),'utf8');
const bank=JSON.parse(data), hash=createHash('sha256').update(data).digest('hex');
assert.equal(new Set(bank.map(p=>p.q)).size,extra?40:100);
for(let i=1;i<=4;i++)assert.equal(bank.filter(p=>p.level===i).length,extra?10:25);
const answers=bank.map(({q})=>tutorMath([{role:'user',content:q}],'vi','solve','ask').fallback);
function normalize(s){return s.replace(/\\(?:d?frac)\{(-?\d+)\}\{(-?\d+)\}/g,'$1/$2').replace(/[$]/g,'').replaceAll('−','-').replace(/\.$/,'').replace(/(\d)\.(\d)/g,'$1,$2').trim()}
function equivalent(x,y){
 const read=s=>{
   const m=/^(-?\d+)(?:,(\d+)|\/(\d+))?(.*)$/.exec(s);
   if(!m)return;
   return [BigInt(m[1]+(m[2]||'')),BigInt(m[3]||10**(m[2]?.length||0)),m[4]];
 };
 const a=read(x),b=read(y);
 return a&&b&&a[1]>0n&&b[1]>0n&&a[2]===b[2]&&a[0]*b[1]===b[0]*a[1];
}
const rows=bank.map((p,i)=>{
 const reply=answers[i];
 const got=normalize(reply.match(/(?:Đáp số|Answer):\s*([^\n]+)/)?.[1]??reply.match(/\$x = ([^$]+)\$/)?.[1]??'');
 return {...p,id:i+1,reply,got,status:!reply?'trống':equivalent(got,p.key)?'đúng':'xem lại'};
});
console.log(hash);
for(let i=1;i<=4;i++)console.log(i,rows.filter(r=>r.level===i&&r.status==='đúng').length);
for(const r of rows)if(r.status==='xem lại')console.log(r.id,r.reply);
writeFileSync(process.argv[2],JSON.stringify({hash,rows},null,2));
