// Optional independent oracle. Supply only small integer coefficients and
// rational sample points, never user expressions, to a locally installed SymPy.
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {calculusAt} from "../src/chat/calculusAt.ts";
import {plain} from "../src/chat/exactNumber.ts";
const integers=Array.from({length:72},(_,i)=>({
  coeff:Array.from({length:i%13+1},(_,k)=>((i+13)*(k+17)+3*k*k)%17-8 || 3),
  a:(i%11-5)+"/"+(i%4+1),b:(i%13-6)+"/"+(i%5+1)
}));
// Keep the original integer cases. Also vary the sign and denominator
// independently across terms, including powers of x up to degree twelve.
const fixtures=[false,true].flatMap(fractional=>integers.map((row,i)=>({
  ...row, denominators:row.coeff.map((_,k)=>fractional?2+(i+3*k)%8:1)
})));
const program=`import sympy as s, json, sys
x=s.Symbol('x',real=True)
for row in json.load(sys.stdin):
    p=sum(s.Rational(c,row['denominators'][k])*x**k for k,c in enumerate(row['coeff']))
    a,b=s.Rational(row['a']),s.Rational(row['b'])
    m=s.diff(p,x).subs(x,a)
    print(m,p.subs(x,a)-a*m,s.integrate(p,(x,a,b)),p.subs(x,a))`;
const reference=execFileSync("python",["-c",program],{input:JSON.stringify(fixtures),encoding:"utf8",timeout:120000,windowsHide:true}).trim().split(/\r?\n/);
assert.equal(reference.length,fixtures.length);
fixtures.forEach(({coeff,denominators,a,b},i)=>{
  const expr=coeff.map((c,k)=>{
    const d=denominators[k]!;
    const factor=d===1?String(c):(c<0?"-":"")+"\\frac{"+Math.abs(c)+"}{"+d+"}";
    return factor+(k?"x^"+k:"");
  }).reverse().join("+").replaceAll("+-","-");
  const [slope,intercept,integral,value]=reference[i]!.split(" ");
  const f=calculusAt("Given f(x)="+expr+". Find f("+a+").")!;
  assert.equal(plain(f.answer),value,expr);
  const d=calculusAt("Tìm đạo hàm của "+expr+" tại x="+a)!;
  const t=calculusAt("Find the tangent line to "+expr+" at x="+a)!;
  const area=calculusAt("Integrate "+expr+" from "+a+" to "+b)!;
  assert.equal(plain(d.answer),slope,expr);
  assert.deepEqual([plain(t.answer),plain(t.intercept!)],[slope,intercept],expr);
  assert.equal(plain(area.answer),integral,expr);
});
console.log("SymPy:",fixtures.length*4,"cross-checks passed.");
