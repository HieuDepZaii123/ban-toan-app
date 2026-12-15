import katex from "katex";
import { useEffect, useMemo } from "react";
import { formulaGroups, searchFormulas } from "../content/formulaBook.ts";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { handbookMatches } from "../content/statisticsIndex.ts";
import { HandbookIntro, HandbookLinks, StatisticsHandbook } from "./StatisticsHandbook.tsx";

const formulaCount = formulaGroups.reduce((sum, group) => sum + group.items.length, 0);

export function FormulaPage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const number = Number(new URLSearchParams(search).get("xstk"));
  const reading = Number.isInteger(number) && number >= 1 && number <= 25;
  const query = new URLSearchParams(search).get("q") ?? "";
  useEffect(() => {
    document.title = reading ? "Xác suất và thống kê · Bàn Toán" : t(lang, "Sổ công thức · Bàn Toán", "Formulas · Bàn Toán");
  }, [lang, reading]);
  const updateQuery = (value: string) => {
    const params = new URLSearchParams(search);
    if (value.trim()) params.set("q", value);
    else params.delete("q");
    const suffix = params.toString();
    go(`/so-cong-thuc${suffix ? `?${suffix}` : ""}`, "replace");
  };
  if (reading) return <StatisticsHandbook n={number} />;
  const groups = searchFormulas(query);
  const matches = query.trim() ? handbookMatches(query) : [];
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
      {!query.trim() && <HandbookIntro />}
      {matches.length > 0 && <section lang="vi">
        <h2>Sổ tay Xác suất và thống kê</h2>
        <HandbookLinks results={matches} compact />
      </section>}
      {groups.length === 0 && matches.length === 0 ? <p className="empty">{t(lang, `Không thấy công thức khớp «${query.trim()}».`, `No formulas match «${query.trim()}».`)}</p> : null}
      <div className="panel">
        {groups.map((group) => (
          <section key={group.title} className="tool-card">
            <h2>{group.title}</h2>
            {group.items.map((item) => (
              <article key={item.name} className="fitem">
                <small>{item.name}</small>
                <Tex tex={item.tex} />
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
