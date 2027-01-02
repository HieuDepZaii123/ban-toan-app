import type { Pt } from "./plane.ts";
import { polygon,det,diff } from "./planarMeasures.ts";

export type Kind="pyramid"|"cone"|"box"|"prism"|"cylinder"|"frustum";
type BasePoint=Pt & {name?:string};
export type Settings={kind:Kind;a:number;b:number;h:number;n:number;dx:number;dy:number;outline?:BasePoint[]};
export type Vertex=BasePoint & {z:number};
export const initial:Settings={kind:"pyramid",a:6,b:4,h:5,n:4,dx:0,dy:0};
export const roundKind=(k:Kind)=>k==="cone" || k==="cylinder" || k==="frustum";

export function buildSolid(p:Settings) {
  const {kind,a,b,h,n,outline}=p;
  const round=roundKind(kind), pointed=kind==="pyramid" || kind==="cone";
  const dx=round?0:p.dx, dy=round?0:p.dy;
  if(![a,b,h,dx,dy].every(Number.isFinite) || Math.max(a,b,h,Math.abs(dx),Math.abs(dy))>1000 ||
     Math.min(a,b,h)<=0 || !Number.isInteger(n) || n<3 || n>12) return null;
  const count=round?96:n;
  const radius=round?a:a/(2*Math.sin(Math.PI/n));
  let base:BasePoint[];
  if(outline && (kind==="pyramid" || kind==="prism")) base=outline;
  else if(kind==="box" || (kind==="pyramid" && n===4))
    base=[{x:-a/2,y:-b/2},{x:a/2,y:-b/2},{x:a/2,y:b/2},{x:-a/2,y:b/2}];
  else base=Array.from({length:count},(_,i)=>{
    const theta=2*Math.PI*i/count;
    return {x:radius*Math.cos(theta),y:radius*Math.sin(theta)};
  });
  if(base.length>128) return null;
  const metrics=round?null:polygon(base,1);
  if(metrics && (metrics.issue || !metrics.convex)) return null;
  const area=metrics?metrics.area:Math.PI*a*a;
  const m=base.length;
  const x0=base.reduce((s,v)=>s+v.x,0)/m,y0=base.reduce((s,v)=>s+v.y,0)/m;
  const bottom:Vertex[]=base.map(v=>({...v,x:v.x-x0,y:v.y-y0,z:0}));
  if(bottom.reduce((sum,v,i)=>sum+det(v,bottom[(i+1)%m]!),0)<0)bottom.reverse();
  const topRadius=pointed?0:kind==="frustum"?b:a;
  const top=pointed?[{x:dx,y:dy,z:h}]:bottom.map(v=>({
    x:v.x*(round?topRadius/a:1)+dx,y:v.y*(round?topRadius/a:1)+dy,z:h,
  }));
  const vertices:Vertex[]=[...bottom,...top];
  const ring=bottom.map((_,i)=>i);
  const faces:number[][]=[[...ring].reverse()];
  if(!pointed) faces.push(ring.map(i=>m+i));
  let lateral=0;
  bottom.forEach((v,i)=>{
    const j=(i+1)%m;
    faces.push(pointed?[i,j,m]:[i,j,m+j,m+i]);
    const e=diff(v,bottom[j]!);
    // Magnitude of edge cross lateral vector. Triangle faces take half.
    lateral+=Math.hypot(e.x*h,e.y*h,det(e,diff(v,top[pointed?0:i]!)))*(pointed ? 0.5 : 1);
  });
  const slant=Math.hypot(a-topRadius,h);
  if(round) lateral=Math.PI*(a+topRadius)*slant;
  const surface=area+lateral+(pointed?0:round?Math.PI*topRadius**2:area);
  const volume=kind==="frustum"?Math.PI*h*(a*a+a*b+b*b)/3:area*h/(pointed?3:1);
  return {vertices,faces,area,volume,surface,lateral,slant,round,pointed,m,dx,dy,h};
}
export type Model=NonNullable<ReturnType<typeof buildSolid>>;
