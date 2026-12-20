import { useEffect, useMemo, useState } from "react";
import { A } from "../../lib/route.tsx";
import { useRoute } from "../../lib/useRoute.ts";
import {
  SEARCH_GROUPS,
  SEARCH_SUGGESTIONS,
  searchSite,
  type SearchResult,
} from "../../lib/search.ts";
import { t } from "../../lib/text.ts";
import { PageFrame } from "../../ui/PageFrame.tsx";
import { useLang } from "../../ui/useLang.ts";

/** Trang tìm kiếm đầy đủ, dùng được từ nút Tìm và từ đường dẫn /tim-kiem?q=… . */
export function SearchPage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const urlQuery = new URLSearchParams(search).get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  // Back/forward changes ?q=: React's documented "adjust state when a prop changes" pattern.
  const [syncedUrl, setSyncedUrl] = useState(urlQuery);
  if (syncedUrl !== urlQuery) {
    setSyncedUrl(urlQuery);
    setQuery(urlQuery);
  }
  const [found, setFound] = useState<{ key: string; rows: SearchResult[] }>({ key: "", rows: [] });
  const trimmed = query.trim();
  const foundKey = `${lang}:${trimmed}`;
  // Results and the loading flag are derived from the response that matches the current query.
  const results = found.key === foundKey ? found.rows : [];
  const loading = trimmed !== "" && found.key !== foundKey;

  useEffect(() => {
    document.title = t(lang, "Tìm kiếm · Bàn Toán", "Search · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    if (!trimmed) return;
    let live = true;
    const timer = window.setTimeout(() => {
      void searchSite(trimmed, lang, 60)
        .then((rows) => {
          if (live) setFound({ key: foundKey, rows });
        })
        .catch(() => {
          if (live) setFound({ key: foundKey, rows: [] });
        });
    }, 100);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [trimmed, lang, foundKey]);

  const groups = useMemo(
    () =>
      SEARCH_GROUPS
        .map((group) => ({
          ...group,
          rows: (found.key === foundKey ? found.rows : []).filter((item) => item.kind === group.kind),
        }))
        .filter((group) => group.rows.length > 0),
    [found, foundKey],
  );

  const update = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(search);
    if (value.trim()) params.set("q", value);
    else params.delete("q");
    const suffix = params.toString();
    go(`/tim-kiem${suffix ? `?${suffix}` : ""}`, "replace");
  };

  return (
    <PageFrame
      kicker={t(lang, "Tìm kiếm", "Search")}
      title={t(lang, "Tìm trong Bàn Toán", "Search Bàn Toán")}
      lead={t(lang, "Một chỗ cho chuyên đề, công thức, bài học theo lớp, phương pháp giải và khoa học.", "One place for topics, formulas, grade lessons, methods and science.")}
    >
      <form className="search page-search" role="search" onSubmit={(event) => event.preventDefault()}>
        <input
          value={query}
          onChange={(event) => update(event.target.value)}
          placeholder={t(lang, "Tìm, ví dụ đạo hàm hoặc trung vị", "Search, e.g. derivative or median")}
          aria-label={t(lang, "Tìm kiếm", "Search")}
          autoComplete="off"
        />
        {query ? (
          <button type="button" className="text-btn" onClick={() => update("")}>
            {t(lang, "Xóa", "Clear")}
          </button>
        ) : null}
      </form>

      {!query.trim() ? (
        <div className="quick-suggest">
          <p className="lecture-note">{t(lang, "Thử các tìm kiếm này", "Try these searches")}</p>
          <div className="quick-chips">
            {SEARCH_SUGGESTIONS.map((item) => (
              <button key={item.en} type="button" className="quick-chip" onClick={() => update(lang === "en" ? item.en : item.vi)}>
                {lang === "en" ? item.en : item.vi}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {query.trim() && loading ? <p className="loading">{t(lang, "Đang tìm…", "Searching…")}</p> : null}

      {query.trim() && !loading ? (
        <p className="search-count" aria-live="polite">
          {t(lang, `${results.length} kết quả cho “${trimmed}”.`, `${results.length} ${results.length === 1 ? "result" : "results"} for “${trimmed}”.`)}
        </p>
      ) : null}

      {groups.map((group) => (
        <section key={group.kind} className="search-group">
          <h2>{lang === "en" ? group.en : group.vi}</h2>
          <ul className="search-hits">
            {group.rows.map((item) => (
              <li key={item.id}>
                <A href={item.href}>
                  <strong>{lang === "en" ? item.titleEn ?? item.title : item.title}</strong>
                  <small>{lang === "en" ? item.detailEn ?? item.detail : item.detail}</small>
                </A>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {query.trim() && !loading && results.length === 0 ? (
        <p className="empty">{t(lang, "Đổi từ khóa hoặc bỏ bớt dấu. Tìm kiếm không phân biệt dấu tiếng Việt.", "Try another word, or drop the accents. Vietnamese accents are ignored.")}</p>
      ) : null}
    </PageFrame>
  );
}
