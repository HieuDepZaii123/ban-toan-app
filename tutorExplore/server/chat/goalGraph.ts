import {frac,fPlain,fmul,fsub,fdiv,fpowInt,type Frac} from "./symbolicCore.ts";
import {certify,type Facts,type Evidence} from "./certify.ts";
import {suggest} from "./mathDecoder.ts";

export function parseTask(text:string):Facts|null{
 const s=text.normalize("NFC").toLowerCase().replaceAll("²","^2").replaceAll("−","-").replace(/\s+/g," ").trim().replace(/[.?]$/,"");
 const normalized=s
 .replace(/^(?:tổng|hiệu|tích) (?:của )?hai số /,m=>m.split(" ")[0]+" ")
 .replace(/chênh lệch/,"hiệu")
 .replace(/ (?:là|bằng) bao nhiêu$/,"")
 .replace(/^(?:biết |cho )?(tổng|hiệu|tích) và (tổng|hiệu|tích) lần lượt là (-?\d+) và (-?\d+), /,"$1 $3 và $2 $4. ")
 .replace(/^(?:a pair of numbers|two numbers) (?:adds|add) (?:up )?to (-?\d+)\. one is (\d+) more than the other\. /,"sum $1 and difference $2. ")
 .replace(/larger one$/,"larger number")
 .replace(/^(?:find|what is) the (sum of (?:the )?(?:squares|cubes|fourth powers)|population variance) of two numbers with (.+)$/,"$2. find $1")
;
 const parts=normalized.split(/[.;]\s*/);
 if(parts.length!==2)return null;
 const [given="",ask=""]=parts;
 const target=ask.replace(/^nếu rút đều một số thì xác suất rút trúng số lớn hơn là mấy$/,"xác suất chọn được số lớn hơn khi chọn đều một trong hai số").replace(/^(?:hãy |please )?/,"").replace(/^(?:tìm|tính|compute|find|determine|what is) /,"").replace(/^(?:the |their )/,"");
 const goals=[
 ["p2",/^(?:tổng (?:hai |các )?bình phương|sum of (?:their |the )?squares)$/],
 ["p3",/^(?:tổng (?:hai |các )?lập phương|sum of (?:their |the )?cubes)$/],
 ["p4",/^(?:tổng (?:các )?lũy thừa bậc (?:4|bốn)(?: là bao nhiêu)?|sum of (?:their |the )?fourth powers)$/],
 ["variance",/^(?:phương sai tổng thể|population variance)$/],
 ["larger",/^(?:số lớn hơn|larger (?:number|root)|which number is larger|nghiệm lớn hơn)$/],
 ["chance",/^(?:xác suất chọn được số lớn hơn khi chọn đều một trong hai số|probability of drawing the larger number uniformly from the two)$/]
 ] as const;
 const goal=goals.find(([,r])=>r.test(target))?.[0];
 if(!goal)return null;
 const eq=given.replace(/\s/g,"").match(/^(?:chohainghiệmcủa|(?:the)?rootsof|chophươngtrình)([xt])\^2([+-]\d{1,3})\1([+-]\d{1,4})=0(?:arereal)?$/);
 if(eq)return {source:"equation",a:Number(eq[2]),b:Number(eq[3]),goal};
 const explicit=given.match(/^(?:a quadratic has roots|the two numbers are|hai số là) (-?\d{1,3}) (?:and|và) (-?\d{1,3})$/);
 if(explicit)return {source:"pair",a:Number(explicit[1])+Number(explicit[2]),b:Math.abs(Number(explicit[1])-Number(explicit[2])),goal};
 const desc=given.replace(/^(?:cho )?(?:hai số(?: thực)?|two (?:real )?numbers) (?:có |have )?/,"");
 const terms=desc.split(/,\s*| và | and /);
 if(terms.length!==2)return null;
 const known=new Map<string,number>();
 for(const term of terms){
  const m=term.match(/^(tổng|hiệu|tích|sum|difference|product|differ by|add up to)(?: là| bằng| is| of)? (-?\d{1,4})$/);
  if(!m)return null;
  known.set(/tổng|sum|add/.test(m[1]!)?"S":/tích|product/.test(m[1]!)?"P":"gap",Number(m[2]));
 }
 if(!known.has("S")||known.size!==2)return null;
 return {source:known.has("P")?"product":"pair",a:known.get("S")!,b:(known.get("P")??known.get("gap"))!,goal};
}

type State=Map<string,Frac>;
type Rule={op:string,key:string,needs:string[],formula:string,run:(s:State)=>Frac};
const F=frac;
function graph(f:Facts){
 const rules:Rule[]=[];
 function add(op:string,key:string,needs:string[],formula:string,run:(s:State)=>Frac){rules.push({op,key,needs,formula,run})}
 add(f.source==="equation"?"vieta":"read","S",[],"S = x+y",()=>F(f.source==="equation"?-f.a:f.a));
 if(f.source==="pair")add("gap","D",[],"D = (x−y)²",()=>F(f.b*f.b));
 else add("product","P",[],"P = xy",()=>F(f.b));
 add("discriminant","D",["S","P"],"D = S²−4P",s=>fsub(fpowInt(s.get("S")!,2),fmul(F(4),s.get("P")!)));
 add("recover","P",["S","D"],"P = (S²−D)/4",s=>fdiv(fsub(fpowInt(s.get("S")!,2),s.get("D")!),F(4)));
 add("squares","p2",["S","P"],"p₂ = x²+y² = S²−2P",s=>fsub(fpowInt(s.get("S")!,2),fmul(F(2),s.get("P")!)));
 add("cubes","p3",["S","P","p2"],"p₃ = x³+y³ = S·p₂−P·S",s=>fmul(s.get("S")!,fsub(s.get("p2")!,s.get("P")!)));
 add("fourth","p4",["p2","P"],"p₄ = x⁴+y⁴ = p₂²−2P²",s=>fsub(fpowInt(s.get("p2")!,2),fmul(F(2),fpowInt(s.get("P")!,2))));
 add("moments","variance",["S","p2"],"Var = p₂/2−(S/2)²",s=>fsub(fdiv(s.get("p2")!,F(2)),fpowInt(fdiv(s.get("S")!,F(2)),2)));
 add("variance","variance",["D"],"Var = (x−y)²/4",s=>fdiv(s.get("D")!,F(4)));
 add("larger","larger",["S","D"],"max(x,y) = (S+√D)/2",s=>F(s.get("S")!.n+Math.sqrt(s.get("D")!.n),2));
 add("uniform","chance",["D"],"D > 0 ⇒ P(max)",()=>F(1,2));
 return rules;
}

export function solveGoal(q:string,en=false,useModel=true){
 if(q.length>350)return null;
 const f=parseTask(q);
 if(!f)return null;
 const delta=f.source==="pair"?f.b*f.b:f.a*f.a-4*f.b;
 if(delta<0||f.source==="pair"&&f.b<0||delta===0&&["larger","chance"].includes(f.goal))return null;
 const proposal=useModel?suggest(q):[];
 const rules=graph(f),needed=new Set([f.goal]);
 for(let k=0;k<rules.length;k++)for(const r of rules)if(needed.has(r.key))r.needs.forEach(key=>needed.add(key));
 const queue=[{state:new Map<string,Frac>(),trail:[] as Rule[],proof:[] as Evidence[]}];
 const visited=new Set<string>();
 while(queue.length){
  const {state,trail,proof}=queue.shift()!;
  if(state.has(f.goal)){
   if(!certify(f,proof))continue;
   const value=fPlain(state.get(f.goal)!);
   const hint=f.source==="equation"?(en?"Use Vieta to obtain the sum and product of the two roots.":"Dùng Viète để tìm tổng và tích hai nghiệm."):(en?"Let S be the sum, P the product and D the squared difference.":"Đặt S là tổng, P là tích và D là bình phương hiệu.");
   const intro=f.goal==="chance"?(en?"Exactly one of two distinct, equally likely outcomes is larger.":"Trong hai kết quả đồng khả năng và khác nhau, đúng một kết quả lớn hơn."):(en?"Check the real domain.":"Kiểm tra điều kiện thực.");
   const lines=trail.map(r=>r.formula+" = "+fPlain(state.get(r.key)!));
   const check=en?"Checked using x = (S+√D)/2 and y = (S−√D)/2.":"Đối chiếu với x = (S+√D)/2 và y = (S−√D)/2.";
   return {task:"goal",hint,value,full:[hint,intro,"D = (x−y)² = S²−4P = "+delta+" ≥ 0.",...lines,check,(en?"Result":"Kết quả")+" = "+value].join("\n"),prediction:proposal.join(" "),plan:trail.map(r=>r.op),proof,f};
  }
  const id=[...state.keys()].sort().join(",");
  if(visited.has(id))continue;
  visited.add(id);
  const preferred=proposal[trail.length];
  const options=rules.filter(r=>needed.has(r.key)&&!state.has(r.key)&&r.needs.every(k=>state.has(k)));
  options.sort((a,b)=>Number(b.op===preferred)-Number(a.op===preferred));
  for(const r of options){
   try{
    const v=r.run(state);
    const child={state:new Map(state).set(r.key,v),trail:[...trail,r],proof:[...proof,{key:r.key,...v}]};
    if(preferred===r.op && trail.every((step,j)=>step.op===proposal[j]))queue.unshift(child);
    else queue.push(child);
   }catch(e){if(!(e instanceof RangeError))throw e}
  }
 }
 return null;
}


