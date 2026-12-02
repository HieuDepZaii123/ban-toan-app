import type { FigureKind } from "../content/grades/types.ts";

const LABEL: Record<FigureKind, string> = {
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
  cube: "Khối lập phương",
  prism: "Một hình lăng trụ",
  pyramid: "Hình chóp",
  sphere: "Cầu tròn",
  cylinder: "Hình trụ",
  cone: "Một hình nón",
};

export function GradeFigure({ kind }: { kind: FigureKind }) {
  return (
    <svg className="grade-figure" viewBox="0 0 160 88" role="img" aria-label={LABEL[kind]}>
      {kind === "count" ? <CountDots /> : null}
      {kind === "segment" ? <Segment /> : null}
      {kind === "angle" ? <AngleMark /> : null}
      {kind === "triangle" ? <Triangle /> : null}
      {kind === "rect" ? <Rect /> : null}
      {kind === "circle" ? <CircleMark /> : null}
      {kind === "bar" ? <Bars /> : null}
      {kind === "pie" ? <Pie /> : null}
      {kind === "percent-bar" ? <PercentBar /> : null}
      {kind === "mixed-number" ? <MixedNumber /> : null}
      {kind === "area-model" ? <AreaModel /> : null}
      {kind === "number-line" ? <NumberLineFigure /> : null}
      {kind === "right-triangle" ? <RightTriangle /> : null}
      {kind === "vector-plane" ? <VectorPlane /> : null}
      {kind === "parallel-lines" ? <ParallelLines /> : null}
      {kind === "cube" ? <Cube /> : null}
      {kind === "prism" ? <Prism /> : null}
      {kind === "pyramid" ? <Pyramid /> : null}
      {kind === "sphere" ? <Sphere /> : null}
      {kind === "cylinder" ? <Cylinder /> : null}
      {kind === "cone" ? <Cone /> : null}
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

function Pie() {
  return (
    <>
      <circle cx="54" cy="44" r="30" className="grade-stroke" fill="none" />
      <path d="M54 44 L54 14 A30 30 0 0 1 84 44 Z" className="grade-stroke" fill="var(--accent)" />
      <text x="100" y="40" fontSize="7" className="grade-ink">90° = 25%</text>
      <text x="100" y="55" fontSize="7" className="grade-ink">một phần tư</text>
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
      {[0, 1].map((unit) => <rect key={unit} x={16 + unit * 52} y="24" width="48" height="40" className="grade-stroke" fill="var(--accent)" />)}
      <rect x="120" y="24" width="48" height="40" className="grade-stroke" fill="none" />
      <path d="M136 24 V64 M152 24 V64" className="grade-stroke" />
      <rect x="120" y="24" width="16" height="40" fill="var(--accent)" />
      <text x="24" y="82" fontSize="7" className="grade-ink">2 + 1/3 = 2⅓</text>
    </>
  );
}

function AreaModel() {
  return (
    <>
      <rect x="28" y="12" width="104" height="64" className="grade-stroke" fill="var(--accent-soft)" />
      <rect x="80" y="12" width="52" height="32" fill="var(--accent)" />
      <rect x="28" y="44" width="52" height="32" fill="var(--accent)" />
      <path d="M80 12 V76 M28 44 H132" className="grade-stroke" />
      <text x="44" y="34" fontSize="8" className="grade-ink">a²</text>
      <text x="96" y="34" fontSize="8" className="grade-ink">ab</text>
      <text x="44" y="66" fontSize="8" className="grade-ink">ab</text>
      <text x="96" y="66" fontSize="8" className="grade-ink">b²</text>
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

function RightTriangle() {
  return (
    <>
      <polygon points="28,72 132,72 132,16" className="grade-stroke" fill="var(--accent-soft)" />
      <path d="M122 72 V62 H132" className="grade-stroke" fill="none" />
      <path d="M38 72 A18 18 0 0 1 43 58" className="grade-stroke" fill="none" />
      <text x="136" y="46" fontSize="7" className="grade-ink">đối</text>
      <text x="72" y="68" fontSize="7" className="grade-ink">kề</text>
      <text x="76" y="32" fontSize="7" className="grade-ink">huyền</text>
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

function ParallelLines() {
  return (
    <>
      <line x1="18" y1="28" x2="142" y2="28" className="grade-stroke" />
      <line x1="18" y1="64" x2="142" y2="64" className="grade-stroke" />
      <line x1="74" y1="12" x2="74" y2="80" className="grade-ink" />
      <path d="M68 28 H74 V34 M68 64 H74 V70" className="grade-stroke" fill="none" />
      <text x="102" y="22" fontSize="7" className="grade-ink">song song</text>
      <text x="78" y="78" fontSize="7" className="grade-ink">vuông góc</text>
    </>
  );
}

function Cube() {
  return (
    <>
      {/* Bán kết (front face) */}
      <rect x="24" y="16" width="80" height="48" className="grade-stroke" fill="none" />
      <rect x="28" y="20" width="72" height="40" className="grade-ink" />
      {/* Hòn dưới (bottom face) */}
      <line x1="24" y1="64" x2="104" y2="64" className="grade-stroke" />
      <line x1="28" y1="68" x2="72" y2="68" className="grade-ink" />
      <line x1="104" y1="68" x2="108" y2="68" className="grade-ink" />
      {/* cạnh đứng */}
      <line x1="24" y1="16" x2="24" y2="64" className="grade-stroke" />
      <line x1="104" y1="16" x2="104" y2="64" className="grade-stroke" />
      {/* Hòn trên (top face) */}
      <line x1="28" y1="20" x2="72" y2="20" className="grade-ink" />
      <line x1="108" y1="20" x2="72" y2="20" className="grade-ink" />
    </>
  );
}

function Prism() {
  return (
    <>
      {/* Hòn dưới */}
      <polygon points="24,64 104,64 108,48 28,48" className="grade-stroke" fill="none" />
      <polygon points="28,48 72,48 76,32 28,32" className="grade-ink" fill="none" />
      {/* Hòn trên */}
      <polygon points="24,24 104,24 108,8 28,8" className="grade-stroke" fill="none" />
      <polygon points="28,8 72,8 76,24 28,24" className="grade-ink" fill="none" />
      {/* Cạnh đứng */}
      <line x1="24" y1="24" x2="24" y2="64" className="grade-stroke" />
      <line x1="104" y1="24" x2="104" y2="64" className="grade-stroke" />
      <line x1="108" y1="48" x2="108" y2="8" className="grade-stroke" />
      <line x1="28" y1="32" x2="28" y2="8" className="grade-stroke" />
    </>
  );
}

function Pyramid() {
  return (
    <>
      {/* Kim nền vuông */}
      <polygon points="28,48 72,48 72,28 28,28" className="grade-stroke" fill="none" />
      {/* Tam giác bên ngửa */}
      <polygon points="28,28 72,28 72,48" className="grade-stroke" fill="none" />
      {/* Cạnh đứng */}
      <line x1="28" y1="28" x2="28" y2="48" className="grade-stroke" />
      <line x1="72" y1="28" x2="72" y2="48" className="grade-stroke" />
    </>
  );
}

function Sphere() {
  return (
    <>
      <circle cx="80" cy="44" r="28" className="grade-stroke" fill="none" />
      <circle cx="80" cy="44" r="20" className="grade-ink" />
    </>
  );
}

function Cylinder() {
  return (
    <>
      {/* Bán trên */}
      <ellipse cx="80" cy="8" rx="24" ry="8" className="grade-stroke" fill="none" />
      <ellipse cx="80" cy="8" rx="20" ry="6" className="grade-ink" />
      {/* Bán dưới */}
      <ellipse cx="80" cy="64" rx="24" ry="8" className="grade-stroke" fill="none" />
      <ellipse cx="80" cy="64" rx="20" ry="6" className="grade-ink" />
      {/* Cạnh đứng */}
      <line x1="56" y1="8" x2="56" y2="64" className="grade-stroke" />
      <line x1="104" y1="8" x2="104" y2="64" className="grade-stroke" />
    </>
  );
}

function Cone() {
  return (
    <>
      {/* Tròn đáy */}
      <circle cx="80" cy="64" r="20" className="grade-ink" />
      {/* Hình chóp */}
      <polygon points="80,24 56,64 104,64" className="grade-stroke" fill="none" />
      <line x1="80" y1="24" x2="80" y2="64" className="grade-stroke" />
    </>
  );
}
