import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

const ChatPanel = lazy(() => import("./ChatPanel.tsx").then((mod) => ({ default: mod.ChatPanel })));

export function ChatEntry() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState<{text:string;guide:boolean}>();
  const opener = useRef<HTMLElement | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    function draft(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") return;
      opener.current = event.target instanceof HTMLElement ? event.target : null;
      setQuestion({text:event.detail,guide:event.type==="practice:draft"});
      setOpen(true);
    }
    window.addEventListener("workshop:draft", draft);
    window.addEventListener("practice:draft", draft);
    return ()=>{
      window.removeEventListener("workshop:draft", draft);
      window.removeEventListener("practice:draft", draft);
    };
  },[]);
  function close() {
    setQuestion(undefined);
    setOpen(false);
    (opener.current?.isConnected ? opener.current : launcher.current)?.focus();
    opener.current=null;
  }
  return (
    <>
      <button
        type="button"
        ref={launcher} className="chat-fab"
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
