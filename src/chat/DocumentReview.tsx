import { useEffect, useState } from "react";
import { readDocument } from "./documentReader.ts";

export function DocumentReview({file,lang,draft,busy,close,insert}:{
  file:File; lang:"vi"|"en"; draft:string; busy:boolean; close:()=>void; insert:(value:string)=>void;
}) {
  const t = (vi:string,en:string)=>lang==="vi"?vi:en;
  const [pages,setPages] = useState<string[]>([]);
  const [index,setIndex] = useState(0);
  const [error,setError] = useState("");
  const [range,setRange] = useState([0,0]);
  useEffect(()=>{
    const controller = new AbortController();
    const timer = setTimeout(()=>{controller.abort(); setError("timeout");},45000);
    readDocument(file,controller.signal).then(result=>{
      if (!controller.signal.aborted) setPages(result);
    }).catch(reason=>{
      if (!controller.signal.aborted) setError(reason?.message || "invalid");
    }).finally(()=>clearTimeout(timer));
    return ()=>{clearTimeout(timer);controller.abort();};
  },[file]);
  const page = pages[index] ?? "";
  const excerpt = (range[0]===range[1]?page:page.slice(range[0],range[1])).trim();
  const combined = [draft.trim(),excerpt].filter(Boolean).join("\n");
  return <div className="tutor-samples" style={{display:"grid",gap:6,padding:10,overflowWrap:"anywhere",minWidth:0}}>
    <strong>{file.name}</strong>
    {error ? <p role="alert">{error==="large"
      ? t("Tối đa 10 MB, 100 trang PDF và 500.000 ký tự. Hãy tách tài liệu.","Limit: 10 MB, 100 PDF pages and 500,000 characters. Split the document.")
      : error==="empty" ? t("Không tìm thấy chữ. Với bản quét, hãy dùng Chọn ảnh.","No text found. Use Choose photo for scans.")
      : t("Không đọc được tệp. Thử tệp PDF, DOCX hoặc DOC nhỏ hơn, không khóa.","Cannot read this file. Try a smaller, unlocked PDF, DOCX or DOC.")}</p>
      : !pages.length ? <span role="status">{t("Đang đọc trên máy…","Reading locally…")}</span> : <>
        {pages.length>1 && <label>{t("Trang","Page")} <select value={index} onChange={e=>{
          setIndex(Number(e.target.value)); setRange([0,0]);
        }}>{pages.map((_,i)=><option key={i} value={i}>{i+1} / {pages.length}</option>)}</select></label>}
        <small>{t("Bôi đen đoạn cần hỏi hoặc dùng cả phần hiển thị. Kiểm tra công thức và bỏ thông tin riêng tư. Chỉ nội dung trong ô câu hỏi được thêm vào cuộc trò chuyện khi bấm Gửi.","Select an excerpt or use the displayed text. Check formulas and remove private details. Only the question text joins the conversation when you press Send.")}</small>
        <textarea key={index} readOnly rows={5} value={page} aria-label={t("Nội dung tài liệu","Document text")}
          placeholder={t("Trang này không có chữ. Thử trang khác hoặc Chọn ảnh.","No text here. Try another page or Choose photo.")}
          style={{width:"100%",boxSizing:"border-box",minWidth:0,font:"inherit",background:"var(--sheet)",color:"var(--ink)"}}
          onSelect={e=>setRange([e.currentTarget.selectionStart,e.currentTarget.selectionEnd])}/>
        <small role="status">{combined.length}/1500 {combined.length>1500 && t("· Chọn đoạn ngắn hơn.","· Select a shorter excerpt.")}</small>
        <button className="pay-btn" type="button" disabled={busy||!excerpt||combined.length>1500} onClick={()=>insert(combined)}>
          {t("Thêm vào câu hỏi","Add to question")}
        </button>
      </>}
    <button className="text-btn" type="button" onClick={close}>{t("Đóng tài liệu","Close document")}</button>
  </div>;
}
