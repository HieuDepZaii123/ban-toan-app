import { useEffect, useRef } from "react";
import {
  baseNames, firstId, free, hidden, kindOf, operations, pointName, references,
  secondId, stepColor, type Shape,
} from "./buildSteps.ts";
import { Measurements } from "./StepPanel.tsx";
import "./stepReplay.css";

import type { useStepReplay } from "./useStepReplay.ts";

function explain(row:number[], index:number, shape:Shape, vi:boolean) {
  const t = (v:string,e:string)=>vi?v:e;
  const [a,b,c,d] = references(row).map(pointName);
  const p = pointName(firstId(index)), q = pointName(secondId(index));
  const pair = shape.second ? p+" "+t("và","and")+" "+q : p;
  switch (kindOf(row[0]!)) {
    case 0: return t(p+" là trung điểm của đoạn "+a+b+".",p+" is the midpoint of segment "+a+b+".");
    case 1: return t("Nối "+a+" với "+b+" bằng một đoạn thẳng.","Join "+a+" to "+b+" with a segment.");
    case 2: return t("Vẽ đường tròn tâm "+a+" đi qua "+b+".","Draw the circle centered at "+a+" through "+b+".");
    case 3: return t("Chiếu vuông góc "+a+" lên đường thẳng "+b+c+" để được "+p+".","Project "+a+" perpendicularly onto line "+b+c+" to get "+p+".");
    case 4: return t("Lấy "+p+" đối xứng với "+a+" qua tâm "+b+".","Reflect "+a+" about point "+b+" to get "+p+".");
    case 5: return t("Hai đường thẳng "+a+b+" và "+c+d+" cắt nhau tại "+p+".","Lines "+a+b+" and "+c+d+" intersect at "+p+".");
    case free: return t("Đặt điểm "+p+" tại ","Place "+p+" at ")+"("+row[1]+", "+row[2]+") px"+t(", tính từ góc trên trái.",", from the top left.");
    case 7: return t("Nối ba đỉnh theo thứ tự ","Connect the vertices in order ")+[a,b,c,a].join(" → ")+".";
    case 8: return t("Nối bốn đỉnh theo thứ tự ","Connect the vertices in order ")+[a,b,c,d,a].join(" → ")+".";
    case 9: return t("Dựng hình vuông ","Construct square ")+a+b+p+q+t(" trên cạnh "," on side ")+a+b+".";
    case 10: return t("Dựng đỉnh "+p+" để "+a+b+c+p+" là hình bình hành.","Complete parallelogram "+a+b+c+p+" with vertex "+p+".");
    case 11: return t("Dựng đường tròn qua "+a+", "+b+", "+c+". Tâm "+p+" cách đều ba điểm.","Draw the circle through "+a+", "+b+", "+c+". Its center "+p+" is equidistant from all three.");
    case 12: return t("Tìm giao điểm của đường thẳng "+a+b+" và đường tròn tâm "+c+" qua "+d+".","Intersect line "+a+b+" with the circle centered at "+c+" through "+d+".")
      + " "+t("Kết quả là ","The result is ")+pair+".";
    case 13: return t("Hai đường tròn tâm "+a+" qua "+b+" và tâm "+c+" qua "+d+" gặp nhau tại "+pair+".","The circles centered at "+a+" through "+b+" and at "+c+" through "+d+" meet at "+pair+".");
    case 14: return t("Lấy "+p+" đối xứng với "+a+" qua đường thẳng "+b+c+".","Reflect "+a+" in line "+b+c+" to get "+p+".");
    case 15: return t("Dựng tam giác đều ","Build equilateral triangle ")+a+b+p+t(" trên cạnh "," on side ")+a+b+".";
    case 16: return t("Dựng hình chữ nhật "+a+b+p+q+" sao cho đường thẳng "+p+q+" đi qua "+c+".","Construct rectangle "+a+b+p+q+" so that line "+p+q+" passes through "+c+".");
    case 17: return t("Từ "+c+" kẻ hai tiếp tuyến đến đường tròn tâm "+a+" qua "+b+". Hai tiếp điểm là "+pair+".","From "+c+", draw tangents to the circle centered at "+a+" through "+b+". They touch at "+pair+".");
    case 18: return t("Đo góc "+a+b+c+" tại "+b+". Hai tia là "+b+a+" và "+b+c+".","Measure angle "+a+b+c+" at "+b+" between rays "+b+a+" and "+b+c+".");
  }
}

type Props = {
  replay: ReturnType<typeof useStepReplay>;
  rows: number[][];
  shapes: (Shape|null)[];
  vi: boolean;
  parent: number;
};

export function StepReplay({replay,rows,shapes,vi,parent}: Props) {
  const {at,playing,toggle,seek,speed,setSpeed} = replay;
  const t = (v:string,e:string)=>vi?v:e;
  const list = useRef<HTMLOListElement>(null);
  const progress = useRef<HTMLInputElement>(null);
  function jump(step:number) {
    seek(step);
    // On phones the step list can be a full screen below the figure.
    const board = progress.current?.closest(".studioGrid")?.querySelector("svg[data-replay]");
    if (board && board.getBoundingClientRect().top<0) {
      progress.current?.focus({preventScroll:true});
      board.scrollIntoView?.({block:"start"});
    }
  }
  useEffect(()=>{
    const el = list.current;
    if (!el) return;
    if (!at) { el.scrollTop = 0; return; }
    const current = el.children[at-1] as HTMLElement|undefined;
    if (!current) return;
    const bottom = current.offsetTop+current.offsetHeight;
    if (current.offsetTop < el.scrollTop) el.scrollTop = current.offsetTop;
    else if (bottom > el.scrollTop+el.clientHeight) el.scrollTop = bottom-el.clientHeight;
  },[at]);
  if (at === null) return null;
  const row = rows[at-1], shape = shapes[at-1];
  const sources = [...new Set(row ? references(row) : [])].filter(id=>id>=baseNames.length);
  const title = (r:number[])=>operations[kindOf(r[0]!)]![vi?0:1];
  const step = t("Bước ","Step ");
  return <section className="stepReplay" aria-label={t("Xem lại quá trình dựng hình","Construction replay")}>
    <div className="replayHead">
      <strong>{step}{at} / {rows.length}</strong>
      <select aria-label={t("Tốc độ phát","Playback speed")} value={speed} onChange={e=>setSpeed(+e.target.value)}>
        {[0.5,1,1.5,2].map(rate=><option key={rate} value={rate}>{rate}×</option>)}
      </select>
    </div>
    <input ref={progress} type="range" min={0} max={rows.length} value={at} aria-label={t("Tiến trình dựng hình","Construction progress")}
      aria-valuetext={step+at+" / "+rows.length} onChange={e=>seek(+e.target.value)}/>
    <div className="replayTransport">
      <button type="button" disabled={!at} onClick={()=>seek(at-1)} aria-label={t("Bước trước","Previous step")}>←</button>
      <button type="button" onClick={toggle}>{playing?t("Tạm dừng","Pause"):at===rows.length?t("Phát lại","Replay"):t("Phát","Play")}</button>
      <button type="button" disabled={at===rows.length} onClick={()=>seek(at+1)} aria-label={t("Bước tiếp theo","Next step")}>→</button>
    </div>
    <div className="replayNote" aria-live="polite" aria-atomic="true" style={{borderColor:at?stepColor(at-1):undefined}}>
      <h3>{parent>=0 ? t("Hình bình hành Varignon","Varignon parallelogram") : row ? title(row) : t("Hình ban đầu","Starting figure")}</h3>
      <p>{!row ? t("Bắt đầu với A, B, C và các lớp đang bật.","Start with A, B, C and the visible layers.")
        : shape ? explain(row,at-1,shape,vi) : t("Không dựng được. Hãy kiểm tra các điểm và bước trước.","Undefined. Check the inputs and earlier steps.")}</p>
      {parent>=0 && <p>{t(
        "Theo định lý đường trung bình, mỗi cặp cạnh đối song song với cùng một đường chéo của tứ giác ban đầu. Diện tích hình bình hành bằng một nửa diện tích tứ giác đó.",
        "By the midpoint theorem, each pair of opposite sides is parallel to the same diagonal of the original quadrilateral. This parallelogram has half its area."
      )}</p>}
      {shape && <Measurements shape={shape}/>}
      {parent>=0 && <small>{t("Diện tích ở bước ","Area at step ")}{parent+1} ≈ {shapes[parent]!.area!.toFixed(2)}</small>}
      {parent>=0 && <label className="replayGuide">
        <input type="checkbox" checked={replay.guides} onChange={e=>replay.setGuides(e.target.checked)}/>
        {t("Hiện hai đường chéo","Show both diagonals")}
      </label>}
      {row && hidden(row[0]!) && <small>{t("Bước này đang ẩn.","This step is hidden.")}</small>}
    </div>
    {sources.length>0 && <div className="replaySources">
      <span>{t("Về bước tạo điểm","Go to source step")}</span>
      {sources.map(id=>{
        const source = 1+id-(id>=secondId(0)?secondId(0):firstId(0));
        return <button type="button" key={id} onClick={()=>jump(source)}
          aria-label={pointName(id)+" · "+step+source}>{pointName(id)}</button>;
      })}
    </div>}
    <ol ref={list} aria-label={t("Chuyển đến bước","Jump to step")}>
      {rows.map((r,i)=><li key={i}>
        <button type="button" aria-current={at===i+1?"step":undefined} onClick={()=>jump(i+1)}>
          <span style={{borderColor:stepColor(i)}}>{i+1}</span>
          <span>{title(r)}{shapes[i]?.point && " · "+pointName(firstId(i))}{shapes[i]?.second && ", "+pointName(secondId(i))}{!shapes[i] ? t(" (chưa xác định)"," (undefined)") : hidden(r[0]!) ? t(" (ẩn)"," (hidden)") : ""}</span>
        </button>
      </li>)}
    </ol>
  </section>;
}
