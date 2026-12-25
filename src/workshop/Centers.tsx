import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton, polygonStudy } from "./FigureStudy.tsx";
import { midpoint, foot, type Pt } from "./plane.ts";
import { construction, distance, grade } from "./triangleCenters.ts";

export function Centers({ explore = false }: { explore?: boolean }) {
  const vi = useLang() === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [x, X] = useState(190),
    [goal, G] = useState(0),
    [tool, T] = useState(0),
    [ids, set] = useState<number[]>([]),
    [cursor, jump] = useState(0);
  const titles = vi
    ? ["Trọng tâm G", "Trực tâm H", "Tâm nội tiếp I", "Tâm ngoại tiếp O"]
    : ["Centroid G", "Orthocenter H", "Incenter I", "Circumcenter O"];
  const tools = vi
    ? [
        "Trung tuyến",
        "Đường cao",
        "Phân giác trong",
        "Trung trực cạnh đối diện",
      ]
    : ["Median", "Altitude", "Internal bisector", "Opposite side bisector"];
  const { centers, lines, vertex } = construction(x);
  const [g, h, , o] = centers as [Pt, Pt, Pt, Pt],
    n = midpoint(o, h);
  const active = ids.slice(0, cursor),
    { p, equal, proved } = grade(x, goal, active);
  const label = (i: number) => tools[Math.floor(i / 3)] + " · " + "ABC"[i % 3];
  const point = (p: Pt, name: string) => (
    <g key={name}>
      <circle cx={p.x} cy={p.y} r="4" fill="#0c8873" />
      <text x={p.x + 6} y={p.y - 5} fill="currentColor">
        {name}
      </text>
    </g>
  );
  const nine = vertex.flatMap((a, i) => {
    const b = vertex[(i + 1) % 3]!,
      c = vertex[(i + 2) % 3]!;
    return [midpoint(b, c), foot(b, c, a), midpoint(h, a)];
  });
  return (
    <section className="geometryStudio">
      <h2>
        {explore
          ? t(
              "Đường thẳng Euler và đường tròn chín điểm",
              "Euler line and nine-point circle",
            )
          : t("Dựng tâm tam giác", "Construct a triangle center")}
      </h2>
      <StudyButton data={polygonStudy("△ABC",vertex,vi)}/>
      {!explore && (
        <div className="read-switch">
          {titles.map((s, i) => (
            <button
              key={s}
              aria-pressed={goal === i}
              onClick={() => {
                G(i);
                set([]);
                jump(0);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <div className="studioGrid">
        <div>
          <svg
            viewBox="0 0 480 320"
            width="100%"
            role="img"
            aria-label={explore ? "O G H N" : "ABC"}
          >
            <polygon
              points={vertex.map((q) => [q.x, q.y]).join(" ")}
              stroke="currentColor"
              fill="#1896af20"
            />
            {explore ? (
              <>
                <line
                  x1={o.x}
                  y1={o.y}
                  x2={h.x}
                  y2={h.y}
                  stroke="#a072e1"
                  strokeWidth="2"
                />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={distance(o, vertex[0]!) / 2}
                  fill="none"
                  stroke="#cd7816"
                  strokeWidth="2"
                />
                {nine.map((q, i) => (
                  <circle key={i} cx={q.x} cy={q.y} r="3" fill="#cd7816" />
                ))}
                {[g, h, o, n].map((q, i) => point(q, "GHON"[i]!))}
              </>
            ) : (
              <>
                {active.map((i) => {
                  const [a, b] = lines[i]!,
                    dx = b.x - a.x,
                    dy = b.y - a.y,
                    s = 600 / Math.hypot(dx, dy);
                  return (
                    <line
                      key={i}
                      x1={a.x - s * dx}
                      y1={a.y - s * dy}
                      x2={a.x + s * dx}
                      y2={a.y + s * dy}
                      stroke="#178779"
                      strokeDasharray="7 4"
                    />
                  );
                })}
                {p && point(p, "P")}
              </>
            )}
            {vertex.map((q, i) => point(q, "ABC"[i]!))}
          </svg>
          <label>
            {t("Dịch C", "Move C")} · {x}
            <input
              type="range"
              min="125"
              max="355"
              value={x}
              onChange={(e) => X(+e.target.value)}
            />
          </label>
        </div>
        <aside>
          {explore ? (
            <>
              <p>
                OG ≈ {distance(o, g).toFixed(2)} · GH ≈{" "}
                {distance(g, h).toFixed(2)}
              </p>
              <p>
                {t(
                  "O là tâm ngoại tiếp, G là trọng tâm, H là trực tâm. N là trung điểm OH. Dịch C để quan sát ba trung điểm cạnh, ba chân đường cao và ba trung điểm từ H đến các đỉnh.",
                  "O is the circumcenter, G the centroid, H the orthocenter and N the midpoint of OH. Move C to track side midpoints, altitude feet and the midpoints from H to the vertices.",
                )}
              </p>
              <details>
                <summary>{t("Chứng minh", "Proof")}</summary>
                {t(
                  "Lấy O làm gốc. Đặt H = A+B+C theo vector. Vì (H−A)·(B−C) = |B|²−|C|² = 0 và tương tự ở B, C nên H là trực tâm. G = H/3, suy ra GH = 2OG. Phép vị tự tâm H tỉ số 1/2 đưa đường tròn ngoại tiếp thành đường tròn tâm N bán kính R/2 qua ba trung điểm HA, HB, HC. Trung điểm BC là (H−A)/2 nên cũng cách N một khoảng R/2. Đường tròn có đường kính nối trung điểm BC và trung điểm HA chứa chân đường cao từ A vì AH vuông góc BC. Lặp lại cho B, C. Một số điểm có thể trùng nhau.",
                  "Use O as origin. H = A+B+C satisfies (H−A)·(B−C) = |B|²−|C|² = 0 and likewise at B and C. Thus H is the orthocenter and G = H/3. Dilation about H by 1/2 sends the circumcircle to center N with radius R/2 through the midpoints of HA, HB, HC. The midpoint (H−A)/2 of BC is also R/2 from N. This point and the midpoint of HA form a diameter, so the foot from A lies on the circle by perpendicularity. Repeat cyclically. Some points may coincide.",
                )}
              </details>
            </>
          ) : (
            <>
              <p>
                {t(
                  "Chọn công cụ rồi chọn đỉnh. Dựng hai đường để lấy giao điểm P.",
                  "Choose a tool and vertex twice to intersect two lines at P.",
                )}
              </p>
              <select
                aria-label={t("Loại đường", "Line type")}
                value={tool}
                onChange={(e) => T(+e.target.value)}
              >
                {tools.map((v, i) => (
                  <option key={i} value={i}>
                    {v}
                  </option>
                ))}
              </select>
              <div className="read-switch">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    disabled={cursor === 2 || active.includes(tool * 3 + i)}
                    onClick={() => {
                      set([...active, tool * 3 + i]);
                      jump(cursor + 1);
                    }}
                  >
                    {"ABC"[i]}
                  </button>
                ))}
              </div>
              <p role="status">
                {cursor === 2 &&
                  (proved
                    ? t(
                        "Đúng với mọi tam giác không suy biến.",
                        "Valid for every nondegenerate triangle.",
                      )
                    : equal
                      ? t(
                          "Trùng vị trí ở hình này. Hãy dịch C để thử lại.",
                          "Coincides here. Move C to test.",
                        )
                      : p
                        ? t(
                            "Giao điểm chưa đúng. Thử đổi đường dựng.",
                            "Wrong intersection. Try another line.",
                          )
                        : t(
                            "Không có giao điểm duy nhất.",
                            "No unique intersection.",
                          ))}
              </p>
              <details>
                <summary>{t("Gợi ý", "Hint")}</summary>
                {tools[goal]} × 2
              </details>
              <button disabled={!cursor} onClick={() => jump(cursor - 1)}>
                ↶
              </button>
              <button
                disabled={cursor === ids.length}
                onClick={() => jump(cursor + 1)}
              >
                ↷
              </button>
              {ids.map((i, j) => (
                <div key={i}>
                  <button aria-pressed={j < cursor} onClick={() => jump(j + 1)}>
                    {j + 1}. {label(i)}
                  </button>
                </div>
              ))}
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
