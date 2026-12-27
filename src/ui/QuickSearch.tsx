import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import {
  SEARCH_SUGGESTIONS,
  groupLabel,
  resultDetail,
  resultTitle,
  searchSite,
  type SearchResult,
} from "../lib/search.ts";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { useLang } from "./useLang.ts";

function typing(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable);
}

/** Tìm nhanh trên mọi trang: mở bằng nút Tìm, dấu / hoặc Ctrl/⌘+K. */
export function QuickSearch() {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const { go } = useRoute();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [found, setFound] = useState<{ key: string; rows: SearchResult[] }>({ key: "", rows: [] });
  const trimmed = query.trim();
  const foundKey = `${lang}:${trimmed}`;
  // Results and the loading flag are derived from the response that matches the current query.
  const results = found.key === foundKey ? found.rows : [];
  const loading = open && trimmed !== "" && found.key !== foundKey;
  const opener = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const dialogId = useId();

  const show = useCallback(() => {
    const current = document.activeElement;
    if (panel.current) {
      input.current?.focus();
      return;
    }
    restoreFocus.current = current instanceof HTMLElement && current !== document.body ? current : opener.current;
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    (restoreFocus.current?.isConnected ? restoreFocus.current : opener.current)?.focus();
    restoreFocus.current = null;
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "/" && !typing(event.target) && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        show();
        return;
      }
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.altKey) {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panel.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.current?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (!open || !trimmed) return;
    let live = true;
    const timer = window.setTimeout(() => {
      void searchSite(trimmed, lang, 8)
        .then((rows) => {
          if (!live) return;
          setFound({ key: foundKey, rows });
          setActive(0);
        })
        .catch(() => {
          if (!live) return;
          setFound({ key: foundKey, rows: [] });
        });
    }, 80);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [open, trimmed, lang, foundKey]);

  const onInputKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && results.length) {
      event.preventDefault();
      const next = (active + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      setActive(next);
      document.getElementById("quick-result-" + next)?.scrollIntoView?.({block:"nearest"});
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      const href = results[active]!.href;
      close();
      go(href);
    }
  };

  return (
    <>
      <button
        ref={opener}
        type="button"
        className="head-btn quick-search-trigger"
        title={t(ui, "Tìm kiếm", "Search")}
        aria-label={t(ui, "Tìm kiếm (nhấn / hoặc Ctrl+K)", "Search (press / or Ctrl+K)")}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-keyshortcuts="/ Control+K Meta+K"
        onClick={show}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="10" cy="10" r="6.8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m15 15 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <kbd>/</kbd>
      </button>
      {open
        ? createPortal(
            <div className="quick-search-layer">
              <div className="quick-search-backdrop" onPointerDown={event=>{event.preventDefault();close();}} aria-hidden="true" />
              <div className="quick-search-panel" ref={panel} id={dialogId} role="dialog" aria-modal="true" aria-label={t(ui, "Tìm kiếm", "Search")}>
                <form className="quick-search-field" role="search" onSubmit={(event) => event.preventDefault()}>
                  <span aria-hidden="true">⌕</span>
                  <input
                    ref={input}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={onInputKey}
                    placeholder={t(ui, "Tìm chủ đề, công thức, bài học…", "Find a topic, formula, lesson…")}
                    aria-label={t(ui, "Tìm kiếm", "Search")}
                    autoComplete="off"
                  />
                  {query ? (
                    <button type="button" className="quick-clear" onClick={() => { setQuery(""); input.current?.focus(); }}>
                      {t(ui, "Xóa", "Clear")}
                    </button>
                  ) : null}
                  <button type="button" className="quick-dismiss" onClick={close}
                    aria-label={ui==="fr"?"Fermer":ui==="ja"?"閉じる":t(ui,"Đóng","Close")}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                      <path d="M3 3L15 15M3 15L15 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
                </form>
                <span className="sr" role="status" aria-atomic="true">
                  {results[active] ? (active+1)+" / "+results.length+" · "+resultTitle(results[active],lang) : ""}
                </span>

                {!query.trim() ? (
                  <div className="quick-suggest">
                    <p className="lecture-note">{t(ui, "Tìm phổ biến", "Popular searches")}</p>
                    <div className="quick-chips">
                      {SEARCH_SUGGESTIONS.map((item) => (
                        <button
                          key={item.en}
                          type="button"
                          className="quick-chip"
                          onClick={() => { setQuery(lang === "en" ? item.en : item.vi); input.current?.focus(); }}
                        >
                          {lang === "en" ? item.en : item.vi}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {query.trim() && loading ? <p className="loading">{t(ui, "Đang tìm…", "Searching…")}</p> : null}

                {query.trim() && !loading && results.length > 0 ? (
                  <ol className="quick-results">
                    {results.map((result, index) => (
                      <li
                        key={result.id}
                        id={`quick-result-${index}`}
                        className={index === active ? "is-active" : ""}
                        onMouseEnter={() => setActive(index)}
                      >
                        <A href={result.href} onClick={close}>
                          <span className="quick-kind">{groupLabel(result.kind, lang)}</span>
                          <strong>{resultTitle(result, lang)}</strong>
                          <small>{resultDetail(result, lang)}</small>
                        </A>
                      </li>
                    ))}
                  </ol>
                ) : null}

                {query.trim() && !loading && results.length === 0 ? (
                  <p className="empty">{ui === "fr" ? `Aucun résultat pour « ${query.trim()} ».` : ui === "ja" ? `「${query.trim()}」に一致する結果はありません。` : t(ui, `Không thấy “${query.trim()}”.`, `No match for “${query.trim()}”.`)}</p>
                ) : null}

                <div className="quick-foot">
                  <span>{t(ui, "↑↓ để chọn · Enter để mở · Esc để đóng", "↑↓ to choose · Enter to open · Esc to close")}</span>
                  <A href={query.trim() ? `/tim-kiem?q=${encodeURIComponent(query.trim())}` : "/tim-kiem"} onClick={close}>
                    {t(ui, "Xem mọi kết quả", "All results")}
                  </A>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
