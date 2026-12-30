import { useState } from "react";
import { unit } from "./buildSteps.ts";
import { distance, type Triangle } from "./composite.ts";
import { foot, type Pt } from "./plane.ts";
import { fromSides } from "./SideBuild.tsx";

type Bounds = (axis:"x"|"y")=>number;
const messages = {
  length:["Nhập ba chiều cao dương.", "Enter three positive altitudes."],
  inequality:["Không dựng được. Nghịch đảo lớn nhất phải nhỏ hơn tổng hai nghịch đảo còn lại.",
    "No triangle. The largest reciprocal must be smaller than the sum of the other two."],
  flat:["Dữ kiện quá gần trường hợp suy biến để dựng chính xác.", "Too close to degeneracy for reliable placement."],
  size:["Hình vượt khung. Hãy giảm cả ba chiều cao theo cùng tỉ lệ.", "Outside the board. Scale all three heights down together."],
} as const;

export function fromAltitudes(ha:number,hb:number,hc:number,flip:boolean,bounds:Bounds) {
  const heights=[ha,hb,hc];
  if (!heights.every(n=>Number.isFinite(n) && n>0)) return "length";
  // Normalize the reciprocal sides so the longest is 1. Its altitude must become m.
  const m=Math.min(...heights);
  const a=m/ha, b=m/hb, c=m/hc;
  const gap=Math.min(a+b-c,a+c-b,b+c-a);
  if (gap<=0) return "inequality";
  if (gap<8*Number.EPSILON) return "flat";
  const twiceArea=Math.sqrt((a+b+c)*(a+b-c)*(a+c-b)*(b+c-a))/2;
  const scale=m/twiceArea;
  if (!Number.isFinite(scale)) return "size";
  const result=fromSides(c*scale,b*scale,a*scale,flip,bounds);
  if (typeof result==="string") return result==="size"?"size":"flat";
  const vertices=[result.tri.a,result.tri.b,result.tri.c];
  const lines=vertices.map((start,i)=>{
    const p=vertices[(i+1)%3]!,q=vertices[(i+2)%3]!;
    const end=foot(p,q,start);
    const length=distance(p,q);
    const outside=distance(p,end)+distance(end,q)>length+1e-7;
    const near=distance(p,end)<distance(q,end)?p:q;
    const far=near===p?q:p;
    return {start,end,near,far,outside,base:length/unit,height:distance(start,end)/unit};
  });
  if(lines.some((line,i)=>Math.abs(line.height-heights[i]!)>1e-8)) return "flat";
  return {...result,vertices,lines};
}

function square(p:Pt,q:Pt,r:Pt) {
  const size=Math.min(12,distance(p,q)/3,distance(p,r)/3);
  const x=(q.x-p.x)*size/distance(p,q),y=(q.y-p.y)*size/distance(p,q);
  const u=(r.x-p.x)*size/distance(p,r),v=(r.y-p.y)*size/distance(p,r);
  return `M${p.x+x} ${p.y+y} l${u} ${v} l${-x} ${-y}`;
}

const labels=["AD","BE","CF"];
const bases=["BC","CA","AB"];
export function useAltitudeBuild(vi:boolean,bounds:Bounds,close:()=>void) {
  const t=(vn:string,en:string)=>vi?vn:en;
  const fmt=(x:number)=>x.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  const [values,setValues]=useState(["2","3","4"]);
  const [index,select]=useState(1);
  const [flip,reverse]=useState(false);
  const result=fromAltitudes(Number(values[0]),Number(values[1]),Number(values[2]),flip,bounds);
  const shape=typeof result==="object"?result:null;
  const line=shape?.lines[index];
  const label=labels[index]!;
  return {
    preview:shape && line && <g data-editor="" data-altitude-preview="" pointerEvents="none" fill="none" stroke="var(--accent)">
      <polygon points={shape.vertices.map(p=>[p.x,p.y].join(",")).join(" ")} strokeWidth="3" fill="var(--accent)" fillOpacity=".1"/>
      {shape.lines.map(({start,end,near,outside},i)=><g key={i}>
        {outside && <line data-extension="" x1={near.x} y1={near.y} x2={end.x} y2={end.y} strokeDasharray="6 5" strokeWidth="2"/>}
        <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} strokeWidth={i===index?4:2}
          stroke={i===index?"#cd7816":"var(--accent)"} strokeDasharray={i===index?undefined:"5 5"}/>
      </g>)}
      <path d={square(line.end,line.far,line.start)} strokeWidth="2" stroke="#cd7816"/>
      {[...shape.vertices,line.end].map((p,i)=>{
        const merged=distance(line.near,line.end)<1e-6;
        if(i===3 && merged) return null;
        const name=i===3?label[1]:"ABC"[i]+(merged && p===line.near?"="+label[1]:"");
        return <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="var(--sheet)" strokeWidth="3"/>
          <text x={p.x} y={p.y+((i===2)!==flip?-12:23)} textAnchor="middle" fontSize="16" stroke="var(--sheet)"
            strokeWidth="5" paintOrder="stroke" fill="var(--accent)">{name}</text>
        </g>;
      })}
    </g>,
    panel:(apply:(next:Triangle)=>void)=><div className="angleBuild">
      <p>{t("Nhập độ dài ba đường cao. Chọn một đường để xem chân vuông góc và đáy tương ứng.",
        "Enter three altitude lengths. Select one to inspect its foot and corresponding base.")}</p>
      <div className="read-switch">
        {labels.map((name,i)=><label key={name}>{name} <input type="number" min="0" step="any" value={values[i]}
          onFocus={()=>select(i)} onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}
      </div>
      <div className="read-switch">
        {t("Mẫu","Examples")}
        {[[4,4,4],[3,4,2.4],[2,3,4]].map(nums=><button type="button" key={nums.join()}
          onClick={()=>{setValues(nums.map(String));select(1)}}>{nums.map(fmt).join(" · ")}</button>)}
      </div>
      <div className="read-switch">
        {labels.map((name,i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>select(i)}>
          {name} ⟂ {bases[i]}</button>)}
        <button type="button" aria-pressed={flip} onClick={()=>reverse(!flip)}>{t("Đổi phía","Flip side")}</button>
      </div>
      <p aria-live="polite">{typeof result==="string"?messages[result][vi?0:1]:line && <>
        <strong>S = {bases[index]} × {label} / 2 ≈ {fmt(line.base)} × {fmt(line.height)} / 2 ≈ {fmt(result.area)} {t("đv²","units²")}</strong><br/>
        {result.lines.map((l,i)=>bases[i]+" ≈ "+fmt(l.base)).join(" · ")}<br/>
        {label[1]}{line.outside?t(" nằm trên phần kéo dài của "," lies on the extension of "):t(" thuộc đoạn "," lies on segment ")}{bases[index]}.
      </>}</p>
      <details><summary>{t("Vì sao xét các nghịch đảo?","Why check the reciprocals?")}</summary>
        <p>BC × AD = CA × BE = AB × CF = 2S</p>
        <p>{t("Do đó ba cạnh tỉ lệ với 1/AD, 1/BE, 1/CF. Nếu ba nghịch đảo lập được tam giác, ta dựng tam giác ấy rồi phóng to hoặc thu nhỏ để đường cao thứ nhất bằng AD. Hai đường cao còn lại tự khớp theo tỉ lệ.",
          "The sides are proportional to 1/AD, 1/BE and 1/CF. If these form a triangle, scale it until the first altitude equals AD. The other two then match by proportionality.")}</p>
      </details>
      <div className="read-switch">
        <button type="button" disabled={!shape} onClick={()=>{if(shape){apply(shape.tri);close()}}}>{t("Đặt tam giác ABC","Place triangle ABC")}</button>
        <button type="button" onClick={close}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>,
  };
}
