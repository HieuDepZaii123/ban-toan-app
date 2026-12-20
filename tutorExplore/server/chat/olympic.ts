import net from "./imo-weights.json" with {type:"json"};
const tactics:Record<string,string>={
 have:"lập bổ đề trung gian",obtain:"rút hệ quả từ giả thiết",rw:"thay bằng biểu thức tương đương",simp:"rút gọn với điều kiện xác định",apply:"quy về định lý đã biết",exact:"đối chiếu với bổ đề",calc:"lập chuỗi biến đổi",by_cases:"chia trường hợp",by_contra:"phản chứng",induction:"quy nạp",ring:"khai triển đa thức",linarith:"tổ hợp tuyến tính",nlinarith:"xét dấu đa thức",norm_num:"tính các hằng số",positivity:"kiểm tra tính dương",field_simp:"khử mẫu khác 0",constructor:"tách mục tiêu",intro:"ghi giả thiết",refine:"tách bổ đề",use:"tìm nhân chứng",omega:"xét điều kiện số nguyên"};
function project(x:number[],m:number[][]){
 return m[0]!.map((_,j)=>x.reduce((s,v,i)=>s+v*m[i]![j]!,0));
}
export function proofNote(s:string){
 if(!/olympic|\bimo\b|chứng minh|bất đẳng thức/i.test(s))return "";
 const p=s.toLowerCase().replaceAll("nguyên tố cùng nhau","Coprime").replaceAll("số nguyên","ℤ").replaceAll("số thực","ℝ").replaceAll("số tự nhiên","ℕ").replaceAll("chia hết","∣").replaceAll(">=","≥").replaceAll("<=","≤").replaceAll("²","^2").replaceAll("mọi","∀");
 const x=[...net.symbols.map(t=>Number(p.includes(t))),...net.v.map(()=>0),1,1];
 const scores=project(project(x,net.W).map(Math.tanh),net.U);
 const ideas=net.v.map((v,i)=>({v,n:scores[i]!})).sort((a,b)=>b.n-a.n).slice(0,3).map(r=>tactics[r.v]);
 return "\nOptional proof ideas only: "+ideas.join(", ")+". Verify independently. Check the domain, degenerate cases, equality and all quantifiers. Try to disprove first. If a step is missing identify it explicitly. Do not describe these suggestions as a proof.";
}
const solution=(hint:string,body:string)=>({hint,full:hint+"\n"+body});
function gcd(a:number,b:number):number{return b?gcd(b,a%b):Math.abs(a)}
export function olympic(s:string){
 const t=s.replace(/[−–]/g,"-").replace(/²/g,"^2").replace(/\s+/g," ").trim();
 if(/^(?:giải |gợi ý )?(?:bài )?imo 1988 (?:q|bài |câu )6$/.test(t)){
 return solution("IMO 1988 Q6. Với a,b nguyên dương và k = (a²+b²)/(ab+1) nguyên, chứng minh k chính phương. Hãy giữ b cố định và xét nghiệm thứ hai theo Viète.",
 "Giả sử có phản ví dụ với a+b nhỏ nhất, đổi vai để a ≥ b. Phương trình X²−kbX+b²−k=0 có nghiệm a và c=kb−a nguyên, ac=b²−k.\nNếu c<0 thì k=b²−ac ≥ b²+a>a, trái với kb<a. Nếu c=0 thì k=b², vô lý. Vậy c>0 và ac=b²−k<b², nên c<b. Cặp (b,c) cho cùng thương k nhưng tổng nhỏ hơn. Mâu thuẫn.");
 }
 if(/^(?:giải |gợi ý )?(?:bài )?imo 2001 (?:q|bài |câu )2$/.test(t)){
 return solution("IMO 2001 Q2. Với a,b,c > 0, chứng minh tổng tuần hoàn a/√(a²+8bc) ≥ 1. Đặt x=a^(2/3), y=b^(2/3), z=c^(2/3).",
 "Đặt S=x²+y²+z². Ta có S²−x⁴=2x²(y²+z²)+(y²+z²)² ≥ 4x²yz+4y²z² ≥ 8x(yz)^(3/2) theo AM–GM. Do đó S² ≥ x(a²+8bc). Lấy căn dương và dùng a√x = x² cho a/√(a²+8bc) ≥ x²/S. Cộng ba bất đẳng thức được 1 ở vế phải. Dấu bằng khi và chỉ khi x=y=z, tức a=b=c.");
 }
 if(/\d +\d/.test(t))return null;
 const q=t.replaceAll(" ","");
 const m=q.match(/^(?:chứngminh)?(?:vớimọinnguyêndương,?)?(\d{1,4})n\+(\d{1,4})và(\d{1,4})n\+(\d{1,4})nguyêntốcùngnhau(?:vớimọinnguyêndương)?$/);
 if(m||/^(?:giải)?imo1959(?:q|bài|câu)1$/.test(q)){
 const [a,b,c,d]=(m?m.slice(1).map(Number):[21,4,14,3]) as [number,number,number,number];
 const g=gcd(a,c);
 if(!g||Math.abs(a*d-c*b)!==g)return null;
 return solution("Xét ước chung của A = "+a+"n + "+b+" và B = "+c+"n + "+d+". Khử n bằng tổ hợp tuyến tính.",
 "Với n nguyên, mọi ước chung dương của A và B đều là ước của "+a/g+"B − "+c/g+"A = "+(a*d-c*b)/g+". Do đó ước chung dương duy nhất là 1.");
 }
 // Complete squares exactly for homogeneous quadratic forms, with integer pivots.
 const match=q.match(/^(?:chứngminh)?vớimọia,b,c(?:∈r|∈ℝ|thực|làsốthực),?([0-9abc^+*-]+)(?:>=|≥)([0-9abc^+*-]+)$/);
 if(!match)return null;
 const vars=["a","b","c"];
 let M=vars.map(()=>[0,0,0] as number[]);
 for(const side of [1,2]){
 const src=match[side]!;
 const terms=src.match(/[+-]?[^+-]+/g);
 if(!terms||terms.length>12||terms.join("")!==src)return null;
 for(const term of terms){
 const r=term.match(/^([+-]?)(?:(\d{1,2})\*?)?([abc])(?:\^2|\*?([abc]))$/);
 if(!r)return null;
 const i=vars.indexOf(r[3]!),j=vars.indexOf(r[4]??r[3]!);
 const v=(side===1?1:-1)*(r[1]==="-"?-1:1)*Number(r[2]??1);
 M[i]![j]!+=v;M[j]![i]!+=v;
 }
 }
 const squares:string[]=[],conditions:string[]=[];
 let scale=2;
 for(let k=0;k<3;k++){
 const pivot=M[k]![k]!;
 if(pivot<0)return null;
 if(!pivot){if(M[k]!.some(Boolean))return null;continue}
 const row=M[k]!;
 const f=row.map((v,i)=>v?"("+v+")"+vars[i]:"").filter(Boolean).join(" + ");
 if(!Number.isSafeInteger(scale*pivot))return null;
 squares.push("["+f+"]²/"+(scale*pivot)); conditions.push(f+" = 0");
 if(k===2)break;
 M=M.map((line,i)=>line.map((v,j)=>pivot*v-row[i]!*row[j]!));
 scale*=pivot;
 }
 if(!squares.length)return null;
 return solution("Chuyển hết sang trái rồi hoàn thành bình phương lần lượt theo a, b, c.",
 "Hiệu hai vế bằng "+squares.join(" + ")+" ≥ 0 vì các mẫu dương. Dấu bằng khi và chỉ khi đồng thời "+conditions.join(", ")+".");
}

