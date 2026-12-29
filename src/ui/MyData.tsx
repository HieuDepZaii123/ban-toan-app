import { useState } from "react";
import { DATA_GROUPS, formatSize, summarizeDeviceData, type DataGroup } from "../lib/deviceData.ts";
import { drillSyncOn, setDrillSync } from "../lib/drillSync.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";

const LABELS: Record<DataGroup, [string, string, string, string]> = {
  study: [
    "Tiến độ và bài làm",
    "Study progress and answers",
    "Bài đã học, câu đã làm, sổ lỗi, ghi chú, đề thi thử, phiếu đã soạn.",
    "Lessons done, answers, mistake log, notes, mock exams, worksheets.",
  ],
  chat: [
    "Trò chuyện với gia sư",
    "Tutor chats",
    "Các cuộc hỏi đáp với nút Hỏi toán trên máy này.",
    "Your conversations with the Ask maths button on this device.",
  ],
  premium: [
    "Premium và giới thiệu",
    "Premium and referrals",
    "Mã Premium, mã giới thiệu. Không có trong bản sao lưu.",
    "Premium key and referral codes. Not included in backups.",
  ],
  device: [
    "Mã thiết bị ngẫu nhiên",
    "Random device IDs",
    "Dùng để đếm lượt miễn phí và sao lưu bài luyện chung. Không chứa tên hay email.",
    "Used to count free uses and back up the shared drill. No name or email.",
  ],
  prefs: [
    "Tùy chọn và dữ liệu khác",
    "Preferences and other data",
    "Ngôn ngữ, cỡ chữ, chế độ đêm, nhạc và cách bày bàn học.",
    "Language, text size, night mode, music and desk layout.",
  ],
};

function readSummary() {
  try {
    return summarizeDeviceData(window.localStorage);
  } catch {
    return null;
  }
}

/** "Dữ liệu của tôi": what this browser holds for Bàn Toán, and one switch for what leaves it. */
export function MyData({ lang }: { lang: Lang }) {
  const [summary, setSummary] = useState(readSummary);
  const [sync, setSync] = useState(drillSyncOn);
  const [persistFailed, setPersistFailed] = useState(false);
  const vi = lang !== "en";
  const total = summary?.reduce((sum, row) => sum + row.bytes, 0) ?? 0;

  return (
    <section className="my-data" aria-labelledby="p-mine">
      <h3 id="p-mine">{t(lang, "Dữ liệu của tôi", "My data")}</h3>
      {summary === null ? (
        <p>{t(lang,
          "Trình duyệt đang chặn bộ nhớ của trang, nên Bàn Toán không lưu được gì trên máy này.",
          "This browser is blocking site storage, so Bàn Toán cannot keep anything on this device.")}</p>
      ) : summary.length === 0 ? (
        <p>{t(lang, "Máy này chưa lưu dữ liệu Bàn Toán nào.", "This device holds no Bàn Toán data yet.")}</p>
      ) : (
        <>
          <p>{t(lang,
            `Bộ nhớ localStorage của trình duyệt này đang giữ khoảng ${formatSize(total, lang)} dữ liệu Bàn Toán.`,
            `This browser’s localStorage holds about ${formatSize(total, lang)} of Bàn Toán data.`)}</p>
          <table className="my-data-table">
            <caption className="sr-only">{t(lang, "Dữ liệu trên máy này theo nhóm", "Data on this device by group")}</caption>
            <thead>
              <tr>
                <th scope="col">{t(lang, "Nhóm", "Group")}</th>
                <th scope="col">{t(lang, "Mục", "Items")}</th>
                <th scope="col">{t(lang, "Dung lượng", "Size")}</th>
              </tr>
            </thead>
            <tbody>
              {DATA_GROUPS.map((group) => {
                const row = summary.find((entry) => entry.group === group);
                if (!row) return null;
                const [nameVi, nameEn, noteVi, noteEn] = LABELS[group];
                return (
                  <tr key={group} data-group={group}>
                    <th scope="row">
                      {vi ? nameVi : nameEn}
                      <span className="my-data-note">{vi ? noteVi : noteEn}</span>
                    </th>
                    <td>{row.items}</td>
                    <td>{formatSize(row.bytes, lang)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <button type="button" className="text-btn" onClick={() => setSummary(readSummary())}>
            {t(lang, "Xem lại", "Refresh")}
          </button>
        </>
      )}
      <label className="my-data-switch">
        <input
          type="checkbox"
          checked={sync}
          aria-describedby="p-mine-sync"
          onChange={(event) => {
            setPersistFailed(!setDrillSync(event.target.checked));
            setSync(drillSyncOn());
          }}
        />
        <span>{t(lang,
          "Sao lưu lựa chọn ở Đề luyện chung (/luyen) lên máy chủ, kèm mã thiết bị ngẫu nhiên",
          "Back up shared-drill choices (/luyen) to the server, with a random device ID")}</span>
      </label>
      <p className="my-data-note" id="p-mine-sync">{persistFailed
        ? t(lang, "Chưa lưu được tùy chọn. Sao lưu bị tạm dừng trong tab này; hãy thử lại trước khi đóng tab.", "Could not save the preference. Backup is paused in this tab; try again before closing the tab.")
        : sync
        ? t(lang,
          "Đang bật. Tắt đi thì bài luyện chung chỉ nằm trên máy này; bài học và tiến độ khác vẫn như cũ.",
          "On. Turn it off to keep the shared drill on this device only; other lessons and progress are unchanged.")
        : t(lang,
          "Đã tắt trên máy này. Bàn Toán không gửi thêm lựa chọn nào; bản đã gửi trước đó vẫn ở máy chủ cho đến khi bạn nhờ Bàn Toán xóa. Nếu xóa dữ liệu trên máy, công tắc sẽ bật lại.",
          "Off on this device. Bàn Toán sends no further choices; anything sent earlier stays on the server until you ask Bàn Toán to delete it. Clearing data on this device turns it back on.")}</p>
    </section>
  );
}
