import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton } from "./FigureStudy.tsx";
export function Pythagoras() {
  const vi = useLang() === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [a, A] = useState(3),
    [b, B] = useState(4),
    [split, toggle] = useState(false);
  const s = a + b;
  return (
    <section className="geometryStudio">
      <h2>
        {t("Pythagoras bằng cách ghép hình", "Pythagoras by rearrangement")}
      </h2>
      <StudyButton data={{title:"Pythagoras",given:"a = "+a+" · b = "+b+" · γ = 90°",tasks:[["c",Math.hypot(a,b),"c = √(a²+b²)"]]}}/>
      <div className="studioGrid">
        <div>
          <svg
            viewBox={`-0.3 -0.3 ${s + 0.6} ${s + 0.6}`}
            width="100%"
            style={{ maxHeight: 420 }}
            role="img"
            aria-label={t(
              "Bốn tam giác vuông bằng nhau trong hình vuông",
              "Four congruent right triangles inside a square",
            )}
          >
            <rect
              width={s}
              height={s}
              fill="#ffb756"
              stroke="currentColor"
              strokeWidth=".03"
            />
            {split
              ? [
                  [
                    [a, 0],
                    [s, 0],
                    [s, a],
                  ],
                  [
                    [a, 0],
                    [a, a],
                    [s, a],
                  ],
                  [
                    [0, a],
                    [a, a],
                    [0, s],
                  ],
                  [
                    [a, s],
                    [a, a],
                    [0, s],
                  ],
                ].map((ps, i) => (
                  <polygon
                    key={i}
                    points={ps.join(" ")}
                    fill="#78c5c1"
                    stroke="#153850"
                    strokeWidth=".035"
                  />
                ))
              : [0, 90, 180, 270].map((r) => (
                  <polygon
                    key={r}
                    points={`0,0 ${a},0 0,${b}`}
                    transform={`rotate(${r} ${s / 2} ${s / 2})`}
                    fill="#78c5c1"
                    stroke="#153850"
                    strokeWidth=".035"
                  />
                ))}
            {(split
              ? [
                  [a / 2, a / 2, "a²"],
                  [a + b / 2, a + b / 2, "b²"],
                ]
              : [[s / 2, s / 2, "c²"]]
            ).map(([x, y, label]) => (
              <text
                key={label}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                style={{ fontSize: ".6px" }}
                fill="#502b07"
              >
                {label}
              </text>
            ))}
          </svg>
        </div>
        <aside>
          {[a, b].map((v, i) => (
            <label key={i}>
              {"ab"[i]} = {v}
              <input
                type="range"
                min="1"
                max="9"
                value={v}
                onChange={(e) => (i ? B : A)(+e.target.value)}
              />
            </label>
          ))}
          <button onClick={() => toggle(!split)}>
            {split
              ? t("Ghép lại thành c²", "Show c²")
              : t("Ghép thành a² và b²", "Show a² and b²")}
          </button>
          <p>
            {a}² + {b}² = {a * a + b * b} = c²
          </p>
          <p>
            {t(
              "Dự đoán diện tích màu cam trước khi đổi cách ghép. Điều gì được giữ nguyên?",
              "Predict the orange area before rearranging. What stays the same?",
            )}
          </p>
          <details>
            <summary>{t("Chứng minh", "Proof")}</summary>
            <p>
              {t(
                "Với a, b > 0, cả hai cách đều đặt bốn tam giác vuông bằng nhau vào hình vuông cạnh a + b. Ở cách đầu, bốn cạnh trong đều là cạnh huyền c. Hai góc nhọn của tam giác có tổng 90° nên mỗi góc trong của vùng cam bằng 180° − 90° = 90°. Vùng này là hình vuông cạnh c. Ở cách sau, phần còn lại là hai hình vuông cạnh a và b. Trừ cùng diện tích bốn tam giác khỏi cùng một diện tích ban đầu cho c² = a² + b².",
                "For a, b > 0 both layouts put four congruent right triangles inside a square of side a + b. In the first, all four inner sides are hypotenuses of length c. The acute angles sum to 90°, leaving each orange corner at 180° − 90° = 90°. The gap is a square of side c. In the second layout the gaps are squares of sides a and b. Removing the same four triangle areas gives c² = a² + b².",
              )}
            </p>
          </details>
          <details>
            <summary>
              {t("Thử sức với hai cạnh góc vuông 5 và 12", "Try legs 5 and 12")}
            </summary>
            c = √(25 + 144) = 13
          </details>
        </aside>
      </div>
    </section>
  );
}
