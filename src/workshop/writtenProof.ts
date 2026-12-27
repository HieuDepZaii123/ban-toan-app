import {examine} from "./analyzeFigure.ts";
import {makeBoardRequest,prepareBoard,isLeanKind} from "./boardRequest.ts";
import {canonicalKey, constructionPremises, triangleSides, type DeductionDB} from "./deductive.ts";
import type {Named, FigureLink} from "./linkedFigures.ts";
import type {Relation} from "./symbolic.ts";
import {maxLetters,maxSteps,readStep,sentences} from "./proofLanguage.ts";

export type WrittenGoal = {kind: Relation; names: string[]};
type Fact = WrittenGoal & {step:number};
export type GradedLine = {text: string; valid: boolean; message: string; from?: number[]; hint?: string};
export type WrittenGrade = {complete: boolean; comments: string[]; lines: GradedLine[]; reached?:boolean};

function key({kind,names}:WrittenGoal) {
  return kind==="circle" ? canonicalKey("equal",[names[0]!,names[1]!,names[0]!,names[2]!])
    : canonicalKey(kind,names);
}
type Four = [string,string,string,string];

// Only previously accepted facts may discharge a rule's premises. Return
// their original step numbers so the reader can follow the dependency chain.
function justify(rule:string,claim:WrittenGoal,prior:Fact[]){
  const target=key(claim);
  const claimKey=(kind:Relation,...names:string[])=>key({kind,names});
  const same=(kind:Relation,...names:string[])=>target===claimKey(kind,...names);
  const known=(kind:Relation,...names:string[])=>prior.find(p=>key(p)===claimKey(kind,...names));
  const refs=(...facts:(Fact|undefined)[])=>facts.every(Boolean)
    ? [...new Set(facts.map(p=>p!.step))].sort((x,y)=>x-y) : undefined;
  const {kind,names}=claim;
  const [a,b,c,d]=names as Four;
  const mids=prior.filter(p=>p.kind==="midpoint");
  const compact=(s:string)=>s.replace(/[^a-z0-9]+/g,"");
  const ruleKey=compact(rule);
  // A negation or arbitrary sentence containing a theorem name is not a reason.
  const mentioned=(...values:string[])=>values.some(v=>ruleKey===compact(v));
  if(mentioned("trung diem","midpoint")){
    for(const p of mids){
      const [x,y,m]=p.names as Four;
      if(same("equal",x,m,m,y)||same("collinear",x,y,m)||[x,y].some(n=>same("half",n,m,x,y)))return refs(p);
    }
    if(kind==="midpoint")return refs(known("collinear",a,b,c),known("equal",a,c,c,b));
    if(kind==="median"){
      const [apex,x,y,m]=names as Four;
      const mid=apex&&x&&y&&m?known("midpoint",x,y,m):undefined;
      if(mid)return refs(mid);
    }
  }
  if(mentioned("duong trung binh","midsegment")){
    for(const m of mids)for(const n of mids){
      if(m===n)continue;
      const v=m.names.slice(0,2).find(x=>n.names.slice(0,2).includes(x));
      if(!v)continue;
      const x=m.names.slice(0,2).find(t=>t!==v)!, y=n.names.slice(0,2).find(t=>t!==v)!;
      const u=m.names[2]!,w=n.names[2]!;
      if(new Set([v,x,y,u,w]).size!==5)continue;
      if(same("parallel",u,w,x,y)||same("half",u,w,x,y)||same("midsegment",v,x,y,u,w)||same("similar",v,u,w,v,x,y))return refs(m,n);
    }
  }
  const common=mentioned("cung vuong goc","cung vuong goc voi mot duong thang","common perpendicular","duong vuong goc chung","perpendicular to the same line");
  const transitive=mentioned("bac cau","transitivity","transitive");
  if(common||transitive){
    if(common){
      if(kind!=="parallel")return;
    } else if(!["equal","parallel","congruent","similar","equalArea"].includes(kind))return;
    const premise=common?"perpendicular":kind;
    const size=kind==="equal"||kind==="parallel"?2:3;
    if(names.length===size*2){
      const leftNames=names.slice(0,size), rightNames=names.slice(size,size*2);
      for(const p of prior.filter(p=>p.kind===premise&&p.names.length===size*2)){
        for(const i of [0,size]){
          const shared=p.names.slice(i,i+size);
          const left=known(premise,...leftNames,...shared), right=known(premise,...shared,...rightNames);
          if(left&&right&&left!==right)return refs(left,right);
        }
      }
    }
  }
  if(mentioned("goc noi tiep chan nua duong tron","thales")&&kind==="perpendicular"){
    for(const p of mids){
      const [x,y,m]=p.names as Four;
      for(const v of names)if(![x,y,m].includes(v)&&same(kind,x,v,v,y)){
        const radius=known("equal",m,v,m,x)??known("equal",m,v,m,y);
        if(radius)return refs(p,radius);
      }
    }
  }
  if(mentioned("hai goc vuong","two right angles")&&kind==="cyclic"){
    for(const x of names)for(const y of names){
      if(x===y)continue;
      const [u,v]=names.filter(t=>t!==x&&t!==y) as Four;
      const proof=refs(known("perpendicular",x,u,u,y),known("perpendicular",x,v,v,y));
      if(proof)return proof;
    }
  }
  if(mentioned("tam giac can","isosceles","isosceles triangle")){
    if(kind==="isosceles")return refs(known("equal",a,b,a,c));
    if(kind==="equal"){
      for(const p of prior.filter(p=>p.kind==="isosceles")){
        const [v,x,y]=p.names as Four;
        if(same("equal",v,x,v,y))return refs(p);
      }
    }
    if(kind==="perpendicular"){
      for(const p of mids){
        const [x,y,m]=p.names as Four;
        for(const apex of names){
          if(apex===x||apex===y||apex===m)continue;
          const legs=known("equal",apex,x,apex,y)??known("isosceles",apex,x,y);
          if(!legs)continue;
          if(same("perpendicular",apex,m,x,y)||same("perpendicular",apex,m,x,m)||same("perpendicular",apex,m,m,y))
            return refs(p,legs);
        }
      }
    }
  }
  if(mentioned("pythagore","pythagoras","pythagorean","pitago","pytago")){
    if(kind==="pythagoras")return refs(known("perpendicular",b,a,a,c));
    if(kind==="perpendicular"){
      for(const p of prior.filter(p=>p.kind==="pythagoras")){
        const [v,x,y]=p.names as Four;
        if(same("perpendicular",x,v,v,y))return refs(p);
      }
    }
  }
  if(mentioned("hinh binh hanh","parallelogram")){
    if(kind==="parallelogram")return refs(known("parallel",a,b,c,d),known("parallel",b,c,d,a));
    for(const p of prior.filter(p=>p.kind==="parallelogram")){
      const [w,x,y,z]=p.names as Four;
      if(!w||!x||!y||!z)continue;
      if((kind==="equal"||kind==="parallel")&&(same(kind,w,x,y,z)||same(kind,x,y,z,w)))return refs(p);
      if(kind==="congruent"||kind==="similar"||kind==="equalArea"){
        const v=[w,x,y,z];
        for(let i=0;i<2;i++){
          const p0=v[i]!,p1=v[(i+1)%4]!,p2=v[(i+2)%4]!,p3=v[(i+3)%4]!;
          if(same(kind,p0,p1,p2,p2,p3,p0))return refs(p);
        }
      }
    }
  }
  if(mentioned("duong trung truc","trung truc","perpendicular bisector")){
    if(kind==="equal"){
      const point=a===c||a===d?a:b===c||b===d?b:undefined;
      const u=point?(a===point?b:a):undefined, v=point?(c===point?d:c):undefined;
      if(point&&u&&v){
        const mid=mids.find(m=>key(m)===claimKey("midpoint",u,v,m.names[2]!));
        const perp=mid?known("perpendicular",point,mid.names[2]!,u,v):undefined;
        if(mid&&perp)return refs(mid,perp);
      }
      for(const pb of prior.filter(p=>p.kind==="perpBisector")){
        const [ext,x,y,m]=pb.names as Four;
        if(ext&&x&&y&&m&&same("equal",ext,x,ext,y))return refs(pb);
      }
    }
    if(kind==="midpoint"||kind==="collinear"){
      for(const pb of prior.filter(p=>p.kind==="perpBisector")){
        const [ext,x,y,m]=pb.names as Four;
        if(ext&&x&&y&&m&&(same("midpoint",x,y,m)||same("collinear",x,y,m)))return refs(pb);
      }
    }
    if(kind==="perpBisector"){
      const [ext,x,y,m]=names as Four;
      if(ext&&x&&y&&m){
        const mid=known("midpoint",x,y,m), perp=known("perpendicular",ext,m,x,y);
        if(mid&&perp)return refs(mid,perp);
      }
    }
    if(kind==="perpendicular"){
      for(const pb of prior.filter(p=>p.kind==="perpBisector")){
        const [ext,x,y,m]=pb.names as Four;
        if(ext&&x&&y&&m&&(same("perpendicular",ext,m,x,y)||same("perpendicular",ext,m,x,m)||same("perpendicular",ext,m,m,y)))
          return refs(pb);
      }
      for(const p of mids){
        const [x,y,t]=p.names as Four;
        if(!x||!y||!t)continue;
        const point=a===t?b:b===t?a:c===t?d:d===t?c:undefined;
        if(!point)continue;
        const eq=known("equal",point,x,point,y);
        if(!eq)continue;
        if(same("perpendicular",point,t,x,y)||same("perpendicular",point,t,x,t)||same("perpendicular",point,t,t,y))
          return refs(p,eq);
      }
    }
  }
  if(mentioned("trung tuyen","duong trung tuyen","median")){
    if(kind==="median"){
      const [apex,x,y,m]=names as Four;
      if(apex&&x&&y&&m){
        const mid=known("midpoint",x,y,m);
        if(mid)return refs(mid);
      }
    }
    if(kind==="equalArea"){
      for(const p of prior){
        if(p.kind==="midpoint"){
          const [x,y,m]=p.names as Four;
          if(!x||!y||!m)continue;
          for(const apex of names){
            if(apex===x||apex===y||apex===m)continue;
            if(same("equalArea",apex,x,m,apex,m,y))return refs(p);
          }
        } else if(p.kind==="median"){
          const [apex,x,y,m]=p.names as Four;
          if(apex&&x&&y&&m&&same("equalArea",apex,x,m,apex,m,y))return refs(p);
        }
      }
    }
  }
  if(kind==="congruent" && mentioned("canh canh canh","sss","ccc","ba canh","three sides")){
    const needed=triangleSides(names).filter(s=>!s.shared);
    if(needed.length)return refs(...needed.map(s=>prior.find(f=>key(f)===s.key)));
  }
  if(mentioned("tam giac bang nhau","hai tam giac bang nhau","congruent triangles","congruence","cpctc")){
    if(kind==="similar"||kind==="equalArea"){
      const match=prior.find(f=>f.kind==="congruent"&&(kind==="similar"
        ? key(f)===claimKey("congruent",...names)
        : claimKey("equalArea",...f.names)===target));
      if(match)return refs(match);
    }
    if(kind==="equal"){
      for(const p of prior.filter(f=>f.kind==="congruent")){
        const [x1,y1,z1,x2,y2,z2]=p.names as [string,string,string,string,string,string];
        if(!x1||!y1||!z1||!x2||!y2||!z2)continue;
        if(same("equal",x1,y1,x2,y2)||same("equal",x1,z1,x2,z2)||same("equal",y1,z1,y2,z2))return refs(p);
      }
    }
  }
  if(mentioned("tiep tuyen","hai tiep tuyen","hai tiep tuyen cat nhau","tangent","tangents","two tangents","tangent radius")){
    if(kind==="equal"){
      const point=a===c||a===d?a:b===c||b===d?b:undefined;
      const u=point?(a===point?b:a):undefined, v=point?(c===point?d:c):undefined;
      if(point&&u&&v){
        for(const tf of prior.filter(f=>f.kind==="twoTangents")){
          const [, ,ext,t1,t2]=tf.names;
          if(ext===point&&((t1===u&&t2===v)||(t1===v&&t2===u)))return refs(tf);
        }
        const tangents=prior.filter(f=>f.kind==="tangent");
        for(const t1 of tangents){
          const [o,r,tc,other]=t1.names;
          if(other!==point||tc!==u)continue;
          const t2=tangents.find(f=>{
            if(f===t1)return false;
            const [o2,r2,tc2,other2]=f.names;
            return other2===point&&tc2===v&&o2===o&&r2===r;
          });
          if(t2)return refs(t1,t2);
        }
        for(const c1 of prior.filter(f=>f.kind==="circle")){
          const [o,r,t]=c1.names;
          if(!o||!r||t!==u)continue;
          const c2=prior.find(f=>f.kind==="circle"&&f.names[0]===o&&f.names[1]===r&&f.names[2]===v);
          if(!c2)continue;
          const p1=known("perpendicular",o,u,point,u), p2=known("perpendicular",o,v,point,v);
          if(p1&&p2)return refs(c1,c2,p1,p2);
        }
      }
    }
    if(kind==="twoTangents"){
      const [o,r,point,t1,t2]=names as [string,string,string,string,string];
      if(o&&r&&point&&t1&&t2){
        const f1=known("tangent",o,r,t1,point), f2=known("tangent",o,r,t2,point);
        if(f1&&f2)return refs(f1,f2);
        const c1=known("circle",o,r,t1), c2=known("circle",o,r,t2);
        const p1=known("perpendicular",o,t1,point,t1), p2=known("perpendicular",o,t2,point,t2);
        if(c1&&c2&&p1&&p2)return refs(c1,c2,p1,p2);
      }
    }
    if(kind==="tangent"){
      const [o,r,tc,pt]=names as Four;
      if(o&&r&&tc&&pt){
        const circ=known("circle",o,r,tc), perp=known("perpendicular",o,tc,pt,tc);
        if(circ&&perp)return refs(circ,perp);
      }
    }
    if(kind==="perpendicular"){
      for(const tf of prior.filter(f=>f.kind==="tangent")){
        const [o,r,tc,pt]=tf.names;
        if(o&&r&&tc&&pt&&same("perpendicular",o,tc,pt,tc))return refs(tf);
      }
    }
    if(kind==="circle"){
      for(const tf of prior.filter(f=>f.kind==="tangent")){
        const [o,r,tc]=tf.names;
        if(o&&r&&tc&&same("circle",o,r,tc))return refs(tf);
      }
    }
  }
}

export function gradeWritten(text:string,goal:WrittenGoal,points:Named[],links:FigureLink[],vi:boolean,db?:DeductionDB):WrittenGrade{
  const tr=(a:string,b:string)=>vi?a:b;
  const steps=text.length<=maxLetters?sentences(text):[];
  if(!steps.length||steps.length>maxSteps)
    return {complete:false,comments:[tr("Nhập 1 đến 80 bước, tối đa 12.000 ký tự.","Use 1 to 80 steps, up to 12,000 characters.")],lines:[]};
  const byName=new Map(points.map(p=>[p.name,p]));
  if(byName.size!==points.length)
    return {complete:false,comments:[tr("Mỗi điểm cần một tên riêng.","Use a different name for each point.")],lines:[]};
  const prior:Fact[]=[];
  const premises=new Set(constructionPremises(links).map(key));
  const checks=new Map<string,ReturnType<typeof examine>>();
  const lines=steps.map((text,index):GradedLine=>{
    const fail=(message:string):GradedLine=>({text,valid:false,message});
    const {claim,rule}=readStep(text);
    if(!claim||!isLeanKind(claim.kind))
      return fail(tr("Chưa đọc được bước này. Tách từng kết luận và ghi lý do.","Use one supported claim and one reason."));
    const path=claim.names.flatMap(n=>byName.get(n)??[]);
    if(path.length!==claim.names.length)return fail(tr("Có tên điểm chưa có trên bảng.","Unknown point on this board."));
    if(!rule)return fail(tr("Thiếu lý do sau từ “vì”.","Missing reason after “by”."));
    const id=claim.kind+"|"+claim.names.join("|");
    if(!checks.has(id)){
      try {
        prepareBoard(makeBoardRequest(claim.kind,path,links,points));
        checks.set(id,examine(claim.kind,path,links,db));
      } catch {
        return fail(tr("Kiểm tra điểm trùng, tọa độ và liên kết dựng hình.","Check for coincident points, inconsistent coordinates or missing links."));
      }
    }
    const result=checks.get(id);
    if(!result)return fail(tr("Hình suy biến hoặc thiếu dữ kiện.","Degenerate or incomplete figure."));
    if(result.status==="different"||result.snapshot===false)
      return fail(tr("Mâu thuẫn với tọa độ hiện tại.","Contradicts the current coordinates."));
    let from:number[]|undefined;
    if(["phep dung","cach dung","construction","gia thiet","given"].includes(rule)){
      if(result.status!=="proved")
        return fail(tr("Chỉ khớp số đo, chưa suy ra từ phép dựng.","Measurement only. Not established by construction."));
      if(!premises.has(key(claim)))
        return fail(tr("Đây là kết quả cần suy ra. Hãy nêu dữ kiện dựng hình rồi dùng định lý phù hợp.",
          "This is a consequence. State the construction facts and apply a suitable theorem."));
    } else {
      from=justify(rule,claim,prior);
      if(!from){
        const line=fail(tr("Chưa đủ bước trước hoặc lý do chưa được hỗ trợ.","Missing prior facts or unsupported reason."));
        if(claim.kind==="congruent"){
          const missing=triangleSides(claim.names).find(s=>!s.shared&&!prior.some(f=>key(f)===s.key));
          if(missing) line.hint=tr("Để dùng CCC, hãy kiểm tra thứ tự đỉnh và chứng minh ","For SSS, check the vertex order and establish ")+missing.left+" = "+missing.right+".";
        }
        if(claim.kind==="tangent" || claim.kind==="twoTangents")
          line.hint=tr("Với mỗi tiếp điểm, cần chứng minh điểm đó thuộc đường tròn và bán kính vuông góc với tiếp tuyến.",
            "For each contact point, establish circle membership and perpendicularity to the radius.");
        if(claim.kind==="perpBisector")
          line.hint=tr("Hãy chỉ ra trung điểm và chứng minh hai đường vuông góc.","Identify the midpoint and prove perpendicularity.");
        return line;
      }
    }
    prior.push({...claim,step:index+1});
    return {text,valid:true,message:tr("Bước hợp lệ.","Valid step."),from};
  });
  const reached=prior.some(p=>key(p)===key(goal));
  return {comments:lines.map(line=>line.message),lines,reached,complete:reached&&lines.every(line=>line.valid)};
}
