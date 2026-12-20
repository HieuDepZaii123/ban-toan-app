import {frac,fPlain,parseExpr,polyCoeffs,pEval,diff,fsub} from "./symbolicCore.ts";
const q=(a:number,b=1)=>fPlain(frac(a,b));
const num=(s:string)=>Number(s.replace(",","."));
function solution(hint:string,...steps:(string|number)[]){
 return {hint,full:[hint,...steps].join("\n")};
}
function verdict(hint:string,proof:string,checks:(boolean|undefined)[]){
 if(checks.length!==4||checks.includes(undefined))return;
 return solution(hint,proof,checks.map((ok,i)=>"abcd"[i]+") "+(ok?"Đúng":"Sai")).join(", "));
}

// Partition into both, first only, second only, neither. Compare by cross multiplication.
function probability(t:string){
 const [stem,...claims]=t.match(/^(.+)đúngsaia\)(p\([^)]+\)[<>=][0-9.,]+)b\)(p\([^)]+\)[<>=][0-9.,]+)c\)(p\([^)]+\)[<>=][0-9.,]+)d\)(p\([^)]+\)[<>=][0-9.,]+)$/)?.slice(1)??[];
 if(!stem||claims.length!==4||!t.includes("đúngsaia)")||!/^.+đúngsaia\).+b\).+c\).+d\).+$/.test(t))return;
 let events="",cells:number[]=[];
 const count=stem.match(/^trong(\d+)người,(\d+)nhậncảnhbáo([a-z])gồm(\d+)cóbệnh([a-z])\.ngoài\3có(\d+)bịbệnh\.$/);
 const pct=stem.match(/^(\d+)%tinbịđánhdấu([a-z]),(\d+)%trong\2khôngquảngcáo([a-z]),(\d+)%ngoài\2là\4\.$/);
 if(count){
 const n=Number(count[1]),a=Number(count[2]),x=Number(count[4]),y=Number(count[6]);
 events=count[3]!+count[5]!;
 cells=[x,a-x,y,n-a-y];
 }else if(pct){
 const a=Number(pct[1]),b=Number(pct[3]),c=Number(pct[5]);
 if(Math.max(a,b,c)>100||a===0||a===100)return;
 events=pct[2]!+pct[4]!;
 cells=[a*(100-b),a*b,(100-a)*c,(100-a)*(100-c)];
 }else return;
 if(events[0]===events[1]||cells.some(x=>x<0))return;
 const proof:string[]=[];
 const checks=claims.map(claim=>{
 const m=claim.match(/^p\((¬?[a-z])(?:\|(¬?[a-z]))?\)([<>=])([01](?:[.,]\d{1,5})?)$/);
 if(!m||!events.includes(m[1]!.slice(-1))||(m[2]&&!events.includes(m[2].slice(-1))))return;
 const fits=(e:string|undefined,i:number)=>!e||((events[0]===e.slice(-1)?i<2:i%2===0)!==e.startsWith("¬"));
 const sum=(both:boolean)=>cells.reduce((s,x,i)=>s+(fits(m[2],i)&&(!both||fits(m[1],i))?x:0),0);
 const n=sum(true),d=sum(false);
 if(!d)return;
 proof.push("P("+m[1]+(m[2]?"|"+m[2]:"")+")="+q(n,d));
 const digits=m[4]!.replace(/[.,]/,""),delta=n*10**(digits.length-1)-d*Number(digits);
 return m[3]==="="?delta===0:m[3]===">"?delta>0:delta<0;
 });
 return verdict("Chia thành bốn nhóm. Với xác suất có điều kiện, chỉ đếm trong nhóm sau dấu |.",proof.join(", ").toUpperCase(),checks);
}

function cubic(t:string){
 const m=t.match(/^đúngsaivớif=([x0-9+\-^/]+)\.a\)(.+)b\)(.+)c\)(.+)d\)(.+)$/);
 const max=t.match(/^tìm(gtln|gtnn)của([x0-9+\-^/]+)trên(?:đoạn)?\[(-?\d+),(-?\d+)\]$/);
 if(!m&&!max)return;
 const f=parseExpr(m?m[1]!:max![2]!);
 const p=polyCoeffs(f),dp=polyCoeffs(diff(f,"x"));
 if(p?.length!==4||dp?.length!==3||dp.some(x=>x.d!==1||Math.abs(x.n)>10000))return;
 const a=dp[2]!.n,b=dp[1]!.n,c=dp[0]!.n;
 const r=Math.sqrt(b*b-4*a*c);
 if(!Number.isInteger(r)||!r||!a)return;
 const roots=[frac(-b-r,2*a),frac(-b+r,2*a)].sort((x,y)=>x.n*y.d-y.n*x.d);
 const value=(i:number)=>pEval(p,roots[i]!);
 const proof="f′(x) = "+a+"x² + ("+b+")x + ("+c+"). Nghiệm f′ = 0 là "+roots.map(fPlain).join(" và ")+". Giá trị f tương ứng là "+[0,1].map(i=>fPlain(value(i))).join(" và ")+".";
 function extreme(l:number,h:number,high:boolean){
 if(l>=h)return;
 const xs=[frac(l),frac(h),...roots.filter(x=>x.n>l*x.d&&x.n<h*x.d)];
 const ys=xs.map(x=>pEval(p!,x));
 const best=ys.reduce((x,y)=>(fsub(x,y).n>0)===high?x:y);
 return {best,detail:xs.map((x,i)=>"f("+fPlain(x)+") = "+fPlain(ys[i]!)).join(", ")};
 }
 const hint="Giải f′ = 0, xét dấu và so sánh thêm hai đầu mút nếu có đoạn đóng.";
 if(max){
 const e=extreme(Number(max[3]),Number(max[4]),max[1]==="gtln");
 if(e)return solution(hint,proof,e.detail,max[1]!.toUpperCase()+" = "+fPlain(e.best));
 return;
 }
 const details=[proof];
 const checks=m!.slice(2).map(s=>{
 let z=s.match(/^f'=([x0-9+\-^/]+)$/);
 if(z){const trial=polyCoeffs(parseExpr(z[1]!));if(trial)return trial.length===3&&trial.every((x,i)=>!fsub(x,dp[i]!).n);return}
 z=s.match(/^f'=0chỉcónghiệm(-?\d+)$/);
 if(z)return false; // Two distinct real roots were established.
 z=s.match(/^nghiệmf'=0là(-?\d+)và(-?\d+)$/);
 if(z)return Number(z[1])!==Number(z[2])&&z.slice(1).every(x=>!pEval(dp,frac(Number(x))).n);
 z=s.match(/^f\((-?\d+)\)=(-?\d+)$/);
 if(z){const v=pEval(p,frac(Number(z[1])));details.push("f("+z[1]+") = "+fPlain(v));return v.n===Number(z[2])*v.d}
 z=s.match(/^maxtrên\[(-?\d+),(-?\d+)\]là(-?\d+)$/);
 if(z){const e=extreme(Number(z[1]),Number(z[2]),true);if(e){details.push(e.detail);return e.best.n===Number(z[3])*e.best.d}}
 z=s.match(/^f(giảm|tăng)trên\((-?\d+),(-?\d+)\)$/);
 if(z&&Number(z[2])<Number(z[3])&&roots.every((x,i)=>x.n===Number(z![i+2])*x.d))return (a>0)===(z[1]==="giảm");
 z=s.match(/^giátrịcực(tiểu|đại)là(-?\d+)(?:\/(\d+))?$/);
 if(z)return !fsub(value((a>0)===(z[1]==="tiểu")?1:0),frac(Number(z[2]),Number(z[3]??1))).n;
 });
 return verdict(hint,details.join("\n"),checks);
}

function choose(n:number,k:number){
 if(k<0||k>n)return 0;
 let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;
 return v;
}
function arrangements(t:string){
 let m=t.match(/^haitiatạogócnhọn,có(\d+)và(\d+)điểmkhácgốc\.rútđều3trong(\d+)điểmkểcảgốc\.xácsuấttạotamgiác$/);
 if(m){
 const a=Number(m[1]),b=Number(m[2]),n=Number(m[3]);
 if(a+b+1!==n||n<3||n>100000)return;
 const total=choose(n,3),bad=choose(a+1,3)+choose(b+1,3);
 return solution("Loại các bộ ba thẳng hàng trên mỗi tia, tính cả gốc.",total+" bộ ba, trong đó "+bad+" bộ không tạo tam giác.","P = "+q(total-bad,total));
 }
 m=t.match(/^xếp(\d+)sáchphânbiệtvào(\d+)ngănđánhsốkhôngrỗng,cóthứtựtừngngăn\.tínhsốcách(?:chiacho(\d+))?$/);
 if(m){
 const n=Number(m[1]),k=Number(m[2]);
 if(!k||k>n||n>15)return;
 let v=choose(n-1,k-1);for(let i=2;i<=n;i++)v*=i;
 return solution("Xếp sách thành hàng, chọn các khe đặt vách ngăn.",n+"! · C("+(n-1)+","+(k-1)+") = "+v,"Kết quả = "+q(v,Number(m[3]??1)));
 }
 m=t.match(/^xếpngẫunhiên6sốkhácnhautừ(\d+)tới(\d+)vàoa,b,c,m,n,p\.tínhnghịchđảoxácsuấtcảamb,bnc,cpađềulàcấpsốcộngtheothứtự$/);
 if(m){
 const n=Number(m[2])-Number(m[1])+1;
 if(n<6||n>100)return;
 let good=0,total=1;
 for(let i=0;i<6;i++)total*=n-i;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
 if((a+b)%2||(b+c)%2)continue;
 if(new Set([a,b,c,(a+b)/2,(b+c)/2,(a+c)/2]).size===6)good++;
 }
 if(good)return solution("Chọn A,B,C cùng tính chẵn lẻ. Ba trung điểm đã xác định, kiểm tra sáu số đôi một khác nhau.","Đếm được "+good+" bộ hợp lệ trong "+total+" bộ.","1/P = "+q(total,good));
 }
 m=t.match(/^xếpngẫunhiên(\d+)đènđỏvà(\d+)đènxanhphânbiệtlên(\d+)đỉnhđagiácđều\.tính(\d+)lầnxácsuấtmọihìnhvuôngtạotừcácđỉnhđềucóđènđỏ$/);
 if(m){
 const r=Number(m[1]),n=Number(m[3]),k=Number(m[4]);
 if(n%4||!n||r+Number(m[2])!==n||n>40)return;
 let v=0;
 for(let i=0;i<=n/4;i++)v+=(-1)**i*choose(n/4,i)*choose(n-4*i,r);
 return solution("Các hình vuông chia đỉnh thành nhóm bốn cách đều nhau. Dùng bao hàm loại trừ cho nhóm không có đèn đỏ.",n/4+" nhóm, "+v+" cách đặt màu hợp lệ trên "+choose(n,r)+".","Kết quả = "+q(k*v,choose(n,r)));
 }
}

function optimize(t:string){
 let m=t.match(/^haicombodùnglầnlượt\((\d+),(\d+)\)và\((\d+),(\d+)\)đơnvịchanh,khoai,giá(\d+)và(\d+)nghìn\.có(\d+)chanhvà(\d+)khoai\.tốiđathubaonhiêunghìn$/);
 if(m){
 const a=+m[1]!,b=+m[2]!,c=+m[3]!,d=+m[4]!,u=+m[5]!,v=+m[6]!,h=+m[7]!,k=+m[8]!;
 if(!a||!b||!c||!d||h>100000)return;
 let best=-1,p=0,r=0;
 for(let x=0;x<=Math.min(h/a,k/b);x++){
 const y=Math.floor(Math.min((h-a*x)/c,(k-b*x)/d));
 if(u*x+v*y>best){best=u*x+v*y;p=x;r=y}
 }
 return solution("Duyệt từng lượng combo đầu khả thi, lấy số combo sau lớn nhất còn đủ nguyên liệu.","Chọn ("+p+"; "+r+"), dùng "+(a*p+c*r)+" chanh và "+(b*p+d*r)+" khoai.",best+" nghìn đồng");
 }
 m=t.match(/^bánxsảnphẩmnguyên1tới(\d+)\.doanhthu-(\d+,\d+)x\^2\+(\d+)xvàchiphímỗisảnphẩm(\d+)\/x\+(\d+)theonghìnđồng\.tìmxnhỏnhấtđểlãitrên(\d+)triệu$/);
 if(m){
 const n=Number(m[1]),scale=10**(m[2]!.split(",")[1]!.length),a=Number(m[2]!.replace(",",""));
 const b=Number(m[3])-Number(m[5]),c=Number(m[4]),target=Number(m[6])*1000*scale;
 const profit=(x:number)=>scale*(b*x-c)-a*x*x;
 if(n>100000||!Number.isSafeInteger(scale*(Math.abs(b)*n+c)+a*n*n+target))return;
 for(let x=1;x<=n;x++)if(profit(x)>target)return solution("Nhân đơn giá chi phí với x, đổi triệu sang nghìn rồi xét x nguyên tăng dần.","Lãi (nghìn đồng) = −"+m[2]+"x² + ("+b+")x − "+c+". Giá trị đầu vượt ngưỡng là "+q(profit(x),scale)+".","x = "+x);
 }
 m=t.match(/^tìmlợinhuậnlớnnhấtvớidoanhthu(\d+)x,chiphí(\d+,\d+)x\^3\+(\d+)x\+(\d+)trên\[(\d+),(\d+)\]theotriệuđồng$/);
 if(m){
 const l=Number(m[5]),h=Number(m[6]),b=Number(m[1])-Number(m[3]),a=frac(Number(m[2]!.replace(",","")),10**m[2]!.split(",")[1]!.length);
 if(l>h||!a.n)return;
 const root=Math.sqrt(b*a.d/(3*a.n));
 const x=b<=0?l:Math.max(l,Math.min(h,root));
 if(Number.isInteger(x))return solution("Lấy doanh thu trừ chi phí. Đạo hàm giảm trên miền x ≥ 0.","L′ = "+b+" − 3·"+m[2]+"x². Điểm tối ưu trên đoạn là x = "+x+".",q((b*x-Number(m[4]))*a.d-a.n*x**3,a.d)+" triệu đồng");
 }
 m=t.match(/^giámỗikgx,y,zcốđịnh\.(.+)\.tính(.+)$/);
 if(m){
 const rows=m[1]!.split(",").map(s=>s.match(/^(\d+)x\+(\d+)y\+(\d+)z=(\d+)$/)?.slice(1).map(Number)??[]);
 const w=m[2]!.match(/^(\d+)x\+(\d+)y\+(\d+)z$/)?.slice(1).map(Number);
 if(!w||rows.length!==3||rows.some(r=>r.length!==4||r.some(x=>x>9999)))return;
 function det(i=-1){
 const [[a,b,c],[d,e,f],[g,h,k]]=rows.map(r=>r.slice(0,3).map((v,j)=>i===j?r[3]!:v)) as [[number,number,number],[number,number,number],[number,number,number]];
 return a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g);
 }
 const D=det(),v=[0,1,2].map(det);
 const dot=(r:number[])=>v.reduce((s,x,i)=>s+x*r[i]!,0);
 if(!D||v.some(x=>x/D<0)||!rows.every(r=>dot(r)===D*r[3]!&&Number.isSafeInteger(dot(r))))return;
 return solution("Giải hệ bằng định thức, thế lại cả ba hóa đơn trước khi tính tổng.","Định thức = "+D+". (x; y; z) = ("+v.map(x=>q(x,D)).join("; ")+").","Tổng = "+q(dot(w),D));
 }
}

function geometry(t:string){
 let m=t.match(/^tínhchiềucaochóp(?:tứgiác|tamgiác)?cóthểtích(\d*)a\^3vàdiệntíchđáy(\d*)a\^2$/);
 if(m&&Number(m[1]||1)&&Number(m[2]||1))return solution("Với a > 0, V = Sđáy·h/3.","h = 3V/Sđáy = "+q(3*Number(m[1]||1),Number(m[2]||1))+"a");
 m=t.match(/^a\((-?\d+);(-?\d+);(-?\d+)\),b\((-?\d+);(-?\d+);(-?\d+)\),vectơmbbằng(\d+)lầnvectơma\.tínhom$/);
 if(m){
 const k=Number(m[7]);
 if(k===1)return;
 const v=m.slice(1,4).map((x,i)=>k*Number(x)-Number(m![4+i]));
 const s=v.reduce((a,x)=>a+x*x,0);
 if(!Number.isSafeInteger(s))return;
 const dist=Number.isInteger(Math.sqrt(s))?q(Math.sqrt(s),Math.abs(k-1)):"√("+q(s,(k-1)**2)+")";
 return solution("B − M = k(A − M) nên M = (kA − B)/(k − 1).","M = ("+v.map(x=>q(x,k-1)).join("; ")+")","OM = "+dist);
 }
 m=t.match(/^viếtđườngthẳngqua[a-z]\((-?\d+);(-?\d+);(-?\d+)\)vuônggócmặtphẳng([+\-\dxyz]+)=0$/);
 if(m){
 const parts=m[4]!.match(/^([+-]?\d*x)?([+-]\d*y)?([+-]\d*z)?([+-]\d+)?$/);
 if(!parts)return;
 const n=parts.slice(1,4).map(x=>x?(/^[+-]?[xyz]$/.test(x)?(x.startsWith("-")?-1:1):Number(x.slice(0,-1))):0);
 if(n.some(Boolean))return solution("Dùng pháp tuyến của mặt phẳng làm vectơ chỉ phương.","(x; y; z) = ("+m.slice(1,4).join("; ")+") + t("+n.join("; ")+"), t ∈ ℝ.");
 }
 m=t.match(/^lậpphươngabcd\.mnpqcạnh(\d+),etrungđiểmab\.tínhkhoảngcáchptới\(med\)đến0,01$/);
 if(m&&Number(m[1]))return solution("Chọn A làm gốc, các trục theo AB, AD, AM. Gọi cạnh là a.","Mặt phẳng qua ba giao điểm trục có dạng 2x+y+z=a. P(a;a;a) nên d=3a/√6.","d ≈ "+(3*Number(m[1])/Math.sqrt(6)).toFixed(2));
 m=t.match(/^chópcụtđềuđáyvuôngcạnh(\d+,\d+)và(\d+,\d+)cmcao(\d+,\d+)cmbịkhoétchỏmnhỏcủacầubánkính(\d+,\d+)cm,đáychỏmbánkính(\d+,\d+)cm\.thểtíchcònlạitới0,1cm\^3$/);
 if(m){
 const a=num(m[1]!),b=num(m[2]!),h=num(m[3]!),r=num(m[4]!),u=num(m[5]!);
 const z=r-Math.sqrt(r*r-u*u);
 if(!(z>0&&z<=h&&2*u<=Math.min(a,b))||Math.max(a,b,h,r)>1000)return;
 const v=h*(a*a+a*b+b*b)/3-Math.PI*z*z*(r-z/3);
 return solution("Trừ thể tích chỏm cầu khỏi khối chóp cụt.","Chiều cao chỏm z = R − √(R²−r²) ≈ "+z.toFixed(5)+" cm.","V = h(a²+ab+b²)/3 − πz²(R−z/3) ≈ "+v.toFixed(1)+" cm³");
 }
}

function other(t:string){
 let m=t.match(/^đồthịphântuyếntínhtiếnravôcựckhixtiếntới(-?\d+)vàtiếntới(-?\d+)khixravôcực\.xácđịnhtiệmcận(đứng|ngang)$/)
 ??t.match(/^hàmphântuyếntínhtiếnđến(-?\d+)ởcảhaiđầuvôcựcvàgiánđoạnở(-?\d+)\.tìmtiệmcận(ngang)$/);
 if(m){
 const horizontal=m[3]==="ngang";
 return solution(horizontal?"Lấy giới hạn khi x ra vô cực.":"Tìm nơi giá trị hàm tiến ra vô cực.",horizontal?"y = "+(t.startsWith("hàm")?m[1]:m[2]):"x = "+m[1]);
 }
 m=t.match(/^trong(\(-?\d+,-?\d+\)(?:,\(-?\d+,-?\d+\))*)cặpnàothỏax\+y([<>])(-?\d+)vàx-y([+-]\d+)([<>])(-?\d+)$/);
 if(m){
 const check=(a:number,op:string,b:number)=>op==="<"?a<b:a>b;
 const good=[...m[1]!.matchAll(/\((-?\d+),(-?\d+)\)/g)].filter(p=>{
 const x=Number(p[1]),y=Number(p[2]);
 return check(x+y,m![2]!,Number(m![3]))&&check(x-y+Number(m![4]),m![5]!,Number(m![6]));
 });
 return solution("Thế từng cặp vào cả hai bất phương trình, loại nếu có dấu bằng.",good.map(p=>p[0]).join(", ")||"Không có cặp thỏa mãn.");
 }
 m=t.match(/^giảilog_\(1\/([2-9])\)\(x([+-]\d+)\)([<>])(-?[0-9])$/);
 if(m){
 const b=Number(m[1]),k=Number(m[4]),l=-Number(m[2]),d=b**Math.max(0,k),h=q(l*d+b**Math.max(0,-k),d);
 return solution("Điều kiện x > "+l+". Cơ số thuộc (0;1) nên đảo chiều khi bỏ log.",m[3]===">"?l+" < x < "+h:"x > "+h);
 }
 m=t.match(/^đồthịbậc4cóhaiđỉnh\((-?\d+),(-?\d+)\),\((-?\d+),(-?\d+)\),đáygiữa\((-?\d+),(-?\d+)\)\.đếmnghiệmf\(x\)=(-?\d+(?:,\d+)?)$/);
 if(m){
 const a=Number(m[2]),b=Number(m[4]),c=Number(m[6]),y=num(m[7]!);
 if(!(Number(m[1])<Number(m[5])&&Number(m[5])<Number(m[3])&&c<Math.min(a,b)))return;
 const heights=[-Infinity,a,c,b,-Infinity];
 const n=heights.filter((v,i)=>i&&Math.min(v,heights[i-1]!)<y&&Math.max(v,heights[i-1]!)>y).length+heights.filter(v=>v===y).length;
 return solution("Hai đầu đi xuống. Đếm giao điểm trên từng nhánh đơn điệu, tính mỗi cực trị trùng mức đúng một lần.","Các mức lần lượt là "+heights.map(x=>Number.isFinite(x)?x:"−∞").join(" → ")+".",n+" nghiệm");
 }
}
export function multiExam(raw:string){
 if(raw.length>350||/\d{7,}|\d\s+\d/.test(raw))return;
 const t=raw.normalize("NFC").toLowerCase().trim().replace(/[.?]$/,"").replace(/[−–]/g,"-").replace(/²/g,"^2").replace(/³/g,"^3").replace(/\s+/g,"");
 try{return probability(t)??cubic(t)??arrangements(t)??optimize(t)??geometry(t)??other(t)}catch{return}
}



