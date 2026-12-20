import {diff,frac,fPlain,fadd,fmul,fdiv,parseExpr,polyCoeffs,pEval} from "./symbolicCore.ts";
const out=(hint:string,n:number,d=1)=>({hint,full:hint+"\nKết quả = "+fPlain(frac(n,d))});
const tuple=String.raw`\((-?\d+;-?\d+(?:;-?\d+)?)\)`;
export function notation(raw:string){
 if(raw.length>350||/\d{6,}|\d\s+\d/.test(raw))return;
 const s=raw.trim().toLowerCase().replace(/[.?]$/,"").replace(/\$|\\displaystyle|\\,|\\ |\\vec\b/g,"").replace(/\{,\}/g,",").replace(/\{(-?\d+)\}/g,"$1").replace(/\\cap/g,"∩").replace(/\\mid/g,"|").replace(/\\cdot/g,"·").replace(/\s+/g,"").replace(/²/g,"^2").replace(/³/g,"^3");
 try{
 let m=s.match(/^(hoànhđộđỉnhcủaparabol|giátrịnhỏnhấtcủahàmsố|giátrịlớnnhấtcủahàmsố)y=([x0-9^+\-]+)(?:trênđoạn\[(-?\d+);(-?\d+)\])?là$/);
 if(m){
 const p=polyCoeffs(parseExpr(m[2]!));
 if(p?.length!==3||!p[2]!.n)return;
 const x=fdiv(p[1]!,fmul(frac(-2),p[2]!));
 const hint="Hoành độ đỉnh x = −b/(2a) = "+fPlain(x)+".";
 if(m[1]!.startsWith("hoành")&&!m[3])return out("Dùng x = −b/(2a).",x.n,x.d);
 const min=m[1]!.includes("nhỏ");
 if(!m[3]&&min!==(p[2]!.n>0))return;
 const l=Number(m[3]),h=Number(m[4]);
 if(l>h)return;
 const xs=m[3]?[frac(l),frac(h),...(x.n>=l*x.d&&x.n<=h*x.d?[x]:[])]:[x];
 const v=xs.map(t=>pEval(p,t)).reduce((a,b)=>(a.n*b.d<b.n*a.d)===min?a:b);
 return out(hint+(m[3]?" So sánh hai đầu mút và đỉnh nếu thuộc đoạn.":" Thế vào hàm số."),v.n,v.d);
 }
 m=s.match(/^chof\(x\)=([x0-9^+\-()]+)\.giátrịf'\((-?\d+)\)là$/);
 if(m){
 const dx=diff(parseExpr(m[1]!)),p=polyCoeffs(dx);
 if(p){const v=pEval(p,frac(Number(m[2])));return out("Lấy đạo hàm rồi thế x = "+m[2]+".",v.n,v.d)}
 }
 m=s.match(/^tính\\int_(-?\d+)\^(-?\d+)\(([0-9x^+\-]+)\)dx$/);
 if(m){
 const p=polyCoeffs(parseExpr(m[3]!));
 if(!p)return;
 const a=Number(m[1]),b=Number(m[2]);
 const v=p.reduce((z,c,i)=>fadd(z,fmul(c,frac(b**(i+1)-a**(i+1),i+1))),frac(0));
 return out("Từng số hạng c·xⁿ đóng góp c·(bⁿ⁺¹−aⁿ⁺¹)/(n+1).",v.n,v.d);
 }
 m=s.match(new RegExp("^(?:trongmặtphẳngoxy,|trongkhônggianoxyz,)?choa"+tuple+"vàb"+tuple+"\\.độdàiabbằng$"));
 const u=s.match(new RegExp("^chou="+tuple+"\\.độdài\\|u\\|bằng$"));
 const dot=s.match(new RegExp("^chou="+tuple+"vàv="+tuple+"\\.tíchvôhướngu·vbằng$"));
 const pair=m??u??dot;
 if(pair){
 const a=pair[1]!.split(";").map(Number),b=pair[2]?.split(";").map(Number)??a.map(()=>0);
 if(a.length!==b.length)return;
 if(dot)return out("Cộng các tích tọa độ tương ứng.",a.reduce((z,x,i)=>z+x*b[i]!,0));
 const d=a.reduce((z,x,i)=>z+(x-b[i]!)**2,0);
 if(Number.isInteger(Math.sqrt(d)))return out("Bình phương độ dài bằng tổng bình phương các thành phần, bằng "+d+".",Math.sqrt(d));
 }
 m=s.match(/^sốtrungbìnhcủamẫusốliệu(-?\d+(?:;-?\d+)+)là$/);
 if(m){const v=m[1]!.split(";").map(Number);return out("Chia tổng cho "+v.length+" quan sát.",v.reduce((a,b)=>a+b),v.length)}
 m=s.match(/^cóbaonhiêucáchchọn(\d+)bạntừ(\d+)bạnrồixếpvào\1vịtríkhácnhau$/);
 const comb=s.match(/^cóbaonhiêucáchchọn(\d+)họcsinhtừmộtnhóm(\d+)họcsinh$/);
 const pick=m??comb;
 if(pick){
 const n=Number(pick[2]),k=Number(pick[1]);
 if(k>n||k>50)return;
 let v=1;
 for(let i=1;i<=k;i++){const z=v*(n-i+1);if(!Number.isSafeInteger(z))return;v=z/(comb?i:1)}
 return out(comb?"Không xét thứ tự, dùng tổ hợp C("+n+","+k+").":"Có xét thứ tự, dùng chỉnh hợp A("+n+","+k+").",v);
 }
 m=s.match(/^cấpsố(cộng|nhân)cóu_1=(-?\d+)vàcông(sai|bội)(d|q)=(-?\d+)\.sốhạng(?:u_)(\d+)bằng$/);
 if(m){
 const n=Number(m[6]),a=Number(m[2]),d=Number(m[5]),add=m[1]==="cộng";
 if(!n||add!==(m[3]==="sai")||add!==(m[4]==="d"))return;
 return out(add?"uₙ = u₁ + (n−1)d.":"uₙ = u₁ q^(n−1).",add?a+(n-1)*d:a*d**(n-1));
 }
 m=s.match(/^tổng(\d+)sốhạngđầucủacấpsốcộngcóu_1=(-?\d+),d=(-?\d+)là$/);
 if(m&&Number(m[1]))return out("Ghép số đầu với số cuối, Sₙ = n(2u₁+(n−1)d)/2.",Number(m[1])*(2*Number(m[2])+(Number(m[1])-1)*Number(m[3])),2);
 m=s.match(/^haibiếncốa,bđộclậpvớip\(a\)=0,(\d)vàp\(b\)=0,(\d)\.xácsuấtp\(a∩b\)bằng$/);
 if(m)return out("Hai biến cố độc lập nên nhân các xác suất.",Number(m[1])*Number(m[2]),100);
 m=s.match(/^chop\(b\)=0,(\d)vàp\(a∩b\)=0,(\d)\.xácsuấtp\(a\|b\)bằng$/);
 if(m&&Number(m[1])&&Number(m[1])>=Number(m[2]))return out("Chia xác suất giao cho P(B) > 0.",Number(m[2]),Number(m[1]));
 m=s.match(/^hộpcó(\d+)biđỏvà(\d+)bixanh\.lấyngẫunhiên2bi\.xácsuấtđểđược2biđỏlà$/);
 if(m){
 const r=Number(m[1]),n=r+Number(m[2]);
 if(n>=2)return out("Lấy không hoàn lại, tính C(đỏ,2)/C(tổng,2).",r*(r-1),n*(n-1));
 }
 }catch{return}
}

