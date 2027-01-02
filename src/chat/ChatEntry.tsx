import { lazy, Suspense, useEffect, useState } from "react";
import { tutorBlocked } from "../lib/parent.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

const ChatPanel = lazy(() => import("./ChatPanel.tsx").then((mod) => ({ default: mod.ChatPanel })));

export function ChatEntry() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState<{text:string;guide?:boolean}>();
  useEffect(()=>{
    function draft(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") return;
      setQuestion({text:event.detail, guide:event.type === "journey:draft"});
      setOpen(true);
    }
    window.addEventListener("workshop:draft", draft);
    window.addEventListener("journey:draft", draft);
    return () => {
      window.removeEventListener("workshop:draft", draft);
      window.removeEventListener("journey:draft", draft);
    };
  },[]);
  function close() { setQuestion(undefined); setOpen(false); }
  return (
    <>
      <button
        type="button"
        className="chat-fab"
        aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}
      >
        {t(lang, "Hỏi toán", "Ask math")}
      </button>
      {open && tutorBlocked() ? (
        <div className="chat-panel" role="dialog" aria-label={t(lang, "Trợ lý AI", "AI tutor")}>
          <p className="chat-note">{t(lang, "Trợ lý AI đã được phụ huynh tắt trên máy này, nên không câu hỏi nào được gửi đi. Bài học, gợi ý và lời giải vẫn dùng được.", "A parent has turned the AI tutor off on this device, so no question is sent anywhere. Lessons, hints and solutions still work.")}</p>
          <button type="button" className="text-btn" onClick={close}>{t(lang, "Đóng", "Close")}</button>
        </div>
      ) : open ? (
        <Suspense fallback={<p className="chat-typing chat-panel">{t(lang, "Đang mở trợ lý…", "Opening the tutor…")}</p>}>
          <ChatPanel onClose={close} question={question} />
        </Suspense>
      ) : null}
    </>
  );
}
