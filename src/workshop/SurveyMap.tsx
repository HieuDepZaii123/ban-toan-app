import { useId, useRef, useState, type PointerEvent } from "react";
import { aim, survey, type Reading } from "./survey.ts";

function Plan({top,base,id}:{top:number;base:number;id:string}) {
  const boat=top+(base-top)*0.55;
  return <>
    <defs>
      <pattern id={id+"water"} width="74" height="32" patternUnits="userSpaceOnUse">
        <path d="M3 7q8 -4 16 0t16 0M44 21h18m-26 0h2" stroke="#a7efde" opacity=".3" fill="none" strokeWidth="1.5"/>
      </pattern>
      <g id={id+"leaf"}>
        <ellipse cx="4" cy="6" rx="14" ry="12" fill="#1a382f"/>
        <circle r="13" fill="#558058"/><circle cx="-3" cy="-4" r="9" fill="#80aa62"/>
        <circle cx="-5" cy="-7" r="4" fill="#a5c979"/>
      </g>
    </defs>
    <rect width="560" height="350" fill="#284f40"/>
    {Array.from({length:12},(_,i)=><path key={i} d={`M-8 ${5+i*23}q85 -24 179 0t180 0t230 -13`} stroke="#61905c" opacity=".39" strokeWidth="1.4" fill="none"/>)}
    <rect y={top-6} width="560" height={base-top+12} fill="#cfb988"/>
    <rect y={top} width="560" height={base-top} fill="#126170"/>
    <rect y={top+5} width="560" height={base-top-10} fill="#125062"/>
    <rect y={top} width="560" height={base-top} fill={`url(#${id}water)`}/>
    {[22,44,62,163,181,453,474,490,541].map((x,i)=><use href={"#"+id+"leaf"} key={x} x={x} y={top-24-(i%3)*15}/>)}
    <g transform={`translate(26,${boat}) rotate(-7)`}>
      <path d="M-15 2h-16m17 4h-11" stroke="#d3fcf2" opacity=".8"/>
      <path d="M-14 -5Q2 -9 19 0Q3 10 -14 5Z" fill="#fbe7bd"/>
      <path d="M-10 -3L10 0L-10 3Z" fill="#91432e"/>
      <path d="M-5 -5l7 10" stroke="#ffb563" strokeWidth="3"/>
    </g>
  </>;
}

function Elevation({base,b,top,id}:{base:number;b:number;top:number;id:string}) {
  const crown=Math.min(72,(base-top)*0.42);
  return <>
    <defs>
      <linearGradient id={id+"sky"} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#123345"/><stop offset="1" stopColor="#367484"/>
      </linearGradient>
      <g id={id+"pine"}><path d="M0 0l-15 0 7 -13h-4l7 -12h-4L0 -44l9 19h-4l7 12h-4l7 13Z" fill="#123d40"/></g>
    </defs>
    <rect width="560" height="350" fill={`url(#${id}sky)`}/>
    <circle cx="75" cy="68" r="31" fill="#f9ce81"/>
    <path d="M0 156L95 100L134 126L241 55L341 132L416 98L560 170V300H0Z" fill="#416b78"/>
    <path d="M150 116L241 55L303 103L260 81L254 87L238 76L216 97L213 89Z" fill="#80a5a5"/>
    <path d="M0 124Q60 122 201 192T560 128V310H0Z" fill="#235358"/>
    {Array.from({length:24},(_,i)=><use key={i} href={"#"+id+"pine"} transform={`translate(${i*25-6} ${base}) scale(${0.9+((i*17)%8)/6})`}/>)}
    <rect y={base} width="560" height={350-base} fill="#204939"/>
    <path d={`M0 ${base}h560`} strokeWidth="3" stroke="#abce88"/>
    <g transform={`translate(${b} ${top})`}>
      <path d={`M-6 ${base-top}L-3 ${crown}H3L7 ${base-top}Z`} fill="#b17b54"/>
      <g transform={`scale(${crown/60})`}>
        <path d="M0 113V48m0 53L-32 70m32 22L22 54" stroke="#87583f" strokeWidth="6" fill="none"/>
        <circle cx="-5" cy="44" r="44" fill="#b3c960"/>
        <circle cx="-25" cy="65" r="38" fill="#72a151"/>
        <circle cx="23" cy="66" r="37" fill="#518544"/>
        <circle cx="-8" cy="42" r="30" fill="#9ec45f"/>
        <circle cx="-20" cy="33" r="17" fill="#c8dc7a"/>
      </g>
    </g>
  </>;
}

export function SurveyMap({reading:r,change,description}:{reading:Reading;change?:(r:Reading)=>void;description:string}) {
  const id="field"+useId().replace(/[^a-zA-Z0-9]/g,"");
  const {h,x}=survey(r,0);
  const tree=r.kind==="tree", eye=tree?r.eye:0;
  // Keep the original ruler during a drag. Auto-fitting every frame made the
  // top of a tall tree stand still while the ground slid sideways.
  const [frame,setFrame]=useState<{reading:Reading;scale:number}|null>(null);
  const base=272,fit=Math.min(428/r.d,217/h);
  const scale=frame?.reading===r?Math.min(242/h,Math.max(frame.scale,Math.min(fit,88/h))):fit;
  const left=280-r.d*scale/2, right=560-left;
  const top=base-scale*h, point=left+x*scale, level=base-scale*eye;
  const drag=useRef<{pointer:number;left:number;level:number;scale:number;dx:number;dy:number}|null>(null);
  function xy(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()):null;
  }
  function begin(e:PointerEvent<SVGSVGElement>){
    if(!change || e.button!==0 || drag.current)return;
    const p=xy(e);
    if(!p || Math.hypot(p.x-point,p.y-top)>48)return;
    drag.current={pointer:e.pointerId,left,level,scale,dx:p.x-point,dy:p.y-top};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e:PointerEvent<SVGSVGElement>){
    const d=drag.current;
    if(!change || !d || d.pointer!==e.pointerId)return;
    const p=xy(e);
    if(p){
      const next=aim(r,(p.x-d.dx-d.left)/d.scale,(d.level-p.y+d.dy)/d.scale);
      setFrame({reading:next,scale:d.scale});
      change(next);
    }
  }
  function end(e:PointerEvent<SVGSVGElement>){
    if(drag.current?.pointer===e.pointerId)drag.current=null;
  }
  function angle(at:number,value:number,dir:number){
    const a=value*Math.PI/180;
    const radius=Math.min(46,0.35*(right-left),Math.hypot(point-at,level-top)*0.72);
    return <path d={`M${at} ${level}h${radius*dir}a${radius} ${radius} 0 0 ${dir<0?1:0} ${dir*radius*(Math.cos(a)-1)} ${-radius*Math.sin(a)}Z`}
      fill="#ffc66c" fillOpacity=".26" stroke="#ffd583" strokeWidth="2.5"/>;
  }
  const side=point-left<right-point?1:-1;
  const sq=Math.min(13,(level-top)/2,tree?(right-left)/3:Math.max(point-left,right-point)/3);
  const shift=!tree && Math.min(point-left,right-point)<44;
  return <svg viewBox="0 0 560 345" role="img" aria-label={description}
    onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
    {tree?<Elevation top={top} base={base} b={right} id={id}/>:<Plan top={top} base={base} id={id}/>}
    <g fill="none" strokeWidth="3" strokeLinejoin="round">
      {tree && <path d={`M${left-11} ${base}L${left} ${level}L${left+11} ${base}`} stroke="#eace95"/>}
      <path d={`M${left} ${level}H${right}`} stroke="white" strokeDasharray={tree?"8 6":undefined}/>
      <path d={`M${point} ${top}V${base}`} stroke="#d2fff1" strokeDasharray="7 5"/>
      <path d={`M${point+side*sq} ${level}v-${sq}h${-side*sq}`} stroke="#d2fff1" strokeWidth="2"/>
      {angle(left,r.alpha,1)}
      {!tree && angle(right,r.beta,-1)}
      <path d={`M${left} ${level}L${point} ${top}`+(tree?"":`L${right} ${base}`)} stroke="#153941" strokeWidth="7"/>
      <path d={`M${left} ${level}L${point} ${top}`+(tree?"":`L${right} ${base}`)} stroke="#ffcb72" strokeWidth="4"/>
      <path d={`M${left} 313v12m0 -6H${right}m0 -6v12`} stroke="#d2fff1" strokeWidth="2"/>
      <circle cx={left} cy={level} r="6" fill="#143a3c" stroke="white"/>
      <circle cx={right} cy={base} r="6" fill="#143a3c" stroke="white"/>
    </g>
    <g fill="#fff" textAnchor="middle">
      <text x={left-18} y={level+9}>A</text>
      <text x={right+19} y={base+10}>B</text>
      <text x={left-17} y={level-20} fill="#ffd583">α</text>
      {!tree && <text x={right+17} y={base-20} fill="#ffd583">β</text>}
      {!tree && <text x={point+(shift?side*23:0)} y={base+29}>H</text>}
      <text x="280" y="327">d</text>
      <text x={point+30} y={top+7}>C</text>
    </g>
    <g className={change?"svHandle":undefined}>
      <circle cx={point} cy={top} r="18" fill="#143a3c" stroke="#fff" strokeWidth="2"/>
      <circle cx={point} cy={top} r="8" fill="#ffcb72"/>
      <circle cx={point} cy={top} r="45" fill="transparent"/>
    </g>
  </svg>;
}
