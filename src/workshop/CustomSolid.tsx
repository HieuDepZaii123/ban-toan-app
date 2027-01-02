import {SolidSteps} from "./SolidSteps.tsx";
import { useMemo,useRef,useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton } from "./FigureStudy.tsx";
import { readPlaneDraft } from "./planeDraft.ts";
import { regionsOf } from "./freePath.ts";
import { buildSolid,initial,roundKind,type Kind,type Model,type Settings,type Vertex } from "./customSolidMath.ts";
import "./customSolid.css";
import { SectionView } from "./SectionView.tsx";
import { section,type PlaneSpec } from "./planeSection.ts";
import { ThirdProof } from "./ThirdProof.tsx";
import { VolumeProof } from "./VisualProof.tsx";
import { SliceLab } from "./SliceLab.tsx";
import { cutAt } from "./solidSlice.ts";

const kinds=[
  ["pyramid","Hình chóp","Pyramid"],["cone","Hình nón","Cone"],["box","Hình hộp","Box"],
  ["prism","Lăng trụ","Prism"],["cylinder","Hình trụ","Cylinder"],["frustum","Nón cụt","Conical frustum"],
] as const;

function boardBases(){
  const d=readPlaneDraft();
  if(!d) return [];
  return regionsOf(d.points,d.outlines,d.scale).flatMap(r=>
    !r.metrics.issue && r.metrics.convex && r.vertices.length<=128?
      [{label:r.names.join(" · "),points:r.vertices.map(v=>({name:v.name,x:v.x/d.scale,y:-v.y/d.scale}))}]:[]);
}

function Viewport({model,vi}:{model:Model;vi:boolean}) {
  const [orbit,setOrbit]=useState<[number,number]>([-.56,.46]);
  const [cut,showCut]=useState(false);
  const [angled,tilt]=useState(false);
  const [choice,savePlane]=useState<PlaneSpec>({tilt:35,azimuth:25,position:.5});
  const spec=useMemo(()=>choice.through&&(model.round||choice.through.some(i=>i>=model.vertices.length))
    ?{tilt:choice.tilt,azimuth:choice.azimuth,position:choice.position}:choice,[choice,model]);
  const inclined=useMemo(()=>cut&&angled?section(model,spec):null,[model,cut,angled,spec]);
  const [fraction,setFraction]=useState(.5);
  const [guides,toggle]=useState(true);
  const drag=useRef<{x:number;y:number}|null>(null);
  const [yaw,pitch]=orbit;
  const rotate=(x:number,y:number)=>setOrbit(([a,b])=>[a+x,Math.max(-1.57,Math.min(1.57,b+y))]);
  const {vertices,faces,m,round,pointed,dx,dy,h}=model;
  const r=Math.max(...vertices.map(p=>Math.hypot(p.x-dx/2,p.y-dy/2,p.z-h/2)));
  const project=({x,y,z}:Vertex)=>{
    const a=x-dx/2,b=y-dy/2;
    const u=a*Math.cos(yaw)-b*Math.sin(yaw),v=a*Math.sin(yaw)+b*Math.cos(yaw);
    return {x:240+u*149/r,y:175+(v*Math.sin(pitch)-(z-h/2)*Math.cos(pitch))*149/r};
  };
  const pts=vertices.map(project);
  const visible=faces.map(face=>face.reduce((s,i,k)=>{
    const a=pts[i]!,b=pts[face[(k+1)%face.length]!]!;
    return s+a.x*b.y-b.x*a.y;
  },0)>0);
  const edges=new Map<string,{a:number;b:number;front:number}>();
  faces.forEach((face,f)=>face.forEach((a,i)=>{
    const b=face[(i+1)%face.length]!,key=[Math.min(a,b),Math.max(a,b)].join(",");
    const edge=edges.get(key)??{a,b,front:0};
    if(visible[f])edge.front++;
    edges.set(key,edge);
  }));
  const foot=project({x:dx,y:dy,z:0}),tip=project({x:dx,y:dy,z:h});
  const pair=(i:number)=>pts[i]!.x+","+pts[i]!.y;
  return <div className="csStage">
    <svg viewBox="0 0 480 350" role="img" aria-label={vi?"Mô hình khối tùy chọn":"Custom solid model"}
      onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture?.(e.pointerId)}}
      onPointerMove={e=>{if(drag.current){rotate((e.clientX-drag.current.x)*.012,(e.clientY-drag.current.y)*.012);drag.current={x:e.clientX,y:e.clientY}}}}
      onLostPointerCapture={()=>drag.current=null} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
      {faces.map((face,i)=>{
        if(!visible[i])return null;
        const light=.35+.19*Math.cos(yaw+2*Math.PI*(i-(pointed?1:2)+.5)/m);
        return <polygon key={i} points={face.map(pair).join(" ")} fill="var(--accent)" stroke={round?"var(--accent)":"none"}
          opacity={i===0 || (!pointed && i===1) ? 0.2 : light}/>;
      })}
      {[...edges.values()].map(({a,b,front},i)=>{
        if(round && (a<m)!==(b<m) && front!==1)return null;
        if(!guides && !front)return null;
        return <line key={i} x1={pts[a]!.x} y1={pts[a]!.y} x2={pts[b]!.x} y2={pts[b]!.y}
          stroke="var(--accent)" strokeWidth={front?2:1.3} opacity={front?1:.52} strokeDasharray={front?undefined:"5 4"}/>;
      })}
      {cut && (!angled||inclined) && <polygon data-section={angled?"angled":"parallel"} points={(inclined?.ring??cutAt(model,fraction).ring).map(p=>{
        const q=project(p);
        return q.x+","+q.y;
      }).join(" ")} fill="#e89135" fillOpacity=".55" stroke="#ac4914" strokeWidth="2.5"/>}
      {cut&&angled&&spec.through?.map((id,k)=>pts[id]&&<circle key={k} cx={pts[id]!.x} cy={pts[id]!.y} r="6" fill="#dc7626" stroke="currentColor"/>)}
      {guides&&angled&&cut&&!pointed&&!round&&m<=10&&pts.slice(m).map((p,i)=>
        <text key={i} x={p.x} y={p.y-8} fill="currentColor" fontSize="14" textAnchor="middle">{vertices[i]!.name??String.fromCharCode(65+i)}′</text>)}
      {guides && <g fontSize="14" fontWeight="bold" fill="currentColor" textAnchor="middle">
        <line x1={foot.x} y1={foot.y} x2={tip.x} y2={tip.y} stroke="#c66b19" strokeDasharray="6 4" strokeWidth="2.5"/>
        <circle cx={foot.x} cy={foot.y} r="3" fill="#c66b19"/>
        <text x={tip.x+12} y={(foot.y+tip.y)/2}>h</text>
        {pointed && <text x={tip.x} y={tip.y-8}>S</text>}
        {!round && m<=10 && pts.slice(0,m).map((p,i)=><text key={i} x={p.x} y={p.y+16}>{vertices[i]!.name??String.fromCharCode(65+i)}</text>)}
      </g>}
    </svg>
    <div className="read-switch">
      <button type="button" aria-label={vi?"Xoay trái":"Rotate left"} onClick={()=>rotate(-.35,0)}>↶</button>
      <button type="button" aria-label={vi?"Xoay phải":"Rotate right"} onClick={()=>rotate(.35,0)}>↷</button>
      <button type="button" onClick={()=>setOrbit([0,Math.PI/2])}>{vi?"Nhìn từ trên":"Top"}</button>
      <button type="button" onClick={()=>setOrbit([-.56,.46])}>{vi?"Góc 3D":"3D view"}</button>
      <button type="button" aria-pressed={cut} onClick={()=>showCut(!cut)}>{vi?"Cắt khối":"Slice solid"}</button>
      <button type="button" aria-pressed={guides} onClick={()=>toggle(!guides)}>{vi?"Nét phụ":"Guides"}</button>
    </div>
    {cut&&<div className="read-switch">
      <button type="button" aria-pressed={!angled} onClick={()=>tilt(false)}>{vi?"Song song đáy":"Parallel to base"}</button>
      <button type="button" aria-pressed={angled} onClick={()=>tilt(true)}>{vi?"Cắt tùy ý":"Free section"}</button>
    </div>}
    {cut&&angled&&<SectionView model={model} vi={vi} spec={spec} update={savePlane} cut={inclined}/>}
    {cut&&!angled&&<SliceLab key={JSON.stringify(model.vertices)} model={model} vi={vi} t={fraction} set={setFraction}/>}
  </div>;
}

type Field=Exclude<keyof Settings,"kind"|"outline">;
export default function CustomSolid(){
  const vi=useLang()==="vi",t=(vn:string,en:string)=>vi?vn:en;
  const [reset,resetView]=useState(0);
  const [kind,setKind]=useState<Kind>("pyramid");
  const [drafts,save]=useState<Partial<Record<Kind,Record<Field,string>>>>({});
  const [bases,load]=useState(boardBases);
  const [selected,pick]=useState(-1);
  const [missing,setMissing]=useState(false);
  const regular=kind==="prism" || kind==="pyramid",round=roundKind(kind);
  const outline=regular?bases[selected]?.points:undefined;
  const values=drafts[kind]??{a:round?"3":"6",b:round?"2":"4",h:"5",n:kind==="prism"?"5":"4",dx:"0",dy:"0"};
  const fields:[Field,string][]=[];
  if(regular && !outline)fields.push(["n",t("Số cạnh đáy","Base sides")]);
  const rect=kind==="box" || (kind==="pyramid" && Number(values.n)===4);
  if(!outline)fields.push(["a",round?t("Bán kính đáy","Base radius"):rect?t("Chiều dài","Length"):t("Cạnh đáy","Base edge")]);
  if(!outline && (rect || kind==="frustum"))fields.push(["b",rect?t("Chiều rộng","Width"):t("Bán kính trên","Top radius")]);
  fields.push(["h",t("Chiều cao","Height")]);
  if(!round) fields.push(["dx",t("Lệch theo x","Offset x")],["dy",t("Lệch theo y","Offset y")]);
  const settings:Settings={...initial,kind,outline};
  for(const [key] of fields) settings[key]=values[key]===""?NaN:Number(values[key]);
  const model=buildSolid(settings);
  const fmt=(v:number)=>v.toLocaleString(vi?"vi-VN":"en",{maximumSignificantDigits:6});
  const label=kinds.find(k=>k[0]===kind)!;
  const formula=kind==="frustum"?"πh(R² + Rr + r²)/3":model?.pointed?"Bh/3":"Bh";
  const validTitle=t(label[1],label[2]);
  return <section className="customSolid">
    <h2>{t("Dựng khối tùy chọn","Custom solids")}</h2>
    <div className="read-switch">{kinds.map(([id,v,e])=><button key={id} type="button" aria-pressed={kind===id}
      onClick={()=>{setKind(id);setMissing(false)}}>{t(v,e)}</button>)}</div>
    <div className="csGrid">
      <div className="csControls">
        <strong>{t("Kích thước (cm)","Dimensions (cm)")}</strong>
        {regular && <>
          <label>{t("Mặt đáy","Base shape")}<select value={selected} onChange={e=>pick(Number(e.target.value))}>
            <option value="-1">{rect?t("Chữ nhật","Rectangle"):t("Đa giác đều","Regular polygon")}</option>
            {bases.map((v,i)=><option key={i} value={i}>{v.label}</option>)}
          </select></label>
          <button type="button" onClick={()=>{
            const list=boardBases();
            setMissing(!list.length);
            if(list.length){load(list);pick(0)}
          }}>{t("Lấy đáy từ bảng 2D","Load base from 2D board")}</button>
          {missing && <strong role="status">{t("Chưa có đáy phù hợp trên bảng 2D.","No suitable base on the 2D board.")}</strong>}
          <small>{t("Khép đa giác lồi trên bảng 2D trước khi lấy đáy. 1 ô = 1 cm, tối đa 128 đỉnh.",
            "Close a convex polygon on the 2D board first. One grid unit = 1 cm, up to 128 vertices.")}</small>
        </>}
        {fields.map(([key,name])=>{
          const offset=key==="dx" || key==="dy",min=offset?-10:key==="n"?3:.1,max=key==="n"?12:offset?10:20;
          const change=(v:string)=>save({...drafts,[kind]:{...values,[key]:v}});
          return <div key={key} className="csField">
            <label>{name}<input type="number" min={offset?-1000:key==="n"?3:0} max={key==="n"?12:1000} step={key==="n"?1:"any"}
              value={values[key]} onChange={e=>change(e.target.value)}/></label>
            <input type="range" aria-label={t("Điều chỉnh ","Adjust ")+name} min={min} max={max} step={key==="n"?1:.1}
              value={values[key]||min} onChange={e=>change(e.target.value)}/>
          </div>;
        })}
        <button type="button" onClick={()=>{save({...drafts,[kind]:undefined});pick(-1);resetView(reset+1)}}>{t("Đặt lại khối","Reset solid")}</button>
      </div>
      <div>
        {model?<><Viewport key={reset} model={model} vi={vi}/>
          <p>{t("Kéo hình để xoay. Nét cam chỉ chiều cao vuông góc với đáy.","Drag to rotate. Orange marks the perpendicular height.")}</p>
          <dl aria-live="polite">{[
            [t("Diện tích đáy B","Base area B"),fmt(model.area)+" cm²"],
            [t("Thể tích","Volume"),fmt(model.volume)+" cm³"],
            [t("Diện tích xung quanh","Lateral area"),fmt(model.lateral)+" cm²"],
            [t("Diện tích toàn phần","Total surface area"),fmt(model.surface)+" cm²"],
          ].map(([name,v])=><div key={name}><dt>{name}</dt><dd>≈ {v}</dd></div>)}</dl>
          <p><b>V = {formula}</b> · {round?t("Đường sinh","Slant height")+" ≈ "+fmt(model.slant)+" cm":
            model.vertices.length+t(" đỉnh · "," vertices · ")+model.m*(model.pointed?2:3)+t(" cạnh · "," edges · ")+model.faces.length+t(" mặt"," faces")}</p>
          {!round && <p>{t("Độ lệch tính từ trung bình tọa độ các đỉnh đáy. Giữ nguyên đáy và chiều cao thì thay đổi độ lệch không làm đổi thể tích.",
            "Offsets start at the mean of the base vertices. With base and height fixed, shifting the top preserves volume.")}</p>}
          <SolidSteps key={kind} model={model} settings={settings} vi={vi}/>
          {model.pointed&&<ThirdProof vi={vi}/>}
          <VolumeProof model={model} vi={vi}/>
          <StudyButton data={{title:validTitle,given:"B ≈ "+fmt(model.area)+" cm², h = "+settings.h+" cm"+(kind==="frustum"?", r = "+settings.b+" cm":""),
            tasks:[["V (cm³)",model.volume,"V = "+formula]]}}/>
        </>:<p role="alert">{t("Nhập kích thước dương đến 1000 cm, độ lệch từ −1000 đến 1000 cm và số cạnh nguyên từ 3 đến 12.",
          "Enter positive dimensions up to 1000 cm, offsets from −1000 to 1000 cm and an integer side count from 3 to 12.")}</p>}
      </div>
    </div>
  </section>;
}
