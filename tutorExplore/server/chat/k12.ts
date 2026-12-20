import {searchSequence} from "./planSearch.ts";
import {spatial} from "./spatialSearch.ts";
import {transfer} from "./transfer.ts";
import {notation} from "./notation.ts";
import {multiExam} from "./multiExam.ts";
import {exam} from "./exam.ts";
import {olympic} from "./olympic.ts";
import {localPlan} from "./reasonLM.ts";
import {extend} from "./extensions.ts";
import {frac,fPlain,parseExpr,diff,exprTex,polyCoeffs,pEval,fdiv,fsub,fmul,fadd} from "./symbolicCore.ts";
import {classify} from "./routing.ts";
const answer=(hint:string,full:string)=>({hint,full:hint+"\n"+full});
const q=(a:number,b=1)=>fPlain(frac(a,b));
export function reason(raw:string){
 if(raw.length>350)return null;
 const s=raw.toLowerCase().trim().replace(/[.?]$/,"").replace(/−/g,"-").replace(/\s+/g," ").replace(/²/g,"^2").replace(/³/g,"^3");
 try{
 const extra=exam(raw)??multiExam(raw)??notation(raw)??spatial(raw)??searchSequence(raw)??transfer(raw)??olympic(s)??localPlan(s)??extend(s); if(extra)return extra;
 const m=s.match(/^(?:tính |tìm )?(đạo hàm|nguyên hàm|tích phân từ (-?\d{1,3}) đến (-?\d{1,3})) (?:của )?(?:hàm số )?(?:y *= *)?(.+?)(?: *dx)?$/);
 if(m){
 if(/\d +\d/.test(s))return null;
 const a=m[4]!.replaceAll(" ","");
 if(a==="xlnx"&&m[1]==="đạo hàm")return answer("Với x > 0, dùng quy tắc tích.","y′ = ln x + x/x = ln x + 1.");
 if(!/^[+-]?(?:\d{1,5}\*?x|x|\d{1,5})(?:\^(?:[0-9]|1[0-2]))?(?:[+-](?:\d{1,5}\*?x|x|\d{1,5})(?:\^(?:[0-9]|1[0-2]))?)*$/.test(a)||/\d\^|x\^0/.test(a))return null;
 const e=parseExpr(a),p=polyCoeffs(e);
 if(!p)return null;
 if(m[1]==="đạo hàm")return answer("Lấy đạo hàm từng hạng tử trên ℝ, hằng số có đạo hàm 0.","$y'="+exprTex(diff(e))+"$");
 const F=[frac(0),...p.map((v,i)=>fdiv(v,frac(i+1)))];
 const formula=F.map((v,i)=>v.n?"("+fPlain(v)+")x^"+i:"").filter(Boolean).join(" + ")||"0";
 return answer("Tăng số mũ thêm 1 rồi chia hệ số cho số mũ mới.","F(x) = "+formula+(m[2]?"\nF("+m[3]+") − F("+m[2]+") = "+fPlain(fsub(pEval(F,frac(Number(m[3]))),pEval(F,frac(Number(m[2]))))):" + C"));
 }
 if(/\d +\d/.test(s))return null;
 const t=s.replace(/^(?:giải |tính |tìm |cho )/,"").replace(/^(?:bất )?phương trình /,"").replace(/\s/g,"");
 let r=t.match(/^log_?(\d{1,2})\(x([+-]\d{1,4})?\)=(-?\d)$/);
 if(r){
 const b=Number(r[1]),h=Number(r[2]||0),k=Number(r[3]);
 if(b<2)return null;
 const v=k<0?frac(1,b**-k):frac(b**k);
 return answer("Điều kiện x > "+(-h)+". Đổi sang dạng mũ.","x + ("+h+") = "+fPlain(v)+" > 0 nên x = "+fPlain(fsub(v,frac(h))));
 }
 r=t.match(/^(\d{1,3})\^x(>|<|=|>=|<=|≤|≥)(\d{1,8})$/);
 if(r&&Number(r[1])>1&&Number(r[3])>0){
 const b=Number(r[1]),c=Number(r[3]),k=Math.round(Math.log(c)/Math.log(b));
 return answer("Cơ số "+b+" > 1 nên hàm mũ đồng biến.","x "+r[2]+" "+(b**k===c?k:"log_"+b+"("+c+")"));
 }
 r=t.match(/^(môđun|acgumen|liênhợp)(?:của)?(?:sốphức)?z=(-?\d{1,5})([+-]\d{0,5})i$/);
 if(r){
 const a=Number(r[2]),b=Number(r[3]!.length===1?r[3]+"1":r[3]);
 if(r[1]==="acgumen")return answer("Xét góc theo đúng góc phần tư.",a||b?"arg z = atan2("+b+", "+a+") + 2kπ, k ∈ ℤ":"Số 0 không có acgumen.");
 const n=a*a+b*b;
 return r[1]==="liênhợp"?answer("Đổi dấu phần ảo.",a+(b>0?"":"+")+(-b)+"i"):answer("|z|² = a² + b².","|z| = √"+n+(Number.isInteger(Math.sqrt(n))?" = "+Math.sqrt(n):""));
 }
 r=t.match(/^x\^2\+(\d{1,6})=0trêntậpsốphức$/);
 if(r)return answer("Dùng i² = −1.",Number(r[1])?"x = ±i√"+r[1]:"x = 0 (kép)");
 r=t.match(/^gieohaixúcxắccânđối\.tínhxácsuấttổngsốchấmbằng(\d{1,2})$/);
 if(r)return answer("Giả sử hai xúc xắc sáu mặt độc lập, có 36 cặp đồng khả năng.","Số cặp là max(0, 6 − |tổng − 7|). P = "+q(Math.max(0,6-Math.abs(Number(r[1])-7)),36));
 r=t.match(/^tungmộtđồngxucânđối(\d{1,2})lần\.tínhxácsuấtcóđúng(\d{1,2})lầnngửa$/);
 if(r){
 const n=Number(r[1]),k=Number(r[2]);if(n>40)return null;
 let count=k>n?0:1;for(let i=1;i<=k;i++)count=count*(n-i+1)/i;
 return answer("Giả sử các lần tung độc lập. Chọn vị trí các lần ngửa trong "+n+" lượt.","P = "+count+"/2^"+n+" = "+q(count,2**n));
 }
 r=t.match(/^p\(a\)=([01](?:[,.]\d{1,3})?);p\(b\|a\)=([01](?:[,.]\d{1,3})?)(?:;p\(b\|angang\)=([01](?:[,.]\d{1,3})?))?\.tínhp\((ab|a\|b)\)$/);
 if(r){
 const [a,b,c]=r.slice(1,4).map(x=>frac(Math.round(Number((x||"0").replace(",","."))*1000),1000));
 if(!a?.n||!b||!c||[a,b,c].some(x=>x.n>x.d)||(r[3]&&a.n===a.d))return null;
 const ab=fmul(a,b);
 if(r[4]==="ab")return answer("P(AB) = P(A)P(B|A).","P(AB) = "+fPlain(ab));
 if(!r[3])return null;
 const den=fadd(ab,fmul(fsub(frac(1),a),c));
 return answer("Dùng xác suất toàn phần rồi áp dụng Bayes.","P(B) = "+fPlain(den)+(den.n?", P(A|B) = "+fPlain(ab)+"/("+fPlain(den)+") = "+fPlain(fdiv(ab,den)):" nên P(A|B) không xác định."));
 }
 r=t.match(/^địnhthức(?:matrận)?\[(-?\d{1,5}),(-?\d{1,5});(-?\d{1,5}),(-?\d{1,5})\]$/);
 if(r)return answer("Với ma trận 2×2, det = ad − bc.","det = "+(Number(r[1])*Number(r[4])-Number(r[2])*Number(r[3])));
 r=t.match(/^(tíchvôhướng|tíchcóhướng|khoảngcách)(?:oxyz)?[a-z]?\((-?\d{1,4}[;,]-?\d{1,4}[;,]-?\d{1,4})\)(?:và|,)?[a-z]?\((-?\d{1,4}[;,]-?\d{1,4}[;,]-?\d{1,4})\)$/);
 if(r){
 const [a=0,b=0,c=0,d=0,e=0,f=0]=(r[2]+";"+r[3]).split(/[;,]/).map(Number);
 if(r[1]==="khoảngcách")return answer("Lấy chuẩn của hiệu hai vectơ vị trí.","d = √"+((a-d)**2+(b-e)**2+(c-f)**2));
 if(r[1]==="tíchvôhướng")return answer("Cộng các tích tọa độ tương ứng.","u·v = "+(a*d+b*e+c*f));
 return answer("Khai triển theo i, j, k, giữ thứ tự hai vectơ.","u×v = ("+[b*f-c*e,c*d-a*f,a*e-b*d].join("; ")+")");
 }
 }catch{return null}
 return null;
}
export function route(text:string){return classify(text)}









