import {frac,fPlain,fadd,fsub,fmul,fdiv,fcmp,type Frac} from "./symbolicCore.ts";
type Fact={x:Frac,steps:string[]};
type Rule=[string,string[],string,(...xs:Frac[])=>Frac];
const n=(x:number)=>frac(x);
const rules:Rule[]=[
 ["d",["a","b","k"],"d = (uₖ−u₁)/(k−1)",(a,b,k)=>fdiv(fsub(b,a),fsub(k,n(1)))],
 ["b",["a","k","d"],"uₖ = u₁ + (k−1)d",(a,k,d)=>fadd(a,fmul(fsub(k,n(1)),d))],
 ["a",["b","k","d"],"u₁ = uₖ − (k−1)d",(b,k,d)=>fsub(b,fmul(fsub(k,n(1)),d))],
 ["a",["S","k","d"],"u₁ = Sₖ/k − (k−1)d/2",(S,k,d)=>fsub(fdiv(S,k),fdiv(fmul(fsub(k,n(1)),d),n(2)))],
 ["b",["S","k","d"],"uₖ = Sₖ/k + (k−1)d/2",(S,k,d)=>fadd(fdiv(S,k),fdiv(fmul(fsub(k,n(1)),d),n(2)))],
 ["a",["S","k","b"],"u₁ = 2Sₖ/k − uₖ",(S,k,b)=>fsub(fdiv(fmul(n(2),S),k),b)],
 ["b",["S","k","a"],"uₖ = 2Sₖ/k − u₁",(S,k,a)=>fsub(fdiv(fmul(n(2),S),k),a)],
 ["u",["a","m","d"],"uₘ = u₁ + (m−1)d",(a,m,d)=>fadd(a,fmul(fsub(m,n(1)),d))],
 ["u",["b","m","k","d"],"uₘ = uₖ + (m−k)d",(b,m,k,d)=>fadd(b,fmul(fsub(m,k),d))],
 ["sum",["a","u","m"],"Sₘ = m(u₁+uₘ)/2",(a,u,m)=>fdiv(fmul(m,fadd(a,u)),n(2))],
 ["sum",["a","d","m"],"Sₘ = m[2u₁+(m−1)d]/2",(a,d,m)=>fdiv(fmul(m,fadd(fmul(n(2),a),fmul(fsub(m,n(1)),d))),n(2))],
 ["sum",["a","d","m"],"Cộng lần lượt các số hạng",(a,d,m)=>{
 if(m.n>500)throw Error();
 let s=n(0),x=a;for(let i=0;i<m.n;i++){s=fadd(s,x);x=fadd(x,d)}return s
 }],
 ["u",["a","d","m"],"Dùng truy hồi uᵢ₊₁ = uᵢ + d",(a,d,m)=>{
 if(m.n>500)throw Error();
 let x=a;for(let i=1;i<m.n;i++)x=fadd(x,d);return x
 }]
];
export function searchSequence(raw:string){
 if(raw.length>350||/\d{6,}|\d\s+\d/.test(raw))return;
 const t=raw.toLowerCase().trim().replace(/\$|[{}_\s]/g,"").replace(/[.?]$/,"").replace(/−/g,"-");
 const m=t.match(/^(?:cho)?cấpsốcộng(?:\(un\))?(?:có|biết)?([us]\d+=-?\d+)(?:,|và|;)(?:côngsai)?(d|[us]\d+)=(-?\d+)[.,;]?(?:hãy)?(?:tính|tìm|xácđịnh)(?:giátrịcủa)?([us])([1-9]\d*)(?:[.,;](?:đápsố|kếtquả)(?:là|=)(-?\d+)(?:\/([1-9]\d*))?)?$/);
 if(!m)return;
 const facts=new Map<string,Fact>(),wanted=m[4]==="u"?"u":"sum";
 const input=[[m[1]!.split("=")[0]!,Number(m[1]!.split("=")[1])],[m[2]!,Number(m[3])]] as const;
 facts.set("m",{x:n(Number(m[5])),steps:[]});
 for(const [name,v] of input){
 const i=Number(name.slice(1));
 if(name!=="d"&&i<1)return;
 const key=name==="d"?"d":name==="u1"?"a":name.startsWith("s")?"S":"b";
 if(facts.has(key))return;
 if(key==="S"||key==="b"){
 if(facts.has("k")&&facts.get("k")!.x.n!==i)return;
 facts.set("k",{x:n(i),steps:[]});
 }
 facts.set(key,{x:n(v),steps:[]});
 }
 const plans:Fact[]=[],used=new Set<number>();
 for(let round=0;round<rules.length;round++){
 let changed=false;
 for(const [i,[key,needs,why,apply]] of rules.entries()){
 if(used.has(i)||!needs.every(k=>facts.has(k)))continue;
 used.add(i);
 const args=needs.map(k=>facts.get(k)!);
 let x:Frac;
 try{x=apply(...args.map(a=>a.x))}catch{continue}
 const fact={x,steps:[...new Set(args.flatMap(a=>a.steps)),why+" = "+fPlain(x)]};
 if(key===wanted)plans.push(fact);
 if(facts.has(key)){if(fcmp(facts.get(key)!.x,x))return}
 else{facts.set(key,fact);changed=true}
 }
 if(!changed)break;
 }
 if(plans.length<2)return;
 const best=plans.sort((a,b)=>a.steps.length-b.steps.length)[0]!;
 const status=m[6]?(fcmp(best.x,frac(Number(m[6]),Number(m[7]??1)))?"Đáp số đã cho sai. ":"Đáp số đã cho đúng. "):"";
 const hint="Tìm công sai hoặc số hạng đầu còn thiếu rồi đối chiếu theo hai cách.";
 return {hint,full:[...best.steps,"Kiểm tra bằng "+plans[1]!.steps.at(-1)+".",status+"Kết quả = "+fPlain(best.x)].join("\n"),plans};
}

