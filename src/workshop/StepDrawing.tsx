import { free, pointName, type Shape } from "./buildSteps.ts";
import type { Pt } from "./plane.ts";
import type { StepEditor } from "./useStepEditor.ts";

export function StepDrawing({shape,kind,preview=false}: {shape:Shape; kind:number; preview?:boolean}) {
  const solid = kind===1 || kind===17 || kind===18;
  return <>
    {shape.vertices && <polygon points={shape.vertices.map(p=>[p.x,p.y].join(",")).join(" ")}
      fill="currentColor" fillOpacity=".12"/>}
    {shape.lines?.map(([a,b],j)=><line key={j} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
      strokeDasharray={solid || preview ? undefined : "7 4"}/>)}
    {shape.center && <circle cx={shape.center.x} cy={shape.center.y} r={shape.radius}/>}
    {shape.angle && <path d={shape.angle.path} strokeWidth="4"/>}
    {preview && [shape.point,shape.second].map((p,i)=>p && <circle key={i}
      cx={p.x} cy={p.y} r={8} fill="white" strokeDasharray="3 2"/>)}
  </>;
}

export type Target = {p:Pt; label:Pt|null; text:string};

export function StepOverlay({editor,targets,marker,vi}: {
  editor:StepEditor; targets:Target[]; marker:number; vi:boolean;
}) {
  const {picking,op,refs,options,candidate} = editor;
  const ink = "#b14416";
  const names = new Map(options.map(id=>[pointName(id),id]));
  return <g data-editor="">
    {candidate && picking===null &&
      <g data-preview="" color={ink} stroke="currentColor" strokeWidth={2.7*marker}
        strokeDasharray="8 5" strokeLinejoin="round" fill="none" pointerEvents="none">
        <StepDrawing shape={candidate} kind={op} preview/>
      </g>}
    {picking!==null && op!==free && targets.map(({p,text,label})=>{
      const id = names.get(text);
      if (id === undefined || p.x < -48 || p.x>688 || p.y< -12 || p.y>540) return null;
      const selected = refs.slice(0,picking).includes(id);
      const choose = ()=>editor.choose(picking,id);
      return <g key={id} className="stepTarget" onClick={choose}>
        <circle cx={p.x} cy={p.y} r={12*marker} fill={selected ? "#b1441640" : "none"}
          stroke={selected ? ink : "#08786d"} strokeWidth={(selected ? 3 : 1.6)*marker}/>
        {label && <circle cx={label.x} cy={label.y} r={16*marker} fill="transparent"/>}
        <circle cx={p.x} cy={p.y} r={18*marker} fill="transparent"
          role="button" tabIndex={0} aria-label={(vi?"Chọn ":"Pick ")+text}
          onKeyDown={event=>{
            if (event.key==="Enter" || event.key===" ") { event.preventDefault(); choose(); }
          }}/>
      </g>;
    })}
  </g>;
}
