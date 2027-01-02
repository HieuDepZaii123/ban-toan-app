import type {Pt} from "./plane.ts";
import {distance} from "./planarMeasures.ts";

export const maps=["shift","turn","mirror","dilation","shear"] as const;
export type MapKind=typeof maps[number];

export function mapPolygon(points:Pt[],origin:Pt,id:MapKind,value:number,vertical:number,scale:number){
  const t=value*Math.PI/180;
  const c=Math.cos(t),s=Math.sin(t);
  // Screen coordinates increase downwards. Work with y upwards.
  return points.map(p=>{
    const x=p.x-origin.x,y=origin.y-p.y;
    const out=(u:number,v:number)=>({x:origin.x+u,y:origin.y-v});
    switch(id){
      case "shift":return out(x+value*scale,y+vertical*scale);
      case "turn":return out(c*x-s*y,s*x+c*y);
      case "mirror":return out(x,-y);
      case "dilation":return out(value*x,value*y);
      case "shear":return out(x+value*y,y);
    }
  });
}

// Reject an identical boundary, including cyclic shifts and reversed labels.
export function sameBoundary(points:Pt[],image:Pt[]){
  const start=points.findIndex(p=>distance(p,image[0]!)<1e-7);
  const n=points.length;
  return start>=0&&[-1,1].some(sign=>image.every((p,i)=>distance(p,points[(start+i*sign+n)%n]!)<1e-7));
}
