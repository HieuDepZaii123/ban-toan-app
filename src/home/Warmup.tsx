import {useEffect,useId,useRef,useState} from "react";
import {readNumber,same} from "../chat/exactNumber.ts";
import {cards,streamName} from "../content/cards.ts";
import {recordDailyAnswer,useDaily,DAILY_GOAL} from "../lib/daily.ts";
import {A} from "../lib/route.tsx";
import {recordStudyDay,useSlice} from "../lib/store.ts";
import {t} from "../lib/text.ts";
import {useLang} from "../ui/useLang.ts";
import {loadSheet,reroll,sheetKey,warmup,type Sheet,type Subject,type Diagram} from "./warmup.ts";
import "./warmup.css";

function Sketch({shape,solved}:{shape:Diagram;solved:boolean}){
  const lang=useLang();
  const tr=(v:string,e:string)=>t(lang,v,e);
  const grid=useId();
  if(shape.kind==="dice"){
    const {face,target}=shape;
    return <svg viewBox="0 0 240 150" role="img" aria-label={tr("Hàng và cột biểu diễn số chấm trên hai xúc xắc. Các ô viền đậm thỏa điều kiện.","Rows and columns show the two dice. Outlined cells meet the given condition.")}>
      {[1,2,3,4,5,6].map(i=><g key={i} fontSize="12" fill="currentColor" textAnchor="middle">
        <text x={58+i*19} y="17">{i}</text><text x="54" y={14+i*19}>{i}</text>
        {[1,2,3,4,5,6].map(j=>{
          const eligible=i===face||j===face;
          return <g key={j} transform={`translate(${58+j*19} ${10+i*19})`}>
            <rect x="-8" y="-8" width="16" height="16" rx="3" fill={eligible?"var(--accent-soft)":"var(--sheet)"} stroke={eligible?"var(--accent)":"var(--line)"}/>
            {solved&&eligible&&i+j>=target&&<circle r="4.5" fill="var(--clay)"/>}
          </g>;
        })}
      </g>)}
    </svg>;
  }
  if(shape.kind==="triangle"){
    const {u,v,w}=shape, y=116-136*u/v;
    return <svg viewBox="0 0 240 150" role="img" aria-label={tr("Tam giác vuông với cạnh huyền BC.","Right triangle with hypotenuse BC.")}>
      <path d={`M52 ${y}V116H188Z`} stroke="var(--accent)" strokeWidth="2.5" fill="var(--accent-soft)"/>
      <path d="M52 103H65V116" fill="none" stroke="currentColor"/>
      <g fill="currentColor" fontSize="14" textAnchor="middle">
        <text x="39" y="131">A</text><text x="39" y={y+4}>B</text><text x="200" y="127">C</text>
        <text x="32" y={(y+116)/2+4}>{u}</text><text x="120" y="136">{v}</text>
        <text x="130" y={(y+116)/2-8} fill="var(--clay)">{solved?w:"?"}</text>
      </g>
    </svg>;
  }
  const {b,c,at,tangent}=shape;
  const f=(x:number)=>x*x+b*x+c;
  const y=(v:number)=>112-v*5, X=(x:number)=>120+x*32;
  const slope=2*at+b, l=(x:number)=>f(at)+(x-at)*slope;
  const px=X(at),py=y(f(at));
  return <svg viewBox="0 0 240 150" role="img" aria-label={tr("Đồ thị parabol với điểm có hoành độ ","Parabola with a marked point at x = ")+at}>
    <defs><pattern id={grid} width="16" height="10" patternUnits="userSpaceOnUse" x="8" y="2"><path d="M0 10V0H16" fill="none" stroke="var(--plot-grid)" strokeWidth="1.5"/></pattern></defs>
    <rect width="240" height="150" fill={`url(#${grid})`}/>
    <g stroke="var(--ink-soft)" fill="none"><path d="M7 112H232l-5 -3m5 3l-5 3M120 142V6l-3 5m3 -5l3 5"/></g>
    <path d={`M0 ${y(f(-3.75))} Q120 ${y(c-3.75**2)} 240 ${y(f(3.75))}`} stroke="var(--accent)" fill="none" strokeWidth="2.7"/>
    {tangent&&solved&&<path d={`M0 ${y(l(-3.75))}L240 ${y(l(3.75))}`} stroke="var(--clay)" strokeWidth="2"/>}
    <path d={`M${px} 112V${py}`} strokeDasharray="3 3" stroke="var(--clay)" strokeWidth="1.6"/>
    <circle cx={px} cy={py} r="5" fill="var(--clay)" stroke="var(--sheet)" strokeWidth="1.5"/>
    <g fontSize="13" fill="currentColor"><text x="226" y="103">x</text><text x="128" y="14">y</text>
      <text x="103" y="129">O</text><text x={px} textAnchor="middle" y="144" fill="var(--clay)">{at}</text></g>
  </svg>;
}

export function Warmup(){
  const {date,count}=useDaily();
  return <Round key={date} date={date} count={count}/>;
}
function Round({date,count}:{date:string;count:number}){
  const lang=useLang(), tr=(v:string,e:string)=>t(lang,v,e);
  const wrong=useSlice(data=>data.wrong);
  const [sheet,setSheet]=useState(()=>loadSheet(date,wrong));
  const [draft,setDraft]=useState("");
  const [showHint,setHint]=useState(false);
  const [invalid,setInvalid]=useState(false);
  const [temporary,setTemporary]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null),input=useRef<HTMLInputElement>(null),advance=useRef<HTMLButtonElement>(null);
  const focus=useRef(false);
  const {order,marks,index,round,credited}=sheet;
  const id=order[index];
  const mark=id&&marks[id];
  const solved=!!mark&&mark!=="missed";
  const label=(subject:Subject)=>streamName(cards.find(card=>card.id===subject)!.stream,lang);
  function save(next:Sheet){
    setSheet(next);
    try{localStorage.setItem(sheetKey,JSON.stringify(next));}catch{setTemporary(true);}
  }
  useEffect(()=>{
    if(!focus.current)return;
    focus.current=false;
    if(solved)advance.current?.focus();
    else heading.current?.focus();
  },[index,round,solved]);
  function move(next:Sheet){
    focus.current=true; setDraft("");setHint(false);setInvalid(false);save(next);
  }
  if(!id){
    const first=order.filter(key=>marks[key]==="first");
    const revisit=order.filter(key=>marks[key]!=="first");
    return <section className="warmup summary" aria-labelledby="round-heading">
      <div>
        <h2 id="round-heading" ref={heading} tabIndex={-1}>{tr("Đúng ngay lần đầu","Correct on the first try")} · {first.length}/4</h2>
        {revisit.length>0?<p>{tr("Ôn lại","Review")} · {revisit.map(key=><A key={key} href={"/t/"+key}>{label(key)}</A>)}</p>:
          <p>{tr("Bạn đã giải đúng cả bốn câu.","You solved all four questions.")}</p>}
        <small>{tr("Mục tiêu hôm nay","Today's goal")} · {count}/{DAILY_GOAL} · {tr("Mỗi mảng được cộng một lần mỗi ngày.","Each area counts once per day.")}</small>
      </div>
      <button type="button" className="practice-primary" onClick={()=>move(reroll(sheet))}>{revisit.length?tr("Luyện lại phần khó trước","Retry hard topics first"):tr("Đổi bộ số","New numbers")} →</button>
    </section>;
  }
  const item=warmup(id,date,round,lang);
  function submit(show:boolean){
    if(solved||!id)return;
    const value=readNumber(draft);
    if(!show&&!value){setInvalid(true);input.current?.focus();return;}
    const ok=!show&&!!value&&same(value,item.answer);
    const credit=ok&&!credited.includes(id);
    const next=show?"shown":ok?(mark==="missed"?"corrected":"first"):"missed";
    setInvalid(false);
    focus.current=show||ok;
    save({...sheet,marks:{...marks,[id]:next},credited:credit?[...credited,id]:credited});
    if(credit){recordDailyAnswer();recordStudyDay();}
    if(!ok&&!show){setHint(true);input.current?.select();}
  }
  return <section className="warmup" aria-labelledby="round-heading">
    <div className="warmup-figure">
      <Sketch shape={item.diagram} solved={solved}/>
      <div className="warmup-meter" aria-hidden="true">{order.map((key,i)=><i key={key} data-step={i===index?"here":i<index?"done":"later"}/>)}</div>
    </div>
    <div className="warmup-body">
      <div className="warmup-top"><h2 id="round-heading" ref={heading} tabIndex={-1}>{tr("Luyện nhanh","Quick practice")} · {index+1}/4</h2>
      <A href={"/t/"+id}>{label(id)} ↗</A></div>
      <p id="round-question">{item.prompt}</p>
      {!solved&&<form onSubmit={e=>{e.preventDefault();submit(false);}}>
        <label htmlFor="round-answer">{tr("Đáp án","Answer")}</label>
        <input ref={input} id="round-answer" aria-describedby="round-question round-feedback"
          maxLength={52} value={draft} autoComplete="off" placeholder={tr("Số hoặc phân số","Number or fraction")} aria-invalid={invalid||undefined}
          onChange={e=>{setDraft(e.target.value);setInvalid(false);}}/>
        <button type="submit" className="practice-primary">{tr("Kiểm tra","Check")}</button>
        {!showHint&&mark!=="missed"&&<button type="button" className="text-btn" onClick={()=>{setInvalid(false);setHint(true);input.current?.focus();}}>{tr("Gợi ý","Hint")}</button>}
        {(showHint||mark==="missed")&&<button type="button" className="text-btn" onClick={()=>submit(true)}>{tr("Xem lời giải","Show solution")}</button>}
      </form>}
      <div id="round-feedback" role="status" aria-atomic="true">
        {invalid?<p className="warmup-error">{tr("Nhập số hoặc phân số có mẫu khác 0, ví dụ 2/3.","Enter a number or a fraction with a nonzero denominator, such as 2/3.")}</p>:
          solved?<p><strong>{mark==="shown"?tr("Lời giải","Solution"):tr("Chính xác!","Correct!")}</strong> {item.work}</p>:
          (showHint||mark==="missed")&&<p>{mark==="missed"&&<strong className="warmup-error">{tr("Chưa đúng. ","Try again. ")}</strong>}{item.hint}</p>}
      </div>
      <div className="warmup-actions">
        {solved&&<button type="button" className="practice-primary" ref={advance} onClick={()=>move({...sheet,index:index+1})}>
          {index===3?tr("Xem kết quả","See results"):tr("Câu tiếp","Next question")} →</button>}
        <button type="button" className="text-btn" onClick={event=>event.currentTarget.dispatchEvent(
          new CustomEvent("practice:draft",{detail:item.prompt,bubbles:true})
        )}>{tr("Hỏi gia sư","Ask the tutor")}</button>
      </div>
      {temporary&&<small>{tr("Trình duyệt đang chặn lưu tiến độ.","Browser storage unavailable. Keep this page open to retain progress.")}</small>}
    </div>
  </section>;
}
