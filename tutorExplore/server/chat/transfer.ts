import model from "./wordPlan.json" with {type:"json"};
import {frac,fPlain,parseExpr,polyCoeffs,pEval,diff,fdiv,fmul,fsub,fadd,fcmp,type Frac} from "./symbolicCore.ts";

export function predictGoal(raw:string){
 const {v,E,R,O}=model;
 const words=raw.toLowerCase().replace(/y\s*=\s*[x0-9²^+()\-/]+/g," ").replace(/\$[^$]+\$/g,x=>x.includes('lim')?' lim ':x.includes('log')?' log ': ' ').match(/[a-zà-ỹ]+/gu)??[];
 const ids=words.map(w=>v.indexOf(w)).filter(i=>i>2);
 if(!ids.length)return "";
 let h=R.map(()=>0);
 for(const i of [1,...ids,2])h=E[i]!.map((b,j)=>Math.tanh(h.reduce((s,x,k)=>s+x*R[k]![j]!,b)));
 return v.map((w,j)=>({w,s:w.startsWith("@")?h.reduce((a,x,k)=>a+x*O[k]![j]!,0):-Infinity})).sort((a,b)=>b.s-a.s)[0]!.w.slice(1);
}
type Task={goal:string,data:string[],source:string};
const patterns:Record<string,RegExp>={
 radius:/^(?:đườngtròn|mặtcầu)(x\^2\+y\^2(?:\+z\^2)?[+\-0-9xyz]*)=0cóbánkính(?:bằng)?$/,
 distance:/^khoảngcáchtừ[a-z]\((-?\d+);(-?\d+);(-?\d+)\)(?:đến|tới)mặtphẳng(?:\([a-z]\):)?([+\-0-9xyz]+)=0(?:bằng)?$/,
 limit:/^lim_\{xto(\+infty|-?\d+)\}frac\{([0-9x^+\-]+)\}\{([0-9x^+\-]+)\}$/,
 horizontal:/^tiệmcậnngang(?:của)?(?:đồthị)?y=frac\{([0-9x+\-]+)\}\{([0-9x+\-]+)\}(?:làybằng)?$/,
 vertical:/^tiệmcậnđứng(?:của)?(?:đồthị)?y=frac\{([0-9x+\-]+)\}\{([0-9x+\-]+)\}(?:làxbằng)?$/,
 log:/^(?:giátrịcủa)?log_\{(\d+)\}(\d+)(?:-log_\{\1\}(\d+))?(?:là)?$/,
 series:/^tổng(?:của)?cấpsốnhân(?:lùi)?vôhạncóu_1=(-?\d+)(?:và|,)q=(-?)frac\{(\d+)\}\{(\d+)\}(?:là)?$/,
 extreme:/^(?:hàmsố)?y=([x^0-9+\-]+)đạtcực(đại|tiểu)tạix(?:bằng)?$/,
 lineArea:/^diệntích(?:hìnhphẳng|miền)giớihạnbởiy=x\^2vày=(-?\d+)x(?:bằng)?$/,area:/^diệntích(?:hìnhphẳng|miền)giớihạnbởiy=x\^2vày=(\d+)(?:bằng)?$/,
 normal:/^(?:trongkhônggianoxyz,)?tìmmđểu=\(([m0-9;\-]+)\)vuônggócvớiv=\(([0-9;\-]+)\)$/,
 plane:/^mặtphẳngđiqua[a-z]\((-?\d+);(-?\d+);(-?\d+)\)vàcóvectơpháptuyếnn=\((-?\d+);(-?\d+);(-?\d+)\)cóphươngtrình([+\-0-9xyz]+)\+d=0\.giátrịcủadlà$/,
 triangle:/^tamgiácabccóab=(\d+),ac=(\d+),hata=(60|90|120)\^circ\.độdàibcbằng$/,
 cos:/^(?:sốnghiệmcủaphươngtrình|đếmnghiệm)cosx=(-?1|0)trênđoạn\[0;(\d*)pi\](?:là)?$/,
 union:/^lớpcó(\d+)bạnthíchtiếnganh,(\d+)bạnthíchtinhọc,trongđó(\d+)bạnthíchcảhai\.mỗibạnthíchítnhấtmộttronghai\.lớpcóbaonhiêubạn$/
};
export function interpret(raw:string,learn=true):Task|undefined{
 if(raw.length>350||/\d\s+\d/.test(raw)||/\d{7,}|\$\s*\$\d/.test(raw))return;
 const source=raw.toLowerCase().normalize("NFC").replace(/²/g,"^2").replace(/³/g,"^3").replace(/−/g,"-").replace(/\$|\\limits|\\vec\b/g,"").replace(/\\dfrac/g,"frac").replace(/\\|\s/g,"").replace(/[.?]$/,"").replace(/^(?:hãy)?(?:tính|xácđịnh|chobiết|hãy)(?:giúp(?:mình|tôi))?/,"");
 const goal=learn?predictGoal(raw):"";
 for(const k of new Set([goal,...Object.keys(patterns)])){
 const result=patterns[k]?.exec(source);
 if(result)return {goal:k,data:result.slice(1),source};
 }
 // Free phrasing: the neural prediction selects a slot schema. Reject incompatible goals.
 if(/không|ngoài|trừ|thay|nếu|vớix|chứngminh|[<>≤≥]/.test(source))return;
 if(goal==="area"&&source.includes("diệntích")){
 if(/y=\d+[a-uw-z](?!à|ằng|ới)/.test(source)||/y=\d+x|y=x\^2x/.test(source))return; const eq=source.match(/y=(?:x\^2|\d+)/g);
 if(eq?.length===2&&eq.includes("y=x^2")&&eq.some(x=>/^y=\d+$/.test(x))&&/^[a-zà-ỹ,.:]+$/u.test(source.replace(/y=(?:x\^2|\d+)/g,""))&&!/thểtích|chuvi|tiếptuyến|khoảngcách|trục/.test(source))
 return {goal,source,data:[eq.find(x=>x!=="y=x^2")!.slice(2)]};
 }
 if((goal==="horizontal"||goal==="vertical")&&source.includes(goal==="horizontal"?"tiệmcậnngang":"tiệmcậnđứng")&&!source.includes(goal==="vertical"?"ngang":"đứng")){
 const pair=source.match(/y=(?:frac\{([0-9x+\-]+)\}\{([0-9x+\-]+)\}|\(([0-9x+\-]+)\)\/\(([0-9x+\-]+)\))/);
 if(pair&&/^[a-zà-ỹ,.:]+$/u.test(source.replace(pair[0],""))&&!/sốtiệm|baonhiêu|đếm|giaođiểm|khoảngcách/.test(source))
 return {goal,source,data:[pair[1]??pair[3]!,pair[2]??pair[4]!]};
 }
}
const ans=(hint:string,v:Frac)=>({hint,full:hint+"\nKết quả = "+fPlain(v)});
function linear(s:string){
 const m=s.match(/^([+-]?\d*x)?([+-]?\d*y)?([+-]?\d*z)?([+-]\d+)?$/);
 if(!m||/[xyz]\d/.test(s))return;
 return m.slice(1).map(x=>!x?0:/^[+-]?[xyz]$/.test(x)?(x[0]==="-"?-1:1):Number(x.replace(/[xyz]/,"")));
}
const dot=(x:number[],y:number[])=>x.reduce((s,a,i)=>s+a*y[i]!,0);
const poly=(s:string)=>{if(!/^[+-]?(?:\d*x(?:\^[123])?|\d+)(?:[+-](?:\d*x(?:\^[123])?|\d+))*$/.test(s))return;return polyCoeffs(parseExpr(s))};

// A proposed value cannot overrule two independent exact constructions.
export function reconcile(proposal:Frac|undefined,methods:(()=>Frac)[],verify:(x:Frac)=>boolean){
 const candidates=methods.map(f=>f());
 if(candidates.length<2||!candidates.every(x=>!fcmp(x,candidates[0]!)&&verify(x)))return;
 return {value:candidates[0]!,repaired:!!proposal&&!!fcmp(proposal,candidates[0]!)};
}
export function runTask(task:Task,proposal?:Frac){
 const {goal:g,data:d,source:s}=task;
 const a=Number(d[0]),b=Number(d[1]),c=Number(d[2]);
 if(g==="union"&&c<=Math.min(a,b))return ans("Cộng hai nhóm rồi trừ phần được đếm hai lần.",frac(a+b-c));
 if(g==="cos"){
 const n=Number(d[1]||1);
 if(a===-1&&n===0)return;
 return ans("Các nghiệm cos x = ±1 là bội chẵn hoặc lẻ của π. Với cos x = 0, lấy các bội lẻ của π/2.",frac(a===0?n:a===1?Math.floor(n/2)+1:Math.ceil(n/2)));
 }
 if(g==="triangle"&&a>0&&b>0){
 const v=a*a+b*b-a*b*(c===60?1:c===90?0:-1);
 if(Number.isInteger(Math.sqrt(v)))return ans("Định lý cosin cho BC² = AB² + AC² − 2AB·AC·cos A = "+v+".",frac(Math.sqrt(v)));
 }
 if(g==="series"){
 const r=frac((d[1]==="-"?-1:1)*c,Number(d[3]));
 if(Math.abs(r.n)<r.d)return ans("Vì |q| < 1, tổng bằng u₁/(1−q).",fdiv(frac(a),fsub(frac(1),r)));
 }
 if(g==="log"&&a>1&&b>0){
 const z=Number(d[2]??1);if(!z)return;
 const k=Math.round(Math.log(b/z)/Math.log(a));
 if((k>=0?z*a**k===b:b*a**(-k)===z))return ans("Kiểm tra bằng lũy thừa, "+a+"^("+k+") = "+b+"/"+z+".",frac(k));
 }
 if(g==="lineArea"&&a&&Math.abs(a)<10000)return ans("Hai giao điểm có hoành độ 0 và "+a+". Tích phân độ chênh tuyệt đối cho |a|³/6.",frac(Math.abs(a)**3,6)); if(g==="area"&&a>0&&Number.isInteger(Math.sqrt(a))){
 const h=Math.sqrt(a);
 const r=reconcile(proposal,[()=>frac(4*a*h,3),()=>fmul(frac(2),fsub(frac(a*h),frac(h**3,3)))],x=>x.n>=0&&3*x.n===4*h**3*x.d);
 if(r)return ans((r.repaired?"Đã sửa đáp số sau khi kiểm tra hai cách. ":"")+"Giao điểm x = ±"+h+". Tính 2∫₀ʰ(h²−x²)dx, đối chiếu với 2/3 diện tích hình chữ nhật bao.",r.value);
 }
 if(g==="extreme"){
 const x=poly(d[0]!);if(x?.length!==4||x[2]!.n!==0)return;
 const v=Math.sqrt(-x[1]!.n/(3*x[3]!.n));
 if(v>0&&Number.isInteger(v))return ans("Giải y′ = 0, chọn nghiệm có dấu y″ phù hợp.",frac((d[1]==="đại"?-1:1)*Math.sign(x[3]!.n)*v));
 }
 if(g==="normal"){
 const u=d[0]!.split(";"),v=d[1]!.split(";").map(Number),j=u.indexOf("m");
 if(u.length!==3||v.length!==3||!v[j]||u.lastIndexOf("m")!==j||!v.every(Number.isInteger)||!u.every(x=>/^(m|-?\d+)$/.test(x)))return;
 return ans("Đặt tích vô hướng bằng 0 rồi giải phương trình bậc nhất.",frac(-dot(u.map(t=>t==="m"?0:Number(t)),v),v[j]!));
 }
 if(g==="radius"||g==="plane"||g==="distance"){
 const sphere=s.startsWith("mặtcầu");
 if(g==="radius"&&(sphere!==d[0]!.includes("z^2")||!sphere&&d[0]!.includes("z")))return;
 const input=g==="radius"?d[0]!.replace(/^x\^2\+y\^2(?:\+z\^2)?/,""):d[g==="plane"?6:3]!;
 const l=linear(input);if(!l)return;
 const u=l.slice(0,3),norm=dot(u,u),h=l[3]!;
 if(g==="radius"){
 const four=norm-4*h;
 if(four>0&&Number.isInteger(Math.sqrt(four)))return ans("Hoàn thành bình phương, 4R² = "+four+".",frac(Math.sqrt(four),2));
 }
 if(!norm)return;
 const t=dot(u,[a,b,c]);
 if(g==="plane"&&!h&&u.every((x,i)=>x===Number(d[i+3])))return ans("Thế tọa độ điểm vào phương trình mặt phẳng.",frac(-t));
 if(g==="distance"&&Number.isInteger(Math.sqrt(norm)))return ans("Chia |"+(t+h)+"| cho độ dài pháp tuyến √"+norm+".",frac(Math.abs(t+h),Math.sqrt(norm)));
 }
 if(["limit","horizontal","vertical"].includes(g)){
 const offset=g==="limit"?1:0;
 const x=poly(d[offset]!),y=poly(d[offset+1]!);
 if(!x||!y||!y.at(-1)?.n)return;
 if(g==="vertical"){
 if(y.length!==2||x.length>2)return;
 const root=fdiv(fmul(frac(-1),y[0]!),y[1]!);
 if(pEval(x,root).n)return ans("Cho mẫu bằng 0 rồi kiểm tra tử khác 0.",root);
 return;
 }
 if(g==="horizontal"||d[0]==="+infty"){
 if(x.length<=y.length)return ans("Chia tử và mẫu cho lũy thừa cao nhất của mẫu.",x.length<y.length?frac(0):fdiv(x.at(-1)!,y.at(-1)!));
 return;
 }
 const point=frac(a),den=pEval(y,point);
 if(den.n)return ans("Mẫu khác 0 nên thế trực tiếp.",fdiv(pEval(x,point),den));
 if(pEval(x,point).n||x.length!==3||y.length!==2)return;
 const derivative=polyCoeffs(diff(parseExpr(d[1]!)))!;
 const r=reconcile(proposal,[()=>fdiv(pEval(derivative,point),y[1]!),()=>fdiv(fadd(x[1]!,fmul(frac(2*a),x[2]!)),y[1]!)],v=>{
 const t=frac(a+1);
 return !fcmp(pEval(x,t),fmul(pEval(y,t),fadd(v,fdiv(x[2]!,y[1]!))));
 });
 if(r)return ans((r.repaired?"Đã sửa đáp số sau khi kiểm tra hai cách. ":"")+"Tử và mẫu cùng triệt tiêu. Khử nhân tử (x−("+a+")) khi x khác "+a+", kiểm tra bằng tỉ số đạo hàm.",r.value);
 }
}
export function transfer(raw:string){
 try{
 const check=raw.match(/^(.+?)[.,;]\s*đáp số(?: là| *=) *(-?\d{1,6})(?:\/([1-9]\d{0,5}))?[.?]?$/i);
 const task=interpret(check?.[1]??raw);
 if(task&&!check)return runTask(task);
 if(task&&check&&(task.goal==="area"||task.goal==="limit"&&task.data[0]!=="+infty"))return runTask(task,frac(Number(check[2]),Number(check[3]??1)));
 }catch{return}
}



