import { useState } from "react";
import type { ExaminationResult, StabilityProbe } from "./analyzeFigure.ts";
import type { FigureLink, Named } from "./linkedFigures.ts";
import { sources } from "./reasoning.ts";
import { useLang } from "../ui/useLang.ts";
import { t } from "../lib/text.ts";
import type { fourPoints } from "./space.ts";

const goals = [
  ["Khám phá", "Explore"],
  ["Kiểm tra hình này", "Check this figure"],
  ["Chứng minh", "Prove"],
  ["Tìm phản ví dụ", "Seek a counterexample"],
] as const;

export function ReasoningPanel({
  result,
  path,
  links,
  probe,
}: {
  result: ExaminationResult;
  path: Named[];
  links: FigureLink[];
  probe: StabilityProbe | null;
}) {
  const lang = useLang();
  const tr = (vi: string, en: string) => t(lang, vi, en);
  const [mode, setMode] = useState(0);
  const { proof, synthetic, status, snapshot } = result;
  const { inputs, used } = sources(
    path.map((p) => p.name),
    links,
  );
  const conflict = status === "different" && (synthetic?.length || proof.zero);
  const algebra = proof.zero && !proof.incomplete && !proof.limited;
  const mirror = used.some((x) => x.shape === "mirror" || x.shape === "halfTurn");
  const snapshotText =
    snapshot !== undefined
      ? tr("Tính chính xác trên tọa độ thập phân đã lưu", "Exact check of stored decimal coordinates") +
        (snapshot
          ? tr(" · thỏa quan hệ.", " · relation holds.")
          : tr(" · không thỏa quan hệ.", " · relation fails."))
      : tr("Đo trên hình hiện tại. Sai lệch chuẩn hóa ", "Current normalized residual ") +
        result.error.toExponential(3);
  const conclusion =
    status === "proved"
      ? tr(
          "Kết luận đúng trong miền phép dựng và quan hệ còn xác định.",
          "Valid where the construction and relation remain defined.",
        )
      : tr("Chưa có chứng minh cho mọi cấu hình.", "No proof for all configurations yet.");
  return (
    <details className="tool-card">
      <summary>{tr("Thẩm định suy luận", "Review reasoning")}</summary>
      <div className="read-switch" role="group" aria-label={tr("Mục tiêu suy luận", "Reasoning goal")}>
        {goals.map(([vi, en], i) => (
          <button key={i} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}>
            {tr(vi, en)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p>
          <b>C1 · C8</b> {mode === 1 ? snapshotText : conclusion}
        </p>
        {conflict && (
          <p>
            <b>C9</b>{" "}
            {tr(
              "Số đo và suy luận mâu thuẫn. Kiểm tra lại điều kiện trước khi kết luận.",
              "Measurement and reasoning disagree. Review the domain before drawing a conclusion.",
            )}
          </p>
        )}
        {mode === 0 && (
          <p>
            <b>C3 · C7</b> {tr("Điểm gốc liên quan", "Relevant inputs")} · {inputs.join(", ")}.{" "}
            {tr("Số phép dựng phụ thuộc", "Dependent constructions")} · {used.length}.{" "}
            {tr(
              "Kéo một điểm gốc và giữ các liên kết để thử dự đoán.",
              "Move one input while keeping all construction links.",
            )}
          </p>
        )}
        {mode === 1 && (
          <p>
            <b>C11</b>{" "}
            {tr(
              "Tọa độ của hình này không xác lập định lý tổng quát.",
              "This figure alone cannot establish a general theorem.",
            )}{" "}
            {path.map((p) => p.name + "(" + p.x + ", " + p.y + ")").join(" · ")}
          </p>
        )}
        {mode === 2 && (
          <>
            <p>
              <b>C4 · C5</b> {tr("Số bước hình học", "Geometric steps")} · {synthetic?.length ?? 0}.{" "}
              {algebra
                ? tr("Đại số rút gọn về 0.", "Algebra reduces to zero.")
                : tr("Chưa có chứng nhận đại số đầy đủ.", "No complete algebraic certificate.")}
            </p>
            <p>
              <b>C2 · C6</b>{" "}
              {proof.conditions.length
                ? proof.conditions.join(" · ")
                : tr(
                    "Kiểm tra điểm trùng, đối tượng suy biến và các nhánh giao điểm trước khi khái quát.",
                    "Check coincident points, degeneracies and intersection branches before generalizing.",
                  )}
            </p>
            <p>
              <b>C12</b> {tr("Thử kiểm tra độc lập bằng hệ thức", "Independently verify the relation")}{" "}
              {result.formula}.{" "}
              {tr(
                "Hai phương pháp trong ứng dụng có thể cùng dùng dữ kiện dựng.",
                "Both methods may share construction data.",
              )}
            </p>
          </>
        )}
        {mode === 3 && (
          <p>
            <b>C6 · C11</b>{" "}
            {conflict
              ? tr("Cần kiểm tra lại dữ kiện.", "Recheck the inputs.")
              : snapshot === false
                ? tr(
                    "Tọa độ hiện tại bác bỏ quan hệ trên hình này. Đối chiếu mọi giả thiết của đề trước khi dùng làm phản ví dụ.",
                    "The stored coordinates refute this instance. Verify every premise before using it as a counterexample.",
                  )
                : probe?.unstable
                  ? tr("Ứng viên cần xác minh", "Candidate to verify") +
                    " · " +
                    probe.moved +
                    " + (" +
                    probe.offset?.join(", ") +
                    "). " +
                    tr("Tính lại bằng dữ liệu chính xác.", "Recompute with exact data.")
                  : status === "different"
                    ? tr(
                        "Hình hiện tại là ứng viên. Kiểm tra sai số và giả thiết.",
                        "This figure is a candidate. Check rounding and premises.",
                      )
                    : tr(
                        "Chưa có phản ví dụ được xác nhận. Thử hữu hạn không chứng minh được tính tổng quát.",
                        "No verified counterexample. Finite trials do not prove universality.",
                      )}
          </p>
        )}
        {mirror && (
          <p>
            <b>C10</b>{" "}
            {tr(
              "Đối xứng bảo toàn khoảng cách khi cả hai điểm cùng chịu một phép đối xứng.",
              "Reflection preserves distances when both endpoints undergo the same reflection.",
            )}
          </p>
        )}
      </div>
    </details>
  );
}

const axioms = [
  ["Hai điểm phân biệt xác định duy nhất một đường.", "Two distinct points determine a unique line."],
  ["Mỗi đường chứa ít nhất hai điểm phân biệt.", "Every line contains at least two distinct points."],
  [
    "Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.",
    "Three non-collinear points determine a unique plane.",
  ],
  ["Mỗi mặt phẳng chứa ba điểm không thẳng hàng.", "Every plane contains three non-collinear points."],
  [
    "Hai điểm phân biệt của một đường cùng thuộc mặt phẳng thì cả đường thuộc mặt phẳng đó.",
    "A plane containing two distinct points of a line contains the line.",
  ],
  [
    "Hai mặt phẳng phân biệt có một điểm chung thì có thêm một điểm chung khác.",
    "Distinct planes sharing a point share a second point.",
  ],
  ["Tồn tại bốn điểm không đồng phẳng.", "Four non-coplanar points exist."],
] as const;

export function SpaceReview({
  mode,
  f,
}: {
  mode: "mp" | "tuyến" | "giao" | "check" | "pyramid";
  f: ReturnType<typeof fourPoints>;
}) {
  const lang = useLang();
  const tr = (vi: string, en: string) => t(lang, vi, en);
  const focus =
    mode === "pyramid"
      ? [3, 5, 7]
      : mode === "mp"
        ? [3, 4]
        : mode === "giao"
          ? [1, 3, 5]
          : mode === "tuyến"
            ? [1, 3, 5, 6]
            : [1, 2, 7];
  return (
    <details className="tool-card">
      <summary>{tr("Căn cứ dựng hình và tiên đề không gian", "Construction logic and space axioms")}</summary>
      <p>
        {mode === "pyramid"
          ? tr(
              "C2 · Kiểm tra mặt đáy, thứ tự các đỉnh và chiều cao khác 0 trước khi tính thể tích.",
              "C2 · Check the base plane, boundary order and nonzero height before computing volume.",
            )
          : mode === "mp"
            ? tr(
                "C2 · Phân biệt dựng một mặt phẳng với xác định duy nhất nó. Ba điểm thẳng hàng nằm trên vô số mặt phẳng.",
                "C2 · Existence differs from uniqueness. Collinear points lie on infinitely many planes.",
              )
            : mode === "giao"
              ? tr(
                  "C6 · Với pháp tuyến n và hướng u, n·u ≠ 0 cho một giao điểm. Nếu bằng 0, thử một điểm của đường để phân biệt nằm trong và song song.",
                  "C6 · For normal n and direction u, n·u ≠ 0 gives one intersection. Otherwise test one point for containment or parallelism.",
                )
              : mode === "tuyến"
                ? tr(
                    "C4 · Khi hai mặt phẳng phân biệt có điểm chung, A6 và A1 cho đường chung theo A5. Điểm chung ngoài đường đó sẽ trái A3.",
                    "C4 · For distinct planes with a common point, A6, A1 and A5 give a shared line. A shared point off it would contradict A3.",
                  )
                : f?.relation === "skew"
                  ? tr(
                      "C10 · Hai đường chéo nhau. Ảnh chiếu cắt nhau không chứng minh giao điểm trong không gian.",
                      "C10 · Skew lines. Crossing projections cannot establish an intersection in space.",
                    )
                  : tr(
                      "C4 · Chỉ dùng định lý phẳng sau khi xác lập đồng phẳng. Hai đường cùng vuông góc với đường thứ ba có thể chéo nhau.",
                      "C4 · Establish coplanarity before using planar theorems. Lines perpendicular to a third line can be skew.",
                    )}
      </p>
      {f && (
        <p>
          {f.mixed !== 0
            ? tr("Bốn điểm đang chọn là một ví dụ cho A7.", "These four points witness A7.")
            : tr("Bốn điểm đồng phẳng. Điều này không phủ định A7.", "Coplanar points do not refute A7.")}
        </p>
      )}
      <ul>
        {axioms.map(
          ([vi, en], i) =>
            focus.includes(i + 1) && (
              <li key={i}>
                <b>A{i + 1}</b> · {tr(vi, en)}
              </li>
            ),
        )}
      </ul>
      <details>
        <summary>{tr("Các tiên đề khác", "Other axioms")}</summary>
        <ul>
          {axioms.map(
            ([vi, en], i) =>
              !focus.includes(i + 1) && (
                <li key={i}>
                  <b>A{i + 1}</b> · {tr(vi, en)}
                </li>
              ),
          )}
        </ul>
        <p>
          {tr(
            "Trong một mặt phẳng, qua điểm ngoài một đường có đúng một đường song song với đường ấy.",
            "In a plane, through a point off a line there is exactly one parallel to that line.",
          )}
        </p>
      </details>
    </details>
  );
}
