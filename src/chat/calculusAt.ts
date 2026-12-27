import {fold} from "../lib/text.ts";
import {diff,formatPolynomial,parseScaledPolynomial,primitive,primitiveScale} from "./polyTutor.ts";
import {exact,minus,plus,readNumber,same,tex,times,type Exact} from "./exactNumber.ts";

type Task="integral"|"derivative"|"tangent"|"value";
type Input={task:Task;p:bigint[];divisor:bigint;a:Exact;b:Exact};
const scalar=String.raw`[+-]?(?:\\d?frac\{[+-]?\d{1,9}\}\{[+-]?\d{1,9}\}|\d{1,9}(?:[.,]\d{1,6}|/\d{1,9})?)`;
const bound="("+scalar+")";
const fromTo=String.raw`(?:tu|from)\s+`+bound+String.raw`\s+(?:den|toi|to)\s+`+bound;
const zero=exact(0n);
function input(text:string):Input|undefined{
  if(text.length>380)return;
  const s=fold(text).trim().replace(/[?.]$/,"").trim().replace(/−/g,"-")
    .replace(/^(?:hay |please )?/,"").replace(/^(?:tinh|tim|viet|lap|compute|find|calculate|evaluate)\s+(?:the )?/,"")
    .replace(/^\$(.*)\$$/,"$1").replace(/\\int/g,"∫").replace(/\\(?:,|;|!)/g," ")
    .replace(/\\(?:cdot|times)|·|×/g,"*")
    .replace(/\s+/g," ").trim();
  function make(task:Task,expr:string,left:string,right=left):Input|undefined{
    const a=readNumber(left),b=readNumber(right);
    if(!a||!b)return;
    const raw=expr.trim().replace(/^(?:y|f\(x\))\s*=\s*/,"").replace(/^\$(.*)\$$/,"$1")
      .replace(/\^\{(\d{1,2})\}(?!\d)/g,"^$1");
    try {return {task,...parseScaledPolynomial(raw),a,b};}catch{return;}
  }
  const leading=new RegExp("^(?:tich phan(?: xac dinh)?|(?:definite )?integral|integrate|∫) "+fromTo+" (?:cua |of )?(.+?)(?: *d *x)?$").exec(s);
  if(leading)return make("integral",leading[3]!,leading[1]!,leading[2]!);
  const trailing=new RegExp("^(?:tich phan(?: xac dinh)?(?: cua)?|(?:definite )?integral of|integrate) (.+?)(?: *d *x)? "+fromTo+"$").exec(s);
  if(trailing)return make("integral",trailing[1]!,trailing[2]!,trailing[3]!);
  // Parse each bound as a complete token. Replacing TeX fractions with
  // bare digits here would turn ^1\frac{1}{2}x into a bound of 11/2.
  const index="(?:\\{ *"+bound+" *\\}|"+bound+"(?![0-9.,/]))";
  // With an explicit TeX integral, an unbraced superscript is one digit:
  // ^12x means ^{1}2x. A multi-digit limit is written ^{12}.
  const upper = /\\int(?![a-z])/i.test(text) ? "(?:\\{ *"+bound+" *\\}|(\\d))" : index;
  const latex=new RegExp("^(?:tich phan )?∫ *_ *"+index+" *\\^ *"+upper+" *(.+?) *d *x$").exec(s);
  if(latex)return make("integral",latex[5]!, (latex[1]??latex[2])!, (latex[3]??latex[4])!);
  const at=new RegExp("^(dao ham(?: cua)?|derivative of|differentiate|(?:phuong trinh )?tiep tuyen(?: cua| voi)?(?: do thi(?: ham so)?)?|(?:equation of (?:the )?)?tangent(?: line)? to) (.+?) (?:tai|o|at) (?:diem co hoanh do |x *= *)?"+bound+"$").exec(s);
  if(at)return make(/tiep tuyen|tangent/.test(at[1]!)?"tangent":"derivative",at[2]!,at[3]!);
  const given=new RegExp("^(?:cho |given )?f\\(x\\) *= *(.+?)[,;.] *(?:(?:tinh|find|calculate|evaluate) )?f(['′]?)\\( *"+bound+" *\\)$").exec(s);
  if(given)return make(given[2]?"derivative":"value",given[1]!,given[3]!);
}

function evaluate(p:bigint[],x:Exact,divisor=1n){
  return p.reduceRight((value,c)=>plus(times(value,x),exact(c,divisor)),zero);
}

// Independent arithmetic check: expand f(a+h) by multiplying the current
// polynomial in h by (a+h). The linear coefficient is the slope at a.
function translate(p:bigint[],a:Exact,divisor:bigint):Exact[]{
  let q:Exact[]=[];
  for(const c of p.slice().reverse()){
    const prev=q;
    q=Array.from({length:prev.length+1},(_,i)=>
      plus(i?prev[i-1]!:exact(c,divisor),times(prev[i]??zero,a)));
  }
  return q;
}
export function calculusAt(text:string){
  const parsed=input(text);
  if(!parsed)return;
  const {task,p,divisor,a,b}=parsed;
  if(task==="value"){
    // Evaluate both by Horner's rule and by summing powers.
    const answer=evaluate(p,a,divisor);
    let power=exact(1n),check=zero;
    for(const c of p){
      check=plus(check,times(exact(c,divisor),power));
      power=times(power,a);
    }
    if(!same(answer,check))return;
    return {task,p,divisor,a,b,answer,formula:formatPolynomial(p,divisor)};
  }
  const q=translate(p,a,divisor);
  if(task==="integral"){
    const f=primitive(p),scale=primitiveScale*divisor;
    const upper=evaluate(f,b,scale),lower=evaluate(f,a,scale);
    const answer=minus(upper,lower);
    const span=minus(b,a);
    let power=span,check=zero;
    for(const [i,c] of q.entries()){
      check=plus(check,times(times(c,power),exact(1n,BigInt(i+1))));
      power=times(power,span);
    }
    if(!same(check,answer))return;
    return {task,p,divisor,a,b,answer,upper,lower,formula:formatPolynomial(f,scale)};
  }
  const d=diff(p),slope=evaluate(d,a,divisor),y=evaluate(p,a,divisor);
  const intercept=minus(y,times(a,slope));
  if(!same(slope,q[1]??zero)||!same(plus(times(slope,a),intercept),q[0]!))return;
  return {task,p,divisor,a,b,answer:slope,y,intercept,formula:formatPolynomial(d,divisor)};
}

function readLine(attempt:string){
  const raw=attempt.replace(/^\s*y\s*=/i,"").toLowerCase().replaceAll("−","-");
  if(/\d\s+\d/.test(raw)||raw.length>240)return;
  const expr=raw.replace(/\s+/g,"");
  const horizontal=readNumber(expr);
  if(horizontal)return {slope:zero,constant:horizontal};
  // A reduced line may have nonintegral coefficients even when f is integral.
  const coefficient=String.raw`(?:\\d?frac\{[+-]?\d+\}\{[+-]?\d+\}|\d+(?:[.,/]\d+)?)`;
  const linear=new RegExp("^([+-]?)(?:("+coefficient+")[*·]?)?x([+-]"+coefficient+")?$").exec(expr);
  if(linear){
    const slope=readNumber(linear[1]!+(linear[2]??"1"));
    const constant=readNumber(linear[3]??"0");
    if(slope && constant)return {slope,constant};
    return;
  }
  try{
    const {p,divisor}=parseScaledPolynomial(raw);
    if(p.slice(2).some(c=>c!==0n))return "nonlinear";
    return {slope:exact(p[1]??0n,divisor),constant:exact(p[0]!,divisor)};
  }catch{return;}
}
function line(slope:Exact,constant:Exact){
  const base=slope.n===0n?"":(slope.d!==1n?tex(slope):slope.n===1n?"":slope.n===-1n?"-":tex(slope))+"x";
  return base && constant.n===0n?base:base+(base&&constant.n>0n?"+":"")+tex(constant);
}
export function calculusReply(text:string,english:boolean,hint:boolean,next:boolean,attempt?:string){
  const r=calculusAt(text);
  if(!r)return;
  const en=/\b(?:tinh|dao ham|tich phan|tiep tuyen|cho)\b/.test(fold(text))?false:
    /\b(?:integral|integrate|differentiate|derivative|tangent|given|find|compute|evaluate)\b/.test(fold(text))?true:english;
  const t=(v:string,e:string)=>en?e:v;
  const x=tex(r.a),y=tex(r.b),result=tex(r.answer);
  if(attempt!==undefined){
    if(r.task==="tangent"){
      const proposed=/^\s*y\s*=/i.test(attempt) && readLine(attempt);
      if(!proposed)return t("Nhập đường thẳng dạng y = mx + b. Có thể dùng phân số với mẫu khác 0.","Use y = mx + b. Fractions must have nonzero denominators.");
      if(proposed==="nonlinear")return t("Tiếp tuyến phải là đường thẳng.","The tangent must be a straight line.");
      if(!same(proposed.slope,r.answer))return t("Hệ số góc chưa đúng. Kiểm tra đạo hàm tại tiếp điểm.","Check the slope against the derivative at the contact point.");
      return same(proposed.constant,r.intercept!)?t("Đúng cả hệ số góc và tiếp điểm.","Both slope and contact point are correct."):
        t("Đúng hệ số góc. Hãy thay tiếp điểm vào để tìm lại hệ số tự do.","The slope is correct. Substitute the contact point to check the intercept.");
    }
    const number=readNumber(attempt);
    if(!number)return t("Hãy nhập một số hoặc phân số có mẫu khác 0.","Enter a number or fraction with nonzero denominator.");
    if(same(number,r.answer))return t("Kết quả chính xác. Hãy giải thích bước tính của bạn.","Exact match. Explain your calculation.");
    if(r.task==="value")return t("Kết quả chưa khớp. Thay cùng một giá trị vào mọi vị trí của x và kiểm tra dấu.","Substitute the same value for each x and check the signs.");
    return r.task==="integral"?t("Kết quả chưa khớp. Lấy giá trị nguyên hàm tại cận trên trừ giá trị tại cận dưới.","Check the endpoints. Subtract the primitive at the lower bound from its value at the upper bound."):
      t("Kết quả chưa khớp. Lấy đạo hàm trước khi thay giá trị của x.","Check the order. Differentiate before substituting for x.");
  }
  if(r.task==="value"){
    const substitution=r.formula.replaceAll("x","("+x+")");
    if(hint)return next?"$f("+x+")="+substitution+"$. "+t("Tính lũy thừa trước.","Evaluate the powers first."):
      t("Thay mọi $x$ bằng ","Replace every $x$ by ")+"$("+x+")$. "+t("Giữ ngoặc khi nâng lên lũy thừa.","Keep the parentheses when taking powers.");
    return "$f(x)="+r.formula+"$.\n$f("+x+")="+substitution+"="+result+"$.";
  }
  if(r.task==="integral"){
    if(hint)return next?
      t("Hãy tìm một nguyên hàm rồi tính ","Find a primitive and evaluate ")+"$F("+y+")-F("+x+")$.":
      t("Tăng từng số mũ lên 1 rồi chia hệ số cho số mũ mới. Chú ý thứ tự hai cận.","Add one to each exponent and divide by the new exponent. Keep the bounds in order.");
    return t("Đa thức liên tục trên $\\mathbb R$. Chọn nguyên hàm","The polynomial is continuous on $\\mathbb R$. Take")+
      " $F(x)="+r.formula+"$.\n"+
      "$\\int_{"+x+"}^{"+y+"}("+formatPolynomial(r.p,r.divisor)+")\\,dx=F("+y+")-F("+x+")="+tex(r.upper!)+"-("+tex(r.lower!)+")="+result+"$.\n"+
      t("Đã đối chiếu bằng cách đổi biến","Cross-checked by substituting")+" $x=("+x+")+h$.";
  }
  if(hint)return next?"$f'(x)="+r.formula+"$. "+t("Bây giờ thay ","Now substitute ")+"$x="+x+"$.":
    r.task==="tangent"?t("Tìm tiếp điểm và hệ số góc, rồi dùng","Find the contact point and slope, then use")+" $y-f(a)=f'(a)(x-a)$.":
    t("Dùng quy tắc lũy thừa rồi mới thay hoành độ.","Apply the power rule before substituting the x-coordinate.");
  const slope="$f'(x)="+r.formula+"$, $f'("+x+")="+result+"$.";
  if(r.task==="derivative")return slope+"\n"+t("Hệ số của $h$ trong khai triển","The coefficient of $h$ in")+
    " $f(("+x+")+h)$ "+t("cũng bằng ","also equals ")+"$"+result+"$.";
  return slope+"\n$f("+x+")="+tex(r.y!)+"$. "+
    t("Dùng","Use")+" $y-f(a)=f'(a)(x-a)$ "+t("với","with")+" $a="+x+"$.\n"+
    t("Tiếp tuyến","Tangent")+" $y="+line(r.answer,r.intercept!)+"$. "+
    t("Đã kiểm tra hệ số góc và tiếp điểm.","Checked the slope and contact point.");
}
