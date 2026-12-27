import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { diskStudy, polygonStudy, StudyButton, type Study } from "./FigureStudy.tsx";
import type { SegRef } from "./select.ts";
import type { Pt } from "./plane.ts";

import type {FigureLink} from "./linkedFigures.ts";
type Point=Pt & {name:string};
export function BoardStudy({links=[],points,segments,circles,outlines,scale,angle,origin}:{
  links?:FigureLink[]; origin:Pt;
  points:Point[]; segments:SegRef[]; circles:SegRef[]; outlines:string[][]; scale:number; angle?:number|undefined;
}){
  const vi=useLang()==="vi";
  const [manual,set]=useState("");
  const [choice,select]=useState("");

  const t=(v:string,e:string)=>vi?v:e;
  const pairs=(refs:SegRef[],prefix:string)=>refs.map(({a,b})=>prefix+" "+points[a]!.name+" "+points[b]!.name);
  const options=[...outlines.map(names=>"P "+names.join(" ")),...pairs(circles,"○"),...pairs(segments,"—"),...points.map(p=>"• "+p.name)];
  const key=choice||options[0]||"*";
  const names=key!=="*" && !options.includes(key)?[]:key==="*" ? manual.trim().toUpperCase().split(/[\s,;]+/).filter(Boolean) : key.split(" ").slice(1);
  const verts=names.map(s=>points.find(p=>p.name.toUpperCase()===s.toUpperCase())).filter((p):p is Point=>!!p);
  const a=verts[0],b=verts[1];
  let data:Study|null=null;
  if(a && names.length===1){
    const x=(a.x-origin.x)/scale,y=(origin.y-a.y)/scale;
    data={title:t("Điểm ","Point ")+a.name,given:a.name+"("+x+"; "+y+")",tasks:[["d(O, "+a.name+")",Math.hypot(x,y),"d = √(x² + y²)"]]};
  }
  if(a && b && names.length===verts.length && new Set(verts).size===verts.length){
    const coords=verts.map(p=>({x:(p.x-a.x)/scale,y:(a.y-p.y)/scale}));
    const distance=Math.hypot(coords[1]!.x,coords[1]!.y);
    const title=names.join(" ");
    if(key.startsWith("○"))data=diskStudy(t("Đường tròn ","Circle ")+title,distance);
    else if(verts.length===2 && distance>0)data={title,given:"Δx = "+coords[1]!.x+" · Δy = "+coords[1]!.y,tasks:[["d",distance,"d = √(Δx² + Δy²)"]]};
    else data=polygonStudy(title,coords,vi);
  }
  const board={points,links,selected:verts.map(p=>p.name)};
  if(data)data.board=board;
  return <details className="boardStudy" hidden={!points.length}>
    <summary>{t("Luyện với hình trên bảng","Practice with the drawing")}</summary>
    <label>{t("Chọn hình","Choose figure")}
      <select value={key} onChange={e=>select(e.target.value)}>
        {key!=="*" && !options.includes(key) && <option value={key}>{t("Hình đã xóa","Removed figure")}</option>}
        {[...new Set(options)].map(o=><option key={o} value={o}>{o}</option>)}
        <option value="*">{t("Tự chọn đỉnh","Custom vertices")}</option>
      </select>
    </label>
    {key==="*" && <label>{t("Nhập tên các đỉnh theo thứ tự quanh biên, cách nhau bằng dấu cách","Enter vertex names in boundary order, separated by spaces")}
      <input placeholder="A B C D" value={manual} onChange={e=>set(e.target.value)}/>
    </label>}
    <p>{names.length===1?t("Theo gốc O của bảng, đơn vị ô lưới.","Relative to the board origin, in grid units."):t("Đơn vị ô lưới. Gốc tại đỉnh đầu, trục y hướng lên.","Grid units. First vertex at origin, y upwards.")}</p>
    <StudyButton data={data} onPin={()=>select(key)}/>
    {!data && (manual.trim()||key!=="*")?<p aria-live="polite">{t("Chọn điểm có trên bảng, đoạn khác 0 hoặc đa giác không suy biến, không tự cắt.","Choose an existing point, a nonzero segment or a nondegenerate simple polygon.")}</p>:null}
    {angle!==undefined && Number.isFinite(angle) && <StudyButton data={{board,title:t("Góc kề bù","Linear pair"),given:"α = "+angle+"°",tasks:[["β (°)",180-angle,"α + β = 180°"]]}}/>}
  </details>;
}
