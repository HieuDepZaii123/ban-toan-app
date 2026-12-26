import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import {
  SEARCH_SUGGESTIONS,
  groupLabel,
  resultDetail,
  resultTitle,
  type SearchResult,
} from "../lib/searchMeta.ts";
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
  const input = useRef<HTMLInputElement>(null);

  const show = useCallback(() => setOpen(true), []);
  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus();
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
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (!open || !trimmed) return;
    let live = true;
    const timer = window.setTimeout(() => {
      // The index holds every lesson's text: load it on the first search, not with every page.
      void import("../lib/search.ts").then(({ searchSite }) => searchSite(trimmed, lang, 8))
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
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (results.length === 0 ? 0 : (value + 1) % results.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (results.length === 0 ? 0 : (value - 1 + results.length) % results.length));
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
        aria-expanded={open}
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
              <div className="quick-search-backdrop" onPointerDown={close} aria-hidden="true" />
              <div className="quick-search-panel" role="dialog" aria-modal="true" aria-label={t(ui, "Tìm kiếm", "Search")}>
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
                </form>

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
