import {useId, useState} from "react";
import {useLang} from "../ui/useLang.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";
import type {DeductionDB} from "./deductive.ts";
import {gradeWritten, type WrittenGoal, type WrittenGrade} from "./writtenProof.ts";

export function WrittenProof({
  goal,
  points,
  links,
  db,
}: {
  goal: WrittenGoal;
  points: Named[];
  links: FigureLink[];
  db?: DeductionDB;
}) {
  const vi = useLang() === "vi";
  const t = (v: string, e: string) => (vi ? v : e);
  const id = useId();
  const [text, setText] = useState("");
  const [result, setResult] = useState<WrittenGrade | null>(null);

  function change(value: string) {
    setText(value);
    setResult(null);
  }

  return (
    <section className="writtenProof">
      <h3>{t("Chấm lời giải viết", "Grade a written proof")}</h3>
      <p>
        {t(
          "Mỗi dòng gồm một kết luận và lý do, ví dụ: “M là trung điểm của AB vì cách dựng” hoặc “AM = MB vì trung điểm”. Lý do hỗ trợ: cách dựng, trung điểm, bắc cầu, góc nội tiếp chắn nửa đường tròn.",
          "Use one claim and one reason per line, for example: “M is the midpoint of AB by construction” or “AM = MB by midpoint”. Supported reasons: construction, midpoint, transitivity, Thales.",
        )}
      </p>
      <label htmlFor={id}>{t("Lời giải viết", "Written proof")}</label>
      <textarea
        id={id}
        rows={5}
        value={text}
        spellCheck={false}
        placeholder={
          vi
            ? "Ví dụ:\nM là trung điểm của AB vì cách dựng\nAM = MB vì trung điểm"
            : "Example:\nM is the midpoint of AB by construction\nAM = MB by midpoint"
        }
        onChange={(e) => change(e.target.value)}
      />
      <button
        type="button"
        onClick={() => setResult(gradeWritten(text, goal, points, links, vi, db))}
      >
        {t("Chấm lời giải", "Grade proof")}
      </button>
      {result && (
        <>
          <p
            className={"writtenStatus " + (result.complete ? "proved" : "observed")}
            role="status"
          >
            {result.complete
              ? t(
                  "Đã chấm: các bước hợp lệ dẫn tới kết luận cần chứng minh.",
                  "Complete: the valid steps reach the required conclusion.",
                )
              : t(
                  "Chưa hoàn thành: xem nhận xét từng dòng.",
                  "Not complete: see the feedback for each line.",
                )}
          </p>
          {result.lines.length > 0 && (
            <ol className="writtenLines">
              {result.lines.map((line, i) => (
                <li key={i} className={line.valid ? "valid" : "invalid"}>
                  <span>{line.text}</span>
                  <small>{line.message}</small>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </section>
  );
}
