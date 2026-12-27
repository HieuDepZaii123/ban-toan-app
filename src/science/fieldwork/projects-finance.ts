import type { ScienceId } from "../catalog.ts";
import type { Project } from "./types.ts";

export const projects = {
  "tai-chinh": {
    question: ["Sau hai năm, khoản tiết kiệm mua được nhiều hơn bao nhiêu so với lúc đầu?","How much more can the savings buy after two years?"],
    context: ["Ban đầu có 100 triệu đồng, không nộp hay rút thêm, lãi nhập gốc cuối năm. Bảng cho lãi suất và mức tăng giá của cùng một giỏ hàng theo năm. Bỏ qua thuế, phí và thay đổi cơ cấu tiêu dùng.","Start with 100 million VND, no deposits or withdrawals, annual compounding. The table gives annual interest and price changes for a fixed basket. Ignore taxes, fees and changes in consumption."],
    csv: `year,interest_pct,inflation_pct
1,10,5
2,5,0
`,
    headers: [["Năm","Year"],["Lãi (%)","Interest (%)"],["Tăng giá (%)","Inflation (%)"]],
    tasks: [
      ["Chọn chỉ số giá ban đầu bằng 100. Đổi từng phần trăm sang hệ số tăng trưởng.","Start a price index at 100. Convert each percentage to a growth factor."],
      ["Tính số dư và chỉ số giá sau từng năm bằng phép nhân liên tiếp.","Compute balances and price indices by compounding each year."],
      ["Quy số dư năm 2 về giá năm 0. So với cách lấy lãi danh nghĩa trừ lạm phát.","Express year 2 in year 0 prices. Compare with subtracting inflation from nominal growth."],
    ],
    checks: [
      {
        prompt: ["Số dư danh nghĩa cuối năm 2 là bao nhiêu?","What is the nominal balance at the end of year 2?"],
        unit: ["triệu đồng","million VND"],
        value: 115.5,
        hint: ["Lãi năm 2 tính trên cả lãi năm 1.","Year 2 earns interest on year 1 interest."],
        steps: [["Năm 1 có 100 × 1,10 = 110.","Year 1 gives 100 × 1.10 = 110."],["Năm 2 có 110 × 1,05 = 115,5.","Year 2 gives 110 × 1.05 = 115.5."]],
      },
      {
        prompt: ["Sức mua tăng tổng cộng bao nhiêu phần trăm?","What is the cumulative real growth percentage?"],
        unit: ["%","%"],
        value: 10,
        hint: ["Chia hệ số tăng số dư cho hệ số tăng giá.","Divide the balance factor by the price factor."],
        steps: [["Chỉ số giá cuối kỳ là 105. Số dư thực bằng 115,5/1,05 = 110.","The closing price index is 105. Real balance equals 115.5/1.05 = 110."],["So với 100, sức mua tăng 10%. Phép trừ 15,5 − 5 chỉ là xấp xỉ.","Relative to 100, purchasing power rose 10%. The difference 15.5 − 5 is an approximation."]],
      },
    ],
    product: ["Nộp bảng ba mốc thời gian và đồ thị hai đường cùng gốc 100. Ghi rõ đơn vị của mỗi đường và giả định về giỏ hàng.","Submit a three-date table and two lines indexed to 100. Label both and state the basket assumption."],
    extend: ["Tìm mức tăng giá năm 2 khiến sức mua cuối kỳ bằng ban đầu, giữ nguyên hai lãi suất.","Find the year 2 inflation rate that leaves purchasing power unchanged at the given interest rates."],
    sources: ["tvm","returns"],
    python: `from fractions import Fraction as F

balance = F(100)
prices = F(1)
for r in rows:
    balance *= 1 + F(r["interest_pct"])/100
    prices *= 1 + F(r["inflation_pct"])/100
    if prices <= 0:
        raise ValueError("price index")
print(float(balance), float(balance/prices-100))
`,
  },
  "cau-truc-von": {
    question: ["Phương án có nhiều nợ hơn có thực sự rẻ hơn theo chi phí vốn bình quân gia quyền (WACC)?","Does more debt lower the weighted average cost of capital (WACC) in these scenarios?"],
    context: ["E và D là giá trị thị trường vốn chủ và nợ theo tỉ đồng. Re và Rd là chi phí vốn chủ và nợ trước thuế theo % năm. Giả định chỉ có hai nguồn vốn, lãi vay được khấu trừ đầy đủ và có đủ lợi nhuận chịu thuế. Thuế suất chỉ là tham số mô phỏng.","E and D are market equity and debt in billion VND. Re and Rd are annual equity and pre-tax borrowing costs in percent. Assume only these sources, full interest deductibility and enough taxable profit. The tax rate is simulated."],
    csv: `case,E,D,Re_pct,Rd_pct,tax_pct
A,60,40,12,5,20
B,40,60,16,8,20
`,
    headers: [["Cách","Plan"],["E","E"],["D","D"],["Re (%)","Re (%)"],["Rd (%)","Rd (%)"],["Thuế (%)","Tax (%)"]],
    tasks: [
      ["Tính E/(E + D) và D/(E + D) với tổng vốn dương. Xác nhận tổng trọng số bằng 1.","Compute E/(E + D) and D/(E + D) for positive total capital. Check the weights sum to 1."],
      ["Nhân riêng Rd với (1 − thuế suất) trước khi tính trung bình có trọng số.","Apply (1 − tax rate) only to Rd before taking the weighted mean."],
      ["So sánh hai phương án. Nêu ảnh hưởng của việc thay đổi đồng thời tỉ lệ nợ và chi phí từng nguồn.","Compare plans and discuss how both leverage and the component costs change."],
    ],
    checks: [
      {
        prompt: ["WACC phương án A là bao nhiêu phần trăm một năm?","What is plan A’s annual WACC in percent?"],
        unit: ["%","%"],
        value: 8.8,
        hint: ["Nợ sau thuế của A có chi phí 5% × 0,8.","A’s after-tax debt costs 5% × 0.8."],
        steps: [["Chi phí nợ sau thuế 4%, trọng số vốn chủ 0,6 và nợ 0,4.","After-tax debt costs 4%, with equity weight 0.6 and debt weight 0.4."],["0,6 × 12 + 0,4 × 4 = 8,8%.","0.6 × 12 + 0.4 × 4 = 8.8%."]],
      },
      {
        prompt: ["WACC của B cao hơn A bao nhiêu điểm phần trăm?","By how many percentage points does B’s WACC exceed A’s?"],
        unit: ["điểm %","percentage points"],
        value: 1.44,
        hint: ["Tính WACC mới với cả Re và Rd mới.","Use the new values of both Re and Rd."],
        steps: [["B có WACC bằng 0,4 × 16 + 0,6 × 8 × 0,8 = 10,24%.","B’s WACC equals 0.4 × 16 + 0.6 × 8 × 0.8 = 10.24%."],["Chênh lệch 10,24 − 8,8 = 1,44 điểm phần trăm. Hai kịch bản chưa đủ tìm cấu trúc tối ưu.","The gap is 10.24 − 8.8 = 1.44 percentage points. Two cases cannot identify an optimal structure."]],
      },
    ],
    product: ["Lập bảng chi phí và đóng góp của từng nguồn. Ghi điều kiện dùng lá chắn thuế và giới hạn của so sánh.","Build a cost-contribution table. State the tax-shield condition and the limit of this comparison."],
    extend: ["Cho thuế suất bằng 0 ở cả hai dòng. Tách tác động của giả định thuế khỏi tác động của chi phí vốn chủ.","Set tax to zero in both rows. Separate the assumed tax effect from changes in equity cost."],
    sources: ["capital"],
    python: `from decimal import Decimal as D
def wacc(row):
    e,d,re,rd,t = (D(row[x]) for x in ("E","D","Re_pct","Rd_pct","tax_pct"))
    if min(e,d)<0 or e+d<=0 or not 0<=t<=100:
        raise ValueError("weights or tax")
    return (e*re + d*rd*(1-t/100))/(e+d)
plans = {r["case"]: wacc(r) for r in rows}
print(plans["A"], plans["B"]-plans["A"])
`,
  },
  "dinh-gia": {
    question: ["Nếu tiền thu ở năm cuối giảm, giá trị hiện tại ròng của dự án đổi dấu ở đâu?","At what final cash inflow does the project’s net present value change sign?"],
    context: ["Mua máy tại năm 0. Dòng tiền ròng nhận cuối mỗi năm, đơn vị triệu đồng. Chiết khấu cố định 10% mỗi năm, không có giá trị thanh lý ngoài bảng. Dùng cùng đơn vị danh nghĩa cho dòng tiền và suất chiết khấu.","Buy at time 0. Net inflows arrive at each year end in million VND. Use a fixed annual discount rate of 10%, with no additional salvage amount. Cash flows and the rate are both nominal."],
    csv: `year,cash
0,-100
1,55
2,72.6
`,
    headers: [["Năm","Year"],["Dòng tiền (triệu đồng)","Cash flow (million VND)"]],
    tasks: [
      ["Vẽ trục thời gian, đánh dấu khoản chi âm tại 0. Tính hệ số chiết khấu 1/(1 + r)ᵗ với r > −1.","Draw a timeline and the negative outflow at 0. Compute discount factors 1/(1 + r)ᵗ for r > −1."],
      ["Quy từng khoản về năm 0, rồi cộng để tìm NPV. Giữ nguyên độ chính xác tới bước cuối.","Bring each cash flow to year 0 and sum for NPV. Keep full precision until the last step."],
      ["Thay dòng năm 2 bằng x. Giải NPV = 0, rồi thử một giá trị thấp hơn ngưỡng.","Replace year 2 cash flow with x. Solve NPV = 0 and try a smaller value."],
    ],
    checks: [
      {
        prompt: ["Giá trị hiện tại ròng là bao nhiêu?","What is the net present value?"],
        unit: ["triệu đồng","million VND"],
        value: 10,
        hint: ["Khoản tại năm 0 không chiết khấu thêm.","Do not discount the initial amount."],
        steps: [["55/1,1 = 50 và 72,6/1,21 = 60.","55/1.1 = 50 and 72.6/1.21 = 60."],["NPV = −100 + 50 + 60 = 10.","NPV = −100 + 50 + 60 = 10."]],
      },
      {
        prompt: ["Cần thu ròng bao nhiêu vào cuối năm 2 để NPV bằng 0?","What year 2 net inflow makes NPV zero?"],
        unit: ["triệu đồng","million VND"],
        value: 60.5,
        hint: ["Dòng năm 2 phải có hiện giá 50.","Year 2 must contribute a present value of 50."],
        steps: [["Giải −100 + 50 + x/1,21 = 0.","Solve −100 + 50 + x/1.21 = 0."],["x = 50 × 1,21 = 60,5. Thay lại được NPV bằng 0.","x = 50 × 1.21 = 60.5. Substitution gives zero NPV."]],
      },
    ],
    product: ["Nộp bảng quy đổi, đường NPV theo dòng tiền năm 2 và nhận xét có điều kiện về dấu NPV.","Submit a discount table, NPV versus year 2 cash flow plot and a conditional interpretation of the sign."],
    extend: ["Tính lại ngưỡng khi r là 8% và 12%. Nêu vì sao không thể thay dòng tiền bằng lợi nhuận kế toán.","Repeat for rates of 8% and 12%. Explain why accounting profit cannot simply replace cash flows."],
    sources: ["discount","tvm"],
    python: `from fractions import Fraction as F
f = F(11,10)
cash = {int(r["year"]): F(r["cash"]) for r in rows}
assert sorted(cash)==[0,1,2]
pv = [cash[t]/f**t for t in range(3)]
print(float(sum(pv)), float(-sum(pv[:2])*f**2))
`,
  },
  "dinh-luong": {
    question: ["Một quy tắc có còn tăng giá trị sau phí và đã từng giảm sâu nhất bao nhiêu?","Does the rule gain after costs and how far does its value fall from a past peak?"],
    context: ["Bắt đầu bằng 100 điểm. Tín hiệu 0 hoặc 1 được chốt cuối kỳ t và chỉ áp dụng kỳ t + 1. Bắt đầu ở vị thế 0. Mỗi lần đổi vị thế trừ 1 điểm phần trăm khỏi lợi suất kỳ đó, tiền nhàn rỗi sinh lời 0. Không tính phí đóng thêm cuối kỳ. Mọi số là giả lập.","Start at 100 points. A 0 or 1 signal decided at the end of t applies only in t + 1. Start with position 0. Each switch subtracts 1 percentage point from that period’s return, idle funds earn zero. No additional terminal fee. All figures are simulated."],
    csv: `period,end_signal,change_pct
1,1,30
2,1,11
3,0,-10
4,1,-20
5,0,6
`,
    headers: [["Kỳ","Period"],["Tín hiệu cuối kỳ","Closing signal"],["Thay đổi (%)","Change (%)"]],
    tasks: [
      ["Dịch tín hiệu xuống một dòng để được vị thế đầu kỳ. Giải thích vì sao không được dùng ngay tín hiệu của hôm nay.","Lag the signal by one row for each starting position. Explain why the same period’s closing signal cannot be used."],
      ["Nhân vị thế với mức thay đổi rồi trừ phí mỗi lần đổi vị thế. Nhân dồn các hệ số tăng trưởng.","Multiply position by the change and subtract a fee for each switch. Compound growth factors."],
      ["Tính đỉnh lũy kế gồm giá trị ban đầu và mức giảm 100 × (1 − giá trị/đỉnh). Đối chứng với mô hình không phí.","Track the running peak including the initial value and loss 100 × (1 − value/peak). Compare with zero fees."],
    ],
    checks: [
      {
        prompt: ["Giá trị cuối sau phí là bao nhiêu điểm?","What is the final value after costs?"],
        unit: ["điểm","points"],
        value: 102.9105,
        hint: ["Vị thế theo kỳ là 0, 1, 1, 0, 1. Có ba lần thay đổi.","Positions are 0, 1, 1, 0, 1. There are three switches."],
        steps: [["Sau phí, lợi suất lần lượt là 0%, 10%, −10%, −1%, 5%.","Net returns are 0%, 10%, −10%, −1%, 5%."],["Giá trị đi qua 100, 110, 99, 98,01 và 102,9105 điểm.","Values are 100, 110, 99, 98.01 and 102.9105 points."]],
      },
      {
        prompt: ["Mức sụt giảm lớn nhất từ đỉnh, ghi bằng số phần trăm dương?","What is the maximum peak-to-trough drawdown as a positive percentage?"],
        unit: ["%","%"],
        value: 10.9,
        hint: ["Tìm đỉnh xuất hiện trước đáy.","Look for a peak preceding the trough."],
        steps: [["Đỉnh 110 ở kỳ 2 và đáy sau đó là 98,01 ở kỳ 4.","The peak is 110 at period 2, followed by 98.01 at period 4."],["100 × (1 − 98,01/110) = 10,9%. Kết thúc có lãi không loại trừ sụt giảm giữa kỳ.","100 × (1 − 98.01/110) = 10.9%. A positive finish does not preclude interim losses."]],
      },
    ],
    product: ["Nộp bảng vị thế, phí, giá trị và đỉnh từng kỳ. Vẽ đường có và không phí. Nêu vì sao 5 kỳ không đủ kết luận về hiệu quả tương lai.","Submit a table of positions, fees, values and peaks. Plot both cost cases. Explain why five periods cannot establish future performance."],
    extend: ["Khóa quy tắc rồi tự tạo năm kỳ chưa dùng để kiểm tra. Ghi ngày khóa giả định và không chỉnh quy tắc theo kết quả kiểm tra.","Freeze the rule and create five new held-out periods. Record when the assumptions were frozen and avoid tuning on the test output."],
    sources: ["returns","backtest","drawdown","times"],
    python: `from fractions import Fraction as F
def simulate(cost):
    position = signal = 0
    value = peak = F(100)
    loss = F(0)
    for t,r in enumerate(rows,1):
        if int(r["period"]) != t or r["end_signal"] not in ("0","1"):
            raise ValueError("time or signal")
        change = signal*F(r["change_pct"]) - cost*abs(signal-position)
        if change < -100:
            raise ValueError("insolvent model")
        value *= 1 + change/100
        peak = max(peak, value)
        loss = max(loss,100*(1-value/peak))
        position, signal = signal, int(r["end_signal"])
    return value, loss
value, loss = simulate(1)
assert simulate(0)[0] >= value
print(float(value), float(loss))
`,
  },
} satisfies Partial<Record<ScienceId, Project>>;
