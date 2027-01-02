import {CircleSteps} from "./CircleSteps.tsx";
import {TransformSteps} from "./TransformSteps.tsx";
import {BoardSteps} from "./BoardSteps.tsx";
import { useState } from "react";
import type { Pt } from "./plane.ts";
import type { NamedPoint } from "./planeDraft.ts";
import type { SegRef } from "./select.ts";
import { distance } from "./planarMeasures.ts";
import { useLang } from "../ui/useLang.ts";
import { customProperties, type SymmetryAxis } from "./customProperties.ts";
import "./customProperties.css";
import {TriangleProof} from "./TriangleProof.tsx";
import {CircleProof,MidpointProof} from "./MoreProofs.tsx";
import {PolygonProof} from "./VisualProof.tsx";

function angleWedge(center: Pt, prev: Pt, next: Pt, interior: number): string | null {
  if (!Number.isFinite(interior) || interior <= 0 || interior >= 360) return null;
  const ux = prev.x - center.x, uy = prev.y - center.y;
  const vx = next.x - center.x, vy = next.y - center.y;
  const du = Math.hypot(ux, uy), dv = Math.hypot(vx, vy);
  if (!(du > 0) || !(dv > 0)) return null;
  const radius = Math.min(17, du * 0.35, dv * 0.35);
  if (!(radius > 0.5)) return null;
  const start = Math.atan2(uy, ux);
  let sweep = Math.atan2(vy, vx) - start;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep <= -Math.PI) sweep += 2 * Math.PI;
  if (interior > 180 && sweep > 0) sweep -= 2 * Math.PI;
  else if (interior > 180 && sweep < 0) sweep += 2 * Math.PI;
  const x0 = center.x + radius * Math.cos(start), y0 = center.y + radius * Math.sin(start);
  const end = start + sweep;
  const x1 = center.x + radius * Math.cos(end), y1 = center.y + radius * Math.sin(end);
  return `M ${center.x.toFixed(2)} ${center.y.toFixed(2)} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${Math.abs(sweep) > Math.PI ? 1 : 0} ${sweep > 0 ? 1 : 0} ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

export function VertexPicker({points,path,pick}:{points:NamedPoint[];path:NamedPoint[];pick:(p:NamedPoint)=>void}) {
  const vi=useLang()==="vi";
  if(!points.length && !path.length) return null;
  const used=new Set(path.map(p=>p.name));
  return <div className="vertexPicker read-switch">
    {points.length>0 && <strong>{vi?"Chọn điểm có sẵn":"Reuse points"}</strong>}
    {points.map(p=><button type="button" key={p.name} disabled={used.has(p.name)}
      aria-label={(vi?"Thêm đỉnh ":"Add vertex ")+p.name} onClick={()=>pick(p)}>{p.name}</button>)}
    {!!path.length && <small>{path.map(p=>p.name).join(" → ")}</small>}
  </div>;
}

export function CircleProperties({points,circles,scale}:{points:NamedPoint[];circles:SegRef[];scale:number}) {
  const vi=useLang()==="vi";
  const t=(vn:string,en:string)=>vi?vn:en;
  const [choice,choose]=useState("");
  const key=({a,b}:SegRef)=>JSON.stringify([points[a]!.name,points[b]!.name]);
  const current=circles.find(c=>key(c)===choice)??circles.at(-1);
  if(!current) return null;
  const center=points[current.a]!,rim=points[current.b]!;
  const radius=distance(center,rim),r=radius/scale;
  const fmt=(v:number)=>v.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  const groups=[t("Bên trong","Inside"),t("Trên đường tròn","On circle"),t("Bên ngoài","Outside")];
  const buckets:string[][]=[[],[],[]];
  for(const point of points){
    const delta=distance(center,point)-radius;
    buckets[Math.abs(delta)<=1e-8*radius?1:delta<0?0:2]!.push(point.name);
  }
  const title=t("Tính chất đường tròn","Circle properties");
  return <section className="shapeFacts" aria-label={title}>
    <div className="shapeHeading">
      <strong>{title}</strong>
      <select aria-label={t("Chọn đường tròn","Inspect circle")} value={key(current)} onChange={e=>choose(e.target.value)}>
        {circles.map(c=><option key={key(c)} value={key(c)}>{t("Tâm ","Center ")}{points[c.a]!.name} · {t("qua ","through ")}{points[c.b]!.name}</option>)}
      </select>
    </div>
    {radius>1e-9?<>
      <p>{t("Bán kính","Radius")} ≈ {fmt(r)} · {t("Đường kính","Diameter")} ≈ {fmt(2*r)} {t("ô","units")}</p>
      <p>{t("Chu vi","Circumference")} ≈ {fmt(2*Math.PI*r)} {t("ô","units")} · {t("Diện tích","Area")} ≈ {fmt(Math.PI*r*r)} {t("ô²","units²")}</p>
      {groups.map((label,i)=><div key={label}><b>{label}</b> · {buckets[i]!.join(", ")||"∅"}</div>)}
      <small>{t("So sánh khoảng cách đến tâm với bán kính theo tọa độ hiện tại.",
        "Point locations compare the current distance from the center with the radius.")}</small>
    <CircleSteps key={key(current)} radius={r} center={center.name} vi={vi}/>
    <CircleProof r={r} vi={vi}/>
    </>:<p>{t("Tâm và điểm trên đường tròn trùng nhau. Kéo hai điểm ra xa nhau.",
      "The center and rim point coincide. Drag them apart.")}</p>}
  </section>;
}

type Region={vertices:NamedPoint[];names:string[]};
export function CustomProperties({regions,path,scale,insert}:{insert?:((image:Pt[])=>void)|undefined;regions:Region[];path:NamedPoint[];scale:number}) {
  const vi=useLang()==="vi";
  const t=(vn:string,en:string)=>vi?vn:en;
  const [selection,select]=useState("");
  const [edge,focus]=useState(0);
  const [diagonalChoice,chooseDiagonal]=useState("");
  const [showCircle,setShowCircle]=useState(true);
  const [showAxes,setShowAxes]=useState(true);
  const preview=path.length>=3;
  const key=(r:Region)=>JSON.stringify(r.names);
  const saved=regions.find(r=>key(r)===selection)??regions[0];
  const pts=preview?path:saved?.vertices;
  if(!pts) return null;
  const data=customProperties(pts,scale,vi);
  const facts=data.issue?null:data;
  const names=pts.map(p=>p.name), n=pts.length;
  const active=edge<n?edge:0;
  const side=(i:number)=>names[i]!+"–"+names[(i+1)%n]!;
  const fmt=(v:number)=>v.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:5});
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
  const k=Math.min(232/(w||1),134/(h||1));
  const cx=Math.min(...xs)+w/2,cy=Math.min(...ys)+h/2;
  const xy=pts.map(p=>({x:150+(p.x-cx)*k,y:93+(p.y-cy)*k}));
  const rel=facts?facts.relations(active):null;
  const axes=facts?.symmetryAxes;
  const axisLines=axes?.map((axis:SymmetryAxis)=>{
    const cView=axis.c*k+axis.nx*(150-cx*k)+axis.ny*(93-cy*k);
    const fx=axis.nx*cView,fy=axis.ny*cView;
    return {x1:fx+axis.ny*300,y1:fy-axis.nx*300,x2:fx-axis.ny*300,y2:fy+axis.nx*300};
  });
  const circle=facts?.circumcircle;
  const circleView=circle?{x:150+(circle.center.x-cx)*k,y:93+(circle.center.y-cy)*k,r:circle.radius*scale*k}:null;
  const drawCircle=!!circleView&&Number.isFinite(circleView.r)&&circleView.r<=3000;
  const diagonalPairs=facts?pts.flatMap((_,i)=>Array.from({length:n},(_,j)=>j)
    .filter(j=>j>i+1&&!(i===0&&j===n-1))
    .map(j=>({i,j,...facts.diagonal(i,j)}))):[];
  const activeDiagonal=diagonalPairs.find(d=>names[d.i]+"–"+names[d.j]===diagonalChoice)??diagonalPairs[0];
  const diagonalKey=activeDiagonal?names[activeDiagonal.i]+"–"+names[activeDiagonal.j]:"";
  const wedge=facts?angleWedge(xy[active]!,xy[(active+n-1)%n]!,xy[(active+1)%n]!,facts.angles[active]!):null;
  const diagonalFacts=facts?.diagonalRelations?([
    [facts.diagonalRelations.equal,t("Hai đường chéo bằng nhau","Diagonals have equal length")],
    [facts.diagonalRelations.perpendicular,t("Hai đường chéo vuông góc","Diagonals are perpendicular")],
    [facts.diagonalRelations.bisect,t("Hai đường chéo cắt nhau tại trung điểm mỗi đường","Diagonals bisect each other")],
  ] as const).filter(([on])=>on).map(([,label])=>label):[];
  return <section className="shapeFacts" aria-label={t("Tính chất hình tự chọn","Custom shape properties")}>
    <div className="shapeHeading">
      <strong>{preview?t("Nếu khép hình","Closure preview"):t("Tính chất hình","Shape properties")}</strong>
      {!preview && saved && regions.length>1?
        <select aria-label={t("Chọn hình để xét","Inspect shape")} value={key(saved)}
          onChange={e=>{select(e.target.value);focus(0);chooseDiagonal("")}}>
          {regions.map((r,i)=><option key={key(r)} value={key(r)}>{i+1} · {r.names.join(" → ")}</option>)}
        </select>:<span>{names.join(" → ")}</span>}
    </div>
    {data.issue?<p>{t("Chưa thể xét tính chất. Kiểm tra đỉnh trùng, ba đỉnh liên tiếp thẳng hàng hoặc hai cạnh cắt nhau.",
      "Cannot classify this boundary. Check for repeated vertices, straight corners or a self-intersection.")}</p>:
    <div className="shapeReport">
      <div className="shapeFigure">
        <svg viewBox="0 0 300 186" role="img" aria-label={data.title+" · "+side(active)}>
          {showCircle&&drawCircle&&circleView&&<circle cx={circleView.x} cy={circleView.y} r={circleView.r}
            fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 4" opacity=".65"/>}
          {showAxes&&axisLines?.map((line,i)=><line key={i} {...line} stroke="currentColor" strokeWidth="1"
            strokeDasharray="7 5" opacity=".42"/>)}
          <polygon points={xy.map(p=>[p.x,p.y].join(",")).join(" ")} stroke="currentColor" strokeWidth="1.6" fill="var(--accent)" fillOpacity=".09"/>
          {activeDiagonal&&<line x1={xy[activeDiagonal.i]!.x} y1={xy[activeDiagonal.i]!.y}
            x2={xy[activeDiagonal.j]!.x} y2={xy[activeDiagonal.j]!.y}
            stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round"/>}
          {wedge&&<path d={wedge} fill="var(--accent)" fillOpacity=".18" stroke="var(--accent)" strokeWidth="1.3"/>}
          {xy.map((p,i)=>{
            const q=xy[(i+1)%n]!;
            const show=n<=12 || i===active || i===(active+1)%n;
            return <g key={i}>
              {(i===active || rel?.parallel.includes(i)) && <line x1={p.x} y1={p.y} x2={q.x} y2={q.y}
                stroke="var(--accent)" strokeWidth="4" strokeDasharray={i===active?undefined:"7 4"}/>}
              <circle cx={p.x} cy={p.y} r="3" fill="currentColor"/>
              {show && <text x={p.x} y={p.y+(p.y<93?-8:17)} textAnchor="middle" fontSize="13" fill="currentColor">{names[i]}</text>}
            </g>;
          })}
        </svg>
        {(drawCircle||!!axisLines?.length)&&<div className="read-switch shapeLayers">
          {drawCircle&&<button type="button" aria-pressed={showCircle} onClick={()=>setShowCircle(v=>!v)}>
            {t("Ngoại tiếp","Circumcircle")}</button>}
          {!!axisLines?.length&&<button type="button" aria-pressed={showAxes} onClick={()=>setShowAxes(v=>!v)}>
            {t("Trục đối xứng","Symmetry axes")}</button>}
        </div>}
      </div>
      <div>
        <strong aria-live="polite">{data.title} · {n} {t("đỉnh","vertices")}</strong>
        <p>{t("Chu vi","Perimeter")} ≈ {fmt(data.perimeter)} {t("ô","units")} · {t("Diện tích","Area")} ≈ {fmt(data.area)} {t("ô²","units²")}</p>
        <p>{t("Tổng góc trong","Interior angle sum")} {data.sum}° · {data.pairs} {t("đường chéo","diagonals")}</p>
        <p><b>{t("Đường tròn ngoại tiếp","Circumcircle")}</b> · {circle?`R ≈ ${fmt(circle.radius)} ${t("ô","units")}`:t("không có","none")}</p>
        {axes&&<p><b>{t("Trục đối xứng","Symmetry axes")}</b> · {axes.length||t("không có","none")}</p>}
        <div className="read-switch">{names.map((_,i)=><button key={i} type="button"
          aria-pressed={active===i} onClick={()=>focus(i)}>{side(i)}</button>)}</div>
        <p><b>{side(active)}</b> ≈ {fmt(data.lengths[active]!)} {t("ô","units")} · ∠{names[active]} ≈ {fmt(data.angles[active]!)}°</p>
        {rel && ([
          [t("Cạnh bằng","Equal length"),rel.equal],
          [t("Song song","Parallel"),rel.parallel],
          [t("Vuông góc","Perpendicular"),rel.perpendicular],
        ] as const).map(([title,ids])=>ids.length>0?<div key={title}>{title} · {ids.map(side).join(", ")}</div>:null)}
        {activeDiagonal&&<div className="shapeDiagonals">
          <label>{t("Đường chéo","Diagonal")}{" "}
            <select aria-label={t("Chọn đường chéo","Inspect diagonal")} value={diagonalKey}
              onChange={e=>chooseDiagonal(e.target.value)}>
              {diagonalPairs.map(d=>{const name=names[d.i]+"–"+names[d.j];
                return <option key={name} value={name}>{name}</option>})}
            </select>
          </label>
          <p><b>{diagonalKey}</b> ≈ {fmt(activeDiagonal.length)} {t("ô","units")} · {activeDiagonal.inside
            ?t("nằm trong hình","inside the shape"):t("nằm ngoài hình","outside the shape")}</p>
          {diagonalFacts.map(label=><div key={label}>{label}</div>)}
        </div>}
        <small>{t("Nhận dạng theo tọa độ hiện tại, chưa phải chứng minh. Kéo đỉnh để kiểm tra lại.",
          "Based on current coordinates, not a proof. Drag a vertex to check again.")}</small>
      </div>
    </div>}
    {facts&&<TransformSteps key={"map"+JSON.stringify(names)} points={pts} scale={scale} vi={vi} insert={insert}/>}
    {facts&&<BoardSteps key={JSON.stringify(names)} points={pts} scale={scale} vi={vi}/>}
    {facts&&n===3&&<TriangleProof points={pts} vi={vi} scale={scale}/>}
    {facts&&n===4&&<MidpointProof points={pts} vi={vi}/>}
    {facts&&<PolygonProof key={JSON.stringify(names)} points={pts} vi={vi} scale={scale}/>}
  </section>;
}
