/** Công tắc «Góp kết quả học ẩn danh» (mặc định tắt) và nút xóa kết quả đã gửi. */
import { useState } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { deleteSentOutcomes, learnerId, setSharing, sharingBlocked, sharingOn } from "./outcomes.ts";

export function ShareToggle({ compact = false }: { compact?: boolean }) {
  const lang = useLang();
  const [on, setOn] = useState(() => sharingOn());
  const [status, setStatus] = useState("");
  const blocked = sharingBlocked();
  return (
    <div className={compact ? "learn-share is-compact" : "learn-share"}>
      <label>
        <input type="checkbox" checked={on} disabled={blocked} onChange={(event) => { setSharing(event.target.checked); setOn(sharingOn()); setStatus(""); }} />{" "}
        {t(lang, "Góp kết quả học ẩn danh để đo Bàn Toán giúp học tốt đến đâu", "Share anonymous learning results so we can measure how well Bàn Toán helps")}
      </label>
      <p className="lecture-note">
        {t(lang,
          "Mặc định tắt. Khi bật, máy gửi mã kỹ năng, mã câu, đúng hay sai, điểm luyện tập (chưa xác nhận vận dụng) và số ngày từ lần làm trước, kèm một mã ngẫu nhiên của máy này. Không gửi tên, email, tài khoản, lớp hay chữ bạn gõ. Nếu bạn dưới 16 tuổi, hãy hỏi bố mẹ trước khi bật.",
          "Off by default. When on, this device sends the skill and exercise ids, right or wrong, the practice score (transfer not verified) and the days since your last try, with a random id for this device. No name, email, account, grade or typed text is sent. If you are under 16, ask a parent before turning it on.")}
        {blocked ? ` ${t(lang, "Trình duyệt đang bật Do Not Track hoặc Global Privacy Control nên không gửi gì.", "Your browser has Do Not Track or Global Privacy Control on, so nothing is sent.")}` : ""}
      </p>
      {!compact && learnerId() ? (
        <p>
          <button type="button" className="text-btn" onClick={() => {
            setStatus(t(lang, "Đang xóa…", "Deleting…"));
            void deleteSentOutcomes().then((ok) => setStatus(ok
              ? t(lang, "Đã xóa mọi kết quả máy này đã gửi.", "Every result this device sent has been deleted.")
              : t(lang, "Chưa xóa được, hãy thử lại khi có mạng.", "Could not delete yet. Try again when you are online.")));
          }}>{t(lang, "Xóa kết quả đã gửi", "Delete the results already sent")}</button>
          {status ? <span role="status"> {status}</span> : null}
        </p>
      ) : null}
    </div>
  );
}
