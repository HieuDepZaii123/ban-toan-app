import {useState} from "react";
import type {Auxiliary} from "./auxiliary.ts";

export function DiameterPractice({plan,vi}:{plan:Auxiliary;vi:boolean}){
  const [index,advance]=useState(0);
  const [feedback,show]=useState<number|null>(null);
  const t=(v:string,e:string)=>vi?v:e;
  if(!plan.radius||plan.ends.length!==3)return null;
  const [x,v,y]=plan.ends.map(p=>p.name) as [string,string,string];
  const m=plan.point.name,base=x+y,angle="∠"+x+v+y;
  const questions=[
    {q:t("Nên lấy điểm nào làm tâm đường tròn đường kính ","Which point is the center of the circle with diameter ")+base+"?",
     choices:[v,t("Trung điểm ","Midpoint of ")+base,t("Trung điểm ","Midpoint of ")+x+v],answer:1,
     why:t("Tâm phải nằm trên đường kính và cách đều hai đầu.","The center lies on the diameter, equally far from both ends.")},
    {q:t("Gọi trung điểm đó là "+m+". Cần thêm điều gì để "+v+" thuộc đường tròn?",
       "Call the midpoint "+m+". What else places "+v+" on the circle?"),
     choices:[m+x+" = "+m+y,m+v+" = "+base,m+v+" = "+m+x],answer:2,
     why:t("So sánh khoảng cách từ tâm đến "+v+" với bán kính, không phải đường kính.",
       "Compare the distance from the center to "+v+" with the radius, not the diameter.")},
    {q:t("Vì sao "+angle+" bằng 90°?","Why is "+angle+" a right angle?"),
     choices:[t("Góc nội tiếp chắn nửa đường tròn","An inscribed angle subtends a semicircle"),
       t("Mọi góc nội tiếp đều vuông","Every inscribed angle is right"),
       t("Hai bán kính bằng nhau là đủ","Two equal radii suffice")],answer:0,
     why:t("Cần xét cung bị chắn bởi hai đầu đường kính.","Look at the arc cut off by the endpoints of the diameter.")}
  ];
  const current=questions[index];
  return <details className="tool-card">
    <summary>{t("Tự chứng minh góc vuông","Prove the right angle yourself")}</summary>
    {current?<div>
      <p aria-live="polite">{index+1}/3 · {current.q}</p>
      <div className="read-switch">{current.choices.map((choice,i)=>
        <button type="button" key={index+"-"+i} onClick={()=>{
          if(i===current.answer){advance(index+1);show(null)}else show(i);
        }}>{choice}</button>)}</div>
      {feedback!==null&&<p role="status">{t("Thử lại. ","Try again. ")}{current.why}</p>}
    </div>:<p role="status">{t("Đã hoàn thành ba bước. ","Three steps complete. ")}{angle} = 90°.</p>}
    {index>0&&<button type="button" onClick={()=>{advance(0);show(null)}}>{t("Làm lại","Restart")}</button>}
  </details>;
}
