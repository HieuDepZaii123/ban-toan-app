import {useState} from "react";
import type {NamedPoint} from "./planeDraft.ts";

export function TriangleProof({points,scale,vi}:{points:NamedPoint[];scale:number;vi:boolean}){
  const [i,choose]=useState(0),[median,toggle]=useState(false);
  const t=(v:string,e:string)=>vi?v:e;
  const a=points[i]!,b=points[(i+1)%3]!,c=points[(i+2)%3]!;
  const A=a.name,B=b.name,C=c.name;
  const d=Math.hypot(b.x-a.x,b.y-a.y);
  const x=((c.x-a.x)*(b.x-a.x)+(c.y-a.y)*(b.y-a.y))/d;
  const h=Math.abs((c.x-a.x)*(b.y-a.y)-(c.y-a.y)*(b.x-a.x))/d;
  const k=Math.min(240/(Math.max(d,x)-Math.min(0,x)),120/h);
  const u=32-k*Math.min(0,x),v=u+k*d,w=u+k*x,y=155-k*h,m=(u+v)/2;
  const f=(z:number)=>(z/scale).toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const p=median?"M":"H";
  const id=points.some(q=>q.name===p)?p+"′":p;
  return <details className="proofPanel">
    <summary>{t("Từ đường cao đến định lý cosin và trung tuyến","From altitude to cosine rule and median")}</summary>
    <div className="proofSteps">
      <div className="geRow">{points.map((q,j)=><button type="button" key={j} aria-pressed={i===j} onClick={()=>choose(j)}>{t("Đáy ","Base ")}{q.name}{points[(j+1)%3]!.name}</button>)}</div>
      <div className="geRow">{[false,true].map(mode=><button type="button" key={String(mode)} aria-pressed={mode===median} onClick={()=>toggle(mode)}>{mode?t("Trung tuyến","Median"):t("Định lý cosin","Cosine rule")}</button>)}</div>
      <svg className="proofDiagram" viewBox="0 0 304 203" role="img" aria-label={C+id}>
        <polygon points={[u+",155",v+",155",w+","+y].join(" ")} stroke="currentColor" fill="var(--accent)" fillOpacity=".12"/>
        <path d={`M${u} 155H${w}V${y}`} stroke="currentColor" fill="none" strokeDasharray="4 3"/>
        <line x1={w} y1={y} x2={median?m:w} y2="155" stroke="#df8028" strokeWidth="3"/>
        <g fill="currentColor" fontSize="14" textAnchor="middle">
          <text x={u-8} y="174">{A}</text><text x={v+8} y="174">{B}</text>
          <text x={w} y={y-9}>{C}</text><text x={median?m:w} y="194">{id}</text>
        </g>
      </svg>
      <p>{t("Đặt trục ngang từ ","Orient the axis from ")}{A} → {B}. {A}(0, 0), {B}(d, 0), {C}(x, h). {t("Hình đã xoay hoặc lật để dễ đọc. x có thể âm.","The view may rotate or reflect. x can be negative.")}</p>
      <strong>d ≈ {f(d)} · x ≈ {f(x)} · h ≈ {f(h)}</strong>
      <p>{t("Theo Pythagore, ","By Pythagoras, ")}{A}{C}² = x² + h², {B}{C}² = (d − x)² + h².</p>
      {median?<><p>{id}(d/2, 0). {C}{id}² = (x − d/2)² + h².</p>
        <p>{t("Cộng hai bình phương cạnh rồi trừ d²/2, ta được 2x² − 2dx + d²/2 + 2h², đúng bằng hai lần bình phương trung tuyến.","Add the squared sides and subtract d²/2 to obtain 2x² − 2dx + d²/2 + 2h², twice the squared median.")}</p>
        <div className="proofFormula">2{C}{id}² = {A}{C}² + {B}{C}² − d²/2</div>
        <strong>{C}{id} ≈ {f(Math.hypot(x-d/2,h))}</strong></>:<>
        <p>{t("Khai triển bình phương và thay hình chiếu có dấu ","Expand the square and substitute the signed projection ")}x = {A}{C} cos ∠{B}{A}{C}.</p>
        <div className="proofFormula">{B}{C}² = d² + {A}{C}² − 2d × {A}{C} cos ∠{B}{A}{C}</div>
        <strong>{B}{C} ≈ {f(Math.hypot(d-x,h))}</strong></>}
    </div>
  </details>;
}
