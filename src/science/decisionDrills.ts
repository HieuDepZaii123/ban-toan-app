import type { Field, Level, Pair } from "./decisionMath.ts";
import type { ScienceLayer } from "./lessons.ts";

function task(q: Pair, hint: Pair, calculation: Pair, conclusion: Pair, answer: Pair): ScienceLayer["drill"] {
  const steps = [hint, calculation, conclusion];
  return { q: q[0], qEn: q[1], steps: steps.map(s => s[0]), stepsEn: steps.map(s => s[1]),
    answer: answer[0], answerEn: answer[1] };
}

export const decisionDrills: Record<Field, Record<Level, ScienceLayer["drill"][]>> = {
  "tai-chinh": {
    basic: [
      task(
        ["Có 6 triệu đầu tháng. Chi 4 triệu ngày 3, 3 triệu ngày 10 và 2 triệu ngày 22. Nhận 12 triệu ngày 25. Cần thêm ít nhất bao nhiêu ngay đầu tháng để số dư không âm?", "Start with 6 million VND. Spend 4 million on day 3, 3 on day 10 and 2 on day 22. Receive 12 million on day 25. What is the minimum extra opening cash to keep the balance nonnegative?"],
        ["Xếp cả khoản thu và chi theo ngày rồi tìm số dư thấp nhất.", "Put receipts and payments in date order and find the lowest balance."],
        ["Số dư sau từng lần chi là 2, −1 và −3 triệu. Sau khi nhận tiền còn 9 triệu.", "Balances after expenses are 2, −1 and −3 million. The receipt brings the balance to 9 million."],
        ["Bù đúng phần thiếu lớn nhất đưa mức thấp nhất về 0.", "Adding the largest shortfall brings the minimum to zero."],
        ["3 triệu đồng", "3 million VND"]),
      task(
        ["Đầu kỳ có 5 triệu, chi 4 triệu ngày 3 và 3 triệu ngày 10. Nhận 12 triệu ngày 10. Nếu chi trước khi tiền về thay vì sau, nhu cầu bù tiền thay đổi thế nào?", "Start with 5 million VND. Pay 4 million on day 3 and 3 million on day 10. Receive 12 million on day 10. How does paying before rather than after the receipt affect the cash gap?"],
        ["Viết hai thứ tự giao dịch riêng cho ngày 10.", "Write down both orders of events on day 10."],
        ["Ngày 3 còn 1 triệu. Thu trước thì số dư lên 13 rồi về 10. Chi trước thì xuống −2 rồi về 10.", "Day 3 leaves 1 million. Receipt first gives 13 then 10. Expense first gives −2 then 10."],
        ["Số dư cuối ngày giống nhau nhưng chỉ một thứ tự gây thiếu hụt.", "The closing balances match but only one sequence has a shortfall."],
        ["Tăng từ 0 lên 2 triệu đồng", "Rises from 0 to 2 million VND"]),
    ],
    exam: [
      task(
        ["Vay 120 triệu trong 6 tháng, trả gốc đều cuối tháng. Lãi 1% mỗi tháng trên dư nợ đầu tháng, không phí. Tính tổng lãi.", "Borrow 120 million VND over 6 months with equal principal at month end. Interest is 1% monthly on the opening balance, without fees. Find total interest."],
        ["Tính phần gốc trả mỗi kỳ, sau đó cộng các dư nợ đầu kỳ.", "Find the principal repaid each month and sum the opening balances."],
        ["Gốc mỗi kỳ là 20 triệu. Tổng các dư nợ là 120 + 100 + 80 + 60 + 40 + 20 = 420 triệu.", "Principal per period is 20 million. Opening balances sum to 120 + 100 + 80 + 60 + 40 + 20 = 420 million."],
        ["Nhân tổng đó với 0,01. Không tính lãi trên phần gốc đã trả.", "Multiply by 0.01. Principal already repaid earns no further interest."],
        ["4,2 triệu đồng", "4.2 million VND"]),
      task(
        ["Vay 120 triệu, trả tổng tiền đều cuối mỗi tháng trong 8 tháng. Nếu lãi và phí đều bằng 0 thì mỗi tháng trả bao nhiêu? Vì sao phải tách trường hợp này?", "A 120 million VND loan is repaid in 8 level month-end payments with zero interest and fees. What is each payment and why treat this case separately?"],
        ["Kiểm tra mẫu số của công thức trả đều khi r = 0.", "Inspect the denominator of the payment formula at r = 0."],
        ["Cả tử và mẫu bằng 0 nên không thể thế trực tiếp. Không có lãi nên 8 khoản trả cộng lại đúng bằng vốn vay.", "Both numerator and denominator vanish. With no interest, the eight payments add up to the principal."],
        ["Giải 8A = 120 theo đơn vị triệu đồng.", "Solve 8A = 120 in millions of VND."],
        ["15 triệu đồng mỗi tháng", "15 million VND per month"]),
    ],
    adv: [
      task(
        ["A và B cùng chi 100 triệu hôm nay. A nhận 120 triệu cuối năm 1, B nhận 144 triệu cuối năm 2, không có dòng tiền khác. Suất chiết khấu năm nào cho hai NPV bằng nhau?", "A and B each cost 100 million VND today. A pays 120 million at year 1 end and B pays 144 million at year 2 end, with no other flows. At what annual discount rate do their NPVs match?"],
        ["Triệt tiêu chi phí ban đầu chung rồi quy hai khoản thu về cùng thời điểm.", "Cancel the common initial cost and value both receipts at the same date."],
        ["Với r > −1, nhân hai vế với (1 + r)² được 120(1 + r) = 144.", "For r > −1, multiplying by (1 + r)² gives 120(1 + r) = 144."],
        ["Tìm r = 144/120 − 1. Thế lại, mỗi dự án có giá trị hiện tại của khoản thu bằng 100 triệu.", "Find r = 144/120 − 1. Substitution gives present receipts of 100 million for both."],
        ["20%/năm, cả hai NPV bằng 0", "20% per year, both NPVs are zero"]),
      task(
        ["Dự án cần 100 triệu hôm nay, thu 121 triệu cuối năm 2. Chiết khấu 10%/năm. Nếu khoản thu bị lùi đúng một năm, NPV giảm bao nhiêu? Không có dòng tiền khác.", "A project costs 100 million VND today and pays 121 million at year 2 end. At 10% annual discount, how far does NPV fall if payment is delayed one year? There are no other flows."],
        ["Giữ nguyên chi phí hôm nay và chỉ đổi số kỳ chiết khấu.", "Leave today’s cost unchanged and adjust only the discount periods."],
        ["Ban đầu 121/1,1² = 100 triệu. Khi lùi một năm, giá trị hiện tại là 100/1,1 triệu.", "Initially 121/1.1² = 100 million. After a year’s delay the present value is 100/1.1 million."],
        ["Lấy 100 − 100/1,1 = 100/11 triệu. Chỉ làm tròn ở bước cuối.", "Subtract 100 − 100/1.1 = 100/11 million. Round only at the end."],
        ["Giảm khoảng 9,091 triệu đồng", "Falls by about 9.091 million VND"]),
    ],
  },
  "kinh-te": {
    basic: [
      task(
        ["Trong một ca, A làm 60 ổ bánh mì hoặc 20 bánh ngọt, B làm 36 ổ hoặc 18 bánh ngọt. Chia thời gian theo tỉ lệ. Nếu cần 12 bánh ngọt, tối đa có thể làm thêm bao nhiêu ổ bánh mì?", "In a shift A makes 60 loaves or 20 cakes, B makes 36 loaves or 18 cakes. Time splits proportionally. With 12 cakes required, how many loaves can they also produce at most?"],
        ["So sánh số ổ bánh mì phải bỏ qua cho mỗi bánh ngọt.", "Compare the loaves forgone per cake."],
        ["Ở A mất 60/20 = 3 ổ, ở B mất 36/18 = 2 ổ. B đủ sức làm cả 12 bánh.", "A forgoes 60/20 = 3 loaves, B forgoes 36/18 = 2. B can make all 12 cakes."],
        ["A làm 60 ổ, B làm 36 − 2 × 12 = 12 ổ. Giao bánh ngọt cho A sẽ giảm tổng số ổ.", "A makes 60 loaves, B makes 36 − 2 × 12 = 12. Moving cakes to A would reduce total loaves."],
        ["72 ổ bánh mì", "72 loaves"]),
      task(
        ["Mỗi ca A làm 60 ổ hoặc 20 bánh ngọt, B làm 36 ổ hoặc 18 bánh ngọt, chia thời gian theo tỉ lệ. Đang giao A làm 16 bánh ngọt và B làm 14. Giữ tổng 30 bánh ngọt, có thể tăng tối đa bao nhiêu ổ?", "Each shift A makes 60 loaves or 20 cakes and B makes 36 loaves or 18 cakes, with proportional time sharing. A currently makes 16 cakes and B makes 14. For the same 30 cakes, how many extra loaves are possible?"],
        ["Tìm lò có chi phí cơ hội thấp hơn và tính công suất còn lại.", "Identify the lower opportunity cost and its remaining capacity."],
        ["B mất 2 ổ mỗi bánh, A mất 3. B còn nhận được 18 − 14 = 4 bánh từ A.", "B forgoes 2 loaves per cake and A forgoes 3. B can take 18 − 14 = 4 cakes from A."],
        ["Mỗi bánh chuyển đi giúp thêm 1 ổ. Khi B đầy, không thể chuyển thêm.", "Each transfer saves one loaf. Once B is full, no further transfer is possible."],
        ["Thêm 4 ổ bánh mì", "4 additional loaves"]),
    ],
    exam: [
      task(
        ["Giá cầu 100 − Q, giá cung 10 + Q/2, đơn vị nghìn đồng. Thuế 30 nghìn đồng mỗi sản phẩm. So với khi chưa có thuế, người mua và người bán mỗi bên chịu bao nhiêu trên một sản phẩm?", "Demand price is 100 − Q and supply price is 10 + Q/2 in thousand VND. A tax of 30 thousand VND is imposed per unit. Relative to no tax, how much does each side bear per unit?"],
        ["Tìm giá ban đầu và tách hai mức giá sau thuế.", "Find the original price and separate the two prices after tax."],
        ["Ban đầu 90 = 1,5Q nên Q = 60, giá 40. Sau thuế 90 − 1,5Q = 30 nên Q = 40.", "Initially 90 = 1.5Q so Q = 60 and price is 40. After tax 90 − 1.5Q = 30 gives Q = 40."],
        ["Người mua trả 60, người bán giữ 30. So từng mức với 40 và kiểm tra tổng gánh nặng bằng 30.", "Buyers pay 60 and sellers keep 30. Compare each with 40 and check the burdens sum to 30."],
        ["Người mua chịu 20, người bán chịu 10 nghìn đồng", "Buyers bear 20 and sellers bear 10 thousand VND"]),
      task(
        ["Giá cầu 100 − Q, giá cung 10 + Q/2, đơn vị nghìn đồng, Q là lượng mỗi ngày. Khi thuế lên 100 nghìn đồng/sản phẩm, thu ngân sách và thặng dư mất đi mỗi ngày là bao nhiêu? Giả sử thị trường cạnh tranh, không ngoại tác.", "Demand price is 100 − Q and supply price is 10 + Q/2 in thousand VND, with daily quantity Q. At a tax of 100 thousand VND per unit, find daily tax revenue and deadweight loss. Assume competition and no externalities."],
        ["So thuế với chênh lệch lớn nhất giữa hai mức giá ở Q = 0.", "Compare tax with the largest price gap at Q = 0."],
        ["Chênh lệch lớn nhất là 90 nên không có giao dịch. Trước thuế, 90 − 1,5Q = 0 cho Q = 60.", "The largest gap is 90 so trade ceases. Before tax, 90 − 1.5Q = 0 gives Q = 60."],
        ["Thu bằng 100 × 0. Mất cả tam giác thặng dư ban đầu có diện tích 90 × 60/2 nghìn đồng.", "Revenue is 100 × 0. The whole original surplus triangle of 90 × 60/2 thousand VND is lost."],
        ["Thu 0 đồng, mất 2,7 triệu đồng/ngày", "Zero revenue and 2.7 million VND lost per day"]),
    ],
    adv: [
      task(
        ["Giá bán P = 100 − q, biến phí 6 mỗi sản phẩm, định phí 600 mỗi ngày, tính bằng nghìn đồng. Chỉ làm được tối đa 45 sản phẩm/ngày và bán hết. Chọn sản lượng nào để lãi nhiều nhất?", "Price P = 100 − q, unit variable cost 6 and daily fixed cost 600, all in thousand VND. Up to 45 items can be produced and sold each day. What output maximises profit?"],
        ["Tìm đỉnh của hàm lợi nhuận rồi kiểm tra giới hạn công suất.", "Find the profit vertex and check the capacity constraint."],
        ["Lợi nhuận là 94q − q² − 600. Đạo hàm 94 − 2q dương trên [0, 45].", "Profit is 94q − q² − 600. Its derivative 94 − 2q is positive on [0, 45]."],
        ["Đỉnh 47 vượt công suất. Tại biên phải, lãi bằng (94 − 45) × 45 − 600.", "The vertex 47 exceeds capacity. At the right endpoint profit equals (94 − 45) × 45 − 600."],
        ["45 sản phẩm, lãi 1.605 nghìn đồng/ngày", "45 items, daily profit of 1,605 thousand VND"]),
      task(
        ["P = 100 − q, biến phí 105 mỗi sản phẩm. Định phí 600 vẫn phải trả nếu không sản xuất. Đơn vị nghìn đồng. Với q nguyên từ 0 đến 45 và bán hết sản lượng, lỗ ít nhất bao nhiêu?", "P = 100 − q and unit variable cost is 105. Fixed cost of 600 remains due even at zero output. Amounts are in thousand VND. For integer q from 0 to 45 with all output sold, what is the smallest loss?"],
        ["So giá bán cao nhất với biến phí trước khi trừ định phí.", "Compare the highest possible price with variable cost before deducting fixed cost."],
        ["Lợi nhuận là −5q − q² − 600. Khi q > 0, cả hai số hạng chứa q đều âm.", "Profit is −5q − q² − 600. For positive q both terms involving q are negative."],
        ["Chọn q = 0 tránh được lỗ biến đổi nhưng vẫn phải chịu định phí.", "At q = 0 the variable loss disappears but fixed cost remains."],
        ["Lỗ ít nhất 600 nghìn đồng khi không sản xuất", "Minimum loss of 600 thousand VND at zero output"]),
    ],
  },
};

type Lesson = Record<Level, ScienceLayer>;
export function withDecisions(field: Field, lesson: Lesson): Lesson {
  const extend = (level: Level) => {
    const layer = lesson[level];
    return { ...layer, extraDrills: [...(layer.extraDrills ?? []), ...decisionDrills[field][level].map((drill,i) => ({...drill, decisionStart: i === 0}))] };
  };
  return { basic: extend("basic"), exam: extend("exam"), adv: extend("adv") };
}
