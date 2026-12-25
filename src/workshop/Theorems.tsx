import {K12Library} from "./K12Library.tsx";
﻿import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton } from "./FigureStudy.tsx";
import { Centers } from "./Centers.tsx";
import { Pythagoras } from "./Pythagoras.tsx";
export function Theorems() {
  const vi = useLang() === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [i, I] = useState(0),
    [values, setValues] = useState<Record<number, number>>({});
  const entries = [
    ["Pythagoras"],
    [t("Euler và chín điểm", "Euler and nine points")],
    [
      "Thales",
      t(
        "D trên AB, E trên AC, DE ∥ BC trong tam giác ABC. Hai góc tương ứng bằng nhau nên ADE đồng dạng ABC. Vậy AD/AB = AE/AC = DE/BC = k. Diện tích tỉ lệ k².",
        "For D on AB and E on AC with DE ∥ BC, corresponding angles give similar triangles ADE and ABC. Hence AD/AB = AE/AC = DE/BC = k. Areas scale by k².",
      ),
    ],
    [
      t("Định lý sin và cosin", "Sine and cosine laws"),
      t(
        "Trong tam giác ABC đặt a, b, c đối diện A, B, C. Từ 2S = bc sin A = ca sin B = ab sin C, chia cho abc rồi lấy nghịch đảo được a/sin A = b/sin B = c/sin C. Đặt A tại gốc, B(c,0), C(b cos A,b sin A). Bình phương BC cho a² = b²+c²−2bc cos A.",
        "Let a,b,c be opposite A,B,C in a triangle. Divide 2S = bc sin A = ca sin B = ab sin C by abc and invert for a/sin A = b/sin B = c/sin C. With A at the origin, B(c,0), C(b cos A,b sin A), squaring BC gives a² = b²+c²−2bc cos A.",
      ),
    ],
    [
      "Ceva",
      t(
        "AD, BE, CF đồng quy tại P bên trong tam giác, D, E, F trên các cạnh đối diện. BD/DC = S(ABP)/S(ACP) vì hai tam giác này chung đáy AP và khoảng cách từ B, C đến AP tỉ lệ BD, DC. Nhân ba đẳng thức theo chu kỳ, các diện tích triệt tiêu. Chiều đảo suy ra từ tính duy nhất của điểm chia cạnh theo tỉ số dương.",
        "For concurrent cevians AD, BE, CF through an interior P, BD/DC = area(ABP)/area(ACP) since the heights to AP are proportional to BD and DC. Multiply cyclically to cancel the areas. Conversely intersect two cevians and use uniqueness of positive division on the third side.",
      ),
    ],
    [
      "Menelaus",
      t(
        "Đường thẳng cắt BC, CA, AB tại D, E, F, tránh các đỉnh, với đúng một điểm ngoài cạnh. Gọi khoảng cách từ A,B,C đến đường cắt là u,v,w. Từ tam giác đồng dạng BD/DC = v/w, CE/EA = w/u, AF/FB = u/v theo độ dài. Tích bằng 1. Đây là phiên bản không dùng đoạn có hướng.",
        "A transversal meets BC, CA, AB at D,E,F away from the vertices with exactly one exterior point. For distances u,v,w of A,B,C to the line, similar triangles give unsigned ratios BD/DC = v/w, CE/EA = w/u, AF/FB = u/v. Their product is one.",
      ),
    ],
    [
      t("Ba đường vuông góc", "Three perpendiculars"),
      t(
        "Gọi H là hình chiếu của S lên đáy, A khác H trên đáy. Với vector chỉ phương u của đường thẳng qua A trong đáy, u·HS = 0. Vì AS = AH + HS nên u·AS = u·AH. Do đó vuông góc với AS tương đương vuông góc với AH.",
        "Let H project S onto the base, with A distinct from H on that plane. For direction u through A in the base, u·HS = 0. Since AS = AH + HS, u·AS = u·AH. Thus perpendicularity to AS and AH are equivalent.",
      ),
    ],
    [
      t("Cavalieri, chóp và nón", "Cavalieri, pyramids and cones"),
      t(
        "Hai khối có diện tích lát cắt bằng nhau ở mọi độ cao trong cùng khoảng thì tích phân diện tích theo chiều cao bằng nhau. Với chóp hoặc nón cao h > 0, diện tích đáy B, lát song song cách đỉnh x có diện tích B(x/h)² do đồng dạng. Tích phân từ 0 tới h cho Bh/3.",
        "Bodies with equal slice areas at every height over the same interval have equal integrals of area. For a pyramid or cone of height h > 0 and base area B, a section at distance x from the apex has area B(x/h)² by similarity. Integrating from 0 to h gives Bh/3.",
      ),
    ],
    [
      t("Thể tích cầu", "Sphere volume"),
      t(
        "Với bán kính R > 0, tại độ cao z so với tâm, Pythagoras cho diện tích lát cắt π(R²−z²). Đây cũng là diện tích lát của trụ bán kính R cao 2R bỏ hai nón có đỉnh chung tại tâm và đáy là hai đáy trụ. Cavalieri cho V = 2πR³ − 2πR³/3 = 4πR³/3.",
        "At height z from the center, Pythagoras gives area π(R²−z²). A cylinder of radius R > 0 and height 2R with two cones removed, both with apex at the center and bases at the ends, has the same slices. Cavalieri gives V = 2πR³ − 2πR³/3 = 4πR³/3.",
      ),
    ],
    [
      t("Hai đường chéo nhau", "Skew lines"),
      t(
        "Với hai đường chéo nhau qua A, B có hướng u, v, đặt n = u × v ≠ 0. Mọi đoạn nối hai đường có cùng hình chiếu có hướng lên n vì n vuông góc cả u và v. Có thể triệt tiêu phần song song với mặt phẳng sinh bởi u, v bằng cách dịch hai đầu theo hai hướng đó. Độ dài nhỏ nhất bằng |AB·n|/|n|.",
        "For skew lines through A,B with directions u,v let n = u × v ≠ 0. All connecting segments have the same signed projection on n. Moving the endpoints along u and v cancels the component in their span, so the minimum length is |AB·n|/|n|.",
      ),
    ],
  ];
  // Each theorem has its own parameter, units and remembered setting.
  const controls: Record<number, [string, number, number, number, number]> = {
    2: ["AD/AB", 0.01, 0.99, 0.01, 0.4],
    3: [t("Góc A (°)", "Angle A (°)"), 1, 179, 1, 60],
    4: ["BD/DC", 0.1, 10, 0.1, 1],
    5: ["BD/DC", 0.1, 10, 0.1, 1],
    7: [t("Khoảng cách từ đỉnh x/h", "Distance from apex x/h"), 0, 1, 0.01, 0.4],
    8: [t("Độ cao z so với tâm", "Height z from center"), -1, 1, 0.01, 0.4],
    9: [t("Độ cao của B", "Height of B"), -5, 5, 0.1, 1],
  };
  const [label, min, max, step, initial] = controls[i] ?? ["", 0, 1, 1, 0];
  const k = values[i] ?? initial;
  const n = (x: number) => +x.toFixed(4);
  const angle = (k * Math.PI) / 180;
  const examples:Record<number,[string,string,number,string]>={
    2:["BC = 10 · DE ∥ BC · AD/AB = "+k,"DE",10*k,"DE/BC = AD/AB"],
    3:["b = 3 · c = 4 · A = "+k+"°","a",Math.sqrt(25-24*Math.cos(angle)),"a² = b²+c²−2bc cos A"],
    4:["BD/DC = "+k+" · CE/EA = 2","AF/FB",1/(2*k),"BD/DC × CE/EA × AF/FB = 1"],
    5:["BD/DC = "+k+" · CE/EA = 2 · "+t("E ngoài CA","E outside CA"),"AF/FB",1/(2*k),"|BD/DC × CE/EA × AF/FB| = 1"],
    7:["B = 12 · x/h = "+k,"S",12*k*k,"S = B(x/h)²"],
    8:["R = 1 · z = "+k,"S",Math.PI*(1-k*k),"S = π(R²−z²)"],
    9:["A(0,0,0) B(1,1,"+k+") u(1,0,0) v(0,1,0)","d",Math.abs(k),"d = |AB·(u×v)| / ‖u×v‖"]
  };
  const ex=examples[i];
  return (
    <div className="geometryStudio">
      <K12Library/>
      <select aria-label={t("Định lý", "Theorem")} value={i} onChange={(e) => I(+e.target.value)}>
        {entries.map(([s], j) => (
          <option key={j} value={j}>
            {s}
          </option>
        ))}
      </select>
      {i === 0 ? (
        <Pythagoras />
      ) : i === 1 ? (
        <Centers explore />
      ) : (
        <>
          <h2>{entries[i]![0]}</h2>
          {ex && <StudyButton data={{title:entries[i]![0]!,given:ex[0],tasks:[[ex[1],ex[2],ex[3]]]}}/>}
          {i === 6 ? (
            <Perpendiculars />
          ) : (
            <>
              <label>
                {label} · {k}
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={k}
                  onChange={(e) => setValues({ ...values, [i]: +e.target.value })}
                />
              </label>
              <p>
                {
                  [
                    "",
                    "",
                    `BC = 10 · DE ≈ ${n(10 * k)} · S(ADE)/S(ABC) ≈ ${n(k * k)}`,
                    `b = 3, c = 4, A = ${k}° · a ≈ ${n(Math.sqrt(25 - 24 * Math.cos(angle)))}`,
                    ...[4, 5].map(
                      (j) =>
                        `BD/DC = ${k}, CE/EA = 2, AF/FB ≈ ${n(1 / (2 * k))} · Π = 1` +
                        (j === 5 ? t(" (E nằm ngoài đoạn CA)", " (E outside segment CA)") : ""),
                    ),
                    "",
                    `B = 12, x/h = ${k} · S = ${n(12 * k * k)}`,
                    `R = 1, z = ${k} · S ≈ ${n(Math.PI * (1 - k * k))}`,
                    `A=(0,0,0), B=(1,1,${k}), u=(1,0,0), v=(0,1,0) · d = ${Math.abs(k)}` +
                      (k === 0 ? t(" · Hai đường cắt nhau.", " · The lines intersect.") : ""),
                  ][i]
                }
              </p>
            </>
          )}
          <details>
            <summary>{t("Chứng minh", "Proof")}</summary>
            <p>{entries[i]![1]}</p>
          </details>
        </>
      )}
    </div>
  );
}

function Perpendiculars() {
  const vi = useLang() === "vi";
  const [angle, turn] = useState(90);
  const [height, lift] = useState(3);
  const rad = (angle * Math.PI) / 180;
  // A = (0,0,0), H = (4,0,0), S = (4,0,h). Oblique projection of the base.
  const dx = 132 * Math.cos(rad) - 46 * Math.sin(rad);
  const dy = 82 * Math.sin(rad);
  const z = 215 - 20 * height;
  const product = +(4 * Math.cos(rad)).toFixed(4);
  return (
    <div className="studioGrid">
      <StudyButton data={{title:vi?"Ba đường vuông góc":"Three perpendiculars",given:"AH = 4 · SH ⟂ (Oxy) · SH = "+height+" · AH ⊂ (Oxy)",tasks:[["AS",Math.hypot(4,height),"AS² = AH² + SH²"]]}}/>
      <svg
        viewBox="0 0 520 330"
        role="img"
        aria-label={
          vi
            ? "Đường qua A có hướng u và hình chiếu AH của AS trên đáy"
            : "Line through A with direction u and projection AH of AS on the base"
        }
      >
        <polygon points="85,125 505,125 422,306 2,306" fill="#309d8f" fillOpacity=".12" stroke="#268e81" />
        <path d={`M180 215 H378 V${z}`} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        <path d={`M180 215 L378 ${z}`} stroke="#c57516" strokeWidth="3" />
        <line x1={180 - dx} y1={215 - dy} x2={180 + dx} y2={215 + dy} stroke="var(--accent)" strokeWidth="3" />
        <path d="M365 215 v-12 h13" stroke="currentColor" fill="none" />
        {angle === 90 && <path d="M198 215 l-6 11 h-18" fill="none" stroke="var(--accent)" />}
        <g fill="currentColor">
          <circle cx="180" cy="215" r="4" />
          <circle cx="378" cy="215" r="4" />
          <circle cx="378" cy={z} r="4" />
          <text x="166" y="203">
            A
          </text>
          <text x="388" y="230">
            H
          </text>
          <text x="388" y={z}>
            S
          </text>
          <text x={180 + dx} y={235 + dy}>
            u
          </text>
        </g>
      </svg>
      <aside>
        <label>
          {vi ? "Góc giữa u và AH" : "Angle between u and AH"} · {angle}°
          <input type="range" min="0" max="180" value={angle} onChange={(e) => turn(+e.target.value)} />
        </label>
        <label>
          HS · {height}
          <input type="range" min="1" max="9" value={height} onChange={(e) => lift(+e.target.value)} />
        </label>
        <div className="read-switch">
          <button type="button" onClick={() => turn(90)}>
            {vi ? "Dựng vuông góc" : "Set perpendicular"}
          </button>
        </div>
        <p>AH = 4 · ‖u‖ = 1</p>
        <p role="status">
          u·AH = u·AS = 4 cos({angle}°) {angle % 30 === 0 && Number.isInteger(product) ? "=" : "≈"} {product}
          <br />
          {angle === 90
            ? "u ⟂ AH, u ⟂ AS"
            : vi
              ? "Cả hai tích vô hướng đều khác 0."
              : "Both dot products are nonzero."}
        </p>
      </aside>
    </div>
  );
}
