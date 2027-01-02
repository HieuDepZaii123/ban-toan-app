import { type ReactNode, useState } from "react";
import { cards, QUESTION_TOTAL, streams } from "../content/cards.ts";
import { simulationHref } from "../simulations/catalog.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { answeredNow, countRight, dismissError, getData, resetAttempt, useSlice, type ErrorType } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { uiText, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useLang } from "../ui/useLang.ts";

const CURVE_KEY = "bt-curve";
const NOTE_KEY = "bt-notes-pad";

/**
 * Đầu trang chủ: tiêu đề là câu định vị "Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học.", rồi `start` (học tiếp và tìm tờ: việc chính nên nằm ngay dưới tiêu đề),
 * rồi ba lối vào chính và phần miễn phí / Plus.
 */
export function Welcome({ start, searching = false }: { start?: ReactNode; searching?: boolean }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const { go } = useRoute();
  const right = useSlice((data) => data.right);
  const done = Math.min(countRight(right), QUESTION_TOTAL);
  const streaks = useSlice((data) => data.streaks);
  return (
    <section className="hero-welcome">
      <div className="home-opening">
      <div className="home-intro">
      <p className="kicker">{t(lang, "Toán lớp 1–12", "Maths, grades 1–12")}</p>
      <h1>
        <span className="no">{uiText(ui, "Học cách tư duy, phân tích", "Learn to think, analyse")}</span>{" "}
        <span className="yes">{uiText(ui, "và giải quyết vấn đề bằng toán học.", "and solve problems with maths.")}</span>
      </h1>
      {!searching && <A className="journey-start" href="/hom-nay?phan=hanh-trinh">{t(lang, "Hành trình học tập · Đánh giá đầu vào", "My learning journey · Start assessment")} →</A>}
      <p className="lead">
        {t(
          lang,
          "Có 189 bài học từ lớp 1 đến lớp 12, 15 chuyên đề ôn thi THPT và 30 bài tự khám phá. Kèm gợi ý và lời giải.",
          "189 lessons from grade 1 to 12, 15 topics for the upper-secondary exam and 30 hands-on investigations. With hints and worked solutions.",
        )}{" "}
        <a href="#vi-sao">{t(lang, "Cách Bàn Toán hoạt động", "How Bàn Toán works")}</a>
      </p>
      </div>
      {start}
      </div>
      {/* While searching, the results come straight after the search box. */}
      {searching ? null : <>
      {/* Counts are the app's real numbers (15 topics, 189 grade lessons, 30 studies). */}
      <div className="pillars">
        {PILLARS.map((pillar) => (
          <article key={pillar.id} className="pillar" aria-labelledby={`pillar-${pillar.id}`}>
            <PillarMark id={pillar.id} />
            <h2 id={`pillar-${pillar.id}`}>{t(lang, pillar.vi, pillar.en)}</h2>
            <p className="pillar-gist">
              <span className="no">{t(lang, pillar.noVi, pillar.noEn)}</span>{" "}
              <span className="yes">{t(lang, pillar.yesVi, pillar.yesEn)}</span>
            </p>
            <p className="pillar-body">{t(lang, pillar.bodyVi, pillar.bodyEn)}</p>
            <p className="pillar-links">
              {pillar.links.map((link) => (
                link.href.startsWith("#")
                  ? <a key={link.href} href={link.href}>{t(lang, link.vi, link.en)}</a>
                  : <A key={link.href} href={link.href}>{t(lang, link.vi, link.en)}</A>
              ))}
            </p>
          </article>
        ))}
      </div>
      <div className="lead home-benefits">
        {t(lang, "Học ở đây, bạn được gì?", "Learn what's in it for you?")}
        <ul className="benefits-list">
          <li>
            {t(lang, "Tự kiểm tra xem mình đã hiểu cách giải chưa.", "Check if you understand how to solve it after finishing.")}
            {t(lang, "Sau khi giải một bài, mở công cụ soạn câu hỏi, đổi số liệu rồi giải thích bước nào vẫn dùng được và vì sao.", "After solving a question, open the question composer, change the data and explain which steps still work and why.")}
          </li>
          <li>
            {t(lang, "Biết đặt câu hỏi trước khi quyết định.", "Know what to ask before deciding.")}
            {t(lang, "Trong bài Tài chính, so sánh hai khoản đầu tư có cùng độ biến động nhưng khác khả năng mất vốn. Từ đó, chọn đại lượng phù hợp với điều mình muốn biết.", "In the Finance topic, compare two investment options with the same volatility but different loss risk. Then choose the quantity that matches what you want to know.")}
          </li>
          <li>
            {t(lang, "Biết nên ôn gì trong buổi tới.", "Know what to review in the next session.")}
            {t(lang, "Mở báo cáo cá nhân ngay trong mục, chọn một dạng bài còn vướng rồi thử giải một câu cùng dạng trước khi xem gợi ý.", "Open your personal report in the section, pick a problematic question type and try solving one before viewing the hint.")}
          </li>
        </ul>
      </div>
      <details className="home-plan"><summary>{t(lang,"Miễn phí và Plus","Free and Plus")}</summary>
      <p className="lead home-premium">
        {t(
          lang,
          "Bài học và luyện tập miễn phí. Đề thi thử đầu tiên cũng miễn phí. Gói Plus mở thêm: làm đề không giới hạn, tự nhắc ôn câu sai và trợ lý có lời giải đầy đủ.",
          "Lessons and practice are free. The first mock exam is free too. Plus adds unlimited papers, reminders to review what you missed and full solutions from the tutor.",
        )}{" "}
        <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
      </p>
      </details>
      <div className="lead home-packages">
        {t(lang, "Miễn phí | Plus | Pro | Premium | Teacher", "Free | Plus | Pro | Premium | Teacher")}
        <table>
          <thead>
            <tr>
              <th>{t(lang, "Gói", "Package")}</th>
              <th>{t(lang, "Bạn có thể làm gì?", "What can you do?")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t(lang, "Miễn phí", "Free")}</td>
              <td>{t(lang, "Học bài, luyện tập và làm đề thi thử đầu tiên để biết phần nào cần ôn.", "Learn lessons, practice and take the first mock exam to know what needs reviewing.")}</td>
            </tr>
            <tr>
              <td>{t(lang, "Plus", "Plus")}</td>
              <td>{t(lang, "Làm đề thi thử không giới hạn và ôn lại câu sai theo lịch.", "Unlimited mock exams and review missed questions on a schedule.")}</td>
            </tr>
            <tr>
              <td>{t(lang, "Pro", "Pro")}</td>
              <td>{t(lang, "Có quyền lợi Plus và lộ trình ôn đến ngày thi. Mỗi ngày được hỏi gia sư 60 câu và gửi chấm bài 60 lượt.", "Plus features and a daily review roadmap to exam day. 60 tutor questions and 60 grading attempts per day.")}</td>
            </tr>
            <tr>
              <td>{t(lang, "Premium", "Premium")}</td>
              <td>{t(lang, "Có quyền lợi Pro, với hạn mức mỗi ngày là 100 câu hỏi gia sư và 100 lượt chấm bài.", "Pro features with 100 tutor questions and 100 grading attempts per day.")}</td>
            </tr>
            <tr>
              <td>{t(lang, "Teacher", "Teacher")}</td>
              <td>{t(lang, "Dành cho giáo viên. Có quyền lợi Plus, in bốn mã đề trong một lần và gộp điểm các bài đã giao vào một tệp Excel.", "For teachers. Plus features, print four exam papers at once and combine scores of assigned papers into an Excel file.")}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="lead home-knowledge-map">
        {t(lang, "Bản đồ kiến thức cá nhân", "Personal knowledge map")}
        <div className="knowledge-map-summary">
          {done === 0 && streaks === 0
            ? t(lang, "Chưa ghi câu nào trên máy này.", "No answers saved on this device yet.")
            : done > 0
              ? t(
                  lang,
                  `Đã giải ${done}/${QUESTION_TOTAL} câu (${Math.round((done / QUESTION_TOTAL) * 100)}%).`,
                  `Solved ${done}/${QUESTION_TOTAL} questions (${Math.round((done / QUESTION_TOTAL) * 100)}%).`,
                )
              : ""}
          <ul className="knowledge-map-streams">
            {streams.map((stream) => {
              const streamTopics = cards.filter((c) => c.stream === stream.id);
              const streamTotal = streamTopics.reduce((sum, c) => sum + c.questions, 0);
              const streamDone = Math.min(
                streamTopics.reduce((sum, c) => sum + countRight(right, c.id), 0),
                streamTotal,
              );
              return (
                <li key={stream.id}>
                  <span>{lang === "en" ? stream.en : stream.vi}: </span>
                  <strong>{streamDone}/{streamTotal}</strong>
                </li>
              );
            })}
          </ul>
          <button type="button" className="text-btn" onClick={() => go("/kien-thuc")}>
            {t(lang, "Xem toàn bộ chuyên đề", "View all topics")}
          </button>
        </div>
      </div>
      </>}
    </section>
  );
}

type PillarId = "hoc" | "nghien-cuu" | "sang-tao";

const PILLARS: {
  id: PillarId;
  vi: string; en: string;
  /** "Không …," then "hãy …": the habit to drop, then what to do instead. */
  noVi: string; noEn: string;
  yesVi: string; yesEn: string;
  bodyVi: string; bodyEn: string;
  links: { href: string; vi: string; en: string }[];
}[] = [
  {
    id: "hoc",
    vi: "Học", en: "Learn",
    noVi: "Không chép công thức,", noEn: "Don't copy the formula.",
    yesVi: "hãy nhìn nó chuyển động.", yesEn: "Watch it move.",
    bodyVi: "Kéo thanh trượt, đồ thị và con số đổi theo ngay. Lời giải đi từng bước, bước nào cũng nói rõ vì sao.",
    bodyEn: "Move a slider and the graph and the numbers change right away. Solutions go step by step and say why at every step.",
    links: [
      { href: "#chuyen-de", vi: "Chuyên đề", en: "Topics" },
      { href: simulationHref("quadratic"), vi: "Mô phỏng", en: "Simulations" },
      { href: "/kien-thuc", vi: "Lớp 1–12", en: "Grades 1–12" },
      { href: "/thi-thu", vi: "Thi thử", en: "Mock exam" },
      { href: "/bao-cao-ca-nhan", vi: "Báo cáo", en: "Report" },
    ],
  },
  {
    id: "nghien-cuu",
    vi: "Nghiên cứu", en: "Investigate",
    noVi: "Không làm theo bài mẫu,", noEn: "Don't follow the example.",
    yesVi: "hãy tự đặt câu hỏi.", yesEn: "Ask your own question.",
    bodyVi: "Đoán trước kết quả, đo vài con số, nhìn đồ thị rồi tự rút ra kết luận. Cuối bài, so kết luận của mình với lời chứng minh.",
    bodyEn: "Guess first, measure a few numbers, look at the graph and draw your own conclusion. Then check it against the proof.",
    links: [
      { href: "/nghien-cuu", vi: "Nghiên cứu", en: "Research" },
      { href: "/khoa-hoc", vi: "Khoa học", en: "Science" },
    ],
  },
  {
    id: "sang-tao",
    vi: "Dựng hình và soạn đề", en: "Build and write",
    noVi: "Không chỉ giải đề có sẵn,", noEn: "Don't just solve set problems.",
    yesVi: "hãy tự ra đề.", yesEn: "Make your own.",
    bodyVi: "Vẽ hình, xoay tám loại hình khối. Tự soạn đề và phiếu học có công thức, rồi lưu ra PDF hoặc Word để in.",
    bodyEn: "Draw figures and turn eight kinds of solid. Write tests and worksheets with formulas, then save them as PDF or Word to print.",
    links: [
      { href: "/xuong-hinh", vi: "Xưởng hình", en: "Workshop" },
      { href: "/soan-tai-lieu", vi: "Soạn tài liệu", en: "Documents" },
    ],
  },
];

/** A small drawing for each pillar: a parabola with its tangent, measured points with a fitted line, a cube. */
function PillarMark({ id }: { id: PillarId }) {
  return (
    <svg className="pillar-mark" viewBox="0 0 72 44" aria-hidden="true">
      {id === "hoc" ? (
        <>
          <path d="M8 6 Q36 64 64 6" />
          <path className="soft" d="M22 40 L62 10" />
          <circle cx="46" cy="22" r="3" />
        </>
      ) : null}
      {id === "nghien-cuu" ? (
        <>
          <path className="soft" d="M6 38 L66 8" />
          {[[12, 33], [20, 31], [27, 25], [35, 24], [43, 18], [51, 16], [60, 10]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.6" />
          ))}
        </>
      ) : null}
      {id === "sang-tao" ? (
        <>
          <path d="M18 14 H46 V40 H18 Z M18 14 L30 4 H58 L46 14 M58 4 V30 L46 40" />
          <path className="soft" d="M18 40 L30 30 H58 M30 30 V4" />
        </>
      ) : null}
    </svg>
  );
}

/** Các tiện ích nhỏ của góc bàn: đường tiến độ, tiếp tuyến, sổ tay, sổ lỗi sai. */
export function DeskTools() {
  return (
    <div className="home-tools">
      <ProgressCurve />
      <FormulaPeek />
      <NotePad />
      <ErrorNotebook />
    </div>
  );
}

function ProgressCurve() {
  const lang = useLang();
  const done = Math.min(useSlice((data) => countRight(data.right)), QUESTION_TOTAL);
  const [seen, setSeen] = useState(done);
  const [points, setPoints] = useState<number[]>(() => stampCurve(done));
  if (seen !== done) {
    setSeen(done);
    setPoints(stampCurve(done));
  }

  const drawn = points.length < 2 ? [0, points[0] ?? 0] : points;
  const max = Math.max(QUESTION_TOTAL, ...drawn, 1);
  const step = 240 / (drawn.length - 1);
  const coords = drawn.map((value, index) => `${(index * step).toFixed(1)},${(70 - (value / max) * 58).toFixed(1)}`);
  const line = coords.join(" ");
  return (
    <section className="tool-card" aria-label={t(lang, "Tiến độ", "Progress")}>
      <b>{t(lang, "Đường tiến độ", "Progress")}</b>
      <svg viewBox="0 0 240 78" className="curve" role="img" aria-label={t(lang, `${done} câu đúng`, `${done} correct`)}>
        <polyline points={line} />
      </svg>
      <small>{t(lang, `${done}/${QUESTION_TOTAL} câu đúng trên máy này.`, `${done}/${QUESTION_TOTAL} correct on this device.`)}</small>
    </section>
  );
}

function FormulaPeek() {
  const lang = useLang();
  const [at, setAt] = useState(1);
  const slope = 2 * at;
  const y0 = at * at;
  return (
    <section className="tool-card peek" tabIndex={0}>
      <b>{t(lang, "Tiếp tuyến của y = x²", "Tangent to y = x²")}</b>
      <p className="lecture-note">{t(lang, "Kéo thanh trượt: đường tiếp tuyến chạy theo x.", "Move the slider: the tangent line follows x.")}</p>
      <div className="peek-stage">
        <svg viewBox="-2.2 -0.4 4.4 4.6" className="peek-plot" aria-hidden="true">
          <line x1="-2" y1="0" x2="2" y2="0" className="axis" />
          <line x1="0" y1="0" x2="0" y2="4" className="axis" />
          <path d="M-2 4 Q0 0 2 4" className="curve-path" />
          <line
            x1={at - 1.2}
            y1={y0 - slope * 1.2}
            x2={at + 1.2}
            y2={y0 + slope * 1.2}
            className="tangent"
          />
          <circle cx={at} cy={y0} r="0.08" />
        </svg>
        <label>
          x = {at.toFixed(1)}
          <input type="range" min={-1.5} max={1.5} step={0.1} value={at} onChange={(event) => setAt(Number(event.target.value))} />
        </label>
        <small>{`y = ${slope.toFixed(1)}(x − ${at.toFixed(1)}) + ${y0.toFixed(2)}`}</small>
      </div>
    </section>
  );
}

function stampCurve(done: number): number[] {
  const day = new Date().toISOString().slice(0, 10);
  let series: { d: string; n: number }[] = [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CURVE_KEY) || "[]");
    if (Array.isArray(parsed)) {
      series = parsed.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const row = item as { d?: string; n?: number };
        if (typeof row.d !== "string" || typeof row.n !== "number") return [];
        return [{ d: row.d, n: row.n }];
      });
    }
  } catch {
    series = [];
  }
  const last = series.at(-1);
  if (!last || last.d !== day) series.push({ d: day, n: done });
  else last.n = done;
  series = series.slice(-8);
  try { localStorage.setItem(CURVE_KEY, JSON.stringify(series)); } catch { /* ignore */ }
  return series.map((item) => item.n);
}

function NotePad() {
  const lang = useLang();
  const [text, setText] = useState(() => {
    try { return localStorage.getItem(NOTE_KEY) || ""; } catch { return ""; }
  });
  return (
    <section className="tool-card">
      <b>{t(lang, "Sổ tay", "Notebook")}</b>
      <textarea
        value={text}
        maxLength={2000}
        placeholder={t(lang, "Một ý toán bạn muốn giữ. Chỉ lưu trên máy này.", "A line of maths to keep. Stored only on this device.")}
        aria-label={t(lang, "Ghi chú cá nhân", "Personal notes")}
        onChange={(event) => {
          setText(event.target.value);
          try { localStorage.setItem(NOTE_KEY, event.target.value); } catch { /* ignore */ }
        }}
      />
    </section>
  );
}

const ERROR_LABELS: Record<ErrorType, { vi: string; en: string }> = {
  knowledge: { vi: "Nền tảng", en: "Concept" },
  calculation: { vi: "Tính toán", en: "Calculation" },
  misread: { vi: "Đọc nhầm đề", en: "Misread" },
  method: { vi: "Phương pháp", en: "Method" },
  other: { vi: "Khác", en: "Other" },
};

/** Sổ tay lỗi sai thông minh: tổng hợp lỗi theo nhóm và dẫn thẳng tới câu cần sửa. */
function ErrorNotebook() {
  const lang = useLang();
  const errorMap = useSlice((data) => data.error);
  const entries = Object.entries(errorMap);
  const counts: Record<ErrorType, number> = {
    knowledge: 0,
    calculation: 0,
    misread: 0,
    method: 0,
    other: 0,
  };
  for (const [, kind] of entries) {
    counts[kind] = (counts[kind] ?? 0) + 1;
  }

  return (
    <section className="tool-card error-notebook" aria-label={t(lang, "Sổ tay lỗi sai", "Error notebook")}>
      <b>{t(lang, "Sổ tay lỗi sai", "Error notebook")}</b>
      <small>
        {entries.length === 0
          ? t(lang, "Chưa có lỗi nào được ghi trên máy này.", "No errors recorded on this device yet.")
          : t(lang, `${entries.length} câu cần xem lại.`, `${entries.length} question(s) to review.`)}
      </small>
      {entries.length > 0 ? (
        <>
          <div className="error-summary">
            {(Object.keys(ERROR_LABELS) as ErrorType[]).map((kind) =>
              counts[kind] > 0 ? (
                <span key={kind} className="error-chip">
                  {t(lang, ERROR_LABELS[kind].vi, ERROR_LABELS[kind].en)}: {counts[kind]}
                </span>
              ) : null,
            )}
          </div>
          <ul className="error-list">
            {entries.slice(0, 5).map(([key, kind]) => {
              const [topicId, questionId] = key.split(":");
              return (
                <li key={key}>
                  <A href={topicId && questionId ? `/t/${topicId}?tab=lam&q=${questionId}` : "/bao-cao-ca-nhan"}>
                    {topicId ?? key} · {questionId ?? ""} ({t(lang, ERROR_LABELS[kind].vi, ERROR_LABELS[kind].en)})
                  </A>
                  <button type="button" className="text-btn small" onClick={() => dismissError(key)}>
                    {t(lang, "Xóa", "Clear")}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </section>
  );
}

/** Hiển thị gợi ý ôn tập thích nghi dựa trên kết quả đã ghi */
export function AdaptiveReview() {
  const lang = useLang();
  const { go } = useRoute();
  const done = Math.min(useSlice((data) => countRight(data.right)), QUESTION_TOTAL);
  const streaks = useSlice((data) => data.streaks);
  const wrong = useSlice((data) => data.wrong);
  const error = useSlice((data) => data.error);

  const topics = new Map<string, { key: string; href: string; count: number }>();
  for (const key of Object.keys(error)) {
    const [topicId, ...parts] = key.split(":");
    const questionId = parts.join(":");
    if (!topicId || !questionId) continue;
    const group = topics.get(topicId);
    if (group) group.count++;
    else topics.set(topicId, { key, href: `/t/${topicId}?tab=lam&q=${encodeURIComponent(questionId)}`, count: 1 });
  }

  // Topics có nhiều lỗi nhất
  const topErrorTopics = [...topics]
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 3);

  if (done === 0 && streaks === 0 && Object.keys(error).length === 0) {
    return null;
  }

  const needsReview = done < QUESTION_TOTAL || Object.keys(wrong).length > 0 || Object.keys(error).length > 0;
  function startReview() {
    const first = topErrorTopics[0]?.[1];
    if (!first) return go("/bao-cao-ca-nhan");
    const data = getData();
    if (first.key in data.wrong && (answeredNow(data, first.key) || data.scores[first.key])) {
      resetAttempt(first.key);
    }
    go(first.href);
  }

  return (
    <section className="adaptive-review" aria-label={t(lang, "Gợi ý ôn tập", "Adaptive review")}>
      <h3>{t(lang, "Gợi ý ôn tập", "Review these questions")}</h3>
      {needsReview ? (
        <>
          {topErrorTopics.length > 0 && (
            <p>{t(lang, "Bạn có " + Object.keys(error).length + " lỗi trên " + topics.size + " chủ đề cần ôn lại.", "Questions to review: " + Object.keys(error).length + " · Topics: " + topics.size)}</p>
          )}
          <ul>
            {topErrorTopics.map(([topicId, { count, href }]) => (
              <li key={topicId}>
                {t(lang, "Chuyên đề " + topicId + ": " + count + " lỗi", "Topic " + topicId + ": " + count + " errors")}
                <button type="button" className="text-btn small" onClick={() => go(href)}>
                  {t(lang, "Xem chuyên đề", "View topic")}
                </button>
              </li>
            ))}
          </ul>
          {streaks > 0 && (
            <p>{t(lang, "Bạn đang có " + streaks + " ngày liên tục học tập.", "You have " + streaks + "-day learning streak.")}</p>
          )}
          <button type="button" className="text-btn" onClick={startReview}>
            {t(lang, "Bắt đầu ôn tập", "Start review")}
          </button>
        </>
      ) : (
        <p>{t(lang, "Bạn đã hoàn thành tất cả câu hỏi!", "You have completed all questions!")}</p>
      )}
    </section>
  );
}
