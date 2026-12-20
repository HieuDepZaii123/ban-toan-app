import {discover} from "./discover.ts";
import {contextMath} from "./contextMath.ts";
import {solveGoal} from "./goalGraph.ts";
import {derive} from "./derive.ts";
import net from "./localPlans.json" with {type:"json"};
import {normalizeProblem} from "./semantic.ts";
import {expert} from "./experts.ts";
import {frac,fPlain,fadd,fmul,fcmp,fpowInt,fsub} from "./symbolicCore.ts";

export function predictSteps(q:string){
 const ids=(q.toLowerCase().match(/\p{L}+/gu)??[]).map(w=>net.keys.indexOf(w)).filter(i=>i>=0);
 if(!ids.length)return "";
 const h=net.P.map((_,j)=>ids.reduce((a,i)=>a+net.B[i]![j]!,0)/ids.length);
 const out:string[]=[];
 let prev=net.tokens.length;
 for(let k=0;k<4;k++){
  const logits=net.A[prev]!.map((b,j)=>b+h.reduce((a,x,i)=>a+x*net.P[i]![j]!,0));
  prev=logits.indexOf(Math.max(...logits));out.push(net.tokens[prev]!);
 }
 return out.join(" ");
}
function choose(n:number,k:number):number{
 if(k<0||k>n)return 0;
 let v=1;
 for(let i=1;i<=k;i++)v=v*(n-i+1)/i;
 return v;
}
export function solveLocal(raw:string,en=false){
 if(raw.length>350)return null;
 const solved=contextMath(raw,en)??discover(raw,en)??solveGoal(raw,en);
 if(solved)return solved;
 const original=normalizeProblem(raw);
 const s=original
 .replace(/trừ nhau được/,"hiệu")
 .replace(/cộng (?:chúng )?lại (?:được|bằng)/,"tổng")
 .replace(/(?:số lớn hơn số bé|số lớn hơn số nhỏ) (\d+) đơn vị/,"hiệu $1")
 .replace(/(tổng|hiệu) của hai số/,"$1")
 .replace(/add up to/,"sum")
 .replace(/(?:the )?larger exceeds (?:the )?smaller by/,"difference")
 .replace(/^một cặp số cộng lại được (-?\d+), trừ nhau được (\d+)\./,"tổng $1, hiệu $2.")
 .replace(/^minimize (.+) subject to (-?\d+) (?:≤|<=) x (?:≤|<=) (-?\d+)$/,"minimum of $1 on [$2,$3]")
 .replace(/^how many sets of three chairs in a row of (\d+) have no consecutive chairs$/,"choose three nonadjacent chairs in a row of $1 chairs")
 .replace(/^tìm phản ví dụ cho (.+) trên (?:r|ℝ)$/,"phản ví dụ: $1 với mọi x thực")
 .replace(/tổng (?:của )?hai số (là|bằng)/,"tổng $1")
 .replace(/số lớn hơn số nhỏ (\d+) đơn vị/,"hiệu $1")
 .replace(/^cho phương trình ([txz]\^2[^=]+)=0\. tính tổng (?:các )?lập phương (?:của )?hai nghiệm$/,"hai nghiệm của $1=0 là a,b. tính a^3+b^3")
 .replace(/^với (-?\d+) (?:≤|<=) x (?:≤|<=) (-?\d+), (?:giá trị thấp nhất|giá trị nhỏ nhất|gtnn) của (.+?)(?: là gì)?$/,"gtnn của $3 trên đoạn [$1,$2]");
 const t=s.replace(/\s/g,"");
 const say=(vi:string,eng:string)=>en?eng:vi;
 const prediction=predictSteps(original);
 const extra=derive(original,en,prediction.split(" ")[0]??"");
 if(extra)return {...extra,prediction};
 const result=(task:string,hint:string,full:string,value:string)=>({task,hint,full,value,prediction});
 if(/^(?:(?:kiểmtra|đúnghaysai|phảnvídụ|counterexample|prove|chứngminh):?)?(?:√\(x\^2\)|sqrt\(x\^2\))=x(?:vớimọix(?:thực|∈ℝ)|forallrealx|,?x∈ℝ)?$/.test(t)){
  const hint=say("Thử một số âm.","Try a negative number.");
  for(let x=-1;x>=-8;x--)if(Math.sqrt(x*x)!==x)return result("domain",hint,say("Sai trên ℝ. Phản ví dụ","False over ℝ. Counterexample")+" x = "+x+", √(x²) = "+Math.sqrt(x*x)+" ≠ "+x+". √(x²) = |x|. √(x²) = x ⇔ x ≥ 0.","false");
 }
 if(/^(?:(?:chứngminh|prove)(?:bấtđẳngthức)?nesbitt|(?:choa,b,cdương[,.]|forpositivea,b,c[,.])(?:chứngminh|prove)a\/\(b\+c\)\+b\/\(c\+a\)\+c\/\(a\+b\)(?:≥|>=)3\/2)$/.test(t)){
  const hint=say("Đặt S=a+b+c và viết a/(b+c)=S/(b+c)−1. Dùng Cauchy.","Set S=a+b+c and write a/(b+c)=S/(b+c)−1. Use Cauchy.");
  return result("positive",hint,say("Với a,b,c>0, cần chứng minh","For a,b,c>0, prove")+" a/(b+c)+b/(c+a)+c/(a+b) ≥ 3/2.\n"+hint+"\n"+say("Đặt","Let")+" u=b+c, v=c+a, w=a+b. u,v,w>0, u+v+w=2S.\n(2S)(1/u+1/v+1/w)−9 = (u−v)²/(uv)+(v−w)²/(vw)+(w−u)²/(wu) ≥ 0.\n∑ a/(b+c) = S(1/u+1/v+1/w)−3 ≥ 9/2−3 = 3/2.\n"+say("Dấu bằng","Equality")+" ⇔ u=v=w ⇔ a=b=c.","3/2");
 }
 if(/(?:\d[.,]\d|\d\/\d|%|≠|không phải|not the|nguyên dương|integer|positive(?! a,b,c[,.] prove)|negative|số phức|complex|maximum|lớn nhất)/.test(s.replace(/\[[+-]?\d+,[+-]?\d+\]/g,"")))return null;
 const nums=s.replace(/\^[23]/g,"").match(/-?\d+/g)?.map(Number)??[];
 if(nums.some(n=>Math.abs(n)>999))return null;
 const cube=(sum:number,p:number,step:string,why:string)=>{
  const r=expert("x³+y³ biết x+y="+sum+",xy="+p);
  if(!r||sum*sum<4*p)return null;
  const check=frac(sum**3+3*sum*(sum**2-4*p),4);
  if(fPlain(check)!==r.value)return null;
  return result(step,why,why+"\nS = "+sum+", P = "+p+".\nx³+y³ = S³−3SP = "+r.value+".\n"+say("Đối chiếu","Check")+" [S³+3S(S²−4P)]/4 = "+r.value+".",r.value);
 };
 const poly=t.match(/^(?:kiểmtra|chứngminh|prove|counterexample|phảnvídụ):?(\d{0,2})x\^2([+-]\d{1,3})x([+-]\d{1,3})(?:≥|>=)0(?:vớimọix(?:thực|∈ℝ)|forallrealx|,?x∈ℝ)$/);
 if(poly){
  const a=Number(poly[1]||1),b=Number(poly[2]),c=Number(poly[3]);
  if(!a)return null;
  const vertex=frac(-b,2*a),min=frac(4*a*c-b*b,4*a);
  const check=fadd(fmul(vertex,fadd(fmul(frac(a),vertex),frac(b))),frac(c));
  if(fcmp(check,min))return null;
  const hint=say("Hoàn thành bình phương và xét tại đỉnh.","Complete the square and test the vertex.");
  const proof="f(x) = "+a+"(x − ("+fPlain(vertex)+"))² + ("+fPlain(min)+"). ";
  return result("domain",hint,proof+(min.n<0?say("Phản ví dụ","Counterexample")+" f("+fPlain(vertex)+") = "+fPlain(min)+" < 0.":say("Do bình phương không âm, f(x) ≥ 0 trên ℝ.","Squares are nonnegative, so f(x) ≥ 0 on ℝ.")+(min.n===0?" f(x)=0 ⇔ x="+fPlain(vertex):" f(x)>0.")),String(min.n>=0));
 }
 // Cyclic Cauchy with unequal positive weights. Check column sums independently.
 const weighted=t.match(/^(?:choa,b,cdương[,.]chứngminh|forpositivea,b,c[,.]prove)a\^2\/\((\d{0,2})b\+(\d{0,2})c\)\+b\^2\/\((\d{0,2})c\+(\d{0,2})a\)\+c\^2\/\((\d{0,2})a\+(\d{0,2})b\)(?:≥|>=)\(a\+b\+c\)\/(\d{1,3})$/);
 if(weighted&&weighted.slice(1,7).some(Boolean)){
  const [p=0,q=0,r=0,h=0,i=0,j=0,k=0]=weighted.slice(1).map(x=>Number(x||1));
  if(Math.min(p,q,r,h,i,j,k)<=0)return null;
  const sum=p+q;
  if(p!==r||r!==i||q!==h||h!==j)return null;
  const hint=say("Dùng Cauchy cho ba mẫu số dương.","Use Cauchy with three positive denominators.");
  if(sum>k)return result("positive",hint,say("Phản ví dụ","Counterexample")+" a=b=c=1. "+ "3/"+sum+" < 3/"+k+".","false");
  if(h+i!==sum||p+j!==sum||q+r!==sum)return null;
  const proof="S=a+b+c>0, u="+p+"b+"+q+"c, v="+r+"c+"+h+"a, w="+i+"a+"+j+"b.\nu,v,w>0, u+v+w="+sum+"S.\n"+
   "a²/u+b²/v+c²/w ≥ (a+b+c)²/(u+v+w) = S/"+sum+(k>sum?" > S/"+k:"")+".\n";
  return result("positive",hint,hint+"\n"+proof+(k===sum?say("Dấu bằng khi và chỉ khi ","Equality iff ")+"a/u=b/v=c/w.":say("Không có dấu bằng.","Strict inequality.")),"S/"+k);
 }
 const cyclic=t.match(/^(?:choa,b,cdương[,.]chứngminh|forpositivea,b,c[,.]prove)a\^2\/\(b\+c\)\+b\^2\/\(c\+a\)\+c\^2\/\(a\+b\)(?:≥|>=)\(a\+b\+c\)\/2$/);
 if(cyclic){
  const hint=say("Trừ (a+b+c)/2 rồi ghép thành tổng bình phương.","Subtract (a+b+c)/2 and form a sum of squares.");
  return result("positive",hint,hint+"\nS=a+b+c, u=b+c, v=c+a, w=a+b. u,v,w>0.\n(a−u/2)²/u = a²/u−a+u/4.\n∑ a²/(b+c) − S/2 = (a−u/2)²/u + (b−v/2)²/v + (c−w/2)²/w ≥ 0.\n"+say("Dấu bằng","Equality")+" ⇔ 2a=b+c, 2b=c+a, 2c=a+b ⇔ a=b=c.","S/2");
 }
 const pair=()=>{
  if(nums.length!==2||!/(?:tổng (?:các |hai )?lập phương|sum of (?:their |the )?cubes|add their cubes)/.test(s)||/bình phương|tích|product|<|>|≤|≥|natural|dương|số nguyên|tỉ số|ratio/.test(s))return null;
  const a=s.match(/(?:tổng|sum|add to)(?: của chúng| of the two numbers)?\s*(?:là|bằng|is|of|=)?\s*(-?\d+)/);
  const b=s.match(/(?:hiệu|chênh nhau|hơn kém nhau|difference|differ by)(?: của chúng)?\s*(?:là|bằng|is|of|=)?\s*(\d+)/);
  if(!a||!b||/không bằng|không phải|at least|at most|less than|greater than|no more|ít nhất|tối đa/.test(s))return null;
  const S=Number(a[1]),D=Number(b[1]),x=(S+D)/2,y=(S-D)/2;
  if(x+y!==S||x-y!==D)return null;
  const r=cube(S,x*y,"pair",say("Giải hệ tổng và hiệu rồi dùng tích.","Solve for the numbers from sum and difference, then use their product."));
  if(!r||String(x**3+y**3)!==r.value&&fPlain(frac(8*(x**3+y**3),8))!==r.value)return null;
  r.full="x = ("+S+" + "+D+")/2 = "+x+", y = ("+S+" − "+D+")/2 = "+y+".\n"+r.full;
  return r;
 };
 const vieta=()=>{
  const m=t.match(/^(?:hainghiệmcủa|rootsof)([tzx])\^2([+-]\d+)\1([+-]\d+)=0(?:là|are)([a-z]),([a-z])\.(?:tính|find)\4\^3\+\5\^3$/);
  if(!m||m[4]===m[5])return null;
  return cube(-Number(m[2]),Number(m[3]),"vieta",say("Dùng Viète lấy tổng S và tích P của hai nghiệm thực.","Use Vieta's formulas for the sum S and product P of the real roots."));
 };
 const vertex=()=>{
  const m=t.match(/^(?:tìm|find|determine)?(?:the)?(?:minimum|leastvalue|gtnn|giátrịnhỏnhất)(?:of|của)?(\d*)x\^2([+-]\d+)x([+-]\d+)(?:forrealxrestrictedto|on|ontheinterval|trênđoạn|trên|vớix∈|vớixthuộc|,x∈)\[(-?\d+)[,;](-?\d+)\]$/);
  if(!m)return null;
  const a=Number(m[1]||1),b=Number(m[2]),c=Number(m[3]),l=frac(Number(m[4])),u=frac(Number(m[5]));
  if(!a||fcmp(l,u)>0)return null;
  const v=frac(-b,2*a),x=fcmp(v,l)<0?l:fcmp(v,u)>0?u:v;
  const f=(z:typeof x)=>fadd(fmul(z,fadd(fmul(frac(a),z),frac(b))),frac(c));
  const y=f(x),base=expert("min "+a+"x²"+m[2]+"x"+m[3]+" trên ℝ");
  if(base?.value!==fPlain(f(v))||fcmp(y,fadd(f(v),fmul(frac(a),fpowInt(fsub(x,v),2))))||fcmp(y,f(l))>0||fcmp(y,f(u))>0)return null;
  const hint=say("Chọn điểm trong đoạn gần hoành độ đỉnh nhất vì a > 0.","Since a > 0, choose the interval point closest to the vertex.");
  return result("vertex",hint,hint+"\nv = −b/(2a) = "+fPlain(v)+", f(x) = "+a+"(x−v)² + ("+base.value+").\nf("+m[4]+") = "+fPlain(f(l))+", f("+m[5]+") = "+fPlain(f(u))+".\nmin = "+fPlain(y)+" "+say("tại","at")+" x = "+fPlain(x)+".",fPlain(y));
 };
 const gap=()=>{
  if(!/row|hàng/.test(s)||/circle|tròn|\bordered|phân biệt|ít nhất|at least|at most|tối đa/.test(s))return null;
  const n=Number(s.replace(/(?:select|choose|pick|chọn) 3 /,"").match(/(\d+) (?:seats|chairs|ghế|vị trí)/)?.[1]);
  const k=s.match(/(?:select|choose|pick|chọn) (three|ba|3) (?:non-?adjacent (?:seats|chairs)|(?:ghế|vị trí) không (?:kề|liền) nhau)/);
  if(!k||nums.some(x=>x<0)||n<3||n>200||!n||nums.length!==(k[1]==="3"?2:1))return null;
  const y=choose(n-2,3);
  let count=0;
  for(let i=1;i<=n;i++)for(let j=i+2;j<=n;j++)count+=Math.max(0,n-j-1);
  if(count!==y)return null;
  const hint=say("Bỏ hai khoảng trống bắt buộc giữa ba ghế.","Remove the two required gaps between the three seats.");
  return result("gap",hint,hint+"\n(i,j,k) ↔ (i,j−1,k−2), 1 ≤ i < j−1 < k−2 ≤ "+(n-2)+".\nC("+(n-2)+",3) = "+y+". "+say("Đếm trực tiếp","Direct count")+" = "+count+".",String(y));
 };
 const urn=()=>{
  if(!/(?:rút ba viên|draw three (?:balls|marbles))/.test(s)||!/không (?:hoàn|trả) lại|without replacement/.test(s)||!/(?:cả ba cùng màu|all (?:the )?same colou?r)/.test(s)||nums.length!==2||/không cùng|not all|given|biết rằng|ít nhất/.test(s))return null;
  const a=Number(s.match(/(\d+) (?:bi đỏ|red)/)?.[1]),b=Number(s.match(/(\d+) (?:bi xanh|blue)/)?.[1]),n=a+b;
  if(!Number.isInteger(n)||n<3||Math.min(...nums)<0)return null;
  const q=frac(choose(a,3)+choose(b,3),choose(n,3)),ord=(x:number)=>x*(x-1)*(x-2);
  if(fPlain(q)!==fPlain(frac(ord(a)+ord(b),ord(n))))return null;
  const hint=say("Tách hai trường hợp cả ba đỏ hoặc cả ba xanh.","Split into all red or all blue.");
  return result("urn",hint,hint+" "+say("Giả sử chỉ có hai màu và mọi bộ ba đồng khả năng.","Assume only two colors and equally likely triples.")+"\nP = [C("+a+",3)+C("+b+",3)]/C("+n+",3) = "+fPlain(q)+".\n"+say("Đếm có thứ tự","Ordered check")+" = "+(ord(a)+ord(b))+"/"+ord(n)+".",fPlain(q));
 };
 const steps={pair,vieta,vertex,gap,urn};
 const first=prediction.split(" ")[0];
 for(const [name,run] of Object.entries(steps).sort(([a],[b])=>Number(b===first)-Number(a===first))){
  const r=run();if(r&&r.task===name)return r;
 }
 return null;
}








