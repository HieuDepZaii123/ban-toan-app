import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { t } from "../lib/text.ts";
import {compareSides, circleMeasures} from "./triangleCircle.ts";
import { QuadReview } from "./QuadReview.tsx";

const sides = ["AB", "BC", "CA", "DE", "EF", "FD"];
export function GeometryGuide() {
  const lang = useLang();
  const tr = (vi: string, en: string) => t(lang, vi, en);
  const fmt = (n: number) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumSignificantDigits: 7 });
  const [values, set] = useState(["3", "4", "5", "6", "8", "10"]);
  const result = compareSides(values.map(Number));
  const [radius, setRadius] = useState("5");
  const [angle, setAngle] = useState(120);
  const m = circleMeasures(Number(radius), angle);
  const theta = (Math.PI * angle) / 180;
  const x = 100 + 74 * Math.sin(theta),
    y = 100 - 74 * Math.cos(theta);
  const px = 100 - 74 * Math.sin(theta / 2),
    py = 100 + 74 * Math.cos(theta / 2);
  const [open, show] = useState(false);
  return (
    <details className="tool-card" onToggle={(e) => show(e.currentTarget.open)}>
      <summary>{tr("Sổ tay suy luận hình phẳng", "Plane geometry guide")}</summary>
      {open && (
        <>
          <QuadReview />
          <details>
            <summary>{tr("Tam giác bằng nhau và đồng dạng", "Congruence and similarity")}</summary>
            <p>
              {tr(
                "Ghép đúng đỉnh tương ứng trước khi dùng định lý. ABC ∼ DEF nghĩa là A ↔ D, B ↔ E, C ↔ F.",
                "Match vertices first. ABC ∼ DEF means A ↔ D, B ↔ E, C ↔ F.",
              )}
            </p>
            <h4>{tr("Bằng nhau", "Congruence")}</h4>
            <p>
              {tr(
                "Các cạnh và góc tương ứng bằng nhau. Có thể tịnh tiến, quay hoặc lật để hai hình trùng khít. Chu vi và diện tích bằng nhau.",
                "Corresponding sides and angles are equal. A rigid motion, possibly including reflection, makes them coincide. Perimeters and areas agree.",
              )}
            </p>
            <ul>
              <li>{tr("Cạnh–cạnh–cạnh (CCC) · Ba cặp cạnh bằng nhau.", "SSS · Three equal pairs of sides.")}</li>
              <li>
                {tr(
                  "Cạnh–góc–cạnh (CGC) · Hai cặp cạnh bằng nhau và góc xen giữa bằng nhau.",
                  "SAS · Two equal pairs of sides with equal included angles.",
                )}
              </li>
              <li>
                {tr(
                  "Góc–cạnh–góc (GCG) · Một cạnh và hai góc kề tương ứng bằng nhau. Biết hai góc bất kỳ và một cạnh tương ứng cũng đủ vì tổng ba góc là 180°.",
                  "ASA · Equal corresponding sides and both adjacent angles. AAS also works since angles sum to 180°.",
                )}
              </li>
              <li>
                {tr(
                  "Hai tam giác vuông · Cạnh huyền và một cạnh góc vuông tương ứng bằng nhau cũng đủ theo Pythagore.",
                  "Right triangles · Equal hypotenuse and one corresponding leg suffice by Pythagoras.",
                )}
              </li>
            </ul>
            <h4>{tr("Đồng dạng", "Similarity")}</h4>
            <p>
              {tr(
                "Các góc tương ứng bằng nhau. Cạnh, đường cao, trung tuyến, phân giác trong tương ứng và chu vi cùng nhân k > 0. Diện tích nhân k². Khi k = 1 hai tam giác bằng nhau.",
                "Corresponding angles agree. Sides, altitudes, medians, internal angle bisectors and perimeters scale by k > 0. Areas scale by k². At k = 1 the triangles are congruent.",
              )}
            </p>
            <ul>
              <li>{tr("Góc–góc · Hai cặp góc bằng nhau.", "AA · Two pairs of equal angles.")}</li>
              <li>
                {tr(
                  "Cạnh–góc–cạnh · Hai cặp cạnh tỉ lệ và góc xen giữa bằng nhau.",
                  "SAS · Two proportional pairs of sides and equal included angles.",
                )}
              </li>
              <li>
                {tr(
                  "Cạnh–cạnh–cạnh · Ba cặp cạnh cùng tỉ lệ.",
                  "SSS · All three pairs of sides are proportional.",
                )}
              </li>
              <li>
                {tr(
                  "Tam giác vuông · Một góc nhọn bằng nhau hoặc cạnh huyền và một cạnh góc vuông tương ứng cùng tỉ lệ là đủ.",
                  "Right triangles · One matching acute angle or proportional hypotenuses and one pair of legs suffice.",
                )}
              </li>
            </ul>
            <p>
              {tr(
                "Cẩn thận với góc không xen giữa. Hai cạnh và một góc đối diện có thể cho hai tam giác khác nhau. Ba góc bằng nhau chỉ đảm bảo đồng dạng.",
                "An angle opposite one of two given sides can allow two triangles. Equal angles alone establish only similarity.",
              )}
            </p>
            <h4>{tr("Thử theo ba cạnh", "Try the three-side test")}</h4>
            <p>
              {tr(
                "Nhập cùng đơn vị. Máy ghép cạnh từ ngắn đến dài, hiển thị một cách ghép nếu có nhiều cách.",
                "Use one unit. Sides are matched shortest to longest, showing one pairing when several work.",
              )}
            </p>
            {[0, 3].map((start) => (
              <div className="read-switch" key={start}>
                {sides.slice(start, start + 3).map((name, j) => (
                  <label key={name}>
                    {name}{" "}
                    <input
                      style={{ width: "6em" }}
                      type="number"
                      min="0.000001"
                      max="1000000"
                      step="any"
                      value={values[start + j]}
                      onChange={(e) => set(values.map((v, i) => (i === start + j ? e.target.value : v)))}
                    />
                  </label>
                ))}
              </div>
            ))}
            <p aria-live="polite">
              {!result ? (
                tr(
                  "Dùng độ dài từ 10⁻⁶ đến 10⁶. Tổng hai cạnh nhỏ phải lớn hơn cạnh lớn nhất.",
                  "Use lengths from 10⁻⁶ to 10⁶. The shorter sides must sum to more than the longest.",
                )
              ) : result.kind === "different" ? (
                tr("Không đồng dạng vì ba tỉ số không bằng nhau.", "Not similar because the three ratios differ.")
              ) : (
                <>
                  {result.kind === "congruent"
                    ? tr("Bằng nhau và đồng dạng", "Congruent and similar")
                    : tr("Đồng dạng, không bằng nhau", "Similar, not congruent")}{" "}
                  · {result.matches.map(([i, j]) => sides[j] + "/" + sides[i]).join(" = ")} = k ≈{" "}
                  {fmt(result.ratio)}. {tr("Tỉ số diện tích", "Area ratio")} ≈ {fmt(result.ratio ** 2)}.
                </>
              )}
            </p>
          </details>
          <details>
            <summary>{tr("Đường tròn, cung và tiếp tuyến", "Circles, arcs and tangents")}</summary>
            <p>
              {tr(
                "Đường tròn tâm O gồm các điểm cách O một bán kính r > 0. Dây nối hai điểm trên đường tròn. Đường kính đi qua O, là dây dài nhất, d = 2r. Hình tròn gồm cả phần bên trong.",
                "A circle consists of points at radius r > 0 from O. A chord joins two points on it. A diameter passes through O and is the longest chord, d = 2r. A disk includes the interior.",
              )}
            </p>
            <ul>
              <li>
                {tr(
                  "Dây và cung · Hai đầu dây chia đường tròn thành hai cung. Trong cùng đường tròn, các dây bằng nhau chắn các cung nhỏ bằng nhau và cách đều tâm. Đường vuông góc từ tâm tới dây chia đôi dây. Đảo lại với dây không phải đường kính.",
                  "Chords and arcs · The endpoints determine two arcs. Equal chords in one circle subtend equal minor arcs and are equidistant from the center. A perpendicular from the center bisects a chord. The converse holds for a non-diameter chord.",
                )}
              </li>
              <li>
                {tr(
                  "Góc ở tâm theo cung đã chọn bằng số đo cung đó, kể cả góc lớn hơn 180°. Góc nội tiếp APB bằng nửa số đo cung AB không chứa P. Các đỉnh trên cùng một cung cho góc bằng nhau. Đổi sang cung kia cho góc bù.",
                  "The central angle along the chosen arc equals its measure, including reflex angles. Inscribed angle APB is half the arc AB excluding P. Vertices on one arc give equal angles. Moving to the other gives the supplementary angle.",
                )}
              </li>
              <li>
                {tr(
                  "Tam giác nội tiếp · Mỗi tam giác không suy biến có một đường tròn ngoại tiếp duy nhất. Tâm là giao hai đường trung trực. Góc chắn đường kính là góc vuông và ngược lại, cạnh huyền là đường kính.",
                  "Inscribed triangle · Every nondegenerate triangle has a unique circumcircle centered at the intersection of two perpendicular bisectors. An angle subtending a diameter is right. Conversely a right triangle has the hypotenuse as diameter.",
                )}
              </li>
              <li>
                {tr(
                  "Tứ giác lồi nội tiếp khi và chỉ khi một cặp góc đối có tổng 180°. Góc ngoài kề bù bằng góc trong đối diện. Hình chữ nhật luôn nội tiếp, hình thoi chỉ nội tiếp khi là hình vuông.",
                  "A convex quadrilateral is cyclic exactly when opposite angles are supplementary. An exterior angle equals the opposite interior angle. Rectangles are cyclic. A rhombus is cyclic only if square.",
                )}
              </li>
              <li>
                {tr(
                  "Tiếp tuyến tại A trên đường tròn vuông góc OA và ngược lại. Từ điểm T ngoài đường tròn có hai tiếp tuyến, TA = TB và TA² = TO² − r². Góc giữa tia tiếp tuyến và dây bằng nửa số đo cung bị chắn trong góc đó.",
                  "The tangent at A on the circle is perpendicular to OA and conversely. From exterior T there are two tangents with TA = TB and TA² = TO² − r². A tangent–chord angle equals half its intercepted arc.",
                )}
              </li>
            </ul>
            <div className="read-switch">
              <label>
                {tr("Bán kính", "Radius")} r (cm){" "}
                <input
                  type="number"
                  min="0.000001"
                  max="1000000"
                  style={{ width: "6em" }}
                  step="any"
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                />
              </label>
              <label>
                {tr("Cung AB", "Arc AB")} θ = {angle}°{" "}
                <input
                  type="range"
                  min="10"
                  max="350"
                  step="5"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                />
              </label>
            </div>
            <svg
              viewBox="0 0 200 200"
              width="240"
              style={{ maxWidth: "100%" }}
              role="img"
              aria-label={tr("Góc APB chắn cung tô đậm", "APB intercepts the highlighted arc")}
            >
              <g fill="none" stroke="currentColor">
                <circle cx="100" cy="100" r="74" />
                <path d={`M100 26 L${px} ${py} L${x} ${y} Z`} />
                <path strokeDasharray="4 3" d={`M100 26 V100 L${x} ${y}`} />
                <path d={`M100 26 A74 74 0 ${angle > 180 ? 1 : 0} 1 ${x} ${y}`} stroke="#0d9488" strokeWidth="5" />
              </g>
              <g fill="currentColor" fontSize="11" textAnchor="middle">
                <text x="100" y="15">
                  A
                </text>
                <text x="106" y="111">
                  O
                </text>
                <text x={100 + 1.16 * (px - 100)} y={104 + 1.16 * (py - 100)}>
                  P
                </text>
                <text x={100 + 1.16 * (x - 100)} y={104 + 1.16 * (y - 100)}>
                  B
                </text>
              </g>
            </svg>
            <p>
              ∠APB = θ/2 = {angle / 2}° · {tr("Đỉnh trên cung kia", "Vertex on opposite arc")} · {180 - angle / 2}°
            </p>
            {m ? (
              <ul aria-live="polite">
                <li>d = 2r ≈ {fmt(Number(radius) * 2)} cm</li>
                <li>
                  {tr("Chu vi đường tròn", "Circumference")} · C = πd = 2πr ≈ {fmt(m.circumference)} cm
                </li>
                <li>
                  {tr("Diện tích hình tròn", "Disk area")} · S = πr² ≈ {fmt(m.area)} cm²
                </li>
                <li>
                  {tr("Dây", "Chord")} AB = 2r sin(θ/2) ≈ {fmt(m.chord)} cm
                </li>
                <li>
                  {tr("Độ dài cung", "Arc length")} = C × θ/360° ≈ {fmt(m.arc)} cm
                </li>
                <li>
                  {tr("Diện tích quạt", "Sector area")} = S × θ/360° ≈ {fmt(m.sector)} cm²
                </li>
              </ul>
            ) : (
              <p>{tr("Bán kính phải từ 10⁻⁶ đến 10⁶ cm.", "Radius must be between 10⁻⁶ and 10⁶ cm.")}</p>
            )}
          </details>
        </>
      )}
    </details>
  );
}
