import weights from "./examRank.json" with {type:"json"};
import {frac,fPlain} from "./symbolicCore.ts";
const ratio=(a:number,b:number)=>fPlain(frac(a,b));
const answer=(hint:string,result:string|number)=>({hint,full:hint+"\n"+result});
const vector=(v:number[])=>"("+v.join("; ")+")";
const tuple=String.raw`\((-?\d{1,4});(-?\d{1,4});(-?\d{1,4})\)`;
function algebra(t:string){
 const complex=t.match(/^tínhsốphức(i(?:\^\d+)?(?:[+-]i(?:\^\d+)?)+)$/);
 if(complex){
 let a=0,b=0;
 for(const term of complex[1]!.matchAll(/([+-]?)i(?:\^(\d+))?/g)){
 const k=Number(term[2]??1)%4,sign=(term[1]==="-"?-1:1)*(k<2?1:-1);
 if(k%2)b+=sign;else a+=sign;
 }
 return answer("Vì i⁴ = 1, lấy số mũ theo phần dư khi chia 4.",a+(b?(b>0?"+":"")+b+"i":""));
 }
 const log=t.match(/^vớia,bdươngvàakhác1,rútgọnlogcơsốa\^([1-9]\d*)củab\^([1-9]\d*)$/);
 if(log)return answer("Đổi cơ số rồi đưa số mũ ra ngoài logarit.",ratio(Number(log[2]),Number(log[1]))+" · log_a(b)");
 const exp=t.match(/^chọnhàmmũtrong(.+)$/);
 if(exp){
 const list=exp[1]!.split(",");
 if(list.every(x=>/^(?:\d+\^x|x\^(?:\d+|\(-\d+\))|log_[2-9]\(x\))$/.test(x))){
 const bases=list.filter(x=>x.endsWith("^x")&&parseInt(x)>1);
 if(bases.length)return answer("Dạng a^x với a > 0 và a ≠ 1.",bases.join(", "));
 }}

 let m=t.match(/^cấpsố(cộng|nhân)(?:có)?u_?1=(-?\d{1,5})(?:,|và)(d|q)=(-?\d{1,3})[.,]?(?:tính|tìm)u_?([1-9]\d{0,2})$/);
 if(m){
 const a=Number(m[2]),d=Number(m[4]),n=Number(m[5]),add=m[1]==="cộng";
 if(add!==(m[3]==="d"))return;
 const v=add?a+(n-1)*d:a*d**(n-1);
 if(Number.isSafeInteger(v))return answer(add?"uₙ = u₁ + (n−1)d":"uₙ = u₁ q^(n−1)","u"+n+" = "+v);
 }
 m=t.match(/^cấpsốnhân(?:cóu1khác0,q>1\.)?biểudiễnu([1-9]\d?)theou1vàq$/);
 if(m)return answer("Mỗi bước nhân với q.","u"+m[1]+" = u1·q^"+(Number(m[1])-1));
 m=t.match(/^phần(ảo|thực)củaznếuliênhợpzlà(-?\d+)([+-]\d+)i$/);
 if(m)return answer("Liên hợp đổi dấu phần ảo.",m[1]==="ảo"?-Number(m[3]):Number(m[2]));
 m=t.match(/^sốphứccóđiểmbiểudiễn\((-?\d+);(-?\d+)\),tìmphần(thực|ảo)$/);
 if(m)return answer("Điểm (a;b) biểu diễn a+bi.",m[3]==="ảo"?m[2]!:m[1]!);
 m=t.match(/^dãynàolàcấpsốcộngtrong(.+)$/);
 if(m){
 const lists=m[1]!.split("hoặc");
 if(lists.every(l=>/^-?\d{1,6}(,-?\d{1,6}){2,}$/.test(l))){
 const valid=lists.filter(l=>l.split(",").map(Number).every((x,i,a)=>i<2||x-a[i-1]! ===a[1]!-a[0]!));
 if(valid.length)return answer("Hiệu hai số hạng liên tiếp phải cố định.",valid.join(" hoặc "));
 }}
 m=t.match(/^giải(?:phươngtrình)?log_([2-9])\((\d{0,3})x([+-]\d{1,4})\)=([0-9])$/);
 if(m&&Number(m[2]||1)>0){
 const y=Number(m[1])**Number(m[4]);
 return answer("Đối số phải dương. Đổi sang dạng mũ.",m[2]+"x"+m[3]+" = "+y+" > 0 ⇒ x = "+ratio(y-Number(m[3]),Number(m[2]||1)));
 }
 m=t.match(/^giải(?:phươngtrình)?([2-9])\^\((\d{1,3})x\)=\1\^\(x([+-]\d{1,4})\)$/);
 if(m&&Number(m[2])!==1)return answer("Hàm mũ cùng cơ số lớn hơn 1 là đơn ánh.",m[2]+"x = x"+m[3]+" ⇒ x = "+ratio(Number(m[3]),Number(m[2])-1));
 if(/^giải(?:phươngtrình)?sin(?:x|\(x\))=0$/.test(t))return answer("Trên đường tròn đơn vị, tung độ bằng 0 ở hai đầu đường kính ngang.","x = kπ, k ∈ ℤ.");
}
function calculus(t:string){
 const sin=t.match(/^(?:tính|tìm)đạohàm(?:của)?sin\((\d+)x\)\/(\d+)$/);
 if(sin&&Number(sin[2]))return answer("Dùng quy tắc đạo hàm hàm hợp.",ratio(Number(sin[1]),Number(sin[2]))+" · cos("+sin[1]+"x)");
 const pow=t.match(/^(?:tính|tìm)đạohàm(?:của)?x\^\((-?\d+)\/(\d+)\)khix>0$/);
 if(pow&&Number(pow[2]))return answer("Với x > 0, (x^r)′ = r·x^(r−1).",ratio(Number(pow[1]),Number(pow[2]))+" · x^("+ratio(Number(pow[1])-Number(pow[2]),Number(pow[2]))+")");
 const turn=t.match(/^f'lầnlượt(âm|dương),(âm|dương),(âm|dương)quahaimốc(-?\d+)và(-?\d+)\.tìmhoànhđộcực(tiểu|đại)$/);
 if(turn&&Number(turn[4])<Number(turn[5])){
 const low=turn[6]==="tiểu",from=low?"âm":"dương";
 const i=[1,2].find(j=>turn[j]===from&&turn[j+1]!==from);
 if(i)return answer("Tìm mốc f′ đổi dấu từ "+from+" sang "+turn[i+1]+".","x = "+turn[i+3]);
 }
 const signs=t.match(/^đếmcựctrịkhif'códấulầnlượt((?:âm|dương)+)qua(-?\d+(?:,-?\d+)+)vàchỉbằng0ở(?:hai|ba|bốn|các)mốcđó$/);
 if(signs){
 const points=signs[2]!.split(",").map(Number),seq=signs[1]!.match(/âm|dương/g)!;
 if(seq.length===points.length+1&&points.every((x,i)=>!i||x>points[i-1]!))return answer("Mỗi lần đạo hàm đổi dấu cho một cực trị.",points.filter((_,i)=>seq[i]!==seq[i+1]).length);
 }

 let m=t.match(/^(?:tìm|tính)?tiệmcậnđứng(?:của)?(?:hàmsố)?y=\((-?\d{1,4})x([+-]\d{1,4})\)\/\((-?\d{1,4})x([+-]\d{1,4})\)$/);
 if(m){
 const a=Number(m[1]),b=Number(m[2]),c=Number(m[3]),d=Number(m[4]);
 if(c&&a*d!==b*c)return answer("Cho mẫu bằng 0 và kiểm tra tử khác 0.","x = "+ratio(-d,c)+", tử tại đó bằng "+ratio(b*c-a*d,c));
 }
 m=t.match(/^f\(x\)=(-?\d{1,5})x\^([1-9]\d?)lànguyênhàmcủahàmnào$/);
 if(m)return answer("Lấy đạo hàm của nguyên hàm.","f(x) = F′(x) = "+Number(m[1])*Number(m[2])+"x^"+(Number(m[2])-1));
 m=t.match(/^fcóđạohàmliêntục,f\((-?\d+)\)=(-?\d+),f\((-?\d+)\)=(-?\d+)\.tínhtíchphânf'\(x\)từ\1(?:tới|đến)\3$/);
 if(m&&m[1]!==m[3])return answer("Áp dụng Newton–Leibniz.","f("+m[3]+") − f("+m[1]+") = "+(Number(m[4])-Number(m[2])));
 m=t.match(/^tíchphânftừ(-?\d+)đến(-?\d+)bằng(-?\d+),từ\2đến(-?\d+)bằng(-?\d+)\.tínhtíchphântừ\1đến\4$/);
 if(m&&new Set([m[1],m[2],m[4]]).size===3)return answer("Cộng hai tích phân tại mốc chung "+m[2]+".",Number(m[3])+Number(m[5]));
 m=t.match(/^f'\(x\)=(-?\d{1,4})x([+-]\d{1,4})\.hàmf(nghịch|đồng)biếntrênkhoảngnàolớnnhất$/);
 if(m&&Number(m[1])){
 const r=ratio(-Number(m[2]),Number(m[1]));
 return answer(m[3]==="đồng"?"Giải f′ > 0.":"Giải f′ < 0.",(Number(m[1])>0)===(m[3]==="đồng")?"("+r+"; +∞)":"(−∞; "+r+")");
 }
 m=t.match(/^xephanhvớiv\(t\)=(\d{1,4})-(\d{1,4})tm\/s\.tínhquãngđườngtừt=0tớilúcdừng$/);
 if(m&&Number(m[1])&&Number(m[2]))return answer("Tìm lúc v = 0 rồi tính diện tích tam giác dưới đồ thị vận tốc.","t = "+ratio(+m[1]!,+m[2]!)+" s, s = "+ratio(Number(m[1])**2,2*Number(m[2]))+" m.");
 m=t.match(/^biếtf'=(x(?:\^\d+)?)vàg'=(x(?:\^\d+)?)trênr\.tínhđạohàmcủaf\+g$/);
 if(m)return answer("Đạo hàm của tổng bằng tổng đạo hàm.","(f+g)′ = "+m[1]+" + "+m[2]);
 m=t.match(/^nguyênhàmcủaflà(sin|cos)x\+c\.tìmnguyênhàmcủa(-?\d+)\+f\(x\)$/);
 if(m)return answer("Dùng tính tuyến tính của nguyên hàm.",m[2]+"x + "+m[1]+" x + C");
 m=t.match(/^viếtcôngthứctíchphântínhdiệntíchgiữay=(-?\d+x[+-]\d+)vàoxtừx=(-?\d+)đếnx=(-?\d+)$/);
 if(m&&Number(m[2])<Number(m[3]))return answer("Lấy giá trị tuyệt đối của hiệu hai hàm.","S = ∫ từ "+m[2]+" đến "+m[3]+" |"+m[1]+"| dx");
}
function space(t:string){
 let m=t.match(/^(?:tìm|xácđịnh)?vectơchỉphương(?:của)?(?:đườngthẳng)?(?:\(x[+-]\d+\)|x)\/(\(-?\d+\)|-?\d+)=(?:\(y[+-]\d+\)|y)\/(\(-?\d+\)|-?\d+)=(?:\(z[+-]\d+\)|z)\/(\(-?\d+\)|-?\d+)$/);
 if(m){
 const v=m.slice(1).map(x=>Number(x.replace(/[()]/g,"")));
 if(v.every(Boolean))return answer("Đọc các mẫu theo thứ tự x, y, z.","u = "+vector(v));
 }
 for(const [i,p] of [
 "^(?:tính|tìm)tổngvectơ"+tuple+"và"+tuple+"$",
 "^(?:tìm)?tâmmặtcầuđườngkínhabvớia"+tuple+",b"+tuple+"$",
 "^a"+tuple+",b"+tuple+"[.,](?:tìm|tính)(?:tọađộ)?vectơab$",
 "^viếtmặtphẳngqua[a-z]"+tuple+"có(?:vectơ)?pháptuyến"+tuple+"$"
 ].entries()){
 m=t.match(new RegExp(p)); if(!m)continue;
 const a=m.slice(1,4).map(Number),b=m.slice(4).map(Number);
 if(i===3){
 if(b.some(Boolean))return answer("Dùng n·(X−A) = 0.",vector(b)+" · (x; y; z) = "+a.reduce((s,x,j)=>s+x*b[j]!,0));
 return;
 }
 if(i===1&&a.every((x,j)=>x===b[j]!))return;
 return answer(["Cộng theo từng tọa độ.","Tâm là trung điểm AB.","Lấy tọa độ B trừ tọa độ A."][i]!,vector(a.map((x,j)=>i===2?b[j]!-x:(b[j]!+x)/(i+1))));
 }
 m=t.match(new RegExp("^viếtmặtphẳngqua[a-z]"+tuple+"vuônggóco([xyz])$"));
 if(m)return answer("Trục vuông góc cho hướng pháp tuyến.",m[4]+" = "+m["xyz".indexOf(m[4]!)+1]);
 m=t.match(/^tínhbánkính(?:hình|khối)trụcao(\d+),diệntíchxungquanh(\d+)π$/);
 if(m&&+m[1]!&&+m[2]!)return answer("S xung quanh = 2πrh.","r = "+ratio(+m[2]!,2*Number(m[1])));
 m=t.match(/^tínhthểtích(?:khối)?(lăngtrụ|chóp)(?:tamgiác|tứgiác)?cao(\d+),diệntíchđáy(\d+)$/);
 if(m&&+m[2]!&&+m[3]!){
 const k=m[1]==="chóp"?3:1;
 return answer(k===3?"V = Sđáy·h/3":"V = Sđáy·h",ratio(Number(m[2])*Number(m[3]),k));
 }
 m=t.match(/^tínhchiềucao(?:hình)?nónvớiđườngsinh(\d+)vàbánkính(\d+)$/);
 if(m&&+m[1]!>+m[2]!&&+m[2]!){
 const h=Number(m[1])**2-Number(m[2])**2;
 return answer("Theo Pythagore, h² = l² − r².","h = "+(Number.isInteger(Math.sqrt(h))?Math.sqrt(h):"√"+h));
 }
 m=t.match(/^chóps\.abc,savuônggócđáy,abcvuôngtạia,sa=(\d+),ab=(\d+),ac=(\d+)\.tínhthểtích$/);
 if(m&&m.slice(1).every(x=>Number(x)>0))return answer("Đáy vuông tại A nên S = AB·AC/2. Chiều cao là SA.","V = S·SA/3 = "+ratio(Number(m[1])*Number(m[2])*Number(m[3]),6));
}
function chance(t:string){
 let m=t.match(/^đếmcáchxếp(\d{1,2})ngườikhácnhauthành(?:một)?hàng$/);
 if(m&&+m[1]!>0&&+m[1]!<=18){
 let v=1;for(let i=2;i<=Number(m[1]);i++)v*=i;
 return answer("Mỗi thứ tự là một hoán vị.",m[1]+"! = "+v);
 }
 m=t.match(/^a,bđộclập,p\(a\)=(0[.,]\d{1,5}|[01])vàp\(b\)=(0[.,]\d{1,5}|[01])\.tínhp\(a∩?b\)$/);
 if(m){
 const digits=m.slice(1).map(x=>x.replace(/[.,]/,""));
 return answer("Hai biến cố độc lập nên nhân hai xác suất.","P(A∩B) = "+ratio(Number(digits[0])*Number(digits[1]),10**(digits.join("").length-2)));
 }
 m=t.match(/^(tínhq[123]củamẫughépnhóm|thờigianhọcnhóm)từ(\d+)tới(\d+)(?:phút)?chia(\d+)khoảngbằngnhau(?:,|có)tầnsố(\d+(?:,\d+)+)(\.trungvịởkhoảngnào)?$/);
 if(m){
 const a=Number(m[2]),b=Number(m[3]),f=m[5]!.split(",").map(Number),w=(b-a)/f.length;
 if(f.length!==Number(m[4])||!Number.isInteger(w)||w<=0||!!m[6]!==m[1]!.startsWith("thời"))return;
 const pos=f.reduce((x,y)=>x+y,0)*(m[6]?2:Number(m[1]![5]))/4;
 if(!pos)return;
 let s=0;
 for(const [i,n] of f.entries()){
 if(s+n>=pos){
 const l=a+i*w;
 if(m[6]&&s+n===pos)return;
 return answer("Vị trí "+pos+" nằm sau "+s+" quan sát, lớp này có "+n+" quan sát.","Lớp ["+l+"; "+(l+w)+")"+(m[6]?"":" . Nội suy được "+ratio(l*4*n+(4*pos-4*s)*w,4*n)));
 }
 s+=n;
 }
 }
}
export function exam(raw:string,rank=true){
 const s=raw.normalize("NFC").toLowerCase().trim().replace(/[.?]$/,"").replace(/[−–]/g,"-").replace(/²/g,"^2").replace(/³/g,"^3").replace(/véc[ -]?tơ|vec[ -]?tơ|vector/g,"vectơ");
 if(s.length>350||/\d\s+\d|\d{5,}/.test(s))return;
 const t=s.replace(/\s+/g,"").replace(/^(?:hãy|cho)(?=tìm|tính|cấpsố|viết)/,"");
 const scores=[0,0,0,0];
 if(rank)for(const word of s.match(/\p{L}+/gu)??[]){
 const v=(weights as Record<string,number[]>)[word];
 if(Array.isArray(v))v.forEach((x,i)=>scores[i]=scores[i]!+x);
 }
 const methods=[algebra,calculus,space,chance];
 const order=[0,1,2,3].sort((a,b)=>scores[b]!-scores[a]!);
 for(const [index,k] of order.entries()){
 const result=methods[k]!(t);
 if(result)return {...result,index,k};
 }
}


