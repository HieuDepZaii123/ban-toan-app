import {certify,type Relation} from "./symbolic.ts";
import {derive,type FigureLink,type Named} from "./linkedFigures.ts";
import type {ProofStep} from "./deductive.ts";

type Goal = ["equal"|"midpoint"|"perpendicular", Named[], string];
export type Auxiliary = {radius?:number; strategy?:ProofStep; bridge?:[Named,Named]; construction?:{point:Named;ends:Named[]}[]; point:Named; ends:Named[]; steps:ProofStep[]};

// Search on a temporary graph. Coordinates only reject candidates, never prove one.
export function auxiliary(kind:Relation,path:Named[],links:FigureLink[]):Auxiliary|null {
  if(path.length!==4 || !links.length || !["parallel","equal","half","cyclic","perpendicular"].includes(kind))return null;
  const [a,b,c,d]=path as [Named,Named,Named,Named];
  const used=new Set([...path.map(p=>p.name),...links.flatMap(l=>[...l.anchors,...Object.values(l.outputs)])]);
  let name="K";
  for(let i=1;used.has(name);i++)name="K"+i;
  const dist=(x:Named,y:Named)=>Math.hypot(x.x-y.x,x.y-y.y);
  const near=(x:number,y:number)=>Math.abs(x-y)<=1e-8*Math.max(1,x,y);
  const line=(x:Named,y:Named)=>x.name+y.name;
  const eq=(x:Named,y:Named,z:Named,w:Named):Goal=>["equal",[x,y,z,w],line(x,y)+" = "+line(z,w)];
  const normal=(x:Named,y:Named,z:Named,w:Named):Goal=>["perpendicular",[x,y,z,w],line(x,y)+" ⟂ "+line(z,w)];
  const step=(vi:string,en:string)=>({vi,en});
  function attempt(shape:"mid"|"centers"|"perp",anchors:Named[],ends:Named[],
    goals:(k:Named)=>Goal[],why:ProofStep):Auxiliary|null {
    const key=shape==="mid"?"M":shape==="centers"?"O":"H";
    const pos=derive(shape,anchors)?.[key];
    if(!pos||!Number.isFinite(pos.x+pos.y))return null;
    const point={...pos,name};
    const graph:FigureLink[]=[...links,{shape,anchors:anchors.map(p=>p.name),outputs:{[key]:name},sides:0}];
    const label=anchors.map(p=>p.name).join("");
    const steps=[shape==="mid"?step("Dựng "+name+" là trung điểm "+label+".","Construct midpoint "+name+" of "+label+"."):
      shape==="centers"?step("Dựng tâm ngoại tiếp "+name+" của tam giác không suy biến "+label+".","Construct circumcenter "+name+" of nondegenerate triangle "+label+"."):
      step("Hạ "+anchors[2]!.name+name+" vuông góc với "+label.slice(0,-anchors[2]!.name.length)+".","Drop the perpendicular from "+anchors[2]!.name+" to "+line(anchors[0]!,anchors[1]!)+" at "+name+".")];
    const targets=goals(point);
    for(const [goal,pts,text] of targets){
      const [x,y,z,w]=pts as [Named,Named,Named,Named];
      if(dist(x,y)<1e-9)return null;
      if(goal==="midpoint"){
        if(!near((x.x+y.x)/2,z.x)||!near((x.y+y.y)/2,z.y))return null;
      }else if(dist(z,w)<1e-9 || (goal==="equal"?!near(dist(x,y),dist(z,w)):
        Math.abs((y.x-x.x)*(w.x-z.x)+(y.y-x.y)*(w.y-z.y))>1e-8*dist(x,y)*dist(z,w)))return null;
      const proof=certify(goal,pts.map(p=>p.name),graph);
      if(!proof.zero||proof.limited||proof.incomplete)return null;
      const conditions=proof.conditions.length?" ("+proof.conditions.join(", ")+")":"";
      const trace=[...new Set(proof.trace)].join(", ");
      const formula=goal==="midpoint"?"2"+z.name+" = "+x.name+" + "+y.name:
        goal==="equal"?line(x,y)+"² − "+line(z,w)+"² = 0":"→"+line(x,y)+" · →"+line(z,w)+" = 0";
      const detail=(trace?trace+" ⇒ ":"")+formula+(formula===text?"":" ⇒ "+text)+conditions;
      steps.push(step("Theo phép dựng, "+detail,"By construction, "+detail));
    }
    const strategy=shape==="centers"||kind==="cyclic"
      ? step("Tìm một tâm chung để thay bài toán đồng viên bằng việc so sánh các bán kính.","Look for a common center so that equal radii establish concyclicity.")
      : kind==="half"
      ? step("Chia đôi đoạn thứ hai để chỉ cần chứng minh hai độ dài bằng nhau.","Bisect the second segment to reduce the goal to equal lengths.")
      : shape==="perp" && kind==="parallel"
      ? step("Tìm một đường vuông góc chung cho hai đường phân biệt.","Seek a common perpendicular to the two distinct lines.")
      : targets[0]?.[0]==="midpoint" && shape==="mid"
      ? step("Thử ghép hai đoạn thành hai cạnh đối của hình bình hành bằng cách tìm trung điểm chung của hai đường chéo.","Look for a parallelogram by checking whether its diagonals share a midpoint.")
      : step("Dùng đường trung trực để liên hệ khoảng cách bằng nhau với góc vuông.","Use a perpendicular bisector to connect equal distances with a right angle.");
    return {point,ends,strategy,steps:[...steps,why]};
  }
  if(kind==="half")return attempt("mid",[c,d],[c,d,a,b],k=>[eq(a,b,c,k)],
    step("Một nửa đoạn thứ hai bằng đoạn thứ nhất.","The first segment equals half the second."));
  if(kind==="cyclic"){
    if(new Set(path.map(p=>p.name)).size!==4)return null;
    const why=step("Bốn điểm phân biệt cách đều "+name+" nên đồng viên.","Four distinct points equidistant from "+name+" are concyclic.");
    for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
      const plan=attempt("mid",[path[i]!,path[j]!],path,k=>[eq(k,a,k,b),eq(k,a,k,c),eq(k,a,k,d)],why);
      if(plan)return plan;
    }
    return attempt("centers",[a,b,c],path,k=>[eq(k,a,k,d)],why);
  }
  if(kind==="parallel"||kind==="equal"){
    if(Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))>1e-9 && new Set(path.map(p=>p.name)).size===4)for(const [x,y] of [[c,d],[d,c]] as const){
      const plan=attempt("mid",[a,x],path,k=>[["midpoint",[b,y,k],"2"+name+" = "+b.name+" + "+y.name]],
        step("Hai đường chéo cắt nhau tại trung điểm mỗi đường nên hai cạnh đối song song và bằng nhau.",
        "The diagonals bisect each other, so opposite sides are parallel and equal."));
      if(plan)return plan;
    }
    if(kind==="parallel")return attempt("perp",[a,b,c],[c],k=>[normal(c,k,c,d)],
      step("Hai đường phân biệt cùng vuông góc với "+c.name+name+" nên song song.","Both distinct lines are perpendicular to "+c.name+name+" and hence parallel."));
    for(const [x,y] of [[a,b],[b,a]] as const)for(const [z,w] of [[c,d],[d,c]] as const){
      if(x.name!==z.name||y.name===w.name)continue;
      const plan=attempt("mid",[y,w],[x,y,w],k=>[normal(x,k,y,w)],
        step(x.name+" nằm trên đường trung trực nên cách đều hai đầu đoạn.",x.name+" lies on the perpendicular bisector and is equidistant from the endpoints."));
      if(plan)return plan;
    }
  }
  if(kind==="perpendicular" && new Set(path.map(p=>p.name)).size===3){
    for(const [v,x] of [[a,b],[b,a]] as const){
      const shared=c.name===v.name?c:d.name===v.name?d:null;
      if(!shared || shared.x!==v.x || shared.y!==v.y)continue;
      const y=shared===c?d:c;
      if(Math.abs((x.x-v.x)*(y.y-v.y)-(x.y-v.y)*(y.x-v.x))<=1e-9*dist(x,v)*dist(y,v))continue;
      const plan=attempt("mid",[x,y],[x,v,y],k=>[eq(k,v,k,x)],
        step("Vì "+name+" là trung điểm "+line(x,y)+", ba điểm "+x.name+", "+v.name+", "+y.name+" cùng thuộc đường tròn đường kính "+line(x,y)+". Góc tại "+v.name+" chắn nửa đường tròn nên bằng 90°.",
          "Since "+name+" bisects "+line(x,y)+", the three points lie on the circle with diameter "+line(x,y)+". The inscribed angle at "+v.name+" is 90°."));
      if(plan)return {...plan,radius:dist(x,y)/2,strategy:step("Muốn chứng minh góc tại "+v.name+" vuông, thử lấy "+line(x,y)+" làm đường kính. Chỉ cần kiểm tra khoảng cách từ trung điểm đến "+v.name+" có bằng bán kính không.",
        "To prove the angle at "+v.name+" is right, try "+line(x,y)+" as a diameter. Check whether its midpoint is one radius away from "+v.name+".")};
    }
  }
  if(kind==="perpendicular")for(const [x,y,z,w] of [[a,b,c,d],[a,b,d,c],[c,d,a,b],[c,d,b,a]] as const){
    const plan=attempt("perp",[x,y,z],[x,y,z,w],k=>[["midpoint",[x,y,k],"2"+name+" = "+x.name+" + "+y.name],eq(w,x,w,y)],
      step("Đường vuông góc đi qua trung điểm là đường trung trực. Điểm còn lại cách đều hai đầu nên cũng nằm trên đường này.","The normal through the midpoint is the perpendicular bisector. The other point is equidistant from the endpoints and lies on it too."));
    if(plan)return plan;
  }
  return null;
}
