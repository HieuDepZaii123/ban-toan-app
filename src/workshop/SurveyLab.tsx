import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { worksheet } from "./surveySheet.ts";
import { StudyButton, type Study } from "./FigureStudy.tsx";
import { SurveyMap } from "./SurveyMap.tsx";
import { SurveyPractice } from "./SurveyPractice.tsx";
import {
  asCsv, compareStations, controls, fields, parseValue, readBook, record, starts, survey, tolerances,
  type Entry, type Key, type Mode, type Reading
} from "./survey.ts";
import "./workbench.css";
import "./survey.css";

type Props = {vi:boolean; reading:Reading};
const bookKey="bt.survey.book.v1";
function storedBook() {
  try { return localStorage.getItem(bookKey)??"[]"; }
  catch { return null; }
}
function listenBook(update:()=>void) {
  const changed=(e:StorageEvent)=>{if(e.key===bookKey||e.key===null)update()};
  window.addEventListener("storage",changed);
  window.addEventListener(bookKey,update);
  return ()=>{
    window.removeEventListener("storage",changed);
    window.removeEventListener(bookKey,update);
  };
}
function words(vi:boolean) {
  const t=(a:string,b:string)=>vi?a:b;
  const f=(n:number,places=2)=>n.toLocaleString(vi?"vi":"en",{maximumFractionDigits:places,useGrouping:false});
  const names={
    d:t("Khoảng cách ngang d","Horizontal distance d"),
    alpha:t("Góc ngắm α tại A","Sight angle α at A"),
    beta:t("Góc ngắm β tại B","Sight angle β at B"),
    eye:t("Độ cao mắt e","Eye height e")
  };
  const name=(r:Reading)=>r.kind==="tree"?t("Chiều cao cây","Tree height"):t("Bề rộng sông","River width");
  const data=(r:Reading)=> "d = "+f(r.d)+" m · α = "+f(r.alpha)+"° · "+
    (r.kind==="river"?"β = "+f(r.beta)+"°":"e = "+f(r.eye)+" m");
  return {t,f,names,name,data};
}

function surveyStudy(r:Reading) {
  const {h,x}=survey(r,0);
  const river=r.kind==="river";
  const caption=(vi:boolean)=>{
    const {t,name,data}=words(vi);
    const given=(river?t("A và B cách nhau d trên một bờ sông thẳng. C ở bờ song song bên kia. CH vuông góc với AB tại H. Góc trong tại A, B lần lượt là α, β.",
      "A and B are d apart on one straight bank. C lies on the parallel bank. CH is perpendicular to AB at H. Interior angles at A and B are α and β."):
      t("Cây BC thẳng đứng trên nền ngang. Mắt A cao e, cách gốc B theo phương ngang một đoạn d. Góc nâng từ A tới ngọn C là α.",
        "Tree BC is vertical on level ground. Eye A is at height e and horizontal distance d from base B. The angle of elevation from A to top C is α."))+" "+data(r);
    return {title:name(r),given,labels:[name(r)+" (m)",river?"AH (m)":"AC (m)"] as [string,string]};
  };
  const {title,given,labels}=caption(true);
  return {title,given,en:caption(false),tasks:[
    [labels[0],h,river?"CH = d / (1/tan α + 1/tan β)":"BC = e + d tan α"],
    river?[labels[1],x,"AH = d / (1 + tan α / tan β)"]:[labels[1],r.d/Math.cos(r.alpha*Math.PI/180),"AC = d / cos α"]
  ]} satisfies Study;
}

function Edit({reading:r,vi,change,cancel}:Props & {change:(r:Reading)=>void;cancel:()=>void}){
  const {t,f,names}=words(vi);
  const [draft,edit]=useState<Record<string,string>>(()=>Object.fromEntries(controls(r).map(([k,v])=>[k,f(v)])));
  const [checked,check]=useState(false);
  const errors=controls(r).filter(([k])=>parseValue(k,draft[k]!)===null);
  return <form className="svEdit" onSubmit={e=>{
    e.preventDefault();
    check(true);
    if(errors.length) {
      e.currentTarget.querySelector<HTMLInputElement>("#sv-"+errors[0]![0])?.focus();
      return;
    }
    const values=Object.fromEntries(controls(r).map(([k])=>[k,parseValue(k,draft[k]!)!]));
    change({...r,...values});
  }}>
    <p>{t("Dùng dấu phẩy hoặc chấm. Hình chỉ đổi khi bạn áp dụng số đo.","Use a comma or decimal point. The diagram changes when you apply your readings.")}</p>
    {controls(r).map(([k])=>{
      const {min,max,unit}=fields[k],bad=checked&&errors.some(([field])=>field===k);
      return <div key={k}>
        <label htmlFor={"sv-"+k}>{names[k]} ({unit})</label>
        <input id={"sv-"+k} inputMode="decimal" value={draft[k]} maxLength={18} aria-invalid={bad}
          aria-describedby={"sv-rule-"+k} onChange={e=>edit({...draft,[k]:e.target.value})}/>
        <small id={"sv-rule-"+k}>{bad?t("Cần sửa. ","Fix this value. "):""}
          {f(min)}–{f(max)} {unit} · {t("Tối đa ","Up to ")}{k==="eye"?t("2 chữ số thập phân","2 decimal places"):t("1 chữ số thập phân","1 decimal place")}</small>
      </div>;
    })}
    <div role="alert">{checked&&errors.length>0&&t("Kiểm tra lại số đo được đánh dấu.","Check the marked readings.")}</div>
    <div className="wbButtons"><button className="svAction">{t("Áp dụng số đo","Apply readings")}</button>
      <button type="button" onClick={cancel}>{t("Hủy","Cancel")}</button></div>
  </form>;
}

function Proof({reading:r,vi}:Props) {
  const {t,f}=words(vi);
  const {h,x}=survey(r,0);
  return <details className="svDetails">
    <summary>{t("Tự suy ra công thức","Derive the formula")}</summary>
    {r.kind==="river"?<>
      <p>{t("Giả sử hai bờ thẳng, song song. A, B trên cùng một bờ, C trên bờ kia. H là hình chiếu vuông góc của C xuống AB. Hai góc nhọn nên H ở giữa A và B.",
        "Assume straight, parallel banks. A and B are on one bank and C is on the other. H is the perpendicular foot from C to AB. Both angles are acute, so H lies between A and B.")}</p>
      <ol>
        <li>{t("Gọi h = CH. Trong hai tam giác vuông, tan α = h/AH và tan β = h/BH.","Let h = CH. In the right triangles, tan α = h/AH and tan β = h/BH.")}</li>
        <li>d = AH + BH = h(1/tan α + 1/tan β).</li>
        <li>h = {f(r.d)} / (1/tan {f(r.alpha)}° + 1/tan {f(r.beta)}°) ≈ <b>{f(h)} m</b>.</li>
      </ol>
      <p>{t("Kiểm tra","Check")} · AH ≈ {f(x)} m, BH ≈ {f(r.d-x)} m. AH + BH = {f(r.d)} m.</p>
      <p>{t("Nếu bờ cong hoặc C nằm sâu trong đất liền, CH chỉ là khoảng cách từ C đến đường thẳng AB.","For curved banks or an inland C, CH measures only the distance from C to the line AB.")}</p>
    </>:<>
      <p>{t("Cây thẳng đứng trên nền ngang. A là mắt người đo, B là gốc, C là ngọn. Đường ngang qua A cắt thân cây ở độ cao e. Góc α được đo từ đường ngang hướng lên ngọn cây.",
        "The tree is vertical on level ground. A is the eye, B the base and C the top. The horizontal through A meets the trunk at height e. Measure α upwards from that horizontal.")}</p>
      <ol>
        <li>tan α = (BC − e)/d.</li>
        <li>{t("Phần cao hơn mắt","Rise above eye level")} · d tan α ≈ {f(h-r.eye)} m.</li>
        <li>BC = {f(r.eye)} + {f(r.d)} tan {f(r.alpha)}° ≈ <b>{f(h)} m</b>.</li>
      </ol>
      <p>{t("Dùng khoảng cách ngang d, tránh dùng đường ngắm AC hoặc khoảng cách trên sườn dốc.","Use the horizontal distance d. The sight line AC and a distance along a slope are different quantities.")}</p>
    </>}
    <small>{t("Chọn DEG trên máy tính. Các góc nằm giữa 0° và 90° nên tan dương, hữu hạn. Chỉ làm tròn kết quả khi hiển thị.",
      "Use degree mode (DEG). All angles are between 0° and 90°, so their tangents are positive and finite. Only displayed values are rounded.")}</small>
  </details>;
}

function Uncertainty({reading:r,vi,error,setError}:Props & {error:number;setError:(n:number)=>void}) {
  const {t,f}=words(vi);
  const {low,h,high,span}=survey(r,error);
  const rows=compareStations(r,error);
  const max=Math.max(...rows.map(v=>v.span));
  const shortest=Math.min(...rows.filter(v=>v.inRange).map(v=>v.span));
  return <div className="svUncertainty">
    <div className="svLine"><h3>{t("Nếu đọc lệch góc?","What if the angle is off?")}</h3>
      <div className="wbButtons" role="group" aria-label={t("Sai số tối đa của mỗi góc","Maximum error per angle")}>
        {tolerances.map(n=><button key={n} aria-pressed={n===error} onClick={()=>setError(n)}>{n?"±":""}{f(n)}°</button>)}
      </div>
    </div>
    <p>{r.kind==="river"?t("Giả sử AB đo đúng. Mỗi góc có thể lệch độc lập trong mức đã chọn.","Assume AB is exact. Each angle can vary independently within the selected limit."):
      t("Giả sử khoảng cách ngang và độ cao mắt đo đúng. Chỉ góc nâng có sai số.","Assume exact horizontal distance and eye height. Only the elevation angle varies.")}</p>
    {error===0?<p role="status">{t("Góc chính xác trong mô hình. Chọn ±1° để thử sai số.","Exact angles in the model. Select ±1° to test angle error.")}</p>:<>
      <p role="status">{t("Khoảng kết quả có thể có","Possible range")} ≈ <strong>{f(low)}–{f(high)} m</strong>
        {" "}({t("giảm","down")} {f(h-low,3)} m, {t("tăng","up")} {f(high-h,3)} m).</p>
      <details className="svDetails">
        <summary>{t("Đổi chỗ đứng có giảm sai số không?","Would moving reduce the error?")}</summary>
        <p>{r.kind==="river"?t("Giữ nguyên C và H. Thu hoặc giãn AH và BH theo cùng tỉ lệ. Hai máy vẫn ở hai phía của H.",
          "Keep C and H fixed. Scale AH and BH by the same factor, with the stations on opposite sides of H."):
          t("Giữ nguyên cây và độ cao mắt. Thử ba khoảng cách tới gốc cây.","Keep the tree and eye height fixed. Try three distances to the trunk.")}</p>
        <p>{t("Thanh ngắn hơn cho khoảng kết quả hẹp hơn. Các vị trí giả định dùng góc tính lại trước khi làm tròn.",
          "A shorter bar means a narrower possible range. The simulated stations use recalculated, unrounded angles.")}</p>
        {rows.map(({factor,sight,inRange,span:width})=><div className="svBar" key={factor}>
          <div className="svLine"><span>{factor===1?<strong>{t("Hiện tại","Current")}</strong>:"× "+f(factor)}
            {" · d = "}{f(sight.d,3)} m</span><strong>≈ {f(width,3)} m</strong></div>
          <div aria-hidden="true"><i style={{width:(width/max*100)+"%",background:factor===1?"var(--accent)":"var(--ink)"}}/></div>
          <small>α ≈ {f(sight.alpha)}° {sight.kind==="river"&&" · β ≈ "+f(sight.beta)+"°"}
            {!inRange?t(" · Ngoài giới hạn nhập số đo"," · Outside the input range"):
              width<=shortest+1e-10&&<strong>{t(" · Hẹp nhất trong các vị trí hợp lệ"," · Narrowest of these in-range positions")}</strong>}</small>
        </div>)}
        <p>{t("Vì tan tăng trên (0°, 90°), kết quả nhỏ nhất khi mọi góc cùng ở cận dưới và lớn nhất khi cùng ở cận trên. Độ rộng là hiệu hai kết quả, ở vị trí hiện tại khoảng ",
          "Since tan increases on (0°, 90°), the minimum occurs with all angles at their lower limits and the maximum with all at their upper limits. Their difference at the current position is about ")}
          {f(span,3)} m. {t("Đây là giới hạn theo giả thiết về sai số, không biểu thị xác suất.","These bounds follow from the error assumption and carry no probability.")}</p>
      </details>
    </>}
  </div>;
}

export default function SurveyLab({lang}:{lang:"vi"|"en"}) {
  const vi=lang==="vi";
  const {t,f,data,name,names}=words(vi);
  const [mode,choose]=useState<Mode|"practice"|"notebook">("river");
  const [round,startRound]=useState<{id:number;entry:Entry}|null>(null);
  const bookPanel=useRef<HTMLDetailsElement>(null);
  const [readings,store]=useState<Record<Mode,Reading>>(starts);
  const [manual,enter]=useState(false);
  const [error,tolerance]=useState(1);
  const rawBook=useSyncExternalStore(listenBook,storedBook,()=>"[]");
  const [pending,queue]=useState<Entry[]>([]);
  const book=useMemo(()=>pending.reduceRight(record,readBook(rawBook??"[]")),[rawBook,pending]);
  const downloads=useMemo(()=>book.length?{
    csv:"data:text/csv;charset=utf-8,"+encodeURIComponent(asCsv(book,vi)),
    sheet:"data:text/html;charset=utf-8,"+encodeURIComponent(worksheet(book,vi))
  }:null,[book,vi]);
  const [saved,setStatus]=useState<"saved"|"temporary"|"restored"|null>(null);
  const editor=useRef<HTMLButtonElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    // The lazy tool may mount after the browser has already looked up the fragment.
    if(window.location.hash==="#svTitle")heading.current?.scrollIntoView?.({block:"start"});
  },[]);
  const measuring=mode==="river"||mode==="tree";
  const r=readings[measuring?mode:"river"];
  const river=r.kind==="river";
  const study=useMemo(()=>surveyStudy(r),[r]);
  const [,h,formula]=study.tasks[0]!;
  const given=vi?study.given:study.en.given;
  function update(next:Reading) {
    store(old=>({...old,[next.kind]:next}));
    setStatus(null);
  }
  function slide(k:Key,n:number) { update({...r,[k]:n}); }
  function closeEditor() {
    enter(false);
    requestAnimationFrame(()=>editor.current?.focus());
  }
  function save() {
    // Another tab may have saved a measurement before its storage event arrives.
    // If the write fails, keep only unsaved readings in a separate session queue.
    const entries=record(pending,{reading:r,error});
    try {
      const latest=localStorage.getItem(bookKey)??"[]";
      const next=entries.reduceRight(record,readBook(latest));
      localStorage.setItem(bookKey,JSON.stringify(next));
      queue([]);
      setStatus("saved");
      window.dispatchEvent(new Event(bookKey));
    } catch {
      queue(entries);
      setStatus("temporary");
    }
  }
  function practice(entry:Entry) {
    startRound(old=>({id:(old?.id??0)+1,entry}));
    choose("notebook");
    enter(false);
    if(bookPanel.current)bookPanel.current.open=false;
    requestAnimationFrame(()=>{heading.current?.focus();heading.current?.scrollIntoView?.({block:"start"})});
  }
  function restore(item:Entry) {
    choose(item.reading.kind);
    update(item.reading);
    tolerance(item.error);
    enter(false);
    setStatus("restored");
    requestAnimationFrame(()=>{heading.current?.focus();heading.current?.scrollIntoView?.({block:"start"})});
  }
  return <section className="wbLab svLab" aria-labelledby="svTitle">
    <div className="svLine svHead">
      <h2 id="svTitle" tabIndex={-1} ref={heading}>{t("Trạm đo","Survey station")}</h2>
      <div className="wbButtons" role="group" aria-label={t("Chế độ đo","Survey mode")}>
        {(["river","tree","practice"] as const).map(k=><button key={k} aria-pressed={mode===k}
          onClick={()=>{choose(k);enter(false);setStatus(null)}}>{k==="practice"?t("6 thử thách","6 challenges"):name(starts[k])}</button>)}
        {round&&<button aria-pressed={mode==="notebook"} onClick={()=>{choose("notebook");enter(false);setStatus(null)}}>
          {t("Luyện từ sổ","Notebook practice")}</button>}
      </div>
    </div>
    <SurveyPractice vi={vi} active={mode==="practice"}/>
    {round&&<SurveyPractice key={round.id} vi={vi} active={mode==="notebook"} custom={round.entry}/>}
    {measuring&&<>
      <p>{river?t("Không cần sang bờ bên kia. Đo AB dọc bờ và ngắm cùng một mốc C từ hai đầu. Sông rộng bao nhiêu?",
        "Stay on one bank. Measure AB along it and sight the same marker C from both ends. How wide is the river?"):
        t("Đứng cách gốc B một đoạn d. Từ mắt A, ngắm ngọn C. Cây cao bao nhiêu nếu tính cả phần dưới tầm mắt?",
        "Stand a distance d from the trunk B. Sight the top C from eye level A. How tall is the tree including the part below eye level?")}</p>
      <div className="wbSplit">
        <div className="svFigure">
          <div className="svLine"><span>{river?t("Nhìn từ trên xuống","Plan view"):t("Nhìn từ bên","Side view")}</span>
            <b>{river?"CH":"BC"} ≈ {f(h)} m</b></div>
          <SurveyMap reading={r} description={given+" "+name(r)+" ≈ "+f(h)+" m"} change={manual?undefined:update}/>
          <div className="svCaption">{manual?t("Hình đang giữ số đo trước khi chỉnh.","Diagram shows the last applied readings."):
            river?t("Kéo C hoặc chỉnh góc. Đường đứt nét CH vuông góc với bờ AB.","Drag C or adjust the angles. Dashed CH is perpendicular to bank AB."):
            t("Kéo C lên hoặc xuống. Góc α tính từ đường ngang qua A.","Drag C up or down. Angle α starts at the horizontal through A.")}</div>
        </div>
        <div className="svControls">
          {manual?<Edit reading={r} vi={vi} cancel={closeEditor} change={next=>{update(next);closeEditor()}}/>:<>
            {controls(r).map(([k,n])=><label key={k}><span className="svLine">{names[k]} <b>{f(n)} {fields[k].unit}</b></span>
              <input type="range" min={fields[k].min} max={fields[k].max} step={fields[k].step}
                aria-label={names[k]} aria-valuetext={f(n)+" "+fields[k].unit}
                value={n} onChange={e=>slide(k,e.target.valueAsNumber)}/>
            </label>)}
            <div className="svResult" role="status"><strong>{name(r)} ≈ {f(h)} m</strong><span>{formula}</span></div>
            <div className="wbButtons">
              <button className="svAction" onClick={save}>{t("Ghi vào sổ","Record")}</button>
              <button ref={editor} onClick={()=>{enter(true);requestAnimationFrame(()=>document.getElementById("sv-d")?.focus())}}>{t("Nhập số đo","Enter readings")}</button>
              <button onClick={()=>{update(starts[r.kind]);tolerance(1)}}>{t("Đặt lại","Reset")}</button>
              {(saved==="saved"||saved==="temporary")&&<button onClick={()=>practice({reading:r,error})}>
                {t("Luyện ngay","Practice now")}</button>}
            </div>
            <div role="status">{saved==="saved"?t("Đã ghi vào sổ trên trình duyệt.","Recorded in this browser."):saved==="temporary"?t("Chỉ lưu được trong phiên này.","Saved for this session only."):
              saved==="restored"?t("Đã mở lại số đo.","Readings restored."):""}</div>
          </>}
        </div>
      </div>
      <Proof reading={r} vi={vi}/>
      <Uncertainty reading={r} vi={vi} error={error} setError={v=>{tolerance(v);setStatus(null)}}/>
      <StudyButton data={study}/>
    </>}
    <details ref={bookPanel} className="svDetails svBook">
      <summary>{t("Sổ thực địa","Field notebook")} · {book.length}/12</summary>
      <p>{t("Sổ giữ 12 bộ số đo khác nhau gần nhất trên trình duyệt. Ghi lại cùng số đo và sai số sẽ đưa dòng đó lên đầu.",
        "The notebook keeps the last 12 distinct readings in this browser. Recording the same values and error moves the entry to the top.")}</p>
      {pending.length>0&&<p>{t("Có số đo chỉ lưu được trong phiên này. Tải tệp trước khi đóng trang.","Some readings are only available for this session. Download before leaving.")}</p>}
      {downloads?<><div className="svLine">
        <a download="Ban-Toan-phieu-thuc-dia.html" href={downloads.sheet}>
          {t("Tải phiếu bài tập để in","Download printable worksheet")}</a>
        <a download="Ban-Toan-so-do.csv" href={downloads.csv}>
          {t("Tải bảng số đo CSV","Download readings as CSV")}</a></div>
        {book.map(({reading:v,error:e},i)=>{
          const row=survey(v,e);
          return <div key={i} className="svLine svEntry">
            <div><strong>{name(v)} ≈ {f(row.h)} m</strong> · ±{f(e)}°<br/>{data(v)}<br/>
              <small>{t("Khoảng","Range")} ≈ {f(row.low)}–{f(row.high)} m</small></div>
            <div className="wbButtons"><button onClick={()=>restore({reading:v,error:e})}>{t("Mở lại","Restore")} #{i+1}</button>
              <button onClick={()=>practice({reading:v,error:e})}>{t("Luyện từ số đo","Practice reading")} #{i+1}</button></div>
          </div>;
        })}
      </>:<p>{t("Chọn Ghi vào sổ để tạo phiếu bài tập từ chính số đo của bạn.","Choose Record to build a worksheet from your own measurements.")}</p>}
    </details>
  </section>;
}
