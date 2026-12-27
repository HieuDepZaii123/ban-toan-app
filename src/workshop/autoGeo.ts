import { proofsK12 } from "./k12Proofs.ts";
import {constructText} from "./constraintDrawing.ts";

type V = Record<string,bigint>;
const add=(a:V,b:V,k=1n,l=1n)=>{
  const r:V={};
  for(const key of new Set([...Object.keys(a),...Object.keys(b)])){
    const v=k*(a[key]??0n)+l*(b[key]??0n);
    if(v) r[key]=v;
  }
  return r;
};
const empty=(v:V)=>!Object.keys(v).length;
function gcd(a:bigint,b:bigint):bigint{return b?gcd(b,a%b):a<0n?-a:a}
function simplify(v:V){
  const d=Object.values(v).reduce(gcd,0n)||1n;
  return Object.fromEntries(Object.entries(v).map(([k,n])=>[k,n/d]));
}
// Symmetric dot product or alternating 2D determinant in the free point basis.
function product(a:V,b:V,det=false){
  let r:V={};
  for(const x in a)for(const y in b){
    if(det&&x===y)continue;
    r=add(r,{[x<y?x+y:y+x]:a[x]!*b[y]!*(det&&x>y?-1n:1n)});
  }
  return r;
}
function format(v:V,op=""){
  return Object.entries(v).sort().map(([k,n])=>{
    const name=op?k[0]+op+k[1]:k;
    return (n<0n?" − ":" + ")+(n===1n||n===-1n?"":String(n<0n?-n:n))+name;
  }).join("").replace(/^ \+ /,"").trim()||"0";
}
// Fraction-free elimination. Carry the combination of original premises
// and replay it from scratch before accepting a zero remainder.
function certificate(goal:V,inputs:V[]){
  const basis:{pivot:string; row:V; weights:V}[]=[];
  function reduce(row:V,weights:V){
    for(const b of basis){
      const k=row[b.pivot];
      if(!k)continue;
      const n=b.row[b.pivot]!;
      row=add(row,b.row,n,-k);
      weights=add(weights,b.weights,n,-k);
      const d=[...Object.values(row),...Object.values(weights)].reduce(gcd,0n);
      if(d>1n)for(const v of [row,weights])for(const key in v)v[key]=v[key]!/d;
    }
    return {row,weights};
  }
  inputs.forEach((row,i)=>{
    const b=reduce(row,{[i]:1n});
    const pivot=Object.keys(b.row)[0];
    if(pivot)basis.push({...b,pivot});
  });
  const {row,weights}=reduce(goal,{T:1n});
  if(!empty(row)||!weights.T)return null;
  const w=simplify(weights);
  const check=inputs.reduce((r,v,i)=>add(r,v,1n,w[i]??0n),add({},goal,1n,w.T!));
  return empty(check)?w:null;
}

export const geoExamples=[
  "Cho tam giác ABC. M, N lần lượt là trung điểm của AB và AC. Chứng minh MN song song BC.",
  "Cho tam giác ABC cân tại A. M là trung điểm BC. Chứng minh AM vuông góc BC.",
  "Cho tam giác ABC vuông tại A. M là trung điểm BC. Chứng minh MA = MB.",
  "Cho hình bình hành ABCD. M là trung điểm AC. Chứng minh M là trung điểm BD.",
  "Cho tam giác ABC. G là trọng tâm ABC. M là trung điểm BC. Chứng minh A, G, M thẳng hàng.",
  "Cho tam giác ABC. AB = AC. P là trung điểm AB. Q là trung điểm AC. Chứng minh BP = CQ.",
  "Cho tam giác ABC. AB ⊥ BD. AC ⊥ CD. Chứng minh A, B, C, D đồng viên.",
  "Cho hình chữ nhật ABCD. Chứng minh A, B, C, D đồng viên.",
  "Cho tam giác ABC cân tại A. M là trung điểm BC. Chứng minh AM là phân giác góc BAC.",
  "Cho tam giác ABC. AH ⊥ BC. BH ⊥ AC. Chứng minh H là trực tâm tam giác ABC.",
  "Cho đường tròn tâm O qua A, B, C. PA là tiếp tuyến tại A của (O). PB là tiếp tuyến tại B của (O). Chứng minh PA = PB.",
  "Cho tam giác ABC. O là tâm ngoại tiếp tam giác ABC. Chứng minh O thuộc trung trực BC.",
  "Cho tam giác ABC. M là trung điểm AB. N là trung điểm AC. Chứng minh MN ∥ BC và AM = BM.",
  "Cho tứ diện ABCD. M là trung điểm AB. N là trung điểm AC. Chứng minh MN ∥ (BCD).",
  "Cho hình chóp S.ABC. M là trung điểm SA. N là trung điểm SB. P là trung điểm SC. Chứng minh (MNP) song song (ABC).",
  "Cho hình chóp S.ABC. SA vuông góc (ABC). Chứng minh (SAB) vuông góc (ABC).",
  "Cho tứ diện ABCD. AB ⊥ BC. AB ⊥ BD. Chứng minh AB ⊥ (BCD).",
  "Cho tam giác ABC. D chia BC theo tỉ số 2:3. E chia CA theo tỉ số 3:4. F chia AB theo tỉ số 2:1. Chứng minh AD, BE, CF đồng quy.",
  "Cho tam giác ABC. D là chân đường cao từ A. E là chân đường cao từ B. Chứng minh A, B, D, E đồng viên.",
  "Cho tam giác ABC. O là tâm ngoại tiếp ABC. H là trực tâm ABC. G là trọng tâm ABC. Chứng minh O, H, G thẳng hàng.",
  "Cho tứ diện ABCD. M là trung điểm AB. N là trung điểm AC. Tìm giao tuyến của (DMN) và (ABC).",
  "Cho tam giác ABC. M là trung điểm BC. Chứng minh 2AB² + 2AC² = 4AM² + BC².",
  "Cho hình bình hành ABCD. Chứng minh AC² + BD² = 2AB² + 2AD².",
  "Cho tứ diện ABCD. M là trung điểm AB. N là trung điểm CD. Chứng minh AC² + AD² + BC² + BD² = AB² + CD² + 4MN².",
  "Cho tứ giác lồi ABCD nội tiếp. Chứng minh AC.BD = AB.CD + AD.BC.",
  "Cho tam giác ABC. D đối xứng với A qua B. Chứng minh AD² = 4AB²."
];
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase()
  .replaceAll("Đ","D").replace(/\s+/g," ").trim();
const split=/\b(?:CHUNG MINH(?: RANG)?|CMR|CM(?= *:? +[A-Z]|:))\b\s*:?\s*/;
export function geometryRequest(s:string){return (split.test(normalize(s))||normalize(s).includes("TIM GIAO TUYEN"))&&/[A-Za-z]{2}/.test(s)}
const fail=(message:string)=>({proved:false,steps:[message],refs:[] as number[]});
// Internal division only. A zero or negative ratio cannot certify an interior point.
function ceva(data:string,target:string){
  const clauses=data.split(/[.;,]+/).map(s=>s.trim()).filter(Boolean);
  const abc=clauses.shift()?.match(/^TAM GIAC ([A-Z]{3})$/)?.[1];
  const lines=target.match(/^([A-Z]{2})[, ]+([A-Z]{2})[, ]+(?:VA )?([A-Z]{2}) DONG QUY$/)?.slice(1);
  const bad=()=>fail("Cần một tam giác và ba điểm chia trong trên ba cạnh. Ví dụ D chia BC theo tỉ số 2:3.");
  if(!abc||new Set(abc).size!==3||!lines||clauses.length!==3)return bad();
  const ratios=new Map<string,{x:string;n:bigint;d:bigint}>();
  for(const clause of clauses){
    const m=clause.match(/^([A-Z]) CHIA (?:TRONG )?([A-Z]{2}) THEO TI SO ([1-9]\d{0,5}) *[:/] *([1-9]\d{0,5})$/)
      ??clause.match(/^([A-Z]) LA TRUNG DIEM (?:CUA )?([A-Z]{2})$/);
    if(!m||abc.includes(m[1]!))return bad();
    const n=BigInt(m[3]??1),d=BigInt(m[4]??1),pair=m[2]!;
    ratios.set(pair,{x:m[1]!,n,d});
    ratios.set([...pair].reverse().join(""),{x:m[1]!,n:d,d:n});
  }
  const steps:string[]=[],rays:string[]=[],terms:string[]=[];
  let top=1n,bottom=1n;
  for(let i=0;i<3;i++){
    const a=abc[i]!,b=abc[(i+1)%3]!,c=abc[(i+2)%3]!,r=ratios.get(b+c);
    if(!r||!lines.some(l=>l===a+r.x||l===r.x+a))return bad();
    rays.push(a+r.x);top*=r.n;bottom*=r.d;
    terms.push("("+r.n+"/"+r.d+")");
    steps.push(r.x+" nằm giữa "+b+" và "+c+", nên "+b+r.x+"/"+r.x+c+" = "+r.n+"/"+r.d+".");
  }
  if(new Set(rays.map(x=>x[1])).size!==3)return bad();
  steps.push("Tích ba tỉ số là "+terms.join(" × ")+" = "+top+"/"+bottom+(top===bottom?" = 1.":" ≠ 1."));
  if(top!==bottom)return {proved:false,steps:[...steps,"Theo §60 Ceva, ba đường không đồng quy."],refs:[60]};
  steps.push("Dựng P là giao điểm hai đường "+rays[0]+" và "+rays[1]+" trong tam giác. Nối "+abc[2]+" với P, cắt "+abc.slice(0,2)+" tại F′.",
    "Theo §60 Ceva, điểm F′ chia trong cạnh theo đúng tỉ số đã cho. Điểm chia trong là duy nhất nên F′ trùng "+rays[2]![1]+". Vậy "+rays.join(", ")+" đồng quy tại P.");
  const fresh=[..."PIKJQRSTUV"].filter(x=>!rays.join("").includes(x));
  return {proved:true,steps:steps.map((s,i)=>i<4?s:s.replace(/\bP\b/g,fresh[0]!)),refs:[60]};
}

// Triple product in the affine basis of a nondegenerate tetrahedron.
// Each result equals this integer times the same nonzero oriented volume.
function triple(a:V,b:V,c:V,base:string){
  const [i,j,k]=base.slice(1).split("") as [string,string,string];
  const minor=(x:string,y:string)=>(b[x]??0n)*(c[y]??0n)-(b[y]??0n)*(c[x]??0n);
  return (a[i]??0n)*minor(j,k)-(a[j]??0n)*minor(i,k)+(a[k]??0n)*minor(i,j);
}

export function autoGeo(text:string):ReturnType<typeof fail>{
  if(text.length>900)return fail("Hãy rút gọn đề còn tối đa 900 ký tự.");
  if (/nội tiếp|đồng viên|noi tiep|dong vien/iu.test(text)) {
    try {
      const steps=constructText(text).proof;
      if(steps)return {proved:true,steps,refs:[]};
    } catch { /* The symbolic solver also handles non-triangle premises. */ }
  }
  const normalized=normalize(text.replace(/[\r\n]+/g,";")).replace(/\bTIM GIAO TUYEN\b/,"CHUNG MINH GIAO TUYEN");
  const parts=normalized.split(/\b(?:CHUNG MINH(?: RANG)?|CMR)\b/.test(normalized)
    ? /\b(?:CHUNG MINH(?: RANG)?|CMR)\b\s*:?\s*/ : /(?:^|[.;, ]) *CM\b(?= *:? *(?:[A-Z]|;)) *:? */);
  if(parts.length!==2)return fail("Hãy ghi giả thiết rồi viết “Chứng minh” và một kết luận.");
  const data=parts[0]!.replace(/HINH CHOP ([A-Z])\.([A-Z]{3})\b/g,"TU GIAC KHOI $1$2").replace(/\b(?:GOI|LAY) +(?=[A-Z]\b)/g,"")
    .replace(/DUONG TRON (?:TAM ([A-Z])|\(([A-Z])\)) (?:DI )?QUA ([A-Z](?:(?:, *| VA )[A-Z]\b){1,5})/g,
      (_,x,y,ps:string)=>"TRON "+(x||y)+" "+ps.replace(/ VA |[, ]/g,"")).replace(/^CHO /,"").replace(/Δ/g,"TAM GIAC ")
    .replace(/([A-Z])(?:, | VA )([A-Z]) (?:LAN LUOT )?LA TRUNG DIEM (?:CUA )?([A-Z]{2})(?:, | VA )([A-Z]{2})/g,
      "$1 LA TRUNG DIEM $3; $2 LA TRUNG DIEM $4")
    .replace(/ (?:VA |CO )?(?=[A-Z] LA (?:TRUNG DIEM|TRONG TAM))/g,";")
    .replace(/ VA (?=[A-Z]{2} ?[=⊥])/g,";");
  const target=parts[1]!.replace(/^[; ]+|[.;?! ]+$/g,"");
  const inscribed=data.match(/^TU GIAC LOI ([A-Z]{4}) NOI TIEP(?: DUONG TRON)?[.; ]*$/);
  if(inscribed){
    const p=inscribed[1]!;
    if(new Set(p).size!==4)return fail("Cần bốn đỉnh phân biệt.");
    const a=p[0]!,b=p[1]!,c=p[2]!,d=p[3]!;
    const key=(t:string)=>t.split("+").map(pair=>pair.split("*").map(seg=>[...seg].sort().join("")).sort().join("*")).sort().join("+");
    const sides=target.replace(/ +/g,"").replace(/[.×·]/g,"*").split("=");
    if(sides.length!==2||!sides.every(t=>/^[A-Z]{2}\*[A-Z]{2}(\+[A-Z]{2}\*[A-Z]{2})?$/.test(t))||
      sides.map(key).sort().join("=")!==[key(a+c+"*"+b+d),key(a+b+"*"+c+d+"+"+a+d+"*"+b+c)].sort().join("="))
      return fail("Hệ thức chưa khớp với hai đường chéo và hai cặp cạnh đối.");
    const k=[..."KIJMN"].find(x=>!p.includes(x))!;
    return {proved:true,refs:[42,62],steps:[
      "Dựng "+k+" trong đoạn "+a+c+" sao cho ∠"+a+b+k+" = ∠"+d+b+c+". Vì tứ giác lồi, tia này nằm trong góc "+a+b+c+".",
      "Theo §42, ∠"+b+a+k+" = ∠"+b+d+c+" vì cùng chắn cung "+b+c+". Vậy Δ"+a+b+k+" ∼ Δ"+d+b+c+", nên "+a+k+"·"+b+d+" = "+a+b+"·"+c+d+".",
      "Trừ hai góc bằng nhau khỏi ∠"+a+b+c+" được ∠"+k+b+c+" = ∠"+a+b+d+". Lại có ∠"+b+c+k+" = ∠"+b+d+a+". Do đó Δ"+k+b+c+" ∼ Δ"+a+b+d+", suy ra "+k+c+"·"+b+d+" = "+a+d+"·"+b+c+".",
      "Cộng hai đẳng thức và dùng "+a+k+" + "+k+c+" = "+a+c+" được hệ thức Ptolemy (§62) "+target+"."]};
  }
  if(target.endsWith(" DONG QUY"))return ceva(data,target);
  const goals=target.split(/ VA (?=[A-Z]{2} *(?:=|⊥|∥|VUONG GOC|SONG SONG))/);
  if(goals.length>1){
    if(goals.length>3)return fail("Hãy tách thành tối đa ba kết luận.");
    const results:ReturnType<typeof fail>[]=goals.map(g=>autoGeo(parts[0]+" CHUNG MINH "+g));
    return {proved:results.every(p=>p.proved),refs:[...new Set(results.flatMap(p=>p.refs))],
      steps:results.flatMap((p,i)=>["Phần "+(i+1)+" · "+goals[i],...p.steps])};
  }
  let conclusion=target.replace("VUONG GOC","vuông góc").replace("SONG SONG","song song")
    .replace(" VOI "," với ").replace("LA TRUNG DIEM","là trung điểm").replace("CUA ","của ")
    .replace("THANG HANG","thẳng hàng").replace("BA DIEM ","Ba điểm ").replace(" VA "," và ")
    .replace("DONG VIEN","đồng viên").replace("BON DIEM","Bốn điểm").replace("TU GIAC","Tứ giác")
    .replace("LA PHAN GIAC","là phân giác").replace("GOC","góc").replace("THUOC TRUNG TRUC","thuộc trung trực")
    .replace("LA TRUC TAM","là trực tâm").replace("LA TAM NGOAI TIEP","là tâm ngoại tiếp")
    .replace("TAM GIAC","tam giác").replace("LA TIEP TUYEN","là tiếp tuyến").replace("TAI","tại")
    .replace(" CUA "," của ").replace(" TIA "," tia ");
  const points:Record<string,V>={};
  const scale=6n**12n;
  const point=(s:string)=>points[s]??={ [s]:scale };
  const vec=(s:string)=>add(point(s[1]!),point(s[0]!),1n,-1n);
  const square=(s:string)=>product(vec(s),vec(s));
  const steps:string[]=[],refs=new Set<number>(),triangles:string[]=[],areas:V[]=[],equations:V[]=[];
  const rules:string[]=[];
  const ref=(i:number)=>{refs.add(i);return "§"+i+" "+proofsK12[i-1]![1]};
  function define(name:string,letters:string,coeff:bigint[],d:bigint,id:number){
    if(points[name]||letters.includes(name)||new Set(letters).size!==letters.length)return false;
    const sum=[...letters].reduce((v,x,i)=>add(v,point(x),1n,coeff[i]!),{} as V);
    if(Object.values(sum).some(x=>x%d))return false;
    points[name]=Object.fromEntries(Object.entries(sum).map(([x,n])=>[x,n/d]));
    steps.push(ref(id)+". "+(d===1n?"":d)+name+" = "+format(Object.fromEntries([...letters].map((x,i)=>[x,coeff[i]!])))+".");
    return true;
  }
  function metric(s:string){
    const m=s.match(/^([A-Z]{2}) *(=|⊥|VUONG GOC(?: VOI)?) *([A-Z]{2})$/);
    if(!m)return null;
    const a=m[1]!,b=m[3]!;
    if(a[0]===a[1]||b[0]===b[1])return null;
    return m[2]==="="?{label:a+"² − "+b+"²",v:add(square(a),square(b),1n,-1n),id:67}
      :{label:"→"+a+" · →"+b,v:product(vec(a),vec(b)),id:65};
  }
  function area(s:string){return product(vec(s.slice(0,2)),vec(s[0]!+s[2]!),true)}
  const invalid=()=>fail("Dữ kiện trùng, suy biến hoặc không nhất quán. Hãy đặt tên điểm mới sau khi đã khai báo các điểm gốc.");
  const clauses=data.split(/[.;,\n]+/).map(x=>x.trim()).filter(Boolean);
  if(!clauses.length||clauses.length>12)return fail("Cần từ 1 đến 12 giả thiết.");
  const solid=clauses[0]?.match(/^(?:TU DIEN|TU GIAC KHOI) ([A-Z]{4})$/)?.[1];
  if(solid){
    if(new Set(solid).size!==4)return invalid();
    clauses.shift();
    for(const x of solid){
      point(x);
      const t=solid.replace(x,"");
      triangles.push(t);areas.push(area(t));
    }
    steps.push("Xét tứ diện "+solid+" có bốn đỉnh không đồng phẳng.");
  }
  const feet=new Set<string>();
  const circles=new Map<string,Set<string>>();
  const contacts=new Map<string,string[]>();
  const midpointDefs=new Map<string,string>();
  for(const s of clauses){
    if(solid){
      const normal=s.match(/^([A-Z]{2}) *(?:⊥|VUONG GOC(?: VOI)?) *(?:MAT PHANG )?\(([A-Z]{3})\)$/);
      if(normal){
        const l=normal[1]!,t=normal[2]!;
        if(![...l+t].every(x=>points[x])||empty(area(t))||l[0]===l[1])return invalid();
        if(empty(product(vec(l),vec(t.slice(0,2)),true))||empty(product(vec(l),vec(t.slice(1)),true)))return invalid();
        if(triple(vec(t.slice(0,2)),vec(t.slice(1)),vec(l),solid)===0n)return invalid();
        steps.push(ref(82)+". "+l+" vuông góc ("+t+") nên vuông góc hai hướng "+t.slice(0,2)+" và "+t.slice(1)+".");
        rules.push(l+"⊥"+t.slice(0,2),l+"⊥"+t.slice(1));continue;
      }
      if(!/^[A-Z] LA (TRUNG DIEM|TRONG TAM) |^[A-Z]{2} *(=|⊥|VUONG GOC)/.test(s))
        return fail("Với tứ diện, hãy dùng trung điểm, trọng tâm, cạnh bằng nhau hoặc điều kiện vuông góc.");
    }
    const reflection=s.match(/^([A-Z]) (?:LA DIEM )?DOI XUNG (?:VOI )?([A-Z]) QUA (?:DIEM )?([A-Z])$/);
    if(reflection){
      if(!define(reflection[1]!,reflection[3]!+reflection[2]!,[2n,-1n],1n,67))return invalid();
      midpointDefs.set(reflection[3]!,reflection[1]!+reflection[2]!);
      continue;
    }
    const foot=s.match(/^([A-Z]) LA CHAN DUONG CAO (?:KE )?TU ([A-Z])$/);
    if(foot){
      const f=foot[1]!,a=foot[2]!,ts=triangles.filter(t=>t.includes(a));
      if(ts.length!==1||points[f]||feet.has(f))return invalid();
      const side=ts[0]!.replace(a,"");
      feet.add(f);point(f);
      steps.push(f+" là hình chiếu của "+a+" trên "+side+", nên "+f+a+" vuông góc với cả hai hướng từ "+f+" tới hai đầu cạnh.");
      for(const x of side)rules.push(f+a+"⊥"+f+x);
      continue;
    }
    const circle=s.match(/^TRON ([A-Z]) ([A-Z]{2,6})$/);
    const center=s.match(/^([A-Z]) LA TAM NGOAI TIEP (?:TAM GIAC )?([A-Z]{3})$/);
    if(circle||center){
      const c=(circle??center)!,o=c[1]!,ps=c[2]!;
      if(ps.includes(o)||new Set(ps).size!==ps.length||circles.has(o))return invalid();
      circles.set(o,new Set(ps));
      steps.push((center?ref(20)+". ":"")+"Các bán kính từ "+o+" đến "+[...ps].join(", ")+" bằng nhau.");
      for(const x of ps.slice(1))rules.push(o+ps[0]+"="+o+x);
      if(ps.length>=3){
        if(empty(area(ps)))return invalid();
        triangles.push(ps.slice(0,3));areas.push(area(ps));
      }
      continue;
    }
    const tangent=s.match(/^([A-Z]{2}) LA TIEP TUYEN TAI ([A-Z]) CUA \(([A-Z])\)$/);
    if(tangent){
      const seg=tangent[1]!,a=tangent[2]!,o=tangent[3]!;
      if(!circles.get(o)?.has(a)||!seg.includes(a))return fail("Cần khai báo đường tròn đi qua tiếp điểm trước.");
      const p=seg.replace(a,"");
      if(p===a||p===o||circles.get(o)!.has(p))return invalid();
      const key=o+p,prior=contacts.get(key)??[];
      if(prior.length>=2&&!prior.includes(a))return invalid();
      contacts.set(key,[...new Set([...prior,a])]);
      steps.push(ref(45)+". Tại "+a+", bán kính "+o+a+" vuông góc tiếp tuyến "+seg+".");
      rules.push(o+a+"⊥"+seg);
      continue;
    }
    const orth=s.match(/^([A-Z]) LA TRUC TAM (?:TAM GIAC )?([A-Z]{3})$/);
    if(orth){
      const h=orth[1]!,t=orth[2]!;
      if(t.includes(h)||empty(area(t)))return invalid();
      triangles.push(t);areas.push(area(t));
      steps.push(ref(32)+". Các đường cao đi qua "+h+".");
      for(const x of t)rules.push(x+h+"⊥"+t.replace(x,""));
      continue;
    }
    let m=s.match(/^TAM GIAC ([A-Z]{3})(?: (VUONG|CAN) TAI ([A-Z]))?$/);
    if(m){
      const tri=m[1]!;
      const a=m[3]??tri[0]!;
      if(!tri.includes(a)||empty(area(tri)))return invalid();
      triangles.push(tri);areas.push(area(tri));
      if(!m[2])continue;
      const [b,c]=[...tri].filter(x=>x!==a);
      rules.push(a+b+(m[2]==="CAN"?" = ":" ⊥ ")+a+c);
      continue;
    }
    m=s.match(/^HINH (BINH HANH|CHU NHAT|THOI|VUONG) ([A-Z]{4})$/);
    if(m){
      const p=m[2]!;
      if(m[1]!=="BINH HANH"){
        steps.push(ref(36)+". Dùng tính chất hai đường chéo của "+p+".");
        if(m[1]!=="THOI")rules.push(p[0]!+p[2]+"="+p[1]+p[3]);
        if(m[1]!=="THOI")rules.push(p[0]!+p[1]+"⊥"+p[0]+p[3]);
        if(m[1]!=="CHU NHAT")rules.push(p[0]!+p[2]+"⊥"+p[1]+p[3]);
      }
      if(!define(p[3]!,p.slice(0,3),[1n,-1n,1n],1n,35)||empty(area(p)))return invalid();
      triangles.push(p.slice(0,3));areas.push(area(p));continue;
    }
    m=s.match(/^([A-Z]) LA (TRUNG DIEM|TRONG TAM) (?:CUA )?(?:DOAN (?:THANG )?|TAM GIAC )?([A-Z]{2,3})$/);
    if(m){
      const n=m[2]==="TRUNG DIEM"?2:3;
      if(m[3]!.length!==n||!define(m[1]!,m[3]!,Array<bigint>(n).fill(1n),BigInt(n),n===2?67:31))return invalid();
      if(n===2)midpointDefs.set(m[1]!,m[3]!);
      if(n===3){if(empty(area(m[3]!)))return invalid();triangles.push(m[3]!);areas.push(area(m[3]!))}
      continue;
    }
    if(!/^[A-Z]{2} *(=|⊥|VUONG GOC(?: VOI)?) *[A-Z]{2}$/.test(s))return fail("Chưa đọc được giả thiết “"+s+"”. Hãy tách từng giả thiết bằng dấu chấm và dùng tên điểm một chữ cái.");
    rules.push(s);
  }
  for(const s of rules){
    const m=metric(s);
    if(!m)return invalid();
    equations.push(simplify(m.v));
    steps.push(ref(m.id)+". "+m.label+" = 0, tức E"+equations.length+" = "+format(simplify(m.v),"·")+" = 0 (rút gọn hệ số).");
  }
  const names=Object.keys(points);
  if(names.length>14)return fail("Hãy dùng tối đa 14 điểm.");
  for(const x of names)for(const y of names)if(x<y){
    const q=square(x+y);
    if(empty(q)||(equations.length&&certificate(q,equations)))return invalid();
  }
  const unknown=()=>fail("Chưa suy ra kết luận từ các giả thiết đã nhập. Điều này không có nghĩa mệnh đề sai.");
  const done=()=>{
    if(Object.keys(points).length!==names.length)return fail("Kết luận có điểm chưa được khai báo.");
    return {proved:true,steps:["Giả sử cấu hình tồn tại, các điểm mang tên khác nhau phân biệt. Dùng vectơ vị trí cùng gốc.",...steps,"Suy ra "+conclusion+"."],refs:[...refs]};
  };
  // A goal is reduced to metric obligations. Only emit a branch if every
  // obligation has a replayable certificate in the original equations.
  const known=(ps:string)=>new Set(ps).size===ps.length&&[...ps].every(x=>names.includes(x));
  const triangle=(t:string)=>triangles.some(p=>[...p].sort().join("")===[...t].sort().join(""));
  function proveAll(obligations:string[]){
    const lines:string[]=[];
    for(const expr of obligations){
      const m=metric(expr);
      if(!m)return false;
      const v=simplify(m.v),w=certificate(v,equations);
      if(!w)return false;
      const terms:V={};
      equations.forEach((_,i)=>{if(w[i])terms["E"+(i+1)]=-w[i]!});
      lines.push("Khai triển "+m.label+" và chia hệ số chung được "+format(v,"·")+
        (empty(v)?"":". Nhân với "+w.T+" được "+format(terms)+" = 0")+". Vậy "+expr+".");
    }
    steps.push(...lines);
    return true;
  }
  if(solid){
    if(names.some(x=>Object.keys(point(x)).some(y=>!solid.includes(y))))
      return fail("Chỉ dùng bốn đỉnh và những điểm đã dựng từ chúng.");
    const intersection=target.match(/^GIAO TUYEN (?:CUA )?\(([A-Z]{3})\) VA \(([A-Z]{3})\)$/);
    if(intersection){
      const a=intersection[1]!,b=intersection[2]!;
      if(!known(a)||!known(b)||empty(area(a))||empty(area(b)))return invalid();
      const dist=(t:string,x:string)=>triple(vec(t.slice(0,2)),vec(t.slice(1)),vec(t[0]!+x),solid);
      const outside=[...a].find(x=>dist(b,x)!==0n);
      if(!outside)return fail("Hai mặt phẳng trùng nhau nên không có giao tuyến duy nhất.");
      const common=names.filter(x=>!dist(a,x)&&!dist(b,x));
      const construction:string[]=[];
      // Intersect lines in the first plane with the second. Keep rational
      // parameters, including intersections outside the defining segments.
      for(const i of [0,1,2]){
        if(common.length>=2)break;
        const x=a[i]!,y=a[(i+1)%3]!,u=dist(b,x),v=dist(b,y);
        if(!u||!v||u===v)continue;
        if(common.some(z=>z.length===1&&empty(add(vec(x+z),vec(x+y),u-v,-u))))continue;
        const d=gcd(u,u-v)*(u<v?-1n:1n);
        const label="I"+(construction.length+1);
        common.push(label);
        construction.push("Dựng "+label+" trên đường "+x+y+" sao cho →"+x+label+" = ("+(u/d)+"/"+((u-v)/d)+")·→"+x+y+
          ". Tham số này giải (1−t)D("+x+") + tD("+y+") = 0, nên "+label+" thuộc cả hai mặt.");
      }
      if(common.length<2)return fail("Hai mặt phẳng song song và phân biệt. Các hướng của mặt thứ nhất đều song song với mặt thứ hai.");
      const line=common.slice(0,2).join("");
      steps.push("Lấy D(X) là định thức của ba vectơ "+b.slice(0,2)+", "+b.slice(1)+", "+b[0]+"X trong cơ sở từ đỉnh "+solid[0]+". D(X) = 0 khi X thuộc ("+b+").",
        "D("+outside+") ≠ 0, nên hai mặt phẳng phân biệt.",...construction,
        ref(79)+". Hai điểm phân biệt "+common[0]+" và "+common[1]+" cùng thuộc hai mặt phẳng. Nối chúng để được giao tuyến.");
      conclusion="("+a+") ∩ ("+b+") = "+line;
      return done();
    }
    const planeGoal=target.match(/^(?:DUONG THANG |MAT PHANG )?([A-Z]{2}|\([A-Z]{3}\)) *(⊥|∥|\/\/|VUONG GOC|SONG SONG) *(?:VOI )?(?:MAT PHANG )?\(([A-Z]{3})\)$/);
    if(planeGoal){
      const left=planeGoal[1]!.replace(/[()]/g,""),right=planeGoal[3]!;
      if(!known(left)||!known(right)||empty(area(right))||(left.length===3&&empty(area(left))))return invalid();
      const dirs=(t:string)=>[t.slice(0,2),t[0]!+t[2]!];
      const [u,v]=dirs(right) as [string,string];
      const edges=left.length===2?[left]:[...dirs(left),left.slice(1)];
      const label=left.length===2?left:"("+left+")";
      if(planeGoal[2]==="⊥"||planeGoal[2]==="VUONG GOC"){
        for(const e of edges){
          if(!proveAll([e+" ⊥ "+u,e+" ⊥ "+v]))continue;
          steps.push(ref(82)+". "+u+" và "+v+" cắt nhau trong ("+right+"), nên "+e+" vuông góc ("+right+").");
          if(left.length===3)steps.push(ref(86)+". Mặt phẳng "+label+" chứa "+e+" nên vuông góc ("+right+").");
          return done();
        }
        return unknown();
      }
      const volume=(s:string)=>triple(vec(u),vec(v),vec(s),solid);
      const offset=volume(right[0]!+left[0]);
      if(!offset)return fail("Điểm "+left[0]+" thuộc ("+right+"). Không thể kết luận song song theo nghĩa không giao nhau.");
      const basis=edges.slice(0,2);
      if(!basis.every(x=>volume(x)===0n))return unknown();
      const d=gcd(offset,scale**3n);
      steps.push("Chọn "+solid[0]+" làm gốc, lấy ba cạnh tới "+solid.slice(1).split("").join(", ")+" làm cơ sở. Tứ diện không suy biến nên ba vectơ độc lập.",
        "Thay tọa độ các điểm vào tích hỗn tạp, được "+basis.map(e=>"det("+u+", "+v+", "+e+") = 0").join(", ")+". Các hướng này nằm trong phương của ("+right+").",
        "det("+u+", "+v+", "+right[0]+left[0]+") = "+(offset/d)+"/"+(scale**3n/d)+" ≠ 0 trong cơ sở trên. Do đó "+left[0]+" nằm ngoài ("+right+").",
        ref(left.length===2?80:81)+". Vậy "+label+" ∥ ("+right+").");
      return done();
    }
    // Never apply a coplanar circle or angle theorem to arbitrary spatial points.
    if(!metric(target)&&!target.includes("²")&&!target.includes("^")&&!target.includes("TRUNG DIEM")&&!target.includes("THANG HANG")&&
      !/^[A-Z]{2} *(?:SONG SONG(?: VOI)?|∥|\/\/) *[A-Z]{2}$/.test(target))return unknown();
  }

  const euler=target.match(/^([A-Z])[, ]+([A-Z])[, ]+(?:VA )?([A-Z]) THANG HANG$/);
  if(euler&&!solid){
    const ps=euler.slice(1);
    for(const t of triangles){
      const h=clauses.find(s=>s.endsWith("TRUC TAM "+t)||s.endsWith("TRUC TAM TAM GIAC "+t))?.[0];
      const o=clauses.find(s=>s.endsWith("TAM NGOAI TIEP "+t)||s.endsWith("TAM NGOAI TIEP TAM GIAC "+t))?.[0];
      const g=clauses.find(s=>s.endsWith("TRONG TAM "+t)||s.endsWith("TRONG TAM TAM GIAC "+t))?.[0];
      if(!h||!o||!g||!known(h+o+g)||![h,o,g].every(x=>ps.includes(x)))continue;
      steps.push(ref(63)+". Chọn "+o+" làm gốc. Đặt X′ là điểm có vectơ vị trí "+[...t].join(" + ")+".",
        "Hiệu bình phương hai bán kính bằng 0, nên vectơ từ mỗi đỉnh đến X′ vuông góc cạnh đối diện. Vì vậy X′ trùng trực tâm "+h+".",
        ref(31)+". Vectơ →"+o+h+" = 3·→"+o+g+".");
      return done();
    }
  }
  const cyclic=target.match(/^(?:BON DIEM )?([A-Z])[, ]*([A-Z])[, ]*([A-Z])[, ]*(?:VA )?([A-Z]) DONG VIEN$/);
  if(cyclic){
    const ps=cyclic.slice(1).join("");
    if(!known(ps))return invalid();
    for(const o of names){
      if(ps.includes(o))continue;
      if(proveAll([...ps.slice(1)].map(x=>o+ps[0]+" = "+o+x))){
        steps.push("Bốn điểm phân biệt cùng cách "+o+" một khoảng dương nên cùng thuộc một đường tròn tâm "+o+".");
        return done();
      }
    }
    for(const a of ps)for(const b of ps){
      if(a>=b)continue;
      const rest=[...ps].filter(x=>x!==a&&x!==b);
      if(!proveAll(rest.map(x=>x+a+" ⊥ "+x+b)))continue;
      const mid=[...midpointDefs].find(([,pair])=>pair===a+b||pair===b+a)?.[0];
      const c=mid??"I₀";
      steps.push((mid?"Dùng ":"Dựng thêm ")+c+" là trung điểm "+a+b+".",
        ref(33)+". Trong hai tam giác vuông tại "+rest.join(" và ")+", trung tuyến đến cạnh huyền bằng nửa cạnh huyền. Do đó "+[...ps].map(x=>c+x).join(" = ")+" = "+a+b+"/2.",
        ref(43)+". Bốn điểm nằm trên đường tròn đường kính "+a+b+".");
      return done();
    }
    return unknown();
  }
  const bis=target.match(/^([A-Z])([A-Z]) LA (?:TIA )?PHAN GIAC (?:CUA )?(?:GOC |∠)?([A-Z])([A-Z])([A-Z])$/);
  if(bis){
    const a=bis[1]!,m=bis[2]!,b=bis[3]!,c=bis[5]!;
    if(!known(a+m+b+c)||bis[4]!==a)return unknown();
    const base=midpointDefs.get(m);
    if((base===b+c||base===c+b)&&triangle(a+b+c)&&proveAll([a+b+" = "+a+c])){
      steps.push(ref(16)+". Hai tam giác "+a+b+m+" và "+a+c+m+" có ba cặp cạnh bằng nhau, trong đó "+a+m+" chung. Do "+m+" nằm giữa "+b+" và "+c+", tia "+a+m+" chia góc ở đỉnh thành hai góc bằng nhau.");
      return done();
    }
    const pair=contacts.get(m+a);
    if(pair?.includes(b)&&pair.includes(c)){
      steps.push(ref(46)+". Hai tiếp tuyến từ "+a+" có tiếp điểm "+b+" và "+c+" trên đường tròn tâm "+m+". Tia nối điểm ngoài với tâm chia đôi góc giữa hai tiếp tuyến.");
      return done();
    }
    return unknown();
  }
  const centerGoal=target.match(/^([A-Z]) LA (TRUC TAM|TAM NGOAI TIEP) (?:TAM GIAC )?([A-Z]{3})$/);
  if(centerGoal){
    const h=centerGoal[1]!,t=centerGoal[3]!,orth=centerGoal[2]==="TRUC TAM";
    if(!known(h+t)||!triangle(t))return unknown();
    const conditions=orth?[...t].map(x=>x+h+" ⊥ "+t.replace(x,"")):
      [...t.slice(1)].map(x=>h+t[0]+" = "+h+x);
    if(!proveAll(conditions))return unknown();
    steps.push(orth?ref(32)+". Ba đường cao cùng đi qua "+h+".":ref(20)+". Điểm "+h+" cách đều ba đỉnh.");
    return done();
  }
  const axis=target.match(/^([A-Z]) THUOC TRUNG TRUC (?:CUA )?([A-Z])([A-Z])$/);
  if(axis){
    const x=axis[1]!,a=axis[2]!,b=axis[3]!;
    if(!known(x+a+b)||!proveAll([x+a+" = "+x+b]))return unknown();
    steps.push(ref(19)+". Điểm cách đều hai đầu đoạn thẳng nằm trên đường trung trực của đoạn ấy.");
    return done();
  }
  const touch=target.match(/^([A-Z]{2}) LA TIEP TUYEN TAI ([A-Z]) CUA \(([A-Z])\)$/);
  if(touch){
    const seg=touch[1]!,a=touch[2]!,o=touch[3]!;
    if(!known(seg+o)||!seg.includes(a)||!circles.get(o)?.has(a)||!proveAll([o+a+" ⊥ "+seg]))return unknown();
    steps.push(ref(45)+". Đường thẳng qua "+a+" vuông góc bán kính tại đó.");
    return done();
  }
  let goal=metric(target);
  if(/[²^]/.test(target)){
    const sides=target.replace(/\^2/g,"²").replace(/−/g,"-").split("=").map(t=>t.trim());
    let result:V={};
    if(sides.length!==2)return unknown();
    for(const [i,side] of sides.entries()){
      const terms=side.replace(/^([+-]) */,"$1").replace(/ *([+-]) */g,"$1").match(/[+-]?[^+-]+/g);
      if(!terms||terms.join("")!==side.replace(/ *([+-]) */g,"$1"))return unknown();
      for(const t of terms){
        const term=t.match(/^([+-]?)(?:(\d{1,6}) *[·*]? *)?([A-Z]{2})²$/);
        if(!term)return unknown();
        const pair=term[3]!,n=BigInt(term[2]??1);
        if(!known(pair)||!n)return invalid();
        result=add(result,square(pair),1n,(i===0?1n:-1n)*(term[1]==="-"?-n:n));
      }
    }
    for(const [mid,ends] of midpointDefs){
      const b=ends[0]!,c=ends[1]!;
      const a=names.find(x=>![mid,b,c].includes(x)&&[b,c,mid].every(y=>target.includes(x+y+"²")||target.includes(y+x+"²")));
      if(a)steps.push(ref(57)+". Vì "+mid+" là trung điểm "+ends+", ta có 2"+a+b+"² + 2"+a+c+"² = 4"+a+mid+"² + "+ends+"².");
    }
    goal={v:result,id:65,label:"("+sides[0]+") − ("+sides[1]+")"};
  }
  if(goal){
    const v=simplify(goal.v);
    const w=certificate(v,equations);
    if(!w)return unknown();
    for(const [key,ps] of contacts){
      if(ps.length===2&&target.includes("=")&&target.split("=").map(s=>s.trim().split("").sort().join("")).sort().join(",")===
        ps.map(p=>[key[1]!,p].sort().join("")).sort().join(",")){
        steps.push(ref(46)+". Hai tiếp tuyến từ "+key[1]+" tới cùng đường tròn tâm "+key[0]+" có độ dài bằng nhau.");
      }
    }
    steps.push(ref(goal.id)+". Cần "+goal.label+" = 0. Thay các vectơ, khai triển và rút gọn, vế trái sau khi chia hệ số chung là T = "+format(v,"·")+".");
    if(!empty(v)){
      const terms:V={T:w.T!};
      equations.forEach((_,i)=>{if(w[i])terms["E"+(i+1)]=w[i]!});
      steps.push("Đối chiếu từng hệ số được "+format(terms)+" = 0. Vì mọi Eᵢ đều bằng 0 nên T = 0.");
    }
    return done();
  }
  const mid=target.match(/^([A-Z]) LA TRUNG DIEM (?:CUA )?([A-Z])([A-Z])$/);
  if(mid){
    const [,x,a,b]=mid;
    if(a===b||!empty(add(vec(a!+x!),vec(x!+b!),1n,-1n)))return unknown();
    steps.push(ref(67)+". Thay vào biểu thức 2"+x+" − "+a+" − "+b+", các hệ số triệt tiêu. Hai nửa có cùng vectơ.");
    return done();
  }
  const line=target.match(/^(?:BA DIEM )?([A-Z])[, ]*([A-Z])[, ]*(?:VA )?([A-Z]) THANG HANG$/);
  const par=target.match(/^([A-Z]{2}) *(?:SONG SONG(?: VOI)?|∥|\/\/) *([A-Z]{2})$/);
  if(line||par){
    const a=par?par[1]!:line![1]!+line![2]!,b=par?par[2]!:line![1]!+line![3]!;
    const u=vec(a),v=vec(b);
    if(empty(u)||empty(v)||(!par&&a===b))return invalid();
    const x=Object.keys(u)[0]!,d=gcd(u[x]!,v[x]!);
    const sign=u[x]!<0n?-1n:1n;
    const k=sign*v[x]!/d,l=sign*u[x]!/d;
    if(!empty(add(u,v,k,-l)))return unknown();
    steps.push("Thay các biểu thức trên và gom hệ số được "+k+"·→"+a+" = "+l+"·→"+b+". Hai vectơ cùng phương.");
    if(par){
      const det=area(a+b[0]!);
      const idx=areas.findIndex(r=>!empty(det)&&empty(add(det,r,r[Object.keys(r)[0]!]!, -(det[Object.keys(r)[0]!]??0n))));
      if(idx<0)return fail("Chỉ chứng minh được cùng phương. Cần thêm giả thiết loại trừ hai đường trùng nhau, chẳng hạn một tam giác không suy biến.");
      const r=areas[idx]!,p=Object.keys(r)[0]!;
      const f=gcd(det[p]!,r[p]!);
      steps.push("Với [XYZ] là diện tích có hướng, khai triển định thức được "+(r[p]!/f)+"·["+a+b[0]+"] = "+(det[p]!/f)+"·["+triangles[idx]+"] ≠ 0. Hai đường phân biệt.");
    }
    return done();
  }
  return fail("Hãy thử một kết luận về độ dài, vuông góc, song song, trung điểm, thẳng hàng, đồng viên, tâm tam giác, phân giác, trung trực hoặc tiếp tuyến.");
}
