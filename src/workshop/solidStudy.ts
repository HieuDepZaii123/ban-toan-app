import { solidSurface, solidVolume, type SolidKind, type SolidParams } from "./solids.ts";
import type { Study } from "./FigureStudy.tsx";
const box=["Hộp chữ nhật","Box","abh","2(ab+ah+bh)"];
const rules:Record<SolidKind,string[]>={
  tru:["Trụ","Cylinder","πa²b","2πa(a+b)"],
  non:["Nón","Cone","πa²b/3","πa(a+√(a²+b²))"],
  cau:["Cầu","Sphere","4πa³/3","4πa²"],
  lang:["Lăng trụ đứng đáy tam giác vuông","Right triangular prism","abh/2","ab+h(a+b+√(a²+b²))"],
  chop:["Chóp đều đáy vuông","Regular square pyramid","a²b/3","a²+2a√(b²+a²/4)"],
  tu:["Tứ diện đều","Regular tetrahedron","a³√2/12","a²√3"],
  lap:["Lập phương","Cube","a³","6a²"],
  hop:box,prism:box
};
export function solidStudy(kind:SolidKind,p:SolidParams,vi:boolean):Study|null {
  const [v,e,volume,surface]=rules[kind];
  const round=["tru","non","cau"].includes(kind);
  const one=["lap","tu","cau"].includes(kind);
  const three=["lang","hop","prism"].includes(kind);
  const given=(round?"r = ":"")+"a = "+p.a+(one?"":(three?" · b = ":" · h = b = ")+p.b)+(three?" · h = "+p.h:"")+" (cm)";
  if(!(p.a>0) || (!one && !(p.b>0)) || (three && !(p.h>0)))return null;
  return {title:(vi?v:e)!,given,tasks:[["V (cm³)",solidVolume(kind,p),"V = "+volume],["S (cm²)",solidSurface(kind,p),"S = "+surface]]};
}
