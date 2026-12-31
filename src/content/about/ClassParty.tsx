import { useState } from "react";
import { useLang } from "../../ui/useLang.ts";
import { t } from "../../lib/text.ts";

export function ClassParty() {
  const lang = useLang();
  const say = (vi: string, en: string) => t(lang, vi, en);
  const [fruit, setFruit] = useState(10);
  const [claim, setClaim] = useState<number | null>(null);
  const [guests, setGuests] = useState(false);
  const [plan, savePlan] = useState<number | null>(null);
  const people = 30;
  const [guestFruit, setGuestFruit] = useState(10);
  // Prices in thousands of VND. Extra places get cakes unless the learner changes the mix.
  const cost = (cups: number, total=people) => 12 * cups + 8 * (total - cups);
  const guestCost = cost(guestFruit,34);
  const balance = 300 - cost(fruit);
  const money = (amount: number) => (amount * 1000).toLocaleString(lang === "vi" ? "vi-VN" : "en-US") + say(" đồng", " VND");
  const mix = (cups: number, total=people) => say(
    cups + " cốc trái cây và " + (total - cups) + " phần bánh",
    cups + (cups === 1 ? " fruit cup and " : " fruit cups and ") + (total - cups) + (total - cups === 1 ? " cake portion" : " cake portions")
  );
  return <section className="policy party-lab" aria-labelledby="party-title">
    <h2 id="party-title">{say("Một buổi liên hoan, ba cách rèn tư duy", "Three ways to think through a class party")}</h2>
    <p>{say(
      "Giả sử lớp có 300.000 đồng để chuẩn bị cho 30 bạn, mỗi bạn một phần. Một cốc trái cây giá 12.000 đồng, một phần bánh giá 8.000 đồng. Giá đã gồm mọi chi phí.",
      "Imagine you have 300,000 VND for 30 classmates, one serving each. A fruit cup costs 12,000 VND and a portion of cake costs 8,000 VND. All costs are included."
    )}</p>
    <h3>{say("Học để sáng tạo", "Think creatively")}</h3>
    <p>{say("Tìm hai cách chia vừa đủ phần, vừa đủ tiền. Một cách để dành được nhiều tiền hơn, cách kia có nhiều trái cây hơn. Em còn nghĩ ra cách nào khác?", "Find two affordable plans that feed everyone. Save more money in one and offer more fruit in the other. What else could you try?")}</p>
    <div className="purpose-try">
      <label htmlFor="fruit-cups"><strong>{say("Số cốc trái cây", "Fruit cups")}</strong> · {fruit} / {people}</label>
      <input id="fruit-cups" type="range" min={0} max={people} step={1} value={fruit}
        onChange={e=>setFruit(e.currentTarget.valueAsNumber)} />
      <div role="status" aria-live="polite" aria-atomic="true">
        <p>{mix(fruit)} · {money(cost(fruit))}</p>
        <strong>{balance < 0 ? say("Vượt quỹ ", "Over budget by ") + money(-balance)
          : balance === 0 ? say("Vừa hết quỹ", "Exactly on budget") : say("Còn dư ", "Remaining funds of ") + money(balance)}</strong>
      </div>
      <button className="text-btn" type="button" disabled={balance < 0 || plan === fruit} onClick={()=>savePlan(fruit)}>
        {say("Giữ phương án để so sánh", "Keep this plan for comparison")}
      </button>
      {plan !== null && <p>{say("Phương án đã giữ", "Kept plan")} · {mix(plan)} · {money(cost(plan))}
        {plan !== fruit && <><br/>{fruit > plan ? say("Phương án mới tốn thêm ", "The new plan costs an extra ") : say("Phương án mới tiết kiệm ", "The new plan saves ")}{money(Math.abs(cost(fruit)-cost(plan)))}</>}
      </p>}
    </div>
    <h3>{say("Học để rèn luyện tư duy phản biện", "Practise critical thinking")}</h3>
    <p id="party-poll">{say(
      "Trong 10 bạn tự nguyện trả lời khảo sát, 8 bạn chọn trái cây. Một bạn kết luận “80% cả lớp thích trái cây”. Dữ liệu cho phép nói gì?",
      "Eight of ten volunteers chose fruit in a poll. A classmate says “80% of the class prefers fruit.” What do the data support?"
    )}</p>
    <div className="purpose-try">
      <div role="group" aria-labelledby="party-poll">
        {[say("80% cả lớp", "80% of the class"), say("80% số bạn trả lời", "80% of respondents"), say("Chắc chắn dưới 80% cả lớp", "Definitely under 80% of the class")].map((label,i)=>
          <button key={i} className="text-btn" type="button" aria-pressed={claim===i} onClick={()=>setClaim(i)}>{label}</button>)}
      </div>
      <div role="status">{claim!==null && <p>{[
        say("Thử tưởng tượng cả 20 bạn chưa trả lời đều chọn bánh. Khi đó chỉ 8 trong 30 bạn chọn trái cây. Ta đã hỏi những ai?", "What if all 20 who did not respond preferred cake? Only 8 of 30 would choose fruit. Who did we actually ask?"),
        say("Đúng. 8 chia 10 bằng 80%. Nhóm tự nguyện có thể có sở thích khác những bạn còn lại. Trước khi đặt, em có thể hỏi từng bạn muốn ăn gì.", "Yes. Eight divided by ten is 80%. Volunteers may have different preferences from the others. Ask everyone what they want before ordering."),
        say("Nếu cả 20 bạn còn lại chọn trái cây thì có 28 trên 30 bạn chọn, cao hơn 80%. Chưa đủ căn cứ để khẳng định thấp hơn.", "If the other 20 all choose fruit, that makes 28 of 30, more than 80%. We cannot claim it must be lower.")
      ][claim]}</p>}</div>
    </div>
    <h3>{say("Học để suy nghĩ sáng suốt", "Make a considered decision")}</h3>
    <p>{say("Có thêm 4 khách, quỹ vẫn giữ nguyên. Nếu ưu tiên ai cũng có phần rồi mới chọn nhiều trái cây nhất có thể, em sẽ đặt bao nhiêu cốc? Hãy dự đoán trước khi thử.", "Four guests join and the budget stays the same. Everyone needs a serving first, then you want as much fruit as possible. Predict how many fruit cups you can buy.")}</p>
    <div className="purpose-try">
      <button type="button" className="text-btn" aria-pressed={guests} onClick={()=>{
        if(!guests)setGuestFruit(fruit);
        setGuests(!guests);
      }}>{guests ? say("Ẩn phương án 34 người", "Hide the plan for 34") : say("Thêm 4 khách", "Add four guests")}</button>
      {guests && <>
        <label htmlFor="guest-cups">{say("Chọn số cốc cho 34 người", "Choose fruit cups for 34 people")} · {guestFruit}</label>
        <input id="guest-cups" type="range" min={0} max={34} value={guestFruit} onChange={e=>setGuestFruit(e.currentTarget.valueAsNumber)}/>
        <p role="status">{mix(guestFruit,34)} · {money(guestCost)}. {guestCost>300 ? say("Vượt quỹ. Hãy đổi bớt trái cây lấy bánh.", "Over budget. Swap some fruit for cake.") :
          guestCost<300 ? say("Vẫn có thể đổi thêm bánh lấy trái cây.", "You can still swap cake for more fruit.") : say("Vừa hết quỹ. Vì sao thêm một cốc nữa lại không được?", "Exactly on budget. Why is one more cup impossible?")}</p>
        <details><summary>{say("Kiểm tra bằng cách tính khác", "Check with another method")}</summary>
          <p>{say("Nếu mua toàn bánh, 34 phần hết 272.000 đồng. Còn 28.000 đồng. Mỗi lần đổi một phần bánh lấy một cốc trái cây tốn thêm 4.000 đồng, nên đổi được nhiều nhất 7 lần. Chọn 7 cốc và 27 phần bánh. Cốc thứ 8 sẽ khiến tổng tiền lên 304.000 đồng.", "Buying 34 portions of cake costs 272,000 VND, leaving 28,000 VND. Each swap to fruit costs 4,000 VND extra, so at most seven swaps fit. Choose seven fruit cups and 27 portions of cake. An eighth cup would bring the total to 304,000 VND.")}</p>
        </details>
      </>}
    </div>
    <h3>{say("Học để nhớ lâu và dùng lại được", "Remember the idea and use it again")}</h3>
    <p>{say("Gấp lời giải lại. Thử giải thích vì sao mỗi lần đổi món chỉ cần tính phần tiền chênh lệch. Nếu quên, hãy xem lại đúng bước đó rồi tự làm lại.", "Close the solution. Explain why only the price difference matters for each swap. If you get stuck, revisit that step and try again.")}</p>
    <div className="purpose-try">
      <strong>{say("Ngày mai, thử một việc khác", "Tomorrow, try a different task")}</strong>
      <p>{say("Có 120.000 đồng để in 20 tấm thiệp. In thường giá 5.000 đồng một tấm, in màu giá 9.000 đồng. Em có thể in màu nhiều nhất bao nhiêu tấm mà vẫn đủ 20 tấm? Hãy tự tính trước khi mở lời giải.", "You have 120,000 VND for 20 cards. Standard printing costs 5,000 VND per card and colour costs 9,000 VND. How many colour cards can you print while still making all 20? Work it out before opening the solution.")}</p>
      <details><summary>{say("Đối chiếu cách làm", "Check your reasoning")}</summary>
        <p>{say("In thường cả 20 tấm hết 100.000 đồng. Mỗi lần chuyển sang in màu tốn thêm 4.000 đồng. Với 20.000 đồng còn lại, em đổi được 5 tấm. Kiểm tra lại bằng cách cộng tiền 5 tấm màu và 15 tấm thường.", "Printing all 20 in standard ink costs 100,000 VND. Each upgrade costs 4,000 VND extra. The remaining 20,000 VND covers five upgrades. Check by adding the prices of five colour cards and 15 standard ones.")}</p>
      </details>
    </div>
  </section>;
}
