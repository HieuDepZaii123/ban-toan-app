import {useState} from "react";
import {ConstraintFigure} from "./ConstraintFigure.tsx";
import {drawingExamples,drawingLabels} from "./constraintDrawing.ts";
import {autoGeo,geoExamples} from "./autoGeo.ts";
import {proofsK12} from "./k12Proofs.ts";
import {useLang} from "../ui/useLang.ts";

const key=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
const groups=[...new Set(proofsK12.map(p=>p[0]))];
export function K12Library(){
  const [problem,setProblem]=useState(geoExamples[0]!);
  const [proof,setProof]=useState<ReturnType<typeof autoGeo>>();
  const [draw,setDraw]=useState(false);
  function edit(s:string){setProblem(s);setProof(undefined);setDraw(false)}
  const [query,search]=useState("");
  const [group,choose]=useState("");
  const vi=useLang()==="vi";
  const terms=key(query.trim()).split(/\s+/);
  const matches=proofsK12.filter(p=>(!group||group===p[0])&&terms.every(q=>key(p.join(" ")).includes(q)));
  return <details className="tool-card" style={{minWidth:0,overflowWrap:"anywhere"}}>
    <summary>{vi?"Thư viện chứng minh K–12":"K–12 proofs in Vietnamese"} · {proofsK12.length}</summary>
    <div lang="vi">
      <h3>Suy luận hình học tự động</h3>
      <p>Thử bài đồng viên, đường cao, đường thẳng Euler, đồng quy theo Ceva hoặc tứ diện. Với hình chóp S.ABC, hãy khai báo các điểm dựng trước khi dùng chúng.</p>
      <p>Nhập từng giả thiết cách nhau bằng dấu chấm. Dùng tên điểm một chữ cái, khai báo điểm gốc trước điểm dựng. Có thể dùng =, ⊥, ∥ hoặc viết bằng lời như đề mẫu.</p>
      <label>Đề mẫu <select style={{maxWidth:"100%"}} value={geoExamples.includes(problem)?problem:""} onChange={e=>edit(e.target.value)}>
        <option value="">Tự nhập</option>
        {geoExamples.map((s,i)=><option key={s} value={s}>{i+1}. {s}</option>)}
      </select></label>
      <textarea aria-label="Đề hình học" rows={4} maxLength={900} style={{width:"100%",boxSizing:"border-box"}} value={problem} onChange={e=>edit(e.target.value)}/>
      <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
        <button type="button" onClick={()=>setDraw(true)}>Dựng hình từ đề</button>
        <button type="button" onClick={()=>setProof(autoGeo(problem))}>Tìm chứng minh</button>
      </div>
      <p>Mẫu dựng hình tam giác</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {drawingExamples.map((s,i)=><button type="button" key={s} onClick={()=>{edit(s);setDraw(true)}}>{drawingLabels[i]??("Mẫu "+(i+1))}</button>)}
      </div>
      {draw&&<ConstraintFigure key={problem} problem={problem}/>}
      <div aria-live="polite" data-testid="proof">{proof&&<>
        <strong>{proof.proved?"Đã suy ra kết luận":"Chưa chứng minh được"}</strong>
        <ol>{proof.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>
        {proof.refs.map(i=>{const p=proofsK12[i-1]!;return <details key={i}>
          <summary>§{i} {p[1]}</summary><p>{p[2]}</p><p>{p[3]} {p[4]}</p>
        </details>})}
      </>}</div>
      <p>Dùng hình học Euclid, các tam giác không suy biến. Trong ABC, a=BC, b=CA, c=AB. [ABC] là diện tích. Trong công thức vectơ, chữ tên điểm có thể chỉ vectơ vị trí. Các bài độc lập có thể dùng kết quả ở phần khác, định lý tam giác hóa, Cavalieri hoặc giải tích.</p>
      <label>Tìm định lý <input type="search" value={query} placeholder="Ví dụ: trung truc" onChange={e=>search(e.target.value)}/></label>
      <label>Chủ đề <select style={{maxWidth:"100%"}} value={group} onChange={e=>choose(e.target.value)}>
        <option value="">Tất cả</option>{groups.map(g=><option key={g}>{g}</option>)}
      </select></label>
      <p aria-live="polite">{matches.length} kết quả</p>
      <div style={{maxHeight:"60vh",overflowY:"auto"}}>
      {matches.map(p=><details key={p[1]} style={{paddingBlock:8}}>
        <summary>{proofsK12.indexOf(p)+1}. {p[1]}</summary>
        <p><strong>{p[2]}</strong></p>
        <ol><li>{p[3]}</li><li>{p[4]}</li></ol>
      </details>)}
      </div>
    </div>
  </details>;
}
