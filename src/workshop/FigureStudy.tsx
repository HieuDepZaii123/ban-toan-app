import {Activity, lazy, Suspense, createContext, useId, useLayoutEffect, useContext, useRef, useState, type ReactNode} from "react";
import {useLang} from "../ui/useLang.ts";
import {FigureProof} from "./FigureProof.tsx";
import type {Pt} from "./plane.ts";

import type {PinnedBoard} from "./FreeFigure.tsx";
const BoardProof=lazy(()=>import("./FreeFigure.tsx").then(m=>({default:m.BoardProof})));
export type Study = {
  board?:PinnedBoard;
  title: string;
  given: string;
  tasks: [string, number, string][];
  // A bilingual pin keeps the Vietnamese problem as its stable identity.
  // Even a frozen pin can switch captions without replacing the student’s answer.
  en?: { title:string; given:string; labels:string[] };
  base?: {area:number; round:boolean; vertices?:Pt[]};
};
const Tool = createContext("");
type Link = {id:string; tool:string; data:Study|null; connected:boolean; frozen:boolean};
const Pin = createContext<null | {
  active:string|undefined; tool:string|undefined; frozen:boolean;
  save:(id:string,data:Study,tool:string)=>void;
  set:React.Dispatch<React.SetStateAction<Link|null>>;
}>(null);

// Only the source of the active pin stays mounted in the background.
export function StudySurface({id,visible,children}:{id:string;visible:boolean;children:ReactNode}) {
  const pinned=useContext(Pin)?.tool===id;
  return <Tool.Provider value={id}>
    <Activity mode={visible||pinned?"visible":"hidden"}>
      <div className="workshopSurface" hidden={!visible} style={visible?undefined:{display:"none"}}>
        {children}
      </div>
    </Activity>
  </Tool.Provider>;
}

export function StudyButton({data,onPin}: {data: Study | null;onPin?:()=>void}) {
  const pin=useContext(Pin);
  const tool=useContext(Tool);
  const id=useId();
  const set=pin?.set;
  const active=pin?.active===id;
  const vi=useLang()==="vi";
  const valid=data?.tasks.length && data.tasks.every(t=>Number.isFinite(t[1])) ? data:null;
  // Tools can reconstruct their study objects on each render.
  useLayoutEffect(()=>{
    if(active) set?.(old=>old?.id!==id || old.frozen ||
      (old.connected && JSON.stringify(old.data)===JSON.stringify(valid))
      ?old:{...old,connected:true,data:valid});
  },[active,id,set,valid,pin?.frozen]);
  // React Activity disconnects effects while a tool is hidden.
  useLayoutEffect(()=>()=>set?.(old=>old?.id===id?{...old,connected:false}:old),[id,set]);
  if(!pin || !valid)return null;
  return <button type="button" className="studyPin" aria-pressed={active} onClick={()=>{onPin?.();pin.save(id,valid,tool)}}>
    {vi?"Ghim hình để luyện":"Pin for practice"} · {vi?valid.title:valid.en?.title??valid.title}
  </button>;
}
export function StudyDesk({children}:{children:ReactNode}) {
  const [link,set]=useState<Link|null>(null);
  const study=link?.data;
  const region=useRef<HTMLDivElement>(null);
  const source=useRef<HTMLElement|null>(null);
  const vi=useLang()==="vi";
  function save(id:string,data:Study,tool:string) {
    source.current=document.activeElement as HTMLElement;
    set({id,data,tool,connected:true,frozen:false});
    requestAnimationFrame(()=>{region.current?.focus();region.current?.scrollIntoView?.({block:"start"})});
  }
  return <Pin.Provider value={{active:link?.id,tool:link?.tool,frozen:!!link?.frozen,set,save}}>
    {link && <div className="triangleLesson figureStudy" ref={region} tabIndex={-1}>
      <div className="read-switch">
        <strong>{vi?"Bản ghim":"Pinned figure"} {vi?study?.title:study?.en?.title??study?.title}</strong>
        {study && link.connected && <button type="button" onClick={()=>set({...link,frozen:!link.frozen})}>
          {link.frozen?(vi?"Tiếp tục cập nhật":"Resume updates"):(vi?"Giữ số liệu":"Freeze values")}
        </button>}
        <button type="button" onClick={()=>{set(null);source.current?.focus()}}>{vi?"Đóng bản ghim":"Close snapshot"}</button>
      </div>
      <small>{link.frozen?(vi?"Đang giữ nguyên số liệu.":"Values frozen."):!link.connected?
        (vi?"Nguồn đang ẩn hoặc đã đóng. Hiển thị dữ liệu gần nhất.":"Source hidden or closed. Showing last values."):
        study?(vi?"Tự cập nhật theo lựa chọn trong công cụ gốc.":"Following the selection in the source tool."):
        (vi?"Hình chưa hợp lệ. Chỉnh lại hình để tiếp tục.":"Invalid figure. Edit it to resume.")}</small>
      {study && <Exercise key={JSON.stringify([link.id,study.tasks.map(t=>t[0]),study.base?.round])} data={study}/>}
    </div>}
    {children}
  </Pin.Provider>;
}
function Preview({base,height,taper}:{base:NonNullable<Study["base"]>;height:number;taper:boolean}){
  const vi=useLang()==="vi";
  const r=Math.sqrt(base.area/Math.PI);
  const pts=base.vertices??Array.from({length:64},(_,i)=>({x:r*Math.cos(i*Math.PI/32),y:r*Math.sin(i*Math.PI/32)}));
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);
  const cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2;
  const width=Math.max(...xs)-Math.min(...xs),depth=Math.max(...ys)-Math.min(...ys);
  const tilt=height ? 0.45 : 1;
  const scale=Math.min(260/width,145/(depth*tilt+height));
  const project=(p:Pt,z:number)=>[150+(p.x-cx)*scale,90+scale*(height/2-z-(p.y-cy)*tilt)].join(",");
  const lower=pts.map(p=>project(p,0)),upper=pts.map(p=>project(taper?{x:cx,y:cy}:p,height));
  return <svg viewBox="0 0 300 180" width="100%" style={{maxHeight:180}} role="img"
    aria-label={(vi?"Bản ghim":"Pinned figure")+(height?" · h = "+height:"")}>
    <g stroke="var(--accent)" strokeWidth="1.6" fill="var(--accent)" fillOpacity=".13">
      <polygon points={lower.join(" ")}/>
      {!!height && <>
        {lower.map((p,i)=>!base.round||i%32===0?<polyline key={i} points={p+" "+upper[i]}/>:null)}
        {!taper && <polygon points={upper.join(" ")}/>}
      </>}
    </g>
  </svg>;
}
function Exercise({data}:{data:Study}) {
  const vi=useLang()==="vi";
  const [height,setHeight]=useState(3);
  const [index,choose]=useState(0);
  const translated=vi?undefined:data.en;
  const {title,given}=translated??data;
  const tasks:Study["tasks"]=data.tasks.map(([name,value,rule],i)=>[translated?.labels[i]??name,value,rule]);
  if(data.base){
    const b=data.base;
    tasks.push([b.round?"V · "+(vi?"trụ":"cylinder"):"V · "+(vi?"lăng trụ đứng":"right prism"),b.area*height,"V = S × h"],
      [b.round?"V · "+(vi?"nón":"cone"):"V · "+(vi?"chóp":"pyramid"),b.area*height/3,"V = S × h / 3"]);
  }
  return <>
    {data.base && <Preview base={data.base} height={index>=data.tasks.length?height:0} taper={index>data.tasks.length}/>}
    {data.base?.vertices && given.length>120 ? <details>
      <summary>{vi?"Xem tọa độ các đỉnh":"Show vertex coordinates"}</summary>
      <p>{given}</p>
    </details>:<p>{given}</p>}
    <div className="read-switch">
      {tasks.map(([label],i)=><button type="button" key={i} aria-pressed={index===i} onClick={()=>choose(i)}>{label}</button>)}
    </div>
    {index>=data.tasks.length && <label>{vi?"Chiều cao":"Height"} h = {height}
      <input type="range" min="1" max="20" value={height} onChange={e=>setHeight(+e.target.value)}/>
    </label>}
    <Answer key={JSON.stringify([data.given,data.title,data.tasks[index]??tasks[index],index,height])} task={tasks[index]!} given={title+" · "+given+(index>=data.tasks.length?" · h = "+height:"")}/>
    {data.board && data.board.points.length>=3 && <Suspense fallback={null}>
      <BoardProof board={data.board}/>
    </Suspense>}
    <FigureProof base={data.base} vi={vi}/>
  </>;
}
function Answer({task:[label,value,rule],given}:{task:Study["tasks"][number];given:string}) {
  const vi=useLang()==="vi";
  const [input,edit]=useState("");
  const [checked,check]=useState(false);
  const n=input.trim().replace(",",".");
  const valid=/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(n) && Number.isFinite(+n);
  const correct=valid && Math.abs(+n-value)<=0.005+Number.EPSILON*Math.abs(value);
  const prompt=given+"\n"+(vi?"Hãy hướng dẫn từng bước, nêu điều kiện áp dụng và kiểm tra kết quả khi tính ":"Guide me step by step, state assumptions and verify ")+label+".";
  return <>
    <form onSubmit={event=>{event.preventDefault();check(true)}}>
      <label>{vi?"Tính ":"Find "}{label} {vi?"(sai số tối đa 0,005)":"(tolerance 0.005)"}
        <input inputMode="decimal" value={input} onChange={e=>{edit(e.target.value);check(false)}}/>
      </label>
      <button type="submit">{vi?"Chấm bài":"Check"}</button>
    </form>
    {checked && <p role="status">{!valid?(vi?"Hãy nhập một số.":"Enter a number."):correct?(vi?"Chính xác!":"Correct!"):(vi?"Thử lại với công thức bên dưới.":"Try the formula below.")}</p>}
    <details><summary>{vi?"Công thức và đáp số":"Formula and result"}</summary>
      <p>{rule}</p><p>{label} ≈ {vi?value.toFixed(2).replace(".",","):value.toFixed(2)}</p>
    </details>
    <button type="button" onClick={()=>window.dispatchEvent(new CustomEvent("workshop:draft",{detail:prompt}))}>{vi?"Soạn câu hỏi về hình đã ghim":"Draft a question about this figure"}</button>
  </>;
}
export function polygonStudy(title:string, pts:Pt[], vi:boolean):Study|null {
  const n=pts.length;
  if(n<3 || pts.some(p=>!Number.isFinite(p.x+p.y)))return null;
  const next=(i:number)=>pts[(i+1)%n]!;
  const cross=(a:Pt,b:Pt,c:Pt)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
  const eps=1e-10;
  let twice=0,perimeter=0;
  for(let i=0;i<n;i++){
    const a=pts[i]!,b=next(i),prev=pts[(i+n-1)%n]!;
    if(Math.hypot(a.x-b.x,a.y-b.y)<eps)return null;
    if(Math.abs(cross(prev,a,b))<eps && (a.x-prev.x)*(b.x-a.x)+(a.y-prev.y)*(b.y-a.y)<0)return null;
    for(let j=i+2;j<n;j++){
      if(i===0 && j===n-1)continue;
      const c=pts[j]!,d=next(j);
      if((["x","y"] as const).some(k=>Math.max(a[k],b[k])<Math.min(c[k],d[k])-eps || Math.max(c[k],d[k])<Math.min(a[k],b[k])-eps))continue;
      const side=(v:number)=>Math.abs(v)<eps?0:Math.sign(v);
      if(side(cross(a,b,c))*side(cross(a,b,d))<=0 && side(cross(c,d,a))*side(cross(c,d,b))<=0)return null;
    }
    twice+=cross(pts[0]!,a,b);
    perimeter+=Math.hypot(b.x-a.x,b.y-a.y);
  }
  const area=Math.abs(twice)/2;
  if(area<eps)return null;
  return {title,given:(vi?"Các đỉnh theo thứ tự":"Vertices in order")+" · "+pts.map(p=>"("+p.x+"; "+p.y+")").join(" "),
    tasks:[["S",area,"S = ½ |Σ(xᵢ yᵢ₊₁ − yᵢ xᵢ₊₁)|"],["P",perimeter,"P = Σ √(Δx² + Δy²)"],[vi?"Tổng góc trong (°)":"Interior angle sum (°)",(n-2)*180,"(n − 2) × 180°"]],
    base:{area,round:false,vertices:pts}};
}
export function diskStudy(title:string,r:number):Study|null {
  if(!(r>0))return null;
  const area=Math.PI*r*r;
  return {title,given:"r = "+r,tasks:[["S",area,"S = πr²"],["C",2*Math.PI*r,"C = 2πr"]],base:{area,round:true}};
}
