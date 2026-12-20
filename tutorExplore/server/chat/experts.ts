import weights from "./expertWeights.json" with {type:"json"};
import {frac,fPlain} from "./symbolicCore.ts";

type Term=[number,number[]];
const models=weights as Term[][][];
const prime=(n:number)=>{
 if(n<2)return false;
 for(let k=2;k*k<=n;k++)if(n%k===0)return false;
 return true;
};
const tasks:[RegExp,string,string][]=[
 [/^x\^3\+y\^3(?:biết|với)x\+y=(-?\d+)[,;]x\*?y=(-?\d+)$/,
 "Khai triển lập phương của tổng rồi tách hai hạng tử chéo.",
 "Trong ℝ, đặt S=x+y, P=xy. Điều kiện tồn tại là S²−4P ≥ 0. Khi đó x³+y³ = S³−3PS"],
 [/^bìnhphươngtrungtuyếntừ(?:đỉnh)?a(?:trong)?tamgiácabc(?:có|với)bc=(\d+)[,;]ca=(\d+)[,;]ab=(\d+)$/,
 "Gọi M là trung điểm BC. Dùng định lý Apollonius.",
 "AB²+AC² = 2AM²+BC²/2 nên AM² = (2AB²+2AC²−BC²)/4"],
 [/^(?:φ|phi)\((\d+)[*×·](\d+)\)$/,
 "Kiểm tra hai thừa số là số nguyên tố trước khi dùng hàm Euler.",
 "Với hai số nguyên tố phân biệt p,q, loại các bội của p hoặc q trong 1 đến pq, cộng lại pq đã bị loại hai lần. φ(pq) = pq−q−p+1"],
 [/^(?:số)?cáchchọn2(?:người|vịtrí)khôngkềnhautrong(?:một)?hàng(\d+)(?:người|vịtrí)$/,
 "Đếm tất cả các cặp không xét thứ tự rồi loại các cặp kề nhau.",
 "Hàng n vị trí có n−1 cặp kề nhau. Số cách = n(n−1)/2−(n−1)"],
 [/^xácsuấtrút2bicùngmàukhônghoànlạitừ(?:hộp)?(?:có)?(\d+)biđỏ(?:và|,)(\d+)bixanh$/,
 "Giả sử mọi cặp đồng khả năng và hộp chỉ chứa hai màu đã nêu. Tách hai trường hợp cùng đỏ và cùng xanh.",
 "Với r bi đỏ, b bi xanh, n=r+b, xác suất = [r(r−1)+b(b−1)]/[n(n−1)]"],
 [/^phươngsai(?:của)?\[(-?\d+)[,;](-?\d+)[,;](-?\d+)\]$/,
 "Dùng phương sai chia cho 3, lấy trung bình bình phương trừ bình phương trung bình.",
 "Với ba giá trị a,b,c, phương sai = (a²+b²+c²)/3−(a+b+c)²/9"],
 [/^(?:min|giátrịnhỏnhất(?:của)?)(\d+)x\^2([+-]\d+)x([+-]\d+)(?:trênℝ|vớix∈ℝ)$/,
 "Hoàn thành bình phương, kiểm tra hệ số bậc hai dương.",
 "ax²+bx+c = a(x+b/(2a))²+c−b²/(4a). Giá trị nhỏ nhất = c−b²/(4a)"],
 [/^(?:vết|tr)(?:của)?a\^2(?:với|biết)a=\[(-?\d+),(-?\d+);(-?\d+),(-?\d+)\]$/,
 "Chỉ cần nhân hàng với cột tương ứng để lấy hai phần tử đường chéo.",
 "Với A=[a,b;c,d], tr(A²) = (a²+bc)+(cb+d²)"]
];
export function expert(s:string){
 if(s.length>240||/\d\s+\d/.test(s))return null;
 const t=s.toLowerCase().trim().replace(/[.?]$/,"").replace(/^(?:tính|tìm) /,"").replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3").replace(/\s/g,"");
 for(const [i,[pattern,hint,why]] of tasks.entries()){
  const match=t.match(pattern);
  if(!match)continue;
  const x=match.slice(1).map(Number);
  if(x.some(v=>Math.abs(v)>9999))return null;
  const [a=0,b=0,c=0]=x;
  if([a*a<4*b,2*Math.max(a,b,c)>=a+b+c||Math.min(a,b,c)<=0,
    a===b||!prime(a)||!prime(b),a<2,a+b<2,false,a<=0,false][i])return null;
  const evalPoly=(p:Term[])=>p.reduce((sum,[k,indices])=>sum+indices.reduce((v,j)=>v*x[j]!,k),0);
  const [p,q]=models[i]!;
  const n=evalPoly(p!),d=evalPoly(q!);
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)return null;
  const value=fPlain(frac(n,d));
  return {i,value,hint,full:hint+"\n"+why+" = "+value+"."+(i===6?" Dấu bằng khi x = "+fPlain(frac(-b,2*a))+".":"")};
 }
 return null;
}
