import { useRef, useState } from "react";
import { SurveyMap } from "./SurveyMap.tsx";
import { missions as lessons, fromEntry, relatedValue, score, missionAnswer, survey, type Entry } from "./survey.ts";

const storage="bt.survey.practice.v1";
function completed():Set<number> {
  try {
    const raw:unknown=JSON.parse(localStorage.getItem(storage)??"[]");
    if(Array.isArray(raw)) return new Set(raw.filter(i=>Number.isInteger(i)&&!!lessons[i]));
  } catch { /* Optional storage. */ }
  return new Set();
}

export function SurveyPractice({vi,custom,active}:{vi:boolean;custom?:Entry;active:boolean}) {
  const missions=custom?fromEntry(custom):lessons;
  const prefix=custom?"svBook":"sv";
  const t=(a:string,b:string)=>vi?a:b;
  const f=(n:number)=>n.toLocaleString(vi?"vi":"en",{maximumFractionDigits:2});
  const [done,mark]=useState(()=>custom?new Set<number>():completed());
  const [temporary,warn]=useState(false);
  const [index,pick]=useState(()=>Math.max(0,missions.findIndex((_,i)=>!done.has(i))));
  const [attempts,write]=useState<Record<number,{value:string;result?:ReturnType<typeof score>;revealed?:boolean}>>({});
  const box=useRef<HTMLInputElement>(null);
  if(!active)return null;
  const attempt=attempts[index]??{value:""};
  const mission=missions[index]!;
  const {reading:r,question}=mission;
  const hill=r.kind==="tree";
  const inverse=question==="distance";
  const line=question==="slope";
  const foot=question==="foot";
  const delta="error" in mission?(mission.question==="low"?-mission.error:mission.error):0;
  const {h}=survey(r,0);
  const expected=missionAnswer(mission);
  const label=hill?t("Cây trên nền ngang","Tree on level ground"):t("Hai bờ thẳng song song","Straight parallel banks");
  const ask=delta?(hill
    ?delta<0?t("Chiều cao nhỏ nhất có thể của cây là bao nhiêu?","What is the minimum possible tree height?"):t("Chiều cao lớn nhất có thể của cây là bao nhiêu?","What is the maximum possible tree height?")
    :delta<0?t("Bề rộng nhỏ nhất có thể của sông là bao nhiêu?","What is the minimum possible river width?"):t("Bề rộng lớn nhất có thể của sông là bao nhiêu?","What is the maximum possible river width?")):
    foot?t("Từ A tới chân đường vuông góc H dài bao nhiêu mét?","How far is it from A to the perpendicular foot H?"):
    inverse?(hill?t("Bạn đứng cách gốc cây bao xa theo phương ngang?","How far from the trunk are you horizontally?"):
    t("Hai điểm ngắm A, B cách nhau bao nhiêu mét?","How far apart are stations A and B?")):
    line?t("Đường ngắm AC từ mắt đến ngọn cây dài bao nhiêu?","How long is the sight line AC from eye to treetop?"):
    hill?t("Chiều cao toàn cây BC bằng bao nhiêu?","What is the full tree height BC?"):
    t("Bề rộng CH của sông bằng bao nhiêu?","What is the river width CH?");
  const given=(inverse?(hill?"BC":"CH")+" = "+f(h):"d = "+f(r.d))+" m · α = "+f(r.alpha)+"° · "+
    (hill?"e = "+f(r.eye)+" m":"β = "+f(r.beta)+"°")+
    (delta?t(" · sai số mỗi góc ±"," · each angle ±")+f(Math.abs(delta))+"°":"");
  const desc=hill?t("Cây thẳng đứng trên nền ngang. Mắt A cao e, cách gốc B theo phương ngang một đoạn d. Góc nâng đến ngọn C là α.",
    "The tree is vertical on level ground. Eye A is at height e and horizontal distance d from base B. The angle of elevation to the top C is α."):
    t("Hai bờ thẳng, song song. A và B cách nhau d trên cùng một bờ. Hai góc của tam giác ABC tại A, B lần lượt là α, β. Mốc C trên bờ kia, CH vuông góc với AB.",
      "The banks are straight and parallel. A and B are d apart on one bank. The angles of triangle ABC at A and B are α and β. C is on the other bank, with CH perpendicular to AB.");
  const hint=delta?(delta<0?t("Dùng cận dưới của từng góc. Giữ nguyên các độ dài.","Use the lower limit of each angle. Keep lengths fixed."):
    t("Dùng cận trên của từng góc. Giữ nguyên các độ dài.","Use the upper limit of each angle. Keep lengths fixed.")):
    foot?t("Tính CH trước, rồi chia cho tan α. Chỉ làm tròn ở bước cuối.","First find CH, then divide by tan α. Round only at the end."):
    hill?line?t("AC là cạnh huyền. Tỉ số nào dùng cạnh kề d và cạnh huyền?","AC is the hypotenuse. Which ratio uses the adjacent side d and the hypotenuse?"):
    inverse?t("Trừ độ cao mắt khỏi BC trước khi dùng tan α.","Subtract eye height from BC before using tan α."):
      t("Tính phần trên tầm mắt rồi cộng e.","Find the rise above eye level, then add e."):
    t("AH = CH / tan α, BH = CH / tan β. Cộng hai đoạn để được d.","AH = CH / tan α and BH = CH / tan β. Their sum is d.");
  const formula=delta?(hill?"BC = "+f(r.eye)+" + "+f(r.d)+" tan "+f(r.alpha+delta)+"°":
    "CH = "+f(r.d)+" / (1/tan "+f(r.alpha+delta)+"° + 1/tan "+f(r.beta+delta)+"°)"):
    foot?"AH = d / (1 + tan α / tan β)":
    hill?line?"AC = d / cos α":inverse?"d = (BC − e) / tan α":"BC = e + d tan α":
    inverse?"d = CH (1/tan α + 1/tan β)":"CH = d / (1/tan α + 1/tan β)";
  const invalid=attempt.result==="invalid",ok=attempt.result==="correct",wrong=attempt.result==="wrong";
  const related=wrong?relatedValue(mission,attempt.value):null;
  const feedback=related?{
    nominal:t("Đây là kết quả khi góc đo đúng. ","This matches the estimate before allowing for angle error. ")+hint,
    otherBound:t("Đây là cận còn lại. ","This matches the other bound. ")+hint,
    rise:t("Đó là phần cây phía trên tầm mắt. Cộng thêm độ cao mắt e để được BC.","That is the rise above eye level. Add eye height e to get BC."),
    horizontal:t("Đó là khoảng cách ngang d. Đường ngắm AC là cạnh huyền nên dài hơn d.","That is the horizontal distance d. The hypotenuse AC is longer than d."),
    otherFoot:t("Kết quả này khớp với BH. Hãy lấy AB trừ BH để tìm AH.","That matches BH. Subtract BH from AB to get AH."),
    eye:t("Đó là khoảng cách nếu ngắm từ mặt đất. ","That is the distance for a sight taken at ground level. ")+hint
  }[related]:hint;
  const next=missions.map((_,j)=>(index+j+1)%missions.length).find(i=>!done.has(i)&&i!==index);
  function check(){
    const result=score(mission,attempt.value);
    write({...attempts,[index]:{...attempt,result}});
    if(result==="correct") {
      if(custom){mark(new Set([...done,index]));return;}
      const set=new Set([...completed(),...done,index]);
      mark(set);
      try { localStorage.setItem(storage,JSON.stringify([...set]));warn(false); }
      catch { warn(true); }
    }
  }
  return <section className="svMissions" aria-label={custom?t("Luyện từ sổ","Notebook practice"):t("Thử thách đo đạc","Survey challenges")}>
    {custom&&<p>{t("Bài từ sổ thực địa. Giữ nguyên các độ dài đã cho. Kết quả lượt này tính riêng với sáu thử thách.",
      "Notebook practice. Treat the given lengths as exact. This round is scored separately from the six challenges.")}</p>}
    <div className="svLine">
      <strong>{t("Đã giải","Solved")} · {done.size}/{missions.length}</strong>
      <div className="wbButtons" role="group" aria-label={t("Chọn bài","Choose challenge")}>
        {missions.map((_,i)=><button key={i} aria-pressed={i===index} onClick={()=>pick(i)}
          aria-label={t("Bài ","Challenge ")+(i+1)+(done.has(i)?t(", đã giải",", solved"):"")}>
          {i+1}{done.has(i)?" ✓":""}</button>)}
      </div>
    </div>
    <div className="wbSplit">
      <div className="svFigure">
        <div className="svLine"><b>{label}</b></div>
        <SurveyMap reading={r} description={label+". "+desc+" "+given}/>
        <div className="svCaption">{given}</div>
      </div>
      <div>
        <h3 id={prefix+"Ask"}>{index+1}. {ask}</h3>
        <p id={prefix+"Given"}>{desc} <strong>{given}</strong></p>
        <form className="svAnswer" onSubmit={e=>{e.preventDefault();check()}}>
          <label htmlFor={prefix+"Number"}>{t("Đáp số (m)","Answer (m)")}</label>
          <small id={prefix+"Rule"}>{t("Chọn DEG. Làm tròn đến 0,01 m, chỉ nhập số.","Use degrees (DEG). Round to 0.01 m and enter a number only.")}</small>
          <div className="wbButtons">
            <input ref={box} id={prefix+"Number"} inputMode="decimal" value={attempt.value} maxLength={20}
              aria-invalid={invalid||wrong} aria-describedby={["Ask","Given","Rule","Feedback"].map(s=>prefix+s).join(" ")}
              onChange={e=>write({...attempts,[index]:{value:e.target.value}})}/>
            <button className="svAction">{t("Kiểm tra","Check")}</button>
          </div>
        </form>
        <div role="status" id={prefix+"Feedback"}>
          {ok?t("Đúng rồi!","Correct!"):invalid?t("Nhập số mét không âm, không kèm đơn vị.","Enter a nonnegative number of metres without units."):
            wrong?t("Chưa đúng. ","Try again. ")+feedback:""}
          {ok&&done.size===missions.length&&(custom?t(" Bạn đã giải đủ các bài của lần đo này."," All tasks for this reading solved."):t(" Bạn đã giải đủ sáu bài."," All six challenges solved."))}
          {temporary&&t(" Tiến độ mới chỉ giữ trong phiên này."," New progress lasts for this session only.")}
        </div>
        {!ok&&!attempt.revealed&&<details key={index}><summary>{t("Gợi ý","Hint")}</summary>{hint}</details>}
        {(ok||attempt.revealed)&&<p className="svResult"><strong>{formula} ≈ {f(expected)} m</strong>
          {attempt.revealed&&!ok&&t("Xem đáp án chưa được tính là giải đúng.","Viewing a solution does not mark it solved.")}</p>}
        <div className="wbButtons">
          {!ok&&<button aria-expanded={!!attempt.revealed} onClick={()=>write({...attempts,[index]:{...attempt,revealed:!attempt.revealed}})}>
            {attempt.revealed?t("Ẩn lời giải","Hide solution"):t("Xem lời giải","Show solution")}</button>}
          {next!==undefined&&<button onClick={()=>{pick(next);requestAnimationFrame(()=>box.current?.focus())}}>
            {t("Bài chưa giải","Unsolved")} · {next+1} →</button>}
        </div>
      </div>
    </div>
  </section>;
}
