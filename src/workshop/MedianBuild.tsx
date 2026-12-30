import { useState } from "react";
import { midpoint } from "./plane.ts";
import { distance, type Triangle } from "./composite.ts";
import { unit } from "./buildSteps.ts";
import { fromSides } from "./SideBuild.tsx";

type Bounds=(axis:"x"|"y")=>number;
const errors={
  length:["Nhập ba độ dài dương.","Enter three positive lengths."],
  inequality:["Trung tuyến dài nhất phải ngắn hơn tổng hai trung tuyến còn lại.","The longest median must be shorter than the other two combined."],
  flat:["Hình quá gần suy biến để dựng chính xác.","Too close to degenerate for reliable placement."],
  size:["Hình vượt khung. Hãy giảm độ dài các trung tuyến.","Outside the board. Try shorter medians."],
} as const;

// Inverse of Apollonius' equations. Factor the radicand near u + v = w.
function oppositeSide(w:number,u:number,v:number) {
  return 2/3*Math.sqrt((u-v)**2+(u+v-w)*(u+v+w));
}

export function fromMedians(ma:number,mb:number,mc:number,flip:boolean,bounds:Bounds) {
  const lengths=[ma,mb,mc];
  if(!lengths.every(n=>Number.isFinite(n) && n>0)) return "length";
  const gap=Math.min(ma+mb-mc,ma+mc-mb,mb+mc-ma);
  if(gap<=0) return "inequality";
  if(gap<=4*Number.EPSILON*Math.max(...lengths)) return "flat";
  if(Math.max(...lengths)*unit>Math.hypot(bounds("x")-24,bounds("y")-24)) return "size";
  const ab=oppositeSide(mc,ma,mb), ac=oppositeSide(mb,ma,mc), bc=oppositeSide(ma,mb,mc);
  const result=fromSides(ab,ac,bc,flip,bounds);
  if(typeof result==="string") return result==="size"?"size":"flat";
  const {a,b,c}=result.tri;
  const ends=[midpoint(b,c),midpoint(c,a),midpoint(a,b)];
  const starts=[a,b,c];
  const g={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3};
  if(starts.some((p,i)=>Math.abs(distance(p,ends[i]!)/unit-lengths[i]!)>1e-8)) return "flat";
  return {...result,ab,ac,starts,ends,g};
}

const names=["AM","BN","CP"];
export function useMedianBuild(vi:boolean,bounds:Bounds,close:()=>void) {
  const t=(vn:string,en:string)=>vi?vn:en;
  const fmt=(v:number)=>v.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:5});
  const [values,setValues]=useState(["3","4","5"]);
  const [flip,reverse]=useState(false);
  const [index,focusMedian]=useState(0);
  const result=fromMedians(Number(values[0]),Number(values[1]),Number(values[2]),flip,bounds);
  const shape=typeof result==="object"?result:null;
  const name=names[index]!;
  return {
    preview:shape && <g data-editor="" data-median-preview="" pointerEvents="none" stroke="var(--accent)" fill="none">
      <polygon points={shape.starts.map(p=>[p.x,p.y].join(",")).join(" ")} strokeWidth="3" fill="var(--accent)" fillOpacity=".1"/>
      {shape.starts.map((p,i)=><line key={i} x1={p.x} y1={p.y} x2={shape.ends[i]!.x} y2={shape.ends[i]!.y}
        strokeWidth="2" strokeDasharray="6 5"/>)}
      {[shape.starts[index]!,shape.ends[index]!].map((p,i)=><line key={i} x1={shape.g.x} y1={shape.g.y}
        x2={p.x} y2={p.y} strokeWidth="5" stroke={i?"#cd7816":"#2f7fd1"}/>)}
      {[...shape.starts,shape.ends[index]!,shape.g].map((p,i)=>{
        const label=i<3?"ABC"[i]:i===3?name[1]:"G";
        const above=i===4 || (p.y<shape.g.y);
        return <g key={i}>
          <circle cx={p.x} cy={p.y} r={i===4?6:4} strokeWidth="3" fill="var(--sheet)"/>
          <text x={p.x+(i===4?12:0)} y={p.y+(above?-12:23)} textAnchor="middle" fontSize="16"
            stroke="var(--sheet)" strokeWidth="5" paintOrder="stroke" fill="var(--accent)">{label}′</text>
        </g>;
      })}
    </g>,
    panel:(apply:(next:Triangle)=>void)=><div className="angleBuild">
      <p>{t("M, N, P lần lượt là trung điểm của BC, CA, AB.","M, N and P are the midpoints of BC, CA and AB, respectively.")}</p>
      <div className="read-switch">
        {names.map((label,i)=><label key={label}>{label} <input type="number" step="any" min="0" value={values[i]}
          onFocus={()=>focusMedian(i)} onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}
      </div>
      <div className="read-switch">
        {t("Tô đậm","Highlight")}
        {names.map((label,i)=><button type="button" key={label} aria-pressed={index===i}
          onClick={()=>focusMedian(i)}>{label}</button>)}
        <button type="button" aria-pressed={flip} onClick={()=>reverse(!flip)}>{t("Đổi phía","Flip side")}</button>
      </div>
      <p aria-live="polite">{typeof result==="string"?errors[result][vi?0:1]:<>
        <strong>{name[0]}G ≈ {fmt(distance(result.starts[index]!,result.g)/unit)} · G{name[1]} ≈ {fmt(distance(result.ends[index]!,result.g)/unit)} · 2 ∶ 1</strong><br/>
        AB ≈ {fmt(result.ab)} · AC ≈ {fmt(result.ac)} · BC ≈ {fmt(result.bc)}<br/>
        {t("Diện tích","Area")} ≈ {fmt(result.area)} {t("đv²","units²")} · {t("Chu vi","Perimeter")} ≈ {fmt(result.perimeter)}
      </>}</p>
      <details><summary>{t("Từ trung tuyến đến độ dài cạnh","From medians to sides")}</summary>
        <p>{t("Giải hệ ba công thức trung tuyến cho cạnh BC, rồi đổi vai các đỉnh để tìm CA và AB.",
          "Solve the three median equations for BC, then cycle the vertices to find CA and AB.")}</p>
        <p>BC = ⅔ √(2BN² + 2CP² − AM²)</p>
        <p>{t("Trọng tâm G chia mỗi trung tuyến theo tỉ số 2 ∶ 1 tính từ đỉnh. Khi áp dụng, lớp trung tuyến sẽ được bật.",
          "The centroid G divides each median in a 2:1 ratio from the vertex. Applying enables the medians layer.")}</p>
      </details>
      <div className="read-switch">
        <button type="button" disabled={!shape} onClick={()=>{if(shape){apply(shape.tri);close()}}}>{t("Đặt tam giác ABC","Place triangle ABC")}</button>
        <button type="button" onClick={close}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>,
  };
}
