import {frac,fPlain,pEval,pDeriv,pSub,polyTex,F0,type Poly} from "./symbolicCore.ts";

function result(hint:string,body:string){return {hint,full:hint+"\n"+body}}
const ratio=(a:number,b:number)=>fPlain(frac(a,b));
function polynomial(text:string):Poly{
 const terms=text.match(/[+-]?[^+-]+/g);
 if(!terms||terms.join("")!==text||terms.length>8)throw Error();
 const p:Poly=[F0,F0,F0,F0];
 for(const term of terms){
  const m=term.match(/^([+-]?)(?:(\d{1,3})|(\d{0,3})x(?:\^([123]))?)$/);
  if(!m)throw Error();
  const i=m[2]===undefined?Number(m[4]||1):0;
  p[i]=frac(p[i]!.n+(m[1]==="-"?-1:1)*Number(m[2]??(m[3]||1)));
 }
 while(p.length>1&&!p.at(-1)!.n)p.pop();
 return p;
}
const at=(p:Poly,x:number)=>pEval(p,frac(x)).n;
function turning(p:Poly){
 const d=pDeriv(p),a=d[2]?.n??0,b=d[1]?.n??0,c=d[0]?.n??0;
 const hint="Xét dấu đạo hàm trên ℝ. Chỉ kết luận cực trị khi đạo hàm đổi dấu.";
 const head="$y'="+polyTex(d)+"$. ";
 if(!a&&!b)return c?result(hint,head+(c>0?"Đồng":"Nghịch")+" biến trên ℝ, không có cực trị."):null;
 if(!a){
 const x=frac(-c,b),l=fPlain(x);
 return result(hint,head+(b>0?"Nghịch":"Đồng")+" biến trên (−∞; "+l+"), "+(b>0?"đồng":"nghịch")+" biến trên ("+l+"; +∞). Cực "+(b>0?"tiểu":"đại")+" tại ("+l+"; "+fPlain(pEval(p,x))+").");
 }
 const D=b*b-4*a*c;
 if(D<=0)return result(hint,head+"Δ = "+D+" nên đạo hàm không đổi dấu, chỉ có tối đa một nghiệm. Hàm "+(a>0?"đồng":"nghịch")+" biến trên ℝ, không có cực trị.");
 function root(sign:number){
 const k=sign*Math.sign(a);
 if(!Number.isInteger(Math.sqrt(D)))return "("+(-b)+(k>0?"+":"−")+"√"+D+")/("+(2*a)+")";
 return fPlain(frac(-b+k*Math.sqrt(D),2*a));
 }
 const l=root(-1),r=root(1);
 function value(x:string){
 if(x.includes("√"))return "f("+x+")";
 const [n=0,t=1]=x.split("/").map(Number);
 return fPlain(pEval(p,frac(n,t)));
 }
 return result(hint,head+"Δ = "+D+". Dấu từ trái sang phải "+(a>0?"+, −, +":"−, +, −")+".\n"+(a>0?"Đồng":"Nghịch")+" biến trên (−∞; "+l+") và ("+r+"; +∞), "+(a>0?"nghịch":"đồng")+" biến trên ("+l+"; "+r+").\nCực "+(a>0?"đại":"tiểu")+" tại ("+l+"; "+value(l)+"), cực "+(a>0?"tiểu":"đại")+" tại ("+r+"; "+value(r)+").");
}
export function extend(s:string){
 if(/\d +\d/.test(s))return null;
 const t=s.replaceAll(" ","").replace(/^(?:tính|tìm|viết)/,"");
 let m=t.match(/^(?:khoảngđồngbiến,?nghịchbiến|cựctrị|khoảngđơnđiệu)(?:của)?(?:hàmsố)?y=(.+)$/);
 if(m)return turning(polynomial(m[1]!));
 m=t.match(/^(?:phươngtrình)?tiếptuyến(?:củađồthị)?y=(.+?)tại(?:điểmcóhoànhđộ)?x=(-?\d{1,3})$/);
 if(m){
 const p=polynomial(m[1]!),x=Number(m[2]),y=at(p,x),k=at(pDeriv(p),x);
 return result("Dùng y = f(a) + f′(a)(x − a).","f("+x+") = "+y+", f′("+x+") = "+k+". Vậy y = "+y+" + ("+k+")(x − ("+x+")).");
 }
 m=t.match(/^(giớihạnlim|lim|tiệmcậnđứng(?:củađồthị)?(?:hàmsố)?y=)\(([^()]+)\)\/\(([^()]+)\)(?:khix(?:→|->)(-?\d{1,3}))?$/);
 if(m){
 const vertical=m[1]!.startsWith("tiệm");
 if(vertical===!!m[4])return null;
 const p=polynomial(m[2]!),d=polynomial(m[3]!);
 if(d.length!==2)return null;
 const x=vertical?frac(-d[0]!.n,d[1]!.n):frac(Number(m[4]));
 const n=pEval(p,x),den=pEval(d,x);
 const hint="Xét riêng tử và mẫu tại điểm cần kiểm tra.";
 if(den.n)return result(hint,"Thế trực tiếp vì mẫu khác 0. Giới hạn = "+ratio(n.n,den.n));
 if(n.n)return result(hint,"Mẫu bậc nhất đổi dấu tại x = "+fPlain(x)+", tử khác 0. Hai giới hạn một phía vô cực trái dấu. "+(vertical?"Tiệm cận đứng x = "+fPlain(x):"Giới hạn hai phía không tồn tại."));
 const v=pEval(pDeriv(p),x);
 return result(hint,"Cả hai cùng triệt tiêu tại a = "+fPlain(x)+". Với x ≠ a, khử x − a. Giới hạn bằng P′(a)/Q′(a) = "+ratio(v.n,v.d*d[1]!.n)+(vertical?". Không có tiệm cận đứng.":"."));
 }
 m=t.match(/^diệntích(?:hìnhphẳnggiớihạnbởi)?y=(.+?)vày=(.+)$/);
 if(m){
 const p=pSub(polynomial(m[1]!),polynomial(m[2]!));
 if(p.length!==3)return null;
 const [c,b,a]=p.map(v=>v.n) as [number,number,number],D=b*b-4*a*c;
 if(D<=0)return result("Tìm giao điểm bằng cách cho hai hàm bằng nhau.","Δ = "+D+". Hai đồ thị không tạo miền kín có diện tích dương.");
 const h=ratio(D,6*a*a);
 return result("Tích phân giá trị tuyệt đối của hiệu giữa hai giao điểm.","Hiệu $"+polyTex(p)+"$ có Δ = "+D+". Hai nghiệm u < v cách nhau √"+D+"/"+Math.abs(a)+". Trên (u,v), trị tuyệt đối là |a|(x−u)(v−x). Tích phân bằng |a|(v−u)³/6 = "+(Number.isInteger(Math.sqrt(D))?ratio(D*Math.sqrt(D),6*a*a):"("+h+")√"+D));
 }

 m=t.match(/^cóbaonhiêucáchxếp(\d{1,2})họcsinhvào(\d{1,2})ghế$/)??t.match(/^(?:chỉnhhợp|a)\((\d{1,2}),(\d{1,2})\)$/);
 if(m){
 const chairs=t.startsWith("có");
 const n=Number(m[chairs?2:1]),k=Number(m[chairs?1:2]);
 if(!chairs&&k>n)return null;
 let v=1n;
 for(let j=0;j<k;j++)v*=BigInt(n-j);
 return result(chairs?"Giả sử mỗi ghế phân biệt, mỗi ghế tối đa một học sinh.":"Chọn có thứ tự và không lặp.",k>n?"Không đủ ghế, có 0 cách.":"Lần lượt có "+n+" lựa chọn rồi giảm một sau mỗi lượt. A("+n+","+k+") = "+v+".");
 }
 m=t.match(/^(?:tổhợp|c)\((\d{1,2}),(\d{1,2})\)$/);
 if(m){
 const n=Number(m[1]),k=Number(m[2]);
 if(k>n)return null;
 let v=1n;
 for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);
 return result("Chọn không lặp, không xét thứ tự.","C("+n+","+k+") = n!/[k!(n−k)!] = "+v);
 }
 m=t.match(/^(trungbìnhcộng|trungvị|phươngsai)(?:của)?\[(-?\d{1,4}(?:[;,]-?\d{1,4})*)\]$/);
 if(m){
 const xs=m[2]!.split(/[;,]/).map(Number).sort((a,b)=>a-b),n=xs.length;
 const sum=xs.reduce((a,b)=>a+b,0),sq=xs.reduce((a,b)=>a+b*b,0);
 if(m[1]==="trungvị")return result("Sắp tăng rồi lấy giá trị giữa, với số phần tử chẵn lấy trung bình hai giá trị giữa.",xs.join("; ")+". Trung vị = "+ratio(xs[Math.floor((n-1)/2)]!+xs[Math.floor(n/2)]!,2));
 return result("Tính tổng rồi chia cho số phần tử.","Trung bình = "+ratio(sum,n)+(m[1]==="phươngsai"?". Phương sai (chia n) = trung bình bình phương − bình phương trung bình = "+ratio(n*sq-sum*sum,n*n):""));
 }
 m=t.match(/^cấpsố(cộng|nhân)u1=(-?\d{1,4})[,;](d|q)=(-?\d{1,3})[,. ;]?(?:tính|tìm)?([us])_?(\d{1,2})$/);
 if(m){
 const add=m[1]==="cộng",n=Number(m[6]);
 if(!n||add!==(m[3]==="d"))return null;
 let x=BigInt(m[2]!),sum=0n;
 const k=BigInt(m[4]!);
 for(let i=0;i<n;i++){sum+=x;x=add?x+k:x*k}
 return result(add?"Mỗi bước cộng d, tổng là tổng n số hạng đầu.":"Mỗi bước nhân q, tổng là tổng n số hạng đầu.",m[5]+String(n)+" = "+(m[5]==="s"?sum:add?x-k:BigInt(m[2]!)*k**BigInt(n-1)));
 }
 m=t.match(/^(địnhthức|hạng)(?:matrận)?\[([0-9,;-]+)\]$/);
 if(m){
 const rows=m[2]!.split(";").map(row=>row.split(","));
 const n=rows.length,w=rows[0]!.length,det=m[1]==="địnhthức";
 if(n>8||w>8||det&&n!==w||rows.some(r=>r.length!==w||r.some(v=>! /^-?\d{1,4}$/.test(v))))return null;
 const a=rows.map(row=>row.map(BigInt));
 let rank=0,sign=1n,last=1n;
 for(let j=0;j<w&&rank<n;j++){
  const i=a.findIndex((row,h)=>h>=rank&&row[j]!==0n);
  if(i<0)continue;
  if(i!==rank){const temp=a[i]!;a[i]=a[rank]!;a[rank]=temp;sign=-sign}
  const pivot=a[rank]![j]!;
  for(let h=rank+1;h<n;h++){
   const row=a[h]!;
   for(let k=j+1;k<w;k++)row[k]=(row[k]!*pivot-row[j]!*a[rank]![k]!)/last;
   row[j]=0n;
  }
  last=pivot;rank++;
 }
 return result("Khử Bareiss bằng số nguyên, đổi hàng khi phần tử trụ bằng 0.","Số trụ = "+rank+". "+(det?"Định thức = "+(rank<n?0n:sign*last):"Hạng = "+rank));
 }
 return null;
}
