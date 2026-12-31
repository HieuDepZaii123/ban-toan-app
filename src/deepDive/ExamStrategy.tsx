import { useState } from "react";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { num } from "./experiments/format.ts";
import { Range } from "./experiments/shared.tsx";
import { TRUTH_POINTS, expectedTruthPoints } from "./math.ts";

const EXAM_SOURCE = "https://locthanhbaoloc.lamdong.edu.vn/home/uploads/news/2024_09/quyet-dinh-so-764_qd-bgddt.pdf#page=2";

const PARTS = [
  { part: "I", vi: "Chọn 1 trong 4 phương án", en: "Pick 1 of 4 options", questions: 12, each: 0.25, total: 3 },
  { part: "II", vi: "Đúng/Sai, mỗi câu 4 ý", en: "True/False, 4 statements each", questions: 4, each: 1, total: 4 },
  { part: "III", vi: "Trả lời ngắn", en: "Short answer", questions: 6, each: 0.5, total: 3 },
] as const;

/** How the graduation exam is scored, and what that means for a plan. */
export function ExamStrategy({ lang }: { lang: Lang }) {
  const [known, setKnown] = useState(2);
  const [p, setP] = useState(0.5);
  const expected = expectedTruthPoints(known, p);

  return (
    <section id="phong-thi" className="dd-exam" aria-labelledby="dd-exam-title">
      <h2 id="dd-exam-title">{t(lang, "Phòng thi: lấy điểm có chiến thuật", "Exam room: score with a plan")}</h2>
      <p>{t(lang,
        "Theo cấu trúc áp dụng từ năm 2025, đề Toán thi tốt nghiệp THPT có 22 câu trong 90 phút.",
        "Since 2025 the Vietnamese high-school graduation maths paper lasts 90 minutes: 22 questions in three parts.")}</p>
      <div className="dd-scroll">
        <table className="dd-table">
          <thead>
            <tr>
              <th scope="col">{t(lang, "Phần", "Part")}</th>
              <th scope="col">{t(lang, "Cách trả lời", "Answer format")}</th>
              <th scope="col">{t(lang, "Số câu", "Questions")}</th>
              <th scope="col">{t(lang, "Điểm", "Points")}</th>
            </tr>
          </thead>
          <tbody>
            {PARTS.map((row) => (
              <tr key={row.part}>
                <th scope="row">{row.part}</th>
                <td>{t(lang, row.vi, row.en)}</td>
                <td>{row.questions}</td>
                <td>{t(lang, `${row.total} (tối đa ${num(row.each, lang)}/câu)`, `${row.total} (up to ${num(row.each, lang)} each)`)}</td>
              </tr>
            ))}
            <tr className="dd-limit-row">
              <th scope="row">{t(lang, "Cộng", "Total")}</th>
              <td>{t(lang, "90 phút", "90 minutes")}</td>
              <td>22</td>
              <td>10</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>{t(lang, "Câu Đúng/Sai: máy tính điểm kỳ vọng", "True/False questions: an expected score calculator")}</h3>
      <p>{t(lang,
        "Trong mỗi câu, đúng 1 ý được 0,1 điểm, 2 ý được 0,25, 3 ý được 0,5 và cả 4 ý được 1 điểm.",
        "In each question, 1 right statement earns 0.1 point, 2 earn 0.25, 3 earn 0.5 and all 4 earn 1 point.")}</p>
      <p className="dd-label" id="dd-known">{t(lang, "Số ý bạn chắc chắn đúng", "Statements you are sure of")}</p>
      <div className="chips" role="group" aria-labelledby="dd-known">
        {[0, 1, 2, 3, 4].map((k) => (
          <button key={k} type="button" aria-pressed={known === k} onClick={() => setKnown(k)}>{k}</button>
        ))}
      </div>
      <Range
        label={t(lang, "Khả năng đoán đúng mỗi ý còn lại", "Chance of guessing each other statement")}
        value={p}
        min={0.5}
        max={1}
        step={0.05}
        text={`${Math.round(p * 100)}%`}
        onChange={setP}
      />
      <p className="dd-big" role="status">{t(lang, `Điểm kỳ vọng ≈ ${num(expected, lang, 4)} / 1`, `Expected score ≈ ${num(expected, lang, 4)} / 1`)}</p>
      <ul className="dd-bars">
        {TRUTH_POINTS.map((_, k) => (
          <li key={k} data-on={k === known || undefined}>
            <span className="dd-bar-name">{t(lang, `Chắc ${k} ý`, `Sure of ${k}`)}</span>
            <span className="dd-bar-track"><span className="dd-bar-fill" style={{ width: `${expectedTruthPoints(k, p) * 100}%` }} /></span>
            <strong>{num(expectedTruthPoints(k, p), lang, 4)}</strong>
          </li>
        ))}
      </ul>
      <p className="dd-note">{t(lang,
        "Mô hình giả định: các ý đoán độc lập, mỗi ý đúng với cùng khả năng p. “Kỳ vọng” là điểm trung bình khi làm rất nhiều câu giống vậy, không phải điểm chắc chắn của một câu. Khi p dưới 100%, mỗi ý chắc thêm đáng giá hơn ý trước, nên gỡ cho chắc từng ý trong cùng một câu rất có lợi.",
        "Assumed model: guesses are independent and each is right with the same chance p. “Expected” means the average over many such questions, not what one question will give. While p is below 100%, each extra certain statement is worth more than the one before, so nailing down the statements within a question pays off.")}</p>

      <p className="dd-hint"><MathText text={t(lang,
        "Ví dụ, chắc đúng 2 ý và đoán ngẫu nhiên 2 ý còn lại. Trong 4 khả năng đồng xác suất, điểm lần lượt là 0,25, 0,5, 0,5 và 1. Trung bình được $(0{,}25+2\\cdot0{,}5+1)/4=0{,}5625$ điểm.",
        "For example, if two statements are certain and two are fair guesses, the four equally likely scores are 0.25, 0.5, 0.5 and 1. Their mean is $(0.25+2\\cdot0.5+1)/4=0.5625$ points."
      )} /></p>

      <h3>{t(lang, "Phần I, Phần III và đồng hồ", "Parts I and III, and the clock")}</h3>
      <ul className="dd-list">
        <li><MathText text={t(lang,
          "Phần I: đoán mò một câu có điểm kỳ vọng $\\tfrac14\\cdot 0{,}25=0{,}0625$; loại được 2 phương án sai thì thành $0{,}125$. Chỉ câu đúng mới được điểm, nên đừng bỏ trống.",
          "Part I: a blind guess is worth $\\tfrac14\\cdot 0.25=0.0625$ points on average; ruling out 2 wrong options makes it $0.125$. Only right answers score, so leave nothing blank.")} /></li>
        <li>{t(lang,
          "Phần III: không có phương án để đoán, nên ghi đúng kết quả theo cách làm tròn đề yêu cầu rồi thử lại một lần.",
          "Part III: there are no options to guess from, so give the result with the rounding asked for, then check it once.")}</li>
        <li>{t(lang,
          "Gợi ý chia giờ (không phải quy định, chỉnh theo sức mình): Phần I khoảng 20 phút, Phần II khoảng 35 phút, Phần III khoảng 30 phút, còn 5 phút soát lại phiếu.",
          "A suggested split (not a rule, adjust to you): about 20 minutes on Part I, 35 on Part II, 30 on Part III, and 5 to check the answer sheet.")}</li>
      </ul>
      <p className="dd-note">
        <a href={EXAM_SOURCE} target="_blank" rel="noreferrer">
          {t(lang, "Xem phụ lục Quyết định 764/QĐ-BGDĐT của Bộ GD&ĐT (PDF)", "See the appendix to Ministry decision 764/QĐ-BGDĐT (PDF, Vietnamese)")}
        </a>. {t(lang, "Trước kỳ thi, hãy xem thông báo mới nhất của Bộ GD&ĐT.", "Before the exam, check the Ministry's latest notice.")}
      </p>
    </section>
  );
}
