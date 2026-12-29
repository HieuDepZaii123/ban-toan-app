import katex from "katex";
import { useEffect, useMemo, useState } from "react";
import { formulaGroups, searchFormulas } from "../content/formulaBook.ts";
import { whyForBook } from "../content/whyFormula.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

import { handbookMatches } from "../content/statisticsIndex.ts";
import { topicalHandbookMatches } from "../content/handbookIndex.ts";
import { HandbookIntro, HandbookLinks, StatisticsHandbook } from "./handbooks/StatisticsHandbook.tsx";
import { TopicalHandbook, TopicalHandbookShelf } from "./handbooks/TopicalHandbooks.tsx";

const formulaCount = formulaGroups.reduce((sum, group) => sum + group.items.length, 0);

export function FormulaPage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const params = new URLSearchParams(search);
  const number = Number(params.get("xstk"));
  const reading = Number.isInteger(number) && number >= 1 && number <= 25;
  const bookSlug = params.get("book");
  const pageNumber = Number(params.get("p") ?? 0);
  const urlQuery = new URLSearchParams(search).get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  // Back/forward changes ?q=: React's documented "adjust state when a prop changes" pattern.
  const [syncedUrl, setSyncedUrl] = useState(urlQuery);
  if (syncedUrl !== urlQuery) {
    setSyncedUrl(urlQuery);
    setQuery(urlQuery);
  }
  useEffect(() => {
    document.title = reading ? "Xác suất và thống kê · Bàn Toán" : t(lang, "Sổ công thức · Bàn Toán", "Formulas · Bàn Toán");
  }, [lang, reading]);
  const updateQuery = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(search);
    if (value.trim()) params.set("q", value);
    else params.delete("q");
    const suffix = params.toString();
    go(`/so-cong-thuc${suffix ? `?${suffix}` : ""}`, "replace");
  };
  if (reading) return <StatisticsHandbook n={number} />;
  if (bookSlug) return <TopicalHandbook slug={bookSlug} pageNumber={pageNumber} />;
  const groups = searchFormulas(query);
  const matches = query.trim() ? handbookMatches(query) : [];
  const topicalMatches = query.trim() ? topicalHandbookMatches(query) : [];
  return (
    <PageFrame
      kicker={t(lang, "Sổ công thức", "Formula book")}
      title={t(lang, "Công thức cần nhớ", "Formulas to remember")}
      lead={t(lang, "Công thức và điều kiện dùng. Cách tính ở từng tờ.", "Formulas and when they apply. Worked methods are on each sheet.")}
    >
      <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
        <input
          value={query}
          onChange={(event) => updateQuery(event.target.value)}
          placeholder={t(lang, "Tìm, ví dụ Viète hoặc đạo hàm", "Search, e.g. Viète or derivative")}
          aria-label={t(lang, "Tìm công thức", "Search formulas")}
        />
      </form>
      {!query.trim() && <>
        <p className="note">{t(lang, "Đừng chỉ học thuộc: công thức nào có nút «Vì sao đúng?» thì bạn có thể tự dựng lại từng bước. ", "Do not just memorise: a formula with a \"Why is it true?\" button can be rebuilt step by step. ")}<A href="/vi-sao">{t(lang, "Xem tất cả", "See them all")}</A></p>
        <HandbookIntro />
        <TopicalHandbookShelf />
      </>}
      {matches.length > 0 && <section lang="vi">
        <h2>Sổ tay Xác suất và thống kê</h2>
        <HandbookLinks results={matches} compact />
      </section>}
      {topicalMatches.length > 0 && <section>
        <h2>{t(lang, "Sổ tay chuyên đề", "Topic handbooks")}</h2>
        <TopicalHandbookShelf results={topicalMatches} />
      </section>}
      {groups.length === 0 && matches.length === 0 && topicalMatches.length === 0 ? <p className="empty">{t(lang, `Không thấy công thức khớp «${query.trim()}».`, `No formulas match «${query.trim()}».`)}</p> : null}
      <div className="panel">
        {groups.map((group) => (
          <section key={group.title} className="tool-card">
            <h2>{group.title}</h2>
            {group.items.map((item) => (
              <article key={item.name} className="fitem">
                <small>{t(lang, item.name, item.nameEn ?? item.name)}</small>
                {item.note ? <p className="lecture-note">{t(lang, item.note, item.noteEn ?? item.note)}</p> : null}
                <Tex tex={item.tex} />
                {whyForBook(group.title, item.name).map((why) => (
                  <A key={why.id} className="why-link" href={`/vi-sao?f=${why.id}`}>
                    {t(lang, "Vì sao đúng?", "Why is it true?")}
                    {whyForBook(group.title, item.name).length > 1 ? ` (${(lang === "en" ? why.name.en : why.name.vi).replace(/\$/g, "")})` : ""}
                  </A>
                ))}
              </article>
            ))}
          </section>
        ))}
      </div>
      <p className="lecture-note">{formulaCount} {t(lang, "công thức, xếp theo chủ đề.", "formulas, grouped by topic.")}</p>
    </PageFrame>
  );
}

function Tex({ tex }: { tex: string }) {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: false, displayMode: true }), [tex]);
  return <div className="tex-block" dangerouslySetInnerHTML={{ __html: html }} />;
}
