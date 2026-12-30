import { useState } from "react";
import type { Triangle } from "./composite.ts";
import type { Pt } from "./plane.ts";
import "./angleBuild.css";
import { useSideBuild } from "./SideBuild.tsx";
import { useOppositeBuild } from "./OppositeBuild.tsx";
import { useHeightBuild } from "./HeightBuild.tsx";
import { useMedianBuild } from "./MedianBuild.tsx";
import { useAltitudeBuild } from "./AltitudeBuild.tsx";

const bases = { AB:["a","b","c"], BC:["b","c","a"], CA:["c","a","b"] } as const;
type Base = keyof typeof bases;

export function apex(p:Pt, q:Pt, a:number, b:number, flip:boolean) {
  if (!(a>0 && b>0 && a+b<180)) return null;
  const dx=q.x-p.x, dy=q.y-p.y;
  const rad=Math.PI/180;
  // By the sine rule, PA / PQ = sin(Q) / sin(A). SVG y increases downwards.
  const scale=Math.sin(b*rad)/Math.sin((180-a-b)*rad);
  const u=scale*Math.cos(a*rad), v=scale*Math.sin(a*rad)*(flip?1:-1);
  return {x:p.x+dx*u-dy*v, y:p.y+dy*u+dx*v};
}

export function useAngleBuild(tri:Triangle, vi:boolean, bounds:(axis:"x"|"y")=>number) {
  const [mode,setMode]=useState<"angles"|"sides"|"included"|"opposite"|"height"|"medians"|"altitudes"|null>(null);
  const open=mode!==null;
  const show=(value:boolean)=>setMode(value?"angles":null);
  const threeSides=useSideBuild(vi,bounds,()=>setMode(null));
  const included=useSideBuild(vi,bounds,()=>setMode(null),true);
  const opposite=useOppositeBuild(vi,bounds,()=>setMode(null));
  const height=useHeightBuild(vi,bounds,()=>setMode(null));
  const medians=useMedianBuild(vi,bounds,()=>setMode(null));
  const altitudes=useAltitudeBuild(vi,bounds,()=>setMode(null));
  const sides=mode && mode!=="angles"?{sides:threeSides,included,opposite,height,medians,altitudes}[mode]:null;
  const [base,setBase]=useState<Base>("AB");
  const [angles,setAngles]=useState(["45","45"]);
  const [flip,reverse]=useState(false);
  const t=(vn:string,en:string)=>vi?vn:en;
  const [i,j,k]=bases[base], p=tri[i], q=tri[j], name=k.toUpperCase();
  const a=Number(angles[0]), b=Number(angles[1]);
  const point=apex(p,q,a,b,flip);
  const area=point && Math.abs((q.x-p.x)*(point.y-p.y)-(q.y-p.y)*(point.x-p.x))/2;
  const error=!point ? t("Hai góc phải dương và có tổng nhỏ hơn 180°.","Use positive angles adding to less than 180°.")
    : !area || area<1e-6 ? t("Kéo hai đầu đáy ra xa nhau hoặc đổi góc.","Move the endpoints apart or change the angles.")
    : point.x<24 || point.y<24 || point.x>bounds("x") || point.y>bounds("y")
      ? t("Đỉnh nằm ngoài bảng. Thử đổi phía, giảm góc hoặc thu ngắn đáy.","Vertex outside the board. Flip sides, reduce the angles or shorten the base.")
      : "";
  const target=error?null:point;
  return {open, show, mode, setMode,
    preview:sides?sides.preview:open && target && <g data-editor="" pointerEvents="none" stroke="var(--accent)" strokeWidth="3">
      <polygon points={[p,q,target].map(r=>[r.x,r.y].join(",")).join(" ")}
        fill="var(--accent)" fillOpacity=".1" strokeDasharray="9 5"/>
      <circle cx={target.x} cy={target.y} r="7" fill="var(--sheet)"/>
    </g>,
    panel:(apply:(next:Triangle)=>void)=>sides?sides.panel(apply):open && <div className="angleBuild">
      <div className="read-switch">
        <label>{t("Giữ cạnh","Fix side")} <select value={base} onChange={e=>setBase(e.target.value as Base)}>
          {Object.keys(bases).map(s=><option key={s}>{s}</option>)}
        </select></label>
        {angles.map((value,n)=><label key={n}>∠{base[n]} <input type="number" step="any" min="0" max="180"
          value={value} onChange={e=>setAngles(angles.map((x,m)=>m===n?e.target.value:x))}/>°</label>)}
        <strong>{point && "∠"+name+" = "+Number((180-a-b).toPrecision(10))+"°"}</strong>
      </div>
      <div className="read-switch">
        {([["60","60",t("Đều · 60°","Equilateral · 60°")],["45","45",t("Vuông cân","Right isosceles")],
          ["30","60",t("Vuông 30°–60°","Right 30°–60°")]] as const).map(([x,y,label])=>
          <button type="button" key={x} aria-pressed={a===+x && b===+y} onClick={()=>setAngles([x,y])}>{label}</button>)}
        <button type="button" onClick={()=>reverse(!flip)} aria-pressed={flip}>{t("Đổi phía","Flip side")}</button>
      </div>
      <p aria-live="polite">{error || t("Nét đứt là hình xem trước. Chỉ di chuyển đỉnh ","Dashed preview. Move only vertex ")+name+t(", giữ các bước dựng. Sau đó bạn vẫn kéo được cả ba đỉnh.",", keeping construction steps. All vertices remain draggable.")}</p>
      <div className="read-switch">
        <button type="button" disabled={!target} onClick={()=>{if(target){apply({...tri,[k]:target});show(false)}}}>
          {t("Đặt đỉnh ","Place vertex ")}{name}</button>
        <button type="button" onClick={()=>show(false)}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>};
}
