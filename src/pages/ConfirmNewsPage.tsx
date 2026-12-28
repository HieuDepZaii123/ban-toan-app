import { useEffect, useState } from "react";
import { tokenFrom } from "../lib/newsletterText.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type State = "idle" | "sending" | "done" | "error";

/**
 * Trang xác nhận email nhận tin (link trong thư xác nhận). Người nhận bấm nút một lần, để trình quét thư
 * (mở trước mọi link trong thư) không xác nhận thay họ.
 */
export function ConfirmNewsPage() {
  const lang = useLang();
  const [token] = useState(() => tokenFrom(window.location.search));
  const [state, setState] = useState<State>("idle");
  const [note, setNote] = useState("");

  useEffect(() => {
    document.title = t(lang, "Xác nhận nhận tin · Bàn Toán", "Confirm your email · Bàn Toán");
  }, [lang]);

  async function confirm() {
    setState("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "confirm", token }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) {
        setState("error");
        setNote(body.message ?? t(lang, "Chưa xác nhận được. Hãy thử lại sau.", "Couldn't confirm. Try again later."));
        return;
      }
      setState("done");
    } catch {
      setState("error");
      setNote(t(lang, "Không nối được máy chủ.", "Couldn't reach the server."));
    }
  }

  return (
    <PageFrame
      kicker={t(lang, "Nhận tin", "Newsletter")}
      title={t(lang, "Xác nhận email nhận tin", "Confirm your email")}
      lead={t(lang,
        "Bấm nút dưới đây để xác nhận bạn muốn nhận email từ Bàn Toán.",
        "Press the button below to confirm you want emails from Bàn Toán.")}
    >
      <section className="tool-card">
        {!token ? (
          <p>{t(lang,
            "Đường link này thiếu mã xác nhận. Hãy mở lại link trong thư của Bàn Toán.",
            "This link is missing its code. Open the link in the Bàn Toán email again.")}</p>
        ) : state === "done" ? (
          <p className="chat-note" role="status">{t(lang,
            "Đã xác nhận. Mỗi thư Bàn Toán gửi đều có link để hủy nhận tin.",
            "Confirmed. Every email from Bàn Toán has a link to unsubscribe.")}</p>
        ) : (
          <>
            <p>
              <button type="button" className="pay-btn" disabled={state === "sending"} onClick={() => void confirm()}>
                {state === "sending" ? t(lang, "Đang xác nhận…", "Confirming…") : t(lang, "Xác nhận", "Confirm")}
              </button>
            </p>
            {note ? <p className="chat-note" role="alert">{note}</p> : null}
          </>
        )}
      </section>
    </PageFrame>
  );
}
