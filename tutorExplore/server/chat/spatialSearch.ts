import {frac,fPlain} from "./symbolicCore.ts";
type V=number[];
const sub=(x:V,y:V)=>x.map((v,i)=>v-y[i]!);
const add=(x:V,y:V)=>x.map((v,i)=>v+y[i]!);
const scale=(x:V,k:number)=>x.map(v=>v*k);
const dot=(x:V,y:V)=>x.reduce((s,v,i)=>s+v*y[i]!,0);
const cross=(x:V,y:V)=>[0,1,2].map(i=>x[(i+1)%3]!*y[(i+2)%3]!-x[(i+2)%3]!*y[(i+1)%3]!);
const zero=(x:V)=>x.every(v=>v===0);
const same=(x:V,y:V)=>zero(sub(x,y));
const q=(a:number,b=1)=>fPlain(frac(a,b));
const point=(x:V,d:number)=>"("+x.map(v=>q(v,d)).join("; ")+")";
const answer=(hint:string,...body:string[])=>({hint,full:[hint,...body].join("\n")});
const root=(n:number,d:number)=>{
 const f=frac(n,d);
 return Number.isInteger(Math.sqrt(f.n))&&Number.isInteger(Math.sqrt(f.d))?q(Math.sqrt(f.n),Math.sqrt(f.d)):"√("+fPlain(f)+")";
};

// Independent constructions: solve the two orthogonality equations and project onto the common normal.
export function closest(A:V,u:V,B:V,v:V){
 const w=sub(B,A),n=cross(u,v),D=dot(n,n);
 if(!D)return;
 const t=dot(w,u)*dot(v,v)-dot(w,v)*dot(u,v);
 const s=dot(w,u)*dot(u,v)-dot(w,v)*dot(u,u);
 const P=add(scale(A,D),scale(u,t)),Q=add(scale(B,D),scale(v,s));
 const delta=sub(Q,P),projection=scale(n,dot(n,w));
 if(![...P,...Q,...projection,D].every(Number.isSafeInteger)||!same(delta,projection)||dot(delta,u)||dot(delta,v))return;
 return {P,Q,D,square:frac(dot(w,n)**2,D)};
}
function solid(t:string){
 const box=t.includes("abcd.a'b'c'd'");
 const prism=t.includes("abc.a'b'c'");
 if(!box&&!prism)return;
 const base:Record<string,V>={a:[0,0,0],b:[1,0,0],c:box?[1,1,0]:[0,1,0]};
 if(box)base.d=[0,1,0];
 const pts:Record<string,V>={...base};
 for(const [p,x] of Object.entries(base))pts[p+"'"]=add(x,[0,0,1]);
 const labels=(s:string)=>s.match(/[a-d]'?/g)??[];
 function vect(s:string){
 const [a,b]=labels(s);
 if(!a||!b||!pts[a]||!pts[b]||a+b!==s||a===b)throw Error();
 return sub(pts[b]!,pts[a]!);
 }
 const h="Gán tọa độ theo ba cạnh độc lập rồi so sánh các vectơ.";
 let m=t.match(/^vớilăngtrụabc\.a'b'c',rútgọntổngvectơ([a-c']+)và([a-c']+)$/);
 if(m){
 const sum=add(vect(m[1]!),vect(m[2]!));
 if(zero(sum))return answer(h,"Vectơ không.");
 for(const a of Object.keys(pts))for(const b of Object.keys(pts))if(a!==b&&same(vect(a+b),sum))return answer(h,"Tổng có tọa độ "+point(sum,1)+" theo cơ sở AB, AC, AA′.","Vectơ "+(a+b).toUpperCase());
 }
 m=t.match(/^lậpphươngabcd\.a'b'c'd',trong([a-d',]+),vectơnàobằng([a-d']+)$/);
 if(m){
 const target=vect(m[2]!);
 const choices=m[1]!.split(",").filter(x=>same(vect(x),target));
 if(choices.length)return answer(h,"Tọa độ theo AB, AD, AA′ là "+point(target,1)+".",choices.join(", ").toUpperCase());
 }
 m=t.match(/^tronghìnhhộpabcd\.a'b'c'd',chọnmặtphẳngsongsong([a-d']+)trong([a-d'(),]+)$/);
 if(m){
 const dir=vect(m[1]!),start=pts[labels(m[1]!)[0]!]!;
 const options=m[2]!.split(",").filter(x=>{
 const names=labels(x);
 if("("+names.join("")+")"!==x||names.length<3||new Set(names).size!==names.length)throw Error();
 const origin=pts[names[0]!]!,edges=names.slice(1).map(k=>sub(pts[k]!,origin));
 const normal=cross(edges[0]!,edges[1]!);
 if(zero(normal)||edges.some(e=>dot(normal,e)))throw Error();
 return !dot(normal,dir)&&!!dot(normal,sub(start,origin));
 });
 if(options.length)return answer(h,"Giữ mặt phẳng chứa hướng của đường thẳng nhưng không chứa điểm đầu.",options.join(", ").toUpperCase());
 }
}
export function spatial(raw:string){
 if(raw.length>350||/\d{5,}|\d\s+\d/.test(raw))return;
 const t=raw.toLowerCase().trim().replace(/[.?]$/,"").replace(/\s+/g,"").replace(/−/g,"-").replace(/²/g,"^2");
 try{
 const choice=solid(t);if(choice)return choice;
 let m=t.match(/^tìmmặtcầunhỏnhấttiếpxúchaiđườngqua\(([-\d,]+)\),\(([-\d,]+)\)cóhướngtươngứng\(([-\d,]+)\),\(([-\d,]+)\)$/);
 if(m){
 const vs=m.slice(1).map(x=>x.split(",").map(Number));
 if(vs.some(x=>x.length!==3||x.some(v=>!Number.isInteger(v)||Math.abs(v)>50)))return;
 const r=closest(vs[0]!,vs[2]!,vs[1]!,vs[3]!);
 if(!r||!r.square.n)return;
 return answer("Đường kính ít nhất bằng khoảng cách giữa hai đường. Lấy đoạn vuông góc chung làm đường kính.",
 "Hai chân là "+point(r.P,r.D)+" và "+point(r.Q,r.D)+". Đã kiểm tra lại bằng tích có hướng.",
 "Tâm "+point(add(r.P,r.Q),2*r.D)+", R = "+root(r.square.n,4*r.square.d));
 }
 m=t.match(/^chóps\.abcdđáyvuôngcạnh(\d*)a,savuônggócđáy,sa=a√(\d+)\.tínhkhoảngcáchtừctới\(sbd\)$/);
 if(m){
 const l=Number(m[1]||1),k=Number(m[2]);
 if(!k||!l)return;
 return answer("Dùng A làm gốc, AB, AD, AS là ba hướng trục, a > 0.","Đặt cạnh đáy là L, chiều cao H. Mặt phẳng x/L+y/L+z/H=1, điểm C(L;L;0).","d = LH/√(2H²+L²) = "+root(l*l*k,2*k+l*l)+"a");
 }
 m=t.match(/^chóps\.abccóabcvuôngcântạia,bc=(\d*)a,savuôngđáyvàdàia√(\d+)\.tínhgócgiữa\(sbc\)vàđáy$/);
 if(m){
 const b=Number(m[1]||1),k=Number(m[2]);
 if(!b||!k)return;
 const v=4*k/(b*b);
 return answer("Gọi H là trung điểm BC. AH và SH đều vuông góc BC.","AH = BC/2, tan góc SHA = SA/AH = "+root(4*k,b*b)+".",v===3?"60°":v===1?"45°":3*v===1?"30°":"arctan("+root(4*k,b*b)+")");
 }
 m=t.match(/^lăngtrụđứngabc\.a'b'c',abcvuôngcântạia,ab=(\d*)a\.\(a'bc\)nghiêng(30|45|60)độvớiđáy\.tínhthểtích$/);
 if(m){
 const l=Number(m[1]||1),angle=Number(m[2]);if(!l)return;
 return answer("Gọi H là trung điểm BC. AH = AB/√2, chiều cao bằng AH nhân tang góc nghiêng.","V = AB²·AA′/2 = "+root(l**6*(angle===60?3:1),8*(angle===30?3:1))+"a³");
 }
 m=t.match(/^chóps\.abcđáyvuôngcântạia,ab=(\d*)a,sabđềutrongmặtphẳngvuônggócđáy\.tínhdiệntíchcầungoạitiếp$/);
 if(m){
 const k=Number(m[1]||1);if(!k)return;
 return answer("Gọi cạnh AB là L. Tâm cầu thuộc đường vuông góc (SAB) qua tâm tam giác đều SAB.","Khoảng lệch khỏi (SAB) là AC/2 = L/2. R² = L²/3 + L²/4.","4πR² = "+q(7*k*k,3)+"πa²");
 }
 m=t.match(/^chóps\.abcdđáythoiab=(\d+),gócabc=(\d+)°,chânđườngcaolàtrọngtâmabc,chiềucao√(\d+)\.tínhkhoảngcáchacvàsdtới0,01$/);
 if(m){
 const b=Number(m[1]),angle=Number(m[2]),h=Math.sqrt(Number(m[3]));
 if(!b||!angle||angle>=180||!h)return;
 const x=b*Math.cos(angle*Math.PI/360);
 return answer("Chiếu vuông góc dọc AC lên mặt phẳng qua BD và S. AC thành trung điểm O của BD.","OD = AB·cos(ABC/2), hình chiếu chân đường cao cách O một đoạn OD/3 về phía B. Dùng diện tích tam giác OSD.","d = OD·h/√(h²+(4OD/3)²) ≈ "+(x*h/Math.hypot(h,4*x/3)).toFixed(2));
 }
 m=t.match(/^quaynửatrênelipx\^2\/(\d+(?:,\d+)?)\+y\^2=1quanhoxcùngphầntớitrụcrồikhoanxuyênđồngtrụcbánkính(\d+(?:,\d+)?)\.(?:tính)?thểtíchcònlạitới0,01$/);
 if(m){
 const a=Math.sqrt(Number(m[1]!.replace(",","."))),r=Number(m[2]!.replace(",","."));
 if(!a||r>=1)return;
 return answer("Dùng lát cắt vành khăn nơi 1−x²/a² ≥ r², a là bán trục theo Ox.","Tích phân π(1−r²−x²/a²) trên đoạn đối xứng có đầu phải a√(1−r²).","V = 4πa(1−r²)^(3/2)/3 ≈ "+(4*Math.PI*a*(1-r*r)**1.5/3).toFixed(2));
 }
 }catch{return}
}


