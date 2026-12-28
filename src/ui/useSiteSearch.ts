import { useEffect, useState } from "react";
import type { Lang } from "../lib/math.ts";
import type { SearchResult } from "../lib/searchMeta.ts";

type SearchResponse = { term: string; lang: Lang; limit: number; rows: SearchResult[] };
const EMPTY: SearchResult[] = [];

/** Never offer a previous query's links while a new search is pending. */
export function useSiteSearch(query: string, lang: Lang, limit: number, delay: number) {
  const term = query.trim();
  const [response, setResponse] = useState<SearchResponse | null>(null);
  useEffect(() => {
    if (!term) return;
    let live = true;
    const timer = window.setTimeout(() => {
      void import("../lib/search.ts").then(({ searchSite }) => searchSite(term, lang, limit))
        .catch(() => [])
        .then((rows) => {
          if (live) setResponse({ term, lang, limit, rows });
        });
    }, delay);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [term, lang, limit, delay]);

  const current = response?.term === term && response.lang === lang && response.limit === limit;
  return { results: current ? response.rows : EMPTY, loading: Boolean(term) && !current };
}
