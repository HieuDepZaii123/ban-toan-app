import { useEffect, useState } from "react";
import { ownerSecret, rememberCode } from "../lib/referral.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type Stats = {
  code: string;
  rateBps: number;
  visits: number;
  ordersPending: number;
  ordersPaid: number;
  commissionAccrued: number;
  commissionApproved: number;
};

/** Người dùng đã khai mình từ 18 tuổi trên máy này. Học sinh không tham gia chương trình giới thiệu. */
const ADULT_KEY = "bt-refer-adult";

function vnd(amount: number): string {
  return `${new Intl.NumberFormat("vi-VN").format(amount)}đ`;
}

export function ReferPage() {
  const lang = useLang();
  const [adult, setAdult] = useState(() => {
    try { return localStorage.getItem(ADULT_KEY) === "1"; } catch { return false; }
  });
  const [ticked, setTicked] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<"" | "code" | "network">("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = t(lang, "Giới thiệu bạn bè · Bàn Toán", "Refer a friend · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    if (!adult) return;
    let live = true;
    void fetch("/api/premium/affiliate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "stats", adult: true, ownerSecret: ownerSecret() }),
    }).then(async (res) => {
      const body = await res.json() as Stats & { error?: string };
      if (!live) return;
      if (!res.ok || !body.code) {
        setError("code");
        return;
      }
      rememberCode(body.code);
      setStats(body);
    }).catch(() => { if (live) setError("network"); });
    return () => { live = false; };
  }, [adult]);

  const link = stats ? `${window.location.origin}/?ref=${stats.code}` : "";
  const rate = stats ? stats.rateBps / 100 : 0;
  const errorText = error === "code"
    ? t(lang, "Chưa lấy được mã giới thiệu. Thử lại sau.", "Couldn't get your referral code. Try again later.")
    : error === "network"
      ? t(lang, "Không nối được máy chủ.", "Couldn't reach the server.")
      : "";

  return (
    <PageFrame
      kicker={t(lang, "Giới thiệu", "Refer")}
      title={t(lang, "Giới thiệu bạn bè", "Refer a friend")}
      lead={t(
        lang,
        "Dành cho phụ huynh, thầy cô và người lớn tự học. Hoa hồng được ghi khi người bạn giới thiệu mua Premium, và chỉ chi sau khi được duyệt.",
        "For parents, teachers and adult learners. Commission is recorded when someone you referred buys Premium, and it is paid only after approval.",
      )}
    >
      {!adult ? (
        <section className="tool-card" aria-labelledby="refer-gate">
          <h2 id="refer-gate">{t(lang, "Chỉ dành cho người từ 18 tuổi", "For adults aged 18 or older only")}</h2>
          <p>{t(lang, "Học sinh không tham gia chương trình này và không nhận hoa hồng. Nếu bạn là học sinh, bạn vẫn có thể gửi địa chỉ Bàn Toán cho bạn bè mà không cần mã nào.", "Students do not take part in this programme and do not earn commission. If you are a student, you can still share Bàn Toán with friends without any code.")}</p>
          <label className="pay-consent">
            <input type="checkbox" checked={ticked} onChange={(event) => setTicked(event.target.checked)} />
            <span>{t(lang, "Tôi từ 18 tuổi trở lên.", "I am 18 or older.")}</span>
          </label>
          <button
            type="button"
            className="pay-btn"
            disabled={!ticked}
            onClick={() => {
              try { localStorage.setItem(ADULT_KEY, "1"); } catch { /* cho lần mở này */ }
              setAdult(true);
            }}
          >
            {t(lang, "Mở link giới thiệu", "Open my referral link")}
          </button>
        </section>
      ) : null}
      {errorText ? <p className="empty">{errorText}</p> : null}
      {adult && !stats && !error ? <p className="loading">{t(lang, "Đang mở mã…", "Loading your code…")}</p> : null}
      {stats ? (
        <>
          <section className="tool-card">
            <b>{t(lang, "Link của bạn", "Your link")}</b>
            <p className="pay-note">{link}</p>
            <button
              type="button"
              className="pay-btn"
              onClick={() => {
                void navigator.clipboard.writeText(link).then(() => setCopied(true)).catch(() => setCopied(false));
              }}
            >
              {copied ? t(lang, "Đã chép", "Copied") : t(lang, "Chép link", "Copy link")}
            </button>
            <p className="lecture-note">
              {t(
                lang,
                `Mã ${stats.code}. Hoa hồng ${rate}% trên mỗi đơn đã thanh toán. Tự mở link của mình không được tính.`,
                `Code ${stats.code}. ${rate}% commission on each paid order. Opening your own link doesn't count.`,
              )}
            </p>
          </section>
          <div className="tier-row">
            <article><b>{stats.visits}</b><span>{t(lang, "Lượt khách", "Visits")}</span></article>
            <article><b>{stats.ordersPending}</b><span>{t(lang, "Đơn đang chờ", "Pending orders")}</span></article>
            <article><b>{stats.ordersPaid}</b><span>{t(lang, "Đơn đã trả", "Paid orders")}</span></article>
            <article><b>{vnd(stats.commissionAccrued)}</b><span>{t(lang, "Hoa hồng tạm tính", "Commission accrued")}</span></article>
            <article><b>{vnd(stats.commissionApproved)}</b><span>{t(lang, "Đã duyệt chi", "Approved for payout")}</span></article>
          </div>
        </>
      ) : null}
    </PageFrame>
  );
}
