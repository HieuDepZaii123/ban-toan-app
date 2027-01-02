import { lazy, Suspense, useEffect, useState } from "react";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import "../workshop/navigation.css";
import { WorkshopNav } from "../workshop/WorkshopNav.tsx";
import "../workshop/studio.css";
import { BoardContext, TriangleLesson, type Triangle } from "../workshop/TriangleBridge.tsx";
import { StudyDesk, StudySurface } from "../workshop/FigureStudy.tsx";

const PlaneShop = lazy(() => import("../workshop/PlaneShop.tsx").then(m => ({ default: m.PlaneShop })));
const ProofBoard = lazy(() => import("../workshop/ProofBoard.tsx").then(m => ({ default: m.ProofBoard })));
const CustomSolid = lazy(() => import("../workshop/CustomSolid.tsx"));
const SolidBench = lazy(() => import("../workshop/SolidBench.tsx").then(m => ({ default: m.SolidBench })));
const Theorems = lazy(() => import("../workshop/Theorems.tsx").then(m => ({ default: m.Theorems })));
const Centers = lazy(() => import("../workshop/Centers.tsx").then(m => ({ default: m.Centers })));
const RoundLab = lazy(() => import("../workshop/RoundLab.tsx").then(m => ({ default: m.RoundLab })));
const Studio = lazy(() => import("../workshop/Studio.tsx").then(m => ({ default: m.Studio })));
const CircleTask = lazy(() => import("../workshop/CircleTask.tsx").then(m => ({ default: m.CircleTask })));
const SpaceView = lazy(() => import("../workshop/SpaceView.tsx").then(m => ({ default: m.SpaceView })));
const CubeLab = lazy(() => import("../workshop/CubeLab.tsx").then(m => ({ default: m.CubeLab })));
const Composite = lazy(() => import("../workshop/Composite.tsx").then(m => ({ default: m.Composite })));
const SolidConstruct = lazy(() => import("../workshop/SolidConstruct.tsx").then(m => ({ default: m.SolidConstruct })));
const SymmetryStudio = lazy(() => import("../workshop/SymmetryStudio.tsx").then(m => ({ default: m.SymmetryStudio })));
const TriangleSolver = lazy(() => import("../workshop/TriangleSolver.tsx").then(m => ({ default: m.TriangleSolver })));
const CircleSolver = lazy(() => import("../workshop/CircleSolver.tsx").then(m => ({ default: m.CircleSolver })));
const RightTriangle = lazy(() => import("../workshop/RightTriangle.tsx").then(m => ({ default: m.RightTriangle })));
const Thales = lazy(() => import("../workshop/Thales.tsx").then(m => ({ default: m.Thales })));
const RegularPolygon = lazy(() => import("../workshop/RegularPolygon.tsx").then(m => ({ default: m.RegularPolygon })));
const CircleAngles = lazy(() => import("../workshop/CircleAngles.tsx").then(m => ({ default: m.CircleAngles })));
const QuadSolver = lazy(() => import("../workshop/QuadSolver.tsx").then(m => ({ default: m.QuadSolver })));
const CoordSolver = lazy(() => import("../workshop/CoordSolver.tsx").then(m => ({ default: m.CoordSolver })));
const SolidSolver = lazy(() => import("../workshop/SolidSolver.tsx").then(m => ({ default: m.SolidSolver })));
const RoundSolver = lazy(() => import("../workshop/RoundSolver.tsx").then(m => ({ default: m.RoundSolver })));
const ProblemMap = lazy(() => import("../workshop/ProblemMap.tsx").then(m => ({ default: m.ProblemMap })));
const VectorTool = lazy(() => import("../workshop/VectorTool.tsx").then(m => ({ default: m.VectorTool })));
const ProblemFigure = lazy(() => import("../workshop/ProblemFigure.tsx").then(m => ({ default: m.ProblemFigure })));
const IntegralArea = lazy(() => import("../workshop/IntegralArea.tsx").then(m => ({ default: m.IntegralArea })));
const PlaneEquations = lazy(() => import("../workshop/PlaneEquations.tsx").then(m => ({ default: m.PlaneEquations })));
const SpaceEquations = lazy(() => import("../workshop/SpaceEquations.tsx").then(m => ({ default: m.SpaceEquations })));
const OxyzSolver = lazy(() => import("../workshop/OxyzSolver.tsx").then(m => ({ default: m.OxyzSolver })));
const Challenges = lazy(() => import("../workshop/Challenges.tsx").then(m => ({ default: m.Challenges })));

const Locus = lazy(() => import("../workshop/Locus.tsx"));
const SurfaceRoute = lazy(() => import("../workshop/SurfaceRoute.tsx"));
const OrderLab = lazy(() => import("../workshop/OrderLab.tsx"));
const SurveyLab = lazy(() => import("../workshop/SurveyLab.tsx"));

const areas = [
  {
    id: "dung-hinh",
    icon: "M12 2v2m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm1 2L4 22M14 9l6 13M4 13q8 8 16 0",
    label: ["Dựng hình", "Construct"],
    tools: [
      { label: ["Mặt phẳng 2D", "Plane"], id: "mat-phang", View: PlaneShop },
      { label: ["Dựng và chứng minh", "Build and prove"], id: "chung-minh", View: ProofBoard },
      { label: ["Hình phức hợp", "Composite figure"], id: "phuc-hop", View: Composite },
      { label: ["Quỹ tích", "Loci"], id: "quy-tich", View: Locus },
      { label: ["Ghép phép biến hình", "Compose transformations"], id: "bien-hinh", View: OrderLab },
      { label: ["Không gian 3D", "Space"], id: "khong-gian", View: SolidConstruct },
    ],
  },
  {
    id: "khoi",
    icon: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10",
    label: ["Khảo sát khối", "Solids"],
    tools: [
      { label: ["Nhìn hình không gian", "See space geometry"], id: "nhin-3d", View: SpaceView },
      { label: ["Khối, mặt cắt và chứng minh", "Solids, sections and proofs"], id: "khoi-chung-minh", View: CustomSolid },
      {
        label: ["Kích thước và thể tích", "Dimensions and volume"],
        id: "kich-thuoc", View: SolidBench,
      },
      {
        label: ["Cắt và khai triển đa diện", "Slice and unfold polyhedra"],
        id: "da-dien", View: Studio,
      },
      { label: ["Khối tròn xoay", "Round solids"], id: "tron-xoay", View: RoundLab },
      { label: ["Đường đi trên hộp", "Paths on a box"], id: "duong-di", View: SurfaceRoute },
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
      { label: ["Bản đồ dạng bài", "Problem map"], id: "dang-bai", View: ProblemMap },
      { label: ["Từ đề bài: vẽ và chứng minh", "From a problem: draw and prove"], id: "de-bai", View: ProblemFigure },
      { label: ["Giải tam giác", "Solve a triangle"], id: "giai-tam-giac", View: TriangleSolver },
      { label: ["Tam giác vuông", "Right triangles"], id: "tam-giac-vuong", View: RightTriangle },
      { label: ["Ta-lét và đồng dạng", "Thales and similarity"], id: "ta-let", View: Thales },
      { label: ["Dây cung và hình quạt", "Chords and sectors"], id: "day-cung", View: CircleSolver },
      { label: ["Góc với đường tròn", "Angles and circles"], id: "goc-duong-tron", View: CircleAngles },
      { label: ["Tứ giác đặc biệt", "Special quadrilaterals"], id: "tu-giac", View: QuadSolver },
      { label: ["Đa giác đều", "Regular polygons"], id: "da-giac-deu", View: RegularPolygon },
      { label: ["Vectơ", "Vectors"], id: "vecto", View: VectorTool },
      { label: ["Tọa độ Oxy", "Coordinates"], id: "toa-do", View: CoordSolver },
      { label: ["Phương trình Oxy", "Equations in the plane"], id: "phuong-trinh-oxy", View: PlaneEquations },
      { label: ["Tọa độ Oxyz", "Coordinates in space"], id: "oxyz", View: OxyzSolver },
      { label: ["Phương trình Oxyz", "Equations in space"], id: "phuong-trinh-oxyz", View: SpaceEquations },
      { label: ["Hình chóp, lăng trụ", "Pyramids and prisms"], id: "chop-lang-tru", View: SolidSolver },
      { label: ["Nón, trụ, cầu", "Cones, cylinders, spheres"], id: "non-tru-cau", View: RoundSolver },
      { label: ["Tích phân: diện tích, thể tích", "Integrals: area, volume"], id: "tich-phan", View: IntegralArea },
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
  {
    id: "thuc-dia",
    icon: "M2 19H22M4 19L12 5L20 19M12 5V19M8 10H16M2 4H6V8",
    label: ["Thực địa", "Fieldwork"],
    tools: [{ label: ["Trạm đo", "Survey station"], id: "tram-do", View: SurveyLab }],
  },
] as const;

const catalog = areas.flatMap((group,i) => group.tools.map(({id,label},j) => ({
  id,label,group:group.label,i,j,
  icon:id==="quy-tich"?"M2 12a10 6 0 1 0 20 0 10 6 0 1 0-20 0 M6 11v2 M18 11v2":
    id==="duong-di"?"M2 6l10-4 10 4v12l-10 4-10-4zM2 6l10 4 10-4M12 10v12M2 18l10-3 10-9":
    id==="bien-hinh"?"M3 20V9l9 11zM12 4h9v11zM3 5h5m-2-2 2 2-2 2":group.icon
})));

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
  const activeId = current.tools[active]!.id;
  return (
    <PageFrame
      kicker={null}
      title={t(lang, "Xưởng hình", "Workshop")}
    >
      <WorkshopNav tools={catalog} id={activeId} lang={lang} select={target=>{
        const tool=catalog.find(entry=>entry.id===target);
        if(tool) select(tool.i,tool.j);
      }}/>
      <div id="wbActive" tabIndex={-1} role="region" aria-label={current.tools[active]!.label[lang==="vi"?0:1]}>
      <StudyDesk>
      <BoardContext.Provider value={{triangle,publish}}>
      {areas.map((item, i) =>
        item.tools.map(({ View, id }, j) => (area === i && active === j) || visited.has(id) ? (
          <StudySurface key={id} id={id} visible={area === i && active === j}>
              {(item.id === "dinh-ly" || (item.id === "bai-tap" && id !== "thu-thach" && id !== "dang-bai")) && <TriangleLesson />}
              <Suspense fallback={<p role="status">{t(lang, "Đang mở công cụ…", "Opening tool…")}</p>}>
                <View lang={lang} />
              </Suspense>
          </StudySurface>
        ) : null),
      )}
      </BoardContext.Provider>
      </StudyDesk>
      </div>
    </PageFrame>
  );
}
