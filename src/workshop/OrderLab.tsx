import { useRef, useState } from "react";
import { motions, compareOrders, type Motion, type Pair } from "./isometries.ts";
import "./workbench.css";

const coords = (p: Pair) => "(" + p.join(", ") + ")";
const grid = Array.from({length:17},(_,i)=>i-8);
const screen = ([x,y]: Pair): Pair => [270+30*x,270-30*y];
const bound = (x:number) => Math.max(-3,Math.min(3,Math.round(x)));
const aColor="#74edd4", bColor="#ffbd87", base="#fff1bd";
export default function OrderLab({lang}: {lang:"vi"|"en"}) {
  const t = (a:string,b:string)=>lang==="vi"?a:b;
  const [kind,choose]=useState<Motion>("quarter");
  const [point,place]=useState<Pair>([1,1]);
  const [shift,setShift]=useState<Pair>([3,-1]);
  const [step,show]=useState(2);
  const pointer=useRef<number|null>(null);
  const options = {
    quarter:t("Quay +90°","Rotate +90°"), half:t("Quay 180°","Rotate 180°"),
    mirror:t("Đối xứng qua Ox","Reflect across Ox"), swap:t("Đối xứng qua y = x","Reflect across y = x")
  };
  const formula={quarter:"(−y, x)",half:"(−x, −y)",mirror:"(x, −y)",swap:"(y, x)"};
  const [x,y]=point;
  const triangle:Pair[]=[point,[x+2,y],[x,y+1]];
  const paths=triangle.map(p=>compareOrders(p,shift,kind));
  const a=paths[0]!;
  const first=step===0?"point":step===1?"first":"end";
  const second=step===0?"point":step===1?"translated":"reverse";
  const svgPoints=(ps:Pair[])=>ps.map(p=>screen(p).join(",")).join(" ");
  const layout=(p:Pair,color:string,name:string,above:boolean)=>{
    const [u,v]=screen(p);
    return <g fill={color}><circle cx={u} cy={v} r={name==="A"?8:5}/>
      <text x={name==="A"?u-26:u+10} y={v+(above?-10:23)}>{name}</text></g>;
  };
  function drag(e:React.PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    place([bound((p.x-270)/30),bound((270-p.y)/30)]);
  }
  const slider=(label:string,p:Pair,i:0|1,set:(p:Pair)=>void)=>
    <label>{label} = {p[i]}<input type="range" min="-3" max="3" aria-label={label} value={p[i]}
      onChange={e=>{const next:Pair=[...p];next[i]=+e.target.value;set(next)}}/></label>;
  return <section className="wbLab" aria-labelledby="order-title">
    <h2 id="order-title">{t("Đổi thứ tự, đổi đích?","Same moves, same destination?")}</h2>
    <p>{t("Kéo A trong ô nét đứt để di chuyển cả tam giác. So sánh hai cách ghép phép F với phép tịnh tiến T theo vectơ v.",
      "Drag A inside the dashed square to move the triangle. Compare two orders of applying F and a translation T by vector v.")}</p>
    <div className="wbSplit"><div className="wbGraph">
      <div className="wbKey"><span style={{color:aColor}}>① F → T</span><span style={{color:bColor}}>② T → F</span><span style={{color:base}}>A {coords(point)}</span></div>
      <svg viewBox="0 0 540 540" role="img" aria-label={t("Hai đường đi trên Oxy","Two paths on the coordinate plane")+" · ① "+coords(a[first])+" · ② "+coords(a[second])}
        onPointerDown={e=>{if(e.button!==0||pointer.current!==null)return;pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
        onPointerMove={e=>{if(pointer.current===e.pointerId)drag(e)}} onLostPointerCapture={()=>{pointer.current=null}}>
        {grid.map(k=><g key={k}><path d={`M${270+k*30} 16v508M16 ${270+k*30}h508`} stroke={k?"#29505b":"#99b7be"}/>
          {!!k && k%4===0 && <g fill="#b3d5d8" fontSize="17"><text x={260+k*30} y="291">{k}</text><text x="278" y={275-k*30}>{k}</text></g>}</g>)}
        <g fill="white"><text x="515" y="258">x</text><text x="243" y="26">y</text><text x="245" y="292">O</text></g>
        <rect x="180" y="180" width="180" height="180" fill="none" stroke="#d0d9df" strokeDasharray="3 6"/>
        <polygon points={svgPoints(triangle)} stroke={base} fill={base} fillOpacity=".13" strokeWidth="3"/>
        {step>0 && [false,true].map(other=>{
          const color=other?bColor:aColor;
          const route=other?[point,a.translated,a.reverse]:[point,a.first,a.end];
          return <g key={String(other)} stroke={color} strokeWidth="4" strokeDasharray={other?"8 5":undefined}>
            <polyline points={svgPoints(route.slice(0,step+1))} fill="none" strokeWidth="2"/>
            <polygon points={svgPoints(paths.map(p=>p[other?second:first]))} fill={color} fillOpacity=".18"/>
          </g>;
        })}
        {layout(point,base,"A",true)}
        {step>0 && layout(a[first],aColor,"①",false)}
        {step>0 && layout(a[second],bColor,"②",true)}
      </svg>
      <div className="wbKey" aria-live="polite"><span>① {coords(a[first])}</span><span>② {coords(a[second])}</span></div>
    </div><div className="wbAdjust">
      <b>{t("Phép F tại gốc O","Map F at the origin")} · (x, y) → {formula[kind]}</b>
      <div className="wbButtons">{motions.map(m=><button key={m} aria-pressed={kind===m} onClick={()=>choose(m)}>{options[m]}</button>)}</div>
      <div className="wbSliders">{slider("Aₓ",point,0,place)}{slider("Aᵧ",point,1,place)}
        {slider("vₓ",shift,0,setShift)}{slider("vᵧ",shift,1,setShift)}</div>
      <div className="wbButtons">{[t("Ban đầu","Start"),t("Bước 1","Step 1"),t("Bước 2","Step 2")].map((s,i)=>
        <button key={i} aria-pressed={step===i} onClick={()=>show(i)}>{s}</button>)}</div>
      <strong>{t("Đích cuối","Final positions")} · {a.same?t("Trùng nhau","Coincide"):t("Khác nhau","Differ")}</strong>
      <div>① {coords(point)} → {coords(a.first)} → {coords(a.end)}<br/>② {coords(point)} → {coords(a.translated)} → {coords(a.reverse)}</div>
      <div className="wbButtons">
        <button onClick={()=>{choose("mirror");setShift([2,0]);show(2)}}>{t("Thử hai đích trùng","Make them coincide")}</button>
        <button onClick={()=>{choose("quarter");setShift([3,-1]);place([1,1]);show(2)}}>{t("Về mẫu đầu","Restore example")}</button>
      </div>
    </div></div>
    <details><summary>{t("Vì sao kéo A không đổi độ lệch?","Why is the gap independent of A?")}</summary>
      <p>{t("Cả bốn phép F đều tuyến tính. Với mọi điểm P, lấy kết quả ① trừ ② ta được","All four maps F are linear. For any point P, subtract ② from ① to get")} F(P) + v − F(P + v) = v − F(v) = {coords(a.offset)}. {t("Hai thứ tự cho cùng kết quả khi và chỉ khi F(v) = v. Với phép quay ở đây, chỉ v = 0 thỏa mãn. Với phép đối xứng, v phải nằm dọc trục gương hoặc bằng 0.","Both orders agree exactly when F(v) = v. For these rotations only v = 0 works. For reflections v must be parallel to the mirror line or zero.")}</p>
      <p>{t("Đi ngược đường ① bằng cách trừ v rồi áp dụng F nghịch đảo","Undo ① by subtracting v and then applying the inverse of F")} · {coords(a.end)} → {coords(a.first)} → {coords(a.undo)}.</p>
    </details>
  </section>;
}
