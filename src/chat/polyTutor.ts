// Integer coefficients in ascending order. Bound syntactic degree even after cancellation.
type Poly = bigint[]
function add(a:Poly,b:Poly,sign=1n) {
  return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+sign*(b[i]??0n))
}
function mul(a:Poly,b:Poly) {
  if(a.length+b.length>14) throw Error("degree")
  const c=Array<bigint>(a.length+b.length-1).fill(0n)
  a.forEach((u,i)=>b.forEach((v,j)=>{ c[i+j]=c[i+j]!+u*v }))
  return c
}
function explicit(raw:string) {
  if(/\d\s+\d/.test(raw)) throw Error("digits")
  return raw.replace(/\s/g,"").replace(/²/g,"^2").replace(/³/g,"^3").replace(/−/g,"-")
    .replace(/(\d|\))(?=x|\()/g,"$1*").replace(/x\(/g,"x*(")
}
type ScaledPolynomial = {p:Poly; divisor:bigint}
// The integer-only tutor also emits Lean certificates. Only the evaluation
// path opts in to numeric TeX fractions, never division by a variable.
function parse(raw:string) {
  return parseScaledPolynomial(raw, false).p
}
export function parseScaledPolynomial(raw:string, fractions=true):ScaledPolynomial {
  if(raw.length>320)throw Error("length")
  const s=explicit(raw).replace(/\}(?=x|\()/g,"}*")
  function product(a:ScaledPolynomial,b:ScaledPolynomial):ScaledPolynomial {
    return {p:mul(a.p,b.p),divisor:a.divisor*b.divisor}
  }
  let i=0
  function factor():ScaledPolynomial {
    let p:Poly, divisor=1n
    if(s[i]==="(") {
      i++
      const group=sum()
      p=group.p
      divisor=group.divisor
      if(s[i++]!==")") throw Error("paren")
    } else if(s[i]==="x") {i++;p=[0n,1n]}
    else if(fractions && s[i]==="\\") {
      const f=/^\\d?frac\{([+-]?\d{1,12})\}\{([+-]?\d{1,12})\}/.exec(s.slice(i))
      if(!f) throw Error("fraction")
      i+=f[0].length
      divisor=BigInt(f[2]!)
      if(!divisor) throw Error("zero denominator")
      p=[BigInt(f[1]!)*(divisor<0n?-1n:1n)]
      if(divisor<0n) divisor=-divisor
    }
    else {
      const n=s.slice(i).match(/^\d{1,12}/)?.[0]
      if(!n) throw Error("term")
      i+=n.length
      p=[BigInt(n)]
    }
    if(s[i]==="^"){
      const k=s.slice(++i).match(/^(?:1[0-2]|[1-9])(?!\d)/)?.[0]
      if(!k) throw Error("exponent")
      i+=k.length
      divisor **= BigInt(k)
      const base=p
      for(let j=1;j<Number(k);j++) p=mul(p,base)
    }
    if(divisor>10n**80n||p.some(x=>x>10n**80n||x< -(10n**80n)))throw Error("size")
    return {p,divisor}
  }
  function sum():ScaledPolynomial {
    let p=[0n], divisor=1n
    do {
      const sign=s[i]==="-"?-1n:1n
      if(s[i]==="-"||s[i]==="+")i++
      let term=factor()
      while(s[i]==="*"){i++;term=product(term,factor())}
      if(divisor===term.divisor) p=add(p,term.p,sign)
      else {
        const common=gcd(divisor,term.divisor)
        const scale=term.divisor/common
        p=add(p.map(c=>c*scale),term.p,sign*(divisor/common))
        divisor*=scale
      }
    }while(s[i]==="+"||s[i]==="-")
    return {p,divisor}
  }
  const result=sum()
  if(i!==s.length)throw Error("suffix")
  return result
}
function gcd(a:bigint,b:bigint):bigint{return b?gcd(b,a%b):a}
function format(p:Poly,scale=1n) {
  return p.map((v,i)=>{
    if(!v)return ""
    const a=v<0n?-v:v, g=gcd(a,scale)
    const c=g===scale?(i&&a===scale?"":String(a/g)):"\\frac{"+a/g+"}{"+scale/g+"}"
    return (v<0n?"-":"+")+c+(i>1?"x^{"+i+"}":i?"x":"")
  }).reverse().join("").replace(/^\+/,"")||"0"
}
const diff=(p:Poly)=>p.slice(1).map((v,i)=>v*BigInt(i+1))
const scale=360360n // lcm(1,...,13)
const primitive=(p:Poly)=>[0n,...p.map((v,i)=>v*scale/BigInt(i+1))]
const value=(p:Poly,x:bigint)=>p.reduceRight((s,v)=>s*x+v,0n)
export {parse as parsePolynomial, format as formatPolynomial, diff, primitive, scale as primitiveScale};
const starts=[
 /^(?:(?:hãy |cho mình )?(?:(?:tính|tìm|lấy) )?đạo hàm(?: theo x)?(?: của)?|differentiate(?: with respect to x)?|(?:(?:find|compute|calculate) )?(?:the )?derivative of)\s*/u,
 /^(?:(?:hãy |cho mình )?(?:(?:tính|tìm|lấy|họ) )?nguyên hàm(?: của)?|integrate(?: with respect to x)?|(?:(?:find|compute|calculate) )?(?:an? |the )?(?:antiderivative|primitive|indefinite integral) of)\s*/u,
 /^(?:(?:hãy )?(?:chứng minh(?: đẳng thức)?|chứng tỏ rằng|(?:kiểm tra|xác minh) (?:đẳng thức|đồng nhất thức))|prove(?: the identity)?|show (?:that|the identity)|(?:verify|check) (?:the |this )?identity|demonstrate that)\s*/u
]
export function polynomialInput(text:string) {
  if(text.length>320)return
  const s=text.normalize("NFC").trim().toLowerCase().replace(/[?.]$/,"")
  const task=starts.findIndex(re=>re.test(s))
  if(task<0)return
  const body=s.replace(starts[task]!,"").replace(/^:\s*/,"")
  const parts=(task===2?body:body.replace(/^(?:f\(x\)|y)\s*=\s*/,"")).split("=")
  if(parts.length!==(task===2?2:1))return
  let p:Poly,b:Poly
  try {p=parse(parts[0]!);b=task===2?parse(parts[1]!):[0n]}catch{return}
  return {task,p,b,expressions:parts.map(explicit)}
}
export function polyTutor(text:string,en:boolean,mode:string) {
  if(!["hint","solve"].includes(mode))return
  const input=polynomialInput(text)
  if(!input)return
  const {task,p,b}=input
  const t=(vi:string,english:string)=>en?english:vi
  const rule=[
    t("Đạo hàm của hằng số bằng 0. Với số nguyên n ≥ 1, dùng","Constants differentiate to zero. For integers n ≥ 1 use")+" $(x^n)'=nx^{n-1}$.",
    t("Với số nguyên n ≥ 0, dùng","For integers n ≥ 0 use")+" $\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$.",
    t("Khai triển hai vế rồi so sánh hệ số cùng bậc.","Expand both sides and compare coefficients of like powers.")
  ][task]!
  if(mode==="hint")return rule
  const intro=t("Trên $\\mathbb R$, thu gọn được","Over $\\mathbb R$, simplify to")+" $f(x)="+format(p)+"$.\n"
  if(task===2){
    const residual=add(p,b,-1n)
    const proof=rule+"\n"+t("Vế trái","Left")+" $="+format(p)+"$, "+t("vế phải","right")+" $="+format(b)+"$.\n"
    for(let i=0;i<residual.length;i++){
      const x=BigInt(i),l=value(p,x),r=value(b,x)
      if(l!==r)return proof+t("Đẳng thức sai tại","Identity fails at")+" $x="+i+"$"+t(" vì "," since ")+"$"+l+"\\ne "+r+"$."
    }
    if(residual.every(v=>!v))return proof+t("Hiệu bằng đa thức 0 nên đẳng thức đúng với mọi số thực x.","The difference is the zero polynomial, so equality holds for all real x.")
    return
  }
  const d=diff(p),f=primitive(p)
  const back=task===0?primitive(d):diff(f)
  if(task===0)back[0]=p[0]!*scale
  if(p.some((v,i)=>back[i]!==scale*v))return t("Kết quả không khớp khi kiểm tra ngược.","Inverse check failed.")
  return intro+rule+"\n"+(task===0
    ? "$f'(x)="+format(d)+"$.\n"+t("Kiểm tra bằng cách lấy nguyên hàm và khôi phục hằng số","Check by integrating and restoring the constant")+" $f(0)="+p[0]+"$"+t(", thu lại ",", recovering ")+"$"+format(back,scale)+"$."
    : "$F(x)="+format(f,scale)+"+C$, $C\\in\\mathbb R$.\n"+t("Kiểm tra","Check")+" $F'(x)="+format(back,scale)+"=f(x)$.")
}
