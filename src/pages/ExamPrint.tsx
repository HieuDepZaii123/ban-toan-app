import { useEffect, useMemo } from "react";
import { t } from "../lib/text.ts";
import { thptById } from "../thpt/bank.ts";
import { buildPaper, EXAM_MINUTES_2025, shortValue } from "../thpt/exam2025.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { decimalComma } from "../lib/format.ts";

/** The paper code printed on the sheet: the seed in base 36, so the answer key names the same paper. */
function paperCode(seed: number): string {
  return (seed >>> 0).toString(36).toUpperCase().padStart(4, "0");
}

/**
 * Plus: a fresh 2025-format paper laid out for paper and pen, with the answer key and the
 * worked solutions on their own pages after it. The browser's print dialog prints it or saves a PDF.
 */
export function ExamPrint({ seed, seeds, onAnother, onClose }: { seed: number; seeds?: number[]; onAnother: () => void; onClose: () => void }) {
  const lang = useLang();
  // Teacher: several paper codes in one print, every paper first and every answer key after them.
  const list = seeds && seeds.length > 0 ? seeds : [seed];
  const code = list.map(paperCode).join(", ");
  useEffect(() => {
    document.title = t(lang, `Đề thi thử ${code} · Bàn Toán`, `Mock paper ${code} · Bàn Toán`);
  }, [lang, code]);

  return (
    <PageFrame kicker={list.length > 1 ? t(lang, "Teacher · In đề nhiều mã", "Teacher · Multi-version papers") : t(lang, "Plus · In đề thi thử", "Plus · Print a mock paper")} title={t(lang, `Đề thi thử THPT môn Toán · Mã đề ${code}`, `THPT mathematics mock paper · Code ${code}`)}>
      <div className="exam-print-tools">
        <button type="button" className="pay-btn" onClick={() => window.print()}>{t(lang, "In hoặc lưu PDF", "Print or save as PDF")}</button>
        <button type="button" className="text-btn" onClick={onAnother}>{t(lang, "Đề khác", "Another paper")}</button>
        <button type="button" className="text-btn" onClick={onClose}>{t(lang, "Quay lại", "Back")}</button>
        <p className="lecture-note">
          {t(lang,
            "Đáp án và lời giải nằm ở các trang cuối, in riêng sau đề. Trong hộp thoại in, chọn «Lưu dưới dạng PDF» để có tệp PDF.",
            "The answer key and solutions come on the last pages, after the paper. In the print dialog, choose “Save as PDF” for a PDF file.")}
        </p>
      </div>

      {list.map((one) => <PaperSheet key={one} seed={one} />)}
      {list.map((one) => <PaperKey key={one} seed={one} />)}
    </PageFrame>
  );
}

function PaperSheet({ seed }: { seed: number }) {
  const lang = useLang();
  const paper = useMemo(() => buildPaper(seed), [seed]);
  const code = paperCode(seed);
  return (
    <article className="exam-print" aria-label={t(lang, "Đề thi", "Paper")}>
      <header className="exam-print-head">
        <p><b>{t(lang, "ĐỀ THI THỬ TỐT NGHIỆP THPT · MÔN TOÁN", "THPT GRADUATION MOCK PAPER · MATHEMATICS")}</b></p>
        <p>{t(lang, `Thời gian làm bài: ${EXAM_MINUTES_2025} phút · Mã đề ${code}`, `Time: ${EXAM_MINUTES_2025} minutes · Paper code ${code}`)}</p>
        <p className="exam-print-name">{t(lang, "Họ và tên: ……………………………………  Lớp: ………", "Name: ……………………………………  Class: ………")}</p>
        <p className="exam-print-small">{t(lang, "Đề do Bàn Toán soạn theo cấu trúc đề thi tốt nghiệp THPT từ năm 2025, không phải đề của Bộ GD&ĐT.", "Written by Bàn Toán in the THPT graduation format used since 2025. Not a Ministry of Education paper.")}</p>
      </header>

      <section aria-labelledby={`print-part1-${code}`}>
        <h2 id={`print-part1-${code}`}>{t(lang, "PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (3 điểm). Mỗi câu chọn một phương án.", "PART I. Multiple choice (3 points). Choose one option per question.")}</h2>
        {paper.mcq.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          return (
            <div key={id} className="exam-print-q">
              <p><b>{t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)}</b> <MathText text={question.prompt} /></p>
              <ol className="exam-print-choices" type="A">
                {question.choices.map((choice, at) => <li key={at}><MathText text={choice} /></li>)}
              </ol>
            </div>
          );
        })}
      </section>

      <section aria-labelledby={`print-part2-${code}`}>
        <h2 id={`print-part2-${code}`}>{t(lang, "PHẦN II. Câu trắc nghiệm đúng sai (4 điểm). Mỗi ý a), b), c), d) chọn Đúng hoặc Sai.", "PART II. True or false (4 points). Mark each statement a), b), c), d) true or false.")}</h2>
        {paper.tf.map((question, qi) => (
          <div key={question.id} className="exam-print-q">
            <p><b>{t(lang, `Câu ${qi + 1}.`, `Q${qi + 1}.`)}</b> <MathText text={lang === "en" ? question.contextEn : question.contextVi} /></p>
            <ol className="exam-print-tf" type="a">
              {question.statements.map((statement, si) => <li key={si}><MathText text={lang === "en" ? statement.en : statement.vi} /></li>)}
            </ol>
          </div>
        ))}
      </section>

      <section aria-labelledby={`print-part3-${code}`}>
        <h2 id={`print-part3-${code}`}>{t(lang, "PHẦN III. Câu trắc nghiệm trả lời ngắn (3 điểm). Ghi một số, tối đa 4 ký tự kể cả dấu trừ và dấu phẩy.", "PART III. Short answer (3 points). Write one number, at most 4 characters including the minus sign and the decimal comma.")}</h2>
        {paper.short.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          return (
            <div key={id} className="exam-print-q">
              <p><b>{t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)}</b> <MathText text={question.prompt} /></p>
              <p className="exam-print-line">{t(lang, "Đáp số: …………", "Answer: …………")}</p>
            </div>
          );
        })}
      </section>
      <p className="exam-print-end">{t(lang, "HẾT", "END OF PAPER")}</p>
    </article>
  );
}

function PaperKey({ seed }: { seed: number }) {
  const lang = useLang();
  const paper = useMemo(() => buildPaper(seed), [seed]);
  const code = paperCode(seed);
  return (
    <article className="exam-print exam-print-key" aria-labelledby={`print-key-${code}`}>
      <h2 id={`print-key-${code}`}>{t(lang, `Đáp án · Mã đề ${code}`, `Answer key · Paper code ${code}`)}</h2>
      <table className="exam-print-grid">
        <caption>{t(lang, "Phần I (0,25 điểm mỗi câu)", "Part I (0.25 points each)")}</caption>
        <tbody>
          <tr>{paper.mcq.map((_, index) => <th key={index} scope="col">{index + 1}</th>)}</tr>
          <tr>{paper.mcq.map((id) => <td key={id}>{String.fromCharCode(65 + (thptById.get(id)?.answer ?? 0))}</td>)}</tr>
        </tbody>
      </table>
      <table className="exam-print-grid">
        <caption>{t(lang, "Phần II (đúng 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1 điểm)", "Part II (1 right 0.1, 2 right 0.25, 3 right 0.5, all 4 right 1 point)")}</caption>
        <tbody>
          {paper.tf.map((question, qi) => (
            <tr key={question.id}>
              <th scope="row">{t(lang, `Câu ${qi + 1}`, `Q${qi + 1}`)}</th>
              {question.statements.map((statement, si) => <td key={si}>{"abcd"[si]}) {statement.truth ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <table className="exam-print-grid">
        <caption>{t(lang, "Phần III (0,5 điểm mỗi câu)", "Part III (0.5 points each)")}</caption>
        <tbody>
          <tr>{paper.short.map((_, index) => <th key={index} scope="col">{index + 1}</th>)}</tr>
          <tr>{paper.short.map((id) => { const question = thptById.get(id); const value = question ? shortValue(question) : null; return <td key={id}>{value === null ? "" : decimalComma(value, lang)}</td>; })}</tr>
        </tbody>
      </table>

      <h2>{t(lang, "Lời giải", "Solutions")}</h2>
      <h3>{t(lang, "Phần I", "Part I")}</h3>
      {paper.mcq.map((id, index) => {
        const question = thptById.get(id);
        if (!question) return null;
        return (
          <div key={id} className="exam-print-q">
            <p><b>{t(lang, `Câu ${index + 1}: ${String.fromCharCode(65 + question.answer)}.`, `Q${index + 1}: ${String.fromCharCode(65 + question.answer)}.`)}</b></p>
            <ol>{question.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
          </div>
        );
      })}
      <h3>{t(lang, "Phần II", "Part II")}</h3>
      {paper.tf.map((question, qi) => (
        <div key={question.id} className="exam-print-q">
          <p><b>{t(lang, `Câu ${qi + 1}.`, `Q${qi + 1}.`)}</b></p>
          <ol type="a">
            {question.statements.map((statement, si) => (
              <li key={si}><b>{statement.truth ? t(lang, "Đúng.", "True.") : t(lang, "Sai.", "False.")}</b> <MathText text={lang === "en" ? statement.whyEn : statement.whyVi} /></li>
            ))}
          </ol>
        </div>
      ))}
      <h3>{t(lang, "Phần III", "Part III")}</h3>
      {paper.short.map((id, index) => {
        const question = thptById.get(id);
        if (!question) return null;
        const value = shortValue(question);
        return (
          <div key={id} className="exam-print-q">
            <p><b>{t(lang, `Câu ${index + 1}: ${value === null ? "" : decimalComma(value, "vi")}.`, `Q${index + 1}: ${value === null ? "" : decimalComma(value, "en")}.`)}</b></p>
            <ol>{question.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
          </div>
        );
      })}
    </article>
  );
}
