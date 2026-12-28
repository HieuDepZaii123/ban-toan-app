import { useEffect, useState } from "react";
import { hocLech, pathById, type Bridge, type StrongPath } from "../hoclech/catalog.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const ROOT = "/hoc-lech";

/** Toán cho người học lệch: chọn môn mình mạnh, học ý toán qua điều đã làm tốt ở môn đó. */
export function HocLechPage({ path }: { path: string }) {
  const lang = useLang();
  const id = path === ROOT ? "" : decodeURIComponent(path.slice(ROOT.length + 1).split("/")[0] ?? "");
  const strong = id ? pathById(id) : undefined;
  const pageTitle =
    strong ? t(lang, strong.title, strong.titleEn)
    : id ? t(lang, "Không thấy lối học này", "This path is missing")
    : t(lang, hocLech.title, hocLech.titleEn);
  useEffect(() => {
    document.title = `${pageTitle} · Bàn Toán`;
  }, [pageTitle]);
  if (id && !strong) {
    return (
      <PageFrame kicker={t(lang, "Học theo môn mạnh", "Learn from your strengths")} title={pageTitle}>
        <A href={ROOT}>{t(lang, "Về trang chọn môn", "Back to the subject chooser")}</A>
      </PageFrame>
    );
  }
  if (!strong) return <Chooser />;
  return <PathView strong={strong} />;
}

function VietnameseNote() {
  const lang = useLang();
  if (lang !== "en") return null;
  return <p className="lecture-note">The explanations on these pages are in Vietnamese for now.</p>;
}

function Chooser() {
  const lang = useLang();
  return (
    <PageFrame
      kicker={t(lang, "Học theo môn mạnh", "Learn from your strengths")}
      title={t(lang, hocLech.title, hocLech.titleEn)}
      lead={t(lang, hocLech.lead, hocLech.leadEn)}
    >
      <VietnameseNote />
      <section className="tool-card">
        <h2>{t(lang, "Bắt đầu nhẹ", "Start gently")}</h2>
        <ul className="method-guide">
          {(lang === "en" ? hocLech.gentleEn : hocLech.gentle).map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>
      <h2>{t(lang, "Bạn mạnh môn nào?", "Which subject are you strong in?")}</h2>
      <div className="study-list">
        {hocLech.paths.map((item) => (
          <A key={item.id} className="tool-card" href={`${ROOT}/${item.id}`}>
            <strong>{t(lang, item.subject, item.subjectEn)}</strong>
            <span>{t(lang, item.title, item.titleEn)}</span>
            <span>{t(lang, item.blurb, item.blurbEn)}</span>
          </A>
        ))}
      </div>
    </PageFrame>
  );
}

function PathView({ strong }: { strong: StrongPath }) {
  const lang = useLang();
  const others = hocLech.paths.filter((item) => item.id !== strong.id);
  return (
    <PageFrame
      kicker={t(lang, `Cho người mạnh ${strong.subject}`, `For students strong in ${strong.subjectEn.toLowerCase()}`)}
      title={t(lang, strong.title, strong.titleEn)}
      lead={strong.opener}
    >
      <p><A href={ROOT}>{t(lang, "Về trang chọn môn", "Back to the subject chooser")}</A></p>
      <VietnameseNote />
      {strong.bridges.map((bridge, index) => <BridgeView key={bridge.id} bridge={bridge} index={index} />)}
      <p className="lecture-note">
        {t(lang, "Môn khác: ", "Other subjects: ")}
        {others.map((item, index) => (
          <span key={item.id}>
            {index > 0 ? " · " : ""}
            <A href={`${ROOT}/${item.id}`}>{t(lang, item.subject, item.subjectEn)}</A>
          </span>
        ))}
      </p>
    </PageFrame>
  );
}

function BridgeView({ bridge, index }: { bridge: Bridge; index: number }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  return (
    <article className="tool-card" id={bridge.id}>
      <h2>{t(lang, `Bài ${index + 1}. `, `Idea ${index + 1}. `)}{bridge.title}</h2>
      <h3>{t(lang, "Bạn đã giỏi", "What you already do well")}</h3>
      <p><MathText text={bridge.know} /></p>
      <h3>{t(lang, "Trong toán", "In maths")}</h3>
      <p><MathText text={bridge.math} /></p>
      {bridge.aside ? <p className="lecture-note"><MathText text={bridge.aside} /></p> : null}
      <h3>{t(lang, "Ví dụ", "Example")}</h3>
      <p><MathText text={bridge.example.prompt} /></p>
      <ol className="method-steps">
        {bridge.example.steps.map((step) => <li key={step}><MathText text={step} /></li>)}
      </ol>
      <p><b>{t(lang, "Kết quả.", "Result.")}</b> <MathText text={bridge.example.result} /></p>
      <h3>{t(lang, "Thử một câu", "Try one")}</h3>
      <p><MathText text={bridge.practice.prompt} /></p>
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? t(lang, "Ẩn lời giải", "Hide the solution") : t(lang, "Hiện lời giải", "Show the solution")}
      </button>
      {open ? (
        <>
          <ol className="method-steps">
            {bridge.practice.steps.map((step) => <li key={step}><MathText text={step} /></li>)}
          </ol>
          <p><b>{t(lang, "Đáp số.", "Answer.")}</b> <MathText text={bridge.practice.answer} /></p>
        </>
      ) : null}
      <p><A href={bridge.link.href}>{t(lang, "Học tiếp: ", "Keep going: ")}{bridge.link.label}</A></p>
    </article>
  );
}
