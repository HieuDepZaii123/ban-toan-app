import {readFileSync,writeFileSync} from 'node:fs'
import {gradePractice} from '../../src/grades/practiceBank.ts'
import {tokens} from '../../src/chat/features.ts'
const path = s=>new URL('../../src/chat/'+s,import.meta.url)
const base=JSON.parse(readFileSync(path('localWeights.json')))
const topics=[
 /phân số|quy đồng/,/đạo hàm|tiếp tuyến/,/xác suất|biến cố/,/bậc hai|biệt thức/,/lãi kép|lãi suất/,/vận tốc|quãng đường/,/đường tròn|hình tròn/,/tích phân|nguyên hàm|\\int/,
 /cấp số cộng|công sai/,/cấp số nhân|công bội/,/vectơ|vô hướng|\\vec|pháp tuyến/,/logarit|\\log|phương trình mũ/,/trung bình cộng|phương sai|trung vị|tứ phân vị|độ lệch chuẩn/]
const groups=[[0,1,3,7,11],[5,6,10],[2,4,8,9,12]]
const more=['cấp số cộng|công sai|arithmetic progression','cấp số nhân|công bội|geometric progression','vectơ|tích vô hướng|vector|pháp tuyến','logarit|log|phương trình mũ|logarithm','trung vị|phương sai|tứ phân vị|median']
const samples=more.flatMap((s,i)=>s.split('|').flatMap(w=>['','tìm ','tính ','giải thích '].map(p=>[tokens(p+w),i+8])))
for(const {prompt} of gradePractice){
 const labels=topics.flatMap((r,i)=>r.test(prompt.toLowerCase())?[i]:[])
 if(labels.length===1)samples.push([tokens(prompt),labels[0]])
}
// Replay high-margin features from the original bilingual model.
const replay=Object.entries(base.weights).filter(([,w])=>Math.max(...w)>1).map(([k,w])=>[[k],w.indexOf(Math.max(...w))])
function tune(labels,gate){
 const table=Object.create(null)
 for(const [key,w] of Object.entries(base.weights))table[key]=gate?groups.map(g=>Math.max(...g.map(i=>w[i]??0))):labels.map(i=>w[i]??0)
 const dataset=[...samples,...replay].filter(([,y])=>gate||labels.includes(y))
 for(let epoch=0;epoch<28;epoch++)for(const [x,label] of dataset){
 const y=gate?groups.findIndex(g=>g.includes(label)):labels.indexOf(label)
 const vectors=x.map(k=>table[k]??=labels.map(()=>0))
 const logits=labels.map((_,i)=>vectors.reduce((a,w)=>a+w[i],0))
 const exp=logits.map(v=>Math.exp(v-Math.max(...logits))),z=exp.reduce((a,b)=>a+b)
 for(const v of vectors) exp.forEach((a,i)=>v[i]+=0.08*(Number(i===y)-a/z))
 }
 return table
}
const model={groups,gate:tune([0,1,2],true),experts:groups.map(g=>tune(g,false))}
writeFileSync(path('mathMoe.json'),JSON.stringify(model,(_,v)=>typeof v==='number'?+v.toFixed(6):v))
console.log({samples:samples.length,replay:replay.length,perTopic:topics.map((_,i)=>samples.filter(([,y])=>y===i).length)})