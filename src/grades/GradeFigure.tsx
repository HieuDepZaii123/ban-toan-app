import type { FigureKind } from "../content/grades/types.ts";

const LABEL: Record<FigureKind, string> = {
  count: "Năm chấm tròn xếp thành một nhóm",
  segment: "Một đoạn thẳng có hai đầu mút",
  angle: "Một góc tạo bởi hai tia",
  triangle: "Một hình tam giác",
  rect: "Một hình chữ nhật",
  circle: "Một hình tròn",
  bar: "Ba cột cao dần",
  cube: "Khối lập phương",
  prism: "Prisma chóp/lăng",
  pyramid: "Hình chóp",
  sphere: "Cầu tròn",
  cylinder: "Hình trụ",
  cone: "HìnhCone",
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
