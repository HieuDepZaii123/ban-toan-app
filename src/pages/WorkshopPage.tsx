import { Activity, useEffect, useState } from "react";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { PlaneShop } from "../workshop/PlaneShop.tsx";
import { SolidBench } from "../workshop/SolidBench.tsx";
import { SolidConstruct } from "../workshop/SolidConstruct.tsx";

export function WorkshopPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Xưởng hình · Bàn Toán", "Workshop · Bàn Toán");
  }, [lang]);
  const [tab, setTab] = useState<"phang" | "khoi">("phang");
  return (
    <PageFrame
      kicker={t(lang, "Xưởng hình", "Workshop")}
      title={t(lang, "Dựng hình và khối", "Draw plane figures and solids")}
      lead={t(lang, "Dùng compa dựng đường tròn, nối đoạn, lấy trung điểm, hạ vuông góc, dựng song song và tìm giao điểm. Sang bảng Khối để xoay hình, dựng mặt phẳng, giao tuyến và giao điểm của đường với mặt phẳng.", "Draw circles, segments, midpoints, perpendiculars, parallels and intersections on the plane. Open Solids to rotate figures, define planes and find intersection lines or points.")}
    >
      <div className="read-switch" role="tablist" aria-label={t(lang, "Mặt phẳng hoặc khối", "Plane or solid")}>
        <button type="button" role="tab" aria-selected={tab === "phang"} onClick={() => setTab("phang")}>{t(lang, "Mặt phẳng", "Plane")}</button>
        <button type="button" role="tab" aria-selected={tab === "khoi"} onClick={() => setTab("khoi")}>{t(lang, "Khối", "Solids")}</button>
      </div>
      <Activity mode={tab === "phang" ? "visible" : "hidden"}><div><PlaneShop /></div></Activity>
      <Activity mode={tab === "khoi" ? "visible" : "hidden"}><div><SolidBench /><SolidConstruct /></div></Activity>
    </PageFrame>
  );
}
