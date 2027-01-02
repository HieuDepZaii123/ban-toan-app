import type {Model} from "./customSolidMath.ts";
export function faceValues(model:Model,i:number){
  const a=model.vertices[i]!,b=model.vertices[(i+1)%model.m]!,c=model.vertices[model.m+(model.pointed?0:i)]!;
  const x=b.x-a.x,y=b.y-a.y,u=c.x-a.x,v=c.y-a.y;
  const base=Math.hypot(x,y);
  const height=Math.hypot(model.h,(x*v-y*u)/base);
  const t=(x*u+y*v)/(base*base);
  return {base,height,area:base*height/(model.pointed?2:1),foot:{x:a.x+t*x,y:a.y+t*y,z:0}};
}

