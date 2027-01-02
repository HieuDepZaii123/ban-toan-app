import type {NamedPoint} from "./planeDraft.ts";
import type {LockedPair} from "./lockedDistance.ts";

// Pin the dragged point and the opposite end of the first bar.
// Project the remaining joints onto their distance constraints.
export function solveBars(points:NamedPoint[],bars:LockedPair[],name:string,target:{x:number;y:number}){
  const joint=new Map(points.map(p=>[p.name,{...p}]));
  const start=joint.get(name);
  if(!start)return null;
  const bar=bars.find(q=>q.a===name||q.b===name);
  if(!bar)return points;
  const pivot=joint.get(bar.a===name?bar.b:bar.a);
  if(!pivot)return null;
  const dx=target.x-pivot.x,dy=target.y-pivot.y,d=Math.hypot(dx,dy);
  if(!(d>1e-9))return null;
  start.x=pivot.x+dx*bar.radius/d;
  start.y=pivot.y+dy*bar.radius/d;
  const fixed=(p:NamedPoint)=>p===start||p===pivot;
  for(let k=0;k<150;k++){
    let ok=true;
    for(const {a,b,radius} of bars){
      const p=joint.get(a),q=joint.get(b);
      if(!p||!q)return null;
      const x=q.x-p.x,y=q.y-p.y,len=Math.hypot(x,y);
      if(Math.abs(len-radius)<=1e-10*Math.max(1,radius))continue;
      if(!len||fixed(p)&&fixed(q))return null;
      ok=false;
      const w=(len-radius)/len/(fixed(p)||fixed(q)?1:2);
      if(!fixed(p)){p.x+=w*x;p.y+=w*y}
      if(!fixed(q)){q.x-=w*x;q.y-=w*y}
    }
    if(ok)return Array.from(joint.values());
  }
  return null;
}
