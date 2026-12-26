import {useState} from "react";
import {useLang} from "../ui/useLang.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";
import {makeBoardRequest, type BoardRequest} from "./boardRequest.ts";
import {checkBoardLean, type LeanKind, type LeanResult} from "./leanCheck.ts";

type State = {status: "idle"} | {status: "checking"} | LeanResult;

export function LeanFigureCheck({
  kind,
  path,
  links,
  points,
}: {
  kind: LeanKind;
  path: Named[];
  links: FigureLink[];
  points?: Named[];
}) {
  // Ptolemy requires convex order, which only the coordinate verifier checks.
  const request = makeBoardRequest(kind, path, kind === "ptolemy" ? [] : links, points);
  // A changed anchor invalidates even a pending result for the old drawing.
  return <Verification key={JSON.stringify(request)} request={request}/>;
}

function Verification({request}: {request: BoardRequest}) {
  const vi = useLang() === "vi";
  const t = (v: string, e: string) => (vi ? v : e);
  const [state, setState] = useState<State>({status: "idle"});

  async function verify() {
    setState({status: "checking"});
    setState(await checkBoardLean(request));
  }

  return (
    <div className="leanCheck">
      {request.kind === "ptolemy" && (
        <p>{t(
          "Với Ptolemy, Lean chỉ kiểm tra tọa độ hiện tại. Hãy chọn bốn đỉnh theo thứ tự quanh tứ giác lồi.",
          "For Ptolemy, Lean checks only the current coordinates. Select the four vertices in order around the convex quadrilateral.",
        )}</p>
      )}
      <button type="button" onClick={verify} disabled={state.status === "checking"}>
        {t("Kiểm chứng bằng Lean 4", "Verify with Lean 4")}
      </button>
      {state.status === "checking" && (
        <p role="status">{t("Đang kiểm tra…", "Checking…")}</p>
      )}
      {state.status === "catalog" && (
        <p role="status" className="leanResult proved">
          {t(
            "Giả thiết và kết luận khớp với một chứng minh mà Lean 4 đã kiểm chứng trước đó.",
            "The hypotheses and conclusion match a proof previously verified by Lean 4.",
          )}
        </p>
      )}
      {state.status === "verified" && (
        <p role="status" className="leanResult proved">
          {state.scope === "construction"
            ? t(
                "Lean 4 đã chứng minh từ các giả thiết dựng hình.",
                "Lean 4 proved this from the construction hypotheses.",
              )
            : t(
                "Lean 4 xác nhận đúng tại bộ tọa độ hiện tại. Đây là kiểm tra số chính xác, không phải chứng minh tổng quát.",
                "Lean 4 verified this at the current coordinates. This is an exact numerical check, not a general proof.",
              )}
        </p>
      )}
      {state.status === "rejected" && (
        <p role="status" className="leanResult different">
          {state.scope === "construction"
            ? t(
                "Lean 4 chưa chấp nhận kết luận này từ các giả thiết dựng hình.",
                "Lean 4 did not accept this conclusion from the construction hypotheses.",
              )
            : t(
                "Lean 4 không xác nhận được kết luận tại bộ tọa độ hiện tại.",
                "Lean 4 did not verify this conclusion at the current coordinates.",
              )}
        </p>
      )}
      {state.status === "invalid" && (
        <p role="status">{t("Kiểm tra lại các điểm đã chọn và điều kiện dựng hình.", "Check the selected points and construction conditions.")}</p>
      )}
      {state.status === "busy" && (
        <p role="status">{t("Lean 4 đang bận. Hãy thử lại sau vài giây.", "Lean 4 is busy. Try again in a few seconds.")}</p>
      )}
      {state.status === "unavailable" && (
        <p role="status" className="leanResult">
          {t(
            "Chưa có kết quả từ Lean 4 cho hình này. Hãy thử lại sau.",
            "No Lean 4 result is available for this figure. Try again later.",
          )}
        </p>
      )}
    </div>
  );
}
