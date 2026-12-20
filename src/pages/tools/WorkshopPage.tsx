import { Activity, lazy, Suspense, useEffect, useState } from "react";
import { t } from "../../lib/text.ts";
import { PageFrame } from "../../ui/PageFrame.tsx";
import { useRoute } from "../../lib/useRoute.ts";
import { useLang } from "../../ui/useLang.ts";
import "../../workshop/navigation.css";
import "../../workshop/studio.css";

const PlaneShop = lazy(() => import("../../workshop/PlaneShop.tsx").then(m => ({ default: m.PlaneShop })));
const SolidBench = lazy(() => import("../../workshop/SolidBench.tsx").then(m => ({ default: m.SolidBench })));
const Theorems = lazy(() => import("../../workshop/Theorems.tsx").then(m => ({ default: m.Theorems })));
const Centers = lazy(() => import("../../workshop/Centers.tsx").then(m => ({ default: m.Centers })));
const RoundLab = lazy(() => import("../../workshop/RoundLab.tsx").then(m => ({ default: m.RoundLab })));
const Studio = lazy(() => import("../../workshop/Studio.tsx").then(m => ({ default: m.Studio })));
const CircleTask = lazy(() => import("../../workshop/CircleTask.tsx").then(m => ({ default: m.CircleTask })));
const CubeLab = lazy(() => import("../../workshop/CubeLab.tsx").then(m => ({ default: m.CubeLab })));
const Composite = lazy(() => import("../../workshop/Composite.tsx").then(m => ({ default: m.Composite })));
const SolidConstruct = lazy(() => import("../../workshop/SolidConstruct.tsx").then(m => ({ default: m.SolidConstruct })));

const areas = [
  {
    id: "dung-hinh",
    label: ["Dựng hình", "Construct"],
    tools: [
      { label: ["Mặt phẳng 2D", "Plane"], id: "mat-phang", View: PlaneShop },
      { label: ["Hình phức hợp", "Composite figure"], id: "phuc-hop", View: Composite },
      { label: ["Không gian 3D", "Space"], id: "khong-gian", View: SolidConstruct },
    ],
  },
  {
    id: "khoi",
    label: ["Khảo sát khối", "Solids"],
    tools: [
      {
        label: ["Kích thước và thể tích", "Dimensions and volume"],
        id: "kich-thuoc", View: SolidBench,
      },
      {
        label: ["Cắt và khai triển đa diện", "Slice and unfold polyhedra"],
        id: "da-dien", View: Studio,
      },
      { label: ["Khối tròn xoay", "Round solids"], id: "tron-xoay", View: RoundLab },
      { label: ["Khám phá lập phương", "Cube lab"], id: "lap-phuong", View: CubeLab },
    ],
  },
  {
    id: "dinh-ly",
    label: ["Định lý", "Theorems"],
    tools: [{ label: ["Định lý", "Theorems"], id: "dinh-ly", View: Theorems }],
  },
  {
    id: "bai-tap",
    label: ["Bài tập", "Practice"],
    tools: [
      { label: ["Đường tròn ngoại tiếp", "Circumcircle"], id: "ngoai-tiep", View: CircleTask },
      { label: ["Các tâm tam giác", "Triangle centers"], id: "tam-giac", View: Centers },
    ],
  },
] as const;

export function WorkshopPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Xưởng hình · Bàn Toán", "Workshop · Bàn Toán");
  }, [lang]);
  const { path, search, go } = useRoute();
  const params = new URLSearchParams(search);
  const area = Math.max(0, areas.findIndex(item => item.id === params.get("khu")));
  const id = params.get("cong-cu");
  const requested = id === "non" ? "tron-xoay" : id;
  const active = Math.max(0, areas[area]!.tools.findIndex(tool => tool.id === requested));
  const [choices, setChoices] = useState(() => areas.map((_, i) => i === area ? active : 0));
  const [visited, setVisited] = useState(() => new Set([areas[area]!.tools[active]!.id]));
  function select(i: number, j: number) {
    const item = areas[i]!, tool = item.tools[j]!;
    setChoices(old => old.map((choice, index) => index === i ? j : index === area ? active : choice));
    setVisited(old => new Set([...old, areas[area]!.tools[active]!.id, tool.id]));
    const query = new URLSearchParams(search);
    if (area !== i || active !== j) query.delete("hinh");
    query.set("khu", item.id);
    query.set("cong-cu", tool.id);
    go(path + "?" + query.toString(), "replace");
  }
  const current = areas[area]!;
  const label = ([vi, en]: readonly [string, string]) => t(lang, vi, en);
  return (
    <PageFrame
      kicker={t(lang, "Xưởng hình", "Workshop")}
      title={t(lang, "Dựng hình và khám phá", "Construct and explore")}
      lead={t(
        lang,
        "Chọn Dựng hình để bắt đầu từ điểm và đường, hoặc Khảo sát khối để đo, cắt và khai triển.",
        "Choose Construct to start with points and lines, or Solids to measure, slice and unfold.",
      )}
    >
      <div className="workshopNav">
        <div
          className="read-switch"
          role="group"
          aria-label={t(lang, "Khu vực", "Workshop area")}
        >
          {areas.map((item, i) => (
            <button
              type="button"
              key={item.label[1]}
              aria-pressed={area === i}
              onClick={() => select(i, area === i ? active : choices[i]!)}
            >
              {label(item.label)}
            </button>
          ))}
        </div>
        {current.tools.length > 1 && (
          <div
            className="read-switch workshopTools"
            role="group"
            aria-label={label(current.label)}
          >
            {current.tools.map((tool, i) => (
              <button
                type="button"
                key={tool.label[1]}
                aria-pressed={active === i}
                onClick={() => select(area, i)}
              >
                {label(tool.label)}
              </button>
            ))}
          </div>
        )}
      </div>
      {areas.map((item, i) =>
        item.tools.map(({ View, id }, j) => (area === i && active === j) || visited.has(id) ? (
          <Activity
            key={id}
            mode={area === i && active === j ? "visible" : "hidden"}
          >
            <div>
              <Suspense fallback={<p role="status">{t(lang, "Đang mở công cụ…", "Opening tool…")}</p>}>
                <View />
              </Suspense>
            </div>
          </Activity>
        ) : null),
      )}
    </PageFrame>
  );
}
