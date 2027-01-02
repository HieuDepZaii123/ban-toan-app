import type { NamedPoint } from "./planeDraft.ts";
import type { Pt } from "./plane.ts";
import { moveLinked, type FigureLink } from "./linkedFigures.ts";

export type Direction = {
  a:string; b:string; c:string; d:string;
  degrees:number; length:number | null;
};

// Screen y increases downwards. Positive angles rotate counterclockwise.
export function align(points:NamedPoint[],links:FigureLink[],rule:Direction,move?:{name:string;target:Pt}) {
  const {a,b,c,d,degrees,length} = rule;
  if (a===b || [a,b,c].includes(d) || !Number.isFinite(degrees)) return null;
  const base = move && move.name!==d
    ? points.map(p=>p.name===move.name ? {...p,...move.target,name:p.name} : p)
    : points;
  const find=(name:string)=>base.find(p=>p.name===name);
  const origin=find(a), ref=find(b), pivot=find(c), old=points.find(p=>p.name===d);
  const prior=points.find(p=>p.name===c);
  if(!origin || !ref || !pivot || !old || !prior) return null;
  const x=ref.x-origin.x,y=ref.y-origin.y;
  if(Math.hypot(x,y)<1e-8) return null;
  const angle=Math.atan2(y,x)-degrees*Math.PI/180;
  const u=Math.cos(angle),v=Math.sin(angle);
  const radius=length ?? (move?.name===d
    ? (move.target.x-pivot.x)*u+(move.target.y-pivot.y)*v
    : Math.hypot(old.x-prior.x,old.y-prior.y));
  if(!(radius>1e-8)) return null;
  return moveLinked(base,links,d,{x:pivot.x+radius*u,y:pivot.y+radius*v});
}

export function drawDirection(ctx:CanvasRenderingContext2D,points:NamedPoint[],rule:Direction) {
  const [a,b,c,d]=[rule.a,rule.b,rule.c,rule.d].map(name=>points.find(p=>p.name===name));
  if(!a||!b||!c||!d)return;
  ctx.save();
  ctx.lineWidth=3;
  ctx.strokeStyle="#168478";
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  ctx.strokeStyle="#dc7626";
  ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.stroke();
  const start=Math.atan2(b.y-a.y,b.x-a.x);
  const r=Math.min(26,Math.hypot(d.x-c.x,d.y-c.y)*.45,Math.hypot(b.x-a.x,b.y-a.y)*.45);
  ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(c.x,c.y,r,start,start-rule.degrees*Math.PI/180,rule.degrees>0);ctx.stroke();
  ctx.setLineDash([4,4]);
  ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+48*Math.cos(start),c.y+48*Math.sin(start));ctx.stroke();
  ctx.restore();
}
