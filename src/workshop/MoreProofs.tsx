import {useState} from "react";
import type {NamedPoint} from "./planeDraft.ts";
import "./visualProof.css";

export function CircleProof({r,vi}:{r:number;vi:boolean}){
  const [n,set]=useState(8);
  const t=(v:string,e:string)=>vi?v:e;
  const f=(x:number)=>x.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:6});
  const alpha=Math.PI/n;
  const inner=n*r*r*Math.sin(alpha)*Math.cos(alpha),outer=n*r*r*Math.tan(alpha);
  const ring=(radius:number,shift:number)=>Array.from({length:n},(_,i)=>{
    const angle=(2*i+shift)*alpha;
    return [150+radius*Math.sin(angle),112-radius*Math.cos(angle)].join(",");
  });
  const inside=ring(75,1);
  return <details className="proofPanel">
    <summary>{t("Kẹp diện tích hình tròn giữa hai đa giác","Bound the disk between two polygons")}</summary>
    <div className="proofSteps">
      <svg className="proofDiagram" viewBox="0 0 300 224" role="img" aria-label={t("Đa giác nội tiếp, đường tròn và đa giác ngoại tiếp","Inscribed polygon, circle and circumscribed polygon")}>
        <polygon points={ring(75/Math.cos(alpha),0).join(" ")} stroke="currentColor" strokeDasharray="5 3" fill="#e89135" fillOpacity=".3"/>
        <circle cx="150" cy="112" r="75" fill="var(--sheet)" stroke="currentColor" strokeWidth="2"/>
        <polygon points={inside.join(" ")} fill="var(--accent)" fillOpacity=".23" stroke="var(--accent)"/>
        <polygon points={"150,112 "+inside[0]+" "+inside[n-1]} fill="var(--accent)" fillOpacity=".5" stroke="currentColor"/>
        <circle cx="150" cy="112" r="3" fill="currentColor"/>
      </svg>
      <label>{t("Số cạnh","Sides")} · {n}<input type="range" min="4" max="128" step="2" value={n} onChange={e=>set(+e.target.value)}/></label>
      <div aria-live="polite" className="proofFormula">{t("Cận dưới","Lower")} ≈ {f(inner)} · {t("Cận trên","Upper")} ≈ {f(outer)}</div>
      <div><b>1 · {t("Chia thành n tam giác cân","Split into n isosceles triangles")}</b>
        <p>{t("Nối tâm đến các đỉnh. Một nửa góc ở tâm là x = π/n radian. Ở hình nội tiếp, nửa đáy bằng r sin x và chiều cao bằng r cos x. Ở hình ngoại tiếp, nửa đáy bằng r tan x và chiều cao bằng r.",
          "Join the center to every vertex. Half the central angle is x = π/n radians. The inner half-base and height are r sin x and r cos x. The outer ones are r tan x and r.")}</p></div>
      <div><b>2 · {t("So sánh diện tích","Compare areas")}</b>
        <div className="proofFormula">nr² sin x cos x ≤ S ≤ nr² tan x</div></div>
      <div><b>3 · {t("Cho n tăng vô hạn","Let n grow")}</b>
        <p>{t("Thay n = π/x. Khi x tiến tới 0, sin x / x và cos x đều tiến tới 1. Hai cận cùng tiến tới πr², nên diện tích ở giữa phải bằng πr².",
         "Substitute n = π/x. As x tends to zero, sin x / x and cos x both approach 1. Both bounds tend to πr², forcing the disk area to equal πr².")}</p>
        <div className="proofFormula">S = πr² ≈ {f(Math.PI*r*r)} {t("ô²","units²")}</div></div>
    </div>
  </details>;
}

export function MidpointProof({points,vi}:{points:NamedPoint[];vi:boolean}){
  const [pair,select]=useState(0);
  const t=(v:string,e:string)=>vi?v:e;
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const minX=Math.min(...xs),minY=Math.min(...ys);
  const w=Math.max(...xs)-minX,h=Math.max(...ys)-minY;
  const scale=Math.min(248/w,156/h);
  const pts=points.map(p=>({x:150+scale*(p.x-minX-w/2),y:105+scale*(p.y-minY-h/2)}));
  const mid=pts.map((p,i)=>({x:(p.x+pts[(i+1)%4]!.x)/2,y:(p.y+pts[(i+1)%4]!.y)/2}));
  const coord=(p:{x:number;y:number})=>p.x+","+p.y;
  const first=points[pair]!.name,last=points[pair+2]!.name;
  const ratio=Math.hypot(mid[pair]!.x-mid[pair+1]!.x,mid[pair]!.y-mid[pair+1]!.y)/Math.hypot(pts[pair]!.x-pts[pair+2]!.x,pts[pair]!.y-pts[pair+2]!.y);
  const labels=["M₁","M₂","M₃","M₄"];
  return <details className="proofPanel">
    <summary>{t("Nối bốn trung điểm được hình gì?","What do four midpoints form?")}</summary>
    <div className="proofSteps">
      <svg className="proofDiagram" viewBox="0 0 300 210" role="img" aria-label={t("Bốn trung điểm và đường chéo tương ứng","Side midpoints and corresponding diagonal")}>
        <polygon points={pts.map(coord).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <polygon points={mid.map(coord).join(" ")} fill="var(--accent)" fillOpacity=".16" stroke="var(--accent)" strokeWidth="2"/>
        <path d={"M"+coord(pts[pair]!)+" L"+coord(pts[pair+2]!)} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4"/>
        {[pair,pair+2].map(i=><path key={i} d={"M"+coord(mid[i]!)+" L"+coord(mid[(i+1)%4]!)} stroke="#c96118" strokeWidth="4"/>)}
        {pts.map((p,i)=><text key={i} x={p.x} y={p.y+(p.y<105?-7:16)} fontSize="13" textAnchor="middle" fill="currentColor">{points[i]!.name}</text>)}
        {mid.map((p,i)=><g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="currentColor"/>
          <text x={p.x+(p.x>200?-17:p.x<100?17:0)} y={p.y+(p.y<105?18:-9)}
            fontSize="15" textAnchor="middle" fill="currentColor" stroke="var(--sheet)" strokeWidth="3" paintOrder="stroke">{labels[i]}</text>
        </g>)}
      </svg>
      <div className="proofNav">{[0,1].map(i=><button key={i} type="button" aria-pressed={pair===i} onClick={()=>select(i)}>
        {t("Theo ","Along ")}{points[i]!.name}–{points[i+2]!.name}</button>)}</div>
      <p>{t("Gọi M₁, M₂, M₃, M₄ là trung điểm các cạnh theo thứ tự, bắt đầu ở cạnh ","Label side midpoints M₁, M₂, M₃, M₄ in order, starting on ")}{points[0]!.name}–{points[1]!.name}.</p>
      <p>{t("Trong mỗi tam giác có chung đường chéo nét đứt, đoạn nối hai trung điểm là đường trung bình. Nó song song và dài bằng nửa đường chéo. Cũng có thể trừ hai vectơ vị trí trung điểm để triệt tiêu đỉnh chung.",
        "In each triangle sharing the dashed diagonal, the segment joining the two side midpoints is parallel to the diagonal and half as long. Subtracting midpoint position vectors cancels the common vertex.")}</p>
      <div className="proofFormula">{labels[pair]}{labels[pair+1]} = {labels[pair+2]}{labels[(pair+3)%4]} = {first}{last}/2</div>
      <p>{t("Đổi đường chéo, ta được cặp cạnh đối thứ hai cũng song song. Vậy bốn trung điểm tạo thành hình bình hành. Kéo đỉnh gốc để thử lại, kể cả khi tứ giác lõm.",
        "Switch diagonals for the second parallel pair. The four midpoints therefore form a parallelogram. Try moving a vertex, even to make a concave quadrilateral.")}</p>
      <small>{t("Tỉ số độ dài đo trên hình","Measured length ratio")} ≈ {ratio.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:4})}</small>
    </div>
  </details>;
}
