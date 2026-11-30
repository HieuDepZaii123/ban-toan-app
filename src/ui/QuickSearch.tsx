import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import type { SearchResult } from "../lib/search.ts";
import { groupLabel, resultDetail, resultTitle } from "../lib/search.ts";
import { t } from "../lib/text.ts";
import { useLang } from "./useLang.ts";

const SUGGESTIONS = [
  { vi: "Đạo hàm", en: "Derivative" },
  { vi: "Tích phân", en: "Integral" },
  { vi: "Xác suất", en: "Probability" },
  { vi: "Thống kê", en: "Statistics" },
  { vi: "Cauchy", en: "Cauchy" },
];

function typing(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable);
}

/** Tìm nhanh trên mọi trang: mở bằng nút Tìm, dấu / hoặc Ctrl/⌘+K. */
export function QuickSearch() {
  const lang = useLang();
  const { go } = useRoute();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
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
    if (!open) return;
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      setActive(0);
      return;
    }
    let live = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      void import("../lib/search.ts")
        .then((mod) => mod.searchSite(query, lang, 8))
        .then((rows) => {
          if (!live) return;
          setResults(rows);
          setActive(0);
          setLoading(false);
        })
        .catch(() => {
          if (!live) return;
          setResults([]);
          setLoading(false);
        });
    }, 80);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [open, query, lang]);

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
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
        aria-label={t(lang, "Tìm kiếm (nhấn / hoặc Ctrl+K)", "Search (press / or Ctrl+K)")}
        aria-expanded={open}
        aria-keyshortcuts="/ Control+K Meta+K"
        onClick={show}
      >
        <span aria-hidden="true">⌕</span>
        {t(lang, "Tìm", "Search")}
        <kbd>/</kbd>
      </button>
      {open
        ? createPortal(
            <div className="quick-search-layer">
              <div className="quick-search-backdrop" onPointerDown={close} aria-hidden="true" />
              <div className="quick-search-panel" role="dialog" aria-modal="true" aria-label={t(lang, "Tìm kiếm", "Search")}>
                <form className="quick-search-field" role="search" onSubmit={(event) => event.preventDefault()}>
                  <span aria-hidden="true">⌕</span>
                  <input
                    ref={input}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={onInputKey}
                    placeholder={t(lang, "Tìm chủ đề, công thức, bài học…", "Find a topic, formula, lesson…")}
                    aria-label={t(lang, "Tìm kiếm", "Search")}
                    autoComplete="off"
                  />
                  {query ? (
                    <button type="button" className="quick-clear" onClick={() => { setQuery(""); input.current?.focus(); }}>
                      {t(lang, "Xóa", "Clear")}
                    </button>
                  ) : null}
                </form>

                {!query.trim() ? (
                  <div className="quick-suggest">
                    <p className="lecture-note">{t(lang, "Tìm phổ biến", "Popular searches")}</p>
                    <div className="quick-chips">
                      {SUGGESTIONS.map((item) => (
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

                {query.trim() && loading ? <p className="loading">{t(lang, "Đang tìm…", "Searching…")}</p> : null}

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
                  <p className="empty">{t(lang, `Không thấy “${query.trim()}”.`, `No match for “${query.trim()}”.`)}</p>
                ) : null}

                <div className="quick-foot">
                  <span>{t(lang, "↑↓ để chọn · Enter để mở · Esc để đóng", "↑↓ to choose · Enter to open · Esc to close")}</span>
                  <A href={query.trim() ? `/tim-kiem?q=${encodeURIComponent(query.trim())}` : "/tim-kiem"} onClick={close}>
                    {t(lang, "Xem mọi kết quả", "All results")}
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
