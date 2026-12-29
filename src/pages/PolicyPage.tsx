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
import { clearDeviceData } from "../lib/privacy.ts";
import { ShareToggle } from "../learn/ShareToggle.tsx";
import { setUsageOff, usageOff } from "../lib/usage.ts";
import { reloadStoreFromDisk } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { MyData } from "../ui/MyData.tsx";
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
          "Tiến độ, câu đã làm, mức thành thạo từng kỹ năng ở bản đồ kiến thức, ghi chú, lịch sử trò chuyện với trợ lý và mã gói được lưu trong bộ nhớ trình duyệt (localStorage) của máy này. Tài khoản là tùy chọn (mục 3). Bàn Toán không dùng công cụ quảng cáo hay công cụ phân tích của bên thứ ba; số đếm lượt dùng ẩn danh ở mục 3 do chính máy chủ Bàn Toán giữ và tắt được. Xóa dữ liệu trang web trong trình duyệt là xóa hết những thứ này.",
          "Progress, answers, the per-skill mastery shown on the knowledge map, notes, tutor chat history and the plan key are kept in this browser's storage (localStorage). Accounts are optional (section 3). Bàn Toán uses no advertising or third-party analytics tools; the anonymous usage counts in section 3 are kept by the Bàn Toán server itself and can be turned off. Clearing this site's data in the browser removes all of it.")}</p>
        <p>{t(lang,
          "Trên máy dùng chung, hãy xóa dữ liệu trang khi dùng xong nếu không muốn người khác thấy ghi chú hay mã gói.",
          "On a shared device, clear the site data when you finish if you do not want others to see your notes or plan key.")}</p>
      </section>

      <section className="policy" aria-labelledby="p-protect">
        <h2 id="p-protect">{t(lang, "2. Bảo vệ thông tin trên thiết bị", "2. Protecting information on your device")}</h2>
        <p>{t(lang,
          "Dữ liệu trong bộ nhớ trình duyệt không được Bàn Toán mã hóa riêng. Nếu dùng máy chung, hãy dùng hồ sơ trình duyệt riêng, khóa màn hình khi rời máy và không lưu thông tin nhạy cảm trong ghi chú hay cuộc trò chuyện.",
          "Bàn Toán does not separately encrypt data in browser storage. On a shared computer, use your own browser profile, lock the screen when you step away, and avoid putting sensitive information in notes or chats.")}</p>
        <MyData lang={lang} />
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
            "Luyện chung (/luyen): lựa chọn đáp án được sao lưu kèm một mã thiết bị ngẫu nhiên, không kèm tên hay email. Bạn tắt được việc này ở mục Dữ liệu của tôi phía trên.",
            "Shared drill (/luyen): your answer choices are backed up with a random device id, with no name or email. You can turn this off under My data above.")}</li>
          <li>{t(lang,
            "Khi mua gói trả phí, máy chủ lưu email, gói, số tiền, mã đơn và mã giao dịch. Trình duyệt giữ một cookie riêng cho từng đơn trong 48 giờ để bạn lấy mã sau khi thanh toán. Hãy chép mã trước khi xóa dữ liệu trang. Máy chủ kiểm tra mã khi bạn dùng quyền của gói. MoMo, ngân hàng hoặc mạng blockchain (USDT/USDC cho người mua ngoài Việt Nam) xử lý thanh toán theo điều khoản của họ.",
            "When you buy a paid plan, the server stores your email, plan, amount, order ID and transaction ID. A separate browser cookie for each order lets you retrieve the key for 48 hours after creating the order. Copy the key before clearing site data. The server checks your key when you use your plan. MoMo, your bank or a blockchain network (USDT/USDC for buyers outside Vietnam) processes payment under its own terms.")}</li>
          <li id="p-news">{t(lang,
            "Nhận tin qua email: chỉ khi bạn tự đánh dấu ô đồng ý ở ô đăng ký nhận tin, máy chủ mới lưu email, vai trò (phụ huynh, giáo viên hoặc người học từ 18 tuổi), trang bạn đăng ký, thời điểm và phiên bản lời đồng ý. Bàn Toán gửi một thư xác nhận và chỉ gửi tin sau khi bạn bấm Xác nhận trong thư đó; thư đi qua dịch vụ gửi email Resend, nơi xử lý địa chỉ email và nội dung thư để chuyển đi. Học sinh dưới 18 tuổi nhờ bố mẹ đăng ký bằng email của bố mẹ. Email chỉ dùng để Bàn Toán gửi tin của chính mình, không bán hay chia sẻ cho ai. Mỗi thư có link hủy; sau khi hủy, Bàn Toán ngừng gửi ngay. Muốn xóa hẳn email khỏi danh sách, hãy liên hệ theo mục 8.",
            "Email news: only when you tick the consent box in the signup form does the server store your email, role (parent, teacher or learner aged 18 or over), the page you signed up on, and the time and version of your consent. Bàn Toán sends one confirmation email and sends news only after you press Confirm in it; emails go through the Resend email service, which handles your address and the message to deliver it. Students under 18 ask a parent to sign up with the parent's email. Your email is used only for Bàn Toán's own news and is never sold or shared. Every email has an unsubscribe link, and Bàn Toán stops sending as soon as you use it. To have your email removed from the list entirely, use the contact in section 8.")}</li>
          <li id="p-account">{t(lang,
            "Tài khoản (không bắt buộc, /tai-khoan): đăng nhập bằng email qua Supabase Auth. Supabase lưu email và lúc đăng nhập; máy chủ Bàn Toán lưu vai trò bạn chọn (học sinh, phụ huynh, giáo viên), gói đã gắn vào tài khoản kèm thời hạn, và nếu là giáo viên thì tên lớp và id tài khoản của học sinh đã vào lớp. Không lưu tên, ngày sinh hay điểm của học sinh. Người dưới 16 tuổi chỉ tạo tài khoản khi cha mẹ hoặc người giám hộ đồng ý. Nút «Xóa dữ liệu tài khoản» ở trang Tài khoản xóa vai trò, lớp và liên kết gói; muốn xóa cả email ở Supabase thì liên hệ mục 8.",
            "Account (optional, /tai-khoan): sign-in by email through Supabase Auth. Supabase stores your email and sign-in times; the Bàn Toán server stores the role you pick (student, parent, teacher), the plans linked to the account with their dates, and for teachers the class names and the account ids of students who joined. No student names, birth dates or scores are stored. People under 16 create an account only with a parent's or guardian's agreement. The “Delete account data” button on the Account page removes the role, classes and plan links; to delete the email at Supabase too, use section 8.")}</li>
          <li id="p-usage">{t(lang,
            "Đếm lượt dùng ẩn danh: để biết tính năng nào được dùng và nên định giá các gói thế nào, trình duyệt gửi tới máy chủ Bàn Toán loại việc (mở trang nào, dùng thi thử, trợ lý, chấm bài hay Lớp học), gói và kỳ bạn xem hay bấm mua, cách trả bạn chọn, và câu trả lời nếu bạn tự chọn mức giá sẵn sàng trả. Kèm một mã ngẫu nhiên của tab, mất khi đóng tab. Không gửi tên, email, địa chỉ mạng, điểm, đáp án, chữ bạn gõ hay mã gói. Số liệu giữ tối đa 365 ngày, không bán hay chia sẻ cho ai. Trình duyệt bật Do Not Track hoặc Global Privacy Control thì không gửi gì.",
            "Anonymous usage counts: to learn which features are used and how to price the plans, your browser sends the Bàn Toán server the kind of action (which page you open, whether you use mock exams, the tutor, marking or the Classroom), the plan and term you view or pick, the payment method you choose, and your answer if you choose a price you would pay. A random tab id comes with it and is lost when the tab closes. No name, email, network address, scores, answers, typed text or plan key is sent. The counts are kept for at most 365 days and are never sold or shared. Nothing is sent when the browser has Do Not Track or Global Privacy Control on.")}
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
          "Gói trả phí mua một lần theo kỳ 30 hoặc 365 ngày, không tự gia hạn. Quyền gắn với mã gói, nhập được trên máy khác ở trang Nâng cấp.",
          "Paid plans are bought once for 30 or 365 days and never renews automatically. It is tied to the plan key, which can be entered on another device on the Upgrade page.")}</p>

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

      <section className="policy" aria-labelledby="p-rights">
        <h2 id="p-rights">{t(lang, "7. Quyền của bạn với dữ liệu cá nhân", "7. Your rights over personal data")}</h2>
        <p>{t(lang,
          "Bàn Toán xử lý dữ liệu cá nhân theo Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15, hiệu lực từ 01/01/2026) và Nghị định 356/2025/NĐ-CP. Các loại dữ liệu, mục đích xử lý và tùy chọn chia sẻ được mô tả ở mục 1 đến 3. Bàn Toán không bán dữ liệu hay dùng để quảng cáo.",
          "Bàn Toán handles personal data under Vietnam's Personal Data Protection Law (Law 91/2025/QH15, in force from 1 January 2026) and Decree 356/2025/ND-CP. The types of data, their purposes and sharing options are described in sections 1 to 3. We do not sell data or use it for advertising.")}</p>
        <h3>{t(lang, "Bạn có quyền", "You have the right to")}</h3>
        <ul>
          <li>{t(lang, "Được biết Bàn Toán xử lý dữ liệu nào của bạn, để làm gì và gửi cho ai (mục 1 đến 3 ở trên).", "Know what data of yours we process, why, and who receives it (sections 1 to 3 above).")}</li>
          <li>{t(lang, "Đồng ý, từ chối hoặc rút lại sự đồng ý. Bạn dùng được bài học, đề luyện và Xưởng hình mà không cần đưa dữ liệu cá nhân nào.", "Consent, refuse, or withdraw consent. Lessons, drills and the Workshop work without giving any personal data.")}</li>
          <li>{t(lang, "Xem, sửa, yêu cầu cung cấp bản sao, xóa, hạn chế hoặc phản đối việc xử lý dữ liệu của bạn ở máy chủ.", "See, correct, get a copy of, delete, restrict or object to the processing of your data on our server.")}</li>
          <li>{t(lang, "Khiếu nại, tố cáo hoặc khởi kiện theo quy định của pháp luật.", "Complain or take legal action as the law provides.")}</li>
        </ul>
        <h3>{t(lang, "Cách thực hiện và thời hạn", "How to ask, and how long it takes")}</h3>
        <p>{t(lang,
          "Dữ liệu trên máy: bạn tự xem, tải về và xóa ở mục 2, ngay lập tức. Dữ liệu ở máy chủ (ví dụ: đơn mua gói trả phí, tài khoản, bản sao lưu Đề luyện chung): gửi email theo mục 8, kèm mã đơn hoặc email mua hàng, hoặc mã thiết bị trong bản sao lưu. Bàn Toán xác nhận đã nhận yêu cầu trong 2 ngày làm việc, rồi thực hiện: xem, sửa hoặc cung cấp bản sao trong 10 ngày; rút đồng ý, hạn chế hoặc phản đối trong 15 ngày; xóa trong 20 ngày. Phần luật kế toán buộc phải lưu sẽ được giữ đến hết thời hạn luật định.",
          "Data on your device: you can see, download and delete it yourself in section 2, right away. Data on our server (e.g. paid plan orders, accounts, shared-drill backups): email us as in section 8 with your order id or checkout email, or the device id in your backup. We confirm receipt within 2 working days, then act: viewing, correcting or sending a copy within 10 days; withdrawing consent, restricting or objecting within 15 days; deleting within 20 days. Records that accounting law requires us to keep are held until that period ends.")}</p>
        <h3>{t(lang, "Trẻ em", "Children")}</h3>
        <p>{t(lang,
          "Với trẻ từ đủ 7 tuổi, việc xử lý dữ liệu cá nhân cần sự đồng ý của cả trẻ và cha mẹ hoặc người giám hộ. Cha mẹ hoặc người giám hộ thực hiện các quyền trên thay cho con. Bàn Toán không yêu cầu trẻ nhập tên, ngày sinh hay ảnh chân dung để học.",
          "For a child aged 7 or older, processing personal data needs the consent of both the child and a parent or guardian. Parents or guardians exercise the rights above on the child's behalf. Bàn Toán does not ask children for a name, date of birth or photo of themselves in order to study.")}</p>
        <h3>{t(lang, "Gửi ra nước ngoài và khi có sự cố", "Transfers abroad and incidents")}</h3>
        <p>{t(lang,
          `Câu hỏi gửi trợ lý được chuyển cho nhà cung cấp AI ở nước ngoài (${AI_PROVIDERS}). Máy chủ và cơ sở dữ liệu của Bàn Toán có thể đặt ở ngoài Việt Nam. Dữ liệu đi qua kết nối mã hóa (HTTPS). Nếu xảy ra sự cố làm lộ dữ liệu cá nhân, Bàn Toán sẽ thông báo cho cơ quan có thẩm quyền và cho người bị ảnh hưởng theo quy định.`,
          `Questions to the tutor go to AI providers outside Vietnam (${AI_PROVIDERS}). Bàn Toán's servers and database may be located outside Vietnam. Data travels over encrypted connections (HTTPS). If an incident exposes personal data, we will notify the authorities and the people affected as the law requires.`)}</p>
        <p className="policy-updated">{t(lang, "Cập nhật lần cuối: 29/12/2026.", "Last updated: 29 December 2026.")}</p>
      </section>

      <section className="policy" aria-labelledby="p-contact">
        <h2 id="p-contact">{t(lang, "8. Liên hệ", "8. Contact")}</h2>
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
