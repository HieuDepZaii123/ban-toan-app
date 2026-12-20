type V=[number,number,number];
type Q=[number,number,number,number,number,number];
type Term={v:V,k:number};
function square([x,y,z]:V):Q{return [x*x,y*y,z*z,2*x*y,2*x*z,2*y*z]}
function evalQ([a,b,c,d,e,f]:Q,[x,y,z]:V){return a*x*x+b*y*y+c*z*z+d*x*y+e*x*z+f*y*z}
function possible([a,b,c,d,e,f]:Q){
 return a>=0&&b>=0&&c>=0&&4*a*b>=d*d&&4*a*c>=e*e&&4*b*c>=f*f&&4*a*b*c+d*e*f>=a*f*f+b*e*e+c*d*d;
}
const vectors:V[]=[];
for(let x=0;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++)
 if(x||y>0||!y&&z>0)vectors.push([x,y,z]);
vectors.sort((a,b)=>a.reduce((s,x)=>s+x*x,0)-b.reduce((s,x)=>s+x*x,0));
// Search sparse integer squares. Every candidate is rechecked by evaluation
// on the six determining vectors for a homogeneous quadratic form.
export function searchSquares(q:Q){
 if(!possible(q))return null;
 const budget=16000;
 let visits=0;
 function dfs(r:Q,left:number,start:number):Term[]|null{
  if(r.every(x=>!x))return [];
  if(!left)return null;
  for(let i=start;i<vectors.length;i++){
   const v=vectors[i]!,s=square(v);
   const max=Math.min(...s.slice(0,3).map((a,j)=>a?Math.floor(r[j]!/a):Infinity));
   for(let k=max;k>=1;k--){
    if(++visits>budget)return null;
    const next=r.map((a,j)=>a-k*s[j]!) as Q;
    if(!possible(next))continue;
    const path=dfs(next,left-1,i+1);
    if(path)return [{v,k},...path];
   }
  }
  return null;
 }
 for(let depth=1;depth<=5;depth++){
  const path=dfs(q,depth,0);
  if(path&&verifySquares(q,path))return path;
 }
 return null;
}
export function verifySquares(q:Q,path:Term[]){
 const probes:V[]=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1]];
 return path.every(({k,v})=>Number.isSafeInteger(k)&&k>0&&k<=200&&v.every(x=>Number.isInteger(x)&&Math.abs(x)<=3))&&
 probes.every(p=>evalQ(q,p)===path.reduce((sum,{v,k})=>sum+k*v.reduce((t,x,i)=>t+x*p[i]!,0)**2,0));
}
// Exact completion without a bound on the coefficients of the linear forms.
// Eliminate variables in order. Keep a common positive integer multiplier.
export function completeSquares(q:Q){
 if(!q.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=100)||!possible(q))return null;
 const [a,b,c,d,e,f]=q;
 const terms:Term[]=[];
 let scale=1,B=b,C=c,F=f;
 if(a>0){
  scale=4*a;
  terms.push({v:[2*a,d,e],k:1});
  B=scale*b-d*d;C=scale*c-e*e;F=scale*f-2*d*e;
 }
 if(B>0){
  scale*=4*B;
  for(const term of terms)term.k*=4*B;
  terms.push({v:[0,2*B,F],k:1});
  C=4*B*C-F*F;
 }
 if(C>0)terms.push({v:[0,0,1],k:C});
 if(C<0)return null;
 const probes:V[]=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1]];
 for(const p of probes){
  const rhs=terms.reduce((sum,{v,k})=>sum+BigInt(k)*BigInt(v.reduce((s,x,i)=>s+x*p[i]!,0))**2n,0n);
  if(BigInt(scale)*BigInt(evalQ(q,p))!==rhs)return null;
 }
 return {scale,terms};
}
export function discover(raw:string,en=false){
 const t=raw.toLowerCase().normalize("NFC").replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3").replace(/\s+/g," ").trim().replace(/\.$/,"");
 const say=(vi:string,eng:string)=>en?eng:vi;
 const give=(hint:string,full:string,yes:boolean)=>({task:"discovery",prediction:"",hint,full,value:String(yes)});
 const counter=say("Phản ví dụ","Counterexample");
 const form=t.match(/^(?:chứng minh với mọi a,b,c thực|prove for all real a,b,c):? (.+?) *(?:≥|>=) *0$/);
 if(form){
  const expr=form[1]!.replaceAll(" ","");
  if(/\d\s+\d/.test(form[1]!))return null;
  const q:Q=[0,0,0,0,0,0];
  const parts=expr.match(/[+-]?[^+-]+/g);
  if(!parts||parts.join("")!==expr||parts.length>12)return null;
  for(const p of parts){
   const term=p.match(/^([+-]?)(\d{0,2})([abc]\^2|ab|ba|ac|ca|bc|cb)$/);
   if(!term)return null;
   const id=["a^2","b^2","c^2","ab","ac","bc"].indexOf(term[3]!.replace("ba","ab").replace("ca","ac").replace("cb","bc"));
   q[id]=q[id]!+(term[1]==="-"?-1:1)*Number(term[2]||1);
  }
  if(q.some(x=>Math.abs(x)>100))return null;
  const hint=say("Thử ghép các hạng tử thành bình phương của dạng tuyến tính.","Try squares of linear forms.");
  for(const v of vectors)if(evalQ(q,v)<0)return give(hint,counter+" (a,b,c) = ("+v.join(",")+"). "+expr+" = "+evalQ(q,v)+" < 0.",false);
  for(const trial of [1,2,3,4,6,8,12,0]){
   const fallback=trial===0?completeSquares(q):null;
   const scale=fallback?.scale??trial;
   if(!scale)continue;
   const scaled=q.map(x=>x*scale) as Q;
   if(!fallback&&scaled.some(x=>Math.abs(x)>200))continue;
   const terms=fallback?.terms??searchSquares(scaled);
   if(!terms)continue;
   const lines=terms.map(({v,k})=>(k===1?"":k)+"("+v.map((x,i)=>!x?"":(x>0?"+":"-")+(Math.abs(x)===1?"":Math.abs(x))+"abc"[i]).join("").replace(/^\+/,"")+")²");
   return give(hint,"Q = "+expr+"\n"+(scale===1?"":scale)+"Q = "+(lines.join(" + ")||"0")+" ≥ 0.\n"+say("Khai triển vế phải cho đúng các hệ số của vế trái. Vì hệ số nhân Q dương nên Q ≥ 0.","Expanding gives identical coefficients. The multiplier is positive, hence Q ≥ 0."),true);
  }
 }
 const div=t.match(/^(?:chứng minh |prove )(.+?) (?:chia hết cho|is divisible by) ([1-9]\d{0,2}) (?:với mọi n nguyên|for all integers n)$/);
 if(div){
  if(/\d\s+\d/.test(div[1]!))return null;
  const expr=div[1]!.replaceAll(" ",""),m=BigInt(div[2]!);
  const parts=expr.match(/[+-]?[^+-]+/g);
  if(!parts||parts.join("")!==expr||parts.length>12)return null;
  const coeff=Array<bigint>(10).fill(0n);
  for(const p of parts){
   const z=p.match(/^([+-]?)(\d{0,3})(n(?:\^([1-9]))?)?$/);
   if(!z||!z[2]&&!z[3])return null;
   const i=z[3]?Number(z[4]||1):0;
   coeff[i]=coeff[i]!+(z[1]==="-"?-1n:1n)*BigInt(z[2]||1);
  }
  const val=(n:bigint)=>coeff.reduceRight((s,x)=>s*n+x,0n);
  let row=coeff.map((_,i)=>val(BigInt(i)));
  const ds:bigint[]=[];
  const hint=say("Xét các sai phân liên tiếp hoặc các lớp dư.","Try finite differences or residue classes.");
  while(row.length){
   const n=BigInt(ds.length);
   if(val(n)%m)return give(hint,counter+" n="+n+", P(n)="+val(n)+" ≢ 0 (mod "+m+").",false);
   ds.push(row[0]!);
   row=row.slice(1).map((x,i)=>x-row[i]!);
  }
  while(ds.length>1&&!ds.at(-1))ds.pop();
  if(ds.some(x=>x%m))return null;
  // Independent check by exhaustive enumeration modulo m.
  for(let n=0n;n<m;n++)if(val(n)%m)return null;
  return give(hint,"P(n) = "+expr+"\n"+say("Các sai phân ΔᵏP(0) từ k=0 là ","The forward differences ΔᵏP(0) from k=0 are ")+ds.join(", ")+".\nP(n) = "+ds.map((x,k)=>x+"·C(n,"+k+")").join(" + ").replaceAll("+ -","− ")+".\n"+say("Theo công thức Newton, đẳng thức đa thức này đúng với mọi n. Với n âm dùng C(n,k)=(-1)^k C(k−n−1,k), nên mọi hệ số nhị thức đều nguyên. Mỗi sai phân đều chia hết cho ","Newton’s polynomial identity holds for all n. For n negative use C(n,k)=(-1)^k C(k−n−1,k), so every binomial is integral. All differences are multiples of ")+m+" ⇒ P(n) ≡ 0 (mod "+m+").",true);
 }
 const pair=t.match(/^(?:prove that among|chứng minh trong) (\d{1,5}) (?:distinct integers chosen from 1 through|số nguyên khác nhau từ 1 đến) (\d{1,5}),? (?:two are consecutive|có hai số liên tiếp)$/);
 if(pair){
  const n=Number(pair[1]),m=Number(pair[2]),cap=Math.ceil(m/2);
  if(n<1||n>m)return null;
  const hint=say("Ghép từng cặp số kề nhau.","Group consecutive pairs.");
  if(n<=cap)return give(hint,counter+" {2j−1 | 1 ≤ j ≤ "+n+", j ∈ ℤ}. "+(2*n-1)+" ≤ "+m+".",false);
  return give(hint,hint+" {2j−1,2j}, 1 ≤ j ≤ "+Math.floor(m/2)+(m%2?" , {"+m+"}":"")+".\n"+n+" > "+cap+" ⇒ "+say("theo nguyên lý Dirichlet, một nhóm chứa hai số được chọn, tức hai số liên tiếp.","by the pigeonhole principle some group contains two selected numbers, which are consecutive."),true);
 }
 return null;
}
