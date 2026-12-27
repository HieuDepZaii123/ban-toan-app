import { lazy, Suspense, useEffect, useState } from "react";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import "../workshop/navigation.css";
import "../workshop/studio.css";
import { BoardContext, TriangleLesson, type Triangle } from "../workshop/TriangleBridge.tsx";
import { StudyDesk, StudySurface } from "../workshop/FigureStudy.tsx";

const PlaneShop = lazy(() => import("../workshop/PlaneShop.tsx").then(m => ({ default: m.PlaneShop })));
const SolidBench = lazy(() => import("../workshop/SolidBench.tsx").then(m => ({ default: m.SolidBench })));
const Theorems = lazy(() => import("../workshop/Theorems.tsx").then(m => ({ default: m.Theorems })));
const Centers = lazy(() => import("../workshop/Centers.tsx").then(m => ({ default: m.Centers })));
const RoundLab = lazy(() => import("../workshop/RoundLab.tsx").then(m => ({ default: m.RoundLab })));
const Studio = lazy(() => import("../workshop/Studio.tsx").then(m => ({ default: m.Studio })));
const CircleTask = lazy(() => import("../workshop/CircleTask.tsx").then(m => ({ default: m.CircleTask })));
const CubeLab = lazy(() => import("../workshop/CubeLab.tsx").then(m => ({ default: m.CubeLab })));
const Composite = lazy(() => import("../workshop/Composite.tsx").then(m => ({ default: m.Composite })));
const SolidConstruct = lazy(() => import("../workshop/SolidConstruct.tsx").then(m => ({ default: m.SolidConstruct })));
const SymmetryStudio = lazy(() => import("../workshop/SymmetryStudio.tsx").then(m => ({ default: m.SymmetryStudio })));
const TriangleSolver = lazy(() => import("../workshop/TriangleSolver.tsx").then(m => ({ default: m.TriangleSolver })));
const CircleSolver = lazy(() => import("../workshop/CircleSolver.tsx").then(m => ({ default: m.CircleSolver })));
const QuadSolver = lazy(() => import("../workshop/QuadSolver.tsx").then(m => ({ default: m.QuadSolver })));
const CoordSolver = lazy(() => import("../workshop/CoordSolver.tsx").then(m => ({ default: m.CoordSolver })));
const OxyzSolver = lazy(() => import("../workshop/OxyzSolver.tsx").then(m => ({ default: m.OxyzSolver })));
const Challenges = lazy(() => import("../workshop/Challenges.tsx").then(m => ({ default: m.Challenges })));

const areas = [
  {
    id: "dung-hinh",
    icon: "M12 2v2m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm1 2L4 22M14 9l6 13M4 13q8 8 16 0",
    label: ["Dựng hình", "Construct"],
    tools: [
      { label: ["Mặt phẳng 2D", "Plane"], id: "mat-phang", View: PlaneShop },
      { label: ["Hình phức hợp", "Composite figure"], id: "phuc-hop", View: Composite },
      { label: ["Không gian 3D", "Space"], id: "khong-gian", View: SolidConstruct },
    ],
  },
  {
    id: "khoi",
    icon: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10",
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
    icon: "M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15M6 9l3 1M6 13l3 1",
    label: ["Định lý", "Theorems"],
    tools: [{ label: ["Định lý", "Theorems"], id: "dinh-ly", View: Theorems }],
  },
  {
    id: "bai-tap",
    icon: "M4 8V4h12v4M4 8v13h13v-3M9 16l1-4L20 2l3 3L13 15ZM17 5l3 3",
    label: ["Bài tập", "Practice"],
    tools: [
      { label: ["Giải tam giác", "Solve a triangle"], id: "giai-tam-giac", View: TriangleSolver },
      { label: ["Dây cung và hình quạt", "Chords and sectors"], id: "day-cung", View: CircleSolver },
      { label: ["Tứ giác đặc biệt", "Special quadrilaterals"], id: "tu-giac", View: QuadSolver },
      { label: ["Tọa độ Oxy", "Coordinates"], id: "toa-do", View: CoordSolver },
      { label: ["Tọa độ Oxyz", "Coordinates in space"], id: "oxyz", View: OxyzSolver },
      { label: ["Đường tròn ngoại tiếp", "Circumcircle"], id: "ngoai-tiep", View: CircleTask },
      { label: ["Các tâm tam giác", "Triangle centers"], id: "tam-giac", View: Centers },
      { label: ["Thử thách thước và compa", "Ruler and compass"], id: "thu-thach", View: Challenges },
    ],
  },
  {
    id: "sang-tao",
    icon: "M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4",
    label: ["Sáng tạo", "Create"],
    tools: [{ label: ["Hoa văn đối xứng", "Symmetry patterns"], id: "hoa-van", View: SymmetryStudio }],
  },
] as const;

export function WorkshopPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Xưởng hình · Bàn Toán", "Workshop · Bàn Toán");
  }, [lang]);
  const { path, search, go } = useRoute();
  const params = new URLSearchParams(search);
  const id = params.get("cong-cu");
  const requested = id === "non" ? "tron-xoay" : id;
  const match = areas.findIndex(item => item.tools.some(tool => tool.id === requested));
  const area = match >= 0 ? match : Math.max(0, areas.findIndex(item => item.id === params.get("khu")));
  const active = Math.max(0, areas[area]!.tools.findIndex(tool => tool.id === requested));
  const [visited, setVisited] = useState(() => new Set([areas[area]!.tools[active]!.id]));
  function select(i: number, j: number) {
    const item = areas[i]!, tool = item.tools[j]!;
    setVisited(old => new Set([...old, areas[area]!.tools[active]!.id, tool.id]));
    const query = new URLSearchParams(search);
    if (area !== i || active !== j) query.delete("hinh");
    query.set("khu", item.id);
    query.set("cong-cu", tool.id);
    go(path + "?" + query.toString(), "replace");
  }
  const current = areas[area]!;
  const [triangle,publish] = useState<Triangle>(null);
  const label = ([vi, en]: readonly [string, string]) => t(lang, vi, en);
  return (
    <PageFrame
      kicker={null}
      title={t(lang, "Xưởng hình", "Workshop")}
    >
      <div className="workshopNav">
        <div className="read-switch workshopTools" role="group" aria-label={t(lang, "Công cụ Xưởng hình", "Workshop tools")}>
          {areas.map((item, i) => item.tools.map((tool, j) => (
            <button
              type="button"
              key={tool.id}
              aria-pressed={area === i && active === j}
              onClick={() => select(i, j)}
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
              {label(tool.label)}
            </button>
          )))}
        </div>
        <select
          aria-label={t(lang, "Chọn công cụ", "Choose tool")}
          value={current.tools[active]!.id}
          onChange={event => {
            const id = event.currentTarget.value;
            const i = areas.findIndex(item => item.tools.some(tool => tool.id === id));
            if (i >= 0) select(i, areas[i]!.tools.findIndex(tool => tool.id === id));
          }}
        >
          {areas.map(item => item.tools.map(tool => (
            <option key={tool.id} value={tool.id}>{label(tool.label)}</option>
          )))}
        </select>
      </div>
      <StudyDesk>
      <BoardContext.Provider value={{triangle,publish}}>
      {areas.map((item, i) =>
        item.tools.map(({ View, id }, j) => (area === i && active === j) || visited.has(id) ? (
          <StudySurface key={id} id={id} visible={area === i && active === j}>
              {(item.id === "dinh-ly" || (item.id === "bai-tap" && id !== "thu-thach")) && <TriangleLesson />}
              <Suspense fallback={<p role="status">{t(lang, "Đang mở công cụ…", "Opening tool…")}</p>}>
                <View />
              </Suspense>
          </StudySurface>
        ) : null),
      )}
      </BoardContext.Provider>
      </StudyDesk>
    </PageFrame>
  );
}
