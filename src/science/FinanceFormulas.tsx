import { ConceptPractice } from "../ui/ConceptPractice.tsx";
import { useFinancePractice } from "./useFinancePractice.ts";
import { useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { financeFormulas } from "./financeFormulas.ts";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[^a-z0-9]/g, "");
}

export function FinanceFormulas() {
  const vi = useLang() === "vi";
  const { bank, onToggle } = useFinancePractice("formulas");
  const [query, setQuery] = useState("");
  const key = normalize(query);
  const matches = financeFormulas.map(({ title, items }) => ({
    title,
    items: items.filter((item) =>
      key === "" || normalize([item.name[0], item.name[1], item.abbr ?? "", item.formula, item.meaning[0], item.meaning[1]].join(" ")).includes(key)),
  }));
  const count = matches.reduce((n, group) => n + group.items.length, 0);
  return (
    <details onToggle={onToggle} style={{ marginBlock: "1rem" }}>
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>
        {vi ? "Sổ công thức tài chính và kế toán" : "Finance and accounting formula book"}
      </summary>
      <p>{vi
        ? "Mỗi công thức gồm bốn phần: công thức, ý nghĩa, dùng khi nào và cách đọc cho đúng. Điều kiện áp dụng nằm ở phần cách đọc, nên đừng bỏ qua."
        : "Each formula has four parts: the formula, its meaning, when to use it and how to read it correctly. The conditions sit under how to read it, so do not skip them."}</p>
      <label>
        {vi ? "Tìm công thức tài chính" : "Search finance formulas"}
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder={vi ? "Ví dụ: hòa vốn, WACC, ROE" : "Try break-even, WACC, ROE"}
          style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "0.65rem", font: "inherit" }} />
      </label>
      <p aria-live="polite">{count ? count + (vi ? " công thức" : count === 1 ? " formula" : " formulas") :
        (vi ? "Không tìm thấy. Thử nhập tên ngắn hơn." : "No matches. Try a shorter name.")}</p>
      {matches.map(({ title, items }) => items.length > 0 && (
        <section key={title[0]}>
          <h3>{title[vi ? 0 : 1]}</h3>
          {items.map((item) => (
            <article key={item.name[0]} style={{ marginBottom: "1.25rem" }}>
              <h4 style={{ margin: "0.5rem 0 0.25rem" }}>
                {item.name[vi ? 0 : 1]}{item.abbr ? " · " + item.abbr : ""}
              </h4>
              <p className="formula-line" style={{ margin: "0.35rem 0", overflowX: "auto" }}>
                <MathText text={"$\\displaystyle " + item.formula + "$"} />
              </p>
              <div>
                <p style={{ margin: "0.25rem 0" }}><strong>{vi ? "Ý nghĩa" : "Meaning"}.</strong> {item.meaning[vi ? 0 : 1]}</p>
                <p style={{ margin: "0.25rem 0" }}><strong>{vi ? "Dùng khi nào" : "When to use"}.</strong> {item.when[vi ? 0 : 1]}</p>
                <p style={{ margin: "0.25rem 0" }}><strong>{vi ? "Cách đọc cho đúng" : "How to read it"}.</strong> {item.read[vi ? 0 : 1]}</p>
                <p style={{ margin: "0.25rem 0" }}><strong>{vi ? "Ví dụ" : "Example"}.</strong> {item.example[vi ? 0 : 1]}</p>
              </div>
              <ConceptPractice name={item.name[vi ? 0 : 1]} exercises={bank?.[item.name[0]]} />
            </article>
          ))}
        </section>
      ))}
    </details>
  );
}
