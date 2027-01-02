import {useState} from "react";
import source from "../../lean/BoardSteps.lean?raw";
import type {NamedPoint} from "./planeDraft.ts";
import "./visualProof.css";

type P={x:number;y:number};
const mid=(a:P,b:P)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
const dist=(a:P,b:P)=>Math.hypot(b.x-a.x,b.y-a.y);
export function BoardSteps({points,scale,vi}:{points:NamedPoint[];scale:number;vi:boolean}){
  const t=(a:string,b:string)=>vi?a:b;
  const [start,rotate]=useState(0),[stage,step]=useState(0),[choice,choose]=useState(0),[factor,slide]=useState(.6);
  const n=points.length;
  const lessons=n===3?["midline","centroid","bisector"]:n===4?["varignon","bimedians","bisector"]:["bisector"];
  const key=lessons[choice]??"bisector";
  const titles:Record<string,string>={
    midline:t("Đường trung bình","Midsegment"),centroid:t("Ba trung tuyến","Three medians"),
    bisector:t("Đường trung trực","Perpendicular bisector"),varignon:t("Bình hành trung điểm","Midpoint parallelogram"),bimedians:t("Tâm chung","Shared midpoint")
  };
  const vs=points.map((_,i)=>points[(start+i)%n]!);
  const a=vs[0]!,b=vs[1]!,c=vs[2]!,d=vs[3]??a;
  const A=a.name,B=b.name,C=c.name,D=d.name;
  const free=(letter:string)=>{while(points.some(p=>p.name===letter))letter+="′";return letter};
  const M=free("M"),N=free("N"),P=free("P"),Q=free("Q"),G=free("G"),U=free("U"),V=free("V");
  const m=mid(a,b),r=mid(b,c),p=mid(c,d),q=mid(d,a),u=mid(a,c),v=mid(b,d);
  const g={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3};
  const turn=(k:number)=>({x:m.x-k*(b.y-a.y),y:m.y+k*(b.x-a.x)});
  const z=turn(factor);
  const fmt=(a:P,b:P)=>(dist(a,b)/scale).toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const dots:{point:P;label:string;when:number}[]=vs.map(point=>({point,label:point.name,when:0}));
  const dot=(point:P,label:string,when:number)=>dots.push({point,label,when});
  const lines:{from:P;to:P;when:number}[]=[];
  const line=(from:P,to:P,when:number)=>lines.push({from,to,when});
  const midpoint=t("Trung điểm","Midpoint");
  let steps:string[],formula:string,measure:string;
  if(key==="midline"){
    dot(m,M,1);dot(u,N,2);line(m,u,2);line(b,c,3);
    steps=[t("Dự đoán hướng và độ dài đoạn nối hai trung điểm.","Predict the direction and length of the midsegment."),
      midpoint+" "+A+B+" → "+M+". 2"+M+" = "+A+" + "+B+".",
      midpoint+" "+A+C+" → "+N+". 2"+N+" = "+A+" + "+C+".",
      t("Trừ hai đẳng thức để khử ","Subtract the two equations to cancel ")+A+t(". Hai vectơ cùng hướng vì hệ số ½ dương. Đoạn mới song song và dài bằng nửa cạnh đối diện.",". The positive factor ½ gives parallel segments and half the length.")];
    formula=N+" − "+M+" = ("+C+" − "+B+")/2";
    measure=M+N+" ≈ "+fmt(m,u)+" · "+B+C+" ≈ "+fmt(b,c);
  }else if(key==="centroid"){
    dot(r,M,1);line(a,r,1);dot(u,N,2);line(b,u,2);dot(m,P,3);line(c,m,3);dot(g,G,2);
    steps=[t("Ba đường trung tuyến gặp nhau ở đâu?","Where do the three medians meet?"),
      midpoint+" "+B+C+" → "+M+". "+t("Nối ","Join ")+A+M+".",
      midpoint+" "+C+A+" → "+N+". "+t("Đặt ","Set ")+G+" = ("+A+" + "+B+" + "+C+")/3. "+t("Thay tọa độ trung điểm vào để thấy điểm này nằm trên cả hai trung tuyến đầu.","Substitute the midpoint coordinates to locate this point on both medians."),
      midpoint+" "+A+B+" → "+P+". "+t("Đổi vai ba đỉnh trong cùng phép tính. Trọng tâm chia mỗi trung tuyến theo tỉ số 2 ∶ 1 tính từ đỉnh.","Cycle the vertices. Each median is divided in the ratio 2 to 1 from the vertex.")];
    formula=G+" − "+A+" = ("+B+" + "+C+" − 2"+A+")/3 = 2("+M+" − "+G+")";
    measure=A+G+" ≈ "+fmt(a,g)+" · "+G+M+" ≈ "+fmt(g,r);
  }else if(key==="bisector"){
    dot(m,M,1);line(turn(-1.1),turn(1.1),2);dot(z,P,2);line(a,z,3);line(b,z,3);
    steps=[t("Một điểm chạy trên trung trực có luôn cách đều hai đầu mút?","Does a point on the perpendicular bisector stay equidistant from both ends?"),
      midpoint+" "+A+B+" → "+M+". "+M+" = ("+A+" + "+B+")/2.",
      t("Gọi (u, v) là vectơ từ ","Let (u, v) be the vector from ")+A+" → "+B+". "+t("Quay 90° được (−v, u). Kéo thanh trượt để đổi t trong ","A quarter turn gives (−v, u). Vary t in ")+P+" = "+M+" + t(−v, u).",
      t("Khai triển hai bình phương khoảng cách. Các tích chéo triệt tiêu vì u(−v) + vu = 0. Hai độ dài không âm nên bằng nhau.","Expand the squared distances. Cross terms cancel since u(−v) + vu = 0. Nonnegative lengths with equal squares are equal.")];
    formula=P+A+"² = "+P+B+"² = (¼ + t²)(u² + v²)";
    measure=P+A+" ≈ "+fmt(z,a)+" · "+P+B+" ≈ "+fmt(z,b);
  }else{
    dot(m,M,1);dot(r,N,1);dot(p,P,1);dot(q,Q,1);
    const intro=t("Lấy trung điểm các cạnh theo thứ tự ","Take consecutive side midpoints ")+M+", "+N+", "+P+", "+Q+".";
    if(key==="varignon"){
      line(a,c,2);line(m,r,2);line(q,p,2);line(m,q,3);line(r,p,3);line(b,d,3);
      steps=[t("Nối các trung điểm sẽ tạo hình gì?","What shape do the midpoints form?"),intro,
        t("Trừ tọa độ các trung điểm. Hai cạnh đối cùng bằng nửa vectơ đường chéo ","Subtract the midpoint coordinates. Both directed sides equal half the diagonal vector ")+A+C+".",
        t("Lặp lại với đường chéo còn lại. Hai cặp cạnh đối song song và bằng nhau nên ta có hình bình hành.","Repeat with the other diagonal. Both pairs of opposite sides are equal and parallel, giving a parallelogram.")];
      formula=N+" − "+M+" = "+P+" − "+Q+" = ("+C+" − "+A+")/2 · "+Q+" − "+M+" = "+P+" − "+N+" = ("+D+" − "+B+")/2";
      measure=M+N+" ≈ "+fmt(m,r)+" · "+Q+P+" ≈ "+fmt(q,p);
    }else{
      line(m,p,2);line(r,q,2);dot(mid(m,p),G,2);dot(u,U,3);dot(v,V,3);line(a,c,3);line(b,d,3);line(u,v,3);
      steps=[t("Ba cách ghép bốn đỉnh có chung điều gì?","What do three pairings of four vertices share?"),intro,
        t("Nối hai cặp trung điểm đối diện. Lấy trung bình tọa độ từng cặp đều cho ","Join opposite midpoints. Averaging either pair gives ")+G+".",
        t("Lấy trung điểm hai đường chéo rồi nối chúng. Mỗi đỉnh vẫn góp ¼ nên trung điểm đoạn mới cũng là ","Join the diagonal midpoints. Each vertex still contributes ¼, so the midpoint is also ")+G+t(". Đoạn có thể thu thành một điểm.",". This segment may reduce to a point.")];
      formula=G+" = ("+A+" + "+B+" + "+C+" + "+D+")/4";
      measure=M+G+" ≈ "+fmt(m,mid(m,p))+" · "+G+P+" ≈ "+fmt(mid(m,p),p);
    }
  }
  const all=[...vs,...lines.flatMap(l=>[l.from,l.to])];
  const xs=all.map(o=>o.x),ys=all.map(o=>o.y);
  const left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top;
  const k=Math.min(255/(w||1),157/(h||1));
  const xy=(o:P)=>({x:160+(o.x-left-w/2)*k,y:106+(o.y-top-h/2)*k});
  const text=source.replace(/\r/g,"").split("theorem "+key+" ")[1]?.split(/\n\n/)[0];
  const labels:{x:number;y:number}[]=[];
  return <details className="proofPanel">
    <summary>{t("Dựng từng bước · Lean kiểm chứng","Construct step by step · Lean verified")}</summary>
    <div className="proofSteps">
      <div className="proofNav">{lessons.map((id,i)=><button type="button" key={id} aria-pressed={id===key} onClick={()=>{choose(i);step(0)}}>{titles[id]}</button>)}</div>
      <label>{t("Cạnh bắt đầu ","Starting side ")}<select value={start} onChange={e=>{rotate(+e.target.value);step(0)}}>
        {points.map((o,i)=><option key={i} value={i}>{o.name} → {points[(i+1)%n]!.name}</option>)}
      </select></label>
      <svg className="proofDiagram" viewBox="0 0 320 212" role="img" aria-label={titles[key]+" · "+steps[stage]}>
        <polygon points={vs.map(o=>xy(o).x+","+xy(o).y).join(" ")} fill="var(--accent)" fillOpacity=".09" stroke="currentColor" strokeWidth="1.4"/>
        {lines.map(({from,to,when},i)=>stage>=when&&<line key={i} x1={xy(from).x} y1={xy(from).y} x2={xy(to).x} y2={xy(to).y} stroke={when===stage?"#d47920":"var(--accent)"} strokeWidth={when===stage?3:2} strokeDasharray={when===stage?undefined:"5 3"}/>)}
        {dots.map(({point,label,when},i)=>{
          if(when>stage)return null;
          const {x,y}=xy(point);
          const spot=[-14,17,-24,26].flatMap(dy=>[0,15,-15].map(dx=>({x:x+dx,y:y+dy}))).find(s=>s.y>=12&&s.y<=207&&labels.every(l=>dist(l,s)>15)&&dots.every(d=>d.when>stage||dist(xy(d.point),s)>10));
          if(spot)labels.push(spot);
          return <g key={i}><circle cx={x} cy={y} r={when?4:3} fill={when?"#d47920":"currentColor"}/>
            {spot&&<text {...spot} textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="var(--plot-bg)" strokeWidth="3" paintOrder="stroke">{label}</text>}</g>;
        })}
      </svg>
      {stage>=2&&key==="bisector"&&<label>t = {factor}<input aria-label="t" type="range" min="-1" max="1" step=".05" value={factor} onChange={e=>slide(+e.target.value)}/></label>}
      <div className="proofNav">
        <button type="button" disabled={!stage} onClick={()=>step(stage-1)}>{t("Lùi một bước","Previous step")}</button>
        <strong>{stage} / 3</strong>
        <button type="button" onClick={()=>step((stage+1)%4)}>{stage===3?t("Dựng lại","Restart construction"):t("Dựng bước tiếp","Construct next step")}</button>
      </div>
      <div aria-live="polite"><strong>{steps[0]}</strong>
        {stage>0&&<ol>{steps.slice(1,stage+1).map((s,i)=><li key={i}>{s}</li>)}</ol>}
        {stage===3&&<>
          <p>{t("Trong phép tính vectơ, tên điểm biểu thị cặp tọa độ của điểm.","In vector calculations each point denotes its coordinate pair.")}</p>
          <div className="proofFormula">{formula}</div>
          <p>{t("Đối chiếu trên hình (ô)","Check on the drawing (grid units)")} · {measure}</p>
          <details><summary>{t("Xem định lý đã kiểm chứng bằng Lean","View Lean-checked theorem")}</summary>
            <p>{t("Lean đã kiểm tra đẳng thức tọa độ tổng quát khi biên soạn. Tên biến trong mã cố định. Với đẳng thức một chiều, áp dụng riêng cho x và y. Số đo trên hình đã làm tròn.","Lean checked the general identity at authoring time. Code names are fixed. Apply scalar identities to x and y separately. Measurements are rounded.")}</p>
            <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontSize:"0.9em"}}>{"theorem "+key+" "+text}</pre>
          </details></>}
      </div>
    </div>
  </details>;
}
