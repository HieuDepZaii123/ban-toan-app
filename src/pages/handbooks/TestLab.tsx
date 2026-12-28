import { useState } from "react";
import { evaluate, fmt, lessons, type Method } from "./inference.ts";

export function TestLab() {
  const [method, setMethod] = useState<Method>("independence");
  return <section className="test-lab" aria-label="Thực hành kiểm định">
    <h2>Thực hành kiểm định</h2>
    <p>Chọn câu hỏi phù hợp với dữ liệu. Mức ý nghĩa α là ngưỡng rủi ro bác bỏ nhầm H₀ khi H₀ đúng. Hãy chọn α trước khi phân tích. Bác bỏ H₀ khi p ≤ α.</p>
    <div className="test-tabs">{(Object.keys(lessons) as Method[]).map(id =>
      <button key={id} aria-pressed={method === id} onClick={() => setMethod(id)}>{lessons[id].name}</button>)}</div>
    <Experiment key={method} method={method} />
  </section>;
}

function Experiment({ method }: { method: Method }) {
  const lesson = lessons[method];
  const [values, setValues] = useState(lesson.sample.map(String));
  const [alpha, setAlpha] = useState(0.05);
  const [choice, setChoice] = useState<boolean>();
  const result = evaluate(method, values);
  const reject = typeof result !== "string" && result.p <= alpha;
  function change(next: string[]) {
    setValues(next);
    setChoice(undefined);
  }
  return <>
    <h3>{lesson.question}</h3>
    <p><strong>H₀</strong>{lesson.nullHypothesis} {lesson.assumption}</p>
    <label>Mức ý nghĩa α <select value={alpha} onChange={e => {
      setAlpha(Number(e.target.value));
      setChoice(undefined);
    }}>{[0.01, 0.05, 0.1].map(x => <option key={x} value={x}>{x * 100}%</option>)}</select></label>
    <div className="test-fields">{lesson.labels.map((label, i) =>
      <label key={label}>{label}
        <input aria-label={label} inputMode={method === "mean" && i ? "decimal" : "numeric"} value={values[i]}
          onChange={e => change(values.map((value, j) => i === j ? e.target.value : value))} />
        {typeof result !== "string" && result.expected && <small>Kỳ vọng {fmt(result.expected[i]!)}</small>}
      </label>)}</div>
    <button onClick={() => change(lesson.sample.map(String))}>Khôi phục số mẫu</button>
    {typeof result === "string" ? <p role="alert">{result}</p> : <>
      <p>{result.steps}</p>
      <p className="stat-tip" role="status"><strong>{result.stat}</strong> · {result.p < 0.000001 ? "p < 0,000001" : "p ≈ " + fmt(result.p)} · α = {fmt(alpha)}</p>
      <h3>Bạn kết luận thế nào?</h3>
      <div className="test-tabs">{[true, false].map(answer =>
        <button key={String(answer)} aria-pressed={choice === answer} onClick={() => setChoice(answer)}>
          {answer ? "Bác bỏ H₀" : "Chưa bác bỏ H₀"}
        </button>)}</div>
      {choice !== undefined && <p aria-live="polite"><strong>{choice === reject ? "Đúng rồi." : "Xem lại cách so sánh p với α."}</strong>
        {reject ? "Vì p ≤ α, ta bác bỏ H₀. Có bằng chứng cho thấy " : "Vì p > α, ta chưa bác bỏ H₀. Chưa đủ bằng chứng để kết luận "}
        {lesson.alternative}. {reject ? "Hãy xét cả độ lớn của khác biệt để đánh giá ý nghĩa thực tế." : "Điều này chưa chứng minh H₀ đúng."}</p>}
    </>}
  </>;
}
