import { useMemo, useState } from "react";
import type { Question } from "../content/types.ts";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { useSlice } from "../lib/store.ts";
import { MathText } from "../ui/MathText.tsx";

type SocratesStep = {
  id: string;
  question: string;
  hint?: string;
};

type SocratesState = {
  step: number;
  answers: Record<string, string>;
  completed: boolean;
};

/**
 * Chế độ Socrates: Gia sư dẫn dắt từng bước theo câu hỏi của chuyên đề,
 * giúp người học tự phân tích đề và chọn phương pháp trước khi giải.
 */
function SocratesMode({
  topicId,
  lang,
  topicTitle,
  questions = [],
}: {
  topicId: string;
  lang: "vi" | "en";
  topicTitle?: string;
  questions?: Question[];
}) {
  const { search, go } = useRoute();
  const qParam = new URLSearchParams(search).get("q");
  const initialIndex = Math.max(0, questions.findIndex((q) => q.id === qParam));
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [draft, setDraft] = useState("");
  const [state, setState] = useState<SocratesState>({
    step: 0,
    answers: {},
    completed: false,
  });

  const flags = useSlice((data) => data.think[topicId] ?? undefined);
  const selected = questions[selectedIndex];

  const steps = useMemo<SocratesStep[]>(() => {
    const topicHint = selected
      ? lang === "en"
        ? selected.hintEn
        : selected.hint
      : undefined;
    return [
      {
        id: "b1",
        question: t(lang, "Bài toán đang hỏi bạn tìm gì?", "What is the problem asking you to find?"),
        hint: t(
          lang,
          "Đọc kỹ câu hỏi. Xác định ẩn số, đại lượng cần tìm và đơn vị (nếu có).",
          "Look at the question carefully. Identify the unknown variable and what you need to calculate.",
        ),
      },
      {
        id: "b2",
        question: t(lang, "Đề bài cho dữ kiện và điều kiện nào?", "What information and conditions are given?"),
        hint: topicHint ?? t(
          lang,
          "Liệt kê giá trị đã cho, điều kiện xác định và công thức bạn biết.",
          "List the given values, domain conditions, and formulas you know.",
        ),
      },
      {
        id: "b3",
        question: t(lang, "Bước biến đổi hoặc phương pháp nào phù hợp nhất?", "Which mathematical method or first step fits best?"),
        hint: t(
          lang,
          "Thử nêu hướng biến đổi đầu tiên rồi kiểm tra lại điều kiện áp dụng.",
          "State your first transformation step and check its conditions.",
        ),
      },
    ];
  }, [lang, selected]);

  const handleAnswer = (answer: string) => {
    const step = steps[state.step];
    if (!step || !answer.trim()) return;
    setDraft("");
    const nextStep = state.step + 1;
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [step.id]: answer.trim() },
      step: nextStep,
      completed: nextStep >= steps.length,
    }));
  };

  const resetSession = (nextIndex = selectedIndex) => {
    setSelectedIndex(nextIndex);
    setDraft("");
    setState({ step: 0, answers: {}, completed: false });
  };

  const practiceHref = selected
    ? `/t/${topicId}?tab=lam&q=${selected.id}`
    : `/t/${topicId}?tab=lam`;

  if (state.completed || !steps[state.step]) {
    return (
      <section className="socrates-completed" aria-label={t(lang, "Tổng kết Socrates", "Socrates summary")}>
        <h2>{t(lang, "Đã xong phần dẫn dắt Socrates", "Socrates guidance complete")}</h2>
        {selected ? (
          <p className="socrates-prompt">
            <MathText text={lang === "en" ? selected.promptEn : selected.prompt} />
          </p>
        ) : null}
        <ol className="socrates-recap">
          {steps.map((s) => (
            <li key={s.id}>
              <strong>{s.question}</strong>{" "}
              <span>{state.answers[s.id] ?? t(lang, "(Đã bỏ qua)", "(Skipped)")}</span>
            </li>
          ))}
        </ol>
        <div className="practice-nav">
          <button type="button" className="text-btn" onClick={() => go(practiceHref)}>
            {t(lang, "Sang tab Làm để giải câu này", "Go to Practice to solve it")}
          </button>
          <button type="button" className="text-btn" onClick={() => resetSession(selectedIndex)}>
            {t(lang, "Hỏi lại từ đầu", "Restart")}
          </button>
        </div>
      </section>
    );
  }

  const currentStep = steps[state.step]!;

  return (
    <section className="socrates-modal" aria-label={t(lang, "Gia sư Socrates", "Socratic Tutor")}>
      <div className="socrates-header">
        <h2>
          {t(lang, "Gia sư Socrates", "Socratic Tutor")}
          {topicTitle ? ` · ${topicTitle}` : ""}
        </h2>
        <button type="button" className="text-btn" onClick={() => setState((prev) => ({ ...prev, completed: true }))}>
          {t(lang, "Bỏ qua", "Skip")}
        </button>
      </div>

      {questions.length > 0 ? (
        <div className="socrates-picker">
          <label>
            {t(lang, "Chọn câu để phân tích:", "Pick a question to analyse:")}{" "}
            <select
              value={selectedIndex}
              onChange={(e) => resetSession(Number(e.target.value))}
            >
              {questions.slice(0, 20).map((q, idx) => (
                <option key={q.id} value={idx}>
                  {t(lang, `Câu ${idx + 1}`, `Question ${idx + 1}`)} ({q.id})
                </option>
              ))}
            </select>
          </label>
          {selected ? (
            <p className="socrates-prompt">
              <MathText text={lang === "en" ? selected.promptEn : selected.prompt} />
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="socrates-step">
        <p className="kicker">{t(lang, `Bước ${state.step + 1} / ${steps.length}`, `Step ${state.step + 1} / ${steps.length}`)}</p>
        <p className="socrates-question">{currentStep.question}</p>

        {currentStep.hint ? (
          <p className="socrates-hint">
            {t(lang, "Gợi ý:", "Hint:")} <MathText text={currentStep.hint} />
          </p>
        ) : null}

        <div>
          <input
            type="text"
            placeholder={t(lang, "Câu trả lời của bạn...", "Your answer...")}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && draft.trim()) handleAnswer(draft);
            }}
            aria-label={t(lang, "Nhập câu trả lời", "Enter your answer")}
          />
          <button type="button" className="text-btn" disabled={!draft.trim()} onClick={() => handleAnswer(draft)}>
            {t(lang, "Gửi", "Submit")}
          </button>
        </div>
      </div>

      <div className="socrates-thought">
        {flags && flags.nhin ? (
          <p>{t(lang, "Bạn đã đánh dấu 'Nhìn': hãy đối chiếu lại dữ kiện trên đề.", "You marked 'See': double-check the given values.")}</p>
        ) : null}
        {flags && flags.lam ? (
          <p>{t(lang, "Bạn đã đánh dấu 'Làm': thử viết nháp bước đầu tiên trước khi xem đáp án.", "You marked 'Work': try drafting the first step before checking the answer.")}</p>
        ) : null}
        {flags && flags.ket ? (
          <p>{t(lang, "Bạn đã đánh dấu 'Kết': nhớ kiểm tra lại điều kiện nghiệm với đề gốc.", "You marked 'Check': verify your result against the original conditions.")}</p>
        ) : null}
      </div>
    </section>
  );
}

export default SocratesMode;
