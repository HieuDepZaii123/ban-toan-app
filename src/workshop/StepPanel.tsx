import {useState} from "react";
import {baseNames,operations,limit,type Shape} from "./buildSteps.ts";
import "./stepPanel.css";

export function StepPanel({rows,shapes,change,vi}:{
  rows:number[][]; shapes:(Shape|null)[]; change:(rows:number[][])=>void; vi:boolean
}) {
  const [op,setOp]=useState(0);
  const [ids,setIds]=useState([0,1,2,0]);
  const t=(a:string,b:string)=>vi?a:b;
  const names=[...baseNames,...rows.map((_,i)=>"P"+(i+1))];
  const labels=[
    ["A","B"],["A","B"],[t("Tâm","Center"),t("Qua","Through")],
    [t("Điểm","Point"),"d₁","d₂"],[t("Điểm","Point"),t("Tâm","Center")],
    ["d₁","d₂","e₁","e₂"]
  ][op]!;
  const available=(i:number)=>i<baseNames.length || !!shapes[i-baseNames.length]?.point;
  const refs=labels.map((_,i)=>available(ids[i]!)?ids[i]!:0);
  const full=rows.length>=limit;
  return <section className="stepPanel">
    <h3>{t("Dựng từng bước","Step-by-step construction")}</h3>
    <p>{t("Chọn điểm trên hình hoặc điểm P đã dựng. Kéo A, B, C để thử.","Use existing points or constructed points P. Drag A, B or C to experiment.")}</p>
    <select aria-label={t("Phép dựng","Construction")} value={op} onChange={e=>setOp(+e.target.value)}>
      {operations.map((item,i)=><option key={i} value={i}>{item[vi?0:1]}</option>)}
    </select>
    {op===3 && <small>{t("Hai điểm d₁ và d₂ xác định đường chiếu.","Points d₁ and d₂ define the target line.")}</small>}
    {op===5 && <small>{t("Chọn hai điểm cho mỗi đường d và e.","Choose two points on each line d and e.")}</small>}
    <div className="stepChoices">
      {labels.map((label,i)=><label key={i}>{op<2?t("Điểm ","Point ")+(i+1):label}
        <select value={refs[i]} onChange={e=>setIds(ids.map((n,k)=>k===i?+e.target.value:n))}>
          {names.map((name,k)=>available(k)&&<option key={k} value={k}>{name}</option>)}
        </select>
      </label>)}
    </div>
    <div className="read-switch">
      <button type="button" disabled={full} onClick={()=>change([...rows,[op,...refs]])}>{t("+ Dựng","+ Add")} · {rows.length}/{limit}</button>
      <button type="button" disabled={!rows.length} onClick={()=>change(rows.slice(0,-1))}>{t("Hoàn tác","Undo")}</button>
      {!rows.length && <button type="button" onClick={()=>change([[0,1,2],[1,0,9],[2,9,1]])}>{t("Mẫu trung tuyến","Median example")}</button>}
    </div>
    <ol aria-live="polite">
      {rows.map(([kind,...args],i)=>{
        const p=shapes[i]?.point;
        return <li key={i}>
          {p && <strong>P{i+1} = </strong>}{operations[kind!]![vi?0:1]} ({args.map(id=>names[id]).join(", ")})
          {!shapes[i] && <b> · {t("Không xác định. Đổi vị trí đỉnh hoặc hoàn tác và chọn lại điểm.","Undefined. Move a vertex or undo and reselect points.")}</b>}
          {p && (p.x< -48||p.x>688||p.y< -12||p.y>540) && <b> · {t("Ngoài khung","Outside view")}</b>}
        </li>
      })}
    </ol>
  </section>
}
