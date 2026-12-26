// Reduced fractions with a positive denominator. Never convert a decimal
// answer through a binary floating point number before grading it.
export type Exact = {n:bigint;d:bigint};
export function exact(n:bigint,d=1n):Exact {
  if(!d)throw new RangeError("Zero denominator");
  if(d<0n){n=-n;d=-d;}
  let u=n<0n?-n:n,v=d;
  while(v)[u,v]=[v,u%v];
  return {n:n/u,d:d/u};
}
export function readNumber(raw:string):Exact|undefined{
  // A degree-12 value can exceed 24 digits even with a small argument.
  if(raw.length>1100)return;
  const s=raw.trim().replaceAll("−","-");
  const latex=/^([+-]?)\s*\\d?frac\{([+-]?\d{1,512})\}\{([+-]?\d{1,512})\}$/.exec(s);
  if(latex){
    const d=BigInt(latex[3]!);
    return d?exact((latex[1]==="-"?-1n:1n)*BigInt(latex[2]!),d):undefined;
  }
  const fraction=/^([+-]?\d{1,512})\s*\/\s*([+-]?\d{1,512})$/.exec(s);
  if(fraction){
    const d=BigInt(fraction[2]!);
    return d?exact(BigInt(fraction[1]!),d):undefined;
  }
  const match=/^([+-]?\d{1,512})(?:[.,](\d{1,512}))?$/.exec(s);
  if(!match)return;
  return exact(BigInt(match[1]!+(match[2]??"")),10n**BigInt(match[2]?.length??0));
}

// Treat a length k√n as an exact square and a sign. Squaring alone would
// accept the negative root. Do not evaluate arbitrary input as a formula.
export function readLength(raw:string) {
  const number=readNumber(raw);
  if(number)return {positive:number.n>0n,square:times(number,number)};
  const root=/^([+-]?)\s*(?:(\d{1,24})\s*[*·]?\s*)?(?:√\s*(\d{1,24})|(?:sqrt|√)\s*\(\s*(\d{1,24})\s*\)|\\sqrt\{(\d{1,24})\})$/i
    .exec(raw.trim().replaceAll("−","-"));
  if(!root)return;
  const square=BigInt(root[2]??1)**2n * BigInt((root[3]??root[4]??root[5])!);
  return {positive:root[1]!=="-" && square>0n,square:exact(square)};
}
export const plus=(a:Exact,b:Exact)=>exact(a.n*b.d+b.n*a.d,a.d*b.d);
export const minus=(a:Exact,b:Exact)=>exact(a.n*b.d-b.n*a.d,a.d*b.d);
export const times=(a:Exact,b:Exact)=>exact(a.n*b.n,a.d*b.d);
export const same=(a:Exact,b:Exact)=>a.n===b.n && a.d===b.d;
export const plain=(a:Exact)=>a.d===1n?String(a.n):a.n+"/"+a.d;
export const tex=(a:Exact)=>a.d===1n?String(a.n):(a.n<0n?"-":"")+"\\frac{"+(a.n<0n?-a.n:a.n)+"}{"+a.d+"}";
