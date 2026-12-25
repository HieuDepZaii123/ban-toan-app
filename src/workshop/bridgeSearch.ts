import {sources} from "./reasoning.ts";
import {certify,type Relation} from "./symbolic.ts";
import {derive,type Named,type FigureLink} from "./linkedFigures.ts";
import type {Auxiliary} from "./auxiliary.ts";
import type {ProofStep} from "./deductive.ts";

type Node={p:Named; parents:Named[]; link:FigureLink; step:ProofStep};
type Segment=[Named,Named];
export type FirstMove="auto"|"mirror"|"parallelLine";
const label=([a,b]:Segment)=>a.name+b.name;
const length=([a,b]:Segment)=>Math.hypot(a.x-b.x,a.y-b.y);
const step=(vi:string,en:string)=>({vi,en});

// Enumerate construction programs independently of the target. A second
// operation may consume the first output. Coordinates only prune candidates.
function nodes(pts:Named[],name:string,required?:Named,move:FirstMove="auto",deep=false){
  const result:Node[]=[];
  function add(shape:"mid"|"halfTurn"|"perp"|"mediatrix"|"mirror"|"parallelLine",parents:Named[],key:string,why:ProofStep){
    if(move!=="auto"&&move!==shape)return;
    if(required&&!parents.includes(required))return;
    const pos=derive(shape,parents)?.[key];
    if(!pos||!Number.isFinite(pos.x+pos.y)||pts.some(q=>length([q,{...pos,name}])<1e-8))return;
    result.push({p:{...pos,name},parents,step:why,link:{shape,sides:0,anchors:parents.map(p=>p.name),outputs:{[key]:name}}});
  }
  for(const [i,a] of pts.entries())for(const [j,b] of pts.entries()){
    if(i===j)continue;
    const ab=a.name+b.name;
    if(i<j){
      add("mid",[a,b],"M",step(name+" là trung điểm "+ab+".",name+" is the midpoint of "+ab+"."));
      const offset=" (Δx, Δy) = ("+a.name+"ᵧ − "+b.name+"ᵧ, "+b.name+"ₓ − "+a.name+"ₓ).";
      add("mediatrix",[a,b],"P",step("Từ trung điểm "+ab+" dịch đến "+name+" trên trung trực theo vectơ"+offset,
        "From the midpoint of "+ab+" move to "+name+" on its perpendicular bisector by"+offset));
      for(const c of pts)if(c!==a&&c!==b)add("perp",[a,b,c],"H",
        step("Từ "+c.name+" hạ vuông góc xuống "+ab+" tại "+name+".","Project "+c.name+" onto "+ab+" at "+name+"."));
    }
    add("halfTurn",[a,b],"Q",step("Lấy "+name+" đối xứng với "+b.name+" qua "+a.name+".","Reflect "+b.name+" about "+a.name+" to get "+name+"."));
  }
  // Keep the synchronous preview small. These extra transforms run in the worker.
  if(deep)for(const [i,a] of pts.entries())for(const [j,b] of pts.entries()){
    if(i===j)continue;
    for(const [k,c] of pts.entries()){
      if(i===k||j===k)continue;
      const ab=a.name+b.name;
      if(i<j)add("mirror",[a,b,c],"Q",step(
        "Lấy "+name+" đối xứng với "+c.name+" qua đường thẳng "+ab+".",
        "Reflect "+c.name+" across line "+ab+" to obtain "+name+"."));
      // B+C−A is unchanged if the last two parents are swapped.
      if(j<k)add("parallelLine",[a,b,c],"D",step(
        "Tịnh tiến "+c.name+" theo vectơ →"+ab+" được "+name+".",
        "Translate "+c.name+" by vector →"+ab+" to obtain "+name+"."));
    }
  }
  return result;
}

export function searchBridge(kind:Relation,path:Named[],links:FigureLink[]):Auxiliary|null {
  const fast=bridgePlans(kind,path,links,0).next();
  return fast.done?fast.value:null;
}

export type Progress={depth:number;tested:number};
export function* bridgePlans(kind:Relation,path:Named[],links:FigureLink[],startDepth=1,move:FirstMove="auto"):Generator<Progress,Auxiliary|null>{
  const three=kind==="circle"||kind==="collinear"||kind==="midpoint";
  if(!links.length||path.length!==(three?3:4)||!["equal","half","circle","parallel","perpendicular","collinear","midpoint","cyclic"].includes(kind) || (kind==="cyclic"&&!startDepth))return null;
  // Repeated rational projections can make a single certificate much
  // more expensive than the entire affine search. Keep the direct solver.
  const {used:dependencies}=sources(path.map(p=>p.name),links);
  const costly=dependencies.filter(l=>["perp","intersect","mirror","centers","bisect","lineCircle","circleCircle","tangents","invert"].includes(l.shape));
  if(!dependencies.length || (!startDepth && costly.length>1))return null;
  const [a,b,c,d]=path as [Named,Named,Named,Named];
  const left:Segment=kind==="midpoint"?[a,c]:[a,b];
  const right:Segment=kind==="midpoint"?[b,c]:three?[a,c]:[c,d];
  const pts=[...new Map(path.map(p=>[p.name,p])).values()];
  const used=new Set([...pts.map(p=>p.name),...links.flatMap(l=>[...l.anchors,...Object.values(l.outputs)])]);
  function fresh(prefix:string){let k=prefix;while(used.has(k))k+="′";return k;}
  const first=nodes(pts,fresh(startDepth?"T1":"U"),undefined,startDepth?move:"auto",!!startDepth);
  const second=fresh("V");
  let budget=startDepth?Infinity:costly.length?4:24;
  function tryPlan(plan:Node[],bridge:Segment):Auxiliary|null {
    const size=length(bridge);
    if(!(size>1e-8)||!Number.isFinite(size))return null;
    const graph=[...links,...plan.map(n=>n.link)];
    const steps=plan.map(n=>n.step);
    function check(rel:Relation,s:Segment,t:Segment){
      if(budget--<=0)return false;
      const cert=certify(rel,[...s,...t].map(p=>p.name),graph);
      if(!cert.zero||cert.limited||cert.incomplete)return false;
      const text=(rel==="half"?"2":"")+label(s)+
        (rel==="perpendicular"?" ⟂ ":rel==="parallel"?" ∥ ":" = ")+label(t);
      const statement=rel==="parallel"?"det(→"+label(s)+", →"+label(t)+") = 0":text;
      const detail=[...new Set(cert.trace),statement].join(" ⇒ ")+(cert.conditions.length?" ("+cert.conditions.join(", ")+")":"");
      steps.push(step("Thay tọa độ theo phép dựng, "+detail,"Substitute construction coordinates, "+detail));
      return true;
    }
    const m=label(bridge);
    steps.push(step("Nối "+m+". Xét các cấu hình mà phép dựng xác định và "+m+" ≠ 0.",
      "Join "+m+". Assume the constructions are defined and "+m+" ≠ 0."));
    if(kind==="cyclic"){
      const center=bridge[0];
      if(bridge[1]!==a || ![b,c,d].every(p=>Math.abs(length([center,p])/size-1)<1e-9 && check("equal",bridge,[center,p])))return null;
      steps.push(step("Bốn điểm phân biệt cách đều "+center.name+" nên đồng viên.","Four distinct points equidistant from "+center.name+" are concyclic."));
    }else if(kind==="parallel"||kind==="perpendicular"||kind==="collinear"){
      function direction([p,q]:Segment){
        const x=q.x-p.x,y=q.y-p.y,u=bridge[1].x-bridge[0].x,v=bridge[1].y-bridge[0].y;
        const tol=1e-9*Math.hypot(x,y)*size;
        if(Math.abs(x*u+y*v)<=tol)return "perpendicular";
        if(Math.abs(x*v-y*u)<=tol && Math.abs(x*(bridge[0].y-p.y)-y*(bridge[0].x-p.x))>tol)return "parallel";
        return null;
      }
      const l=direction(left),r=direction(right);
      if(!l||!r||(l!==r)!==(kind==="perpendicular"))return null;
      if(!check(l,left,bridge)||!check(r,right,bridge))return null;
      steps.push(kind==="collinear"?step("Hai đường cùng phương và chung một điểm nên trùng nhau. Ba điểm thẳng hàng.","The lines share a direction and a point, so the three points are collinear."):
        kind==="parallel"?step("Hai đường phân biệt cùng phương nên song song.","The distinct lines have the same direction and are parallel."):
        step("Một đường cùng phương, đường kia vuông góc với "+m+" nên chúng vuông góc.","One line has the direction of "+m+" and the other perpendicular to it, so they are perpendicular."));
    }else{
      const ratio=[0.5,1,2].find(f=>Math.abs(length(left)/size-f)<1e-9);
      if(!ratio)return null;
      const target=kind==="half"?2*ratio:ratio;
      if(target>2||Math.abs(length(right)/size-target)>1e-9)return null;
      const verify=(s:Segment,f:number)=>f===2?check("half",bridge,s):check(f===1?"equal":"half",s,bridge);
      if(!verify(left,ratio)||!verify(right,target))return null;
      if(kind==="midpoint"){
        if(!check("half",left,[a,b]))return null;
        const fact=label(left)+" = "+label(right)+" = "+label([a,b])+"/2";
        steps.push(step(fact+". Tổng hai đoạn bằng đoạn nối hai đầu nên "+c.name+" là trung điểm.",fact+". The two lengths sum to the whole segment, so "+c.name+" is the midpoint."));
      }else{
        const fact=label(left)+(kind==="half"?" × 2 = ":" = ")+label(right);
        steps.push(step("Khử độ dài "+m+" được "+fact+(kind==="circle"?". Điểm thứ ba thuộc đường tròn.":"."),
          "Eliminating "+m+" gives "+fact+(kind==="circle"?". The third point lies on the circle.":".")));
      }
    }
    const last=plan[plan.length-1]!;
    const operation=plan[0]!.link.shape;
    const strategy=operation==="mirror"
      ?step("Phép đối xứng giữ nguyên khoảng cách đến các điểm trên trục. Dùng điểm ảnh để tạo đoạn trung gian "+m+".",
        "Reflection preserves distances to points on the axis. Use the image to build the intermediate segment "+m+".")
      :operation==="parallelLine"
      ?step("Tịnh tiến giữ nguyên hướng và độ dài của vectơ. Dùng điểm ảnh để dựng đoạn trung gian "+m+".",
        "Translation preserves vector direction and length. Use the image to build the intermediate segment "+m+".")
      :undefined;
    return {point:last.p,ends:last.parents,steps,bridge,...(strategy?{strategy}:{}),construction:plan.map(n=>({point:n.p,ends:n.parents}))};
  }
  if(startDepth){
    // Iterative deepening keeps only one branch and its siblings in memory.
    let tested=0;
    function* explore(plan:Node[],available:Named[],depth:number):Generator<Progress,Auxiliary|null>{
      const name=fresh("T"+(plan.length+1));
      for(const node of plan.length?nodes(available,name,undefined,"auto",true):first){
        const next=[...plan,node];
        if(next.length<depth){
          const found=yield* explore(next,[...available,node.p],depth);
          if(found)return found;
          continue;
        }
        for(const end of kind==="cyclic"?[a]:available){
          yield {depth,tested:++tested};
          // Do not pad a short solution with irrelevant auxiliary points.
          const needed=new Set([end.name,node.p.name]);
          for(let i=next.length-1;i>=0;i--){
            const n=next[i]!;
            if(needed.has(n.p.name))for(const parent of n.parents)needed.add(parent.name);
          }
          if(!next.every(n=>needed.has(n.p.name)))continue;
          const proof=tryPlan(next,[node.p,end]);
          if(proof)return proof;
        }
      }
      return null;
    }
    if(!first.length)return null;
    for(let depth=startDepth;;depth++){
      const before=tested;
      const found=yield* explore([],pts,depth);
      if(found||tested===before)return found;
    }
  }
  for(const node of first)for(const p of pts){
    if(budget<=0)return null;
    const result=tryPlan([node],[node.p,p]);
    if(result)return result;
  }
  const independent=nodes(pts,second);
  for(const node of first){
    const next=nodes([...pts,node.p],second,node.p);
    for(const other of [...independent,...next]){
      if(budget<=0)return null;
      const result=tryPlan([node,other],[node.p,other.p]);
      if(result)return result;
    }
  }
  return null;
}
