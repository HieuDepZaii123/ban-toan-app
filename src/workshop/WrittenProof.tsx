import {useId, useState} from "react";
import {useLang} from "../ui/useLang.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";
import type {DeductionDB} from "./deductive.ts";
import {maxLetters} from "./proofLanguage.ts";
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
  // Moving a point invalidates the grade, but keep the learner's draft.
  const version = JSON.stringify([goal, points, links, vi]);
  const [graded, setGraded] = useState<{version:string;result:WrittenGrade} | null>(null);
  const result = graded?.version === version ? graded.result : null;

  function change(value: string) {
    setText(value);
    setGraded(null);
  }

  return (
    <section className="writtenProof">
      <h3>{t("Chấm lời giải viết", "Grade a written proof")}</h3>
      <p id={id+"-help"}>
        {t(
          "Viết đến 80 bước, mỗi bước có lý do. Dùng dấu chấm, chấm phẩy hoặc xuống dòng để tách các bước.",
          "Write up to 80 steps, each with a reason. Separate them with a full stop, semicolon or line break.",
        )}
      </p>
      <details>
        <summary>{t("Cách viết và các lý do được hỗ trợ","Examples and supported reasons")}</summary>
        <p>{t("Ví dụ với hai trung điểm của tam giác ABC","Example with two midpoints of triangle ABC")}</p>
        <ol>
          <li>{t("Theo cách dựng, M là trung điểm của AB.","By construction, M is the midpoint of AB.")}</li>
          <li>{t("N là trung điểm của AC vì cách dựng.","N is the midpoint of AC by construction.")}</li>
          <li>{t("Vậy MN // BC theo đường trung bình.","Thus MN is parallel to BC by the midsegment theorem.")}</li>
        </ol>
        <p>{t("Có thể dùng cách dựng, trung điểm, đường trung bình, bắc cầu, cùng vuông góc, Thales, hai góc vuông, tam giác cân, hình bình hành và Pythagore.",
          "Reasons include construction, midpoint, midsegment, transitivity, common perpendicular, Thales, two right angles, isosceles triangle, parallelogram and Pythagoras.")}</p>
        <p>{t("Xưởng cũng nhận trung tuyến, đường trung trực, cạnh–cạnh–cạnh (CCC), hai tam giác bằng nhau và tiếp tuyến. Ghi đúng thứ tự các đỉnh tương ứng.",
          "You can also use a median, a perpendicular bisector, SSS, congruent triangles and tangents. Keep corresponding vertices in matching order.")}</p>
        <ul>
          <li>{t("△AMN ∼ △ABC theo đường trung bình.", "△AMN ∼ △ABC by the midsegment theorem.")}</li>
          <li>{t("S(CAM) = S(CMB) vì trung tuyến.", "S(CAM) = S(CMB) by median.")}</li>
          <li>{t("PM là đường trung trực của AB tại M theo định nghĩa đường trung trực.", "PM is the perpendicular bisector of AB at M by definition of perpendicular bisector.")}</li>
          <li>{t("PT là tiếp tuyến của (O; R) tại T theo dấu hiệu tiếp tuyến.", "PT is tangent to (O; R) at T by the tangent radius theorem.")}</li>
          <li>{t("PT = PU vì hai tiếp tuyến.", "PT = PU by two tangents.")}</li>
        </ul>
        <p>{t("Có thể viết gộp “M và N lần lượt là trung điểm của AB và AC theo cách dựng”. Xưởng chấm thành hai bước. Chỉ dùng “theo cách dựng” cho dữ kiện trực tiếp của hình.",
          "You can write “M and N are the midpoints of AB and AC by construction”. This counts as two steps. Use “by construction” only for direct construction facts.")}</p>
      </details>
      <label htmlFor={id}>{t("Lời giải viết", "Written proof")}</label>
      <textarea
        id={id}
        rows={5}
        aria-describedby={id+"-help"}
        aria-invalid={result ? !result.complete : undefined}
        value={text}
        spellCheck={false}
        placeholder={
          vi
            ? "Ví dụ:\nM là trung điểm của AB vì cách dựng\nAM = MB vì trung điểm"
            : "Example:\nM is the midpoint of AB by construction\nAM = MB by midpoint"
        }
        onChange={(e) => change(e.target.value)}
      />
      <small>{text.length} / {maxLetters}</small>
      <button
        type="button"
        onClick={() => setGraded({version, result:gradeWritten(text, goal, points, links, vi, db)})}
      >
        {t("Chấm lời giải", "Grade proof")}
      </button>
      {graded && !result && <p role="status">{t("Hình hoặc ngôn ngữ đã đổi. Bạn có thể chấm lại bản nháp.", "The figure or language changed. You can grade your draft again.")}</p>}
      {result && (
        <>
          <p
            className={"writtenStatus " + (result.complete ? "proved" : "observed")}
            role="status"
          >
            {!result.lines.length ? result.comments[0] : result.complete
              ? t(
                  "Đã chấm: các bước hợp lệ dẫn tới kết luận cần chứng minh.",
                  "Complete: the valid steps reach the required conclusion.",
                )
              : result.lines.every(line=>line.valid)
                ? t("Các bước đã đúng nhưng chưa đến kết luận cần chứng minh.","The steps hold, but the requested conclusion is still missing.")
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
                  {line.hint && <small>{line.hint}</small>}
                  {!!line.from?.length && <span className="writtenRefs">
                    {t("Suy ra từ bước ","From step ")}{line.from.join(", ")}
                  </span>}
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </section>
  );
}
