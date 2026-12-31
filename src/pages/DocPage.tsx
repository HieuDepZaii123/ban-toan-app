import { lazy, Suspense, useMemo, useEffect, useRef, useState, type ReactNode } from "react";
import { useRoute } from "../lib/useRoute.ts";
import { FigureInsert } from "../docs/FigureInsert.tsx";
import "../docs/figures.css";
import { exportDoc } from "../docs/exportFile.ts";
import { downloadBytes } from "../docs/download.ts";
import { DOC_DRAFT_KEY } from "../docs/draft.ts";
import { archive, fileBase, insertMath, loadWorkspace, type Copy, type Workspace } from "../docs/workspace.ts";
import "./docStudio.css";
import { docSamples } from "../docs/samples.ts";
import { renderDoc } from "../docs/render.ts";
import { latexPreview, toLatex } from "../docs/latex.ts";
import { operatorGroups } from "../docs/operators.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

function prefixLines(text: string, start: number, end: number, mark: (line: string, index: number) => string): { next: string; cursor: number } {
  const lineStart = start===0?0:text.lastIndexOf("\n", start-1)+1;
  const lineEnd = text.indexOf("\n", end);
  const until = lineEnd === -1 ? text.length : lineEnd;
  const nextBlock = text.slice(lineStart, until).split("\n").map(mark).join("\n");
  return { next: text.slice(0, lineStart) + nextBlock + text.slice(until), cursor: lineStart + nextBlock.length };
}

const TeachEditor = lazy(() => import("../teach/Editor.tsx").then((mod) => ({ default: mod.TeachEditor })));

/**
 * Soạn tài liệu có hai phần: Văn bản in (ô gõ chữ, xuất PDF/Word) và Bài giảng, phiếu và mô phỏng
 * (khối câu hỏi tự chấm, mô phỏng tự dựng, chia sẻ và giao cho lớp). ?tab=bai-giang mở phần thứ hai.
 */
export function DocPage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const teach = new URLSearchParams(search).get("tab") === "bai-giang";
  const tabs = (
    <div className="read-switch doc-tabs" role="group" aria-label={t(lang, "Phần soạn", "Editor")}>
      <button type="button" aria-pressed={!teach} onClick={() => go("/soan-tai-lieu", "replace")}>{t(lang, "Văn bản in", "Print document")}</button>
      <button type="button" aria-pressed={teach} onClick={() => go("/soan-tai-lieu?tab=bai-giang", "replace")}>{t(lang, "Bài giảng, phiếu và mô phỏng", "Lessons, worksheets and simulations")}</button>
    </div>
  );
  useEffect(() => {
    document.title = t(lang, "Soạn tài liệu · Bàn Toán", "Documents · Bàn Toán");
  }, [lang]);
  if (teach) {
    return (
      <PageFrame
        kicker={t(lang, "Soạn tài liệu", "Documents")}
        title={t(lang, "Bài giảng, phiếu và mô phỏng", "Lessons, worksheets and simulations")}
        lead={t(lang, "Thầy cô tự dựng bài giảng và phiếu bài tập: đoạn chữ có công thức, ảnh, câu trắc nghiệm, đúng/sai, điền số tự chấm, câu có sẵn của Bàn Toán, và mô phỏng kéo thả từ mẫu. Xem như học sinh, in PDF hay Word, chia sẻ đường dẫn hoặc giao cho lớp rồi nhận bảng điểm. Không cần tài khoản.", "Build your own lessons and worksheets: text with formulas, images, self-marking multiple choice, true/false and numeric questions, Bàn Toán bank questions, and interactive simulations from templates. Preview as a student, print to PDF or Word, share a link, or assign to a class and get a score table. No account needed.")}
      >
        {tabs}
        <Suspense fallback={<p className="lecture-note" role="status">{t(lang, "Đang mở trình soạn…", "Opening the editor…")}</p>}>
          <TeachEditor />
        </Suspense>
      </PageFrame>
    );
  }
  return <PrintEditor tabs={tabs} />;
}

function PrintEditor({ tabs }: { tabs: ReactNode }) {
  const lang=useLang();
  const [figureOpen,setFigureOpen]=useState(false);
  const tr=(vi:string,en:string)=>t(lang,vi,en);
  const area=useRef<HTMLTextAreaElement>(null);
  const [operators,showOperators]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  const [initial]=useState(loadWorkspace);
  const last=useRef(initial.raw);
  const [doc,setDoc]=useState(initial.data);
  const {title,text,saved}=doc;
  const [view,setView]=useState<"edit"|"split"|"preview">("split");
  const [note,message]=useState("");
  const [failed,setFailed]=useState(initial.failed);
  const [busy,setBusy]=useState(false);
  const [confirm,setConfirm]=useState<number|"clear"|null>(null);
  const tex=!!doc.tex;
  const picker=useRef<HTMLInputElement>(null);
  const latest=useRef(doc);
  const content=useMemo(()=>tex?latexPreview(text):text,[tex,text]);
  const preview=useMemo(()=>renderDoc(content),[content]);
  const count=content.match(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g)?.length??0;

  function commit(next:Workspace,notice="",requireSave=false){
    let ok=false;
    try{
      if(localStorage.getItem(DOC_DRAFT_KEY)===last.current){
        const raw=JSON.stringify(next);
        localStorage.setItem(DOC_DRAFT_KEY,raw);
        last.current=raw;
        ok=true;
      }
    }catch{ /* Continue editing in memory. */ }
    setFailed(!ok);
    if(ok||!requireSave){latest.current=next;setDoc(next);}
    message(ok?notice:"");
    setConfirm(null);
    return ok;
  }

  function save(){
    commit({...doc,saved:archive(doc)},tr("Đã lưu phiên bản trên máy này.","Version saved on this device."),true);
  }
  function open(copy:Copy){
    const versions=archive(doc);
    if(commit({title:copy.title,text:copy.text,tex:!!copy.tex,saved:versions},versions!==saved?
      tr("Đã giữ bản trước trong Bản lưu.","Previous draft kept in Saved versions."):"",true)){
      setView("split");
      if(copy.tex)requestAnimationFrame(()=>{
        const el=area.current;
        const pos=/\\begin\{document\}\s*/.exec(copy.text);
        const cursor=pos?pos.index+pos[0].length:0;
        el?.focus();el?.setSelectionRange(cursor,cursor);
      });
    }
  }
  async function importTex(file:File){
    try{
      if(!/\.tex$/i.test(file.name)||file.size>256*1024)throw Error();
      const source=new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
      if(!source.trim()||source.includes("\0"))throw Error();
      if(latest.current!==doc){message(tr("Bản soạn vừa thay đổi. Hãy chọn lại tệp.","Draft changed. Select the file again."));return;}
      open({title:file.name.slice(0,-4),text:source,tex:true});
    }catch{message(tr("Chọn tệp .tex có nội dung, mã hóa UTF-8, tối đa 256 KB.","Select a nonempty UTF-8 .tex file up to 256 KB."));}
  }
  function snippet(left:string,right:string,hint:string){
    const el=area.current;
    if(!el)return;
    const {selectionStart:a,selectionEnd:b}=el;
    const value=text.slice(a,b)||hint;
    apply(text.slice(0,a)+left+value+right+text.slice(b),a+left.length,a+left.length+value.length);
  }
  function apply(next:string,start:number,end=start){
    const el=area.current;
    commit({...doc,text:next});
    requestAnimationFrame(()=>{el?.focus();el?.setSelectionRange(start,end);});
  }
  function wrap(mark:string){
    if(tex)return snippet(mark==="**"?"\\textbf{":"\\textit{","}",tr("Văn bản","Text"));
    const el=area.current;
    if(!el)return;
    const {selectionStart:a,selectionEnd:b}=el;
    apply(text.slice(0,a)+mark+text.slice(a,b)+mark+text.slice(b),a+mark.length,b+mark.length);
  }
  function lines(prefix:string){
    if(tex){
      if(prefix.startsWith("#"))return snippet(prefix==="# "?"\\section*{":"\\subsection*{","}\n",tr("Tiêu đề","Heading"));
      const list=prefix==="- "?"itemize":"enumerate";
      return snippet("\\begin{"+list+"}\n  \\item ","\n\\end{"+list+"}\n",tr("Nội dung","Item"));
    }
    const el=area.current;
    if(!el)return;
    const {selectionStart:a,selectionEnd:b}=el;
    const changed=prefixLines(text,a,b>a&&text[b-1]==="\n"?b-1:b,(line,i)=>
      (prefix==="1. "?String(i+1)+". ":prefix)+line.replace(/^(?:#{1,3}|[-•]|\d+\.) /,""));
    apply(changed.next,changed.cursor);
  }
  function math(template:string,operator=false){
    const el=area.current;
    if(!el)return;
    const edit=insertMath(text,el.selectionStart,el.selectionEnd,template,operator);
    showOperators(false);
    apply(edit.text,edit.from,edit.to);
  }

  function insertLine(line: string) {
    const el = area.current;
    const at = el ? el.selectionEnd : text.length;
    const before = text.slice(0, at);
    const after = text.slice(at);
    const lead = before === "" || before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    const tail = after.startsWith("\n") ? "\n" : "\n\n";
    const next = before + lead + line + tail + after.replace(/^\n/, "");
    apply(next, (before + lead + line).length);
    setFigureOpen(false);
    message(t(lang, "Đã chèn hình. Sửa mô tả trong dòng [[Hình: ...]] thì hình đổi theo.", "Figure inserted. Edit the description inside [[Hình: ...]] and the figure follows."));
  }

  async function exportFile(kind:"pdf"|"txt"|"docx"|"tex"){
    const base=fileBase(doc);
    const filename=base+"."+kind;
    setBusy(true);
    try{
      if(kind==="tex"){
        downloadBytes(new TextEncoder().encode(tex?text:toLatex(text)),filename,"application/x-tex;charset=utf-8");
      }else if(kind==="txt"){
        const {docToTxt}=await import("../docs/plain.ts");
        downloadBytes(docToTxt(content),filename,"text/plain;charset=utf-8");
      }else await exportDoc(kind,content,base);
      message(tr("Đã tạo ","Created ")+filename);
    }catch{message(tr("Không tạo được tệp. Hãy thử lại.","Could not create the file. Try again."));}
    finally{setBusy(false);}
  }

  const formulas=[
    ["ƒ(x)",tr("Công thức","Formula"),"◊"],
    ["a⁄b",tr("Phân số","Fraction"),"\\frac{◊}{2}"],
    ["√x",tr("Căn bậc hai","Square root"),"\\sqrt{◊}"],
    ["x²",tr("Bình phương","Square"),"{◊}^2"],
    ["∫",tr("Tích phân","Integral"),"\\int_{0}^{1} ◊\\,dx"],
    ["∑",tr("Tổng","Sum"),"\\sum_{i=1}^{n} ◊"],
  ] as const;

  return <PageFrame kicker={tr("Bàn Toán","Bàn Toán")} title={tr("Soạn tài liệu","Write a document")}
    lead={tr("Soạn phiếu học tập, giáo án hoặc đề kiểm tra. Bôi đen biểu thức rồi chọn ký hiệu để chèn công thức.","Write a worksheet, lesson or test. Select an expression and choose a symbol to insert a formula.")}>
    {tabs}
    <div className="doc-studio" data-view={view}>
      <div className="doc-tools studio-files">
        <label>{tr("Tên tệp","File name")}
          <input value={title} maxLength={80} placeholder={fileBase(doc)}
            onChange={e=>commit({...doc,title:e.target.value})}/>
        </label>
        <label>{tr("Tài liệu mẫu","Templates")}
          <select aria-label={tr("Chọn tài liệu mẫu","Choose a sample document")} value={docSamples.find(s=>s.title===title&&(tex?toLatex(s.body):s.body)===text)?.id??""} onChange={e=>{
            const sample=docSamples.find(s=>s.id===e.target.value);
            if(sample)open({title:sample.title,text:tex?toLatex(sample.body):sample.body,tex});
          }}>
            <option disabled value="">{tr("Chọn mẫu…","Select template…")}</option>
            {docSamples.map(s=><option key={s.id} value={s.id}>{s.grade} · {s.title}</option>)}
          </select>
        </label>
        <button type="button" className="text-btn" onClick={()=>open({title:"",text:""})}>{tr("+ Trang mới","+ New")}</button>
        <button type="button" className="text-btn" disabled={!text.trim()} id="soan-luu" onClick={save}>{tr("Lưu phiên bản","Save version")}</button>
        <div className="studio-export" role="group" aria-label={tr("Xuất tệp","Export")}>
          {(["pdf","docx","txt","tex"] as const).map(kind=><button className="text-btn" key={kind} type="button" id={"soan-"+kind}
            disabled={busy||!(kind==="tex"?text:content).trim()} onClick={()=>void exportFile(kind)}>{kind==="tex"?tr("Tải .tex","Save .tex"):kind.toUpperCase()}</button>)}
        </div>
      </div>
      <div className="studio-meta">
        <details className="studio-saved">
          <summary>{tr("Bản lưu","Saved versions")} ({saved.length})</summary>
          <p>{tr("Khi mở mẫu, bản lưu hoặc trang mới, nội dung đang soạn được giữ lại trên trình duyệt này.","Opening a template, version or new page keeps the current draft in this browser.")}</p>
          {saved.map((item,i)=><div className="studio-row" key={item.time+"-"+i}>
            <button type="button" className="text-btn" onClick={()=>open(item)}>
              {fileBase(item)}{item.tex?".tex":""} · {new Date(item.time).toLocaleString(lang==="vi"?"vi-VN":"en-US")}
            </button>
            {confirm===i?<><button type="button" className="text-btn" onClick={()=>
              commit({...doc,saved:saved.filter((_,j)=>j!==i)},tr("Đã xóa phiên bản.","Version removed."),true)}>{tr("Xác nhận xóa","Confirm removal")}</button>
              <button type="button" className="text-btn" onClick={()=>setConfirm(null)}>{tr("Hủy","Cancel")}</button></>:
              <button className="text-btn" type="button" onClick={()=>setConfirm(i)}>{tr("Xóa","Remove")}</button>}
          </div>)}
        </details>
        <span role="status">{busy?tr("Đang tạo tệp…","Creating file…"):note||(!failed&&tr("Tự lưu trên máy này","Autosave on this device"))}</span>
        {failed&&<strong role="alert">{tr("Không thể lưu. Hãy tải tệp trước khi rời trang. Kiểm tra dung lượng và các thẻ đang mở.","Cannot save. Download before leaving. Check storage and other open tabs.")}</strong>}
      </div>
      <div className="studio-controls">
        <div className="studio-tabs">
          <button type="button" aria-pressed={!tex} onClick={()=>{if(tex)open({title,text:content});}}>{tr("Soạn thường","Basic")}</button>
          <button type="button" aria-pressed={tex} onClick={()=>{if(!tex)open({title,text:/\\(?:documentclass\b|begin\{document\})/.test(text)?text:toLatex(text),tex:true});}}>LaTeX</button>
          <input hidden type="file" accept=".tex" ref={picker} onChange={e=>{
            const file=e.target.files?.[0];e.target.value="";if(file)void importTex(file);
          }}/>
          <button type="button" onClick={()=>picker.current?.click()}>{tr("Mở .tex","Open .tex")}</button>
        </div>
        <div className="studio-tabs" role="group" aria-label={tr("Chế độ xem","View")}>
          {(["edit","split","preview"] as const).map((v,i)=><button type="button" key={v} aria-pressed={view===v} onClick={()=>setView(v)}>
            {[tr("Soạn","Edit"),tr("Cả hai","Both"),tr("Xem trước","Preview")][i]}</button>)}
        </div>
        <span>{text.length} {tr("ký tự","characters")} · {count} {tr("công thức","formulas")}</span>
      </div>
      {tex&&<p className="lecture-note">{tr("Xem trước hỗ trợ các lệnh cơ bản. Soạn thường và PDF, DOCX, TXT dùng nội dung xem trước. Tải .tex để giữ nguyên mã và biên dịch bằng XeLaTeX.","Preview supports basic commands. Basic mode and PDF, DOCX, TXT use the preview. Save .tex to keep the source for XeLaTeX.")}</p>}
      {view!=="preview"&&<div className="doc-tools studio-format">
        {tex&&<button type="button" className="text-btn" onClick={()=>snippet("\\begin{align*}\n"," \\\\\ny &= 2x\n\\end{align*}\n","x &= 1")}>align*</button>}
        {[[tr("Tiêu đề","Heading"),"# "],[tr("Mục","Section"),"## "],[tr("• Danh sách","• List"),"- "],[tr("1. Đánh số","1. Numbered"),"1. "]].map(([label,prefix])=>
          <button type="button" key={label} className="text-btn" onClick={()=>lines(prefix!)}>{label}</button>)}
        <button type="button" className="text-btn" onClick={()=>wrap("**")}><strong>{tr("Đậm","Bold")}</strong></button>
        <button type="button" className="text-btn" onClick={()=>wrap("*")}><em>{tr("Nghiêng","Italic")}</em></button>
        <div className="studio-math">
          {formulas.map(([symbol,label,template])=><button type="button" className="text-btn" key={label} aria-label={label}
            title={label} onClick={()=>math(template)}>{symbol}</button>)}
        </div>
        {!tex&&<button type="button" className="text-btn" aria-expanded={figureOpen} onClick={()=>setFigureOpen(!figureOpen)}>{tr("Chèn hình","Insert figure")}</button>}
        <button type="button" className="text-btn studio-pick" ref={toggle} aria-expanded={operators}
          aria-controls="studio-operators" onClick={()=>showOperators(!operators)}>
          {tr("Toán tử","Operators")} <span aria-hidden="true">± ≤ ∈ {operators?"▴":"▾"}</span>
        </button>
        <div id="studio-operators" hidden={!operators} onKeyDown={e=>{
          if(e.key==="Escape"){showOperators(false);toggle.current?.focus();}
        }}>
          <p>{tr("Đặt con trỏ giữa hai vế để chèn dấu. Bôi đen vế trái để thêm dấu và nhập vế phải.","Place the cursor between operands to insert a sign. Select a left operand to add a sign and enter the right operand.")}</p>
          {operatorGroups.map(([vn,en,items])=><div className="studio-symbols" key={vn} role="group" aria-label={tr(vn,en)}>
            <strong>{tr(vn,en)}</strong>
            {items.map(([symbol,code,viName,enName])=><button key={code} type="button" className="text-btn"
              aria-label={tr(viName,enName)} title={tr(viName,enName)+" · "+code}
              onClick={()=>math(code,true)}>{symbol}</button>)}
          </div>)}
        </div>
      </div>}
      {figureOpen&&!tex?<FigureInsert onInsert={insertLine} onClose={()=>setFigureOpen(false)} />:null}
      <div className="doc-split">
        <label className="doc-source">{tex?tr("Mã LaTeX","LaTeX source"):tr("Bản soạn","Draft")}
          <textarea ref={area} value={text} rows={16} spellCheck={tex?false:undefined} aria-label={tr("Nội dung tài liệu","Document text")}
            placeholder={tr("# Tiêu đề\nViết nội dung tại đây…\nCông thức $a^2+b^2=c^2$","# Title\nStart writing here…\nFormula $a^2+b^2=c^2$")}
            onChange={e=>commit({...doc,text:e.target.value})}
            onKeyDown={e=>{
              if(!(e.ctrlKey||e.metaKey)||e.altKey||e.nativeEvent.isComposing)return;
              const key=e.key.toLowerCase();
              if(!["s","b","i"].includes(key))return;
              e.preventDefault();
              if(key==="s")save();else wrap(key==="b"?"**":"*");
            }}/>
        </label>
        <article className="doc-preview tool-card" aria-label={tr("Bản xem","Preview")}>
          <b>{tr("Bản xem","Preview")}</b>
          {text.trim()?<div className="doc-sheet" dangerouslySetInnerHTML={{__html:preview}}/>:
            <p className="lecture-note">{tr("Chọn mẫu hoặc bắt đầu viết để xem tài liệu.","Select a template or start typing to preview.")}</p>}
        </article>
      </div>
      <div className="studio-footer">
        <span>{tr("Công thức trong dòng $…$ · Dòng riêng $$…$$","Inline $…$ · Display $$…$$")}</span>
        {confirm==="clear"?<div className="doc-confirm">
          <button type="button" className="text-btn" id="soan-xoa-han" onClick={()=>commit({title:"",text:"",saved,tex},tr("Đã xóa bản đang soạn.","Active draft cleared."),true)}>{tr("Xóa hẳn","Clear it")}</button>
          <button type="button" className="text-btn" onClick={()=>setConfirm(null)}>{tr("Giữ lại","Keep")}</button>
        </div>:<button type="button" className="text-btn" id="soan-xoa" disabled={!text&&!title} onClick={()=>setConfirm("clear")}>{tr("Xóa bản soạn","Clear draft")}</button>}
      </div>
    </div>
  </PageFrame>;
}
