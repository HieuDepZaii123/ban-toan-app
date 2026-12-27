import {useState} from "react";
import {useLang} from "../ui/useLang.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";
import {makeBoardRequest, type BoardRequest} from "./boardRequest.ts";
import {classifyQuad, ptolemyEquality} from "./quadrilateral.ts";
import {checkBoardLean, type LeanKind, type LeanResult} from "./leanCheck.ts";

type State = {status: "idle"} | {status: "checking"} | LeanResult;

export function SpacePtolemy({path}: {path: (Named & {z:number})[]}) {
  return <Verification key={JSON.stringify(path)} request={{kind:"ptolemy",path,links:[]}}/>;
}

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
  const snapshotOnly = kind === "ptolemy" && !classifyQuad(path);
  const request = makeBoardRequest(kind, path, snapshotOnly ? [] : links, points);
  // A changed anchor invalidates even a pending result for the old drawing.
  return <Verification key={JSON.stringify(request)} request={request}/>;
}

function Verification({request: original}: {request: BoardRequest}) {
  const vi = useLang() === "vi";
  const t = (v: string, e: string) => (vi ? v : e);
  const [state, setState] = useState<State>({status: "idle"});
  const [coordinatesOnly, setCoordinatesOnly] = useState(false);
  const request = coordinatesOnly ? makeBoardRequest("ptolemy", original.path, []) : original;
  const [a,b,c,d] = request.path.map(p => p.name);
  const ptolemy = request.kind === "ptolemy";
  const equal = ptolemy && !request.links.length ? ptolemyEquality(request.path) : null;
  const formula = (sign: string) => `${a}${c}·${b}${d} ${sign} ${a}${b}·${c}${d} + ${a}${d}·${b}${c}`;

  async function verify() {
    setState({status: "checking"});
    setState(await checkBoardLean(request));
  }

  return (
    <div className="leanCheck">
      {ptolemy && (
        <>
          <strong>{formula("≤")}</strong>
          <p>{request.path[0]?.z !== undefined ? t(
            "Lean 4 đã chứng minh bất đẳng thức Ptolemy cho bốn điểm bất kỳ trong không gian, kể cả khi không đồng phẳng hoặc trùng nhau.",
            "Lean 4 has proved Ptolemy’s inequality for any four points in space, including noncoplanar or coincident points.",
          ) : t(
            "Lean 4 đã chứng minh bất đẳng thức Ptolemy cho bốn điểm bất kỳ, kể cả khi thẳng hàng hoặc trùng nhau.",
            "Lean 4 has proved Ptolemy’s inequality for any four points, including collinear or coincident points.",
          )}</p>
          {original.links.length > 0 && <label>
            <input type="checkbox" checked={coordinatesOnly} disabled={state.status === "checking"}
              onChange={e => {
                setState({status:"idle"});
                setCoordinatesOnly(e.target.checked);
              }}/>
            {t("Chỉ xét tọa độ hiện tại", "Check current coordinates only")}
          </label>}
          {equal !== null && <p>{t("Tại tọa độ đã lưu, ", "At the stored coordinates, ")}
            <strong>{formula(equal ? "=" : "<")}</strong>
          </p>}
          {coordinatesOnly && <p>{t(
            "Việc làm tròn tọa độ có thể làm mất dấu bằng dù cách dựng bảo đảm đẳng thức.",
            "Rounding coordinates can break exact equality even when the construction guarantees it.",
          )}</p>}
          <p>{request.links.length ? t(
            "Với thứ tự lồi này, dấu bằng xảy ra khi và chỉ khi bốn điểm cùng nằm trên một đường tròn. Lean sẽ kiểm tra điều đó từ cách dựng.",
            "In this convex order, equality holds exactly when the points are concyclic. Lean will check concyclicity from the construction.",
          ) : t(
            "Lean sẽ kiểm tra dấu bằng theo đúng thứ tự và tọa độ hiện tại.",
            "Lean will check equality in the selected order at the current coordinates.",
          )}</p>
        </>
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
          {ptolemy && state.scope === "construction" ? t(
            "Lean 4 đã chứng minh bốn điểm đồng viên từ cách dựng. Đẳng thức Ptolemy đúng khi giữ thứ tự lồi này.",
            "Lean 4 proved concyclicity from the construction. Ptolemy’s equality holds while this convex order is preserved.",
          ) : ptolemy ? t(
            "Lean 4 xác nhận dấu bằng tại bộ tọa độ hiện tại.",
            "Lean 4 verified equality at the current coordinates.",
          ) : state.scope === "construction"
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
          {ptolemy && state.scope === "snapshot" ? t(
            "Lean 4 không xác nhận dấu bằng tại tọa độ hiện tại. Bất đẳng thức vẫn đúng.",
            "Lean 4 did not verify equality at the current coordinates. The inequality still holds.",
          ) : ptolemy ? t(
            "Lean 4 chưa chứng minh được dấu bằng từ cách dựng. Bất đẳng thức vẫn đúng.",
            "Lean 4 could not prove equality from the construction. The inequality still holds.",
          ) : state.scope === "construction"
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
