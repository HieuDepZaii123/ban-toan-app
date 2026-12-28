import { useId, useState, type FormEvent } from "react";
import { NEWS_CONSENT, NEWS_ROLE_LABELS, NEWS_ROLES, type NewsRole } from "../lib/newsletterText.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "./useLang.ts";

type State = "idle" | "sending" | "done" | "error";

/**
 * Ô đăng ký nhận tin qua email. Ô đồng ý luôn để trống cho tới khi người dùng tự đánh dấu,
 * và nút Đăng ký chỉ bật khi đã có email, vai trò và dấu đồng ý.
 * `source` là tên ngắn của trang đặt ô này, ví dụ "phu-huynh".
 */
export function NewsletterSignup({ source }: { source: string }) {
  const lang = useLang();
  const id = useId();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<NewsRole | "">("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [note, setNote] = useState("");
  const ready = email.trim() !== "" && role !== "" && consent && state !== "sending";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!ready) return;
    setState("sending");
    setNote("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "subscribe", email: email.trim(), role, consent: true, source }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) {
        setState("error");
        setNote(body.message ?? t(lang, "Chưa đăng ký được. Hãy thử lại sau.", "Couldn't sign you up. Try again later."));
        return;
      }
      setState("done");
    } catch {
      setState("error");
      setNote(t(lang, "Không nối được máy chủ.", "Couldn't reach the server."));
    }
  }

  return (
    <section className="tool-card news-card" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{t(lang, "Nhận tin từ Bàn Toán qua email", "Get Bàn Toán news by email")}</h2>
      {state === "done" ? (
        <p className="chat-note" role="status">
          {t(lang,
            "Đã ghi nhận. Hãy mở thư xác nhận Bàn Toán vừa gửi và bấm Xác nhận để bắt đầu nhận tin. Mỗi thư đều có link để hủy.",
            "Thanks. Open the confirmation email Bàn Toán just sent and press Confirm to start. Every email has a link to unsubscribe.")}
        </p>
      ) : (
        <form onSubmit={(event) => void submit(event)} noValidate>
          <p>{t(lang,
            "Bài học mới, tính năng mới và ưu đãi Premium. Chỉ gửi khi bạn đồng ý.",
            "New lessons, new features and Premium offers. Sent only if you agree.")}</p>
          <label>
            <span>Email</span>
            <input type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <fieldset className="news-roles">
            <legend>{t(lang, "Bạn là", "You are")}</legend>
            {NEWS_ROLES.map((value) => (
              <label key={value}>
                <input type="radio" name={`${id}-role`} value={value} checked={role === value} onChange={() => setRole(value)} />
                <span>{t(lang, NEWS_ROLE_LABELS[value].vi, NEWS_ROLE_LABELS[value].en)}</span>
              </label>
            ))}
          </fieldset>
          <small>{t(lang,
            "Dưới 18 tuổi? Hãy nhờ bố mẹ đăng ký bằng email của bố mẹ.",
            "Under 18? Ask a parent to sign up with their own email.")}</small>
          <label className="news-consent">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
            <span>{t(lang, NEWS_CONSENT.vi, NEWS_CONSENT.en)}</span>
          </label>
          <p>
            <button type="submit" className="pay-btn" disabled={!ready}>
              {state === "sending" ? t(lang, "Đang gửi…", "Sending…") : t(lang, "Đăng ký nhận tin", "Sign up")}
            </button>
          </p>
          {note ? <p className="chat-note" role="alert">{note}</p> : null}
          <small>
            {t(lang, "Bàn Toán lưu email, vai trò, thời điểm bạn đồng ý và xác nhận. ", "Bàn Toán stores your email, role, and when you agreed and confirmed. ")}
            <A href="/chinh-sach">{t(lang, "Xem chính sách", "Read the policy")}</A>
          </small>
        </form>
      )}
    </section>
  );
}
