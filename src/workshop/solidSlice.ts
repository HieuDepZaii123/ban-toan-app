import type { Model } from "./customSolidMath.ts";

// All supported sections are homothetic. Integrate the square of the
// linear scale on each side separately to avoid subtracting close volumes.
export function cutAt(model:Model,t:number) {
  if(!(t>=0 && t<=1)) throw new RangeError("Height fraction outside [0,1]");
  const {vertices,m,h,area,pointed,round}=model;
  const top=vertices[m]!;
  const ratio=pointed?0:round?Math.hypot(top.x,top.y)/Math.hypot(vertices[0]!.x,vertices[0]!.y):1;
  const k=1-t+t*ratio;
  const ring=vertices.slice(0,m).map((p,i)=>{
    const q=pointed?top:vertices[m+i]!;
    return {x:(1-t)*p.x+t*q.x,y:(1-t)*p.y+t*q.y,z:t*h};
  });
  const below=area*h*t*(1+k+k*k)/3;
  const above=area*h*(1-t)*(k*k+k*ratio+ratio*ratio)/3;
  const perimeter=round?2*Math.sqrt(Math.PI*area)*k:ring.reduce((s,p,i)=>{
    const q=ring[(i+1)%m]!;
    return s+Math.hypot(p.x-q.x,p.y-q.y);
  },0);
  return {ring,below,above,perimeter,area:area*k*k,height:h*t,ratio};
}

export function halfHeight(model:Model){
  let low=0,high=1;
  for(let i=0;i<45;i++){
    const mid=(low+high)/2;
    if(cutAt(model,mid).below<model.volume/2)low=mid;
    else high=mid;
  }
  return (low+high)/2;
}
