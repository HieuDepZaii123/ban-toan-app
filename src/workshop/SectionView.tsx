import {useState} from "react";
import type {Model} from "./customSolidMath.ts";
import {bisectSection,type PlaneSpec,type section} from "./planeSection.ts";
import "./visualProof.css";

type Cut=ReturnType<typeof section>;
export function SectionView({model,vi,spec,update,cut}:{model:Model;vi:boolean;spec:PlaneSpec;update:(s:PlaneSpec)=>void;cut:Cut}){
  const t=(v:string,e:string)=>vi?v:e;
  const f=(n:number)=>n.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const {tilt,azimuth,position,through}=spec;
  const [index,select]=useState(0);
  const label=(i:number)=>model.pointed&&i===model.m?"S":(model.vertices[i%model.m]?.name??(model.m<=26?String.fromCharCode(65+i%model.m):"P"+(1+i%model.m)))+(i>=model.m?"′":"");
  const flat=cut?.flat??[],n=flat.length;
  const active=index%n||0;
  const zoom=96/Math.max(1e-12,...flat.map(p=>Math.hypot(p.x,p.y)));
  const xy=flat.map(p=>({x:152+p.x*zoom,y:120-p.y*zoom}));
  const point=(i:number)=>xy[i]!.x+","+xy[i]!.y;
  const edge=cut?.edges[active];
  const readable=n<=12&&xy.every((p,i)=>xy.every((q,j)=>i===j||Math.hypot(p.x-q.x,p.y-q.y)>18));
  const slide=(name:string,value:number,max:number,change:(v:number)=>void,unit="°")=>
    <label>{name} · {f(value)}{unit}<input type="range" aria-label={name} min="0" max={max} step={unit==="%"?"any":1} value={value} onChange={e=>change(Number(e.target.value))}/></label>;
  return <div className="geoSlice proofPanel">
    <div className="geRow">
      <button type="button" aria-pressed={!through} onClick={()=>update({tilt,azimuth,position})}>{t("Điều chỉnh góc","Adjust plane")}</button>
      {!model.round&&<button type="button" aria-pressed={!!through} onClick={()=>update({...spec,through:[0,model.m>3?2:1,model.m===3&&!model.pointed?model.m+2:model.m]})}>{t("Qua ba đỉnh","Through three vertices")}</button>}
    </div>
    {through?<div className="geRow">{through.map((id,k)=><label key={k}>{t("Đỉnh ","Vertex ")}{k+1}
      <select value={id} onChange={e=>update({...spec,through:through.map((v,i)=>i===k?+e.target.value:v)})}>
        {model.vertices.map((_,i)=><option key={i} value={i}>{label(i)}</option>)}
      </select></label>)}</div>:<>
      {slide(t("Góc với đáy","Tilt from base"),tilt,90,v=>update({...spec,tilt:v}))}
      {slide(t("Hướng quay","Azimuth"),azimuth,360,v=>update({...spec,azimuth:v}))}
      {slide(t("Vị trí mặt cắt","Plane position"),100*position,100,v=>update({...spec,position:v/100}),"%")}
      <small>{t("Trượt từ mặt đỡ này đến mặt đỡ đối diện theo phương vuông góc với lát cắt. 90° cho mặt cắt đứng.","Slide between the two supporting planes along the normal. Set 90° for a vertical cut.")}</small>
      <div className="geRow">
        <button type="button" onClick={()=>update({tilt:90,azimuth:0,position:.5})}>{t("Cắt đứng","Vertical cut")}</button>
        <button type="button" onClick={()=>update({...spec,position:bisectSection(model,tilt,azimuth)})}>{t("Chia đôi thể tích","Halve volume")}</button>
      </div>
    </>}
    {model.round&&<small>{t("Mỗi lát ngang là một đĩa tròn. Cộng các phần đĩa nằm về một phía để tính thể tích. Số đo nghiêng dùng tích phân số.","Horizontal disks contribute circular segments. Oblique measurements use numerical integration.")}</small>}
    {!cut?<p role="alert">{t("Chọn ba đỉnh phân biệt, không thẳng hàng.","Choose three distinct noncollinear vertices.")}</p>:<>
      <strong>{t("Nhìn vuông góc với mặt cắt","True shape of the section")}</strong>
      <svg className="proofDiagram" viewBox="0 0 304 240" role="img" aria-label={t("Thiết diện nhìn thẳng, tô tam giác đang xét","Section seen face on with the selected triangle highlighted")}>
        {n>2&&<polygon points={xy.map((_,i)=>point(i)).join(" ")} fill="var(--accent)" fillOpacity=".12" stroke="currentColor" strokeWidth="1.7"/>}
        {!model.round&&n>2&&<polygon points={"152,120 "+point(active)+" "+point((active+1)%n)} fill="#db832c" fillOpacity=".48" stroke="currentColor" strokeDasharray="4 3"/>}
        {(!model.round||n===2)&&n>1&&<line x1={xy[active]!.x} y1={xy[active]!.y} x2={xy[(active+1)%n]!.x} y2={xy[(active+1)%n]!.y} stroke="#cf6522" strokeWidth="4"/>}
        <circle cx="152" cy="120" r="3" fill="currentColor"/>
        {readable&&xy.map((p,i)=><text key={i} x={152+(p.x-152)*1.13} y={125+(p.y-120)*1.13} textAnchor="middle" fontSize="13" fill="currentColor">{i+1}</text>)}
      </svg>
      {n>=3&&(cut.fraction===0||cut.fraction===1)&&<small>{t("Mặt phẳng trùng một mặt ngoài. Khối chưa tách thành hai phần có thể tích dương.","This plane coincides with an outer face. It does not split the volume.")}</small>}
      {n<3?<p>{n===1?t("Chạm tại một điểm.","Touches one point."):t("Chạm theo một đoạn dài ","Touches a segment of length ")+f(edge!.length)+" cm"}</p>:model.round?null:<>
        <div className="geRow">
          <button type="button" onClick={()=>select((active+n-1)%n)}>← {t("Cạnh trước","Previous edge")}</button>
          <strong>{active+1} / {n}</strong>
          <button type="button" onClick={()=>select((active+1)%n)}>{t("Cạnh tiếp","Next edge")} →</button>
        </div>
        <p>{t("Cạnh tô đậm","Highlighted edge")} ≈ {f(edge!.length)} cm · {t("Tam giác tô màu","Shaded triangle")} ≈ {f(edge!.triangle)} cm²</p>
        <p>{t("Mặt cắt của khối lồi cũng lồi. Nối tâm trung bình các đỉnh với từng đỉnh, ta chia kín hình thành các tam giác không chồng phần trong. Cộng các diện tích đáy × cao / 2 để được diện tích lát cắt.",
          "A convex solid has convex sections. Joining the vertex average to every vertex tiles the section with nonoverlapping triangles. Sum base × altitude / 2 over them.")}</p>
      </>}
      <dl aria-live="polite">
        <div><dt>{t("Diện tích","Area")}</dt><dd>≈ {f(cut.area)} cm²</dd></div>
        {n>=3&&<div><dt>{t("Chu vi","Perimeter")}</dt><dd>≈ {f(cut.perimeter)} cm</dd></div>}
        <div><dt>{t("Phần 1","Part 1")} · {f(100*cut.fraction)}%</dt><dd>≈ {f(cut.below)} cm³</dd></div>
        <div><dt>{t("Phần 2","Part 2")}</dt><dd>≈ {f(100*(1-cut.fraction))}% · {f(cut.above)} cm³</dd></div>
      </dl>
      <small>{t("Phần 1 nằm phía đầu hành trình trượt, nơi tích vô hướng với pháp tuyến nhỏ hơn hoặc bằng mức cắt.","Part 1 lies on the starting side, where the dot product with the normal is at most the cutting level.")}</small>
    </>}
  </div>;
}
