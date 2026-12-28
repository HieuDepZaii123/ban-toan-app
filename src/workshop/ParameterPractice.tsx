import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { exercises } from "./solidExercises.ts";

export function ParameterPractice() {
  const en = useLang() === "en";
  const [index, select] = useState(0);
  const item = exercises[index] ?? exercises[0];
  const [value, setValue] = useState<number>(item.start);
  const i = en ? 1 : 0;
  const fmt = (n: number) => n.toLocaleString(en ? "en-US" : "vi-VN", { maximumFractionDigits: 3 });
  const result = item.measure(value);
  const relation = Number(result.toFixed(3)) === result ? "=" : "≈";
  const quantity = "fillPercent" in item ? (en ? `Water at ${item.fillPercent}% fill` : `Lượng nước ở mức ${item.fillPercent}%`)
    : "quantity" in item ? item.quantity[i]
    : item.unit === "cm²" ? (en ? "Area" : "Diện tích")
    : item.unit === "L" || item.unit === "mL" ? (en ? "Capacity" : "Dung tích")
    : (en ? "Volume" : "Thể tích");
  return (
    <details className="tool-card">
      <summary>{en ? "Real-world parameter problems" : "Bài tập chứa tham số trong thực tế"} · {exercises.length}</summary>
      <label>
        {en ? "Choose a problem" : "Chọn bài tập"}
        <select style={{ display: "block", maxWidth: "100%" }} value={index}
          onChange={(event) => {
            const next = Number(event.target.value);
            const problem = exercises[next];
            if (!problem) return;
            select(next);
            setValue(problem.start);
          }}>
          {exercises.map((entry, n) => <option key={n} value={n}>{n + 1}. {entry.title[i]}</option>)}
        </select>
      </label>
      <div key={index}>
        <p>{item.question[i]}</p>
        <details><summary>{en ? "Hint" : "Gợi ý"}</summary><p>{item.hint[i]}</p></details>
        <p>{en ? "Try sample values independently of the 3D model. Samples alone cannot prove the answer."
          : "Thử vài giá trị riêng cho bài này, độc lập với hình 3D. Các giá trị mẫu chỉ giúp dự đoán."}</p>
        <label className="solid-slider">
          {item.symbol}
          <input type="range" aria-label={(en ? "Try " : "Thử ") + item.symbol} min={item.min}
            max={item.max} step={item.step} value={value} onChange={(e) => setValue(Number(e.target.value))} />
          <span>{fmt(value)}</span>
        </label>
        <div aria-live="polite">
          {"fillPercent" in item && <p>{en ? "Full tank capacity" : "Dung tích toàn bể"} = {fmt(value ** 3)} L</p>}
          <p>{quantity} {relation} {fmt(result)} {item.unit}</p>
        </div>
        <details>
          <summary>{en ? "Solution and interpretation" : "Lời giải và ý nghĩa"}</summary>
          <p>{item.answer[i]}</p>
          <p className="lecture-note"><strong>{en ? "Practical meaning" : "Ý nghĩa thực tế"}</strong> · {item.meaning[i]}</p>
        </details>
      </div>
    </details>
  );
}
