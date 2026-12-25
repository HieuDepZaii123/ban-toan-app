import { lazy, Suspense, useEffect, useState } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

const ChatPanel = lazy(() => import("./ChatPanel.tsx").then((mod) => ({ default: mod.ChatPanel })));

export function ChatEntry() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState<{text:string}>();
  useEffect(()=>{
    function draft(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") return;
      setQuestion({text:event.detail});
      setOpen(true);
    }
    window.addEventListener("workshop:draft", draft);
    return ()=>window.removeEventListener("workshop:draft", draft);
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
      {open ? (
        <Suspense fallback={<p className="chat-typing chat-panel">{t(lang, "Đang mở trợ lý…", "Opening the tutor…")}</p>}>
          <ChatPanel onClose={close} question={question} />
        </Suspense>
      ) : null}
    </>
  );
}
