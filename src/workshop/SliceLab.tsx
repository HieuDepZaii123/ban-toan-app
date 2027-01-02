import {useState} from "react";
import type {Model} from "./customSolidMath.ts";
import {cutAt,halfHeight} from "./solidSlice.ts";
import "./explore.css";

export function SliceLab({model,vi,t,set}:{model:Model;vi:boolean;t:number;set:(v:number)=>void}){
  const tr=(v:string,e:string)=>vi?v:e;
  const [guess,answer]=useState<number|null>(null);
  const [challenge,start]=useState(false);
  const [round,next]=useState(0);
  const f=(x:number)=>x.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const cut=cutAt(model,t);
  const share=100*cut.below/model.volume;
  const move=(v:number)=>{set(v);answer(null)};
  const hidden=challenge && guess===null;
  const correct=Math.round(share+1e-10);
  const explanation=model.pointed?
    tr("Phần trên đồng dạng với khối ban đầu. Nếu cắt ở t phần chiều cao tính từ đáy, phần trên chiếm (1 − t)³ thể tích.",
       "The upper solid is similar to the original. Cutting at height fraction t leaves (1 − t)³ of the volume above."):
    cut.ratio===1?tr("Các lát cắt có cùng diện tích, kể cả khi khối nghiêng. Tỉ lệ thể tích bằng tỉ lệ chiều cao.",
      "All slices have equal area, even with a slanted solid. Volume follows height."):
      tr("Bán kính thay đổi tuyến tính theo độ cao. Phần dưới là nón cụt có thể tích πz(R² + Rr + r²)/3, với r là bán kính lát cắt ở độ cao z.",
        "Radius changes linearly. Below height z the volume is πz(R² + Rr + r²)/3, where r is the section radius.");
  return <section className="geoSlice">
    <div className="geRow"><strong>{tr("Lát cắt song song đáy","Parallel section")}</strong>
      <button type="button" aria-pressed={challenge} onClick={()=>{start(!challenge);move(.5);next(0)}}>
        {challenge?tr("Khám phá tự do","Explore freely"):tr("Đoán rồi thử","Predict and test")}</button>
    </div>
    <label>{tr("Độ cao từ đáy","Height from base")} · {f(t*100)}% ≈ {f(cut.height)} cm
      <input type="range" aria-label={tr("Độ cao lát cắt","Section height")} min={0} max={100} step="any"
        disabled={challenge} value={100*t} onChange={e=>move(Number(e.target.value)/100)}/>
    </label>
    {!challenge&&<div className="geRow">
      {[.25,.5,.75].map(v=><button type="button" key={v} onClick={()=>move(v)}>{v*100}% h</button>)}
      <button type="button" onClick={()=>move(halfHeight(model))}>{tr("Chia đôi thể tích","Halve volume")}</button>
    </div>}
    {challenge&&<>
      <p>{tr("Phần dưới chiếm khoảng bao nhiêu phần trăm thể tích? Làm tròn đến số nguyên gần nhất, 0,5 làm tròn lên.",
        "What percentage of the volume is below the cut? Round to the nearest integer, halves up.")}</p>
      <div className="geRow">{[correct,(correct+23)%101,(correct+68)%101].sort((a,b)=>a-b).map(v=>
        <button type="button" key={v} disabled={!hidden} aria-pressed={guess===v} onClick={()=>answer(v)}>{v}%</button>)}</div>
      {!hidden&&<div className="geRow" role="status">{guess===correct?tr("Chính xác! ","Correct! "):tr("Đáp án là ","The answer is ")}{correct}%.
        <button type="button" onClick={()=>{move([.25,.75,.4,.6,.5][round%5]!);next(round+1)}}>{tr("Lượt tiếp","Next round")}</button></div>}
    </>}
    {!hidden&&<>
      <div className="geShare" aria-hidden="true"><span style={{width:share+"%"}}/></div>
      <dl aria-live="polite">{[
        [tr("Dưới","Below")+" · "+f(share)+"%",f(cut.below)+" cm³"],
        [tr("Trên","Above")+" · "+f(100*cut.above/model.volume)+"%",f(cut.above)+" cm³"],
        [tr("Diện tích lát cắt","Section area"),f(cut.area)+" cm²"],
        [tr("Chu vi lát cắt","Section perimeter"),f(cut.perimeter)+" cm"],
      ].map(([name,value])=><div key={name}><dt>{name}</dt><dd>≈ {value}</dd></div>)}</dl>
      <p>{explanation}</p>
    </>}
  </section>;
}
