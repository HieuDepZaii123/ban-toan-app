import { useEffect, useState } from "react";
import { tokenFrom } from "../lib/newsletterText.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type State = "idle" | "sending" | "done" | "error";

/**
 * Trang hủy nhận tin. Mở link chưa hủy ngay: người nhận bấm nút một lần, để trình quét thư
 * (mở trước mọi link trong thư) không hủy thay họ.
 */
export function UnsubscribePage() {
  const lang = useLang();
  const [token] = useState(() => tokenFrom(window.location.search));
  const [state, setState] = useState<State>("idle");
  const [note, setNote] = useState("");

  useEffect(() => {
    document.title = t(lang, "Hủy nhận tin · Bàn Toán", "Unsubscribe · Bàn Toán");
  }, [lang]);

  async function unsubscribe() {
    setState("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "unsubscribe", token }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) {
        setState("error");
        setNote(body.message ?? t(lang, "Chưa hủy được. Hãy thử lại sau.", "Couldn't unsubscribe. Try again later."));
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
      title={t(lang, "Hủy nhận tin qua email", "Unsubscribe from emails")}
      lead={t(lang,
        "Bấm nút dưới đây để Bàn Toán ngừng gửi email giới thiệu và quảng cáo tới địa chỉ của bạn.",
        "Press the button below and Bàn Toán will stop sending promotional emails to your address.")}
    >
      <section className="tool-card">
        {!token ? (
          <p>{t(lang,
            "Đường link này thiếu mã hủy. Hãy mở lại link ở cuối thư, hoặc trả lời thư với chữ \"Từ chối\".",
            "This link is missing its code. Open the link at the end of the email again, or reply to the email with the word \"Unsubscribe\".")}</p>
        ) : state === "done" ? (
          <p className="chat-note" role="status">{t(lang,
            "Đã hủy. Bàn Toán sẽ không gửi email quảng cáo tới địa chỉ này nữa.",
            "Done. Bàn Toán will not send promotional emails to this address again.")}</p>
        ) : (
          <>
            <p>
              <button type="button" className="pay-btn" disabled={state === "sending"} onClick={() => void unsubscribe()}>
                {state === "sending" ? t(lang, "Đang hủy…", "Unsubscribing…") : t(lang, "Hủy nhận tin", "Unsubscribe")}
              </button>
            </p>
            {note ? <p className="chat-note" role="alert">{note}</p> : null}
          </>
        )}
      </section>
    </PageFrame>
  );
}
