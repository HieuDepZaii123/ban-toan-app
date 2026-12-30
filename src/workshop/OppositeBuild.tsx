import { useState } from "react";
import type { Triangle } from "./composite.ts";
import { fromIncludedAngle } from "./SideBuild.tsx";
import { unit } from "./buildSteps.ts";

// B lies on the positive horizontal ray from A and on the circle (C, BC).
export function oppositeBases(ac:number,bc:number,degrees:number) {
  if (!(ac>0 && bc>0 && Number.isFinite(ac) && Number.isFinite(bc))) return "length";
  if (!(degrees>0 && degrees<180)) return "angle";
  if (degrees>=90 && bc<=ac) return [];
  const theta=degrees*Math.PI/180;
  const x=degrees===90?0:ac*Math.cos(theta), h=ac*Math.sin(theta);
  if (ac===bc) return [2*x];
  const tolerance=8*Number.EPSILON*Math.max(h,bc);
  if (bc<h-tolerance) return [];
  if (Math.abs(bc-h)<=tolerance && degrees<90 && bc<ac) return [x];
  const offset=Math.sqrt(Math.max(0,bc-h))*Math.sqrt(bc+h);
  // Use the product of roots to avoid cancellation when the shorter base is tiny.
  if (x<0) return [(bc-ac)*((bc+ac)/(offset-x))];
  const far=x+offset;
  return bc<ac?[(ac-bc)*((ac+bc)/far),far]:[far];
}

export function useOppositeBuild(vi:boolean,bounds:(axis:"x"|"y")=>number,close:()=>void) {
  const t=(vn:string,en:string)=>vi?vn:en;
  const [values,setValues]=useState(["6","4","30"]);
  const [choice,choose]=useState(0);
  const [flip,reverse]=useState(false);
  const ac=Number(values[0]),bc=Number(values[1]),angle=Number(values[2]);
  const roots=oppositeBases(ac,bc,angle);
  const bases=typeof roots==="string"?[]:roots;
  const index=bases.length===2?choice:0;
  const shapes=bases.map(ab=>fromIncludedAngle(ab,ac,angle,flip,bounds));
  const selected=shapes[index];
  const longest=shapes.at(-1);
  // Keep A and C stationary while switching between the two intersections.
  const frame=typeof longest==="object"?longest:typeof selected==="object"?selected:null;
  const tri=frame && typeof selected==="object"?{...frame.tri,b:selected===longest?selected.tri.b:
    {x:frame.tri.a.x+bases[index]!*unit,y:frame.tri.a.y}}:null;
  const fmt=(n:number)=>n.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  const message=roots==="length"?t("Nhập hai độ dài dương.","Enter two positive lengths."):
    roots==="angle"?t("Góc A phải nằm giữa 0° và 180°, không kể hai đầu.","Angle A must be strictly between 0° and 180°."):
    !bases.length? t("Không có tam giác. Đường tròn tâm C không cắt tia AB ở điểm nào khác A.",
      "No triangle. The circle at C misses the ray AB or meets it only at A."):
    selected==="size"?t("Hình này vượt khung. Giảm độ dài hoặc chọn nghiệm khác.","Outside the board. Reduce lengths or select another solution."):
    !tri?t("Hình quá gần suy biến để dựng.","Too close to degenerate to draw."):"";
  const update=(next:string[])=>{setValues(next);choose(0)};
  return {
    preview:tri && <g data-editor="" data-opposite-preview="" pointerEvents="none" fill="none" stroke="var(--accent)">
      <circle cx={tri.c.x} cy={tri.c.y} r={bc*unit} strokeDasharray="4 6" strokeWidth="2" stroke="#cd7816"/>
      <line x1={tri.a.x} y1={tri.a.y} x2={bounds("x")+16} y2={tri.a.y} strokeDasharray="6 5" strokeWidth="2"/>
      <polygon points={[tri.a,tri.b,tri.c].map(p=>[p.x,p.y].join(",")).join(" ")}
        fill="var(--accent)" fillOpacity=".12" strokeWidth="3"/>
      {[tri.a,tri.c,...bases.map(ab=>({x:tri.a.x+ab*unit,y:tri.a.y}))].map((p,i)=>{
        if(i>=2 && typeof shapes[i-2]!=="object") return null;
        const active=i===index+2;
        return <g key={i}>
          <circle cx={p.x} cy={p.y} r={active?7:5} strokeWidth="3" fill={active?"var(--accent)":"var(--sheet)"}/>
          <text x={p.x} y={p.y+((i===1)!==flip?-13:24)} textAnchor="middle" fontSize="16"
            stroke="var(--sheet)" strokeWidth="5" paintOrder="stroke" fill="var(--accent)">
            {i===0?"A′":i===1?"C′":bases.length===1?"B′":i===2?"B₁":"B₂"}
          </text>
        </g>;
      })}
    </g>,
    panel:(apply:(next:Triangle)=>void)=><div className="angleBuild">
      <div className="read-switch">
        {["AC","BC","∠A (°)"].map((label,i)=><label key={label}>{label} <input type="number" min="0" step="any"
          value={values[i]} onChange={e=>update(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}
      </div>
      <div className="read-switch">
        <span>{t("Thử mẫu","Examples")}</span>
        {["2","3","4"].map(s=><button type="button" key={s} onClick={()=>update(["6",s,"30"])}>
          6 · {s} · 30°</button>)}
        <button type="button" aria-pressed={flip} onClick={()=>reverse(!flip)}>{t("Đổi phía","Flip side")}</button>
      </div>
      {!!bases.length && <div className="read-switch">
        <strong>{bases.length} {t("tam giác",bases.length===1?"triangle":"triangles")}</strong>
        {bases.map((ab,i)=><button type="button" key={i} aria-pressed={i===index} onClick={()=>choose(i)}>
          {bases.length===1?"AB":i===0?"AB₁":"AB₂"} ≈ {fmt(ab)}</button>)}
      </div>}
      <p aria-live="polite">{message || (typeof selected==="object" && <>
        {t("Chu vi","Perimeter")} ≈ {fmt(selected.perimeter)} · {t("Diện tích","Area")} ≈ {fmt(selected.area)} {t("đv²","units²")}
      </>)}</p>
      <details><summary>{t("Vì sao có thể có hai tam giác?","Why can there be two triangles?")}</summary>
        <p>{t("Giữ A, C và hướng tia AB. Mỗi giao điểm khác A của tia với đường tròn tâm C bán kính BC cho một vị trí của B.",
          "Fix A, C and the direction of ray AB. Each intersection other than A with the circle centered at C of radius BC gives a position for B.")}</p>
        <p>{t("Với A nhọn, có hai nghiệm khi","For acute A there are two solutions when")} AC · sin A &lt; BC &lt; AC.
          {" "}{t("Với A vuông hoặc tù, chỉ có một nghiệm nếu BC > AC, còn lại vô nghiệm.",
          "For right or obtuse A there is one solution if BC > AC and none otherwise.")}</p>
      </details>
      <div className="read-switch">
        <button type="button" disabled={!tri} onClick={()=>{if(tri){apply(tri);close()}}}>{t("Đặt tam giác ABC","Place triangle ABC")}</button>
        <button type="button" onClick={close}>{t("Hủy xem trước","Cancel preview")}</button>
      </div>
    </div>,
  };
}
