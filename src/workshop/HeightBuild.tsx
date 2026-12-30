import { useState } from "react";
import { unit } from "./buildSteps.ts";
import type { Triangle } from "./composite.ts";

type Bounds=(axis:"x"|"y")=>number;
type Given="height"|"area";

// The signed shift is measured from the midpoint, in board units.
export function fromHeight(base:number,value:number,given:Given,shift:number,flip:boolean,bounds:Bounds) {
  if (![base,value].every(n=>Number.isFinite(n) && n>0)) return "positive";
  const width=bounds("x")-24, height=bounds("y")-24;
  const h=given==="height"?value:2*value/base;
  if (base*unit>width || h*unit>height || !Number.isFinite(shift) || Math.abs(shift)*unit>width/2) return "size";
  const area=base*h/2;
  if (!(area*unit*unit>=1e-6)) return "flat";
  const mid=24+width/2, half=base*unit/2, dy=(flip?1:-1)*h*unit/2;
  const y=24+height/2-dy;
  const tri={a:{x:mid-half,y},b:{x:mid+half,y},c:{x:mid+shift*unit,y:24+height/2+dy}};
  const perimeter=base+Math.hypot(h,base/2+shift)+Math.hypot(h,base/2-shift);
  return {tri,h,area,perimeter};
}

function preview({a,b,c}:Triangle,flip:boolean,bounds:Bounds) {
  const sign=flip?1:-1;
  const tick=Math.min(12,Math.abs(c.y-a.y)/3,(b.x-a.x)/3);
  const toward=(c.x>(a.x+b.x)/2?-1:1)*tick;
  const labels=[["A′",a],["B′",b],["C′",c],["H",{x:c.x,y:a.y}]] as const;
  return <g data-editor="" data-height-preview="" pointerEvents="none" stroke="var(--accent)" strokeWidth="3" fill="none">
    <path d={`M24 ${c.y} H${bounds("x")} M${Math.min(a.x,c.x)} ${a.y} H${Math.max(b.x,c.x)}`}
      strokeWidth="2" strokeDasharray="7 6"/>
    <polygon points={[a,b,c].map(p=>[p.x,p.y].join(",")).join(" ")} fill="var(--accent)" fillOpacity=".12"/>
    <path d={`M${c.x} ${c.y} V${a.y} h${toward} v${sign*tick} h${-toward}`} stroke="#cd7816"/>
    {labels.map(([name,p],i)=>{
      if(i===3 && Math.min(Math.abs(c.x-a.x),Math.abs(c.x-b.x))<22) return null;
      return <g key={name}>
        <circle cx={p.x} cy={p.y} r={i===2?7:4} fill={i===2?"var(--accent)":"var(--sheet)"}/>
        <text x={p.x} y={p.y+((i===2)!==flip?-13:23)} textAnchor="middle" fontSize="16"
          stroke="var(--sheet)" strokeWidth="5" paintOrder="stroke" fill="var(--accent)">{name}</text>
      </g>;
    })}
  </g>;
}

export function useHeightBuild(vi:boolean,bounds:Bounds,close:()=>void) {
  const t=(vn:string,en:string)=>vi?vn:en;
  const fmt=(n:number)=>n.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  const [baseText,setBase]=useState("8");
  const [value,setValue]=useState("4");
  const [given,setGiven]=useState<Given>("height");
  const [shift,move]=useState(0);
  const [flip,reverse]=useState(false);
  const base=Number(baseText), limit=(bounds("x")-24)/(2*unit);
  const result=fromHeight(base,Number(value),given,shift,flip,bounds);
  const shape=typeof result==="object"?result:null;
  const height=t("Chiều cao","Height"), area=t("Diện tích","Area");
  const error=result==="positive"?t("Nhập hai số dương.","Enter two positive numbers."):
    result==="flat"?t("Diện tích quá nhỏ để dựng.","Area too small to draw."):
    t("Hình vượt khung. Giới hạn đáy và chiều cao lần lượt là ","Outside the board. Maximum base and height are ")+
      fmt(2*limit)+" × "+fmt((bounds("y")-24)/unit)+".";
  return {
    preview:shape && preview(shape.tri,flip,bounds),
    panel:(apply:(next:Triangle)=>void)=><div className="angleBuild">
      <div className="read-switch">
        <label>{t("Đáy AB","Base AB")} <input type="number" min="0" step="any" value={baseText} onChange={e=>setBase(e.target.value)}/></label>
        {(["height","area"] as const).map(key=><button key={key} type="button" aria-pressed={given===key}
          onClick={()=>{
            if(key===given) return;
            if(shape) setValue(String(Number((key==="height"?shape.h:shape.area).toPrecision(15))));
            else setValue("");
            setGiven(key);
          }}>{key==="height"?height:area}</button>)}
        <label>{given==="height"?"h":"S"} <input type="number" min="0" step="any" value={value} onChange={e=>setValue(e.target.value)}/></label>
      </div>
      <div className="read-switch">
        <label className="heightTrack">{t("Trượt đỉnh C","Slide vertex C")}
          <input type="range" min={-limit} max={limit} step="0.01" value={shift}
            onChange={e=>move(Number(e.target.value))}/>
        </label>
        <button type="button" disabled={!shape} onClick={()=>move(-base/2)}>H = A</button>
        <button type="button" onClick={()=>move(0)}>{t("Trung điểm AB","Midpoint of AB")}</button>
        <button type="button" disabled={!shape} onClick={()=>move(base/2)}>H = B</button>
        <button type="button" aria-pressed={flip} onClick={()=>reverse(!flip)}>{t("Đổi phía","Flip side")}</button>
      </div>
      <p aria-live="polite">{!shape?error:<>
        <strong>h ≈ {fmt(shape.h)} · S ≈ {fmt(shape.area)} {t("đv²","units²")} · {t("Chu vi","Perimeter")} ≈ {fmt(shape.perimeter)}</strong><br/>
        {Math.abs(shift)>base/2?t("Chân đường cao H nằm trên phần kéo dài của AB.","The altitude meets the extension of AB at H."):
          t("H là hình chiếu vuông góc của C lên AB.","H is the perpendicular projection of C onto AB.")}
      </>}</p>
      <details><summary>{t("Vì sao diện tích không đổi?","Why does the area stay constant?")}</summary>
        <p>{t("C trượt trên đường thẳng song song với AB nên khoảng cách h từ C đến đường thẳng AB không đổi. Đáy AB cũng cố định, do đó S = AB × h / 2 không đổi.",
          "C moves parallel to AB, keeping its distance h from the line AB constant. The base is fixed too, so S = AB × h / 2 stays constant.")}</p>
      </details>
      <div className="read-switch">
        <button type="button" disabled={!shape} onClick={()=>{if(shape){apply(shape.tri);close()}}}>{t("Đặt tam giác ABC","Place triangle ABC")}</button>
        <button type="button" onClick={close}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>,
  };
}
