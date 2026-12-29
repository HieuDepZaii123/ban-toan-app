/**
 * /lam-lai: làm lại câu đã làm. Câu đang sai đứng đầu, rồi câu đến hạn theo lịch 1, 3, 7, 14, 30 ngày.
 * Bên dưới là mọi bài đã làm, bấm để làm lại bất cứ câu nào, không cần chờ đến hạn.
 */
import { useEffect, useMemo, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { DrillRunner } from "./DrillRunner.tsx";
import { conceptOfSkill, lessonHref, skillLesson } from "./graph.ts";
import { learnLog, useLearnLog } from "./mastery.ts";
import { DAY_MS, dueItems, retryItems, type RetryItem } from "./retry.ts";
import "./learn.css";

function title(skill: string, lang: "vi" | "en"): string {
  const lesson = skillLesson(skill);
  return lesson ? (lang === "en" && lesson.titleEn ? lesson.titleEn : lesson.title) : skill;
}

function whenText(item: RetryItem, now: number, lang: "vi" | "en"): string {
  if (!item.lastOk) return t(lang, "đang sai", "still wrong");
  const days = Math.ceil((item.due - now) / DAY_MS);
  if (days <= 0) return t(lang, "đến hạn", "due");
  return t(lang, `sau ${days} ngày`, `in ${days} days`);
}

export function RetryPage() {
  const lang = useLang();
  const log = useLearnLog();
  const [now, setNow] = useState(() => Date.now());
  // Câu đang làm được giữ cố định tới khi bấm tiếp, để câu vừa trả lời không biến mất trước khi xem lời giải.
  const [active, setActive] = useState<{ item: string; run: number; picked: boolean } | null>(() => {
    const first = dueItems(learnLog(), Date.now())[0];
    return first ? { item: first.item, run: 0, picked: false } : null;
  });
  const [runs, setRuns] = useState(0);
  const due = useMemo(() => dueItems(log, now), [log, now]);
  const all = useMemo(() => retryItems(log).sort((a, b) => b.last - a.last), [log]);
  const bySkill = useMemo(() => {
    const groups = new Map<string, RetryItem[]>();
    for (const item of all) groups.set(item.skill, [...(groups.get(item.skill) ?? []), item]);
    return [...groups.entries()];
  }, [all]);

  useEffect(() => {
    document.title = t(lang, "Làm lại bài đã làm · Bàn Toán", "Retry past exercises · Bàn Toán");
  }, [lang]);

  const current = active;
  const [skill, indexText] = current ? current.item.split("#") as [string, string] : ["", ""];
  const moreDue = due.some((item) => item.item !== current?.item);

  function next() {
    const at = Date.now();
    const first = dueItems(learnLog(), at)[0];
    setActive(first ? { item: first.item, run: runs + 1, picked: false } : null);
    setRuns((value) => value + 1);
    setNow(at);
    window.scrollTo?.(0, 0);
  }

  return (
    <PageFrame
      kicker={t(lang, "Nhớ lâu hơn", "Remember for longer")}
      title={t(lang, "Làm lại bài đã làm", "Retry past exercises")}
      lead={t(lang,
        "Câu sai làm lại được ngay. Câu đúng quay lại sau 1, 3, 7, 14 rồi 30 ngày, vì nhớ lại sau một khoảng nghỉ giúp nhớ lâu hơn là làm lại liền tay. Bạn cũng có thể làm lại bất kỳ câu nào bên dưới.",
        "Missed exercises can be retried straight away. Right ones come back after 1, 3, 7, 14 and then 30 days, because recalling after a gap makes memories last longer than redoing at once. You can also retry any exercise below.")}
    >
      <p><A href="/ban-do-kien-thuc">{t(lang, "Bản đồ kiến thức", "Knowledge map")}</A>{" · "}<A href="/luyen-thich-ung">{t(lang, "Luyện thích ứng", "Adaptive practice")}</A></p>
      {all.length === 0 ? (
        <p className="pay-card"><b>{t(lang, "Chưa có câu nào để làm lại.", "Nothing to retry yet.")}</b>{" "}
          {t(lang, "Làm câu luyện trong bài học hoặc luyện thích ứng, câu bạn đã làm sẽ hiện ở đây.", "Do exercises in a lesson or in adaptive practice and they will show up here.")}{" "}
          <A href="/luyen-thich-ung">{t(lang, "Bắt đầu luyện", "Start practising")}</A>
        </p>
      ) : (
        <>
          <ul className="review-plan">
            <li><b>{due.filter((item) => !item.lastOk).length}</b><span>{t(lang, "câu đang sai", "still wrong")}</span></li>
            <li><b>{due.filter((item) => item.lastOk).length}</b><span>{t(lang, "câu đến hạn ôn", "due for review")}</span></li>
            <li><b>{all.length}</b><span>{t(lang, "câu đã làm", "done so far")}</span></li>
          </ul>
          {current ? (
            <section aria-labelledby="retry-now">
              <h2 id="retry-now">{current.picked ? t(lang, "Làm lại câu bạn chọn", "The exercise you picked") : t(lang, "Làm lại bây giờ", "Retry now")}</h2>
              <DrillRunner key={`${current.item}#${current.run}`} skill={skill} index={Number(indexText)} mode="r" onNext={next}
                nextLabel={moreDue ? t(lang, "Câu tiếp", "Next") : t(lang, "Xong", "Done")} />
            </section>
          ) : <p className="pay-card"><b>{t(lang, "Hôm nay không còn câu nào đến hạn.", "Nothing is due today.")}</b> {t(lang, "Chọn một câu bên dưới nếu muốn làm lại sớm.", "Pick one below if you want to retry early.")}</p>}
          <section aria-labelledby="retry-all">
            <h2 id="retry-all">{t(lang, "Mọi câu đã làm", "Everything you have done")}</h2>
            {bySkill.map(([id, items]) => (
              <details key={id} className="retry-group">
                <summary>
                  <MathText text={title(id, lang)} />
                  <span className="skill-level">{t(lang, `lớp ${conceptOfSkill(id)?.grade ?? ""} · ${items.length} câu`, `grade ${conceptOfSkill(id)?.grade ?? ""} · ${items.length}`)}</span>
                </summary>
                <ul className="skill-list">
                  {items.map((item) => (
                    <li key={item.item} className={item.lastOk ? "is-close" : "is-learning"}>
                      <span className="skill-dot" aria-hidden="true" />
                      <span>{t(lang, `Câu ${Number(item.item.split("#")[1]) + 1}`, `Exercise ${Number(item.item.split("#")[1]) + 1}`)}</span>
                      <span className="skill-level">{t(lang, `đúng ${item.right}/${item.tries} · ${whenText(item, now, lang)}`, `${item.right}/${item.tries} right · ${whenText(item, now, lang)}`)}</span>
                      <button type="button" className="text-btn" onClick={() => { setActive({ item: item.item, run: runs + 1, picked: true }); setRuns((value) => value + 1); window.scrollTo?.(0, 0); }}>
                        {t(lang, "Làm lại", "Retry")}
                      </button>
                    </li>
                  ))}
                </ul>
                <p><A href={lessonHref(id)}>{t(lang, "Mở bài học", "Open the lesson")}</A></p>
              </details>
            ))}
          </section>
        </>
      )}
    </PageFrame>
  );
}
