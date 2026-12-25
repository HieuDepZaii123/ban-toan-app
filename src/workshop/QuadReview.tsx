import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { t } from "../lib/text.ts";
import { classifyQuad } from "./quadrilateral.ts";

const shapes = [
  [
    "trapezoid",
    "Hình thang",
    "Trapezoid",
    "Ít nhất một cặp cạnh đối song song. Hai góc kề cùng một cạnh bên bù nhau.",
    "At least one parallel pair. Interior angles along either leg sum to 180°.",
    "10,80 110,80 85,20 45,20",
  ],
  [
    "parallelogram",
    "Hình bình hành",
    "Parallelogram",
    "Hai cặp cạnh đối song song. Các cạnh đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường.",
    "Two parallel pairs. Opposite sides are equal and diagonals bisect each other.",
    "10,80 85,80 110,20 35,20",
  ],
  [
    "rhombus",
    "Hình thoi",
    "Rhombus",
    "Hình bình hành có hai cạnh kề bằng nhau. Bốn cạnh bằng nhau, hai đường chéo vuông góc và phân giác các góc ở đỉnh.",
    "A parallelogram with equal adjacent sides. All sides are equal and the perpendicular diagonals bisect vertex angles.",
    "10,50 60,80 110,50 60,20",
  ],
  [
    "rectangle",
    "Hình chữ nhật",
    "Rectangle",
    "Hình bình hành có một góc vuông. Cả bốn góc vuông và hai đường chéo bằng nhau.",
    "A parallelogram with a right angle. All angles are right and diagonals are equal.",
    "10,80 110,80 110,20 10,20",
  ],
  [
    "square",
    "Hình vuông",
    "Square",
    "Vừa là hình thoi vừa là hình chữ nhật. Bốn cạnh bằng nhau, bốn góc vuông, hai đường chéo bằng nhau và vuông góc.",
    "Both a rhombus and a rectangle. Four equal sides, four right angles and equal perpendicular diagonals.",
    "30,80 90,80 90,20 30,20",
  ],
] as const;
type Quad = ReturnType<typeof classifyQuad>;
export function QuadReview({ result, labels }: { result?: Quad; labels?: string[] }) {
  const lang = useLang();
  const tr = (a: string, b: string) => t(lang, a, b);
  const [selected, select] = useState(0);
  const index = shapes.findIndex((s) => s[0] === result?.kind);
  const [a, b, c] = labels ?? [];
  const sample = shapes[selected]!;
  const coords = sample[5].split(" ").map((pair) => pair.split(",").map(Number));
  return (
    <>
      {result && (
        <div className="lecture-note">
          <strong>
            {index < 0
              ? tr("Tứ giác lồi khác", "Other convex quadrilateral")
              : tr(shapes[index]![1], shapes[index]![2])}
          </strong>
          <p>
            {tr("Theo tọa độ đã lưu, số cặp cạnh đối song song", "Parallel pairs in the stored coordinates")} ·{" "}
            {result.pairs}.
            {result.pairs === 2 &&
              " " +
                a +
                b +
                (result.equal ? " = " : " ≠ ") +
                b +
                c +
                " · ∠" +
                a +
                b +
                c +
                (result.right ? " = " : " ≠ ") +
                "90°."}
          </p>
          {index >= 0 && <p>{tr(shapes[index]![3], shapes[index]![4])}</p>}
          {result.pairs === 2 && (
            <p>
              {tr("Cũng thuộc các nhóm", "Also classified as")} ·{" "}
              {shapes
                .filter(
                  ([k]) =>
                    k === "trapezoid" ||
                    (k === "parallelogram" && index > 1) ||
                    (index === 4 && (k === "rectangle" || k === "rhombus")),
                )
                .map((s) => tr(s[1], s[2]))
                .join(", ")}
              .
            </p>
          )}
        </div>
      )}
      {result === null && (
        <p>
          {tr(
            "Chỉ phân loại bốn đỉnh phân biệt theo thứ tự quanh một tứ giác lồi đồng phẳng.",
            "Classification requires four distinct coplanar vertices in convex boundary order.",
          )}
        </p>
      )}
      <details>
        <summary>{tr("Phân biệt 5 loại tứ giác", "Compare five quadrilaterals")}</summary>
        <p>
          {tr(
            "Đếm cặp cạnh đối song song trước. Khi có hai cặp, kiểm tra thêm cạnh kề bằng nhau và góc vuông. Ở đây hình thang bao gồm cả hình bình hành.",
            "Count parallel pairs first. With two pairs, test adjacent sides and a right angle. Here trapezoids include parallelograms.",
          )}
        </p>
        <div className="read-switch">
          {shapes.map(([key, vi, en], i) => (
            <button key={key} type="button" aria-pressed={selected === i} onClick={() => select(i)}>
              {tr(vi, en)}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <svg
            viewBox="0 0 120 100"
            width="180"
            style={{ maxWidth: "100%" }}
            role="img"
            aria-label={tr(sample[1], sample[2])}
          >
            <polygon
              points={sample[5]}
              stroke="currentColor"
              strokeWidth="2"
              fill="currentColor"
              fillOpacity=".08"
            />
            {[0, 1].map((i) => (
              <line
                key={i}
                x1={coords[i]![0]}
                y1={coords[i]![1]}
                x2={coords[i + 2]![0]}
                y2={coords[i + 2]![1]}
                stroke="currentColor"
                strokeDasharray="4 3"
              />
            ))}
            {coords.map(([x, y], i) => (
              <text
                key={i}
                x={x}
                y={y! + (y! > 50 ? 12 : -6)}
                fontSize="9"
                fill="currentColor"
                textAnchor="middle"
              >
                {"ABCD"[i]}
              </text>
            ))}
          </svg>
          <p>
            <b>{tr(sample[1], sample[2])}</b> · {tr(sample[3], sample[4])}
          </p>
        </div>
      </details>
    </>
  );
}
