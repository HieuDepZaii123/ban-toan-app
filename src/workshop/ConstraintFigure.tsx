import {useState} from "react";
import {constructText} from "./constraintDrawing.ts";
import type {Pt} from "./plane.ts";

function figure(text:string,value:number){
  try {return constructText(text,value)}
  catch(e){return e instanceof Error?e.message:"Không dựng được hình."}
}

export function ConstraintFigure({problem}:{problem:string}){
  const [position,move]=useState(36);
  const d=figure(problem,position);
  const slider=<label style={{display:"grid",gap:4}}>Thay đổi hình dạng tam giác
    <input type="range" min="20" max="80" value={position} onChange={e=>move(Number(e.target.value))}/>
  </label>;
  if(typeof d==="string")return <div role="alert">{d}{position!==36&&slider}</div>;
  const bounds=Object.values(d.points);
  for(const {center:{x,y},radius:r} of d.circles)bounds.push({x:x-r,y:y-r},{x:x+r,y:y+r});
  const xs=bounds.map(p=>p.x),ys=bounds.map(p=>p.y);
  const x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0;
  const scale=Math.min(450/w,315/h);
  const project=({x,y}:Pt)=>({x:260+(x-x0-w/2)*scale,y:190+(y-y0-h/2)*scale});
  const point=(k:string)=>project(d.points[k]!);
  const coords=(s:string)=>[...s].map(k=>point(k).x+","+point(k).y).join(" ");
  const groups=new Map<string,string>();
  for(const k of Object.keys(d.points)){
    const p=point(k);
    const same=[...groups.keys()].find(t=>Math.hypot(point(t).x-p.x,point(t).y-p.y)<0.01);
    if(same)groups.set(same,groups.get(same)+"="+k);
    else groups.set(k,k);
  }
  const labels:Pt[]=[];
  const ink="#18384e",guide="#00776f",accent="#ae4708";
  return <figure style={{margin:"12px 0",padding:12,border:"1px solid #82979a66",borderRadius:14}}>
    <svg viewBox="0 0 520 380" role="img" aria-label={"Tam giác "+d.tri+" và các điểm "+Object.keys(d.points).join(", ")}
      style={{display:"block",width:"100%",maxWidth:620,margin:"auto",background:"#f6faf9",borderRadius:10}}>
      {d.circles.map(({center,radius,auxiliary},i)=>{
        const p=project(center);
        return <circle key={i} cx={p.x} cy={p.y} r={radius*scale} fill="none" stroke={auxiliary?accent:guide} strokeWidth="1.8" strokeDasharray={auxiliary?"6 4":undefined}/>;
      })}
      {[...new Set(d.segments)].map(s=><polyline key={s} points={coords(s)} stroke={guide} fill="none" strokeWidth="1.6" strokeDasharray="5 3"/>)}
      <polygon points={coords(d.tri)} fill="#087e7710" stroke={ink} strokeWidth="2.4" strokeLinejoin="round"/>
      {d.right.map(row=>{
        const [a,b,c,e]=[...row].map(point) as [Pt,Pt,Pt,Pt];
        const len=(v:Pt)=>Math.hypot(v.x-b.x,v.y-b.y);
        const u=len(c)>len(e)?c:e;
        if(Math.min(len(a),len(u))<12)return null;
        const vec=(v:Pt)=>[(v.x-b.x)*10/len(v),(v.y-b.y)*10/len(v)] as const;
        const [x,y]=vec(a),[dx,dy]=vec(u);
        return <path key={row} d={'M'+(b.x+x)+' '+(b.y+y)+'l'+dx+' '+dy+'l'+(-x)+' '+(-y)} stroke={accent} strokeWidth="1.5" fill="none"/>;
      })}
      {[...groups].map(([k,name])=>{
        const p=point(k);
        const options=Array.from({length:16},(_,i)=>{
          const t=Math.atan2(p.y-190,p.x-260)+i*Math.PI/8;
          return {x:p.x+19*Math.cos(t),y:p.y+19*Math.sin(t)};
        });
        const label=options.find(l=>labels.every(q=>Math.hypot(q.x-l.x,q.y-l.y)>24)&&Object.keys(d.points).every(t=>Math.hypot(point(t).x-l.x,point(t).y-l.y)>14))??options[0]!;
        labels.push(label);
        return <g key={k}><circle cx={p.x} cy={p.y} r="4" fill={ink} stroke="white"/>
          <text x={label.x} y={label.y} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="700" stroke="#f6faf9" strokeWidth="4" paintOrder="stroke" fill={ink}>{name}</text></g>;
      })}
    </svg>
    <figcaption>{d.fixed?"Dựng theo ba độ dài đã cho.":"Một hình minh họa thỏa giả thiết. Hình vẽ không thay thế chứng minh."}
      {d.circles.some(c=>c.auxiliary)&&" Nét đứt màu cam là đường tròn phụ."}</figcaption>
    {!d.fixed&&slider}
  </figure>;
}
