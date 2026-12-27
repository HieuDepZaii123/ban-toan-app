import {useState} from "react";
import type {BoardRequest} from "./boardRequest.ts";
import type {compareCertificate} from "./offlineLean.ts";
import {useLang} from "../ui/useLang.ts";

type Result = ReturnType<typeof compareCertificate> | "checking" | "missing" | "invalid";

export function OfflineProof({request}:{request:BoardRequest}) {
  const vi = useLang()==="vi";
  const t = (v:string,e:string)=>vi?v:e;
  const [result,setResult] = useState<Result>();
  async function compare(){
    setResult("checking");
    try {
      const {compareCertificate} = await import("./offlineLean.ts");
      try { setResult(compareCertificate(request)); }
      catch { setResult("invalid"); }
    } catch { setResult("missing"); }
  }
  return <>
    <button type="button" onClick={compare} disabled={result==="checking"}>
      {t("Đối chiếu ngoại tuyến","Compare offline")}
    </button>
    {result && <div role="status" className={"leanResult"+(typeof result==="object" && result.matched?" proved":"")}>
      {result==="checking" ? t("Đang đối chiếu…","Comparing…")
        : result==="missing" ? t("Chưa tải được thư viện. Hãy mở lại khi có mạng.","Library unavailable. Reopen when online.")
        : result==="invalid" ? t("Kiểm tra liên kết, điểm trùng hoặc độ phức tạp của hình.","Check dependencies, coincident points and construction size.")
        : <>
          {result.matched
            ? t("Khớp chứng minh Lean 4 đã kiểm tra sẵn, với cùng giả thiết và kết luận. Lần này chỉ đối chiếu trên thiết bị.",
                "Matches a previously checked Lean 4 proof with the same hypotheses and conclusion. Compared on this device only.")
            : result.scope==="snapshot"
              ? t("Chỉ tạo được mệnh đề cho tọa độ hiện tại. Chưa chạy Lean.","Only a coordinate statement is available. Lean has not run.")
              : t("Thư viện chưa có chứng minh khớp. Hãy dùng kiểm chứng trực tiếp.","No matching proof in the library. Try live verification.")}
          <div><a download={"BanToan-"+request.kind+".lean"}
            href={"data:text/plain;charset=utf-8,"+encodeURIComponent(result.source)}>
            {t("Tải mã Lean của hình này","Download this figure’s Lean source")}</a></div>
        </>}
    </div>}
  </>;
}
