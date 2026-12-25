import { useState } from "react";
import { useLang } from "../ui/useLang.ts";

const problems = [
  {
    q: ["Một tấm bảng hình chữ nhật dài 4 m, rộng 3 m. Dây căng giữa hai góc đối diện dài bao nhiêu?", "A rectangular board is 4 m by 3 m. How long is a string stretched diagonally between opposite corners?"],
    answer: 1,
    why: ["Đường chéo là cạnh huyền của tam giác vuông. Độ dài bằng √(4² + 3²) = 5 m.", "The diagonal is the hypotenuse of a right triangle. Its length is √(4² + 3²) = 5 m."],
  },
  {
    q: ["Cũng tấm bảng chữ nhật 4 m × 3 m đó, cần bao nhiêu mét nẹp để viền đủ bốn cạnh?", "How many metres of trim cover all four edges of the same 4 m by 3 m board?"],
    answer: 2,
    why: ["Nẹp chạy quanh mép. Cộng bốn cạnh được 2 × (4 + 3) = 14 m.", "Trim follows the boundary. Adding all four sides gives 2 × (4 + 3) = 14 m."],
  },
  {
    q: ["Sơn kín một mặt bảng chữ nhật 4 m × 3 m thì cần phủ bao nhiêu mét vuông?", "How many square metres must you paint to cover one face of the 4 m by 3 m board?"],
    answer: 0,
    why: ["Sơn phủ cả mặt bảng. Mỗi hàng có 4 ô vuông 1 m², ba hàng có 12 ô, tức 12 m².", "Paint covers the surface. Three rows of four unit squares cover 12 m²."],
  },
];

export function MixedPractice() {
  const i = useLang() === "vi" ? 0 : 1;
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const problem = problems[index]!;
  const correct = choice === problem.answer;
  return <fieldset>
    <legend>{i ? "Choose a strategy" : "Chọn cách giải"} · {index + 1}/{problems.length}</legend>
    <p aria-live="polite">{problem.q[i]}</p>
    <div className="read-switch">
      {(i ? ["Area", "Pythagorean theorem", "Perimeter"] : ["Diện tích", "Định lý Pythagore", "Chu vi"]).map((name, n) =>
        <button type="button" key={name} aria-pressed={choice === n} onClick={() => setChoice(n)}>{name}</button>)}
    </div>
    <p role="status">{choice === null ? "" : correct ? problem.why[i] :
      i ? "Try again. Trace what you need to measure: a line across, the boundary or a surface?" :
        "Thử lại nhé. Hãy chỉ vào phần cần đo trên hình tưởng tượng. Đó là đường chéo, đường bao hay mặt bảng?"}</p>
    {correct && <button type="button" onClick={() => {
      setChoice(null);
      setIndex((index + 1) % problems.length);
    }}>{index === problems.length - 1 ? (i ? "Start again" : "Làm lại") : (i ? "Next problem" : "Câu tiếp theo")}</button>}
  </fieldset>;
}

export function LearningMethods() {
  const en = useLang() === "en";
  return <section className="tool-card" id="phuong-phap-hoc">
    <h2>{en ? "Four ways to study maths" : "Bốn phương pháp học toán"}</h2>
    <p>{en ? "Try these with one lesson. Open a method for a short exercise." : "Chọn một bài vừa học rồi mở từng phương pháp để thực hành."}</p>
    <details>
      <summary>{en ? "Active recall" : "Tự nhớ lại · Active Recall"}</summary>
      <p>{en ? "Close your notes. Write the rule, its conditions and one example from memory. Check the first place you went wrong, then try again without looking." : "Đóng tài liệu. Tự viết quy tắc, điều kiện áp dụng và một ví dụ. Đối chiếu, tìm chỗ sai đầu tiên rồi che lời giải và làm lại."}</p>
      <p>{en ? "A triangle has sides 6, 8 and 10 cm. How can you tell whether it has a right angle?" : "Tam giác có ba cạnh 6, 8 và 10 cm. Làm sao biết nó có góc vuông?"}</p>
      <details><summary>{en ? "Check your reasoning" : "Đối chiếu lập luận"}</summary>
        <p>{en ? "The longest side is 10 cm. Since 6² + 8² = 10², the converse of the Pythagorean theorem gives a right angle opposite that side." : "Cạnh dài nhất là 10 cm. Vì 6² + 8² = 10², theo định lý Pythagore đảo, góc đối diện cạnh 10 cm là góc vuông."}</p>
      </details>
    </details>
    <details>
      <summary>{en ? "Feynman technique" : "Giảng lại bằng lời của mình · Feynman Technique"}</summary>
      <p>{en ? "Explain why a rectangle's area uses multiplication to someone who has never seen the formula. Draw three rows of four squares. If you get stuck, check just that part and explain again without jargon. Why are the units squared?" : "Hãy giải thích cho một người chưa biết công thức vì sao tính diện tích hình chữ nhật lại dùng phép nhân. Vẽ ba hàng, mỗi hàng bốn ô vuông. Chỗ nào bí thì xem lại đúng chỗ đó rồi giảng lại bằng từ đơn giản. Vì sao đơn vị là mét vuông nếu mỗi ô có cạnh 1 m?"}</p>
    </details>
    <details>
      <summary>{en ? "Interleaving" : "Luyện xen kẽ · Interleaving"}</summary>
      <p>{en ? "Mix familiar problem types. Before calculating, name the clue that determines your method. Try three questions with the same numbers." : "Trộn các dạng bài đã làm quen. Trước khi tính, hãy nói rõ dấu hiệu giúp chọn cách giải. Thử ba câu có cùng số liệu dưới đây."}</p>
      <MixedPractice />
    </details>
    <details>
      <summary>{en ? "Spaced repetition" : "Ôn cách quãng · Spaced Repetition"}</summary>
      <p>{en ? "In a lesson, open Study methods · Test yourself and check your answer. Pick tomorrow if you forgot, 3 days if you needed a hint, or 7 days if you solved it alone. On your next visit, try from memory and adjust the interval." : "Trong bài học, mở Phương pháp học · Tự kiểm tra rồi đối chiếu câu trả lời. Nếu quên, thử ôn vào ngày mai. Nếu cần gợi ý, thử sau 3 ngày. Nếu tự làm được, thử sau 7 ngày. Mỗi lần quay lại, tự làm trước rồi chọn khoảng ôn mới."}</p>
      <p>{en ? "The home page shows your review plan in this browser." : "Lịch tự ôn hiện ở trang chủ trên trình duyệt đã lưu lịch."}</p>
    </details>
  </section>;
}
