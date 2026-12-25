import type { FigureKind } from "../content/grades/types.ts";

const LABEL: Record<FigureKind, string> & Record<string, string> = {
  count: "Năm chấm tròn xếp thành một nhóm",
  segment: "Một đoạn thẳng có hai đầu mút",
  angle: "Một góc tạo bởi hai tia",
  triangle: "Một hình tam giác",
  rect: "Một hình chữ nhật",
  circle: "Một hình tròn",
  bar: "Ba cột cao dần",
  pie: "Biểu đồ quạt với một phần tư được tô",
  "percent-bar": "Một phần tư thanh biểu diễn một trăm phần trăm",
  "mixed-number": "Hai đơn vị và một phần ba đơn vị",
  "area-model": "Hình vuông chia thành a bình phương, hai ab và b bình phương",
  "number-line": "Trục số minh họa nghiệm x lớn hơn 3",
  "right-triangle": "Tam giác vuông ghi các cạnh đối, kề và huyền",
  "vector-plane": "Hai vectơ trên mặt phẳng tọa độ",
  "parallel-lines": "Hai đường thẳng song song và một đường vuông góc",
  clock: "Đồng hồ chỉ 3 giờ đúng",
  calendar: "Lịch tháng 3 có 31 ngày và đánh dấu ngày 10",
  ruler: "Thước từ 0 đến 100 xentimét",
  "multiplication-model": "Mô hình diện tích 23 nhân 4 bằng 80 cộng 12",
  "map-scale": "Tỉ lệ bản đồ 1 xentimét ứng với 1 kilômét",
  "motion-graph": "Đồ thị quãng đường theo thời gian của xe đi đều",
  proportion: "Đồ thị minh họa tỉ lệ thuận và tỉ lệ nghịch",
  "feasible-region": "Miền nghiệm có các đỉnh 0 0, 3 0, 3 1 và 0 4",
  "sine-curve": "Đồ thị hàm sin từ 0 đến 2 pi",
  "integral-area": "Diện tích tam giác dưới y bằng x trên đoạn từ 0 đến 2",
  "basic-shapes": "Hình tròn, hình vuông và hình tam giác",
  pythagorean: "Tam giác vuông có hai hình vuông dựng trên hai cạnh góc vuông",
  parabola: "Parabol có đỉnh, trục tọa độ và chiều mở lên",
  symmetry: "Đồ thị y bằng x bình đối xứng qua trục tung",
  cube: "Khối lập phương",
  prism: "Một hình lăng trụ",
  pyramid: "Hình chóp",
  sphere: "Cầu tròn",
  cylinder: "Hình trụ",
  cone: "Một hình nón",
  "trapezoid": "Hình thang",
  "cone-truncated": "Hình nón cụt",
  "pyramid-truncated": "Hình chóp cụt",
  "graph-quadratic": "Đồ thị hàm bậc hai",
  "graph-exponential": "Đồ thị hàm mũ",
  "graph-absolute": "Đồ thị hàm giá trị tuyệt đối",
  "word-problem": "Bài toán có lời văn",
  "proof-step": "Bước chứng minh",
  "inequality": "Bất đẳng thức",
  "sequence": "Dãy số",
  "logic": "Lập luận logic",
  "statistics": "Thống kê",
};

const LABEL_EN: Record<FigureKind, string> & Record<string, string> = {
  count: "Five dots grouped together",
  segment: "A line segment with two endpoints",
  angle: "An angle formed by two rays",
  triangle: "A triangle",
  rect: "A rectangle",
  circle: "A circle",
  bar: "Three bars of increasing height",
  pie: "A pie chart with one quarter shaded",
  "percent-bar": "One quarter of a bar representing one hundred percent",
  "mixed-number": "Two and one-third units",
  "area-model": "A square split into a squared, two ab, and b squared",
  "number-line": "A number line showing the solution x greater than 3",
  "right-triangle": "A right triangle labeled opposite, adjacent, and hypotenuse",
  "vector-plane": "Two vectors on a coordinate plane",
  "parallel-lines": "Two parallel lines and a perpendicular transversal",
  clock: "A clock showing exactly 3 o'clock",
  calendar: "A March calendar with 31 days and the 10th highlighted",
  ruler: "A ruler from 0 to 100 centimeters",
  "multiplication-model": "An area model showing 23 times 4 as 80 plus 12",
  "map-scale": "A map scale where 1 centimeter represents 1 kilometer",
  "motion-graph": "A distance-time graph for a vehicle moving at constant speed",
  proportion: "Graphs of direct and inverse proportion",
  "feasible-region": "A feasible region with vertices 0,0; 3,0; 3,1; and 0,4",
  "sine-curve": "The graph of the sine function from 0 to 2 pi",
  "integral-area": "The triangular area under y equals x from 0 to 2",
  "basic-shapes": "A circle, a square, and a triangle",
  pythagorean: "A right triangle with squares on its two legs",
  parabola: "An upward-opening parabola with its vertex and coordinate axes",
  symmetry: "The graph of y equals x squared, symmetric about the y-axis",
  cube: "A cube",
  prism: "A prism",
  pyramid: "A pyramid",
  sphere: "A sphere",
  cylinder: "A cylinder",
  cone: "A cone",
  "trapezoid": "A trapezoid",
  "cone-truncated": "Truncated cone",
  "pyramid-truncated": "Truncated pyramid",
  "graph-quadratic": "Quadratic graph",
  "graph-exponential": "Exponential graph",
  "graph-absolute": "Absolute value graph",
  "word-problem": "Word problem",
  "proof-step": "Proof step",
  "inequality": "Inequality",
  "sequence": "Sequence",
  "logic": "Logic",
  "statistics": "Statistics",
};

type Lang = "vi" | "en";

function pick(lang: Lang, vi: string, en: string): string {
  return lang === "en" ? en : vi;
}

export function GradeFigure({ kind, lang = "vi" }: { kind: FigureKind; lang?: Lang }) {
  return (
    <svg className="grade-figure" viewBox="0 0 160 88" role="img" aria-label={lang === "en" ? LABEL_EN[kind] : LABEL[kind]}>
      {kind === "count" ? <CountDots /> : null}
      {kind === "segment" ? <Segment /> : null}
      {kind === "angle" ? <AngleMark /> : null}
      {kind === "triangle" ? <Triangle /> : null}
      {kind === "rect" ? <Rect /> : null}
      {kind === "circle" ? <CircleMark /> : null}
      {kind === "bar" ? <Bars /> : null}
      {kind === "pie" ? <Pie lang={lang} /> : null}
      {kind === "percent-bar" ? <PercentBar /> : null}
      {kind === "mixed-number" ? <MixedNumber /> : null}
      {kind === "area-model" ? <AreaModel /> : null}
      {kind === "number-line" ? <NumberLineFigure /> : null}
      {kind === "right-triangle" ? <RightTriangle lang={lang} /> : null}
      {kind === "vector-plane" ? <VectorPlane /> : null}
      {kind === "parallel-lines" ? <ParallelLines lang={lang} /> : null}
      {kind === "clock" ? <Clock /> : null}
      {kind === "calendar" ? <Calendar lang={lang} /> : null}
      {kind === "ruler" ? <Ruler /> : null}
      {kind === "multiplication-model" ? <MultiplicationModel /> : null}
      {kind === "map-scale" ? <MapScale lang={lang} /> : null}
      {kind === "motion-graph" ? <MotionGraph /> : null}
      {kind === "proportion" ? <Proportion lang={lang} /> : null}
      {kind === "feasible-region" ? <FeasibleRegion /> : null}
      {kind === "sine-curve" ? <SineCurve /> : null}
      {kind === "integral-area" ? <IntegralArea /> : null}
      {kind === "basic-shapes" ? <BasicShapes lang={lang} /> : null}
      {kind === "pythagorean" ? <Pythagorean /> : null}
      {kind === "parabola" ? <Parabola /> : null}
      {kind === "symmetry" ? <Symmetry lang={lang} /> : null}
      {kind === "cube" ? <Cube /> : null}
      {kind === "prism" ? <Prism /> : null}
      {kind === "pyramid" ? <Pyramid /> : null}
      {kind === "sphere" ? <Sphere /> : null}
      {kind === "cylinder" ? <Cylinder /> : null}
      {kind === "cone" ? <Cone /> : null}
      {kind === "trapezoid" ? <Trapezoid /> : null}
    </svg>
  );
}

function CountDots() {
  const xs = [28, 52, 76, 100, 124];
  return (
    <>
      {xs.map((x) => <circle key={x} cx={x} cy={44} r={10} className="grade-ink" />)}
    </>
  );
}

function Segment() {
  return (
    <>
      <line x1="24" y1="44" x2="136" y2="44" className="grade-stroke" />
      <circle cx="24" cy="44" r="5" className="grade-ink" />
      <circle cx="136" cy="44" r="5" className="grade-ink" />
    </>
  );
}

function AngleMark() {
  return (
    <>
      <line x1="28" y1="68" x2="132" y2="68" className="grade-stroke" />
      <line x1="28" y1="68" x2="110" y2="22" className="grade-stroke" />
      <path d="M48 68 A20 20 0 0 0 42 52" className="grade-stroke" fill="none" />
    </>
  );
}

function Triangle() {
  return <polygon points="80,16 28,72 132,72" className="grade-stroke" fill="none" />;
}

function Rect() {
  return <rect x="36" y="18" width="88" height="52" className="grade-stroke" fill="none" />;
}

function CircleMark() {
  return <circle cx="80" cy="44" r="28" className="grade-stroke" fill="none" />;
}

function Bars() {
  return (
    <>
      <rect x="28" y="48" width="24" height="24" className="grade-ink" />
      <rect x="68" y="32" width="24" height="40" className="grade-ink" />
      <rect x="108" y="16" width="24" height="56" className="grade-ink" />
    </>
  );
}

function Pie({ lang }: { lang: Lang }) {
  return (
    <>
      <circle cx="54" cy="44" r="30" className="grade-stroke" fill="none" />
      <path d="M54 44 L54 14 A30 30 0 0 1 84 44 Z" className="grade-stroke" fill="var(--accent)" />
      <text x="100" y="40" fontSize="7" className="grade-ink">90° = 25%</text>
      <text x="100" y="55" fontSize="7" className="grade-ink">{pick(lang, "một phần tư", "one quarter")}</text>
    </>
  );
}

function PercentBar() {
  return (
    <>
      {[0, 1, 2, 3].map((part) => (
        <rect key={part} x={20 + part * 30} y="28" width="28" height="32" className="grade-stroke" fill={part === 0 ? "var(--accent)" : "none"} />
      ))}
      <text x="82" y="76" fontSize="7" className="grade-ink">25% = 1/4</text>
    </>
  );
}

function MixedNumber() {
  return (
    <>
      {[0, 1].map((unit) => <rect key={unit} x={16 + unit * 44} y="24" width="40" height="40" className="grade-stroke" fill="var(--accent)" />)}
      <rect x="108" y="24" width="36" height="40" className="grade-stroke" fill="none" />
      <path d="M120 24 V64 M132 24 V64" className="grade-stroke" />
      <rect x="108" y="24" width="12" height="40" fill="var(--accent)" />
      <text x="16" y="82" fontSize="7" className="grade-ink">2 + 1/3 = 2⅓</text>
    </>
  );
}

function AreaModel() {
  return (
    <>
      <rect x="48" y="12" width="64" height="64" className="grade-stroke" fill="var(--accent-soft)" />
      <rect x="88" y="12" width="24" height="40" fill="var(--accent)" />
      <rect x="48" y="52" width="40" height="24" fill="var(--accent)" />
      <path d="M88 12 V76 M48 52 H112" className="grade-stroke" />
      <text x="62" y="34" fontSize="8" className="grade-ink">a²</text>
      <text x="94" y="34" fontSize="8" className="grade-ink">ab</text>
      <text x="62" y="68" fontSize="8" className="grade-ink">ab</text>
      <text x="94" y="68" fontSize="8" className="grade-ink">b²</text>
    </>
  );
}

function NumberLineFigure() {
  return (
    <>
      <line x1="20" y1="42" x2="120" y2="42" className="grade-stroke" />
      <line x1="120" y1="42" x2="142" y2="42" className="grade-ink" />
      <path d="M142 42 L134 38 M142 42 L134 46" className="grade-ink" />
      {[0, 1, 2, 3, 4, 5].map((tick) => {
        const x = 20 + tick * 20;
        return (
          <g key={tick}>
            <line x1={x} y1="36" x2={x} y2="48" className="grade-stroke" />
            <text x={x - 3} y="64" fontSize="7" className="grade-ink">{tick - 2}</text>
          </g>
        );
      })}
      <circle cx="120" cy="42" r="5" className="grade-stroke" fill="var(--surface)" />
      <text x="50" y="18" fontSize="8" className="grade-ink">x &gt; 3</text>
    </>
  );
}

function RightTriangle({ lang }: { lang: Lang }) {
  return (
    <>
      <polygon points="28,72 132,72 132,16" className="grade-stroke" fill="var(--accent-soft)" />
      <path d="M122 72 V62 H132" className="grade-stroke" fill="none" />
      <path d="M38 72 A18 18 0 0 1 43 58" className="grade-stroke" fill="none" />
      <text x="136" y="46" fontSize="7" className="grade-ink">{pick(lang, "đối", "opp.")}</text>
      <text x="72" y="68" fontSize="7" className="grade-ink">{pick(lang, "kề", "adj.")}</text>
      <text x="76" y="32" fontSize="7" className="grade-ink">{pick(lang, "huyền", "hyp.")}</text>
    </>
  );
}

function VectorPlane() {
  return (
    <>
      <defs>
        <marker id="grade-vector-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" className="grade-ink" />
        </marker>
      </defs>
      <line x1="20" y1="50" x2="148" y2="50" className="grade-stroke" />
      <line x1="56" y1="80" x2="56" y2="8" className="grade-stroke" />
      <line x1="56" y1="50" x2="82" y2="18" className="grade-ink" markerEnd="url(#grade-vector-arrow)" />
      <line x1="56" y1="50" x2="134" y2="68" className="grade-stroke" markerEnd="url(#grade-vector-arrow)" />
      <text x="82" y="18" fontSize="8" className="grade-ink">u</text>
      <text x="132" y="82" fontSize="8" className="grade-ink">v</text>
      <text x="142" y="46" fontSize="8" className="grade-ink">x</text>
      <text x="60" y="12" fontSize="8" className="grade-ink">y</text>
    </>
  );
}

function ParallelLines({ lang }: { lang: Lang }) {
  return (
    <>
      <line x1="18" y1="28" x2="142" y2="28" className="grade-stroke" />
      <line x1="18" y1="64" x2="142" y2="64" className="grade-stroke" />
      <line x1="74" y1="12" x2="74" y2="80" className="grade-ink" />
      <path d="M68 28 H74 V34 M68 64 H74 V70" className="grade-stroke" fill="none" />
      <text x="102" y="22" fontSize="7" className="grade-ink">{pick(lang, "song song", "parallel")}</text>
      <text x="78" y="78" fontSize="7" className="grade-ink">{pick(lang, "vuông góc", "perpendicular")}</text>
    </>
  );
}

function Clock() {
  return (
    <>
      <circle cx="80" cy="44" r="32" className="grade-stroke" fill="none" />
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index * Math.PI) / 6;
        const inner = index % 3 === 0 ? 24 : 27;
        return <line key={index} x1={80 + inner * Math.sin(angle)} y1={44 - inner * Math.cos(angle)} x2={80 + 30 * Math.sin(angle)} y2={44 - 30 * Math.cos(angle)} className="grade-stroke" />;
      })}
      <line x1="80" y1="44" x2="80" y2="19" className="grade-ink" />
      <line x1="80" y1="44" x2="98" y2="44" className="grade-ink" />
      <circle cx="80" cy="44" r="2" className="grade-ink" />
      <text x="77" y="12" fontSize="7" className="grade-ink">12</text>
      <text x="116" y="47" fontSize="7" className="grade-ink">3</text>
      <text x="77" y="83" fontSize="7" className="grade-ink">6</text>
      <text x="40" y="47" fontSize="7" className="grade-ink">9</text>
    </>
  );
}

function Calendar({ lang }: { lang: Lang }) {
  return (
    <>
      <rect x="28" y="14" width="104" height="62" rx="3" className="grade-stroke" fill="none" />
      <path d="M28 30 H132" className="grade-stroke" />
      <text x="55" y="26" fontSize="8" className="grade-ink">{pick(lang, "THÁNG 3", "MARCH")}</text>
      <circle cx="82" cy="51" r="11" className="grade-stroke" fill="var(--accent-soft)" />
      <text x="76" y="54" fontSize="8" className="grade-ink">10</text>
      <text x="56" y="70" fontSize="7" className="grade-ink">{pick(lang, "31 ngày", "31 days")}</text>
    </>
  );
}

function Ruler() {
  const marks = [0, 25, 50, 75, 100];
  return (
    <>
      <text x="48" y="16" fontSize="8" className="grade-ink">1 m = 100 cm</text>
      <line x1="20" y1="42" x2="140" y2="42" className="grade-stroke" />
      {marks.map((value) => {
        const x = 20 + value * 1.2;
        return (
          <g key={value}>
            <line x1={x} y1="34" x2={x} y2="50" className="grade-ink" />
            <text x={x - 5} y="64" fontSize="7" className="grade-ink">{value}</text>
          </g>
        );
      })}
      <text x="122" y="76" fontSize="7" className="grade-ink">cm</text>
    </>
  );
}

function MultiplicationModel() {
  return (
    <>
      <rect x="24" y="18" width="88" height="42" className="grade-stroke" fill="var(--accent-soft)" />
      <rect x="112" y="18" width="13" height="42" className="grade-stroke" fill="var(--accent)" />
      <text x="44" y="42" fontSize="8" className="grade-ink">20 × 4 = 80</text>
      <text x="115" y="42" fontSize="7" className="grade-ink">12</text>
      <text x="48" y="74" fontSize="8" className="grade-ink">23 × 4 = 80 + 12 = 92</text>
    </>
  );
}

function MapScale({ lang }: { lang: Lang }) {
  return (
    <>
      <text x="20" y="17" fontSize="7" className="grade-ink">{pick(lang, "Bản đồ (cm)", "Map (cm)")}</text>
      <text x="20" y="50" fontSize="7" className="grade-ink">{pick(lang, "Thực tế (km)", "Real (km)")}</text>
      {[0, 1, 2].map((part) => (
        <g key={part}>
          <rect x={20 + part * 36} y="22" width="36" height="12" className="grade-stroke" fill={part % 2 === 0 ? "var(--accent)" : "var(--accent-soft)"} />
          <rect x={20 + part * 36} y="55" width="36" height="12" className="grade-stroke" fill={part % 2 === 0 ? "var(--accent)" : "var(--accent-soft)"} />
        </g>
      ))}
      <text x="132" y="32" fontSize="7" className="grade-ink">3 cm</text>
      <text x="132" y="65" fontSize="7" className="grade-ink">3 km</text>
      <text x="66" y="82" fontSize="7" className="grade-ink">{pick(lang, "1 cm ứng với 1 km", "1 cm = 1 km")}</text>
    </>
  );
}

function MotionGraph() {
  return (
    <>
      <line x1="24" y1="70" x2="146" y2="70" className="grade-stroke" />
      <line x1="24" y1="70" x2="24" y2="12" className="grade-stroke" />
      <polyline points="24,70 64,50.7 104,31.3 144,12" className="grade-ink" fill="none" />
      <circle cx="104" cy="31.3" r="3" className="grade-ink" />
      <text x="106" y="28" fontSize="7" className="grade-ink">(2 h, 60 km)</text>
      <text x="130" y="82" fontSize="7" className="grade-ink">t (h)</text>
      <text x="26" y="12" fontSize="7" className="grade-ink">s (km)</text>
      <text x="20" y="80" fontSize="7" className="grade-ink">0</text>
      <text x="140" y="22" fontSize="7" className="grade-ink">90</text>
    </>
  );
}

function Proportion({ lang }: { lang: Lang }) {
  return (
    <>
      <text x="26" y="14" fontSize="7" className="grade-ink">{pick(lang, "Thuận", "Direct")}</text>
      <text x="102" y="14" fontSize="7" className="grade-ink">{pick(lang, "Nghịch", "Inverse")}</text>
      <line x1="18" y1="72" x2="76" y2="72" className="grade-stroke" />
      <line x1="22" y1="76" x2="22" y2="24" className="grade-stroke" />
      <line x1="86" y1="72" x2="148" y2="72" className="grade-stroke" />
      <line x1="90" y1="76" x2="90" y2="24" className="grade-stroke" />
      <polyline points="22,72 42,54 62,36" className="grade-ink" fill="none" />
      <path d="M94 30 C108 34 119 45 144 66" className="grade-ink" fill="none" />
      <text x="36" y="83" fontSize="7" className="grade-ink">{pick(lang, "y/x không đổi", "y/x constant")}</text>
      <text x="102" y="83" fontSize="7" className="grade-ink">{pick(lang, "xy không đổi", "xy constant")}</text>
    </>
  );
}

function FeasibleRegion() {
  return (
    <>
      <line x1="18" y1="72" x2="148" y2="72" className="grade-stroke" />
      <line x1="24" y1="80" x2="24" y2="10" className="grade-stroke" />
      <polygon points="24,72 114,72 114,60 24,24" className="grade-stroke" fill="var(--accent-soft)" />
      <line x1="114" y1="72" x2="114" y2="60" className="grade-ink" />
      <text x="132" y="82" fontSize="7" className="grade-ink">x</text>
      <text x="16" y="12" fontSize="7" className="grade-ink">y</text>
      <text x="116" y="57" fontSize="7" className="grade-ink">(3,1)</text>
    </>
  );
}

function SineCurve() {
  const points = Array.from({ length: 25 }, (_, index) => {
    const angle = (index / 24) * Math.PI * 2;
    return `${20 + index * 5},${44 - Math.sin(angle) * 25}`;
  }).join(" ");
  return (
    <>
      <line x1="18" y1="44" x2="146" y2="44" className="grade-stroke" />
      <line x1="20" y1="12" x2="20" y2="76" className="grade-stroke" />
      <polyline points={points} className="grade-ink" fill="none" />
      <text x="16" y="56" fontSize="7" className="grade-ink">0</text>
      <text x="77" y="56" fontSize="7" className="grade-ink">π</text>
      <text x="135" y="56" fontSize="7" className="grade-ink">2π</text>
      <text x="24" y="18" fontSize="7" className="grade-ink">1</text>
      <text x="24" y="74" fontSize="7" className="grade-ink">−1</text>
    </>
  );
}

function IntegralArea() {
  return (
    <>
      <line x1="20" y1="68" x2="146" y2="68" className="grade-stroke" />
      <line x1="28" y1="78" x2="28" y2="12" className="grade-stroke" />
      <polygon points="28,68 124,68 124,20" className="grade-stroke" fill="var(--accent-soft)" />
      <line x1="28" y1="68" x2="124" y2="20" className="grade-ink" />
      <text x="102" y="28" fontSize="7" className="grade-ink">y = x</text>
      <text x="26" y="80" fontSize="7" className="grade-ink">0</text>
      <text x="120" y="80" fontSize="7" className="grade-ink">2</text>
      <text x="62" y="58" fontSize="7" className="grade-ink">S = 2</text>
    </>
  );
}

function BasicShapes({ lang }: { lang: Lang }) {
  return (
    <>
      <circle cx="30" cy="40" r="18" className="grade-stroke" fill="var(--accent-soft)" />
      <rect x="68" y="22" width="36" height="36" className="grade-stroke" fill="var(--accent)" />
      <polygon points="136,20 114,60 158,60" className="grade-stroke" fill="var(--accent-soft)" />
      <text x="17" y="78" fontSize="7" className="grade-ink">{pick(lang, "Hình tròn", "Circle")}</text>
      <text x="70" y="78" fontSize="7" className="grade-ink">{pick(lang, "Hình vuông", "Square")}</text>
      <text x="120" y="78" fontSize="7" className="grade-ink">{pick(lang, "Tam giác", "Triangle")}</text>
    </>
  );
}

function Pythagorean() {
  return (
    <>
      <rect x="28" y="16" width="30" height="30" className="grade-stroke" fill="var(--accent-soft)" />
      <rect x="58" y="46" width="40" height="40" className="grade-stroke" fill="var(--accent)" />
      <polygon points="58,46 98,46 58,16" className="grade-stroke" fill="var(--sheet)" />
      <path d="M58 38 V46 H66" className="grade-stroke" fill="none" />
      <text x="37" y="34" fontSize="8" className="grade-ink">a²</text>
      <text x="72" y="70" fontSize="8" className="grade-ink">b²</text>
      <text x="92" y="25" fontSize="8" className="grade-ink">c</text>
      <text x="104" y="48" fontSize="8" className="grade-ink">a² + b² = c²</text>
    </>
  );
}

function Parabola() {
  const points = Array.from({ length: 17 }, (_, index) => {
    const x = -4 + index / 2;
    return `${80 + x * 14},${66 - x * x * 3}`;
  }).join(" ");
  return (
    <>
      <line x1="20" y1="66" x2="146" y2="66" className="grade-stroke" />
      <line x1="80" y1="82" x2="80" y2="10" className="grade-stroke" />
      <polyline points={points} className="grade-ink" fill="none" />
      <circle cx="80" cy="66" r="3" className="grade-ink" />
      <text x="84" y="76" fontSize="7" className="grade-ink">O (0,0)</text>
      <text x="146" y="63" fontSize="7" className="grade-ink">x</text>
      <text x="84" y="12" fontSize="7" className="grade-ink">y</text>
    </>
  );
}

function Symmetry({ lang }: { lang: Lang }) {
  const points = Array.from({ length: 17 }, (_, index) => {
    const x = -4 + index * 0.5;
    return `${80 + 11 * x},${68 - 3.5 * x * x}`;
  }).join(" ");
  return (
    <>
      <line x1="20" y1="68" x2="142" y2="68" className="grade-stroke" />
      <line x1="80" y1="10" x2="80" y2="82" className="grade-stroke" strokeDasharray="4 3" />
      <polyline points={points} className="grade-ink" fill="none" />
      <circle cx="58" cy="54" r="3" className="grade-ink" />
      <circle cx="102" cy="54" r="3" className="grade-ink" />
      <path d="M58 54 H102" className="grade-stroke" strokeDasharray="3 3" />
      <text x="42" y="48" fontSize="7" className="grade-ink">(-2,4)</text>
      <text x="103" y="48" fontSize="7" className="grade-ink">(2,4)</text>
      <text x="82" y="16" fontSize="7" className="grade-ink">{pick(lang, "trục đối xứng", "axis of symmetry")}</text>
    </>
  );
}

function Cube() {
  return (
    <>
      <polygon points="80,8 112,24 80,40 48,24" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="48,24 80,40 80,80 48,64" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="80,40 112,24 112,64 80,80" className="grade-stroke" fill="var(--accent)" />
    </>
  );
}

function Prism() {
  return (
    <>
      <polygon points="40,24 40,68 72,46" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="40,24 72,46 144,46 112,24" className="grade-stroke" fill="var(--accent)" />
      <polygon points="40,68 72,46 144,46 112,68" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="112,24 112,68 144,46" className="grade-stroke" fill="var(--accent-soft)" />
      <line x1="40" y1="24" x2="112" y2="24" className="grade-stroke" />
      <line x1="40" y1="68" x2="112" y2="68" className="grade-stroke" />
      <line x1="72" y1="46" x2="144" y2="46" className="grade-stroke" />
      <line x1="112" y1="24" x2="112" y2="68" className="grade-stroke" />
    </>
  );
}

function Pyramid() {
  return (
    <>
      <polygon points="80,34 120,54 80,78 40,54" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="80,10 40,54 80,78" className="grade-stroke" fill="var(--accent-soft)" />
      <polygon points="80,10 80,78 120,54" className="grade-stroke" fill="var(--accent)" />
      <line x1="80" y1="10" x2="80" y2="34" className="grade-stroke" strokeDasharray="4 3" />
    </>
  );
}

function Sphere() {
  return (
    <>
      <circle cx="80" cy="44" r="32" className="grade-stroke" fill="var(--accent-soft)" />
      <path d="M48 44 C62 34 98 34 112 44" className="grade-stroke" fill="none" strokeDasharray="4 3" />
      <path d="M48 44 C62 54 98 54 112 44" className="grade-stroke" fill="none" />
      <path d="M80 12 C96 26 96 62 80 76 M80 12 C64 26 64 62 80 76" className="grade-stroke" fill="none" />
    </>
  );
}

function Cylinder() {
  return (
    <>
      <path d="M52 20 V64 C52 70 108 70 108 64 V20 Z" className="grade-stroke" fill="var(--accent-soft)" />
      <ellipse cx="80" cy="20" rx="28" ry="10" className="grade-stroke" fill="var(--accent-soft)" />
      <path d="M52 64 A28 10 0 0 0 108 64" className="grade-stroke" fill="none" />
      <path d="M108 64 A28 10 0 0 0 52 64" className="grade-stroke" fill="none" strokeDasharray="4 3" />
    </>
  );
}

function Cone() {
  return (
    <>
      <path d="M80 12 L48 66 A32 11 0 0 0 112 66 Z" className="grade-stroke" fill="var(--accent-soft)" />
      <path d="M48 66 A32 11 0 0 0 112 66" className="grade-stroke" fill="none" />
      <path d="M112 66 A32 11 0 0 0 48 66" className="grade-stroke" fill="none" strokeDasharray="4 3" />
      <line x1="80" y1="12" x2="80" y2="66" className="grade-stroke" strokeDasharray="4 3" />
    </>
  );
}

function Trapezoid() {
  return (
    <>
      {/* Lower base (longer) */}
      <line x1="20" y1="70" x2="140" y2="70" className="grade-stroke" />
      {/* Upper base (shorter) */}
      <line x1="50" y1="40" x2="110" y2="40" className="grade-stroke" />
      {/* Left leg */}
      <line x1="20" y1="70" x2="50" y2="40" className="grade-stroke" />
      {/* Right leg */}
      <line x1="140" y1="70" x2="110" y2="40" className="grade-stroke" />
    </>
  );
}
