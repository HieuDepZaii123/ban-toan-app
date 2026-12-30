// Accept complete questions only. Keep constraints and reject unparsed suffixes.
function compare(a:number, op:string, b:number) {
  switch(op){
    case ">": return a>b;
    case "<": return a<b;
    case ">=": return a>=b;
    case "<=": return a<=b;
    default: return false;
  }
}
const factor=(s:string)=>s==="-"?-1:Number(s||1);
const sign=(n:number)=>n<0?String(n):"+"+n;

function algebra(s:string,hint:boolean) {
  const eq=s.replace(/^(?:giải(?:phươngtrình|pt)?|tìmxbiết|nghiệmcủaphươngtrình)/,"").replace(/làgì$/,"");
  if (/^[^=<>]+(?<![<>])=$/.test(eq)) return "Đề còn thiếu vế phải. Bạn hãy bổ sung biểu thức sau dấu bằng.";
  const zero=/^(?:0\*?x|x-x)=(-?\d{1,6})$/.exec(eq);
  if(zero) return hint?"Vế trái luôn bằng 0. Hãy so sánh vế phải với 0, không chia cho 0.":
    Number(zero[1])===0?"Hai vế đều bằng 0 với mọi x thực. Tập nghiệm là ℝ.":"Vế trái luôn bằng 0, vế phải khác 0. Phương trình vô nghiệm.";
  const bound=/^(.+?)(?:với|,|;)(?:điềukiện)?x(>=|<=|<|>)(-?\d{1,5})$/.exec(eq)
    ?? /^(.+?)\(x(>=|<=|<|>)(-?\d{1,5})\)$/.exec(eq);
  if(bound){
    const [,body,op,k]=bound;
    const line=/^(-?\d{0,5})x([+-]\d{1,5})?=(-?\d{1,5})$/.exec(body!.replace(/(\d)\*x/,"$1x"));
    const square=/^x\^2=(-?\d{1,6})$/.exec(body!);
    if(!line&&!square)return;
    const condition="x"+op+k;
    if(hint)return `Giải phương trình trên ℝ rồi chỉ giữ các nghiệm thỏa ${condition}.`;
    if(line){
      const a=factor(line[1]!),b=Number(line[2]||0),c=Number(line[3]);
      if(!a)return;
      const n=c-b;
      const good=compare(n*Math.sign(a),op!,Number(k)*Math.abs(a));
      const value=n%a===0?String(n/a):`${n*Math.sign(a)}/${Math.abs(a)}`;
      return `Chuyển vế được ${a}x = ${n}, suy ra x = ${value}. So với điều kiện ${condition}, ${good?"nghiệm này thỏa mãn.":"loại nghiệm này. Phương trình vô nghiệm."}`;
    }
    const n=Number(square![1]);
    if(n<0)return "Bình phương của số thực không âm nên phương trình vô nghiệm.";
    const r=Math.sqrt(n);
    if(!Number.isInteger(r))return;
    const roots=r?[-r,r]:[0];
    const kept=roots.filter(x=>compare(x,op!,Number(k)));
    return `Trên ℝ, nghiệm là ${roots.join(" và ")}. Lọc theo ${condition}. ${kept.length?"Tập nghiệm S = {"+kept.join("; ")+"}.":"Vô nghiệm."}`;
  }
  const log=/^log_?(\d{1,3})\(x([+-]\d{1,5})?\)=(-?\d{1,2})$/.exec(eq);
  if(log){
    const a=Number(log[1]), b=Number(log[2]||0), n=Number(log[3]);
    if(a<=1)return "Cơ số logarit phải dương và khác 1. Hãy kiểm tra lại cơ số.";
    if(hint)return "Đặt điều kiện đối số dương rồi dùng định nghĩa logarit để chuyển sang lũy thừa.";
    const p=a**Math.abs(n);
    if(!Number.isSafeInteger(p)||!Number.isSafeInteger(b*p)||!Number.isSafeInteger(p-b)||!Number.isSafeInteger(1-b*p))return;
    return `Điều kiện x > ${-b}. Theo định nghĩa logarit, x${b?sign(b):""} = ${a}^(${n}) = ${n<0?"1/"+p:p} > 0. Vậy x = ${n<0?(1-b*p)+"/"+p:p-b}.`;
  }
}

export function schoolTutor(text:string,hint:boolean) {
  if(text.length>600||/\d\s+\d/.test(text))return;
  const s=text.normalize("NFC").toLowerCase().replace(/\s+/g,"").replace(/[−–]/g,"-")
    .replace(/²/g,"^2").replace(/³/g,"^3").replace(/≥/g,">=").replace(/≤/g,"<=").replace(/[?.]$/,"")
    .replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-0x2080)).replace(/^hãy/,"")
    .replace(/^(?:tính|tìm)nghiệmcủa/,"nghiệmcủa").replace(/vớiđiềukiện/,"với")
    .replace(/vàx(?=[<>])/,"vớix").replace(/độclập,(?=p\(a\))/,"độclập")
    .replace(/sốhạngđầu(?:bằng|là)/,"u1=").replace(/côngsai(?:bằng|là)/,"d=")
    .replace(/(?:tìm|tính)sốhạngthứ(?=\d+$)/,"tínhu")
    .replace(/vectơ(ab|ba)cótọađộ(?:là)?$/,"tìmtọađộvectơ$1");
  if(/^(?:cho)?tamgiác[a-z]{3}[.,]?tínhdiệntích(?:củatamgiác[a-z]{3})?$|^tínhdiệntích(?:của)?tamgiác[a-z]{3}$/.test(s))
    return "Để tính diện tích tam giác, cần thêm dữ kiện. Bạn có độ dài đáy và chiều cao tương ứng, hoặc độ dài ba cạnh không?";
  const triangle=/^tínhdiệntíchtamgiác(?:[a-z]{3})?có(?:độdài)?đáy(?:là|bằng)?(\d{1,5})(mm|cm|dm|m|km)?(?:và|,)chiềucao(?:tươngứng)?(?:là|bằng)?(\d{1,5})(mm|cm|dm|m|km)?$/.exec(s);
  if(triangle){
    const base=Number(triangle[1]),height=Number(triangle[3]);
    if(triangle[2]!==triangle[4])return "Hãy đổi đáy và chiều cao về cùng đơn vị trước khi tính.";
    return triangleArea(base,height,triangle[2]??"",hint);
  }
  const signed=/^tìmx(dương|âm)(?:thỏamãn|biết|saocho)(.+)$/.exec(s);
  if(signed)return algebra(signed[2]+"vớix"+(signed[1]==="dương"?">":"<")+"0",hint);
  const answer=algebra(s,hint)??wordProblems(s,hint);
  if(answer)return answer;
  const prob=/^(?:cho)?(?:hai|2)biếncố(?:avàbđộclập|độclập(?:avàb)?)(?:cóxácsuất(?:thỏamãn|lầnlượt|là)?|có)?p\(a\)=(\d(?:[.,]\d{1,5})?)(?:và|,|;)p\(b\)=(\d(?:[.,]\d{1,5})?)[.,]?(?:tính|giátrịcủa)p\(a∩?b\)(?:bằng)?$/.exec(s)
    ?? /^(?:cho)?(?:hai|2)biếncốđộclậpcóxácsuất(?:lầnlượt)?(?:là)?(\d(?:[.,]\d{1,5})?)và(\d(?:[.,]\d{1,5})?)[.,]?tínhxácsuấtgiao$/.exec(s);
  if(prob){
    const a=Number(prob[1]!.replace(",",".")),b=Number(prob[2]!.replace(",","."));
    if(a>1||b>1)return "Xác suất phải nằm trong đoạn [0; 1]. Hãy kiểm tra lại dữ kiện.";
    return hint?"Hai biến cố độc lập nên xác suất giao bằng tích hai xác suất.":
      `Do A và B độc lập, P(A∩B) = P(A) × P(B) = ${a} × ${b} = ${Number((a*b).toFixed(10))}.`;
  }
  const seq=/^(?:cho)?cấpsốcộng(?:\(un\))?cóu_?1=(-?\d{1,6})(?:và|,)(?:côngsai)?d=(-?\d{1,6})[.,]?(?:tính|giátrịcủa)u_?(\d{1,5})(?:bằng)?$/.exec(s);
  if(seq&&Number(seq[3])>0){
    const a=Number(seq[1]),d=Number(seq[2]),n=Number(seq[3]);
    return hint?"Từ số hạng đầu đến số hạng thứ n có n−1 lần cộng công sai.":
      `Dùng uₙ = u₁ + (n−1)d. Suy ra u${n} = ${a} + (${n}−1) × (${d}) = ${a+(n-1)*d}.`;
  }
  const geo=/^(?:cho)?cấpsốnhân(?:\(un\))?cósốhạngđầuu_?1(?:khác0)?vàcôngbộiq(?:>1)?[.,]?(?:viết|tính)u_?([1-9]\d{0,3})theou_?1vàq$/.exec(s);
  if(geo)return hint?"Đếm số lần nhân công bội từ số hạng đầu.":
    `Mỗi bước nhân với q. Sau ${Number(geo[1])-1} bước, u${geo[1]} = u₁${geo[1]==="1"?"":" · q^"+(Number(geo[1])-1)}.`;
  const vec=/^(?:trongkhônggian(?:vớihệtọađộ)?oxyz,?)?(?:cho)?(?:haiđiểm)?a\((-?\d{1,5});(-?\d{1,5});(-?\d{1,5})\)(?:và|,)b\((-?\d{1,5});(-?\d{1,5});(-?\d{1,5})\)[.,]?(?:tìm|tính)tọađộ(?:của)?vec?tơ(ab|ba)$/.exec(s.replace("véc","vec"));
  if(vec){
    const direction=vec[7]==="ab"?1:-1;
    const values=[1,2,3].map(i=>direction*(Number(vec[i+3])-Number(vec[i])));
    return hint?"Lấy từng tọa độ điểm cuối trừ tọa độ tương ứng của điểm đầu.":
      `Lấy tọa độ điểm cuối trừ điểm đầu theo thứ tự x, y, z. Vectơ ${vec[7]!.toUpperCase()} = (${values.join("; ")}).`;
  }
  const power=/^(?:hàmsố)?f\(x\)=(-?\d{0,5})x\^([1-9]\d?)là(?:một)?nguyênhàmcủahàmsốnào(?:sauđây)?$/.exec(s);
  if(power){
    const a=factor(power[1]!),n=Number(power[2]);
    return hint?"Nếu F là nguyên hàm của f thì f = F′. Hãy lấy đạo hàm của F.":
      `Vì F là nguyên hàm của f nên f(x) = F′(x). Dùng quy tắc lũy thừa, f(x) = ${a*n}${n===1||!a?"":n===2?"x":"x^"+(n-1)}.`;
  }
  const sum=/^chof['′]\(x\)=(x(?:\^[1-9]\d?)?)vàg['′]\(x\)=(x(?:\^[1-9]\d?)?)(?:trênr)?[.,]?tínhđạohàmcủay=f\(x\)([+-])g\(x\)$/.exec(s);
  if(sum)return hint?"Đạo hàm của tổng hoặc hiệu bằng tổng hoặc hiệu các đạo hàm.":
    `Áp dụng tính tuyến tính, y′ = f′(x) ${sum[3]} g′(x) = ${sum[1]} ${sum[3]} ${sum[2]}.`;
  const integral=/^cho∫f\(x\)dx=(sin|cos)x\+c[.,]?tính∫\[(-?\d{1,5})([+-])f\(x\)\]dx$/.exec(s);
  if(integral)return hint?"Tách tích phân theo tính tuyến tính và dùng nguyên hàm đã cho.":
    `Tách phần hằng và phần chứa f. Gộp hằng số tích phân, ta được ${integral[2]}x ${integral[3]} ${integral[1]} x + C.`;
  return groupedMedian(s,hint) ?? inequalities(s,hint) ?? cube(s,hint);
}

export function triangleArea(base:number,height:number,unit:string,hint:boolean){
  if(!(base>0&&height>0))return "Đáy và chiều cao của tam giác phải dương.";
  if(hint)return "Nhân độ dài đáy với chiều cao tương ứng rồi chia cho hai.";
  return "Diện tích bằng nửa tích đáy và chiều cao tương ứng. S = "+base+" × "+height+" / 2 = "+(base*height/2)+" "+(unit||"đơn vị")+"².";
}

export function singleDraw(total:number,count:number,group:string,hint:boolean){
  if(!total)return "Lớp không có học sinh để chọn.";
  if(hint)return "Nếu mỗi bạn có cùng khả năng được chọn, hãy chia số bạn thuộc nhóm cần tìm cho sĩ số lớp.";
  return "Giả sử mỗi bạn có cùng khả năng được chọn. Trong "+total+" bạn có "+count+" bạn "+group+". Xác suất bằng "+ratio(count,total)+".";
}

function ratio(n:number,d:number){
  let a=Math.abs(n),b=Math.abs(d);
  while(b)[a,b]=[b,a%b];
  return a===Math.abs(d)?String(n/d):String(n*Math.sign(d)/a)+"/"+Math.abs(d)/a;
}

function wordProblems(s:string,hint:boolean){
  const log=/^(?:tính|tìm)?logaritcơsố(\d{1,5})của(\d{1,9})$/.exec(s);
  if(log){
    const base=Number(log[1]),target=Number(log[2]);
    if(base<=1||!target)return "Với dữ kiện nguyên, cơ số phải lớn hơn 1 và đối số phải dương.";
    if(hint)return "Tìm số mũ để khi nâng cơ số lên lũy thừa đó, kết quả bằng đối số.";
    let value=1,n=0;
    while(value<target){value*=base;n++;}
    if(value===target)return "Vì "+base+"^"+n+" = "+target+" nên logarit cần tìm bằng "+n+".";
  }
  const draw=/^(?:một|1)?lớpcó(\d{1,4})(?:bạn|họcsinh)nam(?:,|và)(\d{1,4})(?:bạn|họcsinh)nữ\.chọnngẫunhiên(?:một|1)bạn\.(?:tính)?xácsuấtchọnđược(nam|nữ)(?:làbaonhiêu)?$/.exec(s);
  if(draw){
    const m=Number(draw[1]),f=Number(draw[2]),count=draw[3]==="nam"?m:f;
    return singleDraw(m+f,count,draw[3]!,hint);
  }
  const height=/^(?:một)?tamgiáccódiệntích(\d{1,5})(mm|cm|dm|m|km)\^2vàđáy(\d{1,5})\2\.chiềucao(?:tươngứng)?(?:bằng|là)baonhiêu$/.exec(s);
  if(height){
    const area=Number(height[1]),base=Number(height[3]);
    if(!area||!base)return "Diện tích và đáy phải dương.";
    if(hint)return "Từ công thức diện tích, nhân hai vế với 2 rồi chia cho độ dài đáy.";
    return "Từ S = ah/2 với a > 0, suy ra h = 2S/a = "+ratio(2*area,base)+" "+height[2]+".";
  }
  const pair=/^(?:cho)?cấpsốcộngcóu_?([1-9]\d{0,3})=(-?\d{1,5})(?:,|và)u_?([1-9]\d{0,3})=(-?\d{1,5})[.,]?(?:tính|tìm)u_?([1-9]\d{0,3})$/.exec(s);
  if(pair){
    const i=Number(pair[1]),a=Number(pair[2]),j=Number(pair[3]),b=Number(pair[4]),k=Number(pair[5]);
    if(i===j)return a===b?"Cần thêm số hạng ở vị trí khác để xác định công sai.":"Cùng một chỉ số nhưng có hai giá trị khác nhau. Hãy kiểm tra đề.";
    if(hint)return "Lấy hiệu giá trị hai số hạng chia cho hiệu chỉ số tương ứng để tìm công sai.";
    return "Công sai d = ("+b+" − ("+a+")) / ("+j+" − "+i+") = "+ratio(b-a,j-i)+
      ". Từ u"+i+" đi "+(k-i)+" bước, u"+k+" = "+a+" + ("+(k-i)+")d = "+ratio(a*(j-i)+(k-i)*(b-a),j-i)+".";
  }
}

function groupedMedian(s:string,hint:boolean){
  const match=/^(?:thờigianhọccủa)?(\d{1,6})họcsinhchianhóm((?:\[-?\d{1,5};-?\d{1,5}\),?)+)vớitầnsốlầnlượt([\d,]+)\.trungvịthuộcnhómnào$/.exec(s);
  if(!match)return;
  const groups=[...match[2]!.matchAll(/\[(-?\d+);(-?\d+)\)/g)];
  const counts=match[3]!.split(",").map(Number),n=Number(match[1]);
  if(!n||groups.length!==counts.length||counts.some(x=>!Number.isSafeInteger(x)||x<=0)||
    counts.reduce((a,b)=>a+b,0)!==n||groups.some((g,i)=>Number(g[1])>=Number(g[2])||(i>0&&Number(groups[i-1]![2])!==Number(g[1]))))return;
  if(hint)return "Cộng dồn tần số và tìm nhóm chứa vị trí giữa của mẫu.";
  let total=0;
  for(const [i,count] of counts.entries()){
    total+=count;
    if(total===n/2)return;
    if(total>n/2)return `Có ${n} quan sát. Tần số tích lũy tăng từ ${total-count} lên ${total}, vượt ${n/2}. Nhóm chứa trung vị là ${groups[i]![0]}.`;
  }
}

function inequalities(s:string,hint:boolean){
  const m=/^cặpsốnàolànghiệmcủahệx\+y([+-]\d{1,5})([<>])0vàx-y([+-]\d{1,5})([<>])0\?(.+)$/.exec(s);
  if(!m)return;
  const options=[...m[5]!.matchAll(/([a-d])\.\((-?\d{1,5});(-?\d{1,5})\)/g)];
  if(options.map(x=>x[1]).join("")!=="abcd"||options.map(x=>x[0]).join("")!==m[5])return;
  if(hint)return "Thay từng cặp vào cả hai bất phương trình. Chỉ giữ cặp thỏa đồng thời.";
  const rows=options.map(o=>{
    const x=Number(o[2]),y=Number(o[3]),a=x+y+Number(m[1]),b=x-y+Number(m[3]);
    return {label:o[1]!.toUpperCase(),a,b,ok:compare(a,m[2]!,0)&&compare(b,m[4]!,0)};
  });
  return "Giá trị hai vế trái theo thứ tự đề bài là "+rows.map(r=>`${r.label} (${r.a}; ${r.b})`).join(", ")+
    ". Thỏa cả hai điều kiện: "+(rows.filter(r=>r.ok).map(r=>r.label).join(", ")||"không có cặp nào")+".";
}

function cube(s:string,hint:boolean){
  const m=/^(?:cho)?hìnhlậpphươngabcd\.a'b'c'd'\.vectơnàobằngvectơ([a-d]'?[a-d]'?)\?(.+)$/.exec(s.replaceAll("′","'"));
  if(!m)return;
  const options=[...m[2]!.matchAll(/([a-d])\.([a-d]'?[a-d]'?)/g)];
  if(options.map(o=>o[1]).join("")!=="abcd"||options.map(o=>o[0]).join("")!==m[2])return;
  if(hint)return "Chọn A làm gốc, các trục theo AB, AD và AA′. So sánh hiệu tọa độ cuối và đầu của từng vectơ.";
  function delta(pair:string){
    const [a,b]=pair.match(/[a-d]'?/g)!;
    const point=(p:string)=>[Number(/[bc]/.test(p)),Number(/[cd]/.test(p)),Number(p.endsWith("'"))];
    const start=point(a!);
    return point(b!).map((n,i)=>n-start[i]!).join("; ");
  }
  const target=delta(m[1]!);
  const matches=options.filter(o=>delta(o[2]!)===target).map(o=>o[1]!.toUpperCase()+". "+o[2]!.toUpperCase());
  return `Lấy A làm gốc, đơn vị là cạnh khối lập phương, trục theo AB, AD, AA′. Vectơ ${m[1]!.toUpperCase()} có tọa độ (${target}). Lấy điểm cuối trừ điểm đầu, các phương án cùng tọa độ là ${matches.join(", ")||"không có"}.`;
}

// Check equivalence of consecutive linear equations using exact cross-products.
export function checkSchoolSteps(text:string){
  if(text.length>500||/\d\s+\d/.test(text))return;
  const steps=text.toLowerCase().replace(/\s+/g,"").replace(/−/g,"-").split(/=>|⇒|nên/);
  if(steps.length<2)return;
  const square=/^x\^2=(\d{1,6})$/.exec(steps[0]!);
  const proposed=/^x=(-?\d{1,6})$/.exec(steps[1]!);
  if(square&&proposed&&steps.length===2){
    const x=Number(proposed[1]);
    if(x*x!==Number(square[1]))return "Thay lại vào phương trình gốc, bình phương của giá trị này không bằng vế phải.";
    return x===0?"Đúng, 0 là nghiệm duy nhất.":"Giá trị này thỏa mãn nhưng còn thiếu nghiệm đối dấu.";
  }
  const equations=steps.map(step=>/^(-?\d{0,6})x([+-]\d{1,6})?=(-?\d{1,6})$/.exec(step));
  if(equations.some(e=>!e||!factor(e[1]!)))return;
  const first=equations[0]!;
  const a=factor(first[1]!),b=Number(first[2]||0),c=Number(first[3]);
  for(let i=1;i<equations.length;i++){
    const next=equations[i]!;
    const d=factor(next[1]!),n=Number(next[3])-Number(next[2]||0);
    if((c-b)*d!==n*a){
      const detail=d===1&&!next[2]?`Thay x = ${n} vào đề, vế trái bằng ${a*n+b}, vế phải bằng ${c}.`:"Kiểm tra lại phép chuyển vế và hệ số của x.";
      return `Sai ở phép biến đổi thứ ${i}. ${detail}`;
    }
  }
  return "Các phương trình tương đương vì sau khi chuyển vế và chia cho hệ số khác 0, chúng cho cùng giá trị x.";
}
