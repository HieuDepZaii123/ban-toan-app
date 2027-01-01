import { useEffect, useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import {
  backupFilename,
  createBackup,
  readBackupFile,
  restoreBackup,
  RollbackError,
  serializeBackup,
  validateBackup,
  type BackupError,
} from "../lib/backup.ts";
import { applyDisplayPrefs } from "../lib/displayPrefs.ts";
import { drillSyncBlocked, drillSyncOn, setDrillSync } from "../lib/drillSync.ts";
import { clearDeviceData } from "../lib/privacy.ts";
import { ShareToggle } from "../learn/ShareToggle.tsx";
import { setUsageOff, usageOff } from "../lib/usage.ts";
import { reloadStoreFromDisk } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { PARENT_REFUND_DAYS, PAYBACK_WORKING_DAYS, REFUND_DAYS, REPLY_WORKING_DAYS, SUPPORT_EMAIL } from "../premium/terms.ts";

/** AI providers the tutor may forward a question to (server/chat/free.ts). */
const AI_PROVIDERS = "Groq, Google Gemini, OpenRouter, Mistral AI, NVIDIA, Z.ai";

type BackupNotice = { tone: "ok" | "error" | "info"; text: string };

function backupErrorText(lang: "vi" | "en", error: BackupError): string {
  switch (error) {
    case "invalid_json":
      return t(lang, "Tệp không phải JSON hợp lệ.", "The file is not valid JSON.");
    case "not_backup":
      return t(lang, "Tệp này không phải bản sao lưu Bàn Toán.", "This is not a Bàn Toán backup file.");
    case "unsupported_version":
      return t(lang, "Bản sao lưu thuộc phiên bản chưa được hỗ trợ.", "This backup version is not supported.");
    case "invalid_data":
      return t(lang, "Bản sao lưu bị thiếu hoặc chứa dữ liệu không hợp lệ.", "The backup is incomplete or contains invalid data.");
    case "too_large":
      return t(lang, "Tệp sao lưu quá lớn (tối đa 5 MB và 250 mục).", "The backup file is too large (limit 5 MB and 250 items).");
    case "empty":
      return t(lang, "Bản sao lưu không có dữ liệu để khôi phục.", "The backup contains no data to restore.");
  }
}

function formatBackupDate(iso: string, lang: "vi" | "en"): string {
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function PolicyPage({ onReload = () => window.location.reload() }: { onReload?: () => void } = {}) {
  const lang = useLang();
  const { search } = useRoute();
  const [clearError, setClearError] = useState(false);
  const [backupNotice, setBackupNotice] = useState<BackupNotice | null>(null);
  const [backupBusy, setBackupBusy] = useState(false);
  const backupHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (new URLSearchParams(search).get("section") !== "backup") return;
    const heading = backupHeading.current;
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView?.({ block: "start" });
  }, [search]);
  const alive = useRef(true);
  const revokeTimer = useRef<number | null>(null);
  const pendingUrl = useRef<string | null>(null);
  useEffect(() => {
    document.title = t(lang, "Chính sách · Bàn Toán", "Policy · Bàn Toán");
  }, [lang]);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (revokeTimer.current !== null) window.clearTimeout(revokeTimer.current);
      if (pendingUrl.current) {
        try { URL.revokeObjectURL(pendingUrl.current); } catch { /* ignore */ }
      }
    };
  }, []);

  const releasePendingDownload = () => {
    if (revokeTimer.current !== null) {
      window.clearTimeout(revokeTimer.current);
      revokeTimer.current = null;
    }
    if (pendingUrl.current) {
      try { URL.revokeObjectURL(pendingUrl.current); } catch { /* ignore */ }
      pendingUrl.current = null;
    }
  };

  const downloadBackup = () => {
    setBackupNotice(null);
    releasePendingDownload();
    let url = "";
    try {
      const checked = validateBackup(createBackup());
      if (!checked.ok) {
        if (checked.error === "empty") {
          setBackupNotice({
            tone: "info",
            text: t(lang, "Chưa có dữ liệu học tập để sao lưu trên thiết bị này.", "There is no study data on this device to back up yet."),
          });
        } else {
          setBackupNotice({
            tone: "error",
            text: checked.error === "too_large"
              ? t(lang, "Dữ liệu học tập quá lớn để sao lưu (tối đa 5 MB và 250 mục).", "Study data is too large to back up (limit 5 MB and 250 items).")
              : t(lang, "Không thể tạo bản sao lưu từ dữ liệu hiện tại.", "Could not create a backup from the current data."),
          });
        }
        return;
      }
      const text = serializeBackup(checked.backup);
      const blob = new Blob([text], { type: "application/json;charset=utf-8" });
      url = URL.createObjectURL(blob);
      pendingUrl.current = url;
      const link = document.createElement("a");
      link.href = url;
      link.download = backupFilename();
      link.rel = "noopener";
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
      }
      revokeTimer.current = window.setTimeout(() => {
        try { URL.revokeObjectURL(url); } catch { /* ignore */ }
        if (pendingUrl.current === url) {
          pendingUrl.current = null;
          revokeTimer.current = null;
        }
      }, 1000);
      setBackupNotice({
        tone: "ok",
        text: t(
          lang,
          `Đã tạo bản sao lưu gồm ${checked.summary.count} mục. Tệp JSON không được mã hóa. Hãy giữ tệp ở nơi riêng tư.`,
          `Backup created with ${checked.summary.count} items. The JSON file is not encrypted. Keep it private.`,
        ),
      });
    } catch {
      if (url && pendingUrl.current === url) {
        try { URL.revokeObjectURL(url); } catch { /* ignore */ }
        pendingUrl.current = null;
      }
      setBackupNotice({
        tone: "error",
        text: t(lang, "Không thể tạo bản sao lưu trong trình duyệt này.", "The browser could not create the backup."),
      });
    }
  };

  const restoreFromFile = async (file: File) => {
    setBackupBusy(true);
    setBackupNotice(null);
    const parsed = await readBackupFile(file);
    if (!alive.current) return;
    if (!parsed.ok) {
      setBackupBusy(false);
      setBackupNotice({ tone: "error", text: backupErrorText(lang, parsed.error) });
      return;
    }
    const when = formatBackupDate(parsed.summary.exportedAt, lang);
    const confirmed = window.confirm(t(
      lang,
      `Khôi phục bản sao lưu ngày ${when} (${parsed.summary.count} mục)? Dữ liệu học tập và tùy chọn trên máy sẽ bị thay thế. Các mục cũ không có trong tệp sẽ bị xóa. Mã gói và PIN phụ huynh được giữ nguyên. Không thể hoàn tác.`,
      `Restore the backup from ${when} (${parsed.summary.count} items)? This replaces study data and preferences on this device and removes existing items missing from the file. The plan key and parent PIN are kept. This cannot be undone.`,
    ));
    if (!alive.current) return;
    if (!confirmed) {
      setBackupBusy(false);
      setBackupNotice({
        tone: "info",
        text: t(lang, "Đã hủy khôi phục. Dữ liệu hiện tại không thay đổi.", "Restore cancelled. Current data was not changed."),
      });
      return;
    }
    let written = false;
    try {
      const result = restoreBackup(parsed.backup);
      written = true;
      reloadStoreFromDisk();
      applyDisplayPrefs();
      setBackupBusy(false);
      setBackupNotice({
        tone: "ok",
        text: t(
          lang,
          `Đã khôi phục ${result.restored} mục${result.removed ? ` và xóa ${result.removed} mục cũ` : ""}. Đang tải lại trang…`,
          `Restored ${result.restored} items${result.removed ? ` and removed ${result.removed} old items` : ""}. Reloading the page…`,
        ),
      });
      onReload();
    } catch (error) {
      if (!alive.current) return;
      setBackupBusy(false);
      setBackupNotice({
        tone: "error",
        text: written
          ? t(lang, "Dữ liệu đã được khôi phục. Hãy tải lại trang để xem thay đổi.", "Data restored. Reload the page to see your changes.")
          : error instanceof RollbackError
            ? t(lang, "Trình duyệt không thể khôi phục đầy đủ dữ liệu cũ. Hãy giữ tệp sao lưu và kiểm tra dung lượng trống.", "Previous data could not be fully restored. Keep the backup file and check available space.")
            : t(
                lang,
                "Không thể ghi bản sao lưu vào trình duyệt (có thể bộ nhớ đã đầy). Dữ liệu cũ được giữ nguyên.",
                "The browser could not write the backup (storage may be full). Previous data was kept.",
              ),
      });
    }
  };
  const contact = SUPPORT_EMAIL
    ? <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
    : <>{t(lang, "địa chỉ liên hệ ghi trong biên lai thanh toán", "the contact address on your payment receipt")}</>;

  return (
    <PageFrame
      kicker={t(lang, "Quyền riêng tư · Điều khoản · Hoàn tiền", "Privacy · Terms · Refunds")}
      title={t(lang, "Chính sách", "Policy")}
      lead={t(
        lang,
        "Bàn Toán dành cho học sinh lớp 1–12. Trang này nói rõ dữ liệu nào ở lại trên máy, dữ liệu nào rời máy, và cách mua, hoàn tiền gói trả phí.",
        "Bàn Toán is for students in grades 1–12. This page says which data stays on your device, which leaves it, and how buying and refunding a paid plan works.",
      )}
    >
      <p>
        {t(
          lang,
          "Bàn Toán là nền tảng học toán lớp 1–12 kiểu “bàn học sống”: bài đọc, hình tương tác, bài luyện và lời giải từng bước nằm cùng một trang để học sinh tự đọc, thử và sửa. Chính sách này giải thích cách dữ liệu được xử lý, quyền riêng tư và các điều khoản sử dụng liên quan.",
          "Bàn Toán is a grade 1–12 maths platform shaped like a “living study desk”: reading, interactive figures, practice and step-by-step solutions on one page so students can read, try and fix their work. This policy explains how data is handled, privacy and the terms of use.",
        )}
      </p>
      <section className="policy" aria-labelledby="p-data">
        <h2 id="p-data">{t(lang, "1. Dữ liệu ở lại trên máy", "1. Data that stays on your device")}</h2>
        <p>{t(lang,
          "Tiến độ, câu đã làm, mức thành thạo từng kỹ năng ở bản đồ kiến thức, ghi chú, lịch sử trò chuyện với trợ lý và mã gói được lưu trong bộ nhớ trình duyệt (localStorage) của máy này. Tài khoản là tùy chọn (mục 3). Bàn Toán không dùng công cụ quảng cáo. Số đếm lượt dùng ẩn danh ở mục 3 do chính máy chủ Bàn Toán giữ; lượt xem trang được đếm bằng Vercel Web Analytics, không dùng cookie (mục 3). Cả hai tắt được. Xóa dữ liệu trang web trong trình duyệt là xóa hết những thứ này.",
          "Progress, answers, the per-skill mastery shown on the knowledge map, notes, tutor chat history and the plan key are kept in this browser's storage (localStorage). Accounts are optional (section 3). Bàn Toán uses no advertising tools. The anonymous usage counts in section 3 are kept by the Bàn Toán server itself; page views are counted with Vercel Web Analytics, without cookies (section 3). Both can be turned off. Clearing this site's data in the browser removes all of it.")}</p>
        <p>{t(lang,
          "Trên máy dùng chung, hãy xóa dữ liệu trang khi dùng xong nếu không muốn người khác thấy ghi chú hay mã gói.",
          "On a shared device, clear the site data when you finish if you do not want others to see your notes or plan key.")}</p>
      </section>

      <section className="policy" aria-labelledby="p-protect">
        <h2 id="p-protect">{t(lang, "2. Bảo vệ thông tin trên thiết bị", "2. Protecting information on your device")}</h2>
        <p>{t(lang,
          "Dữ liệu trong bộ nhớ trình duyệt không được Bàn Toán mã hóa riêng. Nếu dùng máy chung, hãy dùng hồ sơ trình duyệt riêng, khóa màn hình khi rời máy và không lưu thông tin nhạy cảm trong ghi chú hay cuộc trò chuyện.",
          "Bàn Toán does not separately encrypt data in browser storage. On a shared computer, use your own browser profile, lock the screen when you step away, and avoid putting sensitive information in notes or chats.")}</p>
        <section className="backup-card" aria-labelledby="p-backup">
          <h3 id="p-backup" tabIndex={-1} ref={backupHeading}>{t(lang, "Sao lưu và khôi phục dữ liệu học tập", "Back up and restore study data")}</h3>
          <p className="backup-note">{t(
            lang,
            "Tệp JSON không được mã hóa. Tệp có thể chứa tiến độ, ghi chú, lịch sử trò chuyện, hình đã lưu, ảnh nền và tùy chọn. Hãy giữ tệp ở nơi riêng tư.",
            "The backup is plain, unencrypted JSON. It may include progress, notes, chat history, drawings, a background image and preferences. Keep it private.",
          )}</p>
          <p id="p-backup-note" className="backup-note">{t(
            lang,
            "Khôi phục sẽ thay thế dữ liệu học tập trên máy. Tệp không chứa mã gói, mã thiết bị, mã giới thiệu hay PIN phụ huynh. Các mã này được giữ nguyên trên máy.",
            "Restoring replaces study data on this device. The file does not contain the plan key, device ID, referral codes or parent PIN. These stay on the device.",
          )}</p>
          <div className="backup-tools">
            <button type="button" className="text-btn" disabled={backupBusy} onClick={downloadBackup}>
              {t(lang, "Tải bản sao lưu (.json)", "Download backup (.json)")}
            </button>
            <label className="text-btn backup-pick">
              {t(lang, "Khôi phục từ tệp…", "Restore from file…")}
              <input
                type="file"
                accept="application/json,.json"
                aria-describedby={backupNotice?.tone === "error" ? "p-backup-note p-backup-status" : "p-backup-note"}
                disabled={backupBusy}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) void restoreFromFile(file);
                }}
              />
            </label>
          </div>
          {backupNotice ? (
            <p
              id="p-backup-status"
              className={`backup-status is-${backupNotice.tone}`}
              role={backupNotice.tone === "error" ? "alert" : "status"}
            >
              {backupNotice.text}
            </p>
          ) : null}
        </section>

        <h3>{t(lang, "Xóa dữ liệu đã lưu", "Clear saved data")}</h3>
        <p>{t(lang,
          "Bạn có thể xóa dữ liệu Bàn Toán đang lưu trên trình duyệt này. Thao tác sẽ xóa tiến độ, ghi chú, lịch sử trò chuyện, mã gói và tùy chọn đã lưu trên thiết bị; không thể khôi phục từ trình duyệt sau khi xóa.",
          "You can clear Bàn Toán data saved in this browser. This removes progress, notes, chat history, the plan key and saved preferences from this device; the browser cannot restore them afterward.")}</p>
        <p>{t(lang,
          "Nút này chỉ xóa localStorage và sessionStorage của trang trên thiết bị hiện tại. Nó không xóa bản sao bài luyện đã đồng bộ lên máy chủ, hồ sơ thanh toán, cookie khôi phục đơn hàng hoặc nội dung đã gửi tới nhà cung cấp AI. Hãy liên hệ Bàn Toán để hỏi về dữ liệu ở máy chủ; dữ liệu nhà cung cấp AI tuân theo chính sách riêng của họ.",
          "This button only clears this site's localStorage and sessionStorage on this device. It does not delete drill backups synced to the server, payment records, order-recovery cookies or content already sent to an AI provider. Contact Bàn Toán about server-held data; AI-provider data is governed by their own policies.")}</p>
        <button
          type="button"
          className="text-btn"
          disabled={backupBusy}
          onClick={() => {
            if (!window.confirm(t(
              lang,
              "Xóa tiến độ, ghi chú, lịch sử trò chuyện, mã gói và tùy chọn đang lưu trên thiết bị này? Không thể hoàn tác.",
              "Clear saved progress, notes, chat history, plan key and preferences from this device? This cannot be undone.",
            ))) return;
            try {
              clearDeviceData();
            } catch {
              setClearError(true);
              return;
            }
            reloadStoreFromDisk();
            onReload();
          }}
        >
          {t(lang, "Xóa dữ liệu trên thiết bị này", "Clear data on this device")}
        </button>
        {clearError ? (
          <p role="alert">{t(
            lang,
            "Không thể xóa hết dữ liệu trong trình duyệt. Hãy vào cài đặt trình duyệt và xóa dữ liệu của trang Bàn Toán.",
            "The browser could not clear all data. Open its settings and clear data for the Bàn Toán site.",
          )}</p>
        ) : null}
      </section>

      <section className="policy" aria-labelledby="p-out">
        <h2 id="p-out">{t(lang, "3. Dữ liệu rời khỏi máy", "3. Data that leaves your device")}</h2>
        <ul>
          <li>{t(lang,
            `Trợ lý toán: câu hỏi, ảnh đề bài nếu bạn gửi, và vài lượt trò chuyện gần nhất được gửi tới máy chủ Bàn Toán rồi chuyển cho một nhà cung cấp AI (${AI_PROVIDERS}). Gói miễn phí của các nhà cung cấp này có thể dùng nội dung để cải thiện mô hình. Đừng gửi họ tên, địa chỉ, số điện thoại hay ảnh có thông tin cá nhân.`,
            `Maths tutor: your question, a photo of the problem if you send one, and the last few turns go to the Bàn Toán server and then to one AI provider (${AI_PROVIDERS}). These providers' free tiers may use content to improve their models. Do not send names, addresses, phone numbers or photos with personal details.`)}</li>
          <li>{t(lang,
            "Chấm bài làm (/cham-bai): đề và các bước con ghi được gửi tới máy chủ Bàn Toán rồi tới một nhà cung cấp AI như trên. Kết quả chấm chỉ lưu trên máy này.",
            "Marking (/cham-bai): the problem and the steps you write go to the Bàn Toán server and then to one AI provider, as above. The marking result is stored only on this device.")}</li>
          <li>{t(lang,
            "Giới hạn lượt hỏi và lượt chấm: máy chủ đếm lượt theo một mã ngẫu nhiên của trình duyệt (hoặc mã gói đã băm) và địa chỉ mạng, giữ tối đa tám ngày rồi xóa.",
            "Question and marking limits: the server counts uses by a random browser id (or a hashed plan key) and network address, kept for at most eight days and then deleted.")}</li>
          <li>{t(lang,
            "Báo cáo tuần cho phụ huynh: báo cáo nằm trong phần sau dấu # của đường link, trình duyệt không gửi phần này lên máy chủ. Ai có link đều đọc được.",
            "Weekly parent report: the report sits in the part of the link after #, which browsers never send to the server. Anyone with the link can read it.")}</li>
          <li>{t(lang,
            "Luyện chung (/luyen, mặc định tắt): bình thường đáp án chỉ nằm trên máy này. Chỉ khi bạn tự bật ở đây, mỗi lần chọn đáp án, trình duyệt gửi câu đã làm và đáp án đã chọn tới dịch vụ cơ sở dữ liệu Supabase, kèm mã ngẫu nhiên của máy này, không kèm tên hay email. Trước đây mục này tự gửi, nên máy từng làm trang Luyện chung có thể đã có một bản trên máy chủ. Tắt đi thì máy ngừng gửi nhưng bản đã gửi vẫn còn; muốn xóa, hãy liên hệ theo mục 7 kèm mã máy. App chưa có cách tải bản này về máy: muốn chuyển máy, hãy dùng tệp sao lưu ở mục 2.",
            "Shared drill (/luyen, off by default): normally your answers stay on this device. Only if you turn it on here, each time you pick an answer your browser sends the questions done and the answers picked to the Supabase database service, with this device's random id and no name or email. This used to be sent automatically, so a device that has used the shared drill may already have a copy on the server. Turning it off stops sending but keeps the copy already sent; to delete it, contact us as in section 7 with the device id. The app cannot download this copy: to move devices, use the backup file in section 2.")}
            {" "}<DrillSyncSwitch /></li>
          <li>{t(lang,
            "Khi mua gói trả phí, máy chủ lưu email, gói, số tiền, mã đơn và mã giao dịch. Trình duyệt giữ một cookie riêng cho từng đơn trong 48 giờ để bạn lấy mã sau khi thanh toán. Hãy chép mã trước khi xóa dữ liệu trang. Máy chủ kiểm tra mã khi bạn dùng quyền của gói. MoMo, ngân hàng hoặc mạng blockchain (USDT/USDC cho người mua ngoài Việt Nam) xử lý thanh toán theo điều khoản của họ.",
            "When you buy a paid plan, the server stores your email, plan, amount, order ID and transaction ID. A separate browser cookie for each order lets you retrieve the key for 48 hours after creating the order. Copy the key before clearing site data. The server checks your key when you use your plan. MoMo, your bank or a blockchain network (USDT/USDC for buyers outside Vietnam) processes payment under its own terms.")}</li>
          <li id="p-news">{t(lang,
            "Nhận tin qua email: chỉ khi bạn tự đánh dấu ô đồng ý ở ô đăng ký nhận tin, máy chủ mới lưu email, vai trò (phụ huynh, giáo viên hoặc người học từ 18 tuổi), trang bạn đăng ký, thời điểm và phiên bản lời đồng ý. Bàn Toán gửi một thư xác nhận và chỉ gửi tin sau khi bạn bấm Xác nhận trong thư đó; thư đi qua dịch vụ gửi email Resend, nơi xử lý địa chỉ email và nội dung thư để chuyển đi. Học sinh dưới 18 tuổi nhờ bố mẹ đăng ký bằng email của bố mẹ. Email chỉ dùng để Bàn Toán gửi tin của chính mình, không bán hay chia sẻ cho ai. Mỗi thư có link hủy; sau khi hủy, Bàn Toán ngừng gửi ngay. Muốn xóa hẳn email khỏi danh sách, hãy liên hệ theo mục 7.",
            "Email news: only when you tick the consent box in the signup form does the server store your email, role (parent, teacher or learner aged 18 or over), the page you signed up on, and the time and version of your consent. Bàn Toán sends one confirmation email and sends news only after you press Confirm in it; emails go through the Resend email service, which handles your address and the message to deliver it. Students under 18 ask a parent to sign up with the parent's email. Your email is used only for Bàn Toán's own news and is never sold or shared. Every email has an unsubscribe link, and Bàn Toán stops sending as soon as you use it. To have your email removed from the list entirely, use the contact in section 7.")}</li>
          <li id="p-account">{t(lang,
            "Tài khoản (không bắt buộc, /tai-khoan): đăng nhập bằng email qua Supabase Auth. Supabase lưu email và lúc đăng nhập; máy chủ Bàn Toán lưu vai trò bạn chọn (học sinh, phụ huynh, giáo viên), gói đã gắn vào tài khoản kèm thời hạn, bản băm mã của từng máy đang dùng gói qua tài khoản và lúc cấp mã, và nếu là giáo viên thì tên lớp và id tài khoản của học sinh đã vào lớp. Không lưu tên, ngày sinh hay điểm của học sinh. Người dưới 16 tuổi chỉ tạo tài khoản khi cha mẹ hoặc người giám hộ đồng ý. Nút «Xóa dữ liệu tài khoản» ở trang Tài khoản xóa vai trò, lớp, liên kết gói và mã của các máy; muốn xóa cả email ở Supabase thì liên hệ mục 7.",
            "Account (optional, /tai-khoan): sign-in by email through Supabase Auth. Supabase stores your email and sign-in times; the Bàn Toán server stores the role you pick (student, parent, teacher), the plans linked to the account with their dates, a hashed code for each device using the plan through the account and when it was issued, and for teachers the class names and the account ids of students who joined. No student names, birth dates or scores are stored. People under 16 create an account only with a parent's or guardian's agreement. The “Delete account data” button on the Account page removes the role, classes, plan links and device codes; to delete the email at Supabase too, use section 7.")}</li>
          <li id="p-trial">{t(lang,
            "Dùng thử 7 ngày (trang Nâng cấp): khi bạn bấm Bắt đầu dùng thử, máy chủ lưu bản băm của mã dùng thử, bản băm mã ngẫu nhiên của máy này (để mỗi máy chỉ thử một lần), gói thử, lúc bắt đầu và lúc hết hạn, và nhãn nguồn nếu bạn vào từ link quảng bá (ví dụ «tiktok»); nếu bạn đang đăng nhập hoặc tự gắn mã thử vào tài khoản thì lưu thêm id tài khoản; nếu sau đó máy này kích hoạt một gói đã mua thì lưu mã đơn và gói đó, để biết bao nhiêu người thử rồi mua. Để chặn mở nhiều lượt thử từ một mạng, máy chủ đếm số lượt bắt đầu theo bản băm địa chỉ mạng trong 8 ngày, không lưu địa chỉ mạng. Không cần thẻ hay email; hết hạn thì tự dừng, không trừ tiền.",
            "7-day trial (Upgrade page): when you press Start the trial, the server stores a hash of the trial key, a hash of this device's random id (so each device gets one trial), the plan tried, the start and end times, and a source label if you arrived from a promotional link (for example “tiktok”); if you are signed in or link the trial key to your account, it also stores the account id; if this device later activates a paid plan, it stores that order id and plan, to learn how many people buy after trying. To stop many trials from one network, the server counts trial starts by a hash of the network address for 8 days and does not store the address. No card or email is needed; the trial stops by itself and nothing is charged.")}</li>
          <li id="p-usage">{t(lang,
            "Đếm lượt dùng ẩn danh: để biết tính năng nào được dùng và nên định giá các gói thế nào, trình duyệt gửi tới máy chủ Bàn Toán loại việc (mở trang nào, dùng thi thử, trợ lý, chấm bài hay Lớp học), gói và kỳ bạn xem hay bấm mua, cách trả bạn chọn, và câu trả lời nếu bạn tự chọn mức giá sẵn sàng trả. Kèm một mã ngẫu nhiên của tab, mất khi đóng tab. Không gửi tên, email, địa chỉ mạng, điểm, đáp án, chữ bạn gõ hay mã gói. Số liệu giữ tối đa 365 ngày, không bán hay chia sẻ cho ai. Trình duyệt bật Do Not Track hoặc Global Privacy Control thì không gửi gì. Bàn Toán cũng đếm lượt xem trang bằng Vercel Web Analytics của Vercel, nơi chạy trang web: gửi đường dẫn trang (bỏ phần sau dấu ? và #), trang dẫn tới, quốc gia, loại thiết bị, hệ điều hành và trình duyệt, không dùng cookie. Công tắc dưới đây, Do Not Track và Global Privacy Control tắt cả phần này.",
            "Anonymous usage counts: to learn which features are used and how to price the plans, your browser sends the Bàn Toán server the kind of action (which page you open, whether you use mock exams, the tutor, marking or the Classroom), the plan and term you view or pick, the payment method you choose, and your answer if you choose a price you would pay. A random tab id comes with it and is lost when the tab closes. No name, email, network address, scores, answers, typed text or plan key is sent. The counts are kept for at most 365 days and are never sold or shared. Nothing is sent when the browser has Do Not Track or Global Privacy Control on. Bàn Toán also counts page views with Vercel Web Analytics from Vercel, which hosts the site: the page path (without anything after ? or #), the referring page, country, device type, operating system and browser are sent, with no cookies. The switch below, Do Not Track and Global Privacy Control turn this off too.")}
            {" "}<UsageSwitch /></li>
          <li id="p-learn">{t(lang,
            "Góp kết quả học ẩn danh (mặc định tắt): chỉ khi bạn tự bật ở đây hoặc ở bản đồ kiến thức, mỗi lần trả lời một câu luyện chấm tự động, trình duyệt gửi tới máy chủ Bàn Toán mã kỹ năng, mã câu, đúng hay sai, chế độ luyện, mức thành thạo sau câu đó, số ngày từ lần làm trước của câu và đây là lần thứ mấy làm kỹ năng, kèm một mã ngẫu nhiên của máy này. Mã đó không gắn với tài khoản, tên, email hay địa chỉ mạng; không gửi lớp, đáp án đã nhập hay chữ bạn gõ. Bàn Toán chỉ dùng số liệu này để đo việc học có tiến bộ thật không (tỉ lệ đúng trước và sau, nhớ được sau bao nhiêu ngày, mất bao lâu để vững) và sửa bài cho tốt hơn; không bán hay chia sẻ cho ai. Giữ tối đa 365 ngày. Nút «Xóa kết quả đã gửi» xóa ngay mọi dòng của mã máy này. Người dưới 16 tuổi chỉ bật khi cha mẹ hoặc người giám hộ đồng ý. Trình duyệt bật Do Not Track hoặc Global Privacy Control thì không gửi gì.",
            "Share anonymous learning results (off by default): only if you turn it on here or on the knowledge map, each time you answer an auto-marked exercise your browser sends the Bàn Toán server the skill id, exercise id, right or wrong, the practice mode, your mastery after that answer, the days since your last try of that exercise and how many times you have practised the skill, with a random id for this device. That id is not linked to an account, name, email or network address; no grade, typed answer or text is sent. Bàn Toán uses these numbers only to measure whether learning really improves (accuracy before and after, what is remembered after how many days, how long mastery takes) and to improve the lessons; they are never sold or shared. They are kept for at most 365 days. The “Delete the results already sent” button removes every row for this device's id at once. People under 16 turn it on only with a parent's or guardian's agreement. Nothing is sent when the browser has Do Not Track or Global Privacy Control on.")}
            <ShareToggle compact={false} /></li>
          <li>{t(lang,
            "Nhạc học: chỉ phát tệp được lưu trên chính máy chủ Bàn Toán, không tải dịch vụ video bên ngoài.",
            "Study music: only files hosted on the Bàn Toán server are played; no outside video service is loaded.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="p-kids">
        <h2 id="p-kids">{t(lang, "4. Học sinh dưới 16 tuổi", "4. Students under 16")}</h2>
        <p>{t(lang,
          "Người dưới 16 tuổi không tự mua gói trả phí: cha mẹ hoặc người giám hộ mua giúp. Người từ 16 đến dưới 18 tuổi cần cha mẹ hoặc người giám hộ đồng ý, và không trả bằng tiền mã hóa. Chương trình giới thiệu chỉ dành cho người từ 18 tuổi.",
          "People under 16 cannot buy a paid plan themselves: a parent or guardian buys it for them. Buyers aged 16 or 17 need the agreement of a parent or guardian and cannot pay with crypto. The referral programme is only for people aged 18 or older.")}</p>
        <p>{t(lang,
          `Nếu trẻ đã mua mà cha mẹ không biết, cha mẹ được hoàn đủ 100% trong ${PARENT_REFUND_DAYS} ngày kể từ lúc thanh toán, không tính vào giới hạn một lần ở mục 4.`,
          `If a child bought a paid plan without a parent knowing, the parent gets a full refund within ${PARENT_REFUND_DAYS} days of payment, separate from the one-refund limit in section 4.`)}</p>
        <p>{t(lang,
          `Cha mẹ có thể yêu cầu xem hoặc xóa bản ghi đơn của con, kèm mã đơn hoặc email đã dùng khi mua. Bàn Toán trả lời trong ${REPLY_WORKING_DAYS} ngày làm việc và xóa trong 7 ngày, trừ phần luật kế toán buộc phải lưu.`,
          `Parents can ask to see or delete their child's order record, giving the order id or the email used at checkout. We reply within ${REPLY_WORKING_DAYS} working days and delete within 7 days, except records accounting law requires us to keep.`)}</p>
      </section>

      <section className="policy" aria-labelledby="p-buy">
        <h2 id="p-buy">{t(lang, "5. Gói trả phí và hoàn tiền", "5. Paid plans and refunds")}</h2>
        <p>{t(lang,
          "Gói trả phí mua một lần theo kỳ 30 hoặc 365 ngày, không tự gia hạn. Quyền gắn với mã gói. Trên máy khác, nhập mã ở trang Nâng cấp, hoặc gắn mã vào tài khoản rồi đăng nhập (tối đa 10 máy, chung một hạn mức lượt hỏi).",
          "Paid plans are bought once for 30 or 365 days and never renews automatically. It is tied to the plan key, which can be entered on another device on the Upgrade page, or linked to an account so signing in is enough (up to 10 devices sharing one question allowance).")}</p>

        <h3>{t(lang, "Khi nào được hoàn", "When you can get a refund")}</h3>
        <ul>
          <li>{t(lang,
            `Trong ${REFUND_DAYS} ngày kể từ lúc thanh toán: hoàn đủ 100% vì bất kỳ lý do gì, không cần giải thích. Mỗi email được hoàn theo cách này một lần.`,
            `Within ${REFUND_DAYS} days of payment: a full refund for any reason, no questions asked. Once per email address.`)}</li>
          <li>{t(lang,
            `Gói 365 ngày, sau ${REFUND_DAYS} ngày đầu: hoàn phần tháng chưa dùng, tính theo số tháng tròn còn lại nhân 1/12 giá gói. Ví dụ: mua 399.000đ, xin hoàn khi còn 8 tháng tròn → hoàn 266.000đ.`,
            `365-day plan after the first ${REFUND_DAYS} days: a refund for the unused whole months, at 1/12 of the price per month. Example: 399,000 VND with 8 whole months left returns 266,000 VND.`)}</li>
          <li>{t(lang,
            "Tiền đến sau khi đơn hết hạn 15 phút: nếu hệ thống đã nhận tiền, bạn vẫn được cấp quyền của gói. Nếu sau 24 giờ vẫn chưa thấy, hãy liên hệ kèm mã đơn và chọn nhận gói hoặc hoàn tiền.",
            "Payment that arrived after the 15-minute order window: the plan is still issued once the money is received. If nothing appears within 24 hours, contact us with the order id and choose the plan or a refund.")}</li>
          <li>{t(lang,
            "Bị trừ tiền hai lần cho cùng một đơn: lần thừa được hoàn đủ, không tính vào giới hạn một lần.",
            "Charged twice for one order: the extra payment is refunded in full and does not count as your one refund.")}</li>
          <li>{t(lang,
            "Lỗi từ phía Bàn Toán (trừ tiền mà không cấp quyền, gói không hoạt động): luôn hoàn đủ, không phụ thuộc thời hạn.",
            "Any fault on our side (charged without the plan, the plan not working): always a full refund, with no time limit.")}</li>
        </ul>

        <h3>{t(lang, "Cách xin hoàn", "How to ask")}</h3>
        <p>{t(lang,
          `Gửi email từ địa chỉ đã dùng khi mua, kèm mã đơn (bắt đầu bằng BT) và cách bạn đã trả. Bàn Toán trả lời trong ${REPLY_WORKING_DAYS} ngày làm việc và chuyển tiền lại trong tối đa ${PAYBACK_WORKING_DAYS} ngày làm việc. Thời hạn tính theo ngày bạn gửi thư.`,
          `Email us from the address used at checkout, with the order id (starts with BT) and how you paid. We reply within ${REPLY_WORKING_DAYS} working days and send the money within ${PAYBACK_WORKING_DAYS} working days. Deadlines count from the day you write.`)}</p>

        <h3>{t(lang, "Tiền về đâu", "How the money comes back")}</h3>
        <table className="policy-table">
          <thead>
            <tr>
              <th>{t(lang, "Đã trả bằng", "Paid with")}</th>
              <th>{t(lang, "Hoàn về", "Refunded to")}</th>
              <th>{t(lang, "Phí", "Fees")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t(lang, "Ví MoMo, QR MoMo", "MoMo wallet or MoMo QR")}</td>
              <td>{t(lang, "Đúng ví MoMo đã trả", "The same MoMo wallet")}</td>
              <td>{t(lang, "Bàn Toán chịu", "Paid by Bàn Toán")}</td>
            </tr>
            <tr>
              <td>{t(lang, "Chuyển khoản, VietQR", "Bank transfer or VietQR")}</td>
              <td>{t(lang, "Đúng tài khoản đã chuyển; sang tài khoản khác chỉ khi chủ tài khoản gốc xác nhận bằng email mua hàng", "The same bank account; another account only if the original account holder confirms from the checkout email")}</td>
              <td>{t(lang, "Bàn Toán chịu", "Paid by Bàn Toán")}</td>
            </tr>
            <tr>
              <td>{t(lang, "USDT, USDC", "USDT or USDC")}</td>
              <td>{t(lang, "Ví đã gửi, cùng mạng và cùng loại token, đúng số token đã nhận", "The sending wallet, same network and token, the same number of tokens received")}</td>
              <td>{t(lang, "Người mua chịu phí mạng", "Network fee paid by the buyer")}</td>
            </tr>
          </tbody>
        </table>
        <p>{t(lang,
          "USDT/USDC dành cho người mua ở ngoài Việt Nam, nơi không dùng được MoMo hay ngân hàng Việt Nam. Người mua ở Việt Nam hãy trả bằng MoMo, VietQR hoặc chuyển khoản. Tiền mã hóa được hoàn bằng đúng số token đã nhận, không quy đổi lại theo tỷ giá mới.",
          "USDT/USDC is for buyers outside Vietnam, who cannot use MoMo or a Vietnamese bank. Buyers in Vietnam should pay with MoMo, VietQR or bank transfer. Crypto is refunded as the same number of tokens received, not re-converted at a new rate.")}</p>

        <h3>{t(lang, "Không hoàn hoặc hoàn một phần", "No refund or a partial one")}</h3>
        <ul>
          <li>{t(lang, `Gói 30 ngày đã quá ${REFUND_DAYS} ngày kể từ lúc thanh toán.`, `A 30-day plan more than ${REFUND_DAYS} days after payment.`)}</li>
          <li>{t(lang, "Email đã được hoàn tiền “mọi lý do” một lần trước đó.", "A second “any reason” refund for the same email.")}</li>
          <li>{t(lang,
            "Tiền mã hóa gửi sai mạng, sai loại token, sai địa chỉ ví hay sai số lượng: khoản đó có thể không lấy lại được, và Bàn Toán không chịu trách nhiệm. Phần đã về ví Bàn Toán được hoàn trừ phí mạng.",
            "Crypto sent on the wrong network, token, address or amount may be unrecoverable, and Bàn Toán cannot take responsibility for it. Anything that reaches our wallet is returned minus network fees.")}</li>
          <li>{t(lang, "Giao dịch bị ngân hàng hoặc MoMo đánh dấu gian lận, hoặc mã gói bị chia sẻ công khai.", "Payments flagged as fraud by the bank or MoMo, or a plan key shared publicly.")}</li>
        </ul>

        <h3>{t(lang, "Sau khi hoàn tiền", "After a refund")}</h3>
        <p>{t(lang,
          "Mã gói ngừng hoạt động trên mọi máy. Tiến độ, điểm các đề đã làm và ghi chú vẫn nằm trên máy của bạn. Hoa hồng giới thiệu chưa chi của đơn bị hủy. Bản ghi đơn được giữ để đối soát kế toán; bạn có thể yêu cầu xóa, trừ phần luật buộc phải lưu. Bạn có thể mua lại gói bất cứ lúc nào.",
          "The plan key stops working on every device. Progress, scores and notes stay on your device. An unpaid referral commission for the order is cancelled. The order record is kept for accounting; you can ask us to delete it except where the law requires us to keep it. You can buy a plan again at any time.")}</p>
      </section>

      <section className="policy" aria-labelledby="p-use">
        <h2 id="p-use">{t(lang, "6. Điều khoản dùng", "6. Terms of use")}</h2>
        <ul>
          <li>{t(lang,
            "Nội dung và lời giải được kiểm bằng máy nhưng vẫn có thể sai. Nếu thấy sai, hãy báo để sửa. Bàn Toán là công cụ học, không thay thế thầy cô hay đề chính thức.",
            "Content and solutions are machine-checked but can still contain mistakes. Please report any you find. Bàn Toán is a study tool, not a substitute for teachers or official exams.")}</li>
          <li>{t(lang,
            "Trợ lý AI có thể nhầm. Hãy tự kiểm bước cuối, và đừng dùng nó để làm hộ bài kiểm tra.",
            "The AI tutor can be wrong. Check the last step yourself, and do not use it to do graded work for you.")}</li>
          <li>{t(lang,
            "Không dùng app để gửi nội dung xấu, quấy rối, hay cố vượt giới hạn lượt hỏi.",
            "Do not use the app to send harmful content, harass others, or work around the question limits.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="p-contact">
        <h2 id="p-contact">{t(lang, "7. Liên hệ", "7. Contact")}</h2>
        <p>{t(lang, "Hỏi đáp, hoàn tiền, xem hoặc xóa dữ liệu: ", "Questions, refunds, seeing or deleting data: ")}{contact}.</p>
        <p><A href="/nang-cap">{t(lang, "Về trang Nâng cấp", "Back to Upgrade")}</A></p>
      </section>
    </PageFrame>
  );
}

/** Tắt hoặc bật đếm lượt dùng ẩn danh trên máy này (src/lib/usage.ts). */
function UsageSwitch() {
  const lang = useLang();
  const [off, setOff] = useState(() => usageOff());
  return (
    <label className="policy-switch">
      <input type="checkbox" checked={!off} onChange={(event) => { setUsageOff(!event.target.checked); setOff(usageOff()); }} />
      {" "}{t(lang, "Gửi số đếm ẩn danh từ máy này", "Send anonymous counts from this device")}
    </label>
  );
}

/** Mã máy đã có sẵn, chỉ đọc: mở trang Chính sách không được tự tạo mã mới. */
function savedDeviceId(): string {
  try {
    return localStorage.getItem("ban-toan-device") ?? "";
  } catch {
    return "";
  }
}

/** Bật hoặc tắt gửi bản sao đáp án Luyện chung (src/lib/drillSync.ts). Mặc định tắt. */
function DrillSyncSwitch() {
  const lang = useLang();
  const [on, setOn] = useState(() => drillSyncOn());
  const [id] = useState(savedDeviceId);
  const blocked = drillSyncBlocked();
  return (
    <>
      <label className="policy-switch">
        <input type="checkbox" checked={on} disabled={blocked} onChange={(event) => { setDrillSync(event.target.checked); setOn(drillSyncOn()); }} />
        {" "}{t(lang, "Gửi bản sao đáp án Luyện chung từ máy này", "Send a copy of shared drill answers from this device")}
      </label>
      {blocked ? <>{" "}{t(lang, "Trình duyệt đang bật Do Not Track hoặc Global Privacy Control nên không gửi gì.", "Your browser has Do Not Track or Global Privacy Control on, so nothing is sent.")}</> : null}
      {id ? <>{" "}{t(lang, "Mã máy:", "Device id:")} <code>{id}</code></> : null}
    </>
  );
}
