import {useState} from "react";
import {useLang} from "../ui/useLang.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";
import {checkBoardLean, type LeanKind, type LeanResult} from "./leanCheck.ts";

type State = {status: "idle"} | {status: "checking"} | LeanResult;

export function LeanFigureCheck({
  kind,
  path,
  links,
}: {
  kind: LeanKind;
  path: Named[];
  links: FigureLink[];
}) {
  const vi = useLang() === "vi";
  const t = (v: string, e: string) => (vi ? v : e);
  const [state, setState] = useState<State>({status: "idle"});

  async function verify() {
    setState({status: "checking"});
    setState(await checkBoardLean(kind, path, links));
  }

  return (
    <div className="leanCheck">
      <button type="button" onClick={verify} disabled={state.status === "checking"}>
        {t("Kiểm chứng bằng Lean 4", "Verify with Lean 4")}
      </button>
      {state.status === "checking" && (
        <p role="status">{t("Lean 4 đang kiểm tra…", "Lean 4 is checking…")}</p>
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
      {state.status === "unavailable" && (
        <p role="status" className="leanResult">
          {t(
            "Chưa gọi được Lean 4. Máy chủ kiểm chứng chỉ chạy khi phát triển cục bộ.",
            "Lean 4 is unavailable. Verification runs only on the local development server.",
          )}
        </p>
      )}
    </div>
  );
}
