import { useState } from "react";
import type { NamedPoint } from "./planeDraft.ts";
import type { Direction } from "./direction.ts";
import type { LockedPair } from "./lockedDistance.ts";
import "./explore.css";

type Props = {
  points:NamedPoint[]; free:NamedPoint[]; vi:boolean; scale:number;
  lock:LockedPair|null; rule:Direction|null; apply:(rule:Direction|null)=>void;
  trace:string; track:(name:string)=>void; count:number;
};

export function ExploreDrag({points,free,vi,scale,lock,rule,apply,trace,track,count}:Props){
  const t=(v:string,e:string)=>vi?v:e;
  const [names,choose]=useState<string[]>([]);
  const [degrees,setDegrees]=useState(60);
  const [fixed,fix]=useState(false);
  const [separate,setSeparate]=useState(false);
  const [side,flip]=useState(1);
  const ids=free.map(p=>p.name);
  const order=rule?[...new Set([rule.a,rule.b,rule.c,rule.d,...ids])]:[...new Set([...names.filter(n=>ids.includes(n)),...ids])];
  const four=rule?rule.a!==rule.c:separate && ids.length>=4;
  const byName=(n:string|undefined)=>free.find(p=>p.name===n);
  const a=byName(rule?.a??order[0]), b=byName(rule?.b??order[1]);
  const c=byName(rule?.c??order[four?2:0]), d=byName(rule?.d??order[four?3:2]);
  const select=(i:number,label:string)=><label>{label}
    <select disabled={!!rule} value={order[i]} onChange={e=>{
      const next=order.slice(),j=next.indexOf(e.target.value);
      next[j]=order[i]!; next[i]=e.target.value; choose(next);
    }}>{ids.map(id=><option key={id}>{id}</option>)}</select></label>;
  const p=byName(order[2]),q=byName(order[3]);
  const parallel=a&&b&&p&&q&&(b.x-a.x)*(q.x-p.x)+(b.y-a.y)*(q.y-p.y)<0?180:0;
  const length=c&&d?Math.hypot(d.x-c.x,d.y-c.y):0;
  const clash=!!(lock && d && [lock.a,lock.b].includes(d.name));
  const deg=rule?.degrees??side*degrees;
  return <div className="geoExplore">
    {a&&b&&c&&d&&<details open={rule?true:undefined}>
      <summary>{t("Góc và hướng","Angles and directions")} · {a.name}{b.name} → {c.name}{d.name}{rule?" · "+rule.degrees+"°":""}</summary>
      <div className="read-switch">
        <button type="button" disabled={!!rule} aria-pressed={!four} onClick={()=>setSeparate(false)}>{t("Chung đỉnh","Shared vertex")}</button>
        <button type="button" disabled={!!rule||ids.length<4} aria-pressed={four} onClick={()=>{setSeparate(true);setDegrees(parallel)}}>{t("Hai đoạn riêng","Separate segments")}</button>
      </div>
      <div className="geRow">
        {select(0,t("Gốc","Start"))}{select(1,t("Mốc","Reference"))}
        {four&&select(2,t("Chân","Pivot"))}{select(four?3:2,t("Điểm theo","Follower"))}
      </div>
      <div className="read-switch">
        {[0,30,45,60,90,120,180].map(v=><button type="button" key={v} disabled={!!rule} aria-pressed={Math.abs(deg)===v}
          onClick={()=>setDegrees(v)}>{four&&v===180?t("Song song · 180°","Parallel · 180°"):v===0?(four?t("Song song · 0°","Parallel · 0°"):t("Cùng hướng","Same direction")):v===90?t("Vuông góc · 90°","Perpendicular · 90°"):v+"°"}</button>)}
      </div>
      <div className="geRow">
        <label>{t("Góc","Angle")} {deg}° <input type="range" disabled={!!rule} min="0" max="180" value={Math.abs(deg)} onChange={e=>setDegrees(+e.target.value)}/></label>
        <button type="button" disabled={!!rule} onClick={()=>Math.abs(deg)%180===0?setDegrees(180-degrees):flip(-side)}>{t("Đổi phía","Flip side")}</button>
        <label><input type="checkbox" disabled={!!rule} checked={rule?rule.length!==null:fixed} onChange={e=>fix(e.target.checked)}/>{t("Giữ độ dài","Fix length")} {c.name}{d.name}</label>
      </div>
      <p>{rule?t("Đoạn cam","Orange segment"):t("Đoạn theo","Follower segment")} {c.name}{d.name} ≈ {(length/scale).toFixed(2)} {t("ô","units")}. {t("Kéo "+b.name+" để xoay hướng. ","Drag "+b.name+" to rotate. ")}
        {(rule?rule.length===null:!fixed)&&t("Kéo "+d.name+" dọc tia để đổi độ dài.","Drag "+d.name+" along the ray to resize.")}
        {four&&Math.abs(deg)%180===0&&t(" Hai đường có thể trùng nhau."," The lines can coincide.")}</p>
      {clash&&<p>{t("Mở khóa độ dài cũ trước khi dùng điểm theo này.","Unlock the existing distance before using this follower.")}</p>}
      {rule&&<small>{t("Hướng được lưu cùng bản dựng.","Direction is saved with the figure.")}</small>}
      <button type="button" className="geAction" disabled={!rule&&(clash||length<1e-8||Math.hypot(a.x-b.x,a.y-b.y)<1e-8)}
        onClick={()=>apply(rule?null:{a:a.name,b:b.name,c:c.name,d:d.name,degrees:deg,length:fixed?length:null})}>
        {rule?t("Thả hướng","Release direction"):t("Áp dụng hướng","Apply direction")}</button>
    </details>}
    <div className="geRow">
      <label>{t("Vẽ quỹ tích","Trace motion")}
        <select value={trace} onChange={e=>track(e.target.value)}>
          <option value="">{t("Tắt","Off")}</option>
          {points.map(p=><option key={p.name}>{p.name}</option>)}
        </select>
      </label>
      {trace&&<><small>{count}/600 {t("mẫu","samples")}</small>
        <button type="button" onClick={()=>track(trace)}>{t("Xóa vệt","Clear trail")}</button></>}
    </div>
    <small>{t("Thử khóa AB rồi vẽ vệt B khi kéo B quanh A. Vệt chỉ ghi các vị trí đã đi qua.","Lock AB and trace B as you drag it around A. The dots record sampled positions only.")}</small>
  </div>;
}
