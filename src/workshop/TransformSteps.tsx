import {useState} from "react";
import type {NamedPoint} from "./planeDraft.ts";
import type {Pt} from "./plane.ts";
import {distance,polygon} from "./planarMeasures.ts";
import {maps,mapPolygon,sameBoundary,type MapKind} from "./mapPolygon.ts";
import source from "../../lean/TransformSteps.lean?raw";
import "./visualProof.css";

const defaults={shift:3,turn:60,mirror:0,dilation:1.5,shear:1};

export function TransformSteps({points,scale,vi,insert}:{points:NamedPoint[];scale:number;vi:boolean;insert?:((image:Pt[])=>void)|undefined}){
  const t=(a:string,b:string)=>vi?a:b;
  const [id,choose]=useState<MapKind>("shear"),[stage,step]=useState(0);
  const [value,set]=useState(1),[dy,rise]=useState(1),[pivot,about]=useState(-1),[edge,focus]=useState(0);
  const [guess,predict]=useState(-1);
  const titles={
    shift:t("Tịnh tiến","Translation"),turn:t("Phép quay","Rotation"),mirror:t("Đối xứng ngang","Horizontal reflection"),
    dilation:t("Vị tự","Dilation"),shear:t("Trượt ngang theo độ cao","Horizontal shear")
  };
  const n=points.length;
  const origin=points[pivot]??points.reduce((o,p)=>({x:o.x+p.x/n,y:o.y+p.y/n}),{x:0,y:0});
  const image=mapPolygon(points,origin,id,value,dy,scale);
  const original=polygon(points,scale),copy=polygon(image,scale);
  const zero=id==="dilation"&&value===0;
  const overlaps=sameBoundary(points,image);
  const all=[...points,...image,origin],xs=all.map(p=>p.x),ys=all.map(p=>p.y);
  const left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top;
  const zoom=Math.min(260/(w||1),160/(h||1));
  const pos=(p:Pt)=>({x:160+(p.x-left-w/2)*zoom,y:107+(p.y-top-h/2)*zoom});
  const coords=(ps:Pt[])=>ps.map(pos).map(p=>p.x+","+p.y).join(" ");
  const i=edge%n,j=(i+1)%n;
  const A=points[i]!,B=points[j]!,C=image[i]!,D=image[j]!;
  const fmt=(v:number)=>v.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const label=(k:number)=>points[k]!.name+"–"+points[(k+1)%n]!.name;
  const theorem=source.replace(/\r/g,"").split("theorem "+id+" ")[1]?.split("\n\n")[0];
  const areaArgument=t("Với hai vectơ (x, y), (u, v), D = xv − yu. Diện tích tam giác là |D|/2. Chia đa giác thành các tam giác rồi cộng diện tích.","For vectors (x, y) and (u, v), D = xv − yu. Triangle area is |D|/2. Triangulate the polygon and add the areas.");
  const proof={
    shift:[t("Dời mọi đỉnh cùng một vectơ (a, b).","Translate each vertex by (a, b)."),
      t("Hai đầu cạnh (x, y) và (u, v) cùng cộng (a, b). Lấy hiệu, ta vẫn được (u − x, v − y).","Both (x, y) and (u, v) gain (a, b). Their difference stays (u − x, v − y)."),
      t("Mọi cặp điểm giữ nguyên khoảng cách. Các tam giác tạo bởi các đỉnh bằng nhau theo cạnh – cạnh – cạnh nên diện tích cũng giữ nguyên.","All distances are unchanged. Corresponding triangles are congruent by SSS, preserving area.")],
    turn:[t("Đặt gốc tại tâm quay. Gọi c = cos α, s = sin α. Quay ngược chiều kim đồng hồ khi α dương.","Use the pivot as origin. Write c = cos α, s = sin α. Positive angles turn counterclockwise."),
      t("Vectơ cạnh (x, y) biến thành (cx − sy, sx + cy). Cộng hai bình phương, các tích chéo triệt tiêu.","The edge vector (x, y) maps to (cx − sy, sx + cy). Add the squares to cancel the cross terms."),
      t("Vì c² + s² = 1 nên bình phương độ dài vẫn là x² + y². Mọi khoảng cách được giữ, do đó các tam giác tương ứng bằng nhau.","Since c² + s² = 1, squared length remains x² + y². All distances are preserved, hence corresponding triangles are congruent.")],
    mirror:[t("Dùng đường ngang qua gốc làm trục. Đổi (x, y) thành (x, −y).","Use the horizontal line through the origin as axis. Map (x, y) to (x, −y)."),
      t("Bình phương độ dài không đổi, còn D đổi dấu. Vì vậy chiều đi quanh hình bị đảo ngược.","Squared length stays fixed but D changes sign, reversing the orientation."),areaArgument],
    dilation:[t("Từ tâm vị tự, nhân cả hai tọa độ với k. Nếu k âm, ảnh nằm phía đối diện tâm.","Multiply both coordinates relative to the pivot by k. A negative k sends points to the opposite side."),
      t("Mỗi cạnh dài gấp |k| lần. Mỗi tích trong D có hai thừa số cùng nhân k, nên D′ = k²D.","Lengths scale by |k|. Both factors of each product in D scale by k, giving D′ = k²D."),
      zero?t("Khi k = 0, mọi đỉnh trùng tâm. Đây là trường hợp suy biến, không còn đa giác.","At k = 0 all vertices collapse to the pivot. No polygon remains."):areaArgument],
    shear:[t("Lấy đường ngang nét đứt làm mốc. Điểm có độ cao có dấu y trượt ngang một đoạn có dấu ky. Độ cao không đổi.","Use the dashed horizontal line as reference. A point at signed height y slides horizontally by ky. Heights stay fixed."),
      t("Hai vectơ trở thành (x + ky, y) và (u + kv, v). Tính D′ = (x + ky)v − y(u + kv). Hai số hạng kyv triệt tiêu.","The vectors become (x + ky, y) and (u + kv, v). In D′ = (x + ky)v − y(u + kv), the kyv terms cancel."),areaArgument]
  }[id];
  const formula={shift:"P′ = P, S′ = S",turn:"P′ = P, S′ = S",mirror:"D′ = −D, S′ = S",dilation:"P′ = |k|P, S′ = k²S",shear:"D′ = D, S′ = S"}[id];
  const options=id==="dilation"?["k","|k|","k²"]:id==="mirror"?[t("Giữ chiều","Same orientation"),t("Đảo chiều","Reversed orientation")]:
    id==="shear"?[t("Diện tích","Area"),t("Mọi độ dài","All lengths")]:[t("Thay đổi","Changes"),t("Giữ nguyên","Unchanged")];
  const question=id==="dilation"?t("Hệ số diện tích nào đúng với mọi k khác 0?","Which area factor works for all nonzero k?"):id==="mirror"?t("Thứ tự đi quanh hình thay đổi ra sao?","What happens to orientation?"):
    id==="shear"?t("Đại lượng nào luôn được giữ nguyên khi trượt?","Which quantity is always preserved by a shear?"):t("Khoảng cách giữa hai đỉnh sẽ ra sao?","What happens to the distance between two vertices?");
  const right=id==="dilation"?2:id==="shear"?0:1;
  const reset=()=>{step(0);predict(-1)};
  const slider=(name:string,v:number,min:number,max:number,inc:number,change:(x:number)=>void)=>
    <label>{name} · {fmt(v)}<input type="range" aria-label={name} value={v} min={min} max={max} step={inc} onChange={e=>change(+e.target.value)}/></label>;
  return <details className="proofPanel">
    <summary>{t("Biến đổi cả hình và chứng minh · Lean","Transform a polygon and prove · Lean")}</summary>
    <div className="proofSteps">
      <div className="proofNav">{maps.map(k=><button key={k} type="button" aria-pressed={id===k} onClick={()=>{choose(k);set(defaults[k]);reset()}}>{titles[k]}</button>)}</div>
      <strong>{question}</strong>
      <svg viewBox="0 0 320 214" className="proofDiagram" role="img" aria-label={titles[id]+" · "+label(i)}>
        {(id==="mirror"||id==="shear")&&<line x1="6" x2="314" y1={pos(origin).y} y2={pos(origin).y} stroke="currentColor" strokeDasharray="5 4"/>}
        <polygon points={coords(points)} fill="var(--accent)" fillOpacity=".14" stroke="var(--accent)" strokeWidth="2"/>
        {stage>0&&[A,B].map((p,k)=><polyline key={k} points={coords(id==="turn"||id==="dilation"?[p,origin,k?D:C]:[p,k?D:C])} fill="none" stroke="currentColor" strokeDasharray="4 3"/>)}
        {!zero&&<polygon points={coords(image)} fill="#de822f" fillOpacity=".14" stroke="#de822f" strokeWidth="2" strokeDasharray="6 3"/>}
        {id!=="shift"&&<circle cx={pos(origin).x} cy={pos(origin).y} r="3" fill="currentColor"/>}
        {[[A,B],[C,D]].map((pair,k)=><polyline key={k} points={coords(pair as Pt[])} stroke={k?"#d87921":"var(--accent)"} strokeWidth="4" fill="none"/>)}
        {[A,B,C,D].map((p,k)=><g key={k}><circle cx={pos(p).x} cy={pos(p).y} r="4" fill={k<2?"var(--accent)":"#d87921"}/>
          {(!zero||k!==3)&&<text x={pos(p).x} y={pos(p).y+(k<2?-9:18)} textAnchor="middle" fontSize="14" fill="currentColor" stroke="var(--plot-bg)" strokeWidth="3" paintOrder="stroke">{zero&&k===2?"O":(k%2?B:A).name+(k<2?"":"′")}</text>}</g>)}
      </svg>
      <small>{t("Nét liền là hình gốc. Nét đứt màu cam là ảnh. Trục y hướng lên.","Solid outline is the original. Orange dashes show the image. Positive y is up.")}</small>
      <div className="geRow">
        <label>{t("Cạnh xét ","Tracked edge ")}<select value={i} onChange={e=>focus(+e.target.value)}>{points.map((p,k)=><option key={p.name} value={k}>{label(k)}</option>)}</select></label>
        {id!=="shift"&&<label>{t("Gốc ","Origin ")}<select value={pivot} onChange={e=>about(+e.target.value)}><option value={-1}>{t("Trung bình các đỉnh","Vertex average")}</option>{points.map((p,k)=><option key={p.name} value={k}>{p.name}</option>)}</select></label>}
      </div>
      {id==="shift"?<>{slider(t("Ngang (ô)","Horizontal (units)"),value,-12,12,.25,set)}{slider(t("Dọc (ô)","Vertical (units)"),dy,-12,12,.25,rise)}</>:
        id==="turn"?slider("α (°)",value,-180,180,1,set):id!=="mirror"&&slider("k",value,-3,3,.1,set)}
      <div aria-live="polite">
        <div>{label(i)} · {fmt(distance(A,B)/scale)} → {fmt(distance(C,D)/scale)} {t("ô","units")}</div>
        {!original.issue&&(!copy.issue||zero)&&<><div>{t("Chu vi P","Perimeter P")} · {fmt(original.perimeter)} → {fmt(copy.perimeter??0)}</div>
        <div>{t("Diện tích S","Area S")} · {fmt(original.area)} → {fmt(copy.area??0)}</div></>}
      </div>
      <small>{t("Số đo được làm tròn. Hãy thử dự đoán trước khi mở lời giải.","Measurements are rounded. Predict before opening the proof.")}</small>
      <div className="proofNav">{options.map((opt,k)=><button type="button" key={opt} aria-pressed={guess===k} onClick={()=>predict(k)}>{opt}</button>)}</div>
      {guess>=0&&<div role="status">{guess===right?t("Đúng rồi! Hãy kiểm tra lý do bên dưới.","Correct! Check the reasoning below."):t("Thử lại nhé. Dùng bước đầu tiên làm gợi ý.","Try again. Use the first step as a hint.")}</div>}
      <div className="proofNav">
        <button type="button" disabled={!stage} onClick={()=>step(stage-1)}>{t("Lùi một bước","Back one step")}</button>
        <span>{stage}/3</span>
        <button type="button" onClick={()=>stage===3?reset():step(stage+1)}>{stage===3?t("Làm lại","Restart"):t("Mở bước tiếp","Reveal next step")}</button>
      </div>
      <div aria-live="polite">
        {stage>0&&<ol>{proof.slice(0,stage).map((s,k)=><li key={k}>{s}</li>)}</ol>}
        {stage===3&&<div className="proofFormula">{formula}</div>}
      </div>
      {zero?<p>{t("k = 0 làm hình co về một điểm. Chọn k khác 0 để dựng ảnh.","At zero the image is one point. Choose a nonzero factor.")}</p>:
        overlaps?<p>{t("Ảnh trùng hình gốc. Thử đổi gốc hoặc tham số.","The outlines coincide. Change the origin or parameter.")}</p>:
        copy.issue?<p>{t("Các đỉnh quá gần hoặc gần thẳng hàng. Hãy điều chỉnh hình.","Points are too close or nearly collinear. Adjust the shape.")}</p>:
        insert?<button type="button" onClick={()=>insert(image)}>{t("Đặt bản sao độc lập lên bảng","Add independent copy to board")}</button>:
        <small>{t("Khép hình đang vẽ để đặt bản sao.","Finish drawing to insert a copy.")}</small>}
      {theorem&&<details><summary>{t("Lean đã kiểm chứng điều gì?","What did Lean verify?")}</summary>
        <p>{t("Lean đã kiểm tra đẳng thức đại số dưới đây trên số thực khi soạn bài. Phần dựng hình và lập luận hình học được trình bày riêng.","Lean checked the real algebra identity below at authoring time. The drawing and geometric argument are separate.")}</p>
        <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontSize:".9em"}}>{"theorem "+id+" "+theorem}</pre>
      </details>}
    </div>
  </details>;
}
