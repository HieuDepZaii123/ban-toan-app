import { useState } from "react";
import { fraction, fillTarget } from "./fill.ts";
import "./workbench.css";

const colors=["#a9cdda","#ffc783","#6eefd2"];
const x=(t:number)=>44+260*t, y=(t:number)=>172-148*t;
const lines=colors.map((_,i)=>Array.from({length:101},(_,j)=>x(j/100)+","+y(fraction(i,j/100))).join(" "));

export function FillGauge({vi,k,level,onApply}:{vi:boolean;k:number;level:number;onApply:(v:number)=>void}){
  const [goal,setGoal]=useState(50);
  const tr=(a:string,b:string)=>vi?a:b;
  const names=vi?["Trụ","Nón","Cầu"]:["Cylinder","Cone","Sphere"];
  const {exactLevel,level:best}=fillTarget(k,goal/100);
  const pct=(f:number)=>(f*100).toLocaleString(vi?"vi-VN":"en-US",{maximumFractionDigits:3})+"%";
  const t=level/100, current=fraction(k,t);
  return <section className="wbGauge" aria-label={tr("Thí nghiệm mực nước","Water level experiment")}>
    <h3>{tr("Nửa chiều cao có phải nửa bình?","Half the height, half the volume?")}</h3>
    <p>{tr("Tính từ đáy lên, đỉnh nón ở trên. Mỗi bình được so với dung tích riêng của nó.","Measure up from the base with the cone tip at the top. Each vessel is compared with its own capacity.")}</p>
    <div className="wbFillGrid">
      <div className="wbGraph">
        <div className="wbKey">{tr("Thể tích đã chứa (%)","Volume filled (%)")} ↑</div>
        <svg viewBox="0 0 330 207" role="img" aria-label={names[k]+" · "+pct(t)+" → "+pct(current)}>
          {[0,.5,1].map(f=><g key={f} fill="#d1e6e8" textAnchor="middle">
            <path d={`M44 ${y(f)}h260 M${x(f)} 24v148`} stroke="#587981"/>
            <text x={x(f)} y="195">{100*f}</text><text x="20" y={y(f)+5}>{100*f}</text>
          </g>)}
          {lines.map((line,i)=><polyline key={i} points={line} fill="none" stroke={colors[i]} strokeWidth={k===i?3.5:1.6} strokeDasharray={i===k?undefined:i===0?"4 4":"7 3"}/>)}
          <path d={`M44 ${y(goal/100)}H${x(exactLevel)}V172`} stroke="#fff" fill="none" strokeDasharray="3 4"/>
          <circle cx={x(exactLevel)} cy={y(goal/100)} r="7" stroke="white" strokeWidth="2" fill="none"/>
          <path d={`M${x(t)} 172V${y(current)}`} stroke={colors[k]} strokeWidth="2"/>
          <circle cx={x(t)} cy={y(current)} r="5" fill={colors[k]}/>
        </svg>
        <div className="wbKey">{tr("Chiều cao (%)","Height (%)")} →</div>
        <div className="wbKey">{names.map((name,i)=><span style={{color:colors[i]}} key={i}>{i===k?"● ":""}{name} ≈ {pct(fraction(i,t))}</span>)}</div>
      </div>
      <div>
        <strong>{names[k]} · {pct(t)} → ≈ {pct(current)}</strong>
        <label>{tr("Muốn chứa","Target volume")} · {goal}%
          <input type="range" min="0" max="100" value={goal} onChange={e=>setGoal(+e.target.value)}/>
        </label>
        <p aria-live="polite">{tr("Vòng trắng đánh dấu độ cao cần đạt","White ring at the required height")} ≈ {pct(exactLevel)}. {tr("Với bước 1%, mức cho thể tích gần nhất là","With a 1% height step, the closest volume occurs at")} {best}% (≈ {pct(fraction(k,best/100))}).</p>
        <div className="wbButtons">
          <button onClick={()=>onApply(best)}>{tr("Đặt mặt cắt ở","Set slice to")} {best}%</button>
          <button onClick={()=>onApply(50)}>{tr("So ở nửa chiều cao","Compare at half height")}</button>
        </div>
      </div>
    </div>
    <details><summary>{tr("Từ thiết diện đến thể tích","From slices to volume")}</summary>
      <p>{tr("Gọi t là tỉ lệ chiều cao từ đáy, 0 ≤ t ≤ 1. Trụ có tiết diện không đổi nên phần thể tích là t. Nón nhỏ phía trên đồng dạng với nón lớn theo tỉ số 1 − t, nên phần dưới chiếm 1 − (1 − t)³.",
        "Let t be the height fraction from the bottom, 0 ≤ t ≤ 1. A cylinder has constant cross section, giving fraction t. The smaller cone above the cut has scale 1 − t, so the fraction below is 1 − (1 − t)³.")}</p>
      <p>{tr("Cầu bán kính r có tiết diện ở độ cao z tính từ đáy với diện tích π(2rz − z²). Tích phân từ 0 đến 2rt rồi chia cho 4πr³/3 cho t²(3 − 2t). Cả ba tỉ lệ đều tăng nghiêm ngặt nên mỗi dung tích đích có đúng một mực nước.",
        "In a sphere of radius r the cross section at height z from the bottom has area π(2rz − z²). Integrate from 0 to 2rt and divide by 4πr³/3 to get t²(3 − 2t). All three fractions increase strictly, so each target has exactly one level.")}</p>
    </details>
  </section>;
}
