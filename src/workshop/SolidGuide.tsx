import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton } from "./FigureStudy.tsx";
import { t } from "../lib/text.ts";
import { solidLessons, extraMeasure, cutMeasures, type CutKind } from "./solidLessons.ts";
import type { SolidParams, SolidKind } from "./solids.ts";

export function SolidGuide({ kind, params }: { kind: SolidKind; params: SolidParams }) {
  const lang = useLang();
  const tr = (vi: string, en: string) => t(lang, vi, en);
  const lesson = solidLessons[kind];
  const [vi, en, value, unit] = extraMeasure(kind, params);
  return (
    <details className="tool-card">
      <summary>
        {tr("Nhận biết và suy luận", "Recognize and reason")} · {tr(...lesson.name)}
      </summary>
      <p>{tr(...lesson.identify)}</p>
      <p>{tr(...lesson.model)}</p>
      <p>
        <strong>{lesson.formula}</strong>
      </p>
      <p>
        {tr(
          "B là diện tích một đáy, P là chu vi đáy. Sₓq chỉ tính mặt bên, S tính toàn bộ bề mặt. V đo thể tích.",
          "B is one base area, P its perimeter. Sₓq covers the sides, S the entire surface. V denotes volume.",
        )}
      </p>
      <p>{tr(...lesson.why)}</p>
      <p className="lecture-note">
        {tr(vi, en)} ≈ {value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumSignificantDigits: 6 })}{" "}
        {unit}
      </p>
      <details key={kind}>
        <summary>{tr(...lesson.question)}</summary>
        <p>{tr(...lesson.answer)}</p>
      </details>
    </details>
  );
}

export function MoreSolids() {
  const lang = useLang();
  const tr = (vi: string, en: string) => t(lang, vi, en);
  const [n, setN] = useState(4);
  const [kind, choose] = useState<CutKind>("cone");
  const [R, setR] = useState(5),
    [r, setSmall] = useState(2),
    [h, setH] = useState(4);
  const half = kind === "half",
    round = kind === "cone";
  const data = cutMeasures(kind, R, r, h)!;
  const fmt = (v: number) => v.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumSignificantDigits: 6 });
  const scale = Math.min(100 / R, (120 / h) * (round ? 1 : 0.5));
  const x = half ? 85 : R * scale,
    y = r * scale,
    H = half ? 85 : h * scale * (round ? 1 : 2);
  const labels = {
    half: tr("Bán cầu", "Hemisphere"),
    cone: tr("Hình nón cụt", "Conical frustum"),
    square: tr("Hình chóp cụt đều đáy vuông", "Regular square frustum"),
  };
  const slider = (label: string, v: number, max: number, set: (v: number) => void, min = 1) => (
    <label className="solid-slider">
      {label}
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        value={v}
        onChange={(e) => set(Number(e.target.value))}
      />
      <span>{v}</span>
    </label>
  );
  return (
    <>
      <details className="tool-card">
        <summary>
          {tr(
            "Đếm đỉnh, cạnh và mặt của chóp và lăng trụ",
            "Count vertices, edges and faces of pyramids and prisms",
          )}
        </summary>
        {slider(tr("Số cạnh đáy n", "Base sides n"), n, 12, setN, 3)}
        <StudyButton data={{title:tr("Đếm cạnh","Edge counts"),given:"n = "+n,tasks:[
          [tr("Số cạnh chóp","Pyramid edges"),2*n,"n + n"],[tr("Số cạnh lăng trụ","Prism edges"),3*n,"2n + n"]]}}/>
        <p>
          {tr(
            "Chóp có một đáy và thêm một đỉnh. Mỗi cạnh đáy ứng với một mặt bên tam giác.",
            "A pyramid has one base and an extra vertex. Each base edge belongs to one triangular side face.",
          )}
        </p>
        <p>
          {tr(
            "Lăng trụ có hai đáy và n cạnh nối các đỉnh tương ứng. Nếu đáy là hình bình hành thì đó là hình hộp.",
            "A prism has two bases with n edges joining corresponding vertices. A parallelogram base gives a parallelepiped.",
          )}
        </p>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>{tr("Hình", "Solid")}</th>
                <th>{tr("Đỉnh", "Vertices")}</th>
                <th>{tr("Cạnh", "Edges")}</th>
                <th>{tr("Mặt", "Faces")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>{tr("Chóp", "Pyramid")}</th>
                <td>n+1 = {n + 1}</td>
                <td>2n = {2 * n}</td>
                <td>n+1 = {n + 1}</td>
              </tr>
              <tr>
                <th>{tr("Lăng trụ", "Prism")}</th>
                <td>2n = {2 * n}</td>
                <td>3n = {3 * n}</td>
                <td>n+2 = {n + 2}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          {tr(
            "Kiểm tra với đa diện lồi theo công thức Euler. Số đỉnh trừ số cạnh cộng số mặt bằng 2.",
            "Check a convex polyhedron with Euler’s formula. Vertices minus edges plus faces equals 2.",
          )}
        </p>
      </details>
      <details className="tool-card">
        <summary>{tr("Bán cầu, nón cụt và chóp cụt đều", "Hemisphere, cone and pyramid frustums")}</summary>
        <div className="read-switch">
          {(["half", "cone", "square"] as const).map((k) => (
            <button type="button" key={k} aria-pressed={kind === k} onClick={() => choose(k)}>
              {labels[k]}
            </button>
          ))}
        </div>
        <p>
          {half
            ? tr(
                "Cắt khối cầu qua tâm. Mỗi nửa có một mặt cong và một đáy tròn. Tô mặt ngoài của bát chỉ cần tính phần cong.",
                "Cut a ball through its center. Each half has a curved surface and a disk. Painting just the outside of a bowl uses only the curved area.",
              )
            : tr(
                "Cắt song song với đáy và bỏ phần chứa đỉnh. Hai đáy đồng dạng. Lấy thể tích khối lớn trừ khối nhỏ được V = h(B₁ + √(B₁B₂) + B₂)/3, với B₁ và B₂ là diện tích hai đáy.",
                "Cut parallel to the base and remove the apex portion. The bases are similar. Subtracting the small solid from the large one gives V = h(B₁ + √(B₁B₂) + B₂)/3 for base areas B₁ and B₂.",
              )}
        </p>
        <figure style={{ margin: "1em 0", textAlign: "center" }}>
          <svg role="img" aria-label={labels[kind]} viewBox="0 0 320 184" width="320" style={{ maxWidth: "100%" }}>
            <g
              transform="translate(152 146)"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity=".07"
            >
              <path d={half ? "M-85 0 A85 85 0 0 1 85 0 Z" : `M${-x} 0 L${-y} ${-H} H${y} L${x} 0 Z`} />
              <path d={`M0 0 V${-H}`} strokeDasharray="4 3" />
              <path d={`M0 0 H${x} M0 ${-H} H${half ? 0 : y}`} stroke="#0d9488" strokeWidth="3" />
              <g stroke="none" fillOpacity="1" fontSize="13" textAnchor="middle">
                <text x={x / 2} y={20}>
                  {half || round ? "R" : "a/2"}
                </text>
                {!half && (
                  <>
                    <text x={y / 2} y={-H - 7}>
                      {round ? "r" : "b/2"}
                    </text>
                    <text x={-11} y={-H / 2 + 4}>
                      h
                    </text>
                  </>
                )}
              </g>
            </g>
          </svg>
          <figcaption>
            {half
              ? tr("Mặt cắt qua tâm", "Central section")
              : round
                ? tr("Mặt cắt qua trục", "Axial section")
                : tr(
                    "Mặt cắt qua tâm và trung điểm hai cạnh đối của mỗi đáy",
                    "Section through the centers and opposite edge midpoints of both bases",
                  )}
          </figcaption>
        </figure>
        {slider(
          half || round ? "R (cm)" : "a (cm)",
          R,
          15,
          (v) => {
            setR(v);
            setSmall(Math.min(r, v - 1));
          },
          2,
        )}
        {!half && (
          <>
            {slider(round ? "r (cm)" : "b (cm)", r, R - 1, setSmall)}
            {slider("h (cm)", h, 15, setH)}
          </>
        )}
        <StudyButton data={{title:labels[kind],given:(half?"R = "+R:(round?"R = "+R+" · r = "+r:"a = "+R+" · b = "+r)+" · h = "+h)+" (cm)",tasks:[
          ["V (cm³)",data.volume,half?"2πR³/3":round?"πh(R² + Rr + r²)/3":"h(a² + ab + b²)/3"],
          ["S (cm²)",data.total,half?"3πR²":round?"π(R+r)√(h²+(R−r)²) + π(R²+r²)":"2(a+b)√(h²+(a−b)²/4) + a²+b²"]]}}/>
        <p>
          {half
            ? "V = 2πR³/3 · S = 3πR²"
            : round
              ? "V = πh(R² + Rr + r²)/3 · ℓ = √(h² + (R−r)²)"
              : "V = h(a² + ab + b²)/3 · ℓ = √(h² + (a−b)²/4)"}
        </p>
        <p>
          {half ? tr("Mặt cong", "Curved area") : tr("Diện tích xung quanh", "Lateral area")} ·{" "}
          {half ? "2πR²" : round ? "π(R+r)ℓ" : "2(a+b)ℓ"} ≈ {fmt(data.side)} cm²
        </p>
        <p aria-live="polite">
          {tr("Kể cả đáy", "Including base faces")} · S ≈ {fmt(data.total)} cm² · V ≈ {fmt(data.volume)} cm³
        </p>
      </details>
    </>
  );
}
