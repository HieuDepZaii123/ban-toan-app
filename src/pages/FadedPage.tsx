import { useEffect, useMemo, useState } from "react";
import "../effective/effective.css";
import { dangBySlug, dangsByTopic, FREE_DANGS, fadedRound, finishRound, loadFaded, saveFaded, type Dang } from "../effective/faded.ts";
import { promptOf, stepsOf } from "../effective/text.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { track } from "../lib/usage.ts";
import { canUse } from "../premium/features.ts";
import { usePremium } from "../premium/license.ts";
import type { ThptQuestion } from "../thpt/bank.ts";
import { thptTopicName } from "../thpt/exam2025.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const clockNow = (): number => Date.now();

function slugOf(path: string): string {
  try {
    return decodeURIComponent(path.replace(/^\/bai-mau\/?/, "").split("/")[0] ?? "");
  } catch {
    return "";
  }
}

/** /bai-mau và /bai-mau/<dạng>: học một dạng qua bài mẫu, làm cùng, rồi tự làm. */
export function FadedPage({ path }: { path: string }) {
  const slug = slugOf(path);
  const dang = slug ? dangBySlug(slug) : undefined;
  if (slug && dang) return <DangView key={slug} dang={dang} />;
  return <FadedIndex missing={!!slug} />;
}

function FadedIndex({ missing }: { missing: boolean }) {
  const lang = useLang();
  const premium = usePremium();
  const open = canUse(premium, "faded");
  const [progress] = useState(loadFaded);
  useEffect(() => {
    document.title = t(lang, "Bài mẫu rồi tự làm · Bàn Toán", "Worked example, then on your own · Bàn Toán");
  }, [lang]);
  const groups = dangsByTopic();
  const solved = Object.values(progress).filter((row) => row.solvedAt !== null).length;
  const total = groups.reduce((sum, group) => sum + group.dangs.length, 0);
  return (
    <PageFrame
      kicker={t(lang, "Plus · Học hiệu quả", "Plus · Learn well")}
      title={t(lang, "Bài mẫu rồi tự làm", "Worked example, then on your own")}
      lead={t(
        lang,
        "Mỗi dạng toán học trong ba chặng: xem một bài mẫu và tự giải thích vì sao có từng bước, làm cùng một câu với bước đầu cho sẵn, rồi tự làm một câu. Học theo cách này, người mới hiểu nhanh hơn và nhớ cách làm lâu hơn so với chỉ đọc lời giải.",
        "Each problem type in three stages: study a worked example and explain why each step follows, do one together with the first step given, then solve one alone. Learners new to a type understand faster and keep the method longer this way than by reading solutions.",
      )}
    >
      {missing ? <p className="pay-note" role="status">{t(lang, "Không có dạng này. Chọn một dạng bên dưới.", "No such problem type. Pick one below.")}</p> : null}
      <p className="lecture-note">{t(lang, `Đã tự làm được ${solved}/${total} dạng.`, `Solved on your own: ${solved} of ${total} types.`)}</p>
      {!open ? (
        <p className="pay-card">
          <b>{t(lang, "Ba dạng mở miễn phí, mỗi lớp một dạng.", "Three types are free, one per grade.")}</b>
          <span>{premium.kind === "checking"
            ? t(lang, " Đang kiểm mã gói…", " Checking your plan key…")
            : t(lang, ` Mọi gói trả phí mở đủ ${total} dạng của lớp 10, 11 và 12.`, ` Every paid plan opens all ${total} types for Grades 10, 11 and 12.`)}</span>{" "}
          {premium.kind === "checking" ? null : <A href="/nang-cap">{t(lang, "Xem các gói", "See the plans")}</A>}
        </p>
      ) : null}
      {groups.map((group) => (
        <section key={group.topic} aria-labelledby={`bm-${group.topic}`}>
          <h2 id={`bm-${group.topic}`}>{t(lang, `Lớp ${group.grade}`, `Grade ${group.grade}`)} · {thptTopicName(group.topic)[lang === "en" ? "en" : "vi"]}</h2>
          <ul className="faded-list">
            {group.dangs.map((dang) => {
              const row = progress[dang.slug];
              const free = FREE_DANGS.includes(dang.slug);
              const example = fadedRound(dang, 0).example;
              return (
                <li key={dang.slug} className={row?.solvedAt ? "is-solved" : undefined}>
                  <A href={`/bai-mau/${dang.slug}`}>
                    <span><MathText text={promptOf(example, lang)} /></span>
                    <small>
                      {row?.solvedAt
                        ? t(lang, "✓ Đã tự làm được", "✓ Solved on your own")
                        : row?.rounds
                          ? t(lang, "Đã học, chưa tự làm đúng", "Studied, not yet solved alone")
                          : free && !open
                            ? t(lang, "Mở miễn phí", "Free")
                            : open
                              ? t(lang, "Chưa học", "Not started")
                              : t(lang, "Cần gói trả phí", "Needs a paid plan")}
                    </small>
                  </A>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </PageFrame>
  );
}

type Stage =
  | { at: "explain"; picked: number | null }
  | { at: "guided"; revealed: boolean; picked: number | null }
  | { at: "solo"; question: "solo" | "extra"; picked: number | null }
  | { at: "done"; solved: boolean };

function DangView({ dang }: { dang: Dang }) {
  const lang = useLang();
  const premium = usePremium();
  const [progress, setProgress] = useState(loadFaded);
  const [round, setRound] = useState(() => progress[dang.slug]?.rounds ?? 0);
  const [stage, setStage] = useState<Stage>({ at: "explain", picked: null });
  const [note, setNote] = useState("");
  const set = useMemo(() => fadedRound(dang, round), [dang, round]);
  const topic = thptTopicName(dang.topic)[lang === "en" ? "en" : "vi"];
  const open = canUse(premium, "faded") || FREE_DANGS.includes(dang.slug);

  useEffect(() => {
    document.title = t(lang, `Bài mẫu: ${thptTopicName(dang.topic).vi} · Bàn Toán`, `Worked example: ${thptTopicName(dang.topic).en} · Bàn Toán`);
  }, [lang, dang.topic]);

  function finish(solved: boolean) {
    const next = finishRound(progress, dang.slug, solved, clockNow());
    setProgress(next);
    saveFaded(next);
    setStage({ at: "done", solved });
    track({ event: "feature", feature: "faded", tier: premium.kind === "active" ? premium.tier : "free" });
  }

  function again() {
    setRound((value) => value + 1);
    setNote("");
    setStage({ at: "explain", picked: null });
    window.scrollTo(0, 0);
  }

  const frame = (children: React.ReactNode) => (
    <PageFrame
      kicker={t(lang, `Bài mẫu · Lớp ${dang.grade} · ${topic}`, `Worked example · Grade ${dang.grade} · ${topic}`)}
      title={t(lang, "Bài mẫu rồi tự làm", "Worked example, then on your own")}
    >
      <p><A href="/bai-mau">{t(lang, "← Mọi dạng", "← All types")}</A></p>
      {children}
    </PageFrame>
  );

  if (!open) {
    return frame(
      <p className="pay-card">
        <b>{t(lang, "Dạng này cần một gói trả phí.", "This type needs a paid plan.")}</b>
        <span>{premium.kind === "checking"
          ? t(lang, " Đang kiểm mã gói…", " Checking your plan key…")
          : t(lang, " Ba dạng miễn phí vẫn học được ở danh sách. Plus, Pro, Premium và Teacher mở mọi dạng.", " The three free types stay open in the list. Plus, Pro, Premium and Teacher open every type.")}</span>{" "}
        {premium.kind === "checking" ? null : <A href="/nang-cap">{t(lang, "Xem các gói", "See the plans")}</A>}
      </p>,
    );
  }

  const steps = [
    { id: "explain", vi: "1. Bài mẫu", en: "1. Example" },
    { id: "guided", vi: "2. Làm cùng", en: "2. Together" },
    { id: "solo", vi: "3. Tự làm", en: "3. Alone" },
  ];
  const order = ["explain", "guided", "solo", "done"];
  const header = (
    <ol className="faded-stages" aria-label={t(lang, "Các chặng", "Stages")}>
      {steps.map((step) => (
        <li key={step.id} aria-current={stage.at === step.id ? "step" : undefined} className={order.indexOf(stage.at) > order.indexOf(step.id) ? "is-done" : undefined}>
          {t(lang, step.vi, step.en)}
        </li>
      ))}
    </ol>
  );

  if (stage.at === "explain") {
    const q = set.example;
    const qs = stepsOf(q, lang);
    const right = set.principles.indexOf(q.steps[0]);
    const chosen = stage.picked;
    return frame(
      <section className="review-card" aria-labelledby="bm-q">
        {header}
        <p className="lecture-note">{t(lang, "Đọc lời giải mẫu. Bước 1 đang bị che.", "Read the worked solution. Step 1 is covered.")}</p>
        <h2 id="bm-q" className="review-prompt"><MathText text={promptOf(q, lang)} /></h2>
        <ol className="faded-steps">
          <li>{chosen === null ? <span className="faded-hidden">{t(lang, "Bước 1 bị che", "Step 1 covered")}</span> : <MathText text={qs[0]!} />}</li>
          <li><MathText text={qs[1]!} /></li>
          <li><MathText text={qs[2]!} /></li>
        </ol>
        <p>{t(lang, "Đáp án: ", "Answer: ")}<b><MathText text={q.choices[q.answer]} /></b></p>
        <div className="faded-ask" role="group" aria-labelledby="bm-ask">
          <h3 id="bm-ask">{t(lang, "Tự giải thích: bước 2 có được nhờ điều gì?", "Explain it yourself: what does step 2 come from?")}</h3>
          {set.principles.map((text, at) => {
            const mark = chosen === null ? "" : at === right ? " is-right" : at === chosen ? " is-wrong" : "";
            return (
              <button key={text} type="button" className={`choice${mark}`} disabled={chosen !== null} onClick={() => setStage({ at: "explain", picked: at })}>
                <span className="key">{String.fromCharCode(65 + at)}</span>
                <span className="choice-body"><MathText text={text} /></span>
              </button>
            );
          })}
          {chosen !== null ? (
            <p role="status">
              {chosen === right
                ? t(lang, "Đúng. Đây chính là bước 1: quy tắc này cho ra bước 2.", "Right. This is step 1: the rule that gives step 2.")
                : t(lang, "Chưa đúng. Bước 1 đã hiện ở trên: đọc lại xem nó dẫn tới bước 2 thế nào.", "Not quite. Step 1 is now shown above: read how it leads to step 2.")}
            </p>
          ) : null}
        </div>
        {chosen !== null ? (
          <p><button type="button" className="pay-btn" onClick={() => { setStage({ at: "guided", revealed: false, picked: null }); window.scrollTo(0, 0); }}>{t(lang, "Làm một câu cùng dạng", "Do one of the same type")}</button></p>
        ) : null}
      </section>,
    );
  }

  if (stage.at === "guided") {
    const q = set.guided;
    const qs = stepsOf(q, lang);
    return frame(
      <section className="review-card" aria-labelledby="bm-q">
        {header}
        <p className="lecture-note">{t(lang, "Bước 1 cho sẵn. Tự viết bước 2 ra giấy hoặc vào ô dưới, rồi so.", "Step 1 is given. Write step 2 on paper or in the box, then compare.")}</p>
        <h2 id="bm-q" className="review-prompt"><MathText text={promptOf(q, lang)} /></h2>
        <ol className="faded-steps">
          <li><MathText text={qs[0]!} /></li>
          <li>{stage.revealed ? <MathText text={qs[1]!} /> : <span className="faded-hidden">{t(lang, "Bước 2: đến lượt bạn", "Step 2: your turn")}</span>}</li>
          {stage.picked !== null ? <li><MathText text={qs[2]!} /></li> : null}
        </ol>
        {!stage.revealed ? (
          <>
            <label htmlFor="bm-note">{t(lang, "Bước 2 của bạn (không bắt buộc, chỉ để bạn tự so)", "Your step 2 (optional, only for you to compare)")}</label>
            <textarea id="bm-note" className="faded-note" value={note} maxLength={400} onChange={(event) => setNote(event.target.value)} />
            <p><button type="button" className="pay-btn" onClick={() => setStage({ ...stage, revealed: true })}>{t(lang, "So với lời giải", "Compare with the solution")}</button></p>
          </>
        ) : (
          <>
            {note.trim() ? <p className="lecture-note">{t(lang, "Bạn viết: ", "You wrote: ")}{note}</p> : null}
            <Choices question={q} picked={stage.picked} onPick={(at) => setStage({ ...stage, picked: at })} />
            {stage.picked !== null ? (
              <>
                <p role="status">{stage.picked === q.answer ? t(lang, "Đúng.", "Right.") : t(lang, "Chưa đúng. Xem bước 3 ở trên để thấy kết quả đến từ đâu.", "Not yet. Step 3 above shows where the result comes from.")}</p>
                <p><button type="button" className="pay-btn" onClick={() => { setStage({ at: "solo", question: "solo", picked: null }); window.scrollTo(0, 0); }}>{t(lang, "Tự làm một câu", "Solve one alone")}</button></p>
              </>
            ) : null}
          </>
        )}
      </section>,
    );
  }

  if (stage.at === "solo") {
    const q = stage.question === "solo" ? set.solo : set.extra;
    const qs = stepsOf(q, lang);
    const done = stage.picked !== null;
    const right = stage.picked === q.answer;
    return frame(
      <section className="review-card" aria-labelledby="bm-q">
        {header}
        <p className="lecture-note">
          {stage.question === "solo"
            ? t(lang, "Không có gợi ý. Làm ra giấy rồi chọn đáp án.", "No hints. Work it out on paper, then choose.")
            : t(lang, "Thêm một câu cùng dạng, vẫn tự làm.", "One more of the same type, still on your own.")}
        </p>
        <h2 id="bm-q" className="review-prompt"><MathText text={promptOf(q, lang)} /></h2>
        <Choices question={q} picked={stage.picked} onPick={(at) => setStage({ ...stage, picked: at })} />
        {done ? (
          <div className={`review-verdict ${right ? "is-right" : "is-wrong"}`} role="status">
            <p><b>{right ? t(lang, "Đúng, bạn đã tự làm được dạng này.", "Right, you solved this type on your own.") : t(lang, "Chưa đúng.", "Not yet.")}</b></p>
            <ol className="steps">{qs.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
            {right ? (
              <p><button type="button" className="pay-btn" onClick={() => finish(true)}>{t(lang, "Xong lượt này", "Finish this round")}</button></p>
            ) : stage.question === "solo" ? (
              <p><button type="button" className="pay-btn" onClick={() => { setStage({ at: "solo", question: "extra", picked: null }); window.scrollTo(0, 0); }}>{t(lang, "Làm thêm một câu cùng dạng", "Try one more of this type")}</button></p>
            ) : (
              <p><button type="button" className="pay-btn" onClick={() => finish(false)}>{t(lang, "Xong lượt này", "Finish this round")}</button></p>
            )}
          </div>
        ) : null}
      </section>,
    );
  }

  return frame(
    <section className="review-card" aria-labelledby="bm-done">
      {header}
      <h2 id="bm-done">{stage.solved ? t(lang, "Bạn đã tự làm được dạng này.", "You can solve this type on your own.") : t(lang, "Lượt này chưa tự làm đúng.", "Not solved alone this round.")}</h2>
      <p>
        {stage.solved
          ? t(lang, "Để nhớ lâu, quay lại dạng này sau vài ngày, hoặc gặp nó trong ôn trộn và đề thi thử.", "To keep it, come back to this type in a few days, or meet it again in the mixed review and mock papers.")
          : t(lang, "Học thêm một lượt với bộ câu khác: bài mẫu mới, câu làm cùng mới.", "Study one more round with new questions: a new example and a new one to do together.")}
      </p>
      <p>
        <button type="button" className="pay-btn" onClick={again}>{t(lang, "Học lượt mới với câu khác", "New round, new questions")}</button>{" "}
        <A href="/bai-mau">{t(lang, "Chọn dạng khác", "Pick another type")}</A>
      </p>
    </section>,
  );
}

function Choices({ question, picked, onPick }: { question: ThptQuestion; picked: number | null; onPick: (at: number) => void }) {
  const lang = useLang();
  return (
    <div className="choices" role="group" aria-label={t(lang, "Lựa chọn", "Choices")}>
      {question.choices.map((choice, at) => {
        const mark = picked === null ? "" : at === question.answer ? " is-right" : at === picked ? " is-wrong" : "";
        return (
          <button key={at} type="button" className={`choice${mark}`} disabled={picked !== null} onClick={() => onPick(at)}>
            <span className="key">{String.fromCharCode(65 + at)}</span>
            <span className="choice-body"><MathText text={choice} /></span>
          </button>
        );
      })}
    </div>
  );
}
