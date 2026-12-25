import {budget,inspectChain,operators,route,tips} from "./mathRoute.ts"
import {numericLine,suspectSteps} from "./checkDraft.ts"

export async function reasonLocal(question:string,en:boolean,mode:string,
 call:(system:string,user:string,limit:number)=>Promise<string>){
 const limit=budget(question,mode)
 const topic=route(question.split(/\s+A\.\s+/)[0]!).topic
 const instruction=mode==="hint"?"Give one hint only. Do not reveal the answer.":mode==="check"?"Check the first invalid step and explain it.":"Give a concise derivation then one final answer. For multiple choice end with the option letter. Verify by substitution or a second method. Check units and domain."
 const system=(en?"Answer in English. ":"Trả lời bằng tiếng Việt. ")+instruction+
   "\nPossible method if relevant: "+(tips[topic]?.[en?1:0]??"Check assumptions.")+
   "\nDetected notation: "+[...new Set(operators(question))].slice(0,12).join(" ")
 let feedback=""
 for(let i=0;i<2;i++){
   const draft=(await call(system+feedback,question,limit)).trim()
   if(!draft)throw Error("empty")
   const seen=new Map<string,number>()
   for(const row of draft.split(/\n|(?<=[.!?])\s+/).map(r=>r.trim().replace(/^\d+[.)]\s*/,""))){
     if(row.length<15)continue
     seen.set(row,(seen.get(row)??0)+1)
   }
   if([...seen.values()].some(n=>n>=3)){
     if(i)return en?"Repetition prevented a reliable conclusion.":"Bản nháp lặp lại, chưa thể kết luận."
     feedback="\nDo not repeat lines. Use at most four sentences and finish the answer."
     continue
   }
   const errors=suspectSteps(draft,question)
   for(const line of draft.split("\n")){
     if(/^-\s/.test(line.trim()))continue
     const c=inspectChain(numericLine(line))
     if(c&&!c.ok) errors.push(c.pair)
   }
   if(!errors.length)return (en?"Unverified local AI draft":"Bản nháp AI trên máy, chưa kiểm chứng")+"\n"+draft
   feedback="\nRecalculate from scratch. Avoid the false equality "+errors[0]!.slice(0,100)
   if(i===1)return (en?"Conflicting calculation after retry. Recheck ":"Sau khi tính lại vẫn có mâu thuẫn. Kiểm tra ")+errors[0]
 }
 throw Error("retry")
}
