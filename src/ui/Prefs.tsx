import { useEffect, useId, useRef, useState } from "react";
import { setTextSize, setMotionPreference, useDisplayPrefs, type TextSize } from "../lib/displayPrefs.ts";
import { useCanInstall, installApp } from "../lib/installApp.ts";
import { readOfflineChoice, writeOfflineChoice, type OfflineChoice } from "../lib/offlineDownload.ts";
import { A } from "../lib/route.tsx";
import { setTheme, useSlice } from "../lib/store.ts";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { OPEN_MENU_EVENT } from "./events.ts";
import { LangSwitch } from "./LangSwitch.tsx";
import { effectiveTheme, readThemeMode, writeThemeMode, type ThemeMode } from "./themeMode.ts";

/** Nút Tùy chọn (giao diện, cỡ chữ, chuyển động, tiếng mưa, ngôn ngữ) và nút Mục lục ở góc phải thanh đầu trang. */
export function Prefs() {
  const theme = useSlice((data) => data.theme);
  const lang = useInterfaceLanguage();
  const display = useDisplayPrefs();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ThemeMode>(() => readThemeMode(theme));
  const [rain, setRain] = useState(() => {
    try { return localStorage.getItem("bt-rain") === "on"; } catch { return false; }
  });
  const [volume, setVolume] = useState(() => {
    try { return localStorage.getItem("bt-rain-vol") || "40"; } catch { return "40"; }
  });
  const [offline, setOffline] = useState<OfflineChoice>(readOfflineChoice);
  const canInstall = useCanInstall();
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      opener.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (next: ThemeMode) => {
    setMode(next);
    writeThemeMode(next);
    setTheme(effectiveTheme(next));
  };

  return (
    <div
      className="prefs"
      lang={lang}
      ref={box}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={opener}
        type="button"
        className="head-btn"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <svg className="head-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
        <span className="head-label">{t(lang, "Tùy chọn", "Settings")}</span>
      </button>
      {open ? (
        <div className="prefs-panel" id={panelId} role="group" aria-label={t(lang, "Tùy chọn", "Settings")}>
          <label className="prefs-row">
            <span>{t(lang, "Giao diện", "Appearance")}</span>
            <select value={mode} onChange={(event) => choose(event.target.value as ThemeMode)}>
              <option value="day">{t(lang, "Ngày", "Day")}</option>
              <option value="night">{t(lang, "Đêm ấm", "Warm night")}</option>
              <option value="auto">{t(lang, "Tự động sau 21h", "Auto after 21:00")}</option>
            </select>
          </label>
          <label className="prefs-row prefs-divider">
            <span>{t(lang, "Cỡ chữ", "Text size")}</span>
            <select value={display.textSize} onChange={(event) => setTextSize(event.target.value as TextSize)}>
              <option value="normal">{t(lang, "Chuẩn", "Standard")}</option>
              <option value="large">{t(lang, "Lớn", "Large")}</option>
              <option value="xlarge">{t(lang, "Rất lớn", "Extra large")}</option>
            </select>
          </label>
          <label className="prefs-row">
            <span>{t(lang, "Giảm chuyển động", "Reduce motion")}</span>
            <input
              type="checkbox"
              checked={display.motion === "reduce"}
              onChange={(event) => setMotionPreference(event.target.checked ? "reduce" : "system")}
            />
          </label>
          <label className="prefs-row prefs-divider">
            <span>{t(lang, "Tiếng mưa", "Rain sound")}</span>
            <input
              type="checkbox"
              checked={rain}
              onChange={(event) => {
                setRain(event.target.checked);
                try { localStorage.setItem("bt-rain", event.target.checked ? "on" : "off"); } catch { /* ignore */ }
                window.dispatchEvent(new Event("bt-rain"));
              }}
            />
          </label>
          <label className="prefs-row">
            <span>{t(lang, "Âm lượng mưa", "Rain volume")}</span>
            <input
              className="rain-vol"
              type="range"
              min={0}
              max={100}
              value={volume}
              disabled={!rain}
              onChange={(event) => {
                setVolume(event.target.value);
                try { localStorage.setItem("bt-rain-vol", event.target.value); } catch { /* ignore */ }
                window.dispatchEvent(new Event("bt-rain"));
              }}
            />
          </label>
          <div className="prefs-row prefs-language">
            <span>{t(lang, "Ngôn ngữ", "Language")}</span>
            <LangSwitch className="seg" />
          </div>
          <label className="prefs-row prefs-divider">
            <span>{t(lang, "Tải sẵn để học khi mất mạng", "Download for offline study")}</span>
            <select
              value={offline}
              onChange={(event) => {
                const next = event.target.value as OfflineChoice;
                setOffline(next);
                writeOfflineChoice(next);
              }}
            >
              <option value="auto">{t(lang, "Tự động", "Automatic")}</option>
              <option value="on">{t(lang, "Luôn tải", "Always")}</option>
              <option value="off">{t(lang, "Không tải", "Never")}</option>
            </select>
          </label>
          <p className="prefs-note">
            {offline === "auto"
              ? t(lang, "Tự động: không tải sẵn khi máy dùng dữ liệu di động hoặc bật tiết kiệm dữ liệu.", "Automatic: skips the download on mobile data or with Data Saver on.")
              : offline === "on"
                ? t(lang, "Bản học khi mất mạng tải một lần, tối đa khoảng 23 MB.", "The offline copy downloads once, up to about 23 MB.")
                : t(lang, "Bài vẫn mở khi có mạng. Bản đã tải trên máy này sẽ được xóa.", "Lessons still open online. Any copy saved on this device is removed.")}
          </p>
          {canInstall ? (
            <button type="button" className="prefs-install" onClick={() => { void installApp(); }}>
              {t(lang, "Thêm Bàn Toán vào màn hình chính", "Add Bàn Toán to the home screen")}
            </button>
          ) : null}
          <A
            className="prefs-backup"
            href="/chinh-sach?section=backup"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              setOpen(false);
              const heading = document.getElementById("p-backup");
              if (heading) {
                event.preventDefault();
                heading.focus({ preventScroll: true });
                heading.scrollIntoView?.({ block: "start" });
              }
            }}
          >
            {t(lang, "Sao lưu và khôi phục", "Backup and restore")}
            <span aria-hidden="true">→</span>
          </A>
        </div>
      ) : null}
      <button
        type="button"
        className="head-btn"
        onFocus={() => setOpen(false)}
        onClick={() => {
          setOpen(false);
          window.dispatchEvent(new Event(OPEN_MENU_EVENT));
        }}
      >
        <svg className="head-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></svg>
        <span className="head-label">{t(lang, "Mục lục", "Menu")}</span>
      </button>
    </div>
  );
}
