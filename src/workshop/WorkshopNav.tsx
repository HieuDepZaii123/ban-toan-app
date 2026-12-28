import { useRef, useState } from "react";
import { grade, matches, trail, type ToolId } from "./workshopTrail.ts";
import "./workbench.css";

type Tool = {id:ToolId;label:readonly [string,string];icon:string;group:readonly [string,string]};
const key="bt.workshop.practice.v1";
function saved(){
  try{
    const ids:unknown=JSON.parse(localStorage.getItem(key)??"[]");
    return Array.isArray(ids)?new Set<ToolId>(ids.filter(id=>typeof id==="string" && Object.hasOwn(trail,id))):new Set<ToolId>();
  }catch{return new Set<ToolId>()}
}
export function WorkshopNav({tools,id,lang,select}:{tools:Tool[];id:ToolId;lang:"vi"|"en";select:(id:ToolId)=>void}){
  const vi=lang==="vi", n=vi?0:1, t=(a:string,b:string)=>vi?a:b;
  const [query,search]=useState("");
  const [folded,fold]=useState(false);
  const [practice,open]=useState(false);
  const [done,mark]=useState(saved);
  const [temporary,warn]=useState(()=>{
    try{localStorage.getItem(key);return false}catch{return true}
  });
  const [attempts,save]=useState<Partial<Record<ToolId,{value:string;result?:ReturnType<typeof grade>}>>>({});
  const input=useRef<HTMLInputElement>(null);
  const box=useRef<HTMLInputElement>(null);
  const index=tools.findIndex(item=>item.id===id);
  const active=tools[index]!;
  const found=tools.filter(item=>matches(item.id,[...item.label,...item.group].join(" "),query));
  const task=trail[id];
  const attempt=attempts[id]??{value:""};
  const next=[...tools.slice(index+1),...tools.slice(0,index)].find(item=>!done.has(item.id));
  const searching=!!query.trim();
  function goToTool() {
    const active=document.getElementById("wbActive");
    active?.focus();
    active?.scrollIntoView?.({block:"start"});
  }
  function choose(tool:ToolId,focus=false){
    search("");select(tool);
    if(focus) requestAnimationFrame(goToTool);
  }
  function check(){
    const result=grade(id,attempt.value);
    save({...attempts,[id]:{...attempt,result}});
    if(result==="correct"){
      const completed=new Set([...done,...saved(),id]);
      mark(completed);
      try{localStorage.setItem(key,JSON.stringify([...completed]));warn(false)}
      catch{warn(true)}
    }
  }
  const invalid=attempt.result==="invalid";
  const correct=attempt.result==="correct";
  return <div className="workshopNav" data-folded={folded&&!searching} data-filter={searching}>
    <button className="wbSkip" type="button" onClick={goToTool}>{t("Tới công cụ đang mở","Skip to current tool")} · {active.label[n]}</button>
    <div className="wbBar">
      <input ref={input} type="search" value={query} aria-label={t("Tìm công cụ","Find a tool")}
        placeholder={t("Tìm công cụ, thử “gương”","Find a tool, try “mirror”")}
        onChange={e=>search(e.target.value)}
        onKeyDown={e=>{
          if(e.key==="Escape")search("");
          if(e.key==="Enter" && !e.nativeEvent.isComposing && found.length===1)choose(found[0]!.id,true);
        }}/>
      <button className="wbFold" aria-expanded={!folded||searching} aria-controls="wbTools" onClick={()=>{
        if(searching){search("");fold(true)}else fold(!folded)
      }}>{folded&&!searching?t("Hiện công cụ","Show tools"):t("Thu gọn","Collapse")}</button>
      <button aria-expanded={practice} aria-controls="wbPractice" onClick={()=>{
        open(!practice);
        if(!practice)requestAnimationFrame(()=>box.current?.focus());
      }}>
        {t("Tự kiểm","Quick check")} · {done.size}/{tools.length} {practice?"▴":"▾"}</button>
    </div>
    {searching && <div className="wbResult">
      <span role="status">{found.length?found.length+t(" kết quả"," results"):t("Không tìm thấy. Thử “góc” hoặc “mặt cắt”.","No matches. Try “angle” or “slice”.")}</span>
      <button onClick={()=>{search("");input.current?.focus()}}>{t("Xóa bộ lọc","Clear filter")}</button>
    </div>}
    <div id="wbTools" className="read-switch workshopTools" role="group" aria-label={t("Công cụ Xưởng hình","Workshop tools")}>
      {found.map(tool=><button type="button" key={tool.id} aria-pressed={id===tool.id} onClick={()=>choose(tool.id,searching)}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={tool.icon}/>
        </svg>{tool.label[n]}{done.has(tool.id)&&<span aria-hidden="true">✓</span>}
      </button>)}
    </div>
    <select aria-label={t("Chọn công cụ","Choose tool")} value={id} onChange={e=>choose(e.target.value as ToolId)}>
      {tools.map(tool=><option key={tool.id} value={tool.id}>{tool.label[n]}{done.has(tool.id)?" ✓":""}</option>)}
    </select>
    {folded&&!searching && <strong className="wbCurrent">{active.group[n]} · {active.label[n]}</strong>}
    <section id="wbPractice" hidden={!practice} className="wbPractice" aria-label={t("Bài tự kiểm","Quick exercise")}>
      <strong>{active.label[n]} · {done.has(id)?t("Đã giải","Solved"):t("Thử sức","Try it")}</strong>
      <p id="wbPrompt">{task.prompt[n]}</p>
      <form onSubmit={e=>{e.preventDefault();check()}}>
        <label>{t("Đáp số","Answer")}
          <input ref={box} type="text" inputMode="decimal" maxLength={28} value={attempt.value}
            aria-invalid={invalid||attempt.result==="wrong"} aria-describedby="wbPrompt wbResponse"
            onChange={e=>save({...attempts,[id]:{value:e.target.value}})}/>
        </label>
        <button>{t("Chấm bài","Check answer")}</button>
        {next && <button type="button" onClick={()=>{choose(next.id);requestAnimationFrame(()=>box.current?.focus())}}>
          {t("Bài tiếp","Next")} · {next.label[n]} →</button>}
      </form>
      <div role="status" id="wbResponse">{attempt.result && (correct?t("Đúng! ","Correct! ")+task.solution[n]:
        invalid?t("Nhập một số không âm, không kèm đơn vị. Có thể dùng dấu phẩy hoặc chấm.","Enter a nonnegative number without units. Use a comma or point for decimals."):
        t("Chưa đúng. ","Try again. ")+task.hint[n])}</div>
      {!correct && <details key={id}><summary>{t("Xem gợi ý","Show hint")}</summary>{task.hint[n]}</details>}
      {done.size===tools.length && <strong>{t("Đã giải đủ mọi bài tự kiểm.","All checks complete.")}</strong>}
      <small>{temporary?t("Trình duyệt chặn lưu. Tiến độ chỉ còn trong phiên này.","Storage blocked. Progress lasts for this session only."):
        t("Tiến độ tự kiểm được lưu trên trình duyệt này.","Check progress is saved in this browser.")}</small>
    </section>
  </div>;
}
