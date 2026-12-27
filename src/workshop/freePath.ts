import { freshName } from "./linkedFigures.ts";
import { nearIndex, type Pt } from "./plane.ts";
import { distance, polygon } from "./planarMeasures.ts";
import type { NamedPoint } from "./planeDraft.ts";
import type { SegRef } from "./select.ts";

export const inks = ["#08786d","#2863b1","#b44364","#ba580c"] as const;
export type Stroke = { ink: typeof inks[number]; path: Pt[] };

export function vertexAt(points:NamedPoint[], path:NamedPoint[], p:Pt, tolerance:number) {
  const all = [...points,...path];
  const hit = nearIndex(all,p.x,p.y,tolerance);
  return all[hit] ?? {...p,name:freshName(new Set(all.map(v=>v.name)))};
}

export function traceLength(path:Pt[],scale:number) {
  return path.slice(1).reduce((sum,p,i)=>sum+distance(path[i]!,p),0)/scale;
}

// A path is a preview until explicitly finished. Shared points and edges
// retain their existing identities, including points from linked figures.
export function buildPath(points:NamedPoint[], segs:SegRef[], outlines:string[][],
  path:NamedPoint[], closed:boolean) {
  if (path.length < (closed?3:2)) return null;
  if (closed && polygon(path,1).issue) return null;
  const next = points.slice(), edges = segs.slice();
  const ids = new Map(next.map((p,i)=>[p.name,i]));
  const indices = path.map(p=>{
    const known = ids.get(p.name);
    if (known!==undefined) return known;
    ids.set(p.name,next.length);
    next.push(p);
    return next.length-1;
  });
  const key = (a:number,b:number)=>Math.min(a,b)+":"+Math.max(a,b);
  const existing = new Set(edges.map(({a,b})=>key(a,b)));
  for (let i=0;i<indices.length-(closed?0:1);i++) {
    const a = indices[i]!, b = indices[(i+1)%indices.length]!;
    if (a===b || distance(next[a]!,next[b]!)<1e-8) return null;
    if (!existing.has(key(a,b))) {
      edges.push({a:Math.min(a,b),b:Math.max(a,b)});
      existing.add(key(a,b));
    }
  }
  const names = path.map(p=>p.name);
  const duplicate = outlines.some(r=>{
    const start = r.indexOf(names[0]!);
    return start>=0 && r.length===names.length && [1,-1].some(dir=>
      names.every((name,i)=>r[(start+dir*i+r.length)%r.length]===name));
  });
  return {points:next,segs:edges,outlines:closed && !duplicate ? [names,...outlines] : outlines};
}

export function hasSide(names:string[], a:string, b:string) {
  return names.some((p,i)=>{
    const q = names[(i+1)%names.length];
    return (p===a && q===b) || (p===b && q===a);
  });
}

export function regionsOf(points:NamedPoint[], outlines:string[][], scale:number) {
  const byName = new Map(points.map(p=>[p.name,p]));
  return outlines.flatMap(names=>{
    const vertices = names.map(name=>byName.get(name));
    if (!vertices.every((p):p is NamedPoint=>!!p)) return [];
    return [{names,vertices,metrics:polygon(vertices,scale)}];
  });
}

export function hitStroke(strokes:Stroke[],p:Pt,tolerance:number) {
  // Prefer the uppermost of two overlapping pen strokes.
  for (let i=strokes.length-1;i>=0;i--) {
    const path = strokes[i]!.path;
    for (let j=1;j<path.length;j++) {
      const a = path[j-1]!, b = path[j]!;
      const dx=b.x-a.x,dy=b.y-a.y;
      const t = Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy || 1)));
      if (Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)<=tolerance) return i;
    }
  }
  return -1;
}
