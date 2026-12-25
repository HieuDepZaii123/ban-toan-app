import { useEffect, useState } from "react";
import { BREAKS, LIMITS, PARENT_EVENT, readParent, writeParent, type ParentSettings } from "../lib/parent.ts";
import { lastDays, readTime, streak } from "../lib/studyTime.ts";
import { t } from "../lib/text.ts";
import { useParentMode, verifyParentPin } from "../parent/parentMode.ts";
import { useLang } from "../ui/useLang.ts";

/** Giờ học trên máy này: số phút bảy ngày gần nhất, nhắc nghỉ mắt, giới hạn mỗi ngày và tắt trợ lý AI. */
export function StudyHours() {
  const lang = useLang();
  const on = useParentMode();
  const [settings, setSettings] = useState<ParentSettings>(readParent);
  const [book, setBook] = useState(readTime);
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [note, setNote] = useState("");
  const locale = lang === "en" ? "en-GB" : "vi-VN";
  const days = lastDays(7, book);
  const week = Math.round(days.reduce((sum, day) => sum + day.seconds, 0) / 60);
  const editable = !on || unlocked;

  useEffect(() => {
    const sync = () => { setSettings(readParent()); setBook(readTime()); };
    window.addEventListener(PARENT_EVENT, sync);
    return () => window.removeEventListener(PARENT_EVENT, sync);
  }, []);
  useEffect(() => { if (!on) setUnlocked(false); }, [on]);

  const save = (next: ParentSettings) => {
    if (!editable) return;
    writeParent(next);
    setSettings(next);
  };
  const label = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "numeric" });

  return (
    <section className="tool-card study-hours" aria-labelledby="hours-title">
      <h2 id="hours-title">{t(lang, "Giờ học trên máy này", "Study time on this device")}</h2>
      <table className="thpt-table week-table">
        <caption className="sr">{t(lang, "Số phút học trong bảy ngày gần nhất", "Minutes studied in the last seven days")}</caption>
        <thead><tr><th scope="col">{t(lang, "Ngày", "Day")}</th><th scope="col">{t(lang, "Thời gian học", "Time studied")}</th></tr></thead>
        <tbody>
          {days.map((day) => <tr key={day.day}><th scope="row">{label(day.day)}</th><td>{t(lang, `${Math.round(day.seconds / 60)} phút`, `${Math.round(day.seconds / 60)} min`)}</td></tr>)}
          <tr><th scope="row">{t(lang, "Cả tuần", "Whole week")}</th><td><b>{t(lang, `${week} phút`, `${week} min`)}</b></td></tr>
        </tbody>
      </table>
      <p>{t(lang, `Chuỗi ngày học liên tiếp: ${streak(book)} ngày. Chỉ tính lúc trang đang mở và có thao tác.`, `Days studied in a row: ${streak(book)}. Only time with the page open and in use counts.`)}</p>

      {on && !unlocked ? (
        <form onSubmit={(event) => {
          event.preventDefault();
          void verifyParentPin(pin).then((ok) => {
            setPin("");
            setUnlocked(ok);
            setNote(ok ? "" : t(lang, "Mã PIN không đúng.", "Wrong PIN."));
          });
        }}>
          <label>
            <span>{t(lang, "Nhập mã PIN của chế độ phụ huynh để đổi cài đặt", "Enter the parent-mode PIN to change these settings")}</span>
            <input type="password" inputMode="numeric" autoComplete="off" value={pin} maxLength={8} onChange={(event) => setPin(event.target.value.replace(/\D/g, ""))} />
          </label>
          <button type="submit" className="text-btn" disabled={pin === ""}>{t(lang, "Mở khóa", "Unlock")}</button>
        </form>
      ) : null}
      {note ? <p role="status">{note}</p> : null}

      <fieldset disabled={!editable} className="study-hours-settings">
        <legend>{t(lang, "Cài đặt", "Settings")}</legend>
        <label>
          <span>{t(lang, "Nhắc nghỉ mắt sau", "Remind to rest the eyes after")}</span>
          <select value={String(settings.breakMin)} onChange={(event) => save({ ...settings, breakMin: Number(event.target.value) })}>
            {BREAKS.map((value) => <option key={value} value={value}>{value === 0 ? t(lang, "Không nhắc", "Never") : t(lang, `${value} phút học liền`, `${value} minutes of study`)}</option>)}
          </select>
        </label>
        <label>
          <span>{t(lang, "Giới hạn mỗi ngày", "Daily limit")}</span>
          <select value={String(settings.limitMin)} onChange={(event) => save({ ...settings, limitMin: Number(event.target.value) })}>
            {LIMITS.map((value) => <option key={value} value={value}>{value === 0 ? t(lang, "Không giới hạn", "No limit") : t(lang, `${value} phút`, `${value} minutes`)}</option>)}
          </select>
        </label>
        <label className="check-row">
          <input type="checkbox" checked={settings.tutorOff} onChange={(event) => save({ ...settings, tutorOff: event.target.checked })} />
          <span>{t(lang, "Tắt trợ lý AI trên máy này", "Turn the AI tutor off on this device")}</span>
        </label>
      </fieldset>
      <small>{on
        ? t(lang, "Giới hạn và việc tắt trợ lý đang có hiệu lực. Hết giờ, màn hình khóa lại; phụ huynh nhập mã PIN để cho thêm 15 phút.", "The limit and the tutor switch are in force. When time is up the screen locks; a parent enters the PIN to allow 15 more minutes.")
        : t(lang, "Giới hạn và việc tắt trợ lý chỉ có hiệu lực khi chế độ phụ huynh đang bật ở trên. Nhắc nghỉ mắt luôn chạy.", "The limit and the tutor switch only take effect while parent mode above is on. Break reminders always run.")}</small>
    </section>
  );
}
