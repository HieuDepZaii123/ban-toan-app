import {useState} from "react";
import {integers} from "./quadrilateral.ts";
import type {Study} from "./FigureStudy.tsx";
import type {Pt} from "./plane.ts";
import {LeanFigureCheck} from "./LeanFigureCheck.tsx";
import type {LeanKind} from "./leanCheck.ts";

// A common power of ten preserves zero determinants, angles and length ratios.
export function segmentProof(points:Pt[], ids:number[], vi:boolean) {
  const t=(v:string,e:string)=>vi?v:e;
  if(ids.length!==4 || ids.some(i=>!Number.isInteger(i)||i<1||i>points.length))return [];
  const coords=ids.flatMap(i=>[points[i-1]!.x,points[i-1]!.y]);
  if(!coords.every(Number.isFinite))return [];
  const z=integers(coords);
  const dx=z[2]!-z[0]!,dy=z[3]!-z[1]!,ex=z[6]!-z[4]!,ey=z[7]!-z[5]!;
  const a=dx*dx+dy*dy,b=ex*ex+ey*ey;
  if(!a||!b)return [];
  const det=dx*ey-dy*ex,dot=dx*ex+dy*ey;
  const sameLine=dx*(z[5]!-z[1]!)===dy*(z[4]!-z[0]!);
  const u="P"+ids[0]+"P"+ids[1],v="P"+ids[2]+"P"+ids[3];
  return [
    t("Nhân mọi tọa độ với cùng một lũy thừa của 10, ta có","Scaling all coordinates by the same power of ten gives")+
      " u = "+u+" = ("+dx+", "+dy+"), v = "+v+" = ("+ex+", "+ey+").",
    "det(u,v) = "+det+" ⇒ "+(det!==0n?t("hai đường thẳng cắt nhau","intersecting lines"):
      sameLine?t("hai đường thẳng trùng nhau","coincident lines"):u+" ∥ "+v),
    "u · v = "+dot+" ⇒ "+(dot===0n?u+" ⟂ "+v:t("không vuông góc","not perpendicular")),
    "|u|² − |v|² = "+(a-b)+" ⇒ "+u+(a===b?" = ":a>b?" > ":" < ")+v,
  ];
}

const LEAN_RELATIONS: [LeanKind, string, string][] = [
  ["parallel", "Song song", "Parallel"],
  ["perpendicular", "Vuông góc", "Perpendicular"],
  ["equal", "Hai đoạn bằng nhau", "Equal segments"],
  ["collinear", "Ba điểm thẳng hàng", "Collinear points"],
];

function Compare({points,vi}:{points:Pt[];vi:boolean}) {
  const [selection,set]=useState("1 2 2 3");
  const [relation,setRelation]=useState<LeanKind>("perpendicular");
  const ids=selection.trim().split(/[ ,;]+/).filter(Boolean).map(Number);
  const lines=segmentProof(points,ids,vi);
  const needed=relation==="collinear"?3:4;
  const path=ids.length===needed && ids.every(i=>Number.isInteger(i)&&i>=1&&i<=points.length)
    ? ids.map(i=>({name:"P"+i,...points[i-1]!}))
    : null;
  return <>
    <p>{vi?"Đánh số P1, P2,… theo thứ tự đỉnh đã liệt kê. Nhập bốn chỉ số để so sánh hai đoạn, kể cả đường chéo.":"Number vertices P1, P2,… in the listed order. Enter four indices to compare two segments, including diagonals."}</p>
    <label>{vi?"Hai cặp đỉnh":"Two vertex pairs"} <input type="search" value={selection} onChange={e=>set(e.target.value)}/></label>
    <ol style={{overflowWrap:"anywhere"}}>{lines.map(line=><li key={line}>{line}</li>)}</ol>
    <small>{!lines.length?(vi?"Chọn hai đoạn khác 0 có đỉnh hợp lệ.":"Choose valid, nonzero segments."):
      vi?"Kết luận chính xác cho các tọa độ thập phân đã liệt kê. Hình chiếu hoặc tọa độ làm tròn có thể khác hình gốc.":"Exact for the listed decimal coordinates. Projections or rounded coordinates can differ from the original."}</small>
    <div className="leanCheck">
      <label>{vi?"Quan hệ kiểm chứng bằng Lean":"Relation to verify with Lean"}
        <select value={relation} onChange={e=>setRelation(e.target.value as LeanKind)}>
          {LEAN_RELATIONS.map(([k,v,e])=><option key={k} value={k}>{vi?v:e}</option>)}
        </select>
      </label>
      {path ? <LeanFigureCheck key={relation+":"+selection} kind={relation} path={path} links={[]}/> :
        <p>{vi?"Nhập đủ chỉ số hợp lệ cho quan hệ đã chọn.":"Enter enough valid indices for the selected relation."}</p>}
    </div>
  </>;
}

export function FigureProof({base,vi}:{base:Study["base"];vi:boolean}) {
  if(!base)return null;
  const pts=base.vertices;
  return <details>
    <summary>{vi?"Chứng minh và kiểm tra quan hệ":"Proof and relation checks"}</summary>
    {pts ? <>
      <p>{vi?"Đa giác đơn có n đỉnh chia được thành n − 2 tam giác bằng các đường chéo bên trong. Cộng các góc của chúng được":"A simple n-gon can be triangulated into n − 2 triangles. Summing their interior angles gives"} ({pts.length} − 2) × 180° = {(pts.length-2)*180}°.</p>
      <Compare points={pts} vi={vi}/>
    </> : <p>{vi?"Theo định nghĩa π, chu vi C = 2πr. Chia đĩa tròn thành các quạt bằng nhau rồi xếp xen kẽ. Khi số quạt tăng vô hạn, hình ghép tiến đến hình chữ nhật có đáy C/2 và chiều cao r, nên S = Cr/2 = πr².":"By definition C = 2πr. Alternating equal sectors in a row approaches a rectangle of width C/2 and height r as the sector count tends to infinity. Thus S = Cr/2 = πr²."}</p>}
    <p>{vi?"Với chiều cao h > 0 và diện tích đáy S, mọi lát cắt song song đáy của trụ hoặc lăng trụ đều có diện tích S, nên V = Sh. Với nón hoặc chóp, lát cắt cách đỉnh một khoảng z có tỉ số đồng dạng z/h, nên":"For height h > 0 and base area S, parallel sections of a cylinder or prism have constant area S, so V = Sh. In a cone or pyramid a section at distance z from the apex scales by z/h, hence"} V = ∫₀ʰ S(z/h)² dz = Sh/3.</p>
  </details>;
}
