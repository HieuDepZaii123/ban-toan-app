// Separate checker: no solver imports. All comparisons use scaled integers.
export type Facts={source:"pair"|"product"|"equation",a:number,b:number,goal:string};
export type Evidence={key:string,n:number,d:number};
export function certify(f:Facts,trace:Evidence[]){
 if(!trace.length||![f.a,f.b].every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=9999))return false;
 const s=BigInt(f.source==="equation"?-f.a:f.a),b=BigInt(f.b);
 const delta=f.source==="pair"?b*b:s*s-4n*b;
 if(delta<0n||f.source==="pair"&&b<0n)return false;
 const seen=new Set<string>();
 for(const {key,n,d} of trace){
  if(seen.has(key)||!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)return false;
  const has=(...keys:string[])=>keys.every(k=>seen.has(k));
  if(key==="P"&&f.source==="pair"&&!has("S","D"))return false;
  if(key==="D"&&f.source!=="pair"&&!has("S","P"))return false;
  if(key==="variance"&&!has("D")&&!has("p2","S"))return false;
  if(key==="larger"&&!has("S","D")||key==="chance"&&!has("D"))return false;
  if(key==="p2"&&!has("S","P")||key==="p3"&&!has("S","P","p2")||key==="p4"&&!has("P","p2"))return false;
  seen.add(key);
  const x=BigInt(n),y=BigInt(d);
  if(key==="S"){if(x!==y*s)return false}
  else if(key==="P"){if(4n*x!==y*(s*s-delta))return false}
  else if(key==="D"){if(x!==delta*y)return false}
  else if(key==="variance"){if(4n*x!==delta*y)return false}
  else if(key==="larger"){
   const z=2n*x-s*y;
   if(z<=0n||z*z!==delta*y*y)return false;
  }else if(key==="chance"){
   if(!delta||2n*x!==y)return false;
  }else if(/^p[2-4]$/.test(key)){
   // (s+sqrt(delta))^k + (s-sqrt(delta))^k, only even terms survive.
   const k=BigInt(key.slice(1));
   let total=0n,c=1n;
   for(let i=0n;i<=k;i++){
    if(i%2n===0n)total+=2n*c*s**(k-i)*delta**(i/2n);
    c=c*(k-i)/(i+1n);
   }
   if(x*2n**k!==y*total)return false;
  }else return false;
 }
 return trace.at(-1)?.key===f.goal;
}

// Check the complete finite solution set, including repeated roots.
export function checkRoots(problem:string,steps:string[]){
 if(!/^(?:giải trên ℝ|solve over the reals)$/i.test(problem.trim())||steps.length!==2)return null;
 const [eq="",ans=""]=steps.map(s=>s.toLowerCase().replaceAll("²","^2").replaceAll("−","-").replace(/\s/g,""));
 const m=eq.match(/^x\^2=(-?\d{1,6})(x?)$/);
 if(!m||!/^x=(?:±\d{1,4}|-?\d{1,4}(?:(?:hoặc|or)x=-?\d{1,4})?)$/.test(ans))return null;
 const c=Number(m[1]),r=Math.sqrt(c);
 if(!m[2]&&!Number.isInteger(r))return null;
 const roots=new Set(m[2]?[0,c]:[r,-r]);
 const got=new Set(ans.match(/-?\d+/g)!.map(Number));
 if(ans.includes("±"))got.add(-Number(ans.slice(3)));
 for(const z of got)if(z*z!==(m[2]?c*z:c))return {valid:false,extra:z};
 for(const z of roots)if(!got.has(z))return {valid:false,missing:z};
 return {valid:true};
}

