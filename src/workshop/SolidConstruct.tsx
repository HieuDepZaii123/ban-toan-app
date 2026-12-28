import { useContext, useState } from "react";
import { BoardContext } from "./TriangleBridge.tsx";
import { StudyButton, type Study } from "./FigureStudy.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { fourPoints, inPlane, linePlane, planeFrom3, planeIntersection, type Plane, type Pt3 } from "./space.ts";

import { SpaceReview } from "./ReasoningPanel.tsx";
import { QuadReview } from "./QuadReview.tsx";
import { SpacePtolemy } from "./LeanFigureCheck.tsx";
import { prepareLean } from "./leanCheck.ts";
import { classifyQuad } from "./quadrilateral.ts";
import { pyramid } from "./space.ts";
type Mode = "mp" | "tuyến" | "giao" | "check" | "pyramid";
const NAMES = "ABCDEFGHJKLMNPQRSTUVWXYZ";

const SAMPLES: Pt3[] = [
  { x: 0, y: 0, z: 0 },
  { x: 2, y: 0, z: 0 },
  { x: 0, y: 2, z: 0 },
  { x: 0, y: 0, z: 2 },
  { x: 1, y: 1, z: 2 },
  { x: 1, y: -1, z: 2 },
];

function fmt(p: Pt3) {
  return `(${p.x.toFixed(1)}; ${p.y.toFixed(1)}; ${p.z.toFixed(1)})`;
}

function pointName(i: number) {
  return NAMES[i] ?? "P" + (i + 1);
}
function vector(p: Pt3) {
  return "(" + [p.x, p.y, p.z].join(", ") + ")";
}
function volume(mixed: number) {
  const n = Math.abs(mixed);
  const g = [6, 3, 2, 1].find((d) => n % d === 0)!;
  return g === 6 ? String(n / 6) : n / g + "/" + 6 / g;
}

export function SolidConstruct() {
  const {triangle} = useContext(BoardContext);
  const lang = useLang();
  const [mode, setMode] = useState<Mode>("mp");
  const [picked, setPicked] = useState<number[]>([]);
  const [planes, setPlanes] = useState<Plane[]>([]);
  const [message, setMessage] = useState("");

  const [points, add] = useState(SAMPLES);
  const [inputs, edit] = useState(["3", "2", "1"]);
  const [query, check] = useState<number[]>([]);
  const [practice,setPractice]=useState<Study|null>(null);
  const at = (indices: number[], place: number) => points[indices[place]!];
  const f = query.length === 4 ? fourPoints(at(query, 0)!, at(query, 1)!, at(query, 2)!, at(query, 3)!) : null;
  const [A, B, C, D] = query.map(pointName) as [string, string, string, string];
  const solid =
    query.length === 5 ? pyramid(at(query, 0)!, at(query, 1)!, at(query, 2)!, at(query, 3)!, at(query, 4)!) : null;
  const need = mode === "pyramid" ? 5 : mode === "check" ? 4 : 3;
  const pyramidLabel = t(lang, "Hình chóp tứ giác", "Quadrilateral pyramid");
  const label =
    mode === "pyramid"
      ? pyramidLabel
      : mode === "check"
        ? t(lang, "Xét bốn điểm", "Analyze four points")
        : mode === "mp"
          ? t(lang, "Mặt phẳng", "Plane")
          : mode === "tuyến"
            ? t(lang, "Giao tuyến", "Line of intersection")
            : t(lang, "Đường và mặt phẳng", "Line and plane");
  const hint =
    mode === "pyramid"
      ? t(
          lang,
          "Chọn bốn đỉnh theo thứ tự quanh đáy lồi rồi chọn đỉnh chóp.",
          "Pick four vertices around a convex base, then the apex.",
        )
      : mode === "check"
        ? t(
            lang,
            "Chọn bốn điểm để xét Ptolemy, vectơ, đường thẳng, đường tròn và tứ diện. Thử A, B, C, D. Để phân loại tứ giác, chọn theo thứ tự quanh hình.",
            "Pick four points to check Ptolemy, vectors, lines, a circle and a tetrahedron. Try A, B, C, D. Pick in boundary order to classify a quadrilateral.",
          )
        : mode === "mp"
          ? t(
              lang,
              "Chọn ba điểm không thẳng hàng để dựng mặt phẳng.",
              "Pick three non-collinear points to define a plane.",
            )
          : mode === "tuyến"
            ? t(
                lang,
                "Chọn sáu điểm: mỗi ba điểm xác định một mặt phẳng.",
                "Pick six points: each triple defines one plane.",
              )
            : t(
                lang,
                "Chọn năm điểm: hai điểm đầu xác định đường thẳng, ba điểm sau xác định mặt phẳng.",
                "Pick five points: the first two define a line, the last three a plane.",
              );

  function choose(index: number) {
    setPractice(null);
    const next = [...picked, index];
    const given=next.map((i,j)=>"ABCDEF"[j]+vector(points[i]!)).join(" ")+
      (mode==="giao"?" · AB ∩ (CDE)":mode==="tuyến"?" · (ABC), (DEF)":" · P = (ABC)");
    if (next.length < (mode === "tuyến" ? 6 : mode === "giao" ? 5 : need)) {
      setPicked(next);
      check([]);
      setMessage("");
      return;
    }
    if (mode === "check" || mode === "pyramid") {
      check(next);
      setMessage("");
    } else if (mode === "mp") {
      const p = at(next, 0);
      const q = at(next, 1);
      const r = at(next, 2);
      const plane = p && q && r ? planeFrom3(p, q, r) : null;
      if (!plane)
        setMessage(
          t(
            lang,
            "Ba điểm thẳng hàng hoặc trùng không xác định duy nhất một mặt phẳng.",
            "Collinear or repeated points do not determine a unique plane.",
          ),
        );
      else {
        setPlanes((current) => [...current, plane]);
        const {normal:n,point:p}=plane;
        setPractice({title:t(lang,"Mặt phẳng","Plane"),given,
          tasks:[["d(O, P)",Math.abs(n.x*p.x+n.y*p.y+n.z*p.z)/Math.hypot(n.x,n.y,n.z),"d = |n · OP₀| / ‖n‖"]]});
        setMessage(t(lang, "Đã dựng mặt phẳng.", "Plane constructed."));
      }
    } else if (mode === "tuyến") {
      const p1 = at(next, 0);
      const q1 = at(next, 1);
      const r1 = at(next, 2);
      const p2 = at(next, 3);
      const q2 = at(next, 4);
      const r2 = at(next, 5);
      const a = p1 && q1 && r1 ? planeFrom3(p1, q1, r1) : null;
      const b = p2 && q2 && r2 ? planeFrom3(p2, q2, r2) : null;
      if (!a || !b)
        setMessage(t(lang, "Cần hai bộ ba điểm không thẳng hàng.", "Each triple must be non-collinear."));
      else {
        const hit = planeIntersection(a, b);
        const u=a.normal,v=b.normal;
        const cos=Math.abs(u.x*v.x+u.y*v.y+u.z*v.z)/(Math.hypot(u.x,u.y,u.z)*Math.hypot(v.x,v.y,v.z));
        setPractice({title:t(lang,"Góc hai mặt phẳng","Angle between planes"),given,
          tasks:[["φ (°)",Math.acos(Math.min(1,cos))*180/Math.PI,"cos φ = |n₁ · n₂| / (‖n₁‖ ‖n₂‖)"]]});
        if (!hit)
          setMessage(
            inPlane(a, b.point)
              ? t(lang, "Hai mặt phẳng trùng nhau.", "The two planes coincide.")
              : t(
                  lang,
                  "Hai mặt phẳng song song nên không có giao tuyến.",
                  "The planes are parallel, so there is no line of intersection.",
                ),
          );
        else
          setMessage(
            `${t(lang, "Giao tuyến qua", "Line through")} ≈ ${fmt(hit.point)} ${t(lang, "theo phương", "in direction")} ${fmt(hit.dir)}`,
          );
      }
    } else {
      const a = at(next, 0);
      const b = at(next, 1);
      const p = at(next, 2);
      const q = at(next, 3);
      const r = at(next, 4);
      const plane = p && q && r ? planeFrom3(p, q, r) : null;
      if (!a || !b || !plane)
        setMessage(
          t(lang, "Ba điểm cuối thẳng hàng không xác định mặt phẳng.", "The last three points are collinear."),
        );
      else {
        const dir = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
        const hit = linePlane(a, dir, plane);
        if(hit) setPractice({title:t(lang,"Giao điểm đường và mặt","Line–plane intersection"),given,
          tasks:[["x",hit.x,"X = A + t(B−A), n · (X−C) = 0"],["y",hit.y,"X = A + t(B−A), n · (X−C) = 0"],["z",hit.z,"X = A + t(B−A), n · (X−C) = 0"]]});
        if (!dir.x && !dir.y && !dir.z)
          setMessage(
            t(lang, "Chọn hai điểm phân biệt cho đường thẳng.", "Choose two distinct points for the line."),
          );
        else if (!hit)
          setMessage(
            inPlane(plane, a)
              ? t(lang, "Đường thẳng nằm trong mặt phẳng.", "The line lies in the plane.")
              : t(
                  lang,
                  "Đường thẳng song song với mặt phẳng nên không cắt nhau.",
                  "The line is parallel to the plane, so there is no intersection.",
                ),
          );
        else setMessage(`${t(lang, "Giao điểm", "Intersection")} ≈ ${fmt(hit)}`);
      }
    }
    setPicked([]);
  }

  return (
    <section className="solid-construct geometryStudio">
      <h2>{t(lang, "Dựng hình không gian", "Solid construction")}</h2>
      <StudyButton data={practice}/>
      {query.length>=4 && <StudyButton data={solid?.issue===null || f ? {
        title:query.length===5?t(lang,"Chóp S.ABCD","Pyramid S.ABCD"):t(lang,"Tứ diện ABCD","Tetrahedron ABCD"),
        given:query.map((i,j)=>"ABCDS"[j]+vector(points[i]!)).join(" "),
        tasks:[["V",solid?.issue===null?(solid.first+solid.second)/6:Math.abs(f!.mixed)/6,
          solid?.issue===null?"V = (|det(AB, AC, AS)| + |det(AC, AD, AS)|) / 6":"V = |det(AB, AC, AD)| / 6"]]
      }:null}/>}
      {triangle && <section className="triangleLesson">
        <h3>{t(lang,"Đáy từ bảng vẽ","Base from the board")} · △{triangle.name}</h3>
        <p>{t(lang,"Đặt đáy trên z = 0, đỉnh trên đỉnh đầu tiên của đáy, cao 3 ô.","Base on z = 0, apex 3 units above its first vertex.")} V = S × 3 / 3 ≈ {triangle.area.toFixed(3)}</p>
        <button type="button" onClick={()=>{
          if(triangle.points.some(p=>[p.x,p.y].some(v=>!Number.isInteger(v)||Math.abs(v)>1000))){
            setPractice({title:"△"+triangle.name,given:triangle.points.map(p=>p.name+"("+p.x+", "+p.y+", 0)").join(" ")+" · S(0,0,3)",
              tasks:[["V",triangle.area,"V = S × 3 / 3"]]});
            check([]); setPicked([]);
            setMessage(t(lang,"Dùng bài thể tích gần đúng. Kiểm chứng chính xác cần tọa độ nguyên từ −1000 đến 1000.","Approximate volume exercise. Exact checks need integer coordinates from −1000 to 1000."));
            return;
          }
          setPractice(null);
          const next = [...points];
          const indices = [...triangle.points.map(({x,y})=>({x,y,z:0})),{x:0,y:0,z:3}].map(p=>{
            const index = next.findIndex(q=>q.x===p.x && q.y===p.y && q.z===p.z);
            return index>=0 ? index : next.push(p)-1;
          });
          add(next); setMode("check"); setPicked([]); check(indices);
          setMessage(triangle.name+" → "+indices.slice(0,3).map(pointName).join("")+" · "+t(lang,"Đỉnh ","Apex ")+pointName(indices[3]!));
        }}>{t(lang,"Dựng tứ diện từ tam giác","Build tetrahedron from triangle")}</button>
      </section>}
      <details className="vertexPanel">
        <summary>{t(lang, "Thêm điểm theo tọa độ", "Add a point by coordinates")}</summary>
        <p>
          {t(
            lang,
            "Nhập tọa độ nguyên từ −1000 đến 1000 để tính chính xác các tích vectơ.",
            "Use integers between −1000 and 1000 for exact vector products.",
          )}
        </p>
        <form
          className="read-switch"
          onSubmit={(e) => {
            e.preventDefault();
            const [x, y, z] = inputs.map(Number) as [number, number, number];
            if (inputs.includes("") || ![x, y, z].every((n) => Number.isInteger(n) && Math.abs(n) <= 1000)) return;
            const index = points.findIndex((p) => p.x === x && p.y === y && p.z === z);
            if (index >= 0) {
              setMessage(t(lang, "Điểm đã có trên bảng", "Point already exists") + " · " + pointName(index));
              return;
            }
            add((old) => [...old, { x, y, z }]);
            setMessage(t(lang, "Đã thêm điểm ", "Added point ") + pointName(points.length));
          }}
        >
          {["x", "y", "z"].map((axis, i) => (
            <label key={axis}>
              {axis}
              <input
                type="number"
                min={-1000}
                max={1000}
                required
                step={1}
                value={inputs[i]}
                onChange={(e) => edit(inputs.map((v, j) => (i === j ? e.target.value : v)))}
              />
            </label>
          ))}
          <button type="submit">
            {t(lang, "Thêm điểm", "Add point")} {pointName(points.length)}
          </button>
        </form>
      </details>
      <div className="read-switch" role="toolbar" aria-label={label}>
        {(["mp", "tuyến", "giao", "check", "pyramid"] as Mode[]).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => {
              if (item === "check") void prepareLean();
              setMode(item);
              setPractice(null);
              check([]);
              setPicked([]);
              setMessage("");
            }}
          >
            {item === "pyramid"
              ? pyramidLabel
              : item === "check"
                ? t(lang, "Xét bốn điểm", "Analyze four points")
                : item === "mp"
                  ? t(lang, "Mặt phẳng", "Plane")
                  : item === "tuyến"
                    ? t(lang, "Giao tuyến", "Intersection line")
                    : t(lang, "Giao điểm", "Intersection point")}
          </button>
        ))}
      </div>
      <p className="lecture-note">
        {hint} {t(lang, "Đã chọn", "Picked")}: {picked.map(pointName).join(", ") || t(lang, "chưa có", "none")}
      </p>
      <div
        className="solid-points read-switch"
        role="group"
        aria-label={t(lang, "Các điểm không gian", "Spatial points")}
      >
        {points.map((point, index) => (
          <button key={index} type="button" aria-pressed={picked.includes(index)} onClick={() => choose(index)}>
            {pointName(index)} {fmt(point)}
          </button>
        ))}
      </div>
      <p role="status">{message}</p>
      {mode === "check" && query.length === 4 && (
        <section className="spaceResult">
          <h3>Ptolemy · {query.map(pointName).join(" · ")}</h3>
          <SpacePtolemy path={query.map(i => ({name:pointName(i), ...points[i]!}))}/>
        </section>
      )}
      <SpaceReview mode={mode} f={f} />
      {(mode === "check" || mode === "pyramid") && (
        <>
          <button
            type="button"
            onClick={() => {
              let i = points.findIndex((p) => p.x === 2 && p.y === 2 && p.z === 0);
              if (i < 0) {
                i = points.length;
                add([...points, { x: 2, y: 2, z: 0 }]);
              }
              setPicked([]);
              setMessage("");
              check(mode === "check" ? [0, 1, i, 2] : [0, 1, i, 2, 4]);
            }}
          >
            {mode === "check"
              ? t(lang, "Ví dụ hình vuông", "Square example")
              : t(lang, "Ví dụ chóp đều", "Regular pyramid example")}
          </button>
          {query.length === 0 && <QuadReview />}
          {query.length >= 4 && (solid?.issue === null || f?.mixed === 0) && (
            <QuadReview
              labels={query.map(pointName)}
              result={classifyQuad(query.slice(0, 4).map((i) => points[i]!))}
            />
          )}
        </>
      )}
      {solid && (
        <section className="spaceResult" aria-live="polite">
          <h3>
            {pyramidLabel} · {pointName(query[4]!)}.{A}
            {B}
            {C}
            {D}
          </h3>
          {solid.issue ? (
            <p>
              {
                {
                  flat: t(
                    lang,
                    "Ba đỉnh đầu chưa xác định duy nhất mặt đáy.",
                    "The first three vertices do not determine a unique base plane.",
                  ),
                  plane: t(lang, "Đỉnh thứ tư nằm ngoài mặt đáy.", "Fourth vertex outside the base plane."),
                  order: t(
                    lang,
                    "Cần bốn đỉnh phân biệt theo vòng quanh đáy lồi, không có ba đỉnh thẳng hàng.",
                    "Use distinct vertices around a strictly convex base in boundary order.",
                  ),
                  apex: t(
                    lang,
                    "Đỉnh thuộc mặt đáy nên chóp suy biến.",
                    "The apex lies in the base plane. Degenerate pyramid.",
                  ),
                }[solid.issue]
              }
            </p>
          ) : (
            <>
              <p>
                {solid.regular
                  ? t(
                      lang,
                      "Chóp đều vì đáy là hình vuông và bốn cạnh bên bằng nhau.",
                      "Regular pyramid since the base is square and all lateral edges are equal.",
                    )
                  : t(
                      lang,
                      "Đáy lồi, đỉnh ngoài mặt đáy. Chóp không đều.",
                      "Convex base, apex outside its plane. The pyramid is not regular.",
                    )}
              </p>
              <p>
                {t(lang, "Chia theo đường chéo", "Split along diagonal")} {A}
                {C} · V = ({solid.first} + {solid.second})/6 = {volume(solid.first + solid.second)}
              </p>
            </>
          )}
        </section>
      )}
      {mode === "check" &&
        !picked.length &&
        query.length === 4 &&
        (f ? (
          <section className="spaceResult" aria-live="polite">
            <h3>
              {A}
              {B} · {C}
              {D}
            </h3>
            <p>
              {t(lang, "Với các tọa độ đã chọn, hai đường", "For these coordinates, the two lines")}{" "}
              {
                {
                  parallel: t(lang, "song song", "are parallel"),
                  same: t(lang, "trùng nhau", "coincide"),
                  intersecting: t(lang, "cắt nhau", "intersect"),
                  skew: t(lang, "chéo nhau", "are skew"),
                }[f.relation]
              }
              .{" "}
              {f.mixed === 0
                ? t(lang, "Bốn điểm đồng phẳng.", "The points are coplanar.")
                : t(lang, "Bốn điểm không đồng phẳng.", "The points are not coplanar.")}
            </p>
            <p>
              {
                {
                  equal: t(lang, "Hai vectơ bằng nhau.", "The vectors are equal."),
                  opposite: t(lang, "Hai vectơ đối nhau.", "The vectors are opposites."),
                  independent: t(lang, "Hai vectơ độc lập tuyến tính.", "The vectors are linearly independent."),
                  aligned: t(lang, "Cùng hướng, khác độ dài.", "Same direction, different lengths."),
                  reversed: t(lang, "Ngược hướng, khác độ dài.", "Opposite directions, different lengths."),
                }[f.vectorRelation]
              }
            </p>
            <p>
              {
                {
                  flat: t(
                    lang,
                    "Ba điểm đầu không xác định đường tròn duy nhất.",
                    "The first triple does not determine a unique circle.",
                  ),
                  duplicate: t(
                    lang,
                    "Cần bốn điểm phân biệt để xét đồng viên.",
                    "Use four distinct points to test concyclicity.",
                  ),
                  outsidePlane: t(
                    lang,
                    "Không đồng phẳng nên không đồng viên.",
                    "Non-coplanar points cannot be concyclic.",
                  ),
                  on: t(lang, "Bốn điểm đồng viên.", "The four points are concyclic."),
                  off: t(
                    lang,
                    "Điểm cuối không thuộc đường tròn qua ba điểm đầu.",
                    "The last point misses the circle through the first three.",
                  ),
                }[f.circle]
              }
            </p>
            {f.mixed !== 0 && (
              <p>
                {t(lang, "Chóp tam giác", "Triangular pyramid")} {D}.{A}
                {B}
                {C} · h = |Δ|/‖n‖ = {Math.abs(f.mixed)}/√{f.normalSquared} ≈{" "}
                {(Math.abs(f.mixed) / Math.sqrt(f.normalSquared)).toPrecision(5)}.
                {f.altitudeAtA &&
                  " " +
                    D +
                    A +
                    " ⟂ (" +
                    A +
                    B +
                    C +
                    ") " +
                    t(
                      lang,
                      "vì vuông góc với hai cạnh cắt nhau tại ",
                      "because it is perpendicular to both edges meeting at ",
                    ) +
                    A +
                    "."}
              </p>
            )}
            <ol>
              <li>
                u = {A}
                {B} = {vector(f.u)}, v = {C}
                {D} = {vector(f.v)}. u·v = {f.dot}.{" "}
                {f.dot === 0 ? t(lang, "Hai vectơ vuông góc.", "The directions are perpendicular.") : ""}
              </li>
              <li>
                u × v = {vector(f.n)}, u × {A}
                {C} = {vector(f.normal)}.{" "}
                {t(
                  lang,
                  "Nếu u × v = 0, hai đường cùng phương. Chúng trùng nhau khi u × " + A + C + " = 0.",
                  "If u × v = 0, the directions are parallel. The lines coincide if u × " + A + C + " = 0.",
                )}
              </li>
              <li>
                Δ = (u × {A}
                {C})·{A}
                {D} = {f.mixed}.{" "}
                {t(
                  lang,
                  "Tích hỗn tạp bằng 0 khi và chỉ khi bốn điểm đồng phẳng. Hai đường không cùng phương cắt nhau đúng khi đồng phẳng.",
                  "The scalar triple product vanishes exactly for coplanar points. Nonparallel lines intersect exactly when coplanar.",
                )}
              </li>
              <li>
                {t(
                  lang,
                  "Nếu đáy không suy biến, diện tích đáy bằng nửa độ dài tích có hướng. Nhân với một phần ba chiều cao được",
                  "For a non-degenerate base, its area is half the cross product magnitude. Multiplying by one third of the height gives",
                )}{" "}
                V = |Δ|/6 = {volume(f.mixed)}{" "}
                {t(
                  lang,
                  "đơn vị khối. Trường hợp suy biến có thể tích 0.",
                  "cubic units. Degenerate configurations have zero volume.",
                )}
              </li>
            </ol>
          </section>
        ) : (
          <p role="alert">
            {t(lang, "Để xét hai đường thẳng, mỗi cặp cần hai điểm khác nhau.", "Each line needs two distinct points.")}
          </p>
        ))}
      {mode !== "check" && (
        <p className="lecture-note">
          <MathText
            text={t(
              lang,
              "Mặt phẳng qua A, B, C không thẳng hàng có pháp tuyến n = AB × AC. Giao tuyến của hai mặt phẳng không song song có phương n₁ × n₂.",
              "For non-collinear A, B, C the plane has normal n = AB × AC. Two nonparallel planes meet along direction n₁ × n₂.",
            )}
          />
        </p>
      )}
      {planes.length > 0 && (
        <p className="lecture-note">
          {t(lang, "Số mặt phẳng đã dựng", "Planes built")}: {planes.length}
        </p>
      )}
    </section>
  );
}
