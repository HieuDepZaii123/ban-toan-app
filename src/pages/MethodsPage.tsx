import "./methodSigns.css";
import { LearningMethods } from "../study/LearningMethods.tsx";
import { useEffect, useState } from "react";
import { methodById, methodsData, type PracticeItem } from "../methods/catalog.ts";
import { guideEn, methodEn, type MethodPracticeEn } from "../methods/methods-en.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

export function MethodsPage({ path }: { path: string }) {
  const lang = useLang();
  const id = path === "/phuong-phap" ? "" : decodeURIComponent(path.slice("/phuong-phap/".length).split("/")[0] ?? "");
  const method = id ? methodById(id) : undefined;
  const pageTitle =
    method ? t(lang, method.title, method.titleEn)
    : id ? t(lang, "Không thấy cách này", "This method is missing")
    : t(lang, "Phương pháp giải", "Methods");
  useEffect(() => {
    document.title = `${pageTitle} · Bàn Toán`;
  }, [pageTitle]);
  if (id && !method) {
    return (
      <PageFrame
        kicker={t(lang, "Phương pháp giải", "Solving methods")}
        title={t(lang, "Không thấy cách này", "This method is missing")}
        lead={t(lang, "Xem danh sách các phương pháp hiện có.", "Browse the available methods.")}
      >
        <A href="/phuong-phap">{t(lang, "Về trang chọn cách", "Back to the chooser")}</A>
      </PageFrame>
    );
  }
  if (!method) return <Chooser />;
  return <MethodView method={method} />;
}

function Chooser() {
  const lang = useLang();
  return (
    <PageFrame
      kicker={t(lang, "Phương pháp giải", "Solving methods")}
      title={t(lang, methodsData.title, methodsData.titleEn)}
      lead={t(lang, methodsData.lead, methodsData.leadEn)}
    >
      <a href="/en/phuong-phap" lang="en">English edition</a>
      <LearningMethods />
      <section className="tool-card">
        <h2>{t(lang, "Chọn cách", "Choose a method")}</h2>
        <ul className="method-guide">
          {methodsData.guide.map((row) => {
            const target = methodById(row.methodId);
            const guide = lang === "en" ? guideEn(row.methodId) : undefined;
            return (
              <li key={row.methodId}>
                <MathText text={guide?.when ?? row.when} />
                <span>
                  {target ? <A href={`/phuong-phap/${target.id}`}>{t(lang, target.title, target.titleEn)}</A> : null}
                  {" · "}
                  <A href={row.topicHref}>{guide?.topicLabel ?? row.topicLabel}</A>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="tool-card">
        <h2>{t(lang, "Dạng bài theo lớp", "Problem types by grade")}</h2>
        <p className="lecture-note">{t(lang, "Mỗi lớp có từ mười dạng bài, mỗi dạng kèm cách nhận ra, các bước giải và ví dụ.", "Each grade has ten problem types, each with how to spot it, the steps and a worked example.")}</p>
        <p>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => (
            <span key={grade}><A href={`/kien-thuc/${grade}/dang`}>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</A>{grade < 12 ? " · " : ""}</span>
          ))}
        </p>
        <h2>{t(lang, "Tư duy và sáng tạo theo lớp", "Thinking and creating by grade")}</h2>
        <p className="lecture-note">{t(lang, "Mỗi lớp có từ năm bài để nghĩ kỹ: đố mẹo, tìm lỗi sai, phản ví dụ, tự ra đề.", "Each grade has five or more problems to think hard about: puzzles, spotting errors, counterexamples, posing your own.")}</p>
        <p>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => (
            <span key={grade}><A href={`/kien-thuc/${grade}/tu-duy`}>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</A>{grade < 12 ? " · " : ""}</span>
          ))}
        </p>
      </section>
      <h2>{t(lang, "Phương pháp theo lớp 1–12", "Methods for grades 1 to 12")}</h2>
      <div className="study-list">
        {methodsData.methods.filter((item) => item.grade !== undefined).sort((a, b) => (a.grade ?? 0) - (b.grade ?? 0)).map((item) => (
          <A key={item.id} className="tool-card" href={`/phuong-phap/${item.id}`}>
            <strong>{t(lang, `Lớp ${item.grade}. ${item.title}`, `Grade ${item.grade}. ${item.titleEn}`)}</strong>
            <span>{t(lang, item.blurb, item.titleEn)}</span>
          </A>
        ))}
      </div>
      <h2>{t(lang, "Phương pháp nâng cao", "Advanced methods")}</h2>
      <div className="study-list">
        {methodsData.methods.filter((item) => item.grade === undefined).map((item) => (
          <A key={item.id} className="tool-card" href={`/phuong-phap/${item.id}`}>
            <strong>{t(lang, item.title, item.titleEn)}</strong>
            <span>{t(lang, item.blurb, methodEn(item.id)?.blurb ?? item.blurb)}</span>
          </A>
        ))}
      </div>
    </PageFrame>
  );
}

function MethodView({ method }: { method: NonNullable<ReturnType<typeof methodById>> }) {
  const lang = useLang();
  const en = lang === "en" ? methodEn(method.id) : undefined;
  return (
    <PageFrame
      kicker={method.grade ? t(lang, `Phương pháp giải · Lớp ${method.grade}`, `Solving methods · Grade ${method.grade}`) : t(lang, "Phương pháp giải", "Solving methods")}
      title={t(lang, method.title, method.titleEn)}
      lead={en?.blurb ?? method.blurb}
    >
      <p><A href="/phuong-phap">{t(lang, "Về trang chọn cách", "Back to the chooser")}</A></p>
      <a href={`/en/phuong-phap/${method.id}`} lang="en">English edition</a>
      <Block title={t(lang, "Khi nào dùng", "When to use")} lines={en?.spot ?? method.spot} />
      <Block title={t(lang, "Tư duy giải", "Solution strategy")} lines={en?.thinking ?? method.thinking} />
      <Block title={t(lang, "Miền và điều kiện", "Domain and conditions")} lines={en?.care ?? method.care} />
      <section className="tool-card">
        <h2>{t(lang, "Công thức", "Formulas")}</h2>
        {(en?.formulas ?? method.formulas).map((line) => <p key={line}><MathText text={line} /></p>)}
      </section>
      {method.examples.map((example, index) => {
        const translated = en?.examples[example.id];
        return (
          <article key={example.id} className="tool-card">
            <h2>{t(lang, `Ví dụ ${index + 1}. ${example.title}`, `Example ${index + 1}. ${translated?.title ?? example.title}`)}</h2>
            <p><MathText text={translated?.prompt ?? example.prompt} /></p>
            <SignTable example={example.id} />
            <ol className="method-steps">
              {(translated?.steps ?? example.steps).map((step) => <li key={step}><MathText text={step} /></li>)}
            </ol>
            <p><b>{t(lang, "Kết quả.", "Result.")}</b> <MathText text={translated?.result ?? example.result} /></p>
          </article>
        );
      })}
      <Block title={t(lang, "Lỗi hay gặp", "Common mistakes")} lines={en?.mistakes ?? method.mistakes} />
      <section className="tool-card">
        <h2>{t(lang, "Luyện ngắn", "Short practice")}</h2>
        {method.practice.map((item) => <PracticeView key={item.id} item={item} en={en?.practice[item.id]} />)}
      </section>
      <p className="lecture-note">
        {method.links.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? " · " : ""}
            <A href={link.href}>{en?.links[link.href] ?? link.label}</A>
          </span>
        ))}
      </p>
    </PageFrame>
  );
}

function Block({ title, lines }: { title: string; lines: string[] }) {
  return (
    <section className="tool-card">
      <h2>{title}</h2>
      <ul className="method-guide">
        {lines.map((line) => <li key={line}><MathText text={line} /></li>)}
      </ul>
    </section>
  );
}

function PracticeView({ item, en }: { item: PracticeItem; en?: MethodPracticeEn }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  return (
    <article>
      <p><MathText text={en?.prompt ?? item.prompt} /></p>
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? t(lang, "Ẩn lời giải", "Hide the solution") : t(lang, "Hiện lời giải", "Show the solution")}
      </button>
      {open ? (
        <>
          <p><b>{t(lang, "Đáp số.", "Result.")}</b> <MathText text={en?.answer ?? item.answer} /></p>
          <ol className="method-steps">
            {(en?.steps ?? item.steps).map((step) => <li key={step}><MathText text={step} /></li>)}
          </ol>
        </>
      ) : null}
    </article>
  );
}

const charts: Record<string, { cuts: string[]; rows: string[][] }> = {
  "ghep-truc-1": {
    cuts: ["−1", "0", "1"],
    rows: [
      ["u = x²", "↘", "1", "↘", "0", "↗", "1", "↗"],
      ["f′(u)", "+", "0", "−", "−", "−", "0", "+"],
      ["u′", "−", "−", "−", "0", "+", "+", "+"],
      ["F′", "−", "0", "+", "0", "−", "0", "+"],
    ],
  },
  "cuc-tri-ham-hop-1": {
    cuts: ["−2", "0", "2"],
    rows: [
      ["4x", "−", "−", "−", "0", "+", "+", "+"],
      ["x² − 4", "+", "0", "−", "−", "−", "0", "+"],
      ["F′", "−", "0", "+", "0", "−", "0", "+"],
      ["F", "↘", "0", "↗", "16", "↘", "0", "↗"],
    ],
  },
  "cuc-tri-ham-hop-2": {
    cuts: ["−1", "0", "1"],
    rows: [
      ["6x", "−", "−", "−", "0", "+", "+", "+"],
      ["(x² − 1)²", "+", "0", "+", "+", "+", "0", "+"],
      ["F′", "−", "0", "−", "0", "+", "0", "+"],
      ["F", "↘", "0", "↘", "−1", "↗", "0", "↗"],
    ],
  },
};

function SignTable({ example }: { example: string }) {
  const lang = useLang();
  const chart = charts[example];
  if (!chart) return null;
  const [a,b,c] = chart.cuts;
  const columns = ["(−∞, "+a+")",a,"("+a+", "+b+")",b,"("+b+", "+c+")",c,"("+c+", +∞)"];
  return (
    <div className="method-signs">
      <table>
        <caption>{t(lang, "Bảng dấu trên trục x", "Sign chart along the x-axis")}</caption>
        <thead><tr><th scope="col">x</th>{columns.map((x,i) => <th scope="col" key={i}>{x}</th>)}</tr></thead>
        <tbody>{chart.rows.map(([label,...cells]) => (
          <tr key={label} className={label === "F′" ? "sign-result" : undefined}>
            <th scope="row">{label}</th>
            {cells.map((cell,i) => <td key={i}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
