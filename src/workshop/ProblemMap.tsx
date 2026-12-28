import { useId, useState } from "react";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import { filterMap, TOOL_NAMES } from "./problemMap.ts";
import "./triangleSolver.css";

const GRADES = [8, 9, 10, 11, 12] as const;

/** Bản đồ dạng bài: chọn lớp hoặc gõ tên dạng, rồi mở đúng công cụ. */
export function ProblemMap() {
  const lang = useLang();
  const i = lang === "en" ? 1 : 0;
  const id = useId();
  const { path, search, go } = useRoute();
  const [grade, setGrade] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const chapters = filterMap(grade, query);
  const open = (tool: string) => {
    const q = new URLSearchParams(search);
    q.delete("hinh");
    q.set("khu", "bai-tap");
    q.set("cong-cu", tool);
    go(`${path}?${q.toString()}`, "replace");
  };
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{t(lang, "Bản đồ dạng bài", "Problem map")}</h3>
      <p className="lecture-note">
        {t(
          lang,
          "Chọn lớp hoặc gõ tên dạng bài như trong đề (khoảng cách, thiết diện, tiếp tuyến, mặt cầu…). Mỗi dạng chỉ tới công cụ giải được nó và cách gõ đề.",
          "Pick a grade or type the kind of problem. Each one points to the tool that solves it and how to enter the data.",
        )}
      </p>
      <div className="chips" role="group" aria-label={t(lang, "Lớp", "Grade")}>
        <button type="button" aria-pressed={grade === null} onClick={() => setGrade(null)}>
          {t(lang, "Tất cả", "All")}
        </button>
        {GRADES.map((g) => (
          <button key={g} type="button" aria-pressed={grade === g} onClick={() => setGrade(g)}>
            {t(lang, `Lớp ${g}`, `Grade ${g}`)}
          </button>
        ))}
      </div>
      <label className="solid-field map-search">
        <span>{t(lang, "Tìm dạng bài", "Find a problem type")}</span>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(lang, "ví dụ: khoảng cách", "e.g. distance")} />
      </label>
      {chapters.length === 0 ? (
        <p role="status">{t(lang, "Chưa có dạng nào khớp. Thử từ khác, như góc, thể tích hay đường tròn.", "Nothing matches yet. Try another word.")}</p>
      ) : (
        chapters.map((c) => (
          <section key={`${c.grade}-${c.name[0]}`} className="map-chapter">
            <h4>
              {t(lang, `Lớp ${c.grade}`, `Grade ${c.grade}`)} · {c.name[i]}
            </h4>
            <ul className="map-types">
              {c.types.map((p) => (
                <li key={p.name[0]}>
                  <div>
                    <strong>{p.name[i]}</strong>
                    <span>{p.tip[i]}</span>
                  </div>
                  <button type="button" onClick={() => open(p.tool)}>
                    {t(lang, "Mở", "Open")} {TOOL_NAMES[p.tool]?.[i]}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </section>
  );
}
