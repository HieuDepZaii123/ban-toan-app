import type { Pt } from "./plane.ts";
import type { NamedPoint,BoardSvgView } from "./planeDraft.ts";
import { inks, traceLength, type Stroke } from "./freePath.ts";
import { polygon } from "./planarMeasures.ts";
import { useLang } from "../ui/useLang.ts";
import { t } from "../lib/text.ts";
import "./freePath.css";

export function FreePathLayer({path,view,hover,stroke}:{
  path:NamedPoint[];view:BoardSvgView;hover:Pt|null;stroke:Stroke|null;
}) {
  const project = (p:Pt)=>({x:view.x+p.x*view.zoom,y:view.y+p.y*view.zoom});
  const coords = (pts:Pt[])=>pts.map(project).map(p=>p.x+","+p.y).join(" ");
  const start = path[0], end = path.at(-1);
  const edge = (a:Pt,b:Pt,dash:string)=><polyline points={coords([a,b])} strokeDasharray={dash} strokeWidth="1.7"/>;
  return <svg className="freePathLayer" aria-hidden="true" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round">
    {stroke && <polyline stroke={stroke.ink} points={coords(stroke.path)} strokeWidth="3"/>}
    {start && end && <>
      {path.length>=3 && edge(end,start,"5 5")}
      <polyline points={coords(path)} strokeWidth="2.6"/>
      {hover && edge(end,hover,"3 5")}
      {path.map((vertex,i)=>{
        const {x,y}=project(vertex);
        return <g key={i}>
          {!i && <circle cx={x} cy={y} r={12} strokeWidth={2}/>}
          <circle cx={x} cy={y} r={5} fill="currentColor"/>
          <text x={x+9} y={y<26?y+20:y-9} fill="currentColor" stroke="var(--plot-bg)" strokeWidth="3"
            paintOrder="stroke" fontSize="14" fontWeight="700">{vertex.name}</text>
        </g>;
      })}
    </>}
  </svg>;
}

export function PathActions({path,scale,finish,back,cancel}:{
  path:NamedPoint[];scale:number;finish:(close:boolean)=>void;back:()=>void;cancel:()=>void;
}) {
  const lang=useLang();
  const total = path.length;
  const info = total>=3 ? polygon(path,scale) : null;
  return <div className="pathActions">
    <div className="read-switch">
      <button type="button" disabled={total<3} onClick={()=>finish(true)}>{t(lang,"Khép hình","Close polygon")}</button>
      <button type="button" disabled={total<2} onClick={()=>finish(false)}>{t(lang,"Giữ nét hở","Finish open path")}</button>
      <button type="button" disabled={!total} onClick={back}>{t(lang,"Lùi đỉnh","Back one vertex")}</button>
      <button type="button" disabled={!total} onClick={cancel}>{t(lang,"Hủy nét","Cancel path")}</button>
    </div>
    <small aria-live="polite">
      {!total ? t(lang,"Chạm để đặt đỉnh hoặc dùng lại điểm có sẵn. Chạm đỉnh đầu để khép hình.","Tap to add or reuse a vertex. Tap the first vertex to close.")
        : total+t(lang," đỉnh"," vertices")+" · "+t(lang,"Nét hở","Open length")+" ≈ "+traceLength(path,scale).toFixed(2)
        + (info && !info.issue ? " · "+t(lang,"Nếu khép","If closed")+"  S ≈ "+info.area.toFixed(2) : "")}
    </small>
  </div>;
}

export function PenActions({ink,select}:{ink:Stroke["ink"];select:(c:Stroke["ink"])=>void}) {
  const lang=useLang();
  return <div className="penActions" role="group" aria-label={t(lang,"Màu bút","Pen color")}>
    {inks.map((c,i)=><button type="button" style={{color:c}} key={c} aria-pressed={ink===c}
      aria-label={t(lang,["Xanh ngọc","Xanh lam","Đỏ hồng","Cam"][i]!,["Teal","Blue","Rose","Orange"][i]!)}
      onClick={()=>select(c)}/>)}
    <small>{t(lang,"Kéo để vẽ nét tự do. Bút không hút lưới.","Drag to draw freely. Pen strokes ignore the grid.")}</small>
  </div>;
}
