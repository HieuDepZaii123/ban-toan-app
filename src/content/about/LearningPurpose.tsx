import { useState } from "react";
import { useLang } from "../../ui/useLang.ts";
import { t } from "../../lib/text.ts";
import "./learningPurpose.css";

export function LearningPurpose() {
  const lang = useLang();
  const say = (vi: string, en: string) => t(lang, vi, en);
  const [first, choose] = useState<number | null>(null);
  const [second, compare] = useState<number | null>(null);
  const [revealed, reveal] = useState(false);
  const shops = [say("Cửa hàng A", "Shop A"), say("Cửa hàng B", "Shop B")];
  return (
    <section className="policy learning-purpose" aria-labelledby="purpose-title">
      <h2 id="purpose-title">{say("Học để hiểu. Hiểu để làm được.", "Make sense of maths. Put it to use.")}</h2>
      <p>{say(
        "Bàn Toán muốn giúp em tránh học vẹt. Hôm qua em cần nhìn bài mẫu. Hôm nay em tự giải thích được vì sao cách ấy đúng. Vài ngày sau, em vẫn nhớ ý chính và biết dùng nó để giải quyết một việc khác. Đó là tiến bộ.",
        "Bàn Toán aims to help you move beyond rote learning. Yesterday you needed a worked example. Today you can explain why the method works. A few days later, you still remember the idea and can use it to solve a different problem. That’s progress."
      )}</p>
      <p>{say(
        "Mỗi lần học, em có thể dừng ở một ý vừa sức. Hãy hỏi điều gì đã biết, điều gì đang giả định và khi nào cách làm sẽ sai. Một ví dụ giúp em hình dung. Để kết luận cho mọi trường hợp, em cần một lập luận.",
        "It’s fine to explore one idea at a time. Ask what you know, what you assume and when the method would fail. An example helps you picture an idea. A general claim needs an argument."
      )}</p>
      <p>{say(
        "Bàn Toán hướng tới việc nói rõ căn cứ của từng kết luận, nhận sai và sửa khi có bằng chứng. Nếu lời giải trong sách, trên Bàn Toán hay từ AI khiến em băn khoăn, em có quyền hỏi lại và kiểm tra từng bước.",
        "Our aim is to explain what supports each conclusion and correct mistakes when evidence calls for it. If an answer from a book, Bàn Toán or AI seems doubtful, question it and check each step."
      )}</p>
      <div className="purpose-try">
        <h3>{say("Thử chọn nơi mua ba lô", "Where would you buy a backpack?")}</h3>
        <p id="offer">{say(
          "Cùng một mẫu ba lô, A giảm 20%, B giảm 30%. Chỉ xét tiền mua ba lô. Bên nào bán rẻ hơn?",
          "Shop A offers 20% off a backpack and shop B offers 30% off the same model. Considering only the price, which shop is cheaper?"
        )}</p>
        <div role="group" aria-labelledby="offer">
          {[...shops, say("Chưa đủ dữ kiện", "Not enough information")].map((label, i) =>
            <button className="text-btn" key={i} type="button" aria-pressed={first === i} disabled={revealed}
              onClick={() => choose(i)}>{label}</button>)}
        </div>
        <div role="status">{first !== null && <p>{[
          say("A giảm ít hơn. A vẫn có thể rẻ hơn nếu giá ban đầu đủ thấp. Em cần biết thêm gì?", "A offers a smaller discount but could start low enough to cost less. What else do you need?"),
          say("Nếu giá ban đầu bằng nhau thì B rẻ hơn. Đề đã cho biết hai giá đó bằng nhau chưa?", "B would be cheaper if the original prices matched. Do we know that they do?"),
          say("Đúng rồi. Phần trăm giảm được tính trên giá ban đầu của từng cửa hàng. Ta cần biết cả hai giá.", "Exactly. Each discount applies to that shop’s original price. We need both prices.")
        ][first]}</p>}</div>
        {first !== null && !revealed && <button type="button" className="text-btn" onClick={() => reveal(true)}>
          {say("Xem giá ban đầu", "Show original prices")}
        </button>}
        {revealed && <>
          <p id="prices">{say("A niêm yết 200.000 đồng, B niêm yết 240.000 đồng. Sau giảm giá, em chọn bên nào để trả ít hơn?", "A starts at 200,000 VND and B at 240,000 VND. Which costs less after the discounts?")}</p>
          <div role="group" aria-labelledby="prices">
            {shops.map((label, i) => <button className="text-btn" type="button" key={i}
              aria-pressed={second === i} onClick={() => compare(i)}>{label}</button>)}
          </div>
          <div role="status">{second === 1 && <p>{say("Thử tính phần còn phải trả. Ở A em trả 80% giá ban đầu, ở B là 70%. Hãy nhân từng tỉ lệ với đúng giá rồi chọn lại.", "Compare what you pay. A charges 80% of its price and B charges 70% of its own. Multiply each price by its fraction and try again.")}</p>}
          {second === 0 && <p><strong>{say("A rẻ hơn 8.000 đồng.", "A costs 8,000 VND less.")}</strong>{" "}
            {say("A thu 200.000 × 0,8 = 160.000 đồng. B thu 240.000 × 0,7 = 168.000 đồng. Mức giảm lớn hơn chưa chắc cho giá thấp hơn.", "A charges 200,000 × 0.8 = 160,000 VND. B charges 240,000 × 0.7 = 168,000 VND. A bigger discount can still leave you paying more.")}</p>}</div>
          {second === 0 && <details>
            <summary>{say("Đổi tình huống. Nếu A thu thêm 10.000 đồng giao hàng còn B giao miễn phí thì sao?", "What if A adds 10,000 VND for delivery and B delivers free?")}</summary>
            <p>{say("Lúc này B rẻ hơn 2.000 đồng vì tổng tiền ở A là 170.000 đồng. Thử giải thích cho một người bạn vì sao em đổi lựa chọn.", "Now B costs 2,000 VND less because A’s total is 170,000 VND. Explain to a friend why your choice changed.")}</p>
          </details>}
          <button type="button" className="text-btn" onClick={() => {choose(null); compare(null); reveal(false);}}>{say("Thử lại từ đầu", "Start again")}</button>
        </>}
      </div>
    </section>
  );
}
