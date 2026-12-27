import { cashGap, loan, ovens, production, projects, unitTax, type Field, type Level, type Pair } from "./decisionMath.ts";

type Application = {
  title: Pair;
  question: Pair;
  choices: Pair[];
  experiment: [Pair, number[]];
  assess: (a: number, b: number, f: (value: number) => string) => {
    correct: number[];
    explanation: Pair;
  };
};

export const applications: Record<Field, Record<Level, Application>> = {
  "tai-chinh": {
    basic: {
      title: ["Quỹ dự phòng của gia đình", "A household emergency fund"],
      question: [
        "Ngoài số dư đầu tháng, gia đình có 2 triệu đồng dự phòng. Có thể chuyển tiền trước khi chi, không mất phí. Cần dùng quỹ đến mức nào để thanh toán đúng hạn?",
        "The family has a separate 2 million VND reserve. Transfers before bills are due are free. How far must the family draw on the reserve to pay on time?",
      ],
      choices: [
        ["Không cần dùng quỹ", "No draw needed"],
        ["Cần dùng và quỹ đủ", "A draw is needed and the fund covers it"],
        ["Dùng hết vẫn thiếu", "Even the full fund falls short"],
      ],
      experiment: [["Thử nhận lương ngày 25 với 5 triệu đầu kỳ", "Try payday on day 25 with 5 million to start"], [5, 25]],
      assess(opening, day, f) {
        const { ledger, gap } = cashGap(opening, day);
        const low = Math.min(opening, ...ledger.map(entry => entry.balance));
        const draw = Math.min(2, gap);
        return {
          correct: [gap === 0 ? 0 : gap <= 2 ? 1 : 2],
          explanation: [
            `Số dư thấp nhất trước khi dùng quỹ là ${f(low)} triệu. Rút ${f(draw)} triệu thì quỹ còn ${f(2 - draw)} triệu. ${gap > 2 ? "Vẫn cần bù " + f(gap - 2) + " triệu để trả đúng hạn." : "Mọi khoản chi đều được thanh toán đúng hạn."}`,
            `The lowest balance before transfers is ${f(low)} million. Drawing ${f(draw)} million leaves ${f(2 - draw)} million in reserve. ${gap > 2 ? "Another " + f(gap - 2) + " million is needed to pay on time." : "All bills can be paid on time."}`,
          ],
        };
      },
    },
    exam: {
      title: ["Mua máy cho tiệm may", "Buying equipment for a tailor"],
      question: [
        "Tiệm có thể dành tối đa 11 triệu đồng mỗi tháng để trả khoản vay mua máy. Không chuyển ngân sách thừa sang tháng sau. Những lịch trả nào nằm trong hạn mức suốt kỳ vay?",
        "The shop can spend up to 11 million VND each month on the equipment loan. Unused budget does not carry over. Which plans stay within the cap every month?",
      ],
      choices: [
        ["Cả hai lịch", "Both plans"],
        ["Chỉ trả đều tổng tiền", "Level payments only"],
        ["Không lịch nào", "Neither plan"],
      ],
      experiment: [["Thử vay 18 tháng với lãi 1% mỗi tháng", "Try 18 months at 1% per month"], [1, 18]],
      assess(percent, months, f) {
        const { payment, first } = loan(120, percent / 100, months);
        return {
          correct: [first <= 11 ? 0 : payment <= 11 ? 1 : 2],
          explanation: [
            `Trả đều cần khoảng ${f(payment)} triệu mỗi tháng. Với gốc đều, kỳ đầu cao nhất, bằng 120/${months} + 120 × ${f(percent)}% ≈ ${f(first)} triệu. So cả hai mức với trần 11 triệu, kể cả khi vừa bằng trần.`,
            `Level payments cost about ${f(payment)} million monthly. Equal principal peaks in month one at 120/${months} + 120 × ${f(percent)}% ≈ ${f(first)} million. Compare both amounts with the 11 million cap. Exact fits count.`,
          ],
        };
      },
    },
    adv: {
      title: ["Chọn hợp đồng cho xưởng in", "Choosing a print contract"],
      question: [
        "Xưởng vừa biết hợp đồng B cần thêm 2 triệu đồng phí thiết kế trả ngay, ngoài chi phí trên biểu đồ. A không có phí này. Chọn một phương án có NPV cao nhất sau phí, kể cả khi đồng hạng.",
        "Contract B now requires an extra 2 million VND design fee today, on top of the costs in the chart. A has no such fee. Pick any option with the highest NPV after fees, including ties.",
      ],
      choices: [
        ["Ký hợp đồng A", "Sign A"],
        ["Ký hợp đồng B", "Sign B"],
        ["Không ký", "Decline both"],
      ],
      experiment: [["Thử B thu 144 triệu, chiết khấu 10%", "Try B at 144 million and a 10% discount rate"], [10, 144]],
      assess(percent, receipt, f) {
        const { early, late } = projects(percent / 100, receipt);
        const npvs = [early, late - 2, 0];
        const best = Math.max(...npvs);
        return {
          correct: npvs.flatMap((v, k) => Math.abs(v - best) < 1e-9 ? [k] : []),
          explanation: [
            `Phí trả hôm nay nên trừ thẳng 2 triệu, không chiết khấu. NPV của A ≈ ${f(early)} triệu, B ≈ ${f(late)} − 2 = ${f(late - 2)} triệu. Không ký có NPV bằng 0. Mức cao nhất ≈ ${f(best)} triệu.`,
            `Subtract the 2 million fee directly because it is due today. NPV is about ${f(early)} million for A and ${f(late)} − 2 = ${f(late - 2)} million for B. Declining both gives zero. The maximum is about ${f(best)} million.`,
          ],
        };
      },
    },
  },
  "kinh-te": {
    basic: {
      title: ["Đơn ăn sáng của trường", "A school breakfast order"],
      question: [
        "Trường đặt thêm 40 ổ bánh mì trong cùng ca. Giữ đủ số bánh ngọt đang chọn. Muốn giao đủ đơn mà thay đổi cách chia việc ít nhất, hai lò cần làm gì?",
        "A school needs 40 loaves in the same shift. Keep the selected total of cakes. How can the bakeries fill the order with the fewest changes to their allocation?",
      ],
      choices: [
        ["Giữ cách chia hiện tại", "Keep the current split"],
        ["Chuyển bớt bánh ngọt sang B", "Move some cakes to B"],
        ["Không thể giao đủ trong ca", "Cannot fill the order this shift"],
      ],
      experiment: [["Thử giao A làm 6 bánh, B làm 18 bánh", "Try 6 cakes at A and 18 at B"], [6, 18]],
      assess(a, b) {
        const { loaves, best } = ovens(a + b, a);
        const need = 40 - loaves;
        const room = Math.min(a, 18 - b);
        return {
          correct: [need <= 0 ? 0 : best >= 40 ? 1 : 2],
          explanation: [
            `Hiện làm được ${loaves} ổ. Mỗi bánh ngọt chuyển từ A sang B giúp làm thêm 1 ổ. Chuyển được tối đa ${room} bánh. ${need <= 0 ? "Đã đủ 40 ổ." : best >= 40 ? "Chỉ cần chuyển " + need + " bánh để đủ 40 ổ." : "Dù chia tối ưu vẫn thiếu " + (40 - best) + " ổ."}`,
            `The current split makes ${loaves} loaves. Each cake moved from A to B frees up one loaf. At most ${room} cakes can move. ${need <= 0 ? "The order is already covered." : best >= 40 ? "Move just " + need + " cakes to reach 40 loaves." : "Even the best split falls short by " + (40 - best) + " loaves."}`,
          ],
        };
      },
    },
    exam: {
      title: ["Ngân sách vệ sinh chợ", "Market cleaning budget"],
      question: [
        "Chợ dùng toàn bộ tiền thuế thu được để trả 700 nghìn đồng tiền vệ sinh mỗi ngày. Ban quản lý còn muốn duy trì ít nhất 45 sản phẩm giao dịch mỗi ngày. Mức thuế đang chọn đạt mục tiêu nào?",
        "The market uses all tax receipts to cover a daily cleaning bill of 700 thousand VND. Managers also want at least 45 units traded per day. Which targets does the selected tax meet?",
      ],
      choices: [
        ["Đạt cả hai", "Both targets"],
        ["Chỉ đủ kinh phí", "Budget only"],
        ["Chỉ đủ lượng giao dịch", "Volume only"],
        ["Không đạt mục tiêu nào", "Neither target"],
      ],
      experiment: [["Thử thuế 30 nghìn đồng mỗi sản phẩm", "Try a tax of 30 thousand VND per unit"], [30]],
      assess(tax, _, f) {
        const { q, revenue } = unitTax(tax);
        return {
          correct: [(revenue >= 700 ? 0 : 2) + (q >= 45 ? 0 : 1)],
          explanation: [
            `Lượng giao dịch ≈ ${f(q)} sản phẩm/ngày, ${q >= 45 ? "đạt" : "dưới"} mốc 45. Thuế thu được bằng ${f(tax)} × Q ≈ ${f(revenue)} nghìn đồng/ngày. So với chi phí vệ sinh, ${revenue >= 700 ? "dư" : "thiếu"} khoảng ${f(Math.abs(revenue - 700))} nghìn đồng/ngày.`,
            `Daily volume is about ${f(q)} units, ${q >= 45 ? "meeting" : "below"} the target of 45. Receipts are ${f(tax)} × Q ≈ ${f(revenue)} thousand VND per day. The daily cleaning budget has a ${revenue >= 700 ? "surplus" : "shortfall"} of about ${f(Math.abs(revenue - 700))} thousand VND.`,
          ],
        };
      },
    },
    adv: {
      title: ["Đơn hàng riêng cuối ca", "A special order at shift end"],
      question: [
        "Xưởng đã chốt số lượng trên thanh trượt. Một khách đặt riêng 5 sản phẩm giá 45 nghìn đồng mỗi chiếc, nhận cả đơn hoặc từ chối. Giá bán cũ và định phí giữ nguyên, không tăng ca. Chỉ nhận nếu lợi nhuận tăng. Xưởng xử lý thế nào?",
        "The workshop has committed to the selected output. A separate buyer offers 45 thousand VND each for five more units, all or nothing. Existing prices and fixed costs stay unchanged. No overtime. Accept only if profit rises. What should the shop do?",
      ],
      choices: [
        ["Nhận đơn", "Accept"],
        ["Từ chối vì không đủ công suất", "Decline for lack of capacity"],
        ["Đủ công suất nhưng lãi không tăng", "Capacity available but profit would not rise"],
      ],
      experiment: [["Thử làm 35 sản phẩm, biến phí 31 nghìn", "Try 35 items at a unit cost of 31 thousand"], [35, 31]],
      assess(q, c, f) {
        const spare = 45 - q;
        const delta = (45 - c) * 5;
        const { profit } = production(q, c);
        return {
          correct: [spare < 5 ? 1 : delta > 0 ? 0 : 2],
          explanation: spare < 5 ? [
            `Công suất còn 45 − ${q} = ${spare} sản phẩm. Thiếu ${5 - spare} chỗ cho đơn 5 sản phẩm, dù khách chấp nhận giá riêng.`,
            `Spare capacity is 45 − ${q} = ${spare} units. The five-unit order exceeds it by ${5 - spare} units, regardless of price.`,
          ] : [
            `Còn chỗ cho ${spare} sản phẩm. Đơn riêng làm lợi nhuận thay đổi 5 × (45 − ${c}) = ${f(delta)} nghìn đồng, từ ${f(profit)} thành ${f(profit + delta)} nghìn đồng nếu nhận. Định phí đã tính một lần.`,
            `There is room for ${spare} more units. The order changes profit by 5 × (45 − ${c}) = ${f(delta)} thousand VND, from ${f(profit)} to ${f(profit + delta)} thousand VND if accepted. Fixed costs are counted only once.`,
          ],
        };
      },
    },
  },
};
