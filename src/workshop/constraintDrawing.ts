import {foot,intersectLines,midpoint,triangleCenters,type Pt} from "./plane.ts";

export const altitudeExample = "Cho tam giác ABC nhọn, các đường cao AD, BE, CF đồng quy tại H. Gọi O là tâm đường tròn ngoại tiếp. Chứng minh tứ giác BCEF nội tiếp.";
export const drawingExamples = [altitudeExample,
  "Cho tam giác ABC. AB = 5. AC = 6. BC = 7. M là trung điểm BC. N là trung điểm AC. I là giao điểm của AM và BN.",
  "Cho tam giác XYZ. P là hình chiếu của X lên YZ. Q là trung điểm XZ. G là trọng tâm XYZ.",
  "Cho tam giác ABC. D là chân đường phân giác từ A. I là tâm đường tròn nội tiếp tam giác ABC. Chứng minh A, I, D thẳng hàng.",
  "Cho tam giác ABC. M là trung điểm BC. D là điểm đối xứng của A qua BC. H là trực tâm ABC.",
  "Cho tam giác ABC. Các đường trung tuyến AM, BN cắt nhau tại G. O là tâm đường tròn ngoại tiếp ABC."];
/** Nhãn hiển thị, cùng thứ tự với drawingExamples. */
export const drawingLabels = ["Ba đường cao","Ba cạnh và trung tuyến","Hình chiếu và trọng tâm",
  "Phân giác và nội tiếp","Đối xứng qua cạnh","Ba trung tuyến"];
type Node = {name:string; needs:string; build:(...p:Pt[])=>Pt|null};
type Circle = {center:Pt; radius:number; auxiliary:boolean};
const dist=(a:Pt,b:Pt)=>Math.hypot(a.x-b.x,a.y-b.y);
const dot=(a:Pt,b:Pt,c:Pt)=>(b.x-a.x)*(c.x-a.x)+(b.y-a.y)*(c.y-a.y);
const cross=(a:Pt,b:Pt,c:Pt)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
/** Tâm đường tròn nội tiếp: trung bình các đỉnh theo trọng số là độ dài cạnh đối diện. */
const incenter=(u:Pt,v:Pt,w:Pt):Pt=>{
  const x=dist(v,w),y=dist(u,w),z=dist(u,v),s=x+y+z;
  return {x:(x*u.x+y*v.x+z*w.x)/s,y:(x*u.y+y*v.y+z*w.y)/s};
};
function requireThat(value:unknown, message:string): asserts value {
  if(!value) throw new Error(message);
}

// Resolve dependencies rather than relying on the order of sentences.
function resolve(points:Record<string,Pt>, nodes:Node[]){
  const names=new Set(Object.keys(points));
  for(const {name} of nodes){
    requireThat(!names.has(name),"Điểm "+name+" được khai báo hai lần.");
    names.add(name);
  }
  const pending=nodes.slice();
  while(pending.length){
    const i=pending.findIndex(n=>[...n.needs].every(k=>points[k]));
    requireThat(i>=0,"Thiếu điểm hoặc có phụ thuộc vòng khi dựng "+pending.map(n=>n.name).join(", ")+".");
    const n=pending.splice(i,1)[0]!;
    const p=n.build(...[...n.needs].map(k=>points[k]!));
    requireThat(p && Number.isFinite(p.x) && Number.isFinite(p.y),"Không xác định duy nhất điểm "+n.name+". Kiểm tra các đường song song hoặc trùng nhau.");
    points[n.name]=p;
  }
}

export function constructText(text:string, position=36){
  requireThat(text.length<=900,"Đề quá dài.");
  const raw=text.toUpperCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("Đ","D")
    .replace(/\s+/g," ").trim().replace(/[.?!]+$/,"");
  const parts=raw.split(/\b(?:CHUNG MINH(?: RANG)?|CMR)\b *:? */);
  const header=/^(?:CHO )?TAM GIAC ([A-Z]{3})(?: (NHON|CAN TAI [A-Z]|VUONG TAI [A-Z]))?(?=[,.; ]|$)/.exec(parts[0]!);
  requireThat(header,"Hãy bắt đầu bằng “Cho tam giác ABC” và đặt tên mỗi điểm bằng một chữ cái.");
  const tri=header[1]!, kind=header[2]??"";
  requireThat(new Set(tri).size===3,"Ba đỉnh phải khác tên.");
  const apex=kind.includes("TAI")?kind.slice(-1):tri[0]!;
  requireThat(tri.includes(apex),"Đỉnh đã cho không thuộc tam giác.");
  const [a,b,c]=[apex,...tri.replace(apex,"")] as [string,string,string];
  const nodes:Node[]=[], segments:string[]=[], right:string[]=[], circles:Circle[]=[];
  const lengths=new Map<string,number>(), feet=new Map<string,string>();
  const mirrors:[string,string,string][]=[], bisectorFeet:[string,string,string][]=[], incenters:string[]=[];
  const edge=(s:string)=>[...s].sort().join("");
  const add=(name:string,needs:string,build:Node["build"])=>nodes.push({name,needs,build});
  function projection(name:string,source:string,base:string){
    add(name,base+source,(u,v,w)=>{
      requireThat(dist(u,v)>1e-8,"Không xác định được đường chiếu "+base+".");
      return foot(u,v,w);
    });
    segments.push(source+name,base);
    right.push(source+name+base);
  }
  function altitude(s:string){
    const v=s[0]!, name=s[1]!;
    requireThat(tri.includes(v) && !feet.has(v),"Đường cao hoặc trung tuyến "+s+" phải xuất phát từ một đỉnh chưa dùng.");
    feet.set(v,name);
    projection(name,v,tri.replace(v,""));
  }
  function median(s:string){
    const v=s[0]!, name=s[1]!;
    const base=tri.replace(v,"");
    requireThat(tri.includes(v) && !feet.has(v) && base.length===2,"Trung tuyến "+s+" phải xuất phát từ một đỉnh chưa dùng.");
    feet.set(v,name);
    add(name,base,(u,w)=>midpoint(u,w));
    segments.push(base,s);
  }
  function bisectorFoot(name:string,from:string){
    const base=tri.replace(from,"");
    requireThat(tri.includes(from) && base.length===2,"Chân phân giác phải xuất phát từ một đỉnh của tam giác.");
    add(name,from+base,(p,q,r)=>{
      const l1=dist(p,q), l2=dist(p,r);
      requireThat(l1+l2>1e-9 && dist(q,r)>1e-9,"Không xác định được chân đường phân giác "+name+".");
      // Định lý phân giác: DB/DC = AB/AC nên D chia BC theo tỉ số AB : AC.
      return {x:(l2*q.x+l1*r.x)/(l1+l2), y:(l2*q.y+l1*r.y)/(l1+l2)};
    });
    segments.push(base,from+name);
    bisectorFeet.push([name,from,base]);
  }
  function mirror(name:string,source:string,base:string){
    if(base.length===2){
      add(name,base+source,(u,v,w)=>{
        requireThat(dist(u,v)>1e-8,"Đường đối xứng "+base+" suy biến.");
        const f=foot(u,v,w);
        return {x:2*f.x-w.x,y:2*f.y-w.y};
      });
      segments.push(base,source+name);
    }else{
      add(name,base+source,(m,w)=>({x:2*m.x-w.x,y:2*m.y-w.y}));
      segments.push(source+name);
    }
    mirrors.push([name,source,base]);
  }
  const body=parts[0]!.slice(header[0].length).replace(/([A-Z]{2}), +(?=[A-Z]{2} *(?:,|DONG QUY|CAT NHAU|VA |[.;]|$))/g,"$1 ")
    .replace(/([A-Z]), *([A-Z]) LAN LUOT LA TRUNG DIEM (?:CUA )?([A-Z]{2}) VA ([A-Z]{2})/g,"$1 LA TRUNG DIEM $3. $2 LA TRUNG DIEM $4");
  for(const phrase of body.split(/[;.,]+/).map(s=>s.trim().replace(/^(?:GOI|LAY) /,"")).filter(Boolean)){
    let m;
    if((m=/^([A-Z]{2}) *= *(\d{1,5})$/.exec(phrase))){
      const k=edge(m[1]!);
      requireThat([a+b,a+c,b+c].map(edge).includes(k)&&!lengths.has(k)&&Number(m[2])>0,"Cạnh không hợp lệ hoặc bị lặp: "+k+".");
      lengths.set(k,Number(m[2]));
    }else if((m=/^(?:CAC )?DUONG CAO ([A-Z]{2}(?: (?:VA )?[A-Z]{2}){0,2})(?: DONG QUY TAI ([A-Z]))?$/.exec(phrase))){
      const lines=m[1]!.split(" ").filter(s=>s!=="VA");
      lines.forEach(altitude);
      if(m[2]){
        requireThat(lines.length>=2,"Cần ít nhất hai đường cao để xác định giao điểm.");
        add(m[2],tri,(u,v,w)=>triangleCenters(u,v,w)?.H??null);
        for(const l of lines) segments.push(l[0]!+m[2]);
      }
    }else if((m=/^([A-Z]) LA CHAN DUONG CAO TU ([A-Z])$/.exec(phrase))){
      altitude(m[2]!+m[1]!);
    }else if((m=/^([A-Z]) LA HINH CHIEU (?:VUONG GOC )?(?:CUA )?([A-Z]) (?:LEN|TREN) ([A-Z]{2})$/.exec(phrase))){
      projection(m[1]!,m[2]!,m[3]!);
    }else if((m=/^([A-Z]) LA TRUNG DIEM (?:CUA )?([A-Z]{2})$/.exec(phrase))){
      add(m[1]!,m[2]!,midpoint);
      segments.push(m[2]!);
    }else if((m=/^([A-Z]{2}) LA DUONG CAO$/.exec(phrase))){
      altitude(m[1]!);
    }else if((m=/^(?:CAC )?DUONG TRUNG TUYEN ([A-Z]{2}(?: (?:VA )?[A-Z]{2}){0,2})(?: (?:CAT NHAU|DONG QUY) TAI ([A-Z]))?$/.exec(phrase))){
      const lines=m[1]!.split(" ").filter(s=>s!=="VA");
      lines.forEach(median);
      if(m[2]){
        requireThat(lines.length>=2,"Cần ít nhất hai đường trung tuyến để xác định giao điểm.");
        add(m[2],tri,(u,v,w)=>triangleCenters(u,v,w)?.G??null);
        for(const l of lines) segments.push(l[0]!+m[2]!);
      }
    }else if((m=/^([A-Z]{2}) LA DUONG TRUNG TUYEN$/.exec(phrase))){
      median(m[1]!);
    }else if((m=/^([A-Z]) LA CHAN DUONG PHAN GIAC (?:TU |CUA )?(?:GOC )?([A-Z])$/.exec(phrase))){
      bisectorFoot(m[1]!,m[2]!);
    }else if((m=/^([A-Z]) LA (?:DIEM )?DOI XUNG (?:CUA |VOI )?([A-Z]) QUA ([A-Z]{2})$/.exec(phrase))){
      mirror(m[1]!,m[2]!,m[3]!);
    }else if((m=/^([A-Z]) LA (?:DIEM )?DOI XUNG (?:CUA |VOI )?([A-Z]) QUA (?:TAM )?([A-Z])$/.exec(phrase))){
      mirror(m[1]!,m[2]!,m[3]!);
    }else if((m=/^([A-Z]) LA GIAO DIEM (?:CUA )?([A-Z]{2}) VA ([A-Z]{2})$/.exec(phrase))){
      add(m[1]!,m[2]!+m[3]!,intersectLines);
      for(const line of [m[2]!,m[3]!]) segments.push(line[0]!+m[1]!,line[1]!+m[1]!);
    }else if((m=/^([A-Z]) LA (TRUC TAM|TRONG TAM|TAM (?:DUONG TRON )?(NGOAI|NOI) TIEP)(?: (?:TAM GIAC )?([A-Z]{3}))?$/.exec(phrase))){
      const k=m[2]==="TRUC TAM"?"H":m[2]==="TRONG TAM"?"G":m[3]==="NOI"?"I":"O";
      add(m[1]!,m[4]??tri,(u,v,w)=>{
        if(k==="I"){
          requireThat(Math.abs(cross(u,v,w))>1e-9,"Tam giác suy biến, không có đường tròn nội tiếp.");
          const center=incenter(u,v,w);
          const radius=dist(center,foot(u,v,center));
          if(Number.isFinite(radius)&&radius>1e-9) circles.push({center,radius,auxiliary:false});
          return center;
        }
        const center=triangleCenters(u,v,w)?.[k];
        if(center&&k==="O") circles.push({center,radius:dist(center,u),auxiliary:false});
        return center??null;
      });
      if(k==="I") incenters.push(m[1]!);
    }else throw new Error("Chưa đọc được giả thiết “"+phrase+"”. Hãy dùng một câu cho mỗi phép dựng.");
  }
  let x=position/100, y=0.84, base=1;
  if(lengths.size){
    requireThat(lengths.size===3,"Hãy cho đủ ba độ dài cạnh bằng số nguyên dương.");
    base=lengths.get(edge(b+c))!;
    const u=lengths.get(edge(a+b))!/base,v=lengths.get(edge(a+c))!/base;
    requireThat(u+v>1&&Math.abs(u-v)<1,"Ba độ dài không tạo thành tam giác.");
    x=(u*u-v*v+1)/2; y=Math.sqrt(u*u-x*x);
    if(kind.startsWith("CAN")) requireThat(u===v,"Hai cạnh bên không bằng nhau.");
    if(kind.startsWith("VUONG")) requireThat(Math.abs(u*u+v*v-1)<1e-9,"Ba cạnh không thỏa định lý Pythagore.");
  }else if(kind.startsWith("CAN")){ x=0.5;y=position/50 }
  else if(kind.startsWith("VUONG")) y=Math.sqrt(x*(1-x));
  const points:Record<string,Pt>={[a]:{x,y:-y},[b]:{x:0,y:0},[c]:{x:1,y:0}};
  requireThat(y>1e-7&&Number.isFinite(y),"Tam giác suy biến hoặc quá dẹt.");
  if(kind==="NHON") requireThat([...tri].every(k=>{
    const rest=tri.replace(k,"");
    return dot(points[k]!,points[rest[0]!]!,points[rest[1]!]!)>1e-10;
  }),"Ba cạnh không tạo thành tam giác nhọn.");
  resolve(points,nodes);
  // Display named segments without assuming the goal is true.
  for(const match of (parts[1]??"").matchAll(/\b([A-Z]{2})\b/g)){
    const s=match[1]!;
    if(points[s[0]!]&&points[s[1]!])segments.push(s);
  }
  for(const [side,length] of lengths){
    requireThat(Math.abs(dist(points[side[0]!]!,points[side[1]!]!)*base-length)<1e-6,"Không kiểm chứng được cạnh "+side+".");
  }
  for(const row of right){
    const [u,p,v,w]=[...row].map(k=>points[k]!) as [Pt,Pt,Pt,Pt];
    requireThat(Math.abs(dot(p,u,v))<1e-7 && Math.abs(dot(p,u,w))<1e-7,"Không kiểm chứng được chân đường vuông góc.");
  }
  for(const [name,from,base] of bisectorFeet){
    const p=points[name]!, q=points[base[0]!]!, r=points[base[1]!]!, s=points[from]!;
    requireThat(Math.abs(cross(q,r,p))<1e-7*Math.max(1,dist(q,r)),"Không kiểm chứng được chân phân giác "+name+" trên "+base+".");
    requireThat(Math.abs(dist(q,p)/dist(p,r)-dist(s,q)/dist(s,r))<1e-7,"Không kiểm chứng được tỉ số phân giác tại "+name+".");
  }
  for(const [name,source,base] of mirrors){
    const p=points[name]!, s=points[source]!;
    if(base.length===2){
      const q=points[base[0]!]!, r=points[base[1]!]!;
      requireThat(Math.abs(cross(q,r,midpoint(s,p)))<1e-7*Math.max(1,dist(q,r)),"Không kiểm chứng được "+name+" đối xứng qua "+base+".");
      requireThat(Math.abs((p.x-s.x)*(r.x-q.x)+(p.y-s.y)*(r.y-q.y))<1e-7*Math.max(1,dist(p,s)*dist(q,r)),"Không kiểm chứng được "+name+" đối xứng qua "+base+".");
    }else{
      const m=points[base]!;
      requireThat(Math.hypot((s.x+p.x)/2-m.x,(s.y+p.y)/2-m.y)<1e-7*Math.max(1,dist(s,p)),"Không kiểm chứng được "+name+" đối xứng qua tâm "+base+".");
    }
  }
  for(const name of incenters){
    const p=points[name]!;
    const ds=[[a,b],[b,c],[c,a]].map(([x,y])=>Math.abs(cross(points[x!]!,points[y!]!,p))/dist(points[x!]!,points[y!]!));
    requireThat(Math.max(...ds)-Math.min(...ds)<1e-7*Math.max(1,...ds),"Không kiểm chứng được tâm nội tiếp "+name+" cách đều ba cạnh.");
  }
  // The conclusion never creates a point. Thales applies to two opposite-side feet.
  const goal=parts.length===2?/^(?:TU GIAC )?([A-Z]{4}) (?:NOI TIEP|DONG VIEN)$/.exec(parts[1]!.trim()):null;
  let proof:string[]|undefined;
  if(goal&&kind==="NHON"){
    for(const pair of [a+b,b+c,c+a]){
      const u=pair[0]!,v=pair[1]!,f=feet.get(u),g=feet.get(v);
      if(!f||!g||edge(pair+f+g)!==edge(goal[1]!)) continue;
      const center=midpoint(points[u]!,points[v]!),radius=dist(points[u]!,points[v]!)/2;
      requireThat([f,g].every(k=>Math.abs(dist(points[k]!,center)-radius)<1e-7),"Không kiểm chứng được đường tròn phụ.");
      circles.push({center,radius,auxiliary:true});
      proof=[u+f+" và "+v+g+" là hai đường cao nên ∠"+u+f+v+" = ∠"+u+g+v+" = 90°.",
        "Theo định lý Thales đảo, "+f+" và "+g+" cùng thuộc đường tròn đường kính "+pair+".",
        "Vậy bốn điểm "+goal[1]!.split("").join(", ")+" đồng viên."];
    }
  }
  return {tri,points,segments,right,circles,proof,base,fixed:!!lengths.size};
}
