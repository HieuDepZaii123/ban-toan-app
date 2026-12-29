import { useEffect, useState } from "react";
import { cards } from "../content/cards.ts";
import { CAUSES, diagnoseChoice, type CauseId, type Diagnosis } from "../lib/errorCauses.ts";
import { loadMisses, withoutMiss, writeMisses, type MissRow } from "../lib/missBook.ts";
import { A } from "../lib/route.tsx";
import { useSlice } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

export function MissPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Sổ lỗi · Bàn Toán", "Miss book · Bàn Toán");
  }, [lang]);
  const [rows, setRows] = useState<MissRow[]>(loadMisses);
  const wrong = useSlice((data) => data.wrong);
  const byTopic = new Map<string, number>();
  for (const key of Object.keys(wrong)) {
    const topic = key.split(":")[0] ?? "";
    if (!topic) continue;
    byTopic.set(topic, (byTopic.get(topic) ?? 0) + 1);
  }
  const total = rows.length + [...byTopic.values()].reduce((sum, count) => sum + count, 0);

  const causes = new Map<string, Diagnosis | null>(rows.map((row): [string, Diagnosis | null] => [row.id, diagnoseChoice(row.prompt, row.chosen, row.answer)]));
  const counts = new Map<CauseId, number>();
  for (const d of causes.values()) if (d) counts.set(d.cause, (counts.get(d.cause) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  // Opens the tutor with the question filled in; nothing is sent until the learner presses Send.
  const ask = (row: MissRow) => window.dispatchEvent(new CustomEvent("workshop:draft", { detail: t(lang,
    `Đề: ${row.prompt}\nEm chọn: ${row.chosen}\nĐáp án: ${row.answer}\nVì sao em sai, và em nên sửa cách nghĩ thế nào?`,
    `Question: ${row.prompt}\nI chose: ${row.chosen}\nAnswer: ${row.answer}\nWhy was I wrong, and how should I think about it instead?`) }));

  const clear = (id: string) => {
    const next = withoutMiss(rows, id);
    setRows(next);
    writeMisses(next);
  };

  return (
    <PageFrame
      kicker={t(lang, "Sổ lỗi", "Miss book")}
      title={t(lang, "Những câu còn sai", "Questions still wrong")}
      lead={t(lang, "Câu sai từ Đề luyện, và số câu sai trong từng tờ chuyên đề.", "Misses from the mixed drill, and the count of misses on each topic sheet.")}
    >
      {total === 0 ? (
        <div className="miss-empty">
          <p>{t(lang, "Chưa có câu sai nào. Làm vài câu rồi quay lại đây.", "No misses yet. Answer a few questions, then come back here.")}</p>
          <A className="practice-link" href="/luyen">{t(lang, "Mở Đề luyện", "Open the mixed drill")}</A>
        </div>
      ) : null}
      {rows.length > 0 ? (
        <section className="stream">
          <h2>{t(lang, `Đề luyện (${rows.length})`, `Mixed drill (${rows.length})`)}</h2>
          {top && top[1] >= 2 ? (
            <p className="miss-cause-sum">{t(lang,
              `Nguyên nhân gặp nhiều nhất: ${CAUSES[top[0]].vi} (${top[1]} câu). ${CAUSES[top[0]].fixVi}`,
              `Most common cause: ${CAUSES[top[0]].en} (${top[1]} questions). ${CAUSES[top[0]].fixEn}`)}</p>
          ) : null}
          <ul className="misses">
            {rows.map((row) => (
              <li key={row.id} className="mistake">
                <p><b>{row.topic}.</b> {row.prompt}</p>
                <p className="miss-line">{t(lang, "Đã chọn:", "You chose:")} {row.chosen}</p>
                <p className="miss-line">{t(lang, "Đáp án:", "Answer:")} {row.answer}</p>
                <ol className="steps">{row.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                {causes.get(row.id) ? (
                  <p className="miss-cause">
                    {t(lang, "Có thể do: ", "Likely cause: ")}<b>{lang === "en" ? CAUSES[causes.get(row.id)!.cause].en : CAUSES[causes.get(row.id)!.cause].vi}</b>.{" "}
                    {lang === "en" ? causes.get(row.id)!.whyEn : causes.get(row.id)!.whyVi}{" "}
                    {lang === "en" ? causes.get(row.id)!.checkEn : causes.get(row.id)!.checkVi}
                  </p>
                ) : null}
                <div className="miss-actions">
                  <A href={row.href}>{t(lang, "Ôn trong tờ", "Review on the sheet")}</A>
                  <button type="button" className="text-btn" onClick={() => ask(row)}>{t(lang, "Hỏi gia sư vì sao sai", "Ask the tutor why")}</button>
                  <button type="button" className="text-btn" onClick={() => clear(row.id)}>{t(lang, "Đã hiểu", "Got it")}</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {byTopic.size > 0 ? (
        <section className="stream">
          <h2>{t(lang, "Theo từng tờ", "By topic sheet")}</h2>
          <ul className="misses">
            {[...byTopic.entries()].map(([id, count]) => {
              const card = cards.find((item) => item.id === id);
              return (
                <li key={id} className="mistake miss-topic">
                  <p>{(lang === "en" ? card?.titleEn : card?.title) ?? id}: {t(lang, `${count} câu`, `${count} questions`)}</p>
                  <A href={`/t/${id}?tab=so`}>{t(lang, "Mở sổ tờ này", "Open this sheet's notebook")}</A>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </PageFrame>
  );
}
