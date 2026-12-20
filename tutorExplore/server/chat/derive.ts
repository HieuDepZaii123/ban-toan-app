import {normalizeProblem} from "./semantic.ts";
import {frac,fPlain,fcmp,fmul,fadd,fpowInt,fsub} from "./symbolicCore.ts";
const pack=(task:string,hint:string,full:string,value:string)=>({task,hint,full,value});
export function lostRoot(steps:string[],problem:string){
 if(!/^(?:giải|giải phương trình|solve)(?: trên| over| in) (?:ℝ|r|the reals)$/i.test(problem.trim()))return null;
 for(let j=1;j<steps.length;j++){
  const line=normalizeProblem(steps[j-1]!).replace(/\s/g,"");
  const next=normalizeProblem(steps[j]!).replace(/\s/g,"").match(/^x=(-?\d{1,4})$/);
  if(!next)continue;
  const y=Number(next[1]);
  if(!y)continue;
  const alt=line==="x^2="+y*y?-y:line==="x^2="+y+"x"||line==="x(x"+(y>0?"-":"+")+Math.abs(y)+")=0"?0:null;
  if(alt!==null)return {step:j+1,alt};
 }
 return null;
}
export function derive(raw:string,en:boolean,first:string){
 const s=normalizeProblem(raw),t=s.replace(/\s/g,"");
 const say=(vi:string,eng:string)=>en?eng:vi;
 function vieta(){
  const m=t.match(/^(?:hainghiệmcủa|rootsof)([xt])\^2([+-]\d{1,3})\1([+-]\d{1,3})=0(?:là|are)([a-z]),([a-z])\.(?:tính|find)\4\^2\+\5\^2$/);
  if(!m||m[4]===m[5])return null;
  const S=-Number(m[2]),P=Number(m[3]),D=S*S-4*P;
  if(D<0||S*S-2*P!==(D+S*S)/2)return null;
  const hint=say("Từ Viète, tìm tổng và tích rồi khai triển bình phương của tổng.","Use Vieta and expand the square of the sum.");
  return pack("vieta",hint,hint+"\nS="+S+", P="+P+", Δ="+D+" ≥ 0.\n"+m[4]+"²+"+m[5]+"² = S²−2P = (S²+Δ)/2 = "+(S*S-2*P)+".",String(S*S-2*P));
 }
 function variance(){
  const m=t.match(/(?:phươngsai(?:tổngthể)?(?:của)?(?:hai)?nghiệm(?:của)?(?:phươngtrình)?|(?:population)?varianceof(?:the)?rootsof)([xt])\^2([+-]\d{1,3})\1([+-]\d{1,3})=0$/);
  if(!m||!/^(?:tính|tìm|find(?:the)?|compute(?:the)?|determine(?:the)?)?(?:phươngsai|populationvariance|variance)/.test(t)||!["","tính","tìm","find","findthe","compute","computethe","determine","determinethe"].includes(t.slice(0,m.index)))return null;
  const S=-Number(m[2]),P=Number(m[3]),D=S*S-4*P;
  if(D<0)return null;
  const mean=frac(S,2),squares=S*S-2*P,y=fsub(frac(squares,2),fpowInt(mean,2));
  if(fcmp(y,frac(D,4)))return null;
  const hint=say("Dùng Viète, rồi lấy trung bình bình phương trừ bình phương trung bình.","Apply Vieta, then subtract the squared mean from the mean of squares.");
  return pack("variance",hint,hint+"\nS = "+S+", P = "+P+", Δ = "+D+" ≥ 0.\nμ = S/2 = "+fPlain(mean)+", x₁²+x₂² = S²−2P = "+squares+".\nVar = (x₁²+x₂²)/2−μ² = "+fPlain(y)+".\n"+say("Đối chiếu","Check")+" (x₁−x₂)²/4 = Δ/4 = "+fPlain(y)+".",fPlain(y));
 }
 function vertex(){
  const z=t.replace(/^vớixnguyên,(-?\d+)≤x≤(-?\d+),(.+)$/,"$3forintegerxin[$1,$2]");
  const m=z.match(/^(?:tìm|find|determine)?(?:the)?(maximum|minimum|minimize|maximize|gtnn|gtln|cựctiểutoàncục|cựcđạitoàncục|giátrịnhỏnhất|giátrịlớnnhất)(?:of|của)?(\d{0,3})x\^2([+-]\d{1,3})x([+-]\d{1,3})(forintegerxin|on|trênđoạn|trên|vớix∈|vớixnguyênthuộc)\[(-?\d{1,3})[,;](-?\d{1,3})\]$/);
  if(!m)return null;
  const a=Number(m[2]||1),b=Number(m[3]),c=Number(m[4]),l=Number(m[6]),u=Number(m[7]);
  if(a<=0||l>u)return null;
  const max=/max|gtln|đại|lớn/.test(m[1]!),integer=/integer|nguyên/.test(m[5]!);
  const v=frac(-b,2*a),z0=v.n/v.d,pts=[frac(l),frac(u)];
  if(z0>l&&z0<u&&!max)pts.push(...(integer?[frac(Math.floor(z0)),frac(Math.ceil(z0))]:[v]));
  const f=(x:typeof v)=>fadd(fmul(fadd(fmul(frac(a),x),frac(b)),x),frac(c));
  const best=pts.reduce((x,y)=>fcmp(f(x),f(y))*(max?1:-1)>=0?x:y);
  const val=f(best);
  if(fcmp(val,fadd(f(v),fmul(frac(a),fpowInt(fsub(best,v),2)))))return null;
  if(integer)for(let i=l;i<=u;i++)if(fcmp(f(frac(i)),val)*(max?1:-1)>0)return null;
  const hint=max?say("Hàm lồi nên giá trị lớn nhất đạt ở một đầu đoạn.","Convexity puts a maximum at an endpoint."):say("Vì a > 0, so sánh hai đầu đoạn và các điểm hợp lệ gần đỉnh nhất.","Since a > 0, compare endpoints and feasible points closest to the vertex.");
  return pack("vertex",hint,hint+"\nv = −b/(2a) = "+fPlain(v)+", f(x) = "+a+"(x−v)² + ("+fPlain(f(v))+").\n"+pts.map(x=>"f("+fPlain(x)+") = "+fPlain(f(x))).join(", ")+".\n"+(max?"max":"min")+" = "+fPlain(val)+" "+say("tại","at")+" x = "+fPlain(best)+".",fPlain(val));
 }
 function domain(){
  const prime=t.match(/^(?:mọisốnguyênnđềucó|vớimọinsốnguyên,)n\^2([+-]\d{0,3})n([+-]\d{1,3})làsốnguyêntố(?:\.hãybácbỏ)?$/);
  if(prime){
    const b=Number(prime[1]!.length===1?prime[1]+"1":prime[1]),c=Number(prime[2]);
    for(let n=0;n<=50;n++){
      const y=n*n+b*n+c;
      for(let k=2;k*k<=y;k++)if(y%k===0)
        return pack("domain","Thử số nguyên nhỏ và tìm ước thực sự.","Phản ví dụ n = "+n+". Khi đó n²+("+b+")n+("+c+") = "+y+" = "+k+" × "+y/k+". Cả hai thừa số lớn hơn 1 nên đây là hợp số.","false");
    }
  }
  const m=t.match(/^(?:bácbỏ|cóđúng|phảnvídụ|counterexample|prove|chứngminh|kiểmtra):?(\d{0,3})x\^2([+-]\d{1,3}x)?([+-]\d{1,3})?(?:≥|>=)(-?\d{1,3})(x?)(?:vớimọixthực|forallrealx|vớimọix∈ℝ)$/);
  if(!m)return null;
  const a=Number(m[1]||1),b=Number(m[2]?.slice(0,-1)||0),c=Number(m[3]||0),r=Number(m[4]),k=m[5]?r:0,d=m[5]?0:r;
  if(!a)return null;
  const v=frac(k-b,2*a),left=fadd(fmul(fadd(fmul(frac(a),v),frac(b)),v),frac(c)),right=fadd(fmul(frac(k),v),frac(d));
  if(fcmp(left,right)>=0)return null;
  const hint=say("Xét đỉnh của hiệu hai vế.","Try the vertex of the difference.");
  return pack("domain",hint,say("Phản ví dụ","Counterexample")+" x = "+fPlain(v)+". "+say("Thay vào hai vế","Substitute on both sides")+": "+fPlain(left)+" < "+fPlain(right)+".","false");
 }
 function positive(){
  if(/^(?:chứngminh(?:bấtđẳngthức)?schur(?:bậcba|bậc3)choa,b,ckhôngâm|proveschurfordegree3fornonnegativea,b,c)$/.test(t)){
    const hint=say("Dùng tính đối xứng để sắp thứ tự rồi nhóm hai hạng đầu.","Order the variables by symmetry and group the first two terms.");
    return pack("positive",hint,hint+"\n"+say("Cần chứng minh","Goal")+" E = a(a−b)(a−c)+b(b−a)(b−c)+c(c−a)(c−b) ≥ 0.\n"+say("Do đối xứng, giả sử","By symmetry take")+" a≥b≥c≥0. E=(a−b)[a(a−c)−b(b−c)]+c(a−c)(b−c)=(a−b)²(a+b−c)+c(a−c)(b−c) ≥ 0.\n"+say("Mọi thừa số đều không âm. Dấu bằng khi và chỉ khi cả ba bằng nhau hoặc một số bằng 0 và hai số kia bằng nhau.","All factors are nonnegative. Equality holds exactly when all three coincide or one is zero and the other two coincide."),"Schur");
  }
  const q=t.replace(/^(?:cho|với)a,b,cdương[,.]chứngminh|^proveforpositivea,b,c:|^forpositivea,b,c[,.]prove/,"");
  if(q===t)return null;
  const hint=say("Dùng Cauchy và xác định điều kiện dấu bằng.","Use Cauchy and check equality.");
  if(/^\(a\+b\+c\)\(1\/a\+1\/b\+1\/c\)(?:≥|>=)9$/.test(q))
   return pack("positive",hint,hint+"\na,b,c>0. (a+b+c)(1/a+1/b+1/c)−9 = (a−b)²/(ab)+(b−c)²/(bc)+(c−a)²/(ca) ≥ 0.\n"+say("Dấu bằng","Equality")+" ⇔ a=b=c.","9");
  const m=q.match(/^a\^2\/\((\d{0,2})b\+(\d{0,2})c\)\+b\^2\/\(\1c\+\2a\)\+c\^2\/\(\1a\+\2b\)(?:≥|>=)\(a\+b\+c\)\/(\d{1,3})$/);
  if(!m)return null;
  const p=Number(m[1]||1),r=Number(m[2]||1),k=p+r;
  if(!p||!r||Number(m[3])!==k)return null;
  return pack("positive",hint,"a,b,c>0, S=a+b+c, K="+k+".\nu="+p+"b+"+r+"c, v="+p+"c+"+r+"a, w="+p+"a+"+r+"b. u,v,w>0, u+v+w=KS.\n(a−u/K)²/u=a²/u−2a/K+u/K².\n"+
   "a²/u+b²/v+c²/w−S/K=(a−u/K)²/u+(b−v/K)²/v+(c−w/K)²/w ≥ 0.\n"+
   say("Dấu bằng buộc mỗi biến là trung bình có trọng số dương của hai biến còn lại. Biến lớn nhất chỉ bằng trung bình đó nếu cả ba bằng nhau. Ngược lại a=b=c cho dấu bằng.","Equality requires every variable to be a positive weighted average of the others. The largest can equal that average only if all three coincide. Conversely a=b=c gives equality."),"S/"+k);
 }
 for(const run of [variance,vertex,domain,positive,vieta].sort((a,b)=>Number(b.name===first)-Number(a.name===first))){
  const r=run();if(r)return r;
 }
 return null;
}


