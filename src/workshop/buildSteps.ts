import type { Pt } from "./plane.ts";

export const operations = [
  ["Trung điểm", "Midpoint", 2],
  ["Đoạn thẳng", "Segment", 2],
  ["Đường tròn (tâm, điểm)", "Circle (center, point)", 2],
  ["Hình chiếu lên đường thẳng", "Projection onto line", 3],
  ["Đối xứng qua điểm", "Point reflection", 2],
  ["Giao hai đường thẳng", "Line intersection", 4],
] as const;
export const baseNames = ["A","B","C","G","H","O","I","N","T"];
export const limit = 16;
// Stable numeric references for links. A failed construction keeps its slot.
export function validSteps(raw: unknown): raw is number[][] {
  if (!Array.isArray(raw) || raw.length > limit) return false;
  const points = new Set(baseNames.map((_,i)=>i));
  return raw.every((row,i)=>{
    if (!Array.isArray(row) || !Number.isInteger(row[0]) ||
        operations[row[0]]?.[2] !== row.length-1 ||
        !row.slice(1).every(id=>points.has(id))) return false;
    if (row[0] !== 1 && row[0] !== 2) points.add(baseNames.length+i);
    return true;
  });
}
export function unpack(values:number[]) {
  const rows:number[][] = [];
  for(let i=0;i<values.length;) {
    const size = operations[values[i]!]?.[2];
    if (!size) return null;
    rows.push(values.slice(i,i+size+1));
    i+=size+1;
  }
  return validSteps(rows) ? rows : null;
}
export type Shape = {point?:Pt; lines?:[Pt,Pt][]; radius?:number; center?:Pt};
function construct(op:number, [a,b,c,d]:Pt[]):Shape|null {
  if (!a || !b) return null;
  const x=b.x-a.x, y=b.y-a.y, r=Math.hypot(x,y);
  if (op===0) return {point:{x:a.x+x/2,y:a.y+y/2}};
  if (op===4) return {point:{x:b.x+x,y:b.y+y},lines:[[a,{x:b.x+x,y:b.y+y}]]};
  if (op===3 && c) {
    const u=c.x-b.x,v=c.y-b.y;
    if (Math.hypot(u,v)<1e-7) return null;
    const t=-(x*u+y*v)/(u*u+v*v);
    const point={x:b.x+t*u,y:b.y+t*v};
    return {point,lines:[[a,point],[b,c],[b,point]]};
  }
  if (r<1e-7) return null;
  if (op===1) return {lines:[[a,b]]};
  if (op===2) return {center:a,radius:r};
  if (op===5 && c && d) {
    const u=d.x-c.x,v=d.y-c.y,det=x*v-y*u;
    if (Math.hypot(u,v)<1e-7 || Math.abs(det)<=1e-10*r*Math.hypot(u,v)) return null;
    const t=((c.x-a.x)*v-(c.y-a.y)*u)/det;
    const point={x:a.x+t*x,y:a.y+t*y};
    return {point,lines:[[a,b],[a,point],[c,d],[c,point]]};
  }
  return null;
}
export function evaluateSteps(base:(Pt|undefined)[], rows:number[][]) {
  const points=[...base];
  return rows.map(([op,...refs])=>{
    const args=refs.map(id=>points[id]);
    const shape=args.every(p=>p!==undefined) ? construct(op!,args as Pt[]) : null;
    points.push(shape?.point);
    return shape;
  });
}
