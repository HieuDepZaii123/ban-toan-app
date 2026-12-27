import { useEffect, useRef } from "react";
import {
  stepColor, operations, limit, free, kindOf, toggleCode, hidden, firstId, secondId,
  pointName, references, stepInUse, removeStep, unit, type Shape,
} from "./buildSteps.ts";
import type { StepEditor } from "./useStepEditor.ts";
import "./stepPanel.css";

type Props = {
  rows: number[][];
  shapes: (Shape | null)[];
  editor: StepEditor;
  change: (rows: number[][]) => void;
  vi: boolean;
  undo?: () => void;
  redo?: () => void;
};

export function StepPanel({rows,shapes,editor,change,vi,undo,redo}: Props) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const node = list.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [rows.length]);
  const {op,refs,xy,editing,picking,options,valid,full,candidate} = editor;
  const form = useRef<HTMLSelectElement>(null);
  const t = (a:string,b:string) => vi ? a : b;
  const labels: Record<number,string[]> = {
    2:[t("Tâm","Center"),t("Qua","Through")],
    3:[t("Điểm","Point"),"d₁","d₂"],
    4:[t("Điểm","Point"),t("Tâm","Center")],
    5:["d₁","d₂","e₁","e₂"],
    12:["d₁","d₂",t("Tâm","Center"),t("Qua","Through")],
    14:[t("Điểm","Point"),"d₁","d₂"],
    16:[t("Đầu","Start"),t("Cuối","End"),t("Qua","Through")],
    17:[t("Tâm","Center"),t("Qua","Rim"),t("Điểm ngoài","External")],
    18:[t("Tia 1","Ray 1"),t("Đỉnh","Vertex"),t("Tia 2","Ray 2")],
    13:[t("Tâm 1","Center 1"),t("Qua 1","Rim 1"),t("Tâm 2","Center 2"),t("Qua 2","Rim 2")],
  };
  const hints: Record<number,string> = {
    3:t("Hai điểm d₁ và d₂ xác định đường chiếu.","Points d₁ and d₂ define the target line."),
    5:t("Chọn hai điểm cho mỗi đường d và e.","Choose two points on each line d and e."),
    6:t("Nhập tọa độ nguyên theo px từ góc trên trái. Kéo điểm để chỉnh.","Enter whole pixels from the top left. Drag to adjust."),
    8:t("Chọn bốn đỉnh theo thứ tự quanh hình.","Choose four vertices in boundary order."),
    9:t("Đảo thứ tự hai điểm để đổi phía. P và Q là hai đỉnh mới.","Swap the points to flip sides. P and Q are the new vertices."),
    10:t("Chọn ba đỉnh liên tiếp. P là đỉnh thứ tư.","Choose three consecutive vertices. P is the fourth."),
    11:t("Chọn ba điểm không thẳng hàng. P là tâm.","Choose three noncollinear points. P is the center."),
    12:t("d₁, d₂ xác định đường thẳng. Chọn tâm và một điểm trên đường tròn.","d₁ and d₂ define the line. Choose the center and a point on the circle."),
    14:t("Hai điểm d₁, d₂ xác định trục đối xứng.","Points d₁ and d₂ define the mirror line."),
    15:t("Đổi thứ tự hai đầu cạnh để dựng tam giác về phía kia.","Reverse the endpoints to switch sides."),
    16:t("Hai điểm đầu tạo một cạnh. Đường thẳng chứa cạnh đối diện đi qua điểm thứ ba.","The first two points form a side. The line through the opposite side passes through the third point."),
    17:t("Chọn tâm, điểm trên đường tròn và điểm ngoài. P và Q là hai tiếp điểm.","Choose the center, a point on the circle and an exterior point. P and Q are the contacts."),
    18:t("Điểm thứ hai là đỉnh. Đo góc từ 0° đến 180°.","The second point is the vertex. The angle ranges from 0° to 180°."),
    13:t("Mỗi đường tròn cần tâm và một điểm trên đường tròn.","For each circle, select its center and a point on its rim."),
  };
  const issue = editor.incompatible ? t("Bước sau cần điểm P hoặc Q của bước này. Hãy giữ đủ điểm đầu ra.","A later step needs P or Q. Keep the required point outputs.")
    : editor.broken >= 0 ? t("Thay đổi này làm mất hình ở bước ","This would invalidate step ")+(editor.broken+1)+"."
    : op === free ? t("x từ 24 đến 616, y từ 24 đến 456.","Use x from 24 to 616 and y from 24 to 456.")
    : op === 8 ? t("Cần bốn đỉnh phân biệt, không thẳng hàng từng ba và các cạnh không cắt chéo.","Use distinct vertices, no three collinear and no crossing edges.")
    : op === 17 ? t("Cần bán kính dương và điểm thứ ba ở ngoài đường tròn.","Use a positive radius and a third point outside the circle.")
    : op === 18 ? t("Mỗi tia cần một điểm khác đỉnh góc.","Each ray needs a point distinct from the vertex.")
    : op === 12 || op === 13 ? t("Kiểm tra bán kính và vị trí để có giao điểm xác định.","Check radii and positions for a well-defined intersection.")
    : t("Không dựng được với các điểm này. Hãy đổi điểm.","These points do not define the construction. Choose other points.");

  return <section className="stepPanel">
    <h3>{editing === null ? t("Ghép thành phần","Combine components") : t("Sửa bước ","Edit step ")+(editing+1)}</h3>
    {editing !== null && <small>{t("Chỉ dùng điểm gốc và điểm từ các bước trước.","Use base points or outputs from earlier steps.")}</small>}
    <select ref={form} aria-label={t("Phép dựng","Construction")} value={op} onChange={e=>editor.selectOp(+e.target.value)}>
      {[6,7,15,8,9,16,10,1,18,2,11,17,0,3,4,14,5,12,13].map(i=><option key={i} value={i}>{operations[i]![vi?0:1]}</option>)}
    </select>
    {hints[op] && <small>{hints[op]}</small>}
    <div className="stepChoices">
      {op === free ? xy.map((v,i)=><label key={i}>{i ? "y" : "x"} (px)
        <input type="number" min={24} max={i?456:616} step={1} value={v}
          onChange={e=>editor.setXY(xy.map((old,k)=>k===i?e.target.value:old))}/>
      </label>) : refs.map((id,i)=><label key={i} data-picking={picking===i}>{labels[op]?.[i] ?? t("Điểm ","Point ")+(i+1)}
        <select value={id} onChange={e=>editor.choose(i,+e.target.value)}>
          {!options.includes(id) && <option disabled value={id}>{pointName(id)} (?)</option>}
          {options.map(k=><option key={k} value={k}>{pointName(k)}</option>)}
        </select>
      </label>)}
    </div>
    <div className="stepPicking">
      <button type="button" aria-pressed={picking!==null} disabled={full} onClick={()=>{
        editor.pick(picking===null ? 0 : null);
        if (picking===null) form.current?.closest(".studioGrid")?.querySelector(".stepTools")?.scrollIntoView?.({block:"nearest"});
      }}>
        {picking!==null ? t("Dừng chọn","Stop picking") : op===free ? t("Đặt trên hình","Place on canvas") : t("Chọn trên hình","Pick on canvas")}
      </button>
      <span aria-live="polite">{picking!==null ?
        (op===free ? t("Chạm vị trí mới","Tap a location") : (labels[op]?.[picking] ?? t("Điểm ","Point ")+(picking+1))+" · "+(picking+1)+"/"+refs.length)
        : candidate ? t("Nét đứt · xem trước","Dashed preview") : t("Chọn lần lượt các điểm","Pick points in order")}</span>
    </div>
    {candidate && <div className="stepPreview">
      <Measurements shape={candidate}/>
    </div>}
    <div className="read-switch">
      <button type="button" className="stepAdd" disabled={full || !valid || picking!==null} onClick={()=>{
        change(editor.next);
        editor.finish();
      }}>{editing===null ? t("+ Dựng","+ Add")+" · "+rows.length+"/"+limit : t("Áp dụng","Apply")}</button>
      {editing!==null ? <button type="button" onClick={editor.reset}>{t("Hủy sửa","Cancel edit")}</button> : <>
        <button type="button" disabled={!undo} onClick={undo}>{t("Hoàn tác","Undo")}</button>
        <button type="button" disabled={!redo} onClick={redo}>{t("Làm lại","Redo")}</button>
        {candidate && <button type="button" onClick={editor.reset}>{t("Bỏ xem trước","Clear preview")}</button>}
      </>}
    </div>
    <small aria-live="polite">{full ? t("Đã đủ 40 bước. Xóa một bước để dựng tiếp.","All 40 steps used. Remove a step to continue.") : !valid && picking===null ? issue : ""}</small>
    {!!rows.length && <>
      <p className="stepScale">{t("Số đo gần đúng · 40 px = 1 đơn vị","Approximate values · 40 px = 1 unit")}</p>
      <ol ref={list} aria-label={t("Các bước dựng","Construction steps")} aria-live="polite">
        {rows.map((entry,i)=>{
          const code = entry[0]!, kind = kindOf(code), shape = shapes[i];
          const outputs = [shape?.point && firstId(i), shape?.second && secondId(i)].filter((id): id is number=>id!==undefined);
          const args = kind === free ? entry.slice(1) : references(entry).map(pointName);
          const inUse = stepInUse(rows,i);
          const outside = [shape?.point,shape?.second].some(p=>p && (p.x< -48||p.x>688||p.y< -12||p.y>540));
          const toggle = hidden(code) ? t("Hiện","Show") : t("Ẩn","Hide");
          const step = t(" bước "," step ")+(i+1);
          return <li key={i} style={{borderColor:stepColor(i)}} data-hidden={hidden(code)} data-editing={i===editing}>
            <div>
              {!!outputs.length && <strong>{outputs.map(pointName).join(", ")} = </strong>}
              {operations[kind]![vi?0:1]} ({args.join(", ")})
            </div>
            {!shape && <b>{t("Không xác định. Di chuyển điểm gốc hoặc kiểm tra bước trước.","Undefined. Move an anchor or check previous steps.")}</b>}
            {outside && <b>{t("Ngoài khung","Outside view")}</b>}
            {shape && (kind===12 || kind===13) && !shape.second && <small>{t("Tiếp xúc · chỉ có một giao điểm","Tangent · one intersection")}</small>}
            {shape && <Measurements shape={shape}/>}
            <div className="stepActions">
              <button type="button" aria-label={t("Sửa","Edit")+step} disabled={editing!==null}
                onClick={()=>{editor.begin(i); form.current?.focus();}}>{t("Sửa","Edit")}</button>
              <button type="button" disabled={editing!==null} aria-label={toggle+step} onClick={()=>change(rows.map((r,k)=>i===k?[toggleCode(code),...r.slice(1)]:r))}>{toggle}</button>
              <button type="button" aria-label={t("Xóa","Remove")+step} disabled={inUse || editing!==null}
                onClick={()=>{const remaining = removeStep(rows,i); if (remaining) { change(remaining); editor.reset(); }}}>{t("Xóa","Remove")}</button>
              {inUse && <small>{t("Đang được dùng","In use")}</small>}
            </div>
          </li>;
        })}
      </ol>
    </>}
  </section>;
}

export function Measurements({shape}:{shape:Shape}) {
  if (shape.area !== undefined) return <small>S ≈ {shape.area.toFixed(2)} · P ≈ {shape.perimeter!.toFixed(2)}</small>;
  if (shape.radius !== undefined) return <small>r ≈ {(shape.radius/unit).toFixed(2)}</small>;
  if (shape.length !== undefined) return <small>ℓ ≈ {shape.length.toFixed(2)}</small>;
  if (shape.angle) return <small>∠ ≈ {shape.angle.degrees.toFixed(2)}°</small>;
  return null;
}
