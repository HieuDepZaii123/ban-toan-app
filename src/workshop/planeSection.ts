import type { Model, Vertex } from "./customSolidMath.ts";

import {roundSection} from "./roundSection.ts";
type V=Vertex;
const diff=(a:V,b:V)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
const dot=(a:V,b:V)=>a.x*b.x+a.y*b.y+a.z*b.z;
const cross=(a:V,b:V)=>({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x});
const norm=(a:V)=>Math.hypot(a.x,a.y,a.z);
const unit=(a:V)=>{const s=norm(a);return {x:a.x/s,y:a.y/s,z:a.z/s}};
const lerp=(a:V,b:V,t:number)=>({x:a.x*(1-t)+b.x*t,y:a.y*(1-t)+b.y*t,z:a.z*(1-t)+b.z*t});
export type PlaneSpec={tilt:number;azimuth:number;position:number;through?:number[]};

export function section(model:Model,{tilt,azimuth,position,through}:PlaneSpec){
  const {vertices,faces}=model;
  if(![tilt,azimuth,position].every(Number.isFinite)||position<0||position>1)return null;
  const polar=tilt*Math.PI/180,az=azimuth*Math.PI/180;
  let normal:V={x:Math.sin(polar)*Math.cos(az),y:Math.sin(polar)*Math.sin(az),z:Math.cos(polar)};
  if(model.round)return through?null:roundSection(model,normal,position);
  if(through){
    const [a,b,c]=through.map(i=>vertices[i]);
    if(!a||!b||!c)return null;
    const u=diff(b,a),v=diff(c,a),n=cross(u,v);
    if(norm(n)<=1e-12*norm(u)*norm(v))return null;
    normal=unit(n);
    if(normal.z<0)normal={x:-normal.x,y:-normal.y,z:-normal.z};
  }
  const heights=vertices.map(p=>dot(normal,p));
  const lo=Math.min(...heights),hi=Math.max(...heights);
  const offset=through?heights[through[0]!]!:lo+(hi-lo)*position;
  const eps=Math.max(...vertices.map(norm))*1e-11;
  const side=heights.map(x=>Math.abs(x-offset)<=eps?0:x-offset);
  const hits=new Map<string,V>();
  const pieces:V[][]=[];
  // Clip every boundary face to the negative half-space, sharing edge hits.
  for(const face of faces){
    const poly:V[]=[];
    face.forEach((i,k)=>{
      const j=face[(k+1)%face.length]!,a=vertices[i]!,b=vertices[j]!;
      const da=side[i]!,db=side[j]!;
      if(da<=0)poly.push(a);
      if(da===0)hits.set(String(i),a);
      if(da*db<0){
        const key=i<j?i+":"+j:j+":"+i;
        const p=hits.get(key)??lerp(a,b,da/(da-db));
        hits.set(key,p);poly.push(p);
      }
    });
    if(poly.length>=3)pieces.push(poly);
  }
  const pts=[...hits.values()];
  if(!pts.length)return null;
  const center=pts.reduce<V>((s,p)=>({x:s.x+p.x/pts.length,y:s.y+p.y/pts.length,z:s.z+p.z/pts.length}),{x:0,y:0,z:0});
  const u=unit(cross(Math.abs(normal.z)<.9?{x:0,y:0,z:1}:{x:0,y:1,z:0},normal));
  const v=cross(normal,u);
  const flat=pts.map(p=>({p,x:dot(diff(p,center),u),y:dot(diff(p,center),v)}))
    .sort((a,b)=>Math.atan2(a.y,a.x)-Math.atan2(b.y,b.x));
  let area=0,perimeter=0,volume=0;
  const edges=flat.map((a,i)=>{
    const b=flat[(i+1)%flat.length]!;
    const length=Math.hypot(a.x-b.x,a.y-b.y);
    const triangle=Math.abs(a.x*b.y-a.y*b.x)/2;
    area+=triangle;
    if(flat.length>=3)perimeter+=length;
    return {length,triangle};
  });
  // The center belongs to every clipping plane. Tetrahedra based on the
  // new cap have zero volume; the old faces partition the retained solid.
  for(const poly of pieces){
    const a=diff(poly[0]!,center);
    for(let i=1;i+1<poly.length;i++){
      volume+=Math.abs(dot(a,cross(diff(poly[i]!,center),diff(poly[i+1]!,center))))/6;
    }
  }
  const meshVolume=model.volume;
  const fraction=side.every(x=>x<=0)?1:side.every(x=>x>=0)?0:Math.min(1,volume/meshVolume);
  return {normal,offset,flat,edges,area,perimeter,ring:flat.map(q=>q.p),fraction,
    below:model.volume*fraction,above:model.volume*(1-fraction)};
}

export function bisectSection(model:Model,tilt:number,azimuth:number){
  let lo=0,hi=1;
  for(let i=0;i<42;i++){
    const position=(lo+hi)/2;
    const result=section(model,{tilt,azimuth,position});
    if(!result)throw new RangeError("Invalid cutting plane");
    if(result.fraction<.5)lo=position;else hi=position;
  }
  return (lo+hi)/2;
}
