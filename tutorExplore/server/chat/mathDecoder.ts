import model from "./mathLanguage.json" with {type:"json"};
function mul(x:number[],w:number[][]){
 return w[0]!.map((_,j)=>x.reduce((v,z,i)=>v+z*w[i]![j]!,0));
}
export function suggest(q:string):string[]{
 const counts=model.vocab.map(()=>0 as number);
 for(const w of q.toLowerCase().normalize("NFC").match(/\p{L}+/gu)??[]){
  const i=model.vocab.indexOf(w);
  if(i>=0)counts[i]=counts[i]!+1;
 }
 const norm=Math.hypot(...counts);
 if(!norm)return [];
 const context=mul(counts.map(c=>c/norm),model.E);
 let h=context.map(()=>0 as number),prev=model.labels.length;
 const plan:string[]=[];
 for(let j=0;j<6;j++){
  h=mul(h,model.R).map((v,i)=>Math.tanh(v+context[i]!+model.A[prev]![i]!));
  const logits=mul(h,model.W);
  prev=logits.indexOf(Math.max(...logits));
  const op=model.labels[prev]!;
  if(op==="end")return plan;
  plan.push(op);
 }
 return [];
}
