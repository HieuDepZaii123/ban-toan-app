import { useState } from "react";
import type { Pt } from "./plane.ts";
import type { Triangle } from "./composite.ts";
import { unit } from "./buildSteps.ts";

type Bounds = (axis:"x"|"y")=>number;
const errors = {
  angle: ["Góc A phải lớn hơn 0° và nhỏ hơn 180°.", "Angle A must be strictly between 0° and 180°."],
  pair: ["Nhập hai độ dài AB và AC dương.", "Enter positive lengths for AB and AC."],
  length: ["Nhập ba độ dài dương.", "Enter three positive lengths."],
  inequality: ["Cạnh dài nhất phải ngắn hơn tổng hai cạnh còn lại.", "The longest side must be shorter than the other two combined."],
  flat: ["Ba điểm quá gần thẳng hàng để dựng chính xác.", "The points are too close to collinear for reliable placement."],
  size: ["Hình vượt khung khi AB nằm ngang. Giảm độ dài hoặc đổi cạnh đáy.", "Outside the board with AB horizontal. Reduce lengths or choose a different base."],
} as const;

export function fromSides(ab:number, ac:number, bc:number, flip:boolean, bounds:Bounds) {
  const sides = [ab,ac,bc];
  if (!sides.every(s=>Number.isFinite(s) && s>0)) return "length";
  if (ab+ac<=bc || ac+bc<=ab || ab+bc<=ac) return "inequality";
  // Decimal input can round a straight segment into a tiny positive triangle.
  if (Math.min(ab+ac-bc,ac+bc-ab,ab+bc-ac)<=4*Number.EPSILON*Math.max(...sides)) return "flat";
  const width=bounds("x")-24, height=bounds("y")-24;
  if (sides.some(s=>s*unit>Math.hypot(width,height))) return "size";
  // Projection of AC onto AB, then altitude from Heron's formula.
  const x=(ab*ab+(ac-bc)*(ac+bc))/(2*ab);
  const h=Math.sqrt((ab+ac+bc)*(ac+bc-ab)*(ab+bc-ac)*(ab+ac-bc))/(2*ab);
  return centered(ab,ac,bc,x,h,flip,bounds);
}

export function fromIncludedAngle(ab:number,ac:number,degrees:number,flip:boolean,bounds:Bounds) {
  if (!(ab>0 && ac>0 && Number.isFinite(ab) && Number.isFinite(ac))) return "pair";
  if (!(degrees>0 && degrees<180)) return "angle";
  const diagonal=Math.hypot(bounds("x")-24,bounds("y")-24);
  if (Math.max(ab,ac)*unit>diagonal) return "size";
  const radians=degrees*Math.PI/180;
  const x=degrees===90?0:ac*Math.cos(radians), h=ac*Math.sin(radians);
  return centered(ab,ac,Math.hypot(ab-x,h),x,h,flip,bounds);
}

function centered(ab:number,ac:number,bc:number,x:number,h:number,flip:boolean,bounds:Bounds) {
  const width=bounds("x")-24, height=bounds("y")-24;
  const area=ab*h/2;
  if (!(area*unit*unit>=1e-6)) return "flat";
  const left=Math.min(0,x), right=Math.max(ab,x);
  if ((right-left)*unit>width+1e-9 || h*unit>height+1e-9) return "size";
  const place=(u:number,v:number):Pt=>({
    x:Math.min(bounds("x"),Math.max(24,24+width/2+(u-(left+right)/2)*unit)),
    y:Math.min(bounds("y"),Math.max(24,24+height/2+(v-h/2)*unit*(flip?1:-1))),
  });
  return {tri:{a:place(0,0),b:place(ab,0),c:place(x,h)},area,perimeter:ab+ac+bc,bc};
}

function arc(center:Pt, tip:Pt) {
  const x=tip.x-center.x, y=tip.y-center.y, r=Math.hypot(x,y);
  const angle=Math.min(.55,36/r), c=Math.cos(angle), s=Math.sin(angle);
  return `M${center.x+x*c+y*s} ${center.y+y*c-x*s} A${r} ${r} 0 0 1 ${center.x+x*c-y*s} ${center.y+y*c+x*s}`;
}

function drawAngle(tri:Triangle,degrees:number,flip:boolean) {
  const {a,b,c}=tri;
  const radius=Math.min(38,(b.x-a.x)*.32,Math.hypot(c.x-a.x,c.y-a.y)*.32);
  const direction=flip?1:-1, theta=degrees*Math.PI/180;
  const r=degrees===90?radius*.56:radius;
  const path=degrees===90
    ? `M0 0 H${r} V${direction*r} H0 Z`
    : `M0 0 H${r} A${r} ${r} 0 0 ${flip?1:0} ${r*Math.cos(theta)} ${direction*r*Math.sin(theta)} Z`;
  return <g transform={`translate(${a.x} ${a.y})`} data-included-angle={degrees}>
    <path d={path} fill="#cd7816" fillOpacity=".22" stroke="#cd7816" strokeWidth="2"/>
    {radius>23 && degrees>=42 && <text x={(r+22)*Math.cos(theta/2)} y={direction*(r+22)*Math.sin(theta/2)+5}
      textAnchor="middle" fontSize="15" stroke="var(--sheet)" strokeWidth="5" paintOrder="stroke"
      fill="var(--accent)">{degrees}°</text>}
  </g>;
}

export function useSideBuild(vi:boolean,bounds:Bounds,close:()=>void,included=false) {
  const t=(vn:string,en:string)=>vi?vn:en;
  const [values,setValues]=useState(included?["4","3","90"]:["5","3","4"]);
  const [flip,setFlip]=useState(false);
  const angle=Number(values[2]);
  const result=(included?fromIncludedAngle:fromSides)(Number(values[0]),Number(values[1]),angle,flip,bounds);
  const tri=typeof result==="string"?null:result.tri;
  const fmt=(v:number)=>v.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  return {
    preview:tri && <g data-editor="" data-side-preview="" pointerEvents="none" stroke="var(--accent)" strokeWidth="3" fill="none">
      <polygon points={[tri.a,tri.b,tri.c].map(p=>[p.x,p.y].join(",")).join(" ")}
        fill="var(--accent)" fillOpacity=".12" strokeDasharray="9 5"/>
      {included?drawAngle(tri,angle,flip):<>
        <path d={arc(tri.a,tri.c)}/><path d={arc(tri.b,tri.c)} stroke="#cd7816"/>
      </>}
      {[tri.a,tri.b,tri.c].map((p,i)=><g key={i}>
        <circle cx={p.x} cy={p.y} r="5" fill="var(--sheet)"/>
        <text x={p.x} y={p.y+((i===2)!==flip?-12:24)} textAnchor="middle" fontSize="16"
          stroke="var(--sheet)" strokeWidth="5" paintOrder="stroke" fill="var(--accent)">{"ABC"[i]}′</text>
      </g>)}
    </g>,
    panel:(apply:(next:Triangle)=>void)=><div className="angleBuild">
      <div className="read-switch">
        {["AB","AC",included?"∠A (°)":"BC"].map((label,i)=><label key={label}>{label} <input type="number" min="0" step="any"
          value={values[i]} onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}
      </div>
      <div className="read-switch">
        {included?<><input type="range" style={{width:"min(100%, 14rem)",accentColor:"var(--accent)"}}
          aria-label={t("Kéo để đổi góc A","Adjust angle A")} min="1" max="179" step="1" value={Math.min(179,Math.max(1,Math.round(angle)))}
          onChange={e=>setValues([values[0]!,values[1]!,e.target.value])}/>
          {[30,60,90,120].map(v=><button type="button" key={v} aria-pressed={angle===v}
            onClick={()=>setValues([values[0]!,values[1]!,String(v)])}>{v}°</button>)}
        </>:[["5","3","4"],["6","5","5"],["6","6","6"]].map(preset=>
          <button type="button" key={preset.join()} aria-pressed={preset.every((v,i)=>+v===Number(values[i]))}
            onClick={()=>setValues(preset)}>{preset.join(" · ")}</button>)}
        <button type="button" aria-pressed={flip} onClick={()=>setFlip(!flip)}>{t("Đổi phía","Flip side")}</button>
      </div>
      <p aria-live="polite">{typeof result==="string"?errors[result][vi?0:1]:<>
        <strong>{included && <>BC ≈ {fmt(result.bc)} · </>}{t("Chu vi","Perimeter")} ≈ {fmt(result.perimeter)} · {t("Diện tích","Area")} ≈ {fmt(result.area)} {t("đv²","units²")}</strong><br/>
        {included?t("Thay đổi góc A để xem BC thay đổi. Áp dụng sẽ đặt lại cả ba đỉnh và giữ các bước dựng.",
          "Vary angle A to see BC change. Applying repositions all three vertices and keeps construction steps."):
          t("Hai cung tâm A′ và B′ cắt nhau tại C′. Áp dụng sẽ đặt lại cả ba đỉnh, giữ các bước dựng.",
          "Arcs centered at A′ and B′ meet at C′. Applying repositions all three vertices and keeps construction steps.")}
      </>}</p>
      {included && <details>
        <summary>{t("Cách tính BC và diện tích","How to find BC and area")}</summary>
        <p>BC² = AB² + AC² − 2 · AB · AC · cos A<br/>S = ½ · AB · AC · sin A</p>
        <p>{t("Giữ AB và AC cố định, diện tích lớn nhất khi A = 90° vì sin A ≤ 1.",
          "With AB and AC fixed, area is greatest at A = 90° because sin A ≤ 1.")}</p>
      </details>}
      <div className="read-switch">
        <button type="button" disabled={!tri} onClick={()=>{if(tri){apply(tri);close()}}}>{t("Đặt tam giác ABC","Place triangle ABC")}</button>
        <button type="button" onClick={close}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>,
  };
}
