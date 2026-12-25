import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton, polygonStudy, diskStudy } from "./FigureStudy.tsx";
import { midpoint, intersectLines, type Pt } from "./plane.ts";

export function CircleTask() {
  const vi = useLang() === "vi",
    t = (v: string, e: string) => (vi ? v : e);
  const [x, move] = useState(225);
  const [steps, set] = useState<number[]>([]),
    [cursor, jump] = useState(0);
  const [hint, reveal] = useState(0);
  const a = { x: 140, y: 230 },
    b = { x: 340, y: 230 },
    c = { x, y: 70 };
  const tools = ["AB", "BC", "CA"]
    .map((s) => t("Trung trực ", "Bisect ") + s)
    .concat([
      t("Trung tuyến từ C", "Median from C"),
      t("Lấy giao điểm O", "Intersect at O"),
      t("Vẽ (O, OA)", "Draw (O, OA)"),
    ]);
  const lines = [
    [a, b],
    [b, c],
    [c, a],
  ].map(([p, q]) => {
    const m = midpoint(p!, q!);
    return [m, { x: m.x + p!.y - q!.y, y: m.y + q!.x - p!.x }] as const;
  });
  lines.push([c, midpoint(a, b)]);
  const active = steps.slice(0, cursor);
  const drawn = active.filter((i) => i < 4);
  const [l, r] = drawn.map((i) => lines[i]!);
  const o =
    active.includes(4) && l && r
      ? intersectLines(l[0], l[1], r[0], r[1])
      : null;
  const distance = (p: Pt) => (o ? Math.hypot(p.x - o.x, p.y - o.y) : 0);
  const done = active.includes(5) && o;
  const equal = [b, c].every((q) => Math.abs(distance(q) - distance(a)) < 1e-6);
  return (
    <section className="geometryStudio">
      <h2>
        {t(
          "Dựng đường tròn ngoại tiếp ABC",
          "Construct the circumcircle of ABC",
        )}
      </h2>
      <StudyButton data={polygonStudy("△ABC",[a,b,c],vi)}/>
      {done && equal && <StudyButton data={diskStudy(t("Ngoại tiếp","Circumcircle"),distance(a))}/>}
      <p>
        {t(
          "Chọn hai đường, lấy giao điểm rồi dùng compa. Dịch C để thử lại.",
          "Choose two lines, intersect them, then use the compass. Move C to test.",
        )}
      </p>
      <div className="studioGrid">
        <div>
          <svg viewBox="0 0 480 330" width="100%" role="img" aria-label="ABC">
            <polygon
              points={`140,230 340,230 ${x},70`}
              fill="#168abb20"
              stroke="currentColor"
            />
            {drawn.map((i) => {
              const [p, q] = lines[i]!,
                dx = q.x - p.x,
                dy = q.y - p.y;
              return (
                <line
                  key={i}
                  x1={p.x - 5 * dx}
                  y1={p.y - 5 * dy}
                  x2={p.x + 5 * dx}
                  y2={p.y + 5 * dy}
                  stroke="#198974"
                  strokeDasharray="6 3"
                />
              );
            })}
            {done && (
              <circle
                cx={done.x}
                cy={done.y}
                r={distance(a)}
                fill="none"
                stroke="#df7a19"
                strokeWidth="2"
              />
            )}
            {[a, b, c, o].map(
              (p, i) =>
                p && (
                  <g key={i} transform={`translate(${p.x} ${p.y})`}>
                    <circle r="4" fill="#147bb9" />
                    <text x="7" y="-6" fill="currentColor">
                      {"ABCO"[i]}
                    </text>
                  </g>
                ),
            )}
          </svg>
          <label>
            {t("Dịch C", "Move C")}
            <input
              type="range"
              min="130"
              max="350"
              value={x}
              onChange={(e) => move(+e.target.value)}
            />
          </label>
        </div>
        <aside>
          <div className="read-switch">
            {tools.map((s, i) => (
              <button
                key={i}
                disabled={
                  active.includes(i) ||
                  (i < 4
                    ? drawn.length >= 2
                    : i === 4
                      ? drawn.length !== 2
                      : !o)
                }
                onClick={() => {
                  set([...active, i]);
                  jump(cursor + 1);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <p role="status">
            {done
              ? equal
                ? drawn.every((i) => i < 3)
                  ? t(
                      "Đúng. O thuộc hai trung trực nên OA = OB = OC với mọi vị trí C trên thanh trượt.",
                      "Correct. Two perpendicular bisectors guarantee OA = OB = OC throughout the slider.",
                    )
                  : t(
                      "Đúng ở vị trí này. Dịch C để thử tính tổng quát.",
                      "Correct here. Move C to test generality.",
                    )
                : t(
                    "Ba bán kính khác nhau. Hãy thử lại với hai trung trực.",
                    "The radii differ. Try two perpendicular bisectors.",
                  )
              : active.includes(4) && !o
                ? t("Không có giao điểm duy nhất.", "No unique intersection.")
                : ""}
          </p>
          {o && (
            <p>
              {[a, b, c]
                .map((p, i) => "O" + "ABC"[i] + " ≈ " + distance(p).toFixed(2))
                .join(" · ")}
            </p>
          )}
          <button disabled={hint === 3} onClick={() => reveal(hint + 1)}>
            {t("Gợi ý", "Hint")} {hint}/3
          </button>
          <p>
            {
              [
                null,
                t(
                  "O phải cách đều A và B.",
                  "O must be equidistant from A and B.",
                ),
                t(
                  "O nằm trên trung trực AB.",
                  "O lies on the perpendicular bisector of AB.",
                ),
                t(
                  "Giao hai trung trực AB và BC cho OA = OB = OC.",
                  "Intersect the perpendicular bisectors of AB and BC for OA = OB = OC.",
                ),
              ][hint]
            }
          </p>
        </aside>
      </div>
      <div className="read-switch">
        <button disabled={!cursor} onClick={() => jump(cursor - 1)}>
          ↶
        </button>
        <button
          disabled={cursor === steps.length}
          onClick={() => jump(cursor + 1)}
        >
          ↷
        </button>
        <button onClick={() => jump(0)}>{t("Về đầu", "Rewind")}</button>
        {steps.map((s, i) => (
          <button
            key={i}
            aria-pressed={cursor === i + 1}
            onClick={() => jump(i + 1)}
          >
            {i + 1}. {tools[s]}
          </button>
        ))}
      </div>
    </section>
  );
}
