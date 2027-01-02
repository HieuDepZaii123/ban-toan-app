import {useState,type ReactNode} from "react";
import {splitPolygon} from "./splitPolygon.ts";
import type {NamedPoint} from "./planeDraft.ts";
import type {Model} from "./customSolidMath.ts";
import {cutAt} from "./solidSlice.ts";
import "./visualProof.css";

const number=(x:number,vi:boolean)=>x.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
function Steps({vi,steps,step,go,children}:{vi:boolean;steps:string[][];step:number;go:(i:number)=>void;children:ReactNode}){
  const [title,text,formula]=steps[step]!;
  return <div className="proofSteps">
    <div className="proofNav">
      <button type="button" disabled={!step} onClick={()=>go(step-1)}>{vi?"← Trước":"← Back"}</button>
      <b>{vi?"Bước":"Step"} {step+1} / {steps.length}</b>
      <button type="button" onClick={()=>go((step+1)%steps.length)}>{step===steps.length-1?(vi?"Xem lại":"Replay"):(vi?"Tiếp →":"Next →")}</button>
    </div>
    {children}
    <div aria-live="polite"><strong>{title}</strong><p>{text}</p><div className="proofFormula">{formula}</div></div>
  </div>;
}

export function PolygonProof({points,scale,vi}:{points:NamedPoint[];scale:number;vi:boolean}){
  const [open,toggle]=useState(false);
  const [step,go]=useState(0);
  const [index,pick]=useState(0);
  const t=(v:string,e:string)=>vi?v:e;
  const f=(x:number)=>number(x,vi);
  const split=open?splitPolygon(points,scale):null;
  const n=points.length;
  const current=index%(split?.parts.length||1);
  const tri=split?.parts[current];
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
  const s=Math.min(300/(w||1),158/(h||1));
  const minX=Math.min(...xs),minY=Math.min(...ys);
  const xy=(p:NamedPoint)=>[176+(p.x-minX-w/2)*s,102+(p.y-minY-h/2)*s].join(",");
  const show=(step===1||step===2)&&tri;
  const height=tri?Math.min(134,tri.height*158/tri.base):0;
  const width=tri?height*tri.base/tri.height:0;
  const foot=tri?width*Math.hypot(tri.a.x-tri.h.x,tri.a.y-tri.h.y)/(tri.base*scale):0;
  const dx=(352-width-(step===2?foot:0))/2;
  const y=102+height/2;
  return <details className="proofPanel" onToggle={e=>toggle(e.currentTarget.open)}>
    <summary>{t("Chứng minh từ hình này","Prove it on this figure")} · {t("Diện tích và tổng góc","Area and angle sum")}</summary>
    {open&&(!split||!tri?<p>{t("Không tách được hình thành các tam giác ổn định. Thử tách các đỉnh quá gần nhau.","Cannot triangulate reliably. Try separating nearby vertices.")}</p>:
      <Steps vi={vi} step={step} go={go} steps={[
        [t("Tách mà không đếm trùng","Partition without overlap"),
          t("Mỗi đường chéo bên trong tách một phần thành hai. Cắt lần lượt một tam giác ở góc lồi, không để đỉnh khác lọt vào hoặc nằm trên đường cắt. Mỗi lần bớt một đỉnh cho đến khi còn ba.",
          "Cut off one triangle at a convex corner without enclosing another vertex or cutting through one. Each cut removes one vertex until three remain."),
          n+" − 3 + 1 = "+(n-2)+t(" tam giác"," triangles")],
        [t("Đặt cạnh dài nhất làm đáy","Use the longest side as base"),
          t("Xoay hoặc lật tam giác tô màu để đáy nằm ngang. Chiều cao h là khoảng cách vuông góc từ đỉnh đối diện đến đường đáy, không phải cạnh xiên.",
          "Turn or reflect the selected triangle until its base is horizontal. Height h is the perpendicular distance to the base line."),
          "b ≈ "+f(tri.base)+" · h ≈ "+f(tri.height)],
        [t("Ghép một bản sao","Pair with a copy"),
          t("Quay bản sao 180° quanh trung điểm cạnh xiên bên phải. Hai tam giác bằng nhau ghép thành hình bình hành. Cắt phần nhô bên trái và chuyển sang phải được hình chữ nhật cùng đáy và chiều cao.",
          "Rotate a copy by 180° about the midpoint of the right side. The two triangles form a parallelogram. Move its left wedge to the right to obtain a rectangle of equal base and height."),
          "2S = b × h  ⇒  S ≈ "+f(tri.area)+t(" ô²"," units²")],
        [t("Cộng các diện tích","Add the areas"),
          t("Các tam giác phủ kín hình và chỉ chung đường biên. Mỗi phần đóng góp một nửa tích đáy với chiều cao của chính nó.",
          "The pieces cover the figure and overlap only at their boundaries. Each contributes half its own base times height."),
          "S = Σ bᵢhᵢ / 2 ≈ "+f(split.area)+t(" ô²"," units²")],
        [t("Đếm các góc trong","Count interior angles"),
          t("Qua một đỉnh tam giác, kẻ đường song song cạnh đối diện. Hai góc so le trong và góc ở đỉnh ghép thành 180°. Khi ghép lại đa giác, các góc nhỏ vừa khít từng góc trong, kể cả ở đỉnh lõm.",
          "A parallel to the opposite side through a triangle vertex pairs two alternate interior angles with the vertex angle to form 180°. The pieces reassemble the polygon angles, even at reflex vertices."),
          "("+n+" − 2) × 180° = "+(n-2)*180+"°"]
      ]}>
        {split.parts.length>1&&<label>{t("Xem tam giác ","Inspect triangle ")}<select value={current} onChange={e=>pick(+e.target.value)}>
          {split.parts.map((p,i)=><option value={i} key={i}>{i+1} · {p.a.name} {p.b.name} {p.c.name}</option>)}
        </select></label>}
        <svg className="proofDiagram" role="img" aria-label={show?t("Tam giác và chiều cao vuông góc","Triangle and perpendicular height"):t("Các tam giác ghép thành đa giác","Triangles tiling the polygon")} viewBox="0 0 352 210">
          {show?<g transform={`translate(${dx} ${y})`} stroke="currentColor" strokeWidth="1.7">
            <polygon points={`0,0 ${width},0 ${foot},${-height}`} fill="var(--accent)" fillOpacity=".21"/>
            {step===2&&<polygon points={`${width},0 ${foot},${-height} ${width+foot},${-height}`} fill="#dc7626" fillOpacity=".38"/>}
            <path d={`M${foot} 0 v${-height}`} strokeDasharray="5 3"/>
            <text x={width/2} y="19" stroke="none" fill="currentColor">b</text>
            <text x={foot-13} y={-height/2} stroke="none" fill="currentColor">h</text>
            <text x={foot} y={-height-8} stroke="none" fill="currentColor">{tri.c.name}</text>
          </g>:split.parts.map((p,i)=><polygon key={i} points={[p.a,p.b,p.c].map(xy).join(" ")} stroke="currentColor" strokeWidth="1.4" fill={i===current?"#dc7626":"var(--accent)"} fillOpacity={i===current ? .48 : .13}/>)}
        </svg>
      </Steps>)}
  </details>;
}

export function VolumeProof({model,vi}:{model:Model;vi:boolean}){
  const [step,go]=useState(0);
  const [layers,change]=useState(8);
  const t=(v:string,e:string)=>vi?v:e;
  const f=(x:number)=>number(x,vi);
  const k=cutAt(model,1).ratio;
  const a=(u:number)=>(1-u+u*k)**2;
  const samples=Array.from({length:layers},(_,i)=>[a(i/layers),a((i+1)/layers)] as const);
  const factor=model.area*model.h/layers;
  const low=factor*samples.reduce((s,p)=>s+Math.min(...p),0);
  const high=factor*samples.reduce((s,p)=>s+Math.max(...p),0);
  const max=Math.max(1,k*k);
  const y=(v:number)=>170-139*v/max;
  const same=!model.pointed && Math.abs(k-1)<1e-12;
  return <details className="proofPanel">
    <summary>{t("Vì sao có công thức thể tích?","Where does the volume formula come from?")}</summary>
    <Steps vi={vi} step={step} go={go} steps={[
      [t("Đọc đồ thị diện tích","Read the area graph"),
        t("Đi từ đáy lên đỉnh theo trục ngang u = z/h. Trục dọc là diện tích lát cắt. Gọi B là diện tích đáy, k là tỉ số kích thước dài của mặt trên so với đáy.",
        "Read height fraction u = z/h horizontally and section area vertically. B is base area and k is the top-to-base length ratio."),
        "B ≈ "+f(model.area)+" cm² · k ≈ "+f(k)],
      [t("Từ chiều dài sang diện tích","From lengths to areas"),
        t("Các cạnh bên hoặc đường sinh là đoạn thẳng nên kích thước dài biến thiên tuyến tính từ 1 đến k theo tỉ lệ với đáy. Hai chiều cùng nhân tỉ số đó. Dời ngang lát cắt không đổi diện tích.",
        "Straight generators interpolate lengths linearly from scale 1 to k. Both dimensions scale by that factor. A horizontal translation preserves area."),
        same?"A(u) = B":model.pointed?"A(u) = B(1 − u)²":"A(u) = B(1 − u + ku)²"],
      [t("Kẹp giữa hai tổng","Bound the volume"),
        t("Chia chiều cao thành n lớp. Trong mỗi lớp, diện tích nhỏ nhất và lớn nhất nhân với h/n cho hai cận thể tích theo nguyên lý Cavalieri. Dải cam là phần chênh. Tăng n để thu hẹp nó.",
          "Split the height into n layers. By Cavalieri, minimum and maximum section areas times h/n bound each layer volume. Increase n to shrink the orange gap."),
        t("Cận xấp xỉ","Approximate bounds")+" · "+f(low)+" … "+f(high)+" cm³"],
      [t("Tính giới hạn","Evaluate the limit"),
        t("Diện tích biến thiên đơn điệu nên hiệu hai tổng bằng h|A(1) − A(0)|/n và tiến về 0. Vì dz = h du, thể tích bằng h nhân tích phân của A từ 0 đến 1.",
        "Area is monotone, so the sums differ by h|A(1) − A(0)|/n, which tends to zero. Since dz = h du, integrate A from 0 to 1 and multiply by h."),
        "V = Bh ∫₀¹ [1 + (k − 1)u]² du"],
      [t("Thay số của khối đang dựng","Use this solid’s dimensions"),
        t("Khai triển bình phương rồi lấy tích phân của 1, u, u² trên [0,1] lần lượt được 1, 1/2, 1/3. Rút gọn 1 + (k − 1) + (k − 1)²/3 được (1 + k + k²)/3.",
        "Expand the square. Integrals of 1, u and u² on [0,1] are 1, 1/2 and 1/3. Simplify 1 + (k − 1) + (k − 1)²/3 to (1 + k + k²)/3."),
        (same?"V = Bh":model.pointed?"V = Bh/3":"V = Bh(1 + k + k²)/3")+" ≈ "+f(model.volume)+" cm³"]
    ]}>
      <svg className="proofDiagram" viewBox="0 0 350 205" role="img" aria-label={t("Diện tích lát cắt theo độ cao tương đối","Section area versus relative height")}>
        {step>=2&&samples.map(([p,q],i)=><g key={i}>
          <rect x={40+i*286/layers} y={y(Math.max(p,q))} width={286/layers} height={Math.abs(y(p)-y(q))} fill="#e89135" opacity=".65"/>
          <rect x={40+i*286/layers} y={y(Math.min(p,q))} width={286/layers} height={170-y(Math.min(p,q))} fill="var(--accent)" fillOpacity=".22" stroke="var(--accent)" strokeWidth=".6"/>
        </g>)}
        <path d="M40 22V170H330" stroke="currentColor" fill="none" strokeWidth="1.5"/>
        <path d={`M40 ${y(1)} Q183 ${y(k)} 326 ${y(k*k)}`} stroke="var(--accent)" fill="none" strokeWidth="3"/>
        <g fill="currentColor" fontSize="14"><text x="5" y="16">A(u)</text><text x="36" y="190">0</text><text x="290" y="190">u = 1</text></g>
      </svg>
      {step===2&&<label>{t("Số lớp","Layers")} · {layers}<input type="range" min="2" max="64" value={layers} onChange={e=>change(+e.target.value)}/></label>}
    </Steps>
  </details>;
}
