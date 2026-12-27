import type { ScienceId } from "../catalog.ts";
import type { Project } from "./types.ts";

export const projects = {
  "ke-toan": {
    question: ["Cửa hàng có lãi nhưng tiền mặt có tăng cùng mức không?","Did cash increase by the shop’s profit?"],
    context: ["Theo dõi một tháng, đơn vị triệu đồng. Mã B1, B2, B3 là đơn đã giao. Mã C1 là chi phí vận hành phát sinh và trả ngay. Hàng bán lấy từ tồn đầu kỳ đã trả tiền. Khách không nợ đầu kỳ. Bỏ qua thuế và các khoản khác.","Track one month in million VND. B1, B2 and B3 are delivered orders. C1 is an operating expense incurred and paid immediately. Goods sold came from inventory paid for before this month. No opening receivables. Ignore tax and other entries."],
    csv: `id,revenue,cogs,received,expense,paid
B1,45,27,30,0,0
B2,30,19,30,0,0
B3,25,14,10,0,0
C1,0,0,0,18,18
`,
    headers: [["Mã","ID"],["Doanh thu","Revenue"],["Giá vốn","COGS"],["Đã thu","Cash in"],["Chi phí khác","Other cost"],["Đã chi","Cash out"]],
    tasks: [
      ["Lập bút toán cho B1. Tách tiền đã thu và phần khách còn nợ, ghi giá vốn và giảm tồn kho.","Journalise B1. Separate cash received from amounts owed, record cost of sales and reduce inventory."],
      ["Lập báo cáo kết quả kinh doanh. Đối chiếu tổng doanh thu với tiền thu và phần phải thu cuối tháng.","Build an income statement. Reconcile sales with receipts and closing receivables."],
      ["Tính dòng tiền trực tiếp, rồi kiểm tra lại từ lợi nhuận bằng biến động phải thu và tồn kho.","Compute cash flow directly and reconcile from profit using changes in receivables and inventory."],
    ],
    checks: [
      {
        prompt: ["Lợi nhuận tháng này là bao nhiêu?","What is this month’s profit?"],
        unit: ["triệu đồng","million VND"],
        value: 22,
        hint: ["Dùng doanh thu của hàng đã giao, kể cả phần bán chịu.","Use sales earned on delivery, including credit sales."],
        steps: [["Doanh thu 45 + 30 + 25 = 100. Giá vốn 27 + 19 + 14 = 60.","Sales total 45 + 30 + 25 = 100. Cost of sales is 27 + 19 + 14 = 60."],["Lợi nhuận bằng 100 − 60 − 18 = 22.","Profit is 100 − 60 − 18 = 22."]],
      },
      {
        prompt: ["Dòng tiền thuần từ hoạt động trong tháng bằng bao nhiêu?","What is operating cash flow for the month?"],
        unit: ["triệu đồng","million VND"],
        value: 52,
        hint: ["Giá vốn đã được trả từ kỳ trước.","Inventory was paid for earlier."],
        steps: [["Thu 30 + 30 + 10 = 70. Chi 18, còn 52. Phải thu tăng 30.","Receipts are 30 + 30 + 10 = 70. Pay 18, leaving 52. Receivables grow by 30."],["Đối chiếu gián tiếp cho 22 − 30 + 60 = 52 vì tồn kho giảm 60.","The indirect reconciliation gives 22 − 30 + 60 = 52 as inventory fell by 60."]],
      },
    ],
    product: ["Nộp bảng bút toán cân Nợ và Có, báo cáo lãi và hai cách tính dòng tiền trùng khớp. Viết một câu giải thích chênh lệch.","Submit balanced journal entries, an income statement and matching direct and indirect cash calculations. Explain the difference in one sentence."],
    extend: ["Giả sử thu thêm 5 triệu của B3 ngay trong tháng. Dự đoán chỉ tiêu nào đổi trước khi sửa dữ liệu.","Collect an additional 5 million on B3 this month. Predict which figures change before editing the data."],
    sources: ["accrual","stock","cash"],
    python: `def total(field):
    return sum(int(r[field]) for r in rows)

sales, costs = total("revenue"), total("cogs")
received, paid = total("received"), total("paid")
profit = sales - costs - total("expense")
receivables = sales - received
cash = received - paid
assert paid == total("expense") and receivables >= 0
assert cash == profit - receivables + costs
print(profit, cash)
`,
  },
  "du-lieu": {
    question: ["Cửa hàng có thể công bố tỉ lệ giao đúng hẹn nào khi một mã bị lặp và một kết quả còn thiếu?","Which on-time rate can the shop report with a duplicate ID and an unknown outcome?"],
    context: ["Một mã ứng với một đơn. Giá trị 1 nghĩa là đúng hẹn, 0 là muộn, ô trống là chưa rõ. Chỉ bỏ bản sao giống hoàn toàn. Nếu cùng mã khác nội dung, dừng và đối chiếu. Tỉ lệ chính dùng các đơn có kết quả.","One ID identifies one order. 1 means on time, 0 late, and blank unknown. Drop exact duplicates only. Stop for review if the same ID has conflicting entries. Report the primary rate among known outcomes."],
    csv: `order_id,area,on_time
D1,A,1
D2,A,0
D2,A,0
D3,B,1
D4,B,1
D5,B,1
D6,B,
`,
    headers: [["Mã đơn","Order"],["Khu","Area"],["Đúng hẹn","On time"]],
    tasks: [
      ["Ghi lại số dòng gốc, dòng trùng, mã duy nhất và kết quả thiếu. Đánh dấu bản sao trước khi loại.","Record original rows, duplicates, distinct IDs and missing outcomes. Flag the duplicate before excluding it."],
      ["Tạo bảng theo khu gồm tử số, mẫu số và tỉ lệ. Gộp bằng tổng số đơn có kết quả.","Create area totals with numerators, denominators and rates. Pool using the number of orders with known outcomes."],
      ["Thử hai giả định cho D6. Báo khoảng có thể xảy ra nếu tính đủ các đơn, không gọi đó là khoảng tin cậy.","Try both outcomes for D6. Report the possible range over all orders, without calling it a confidence interval."],
    ],
    checks: [
      {
        prompt: ["Tỉ lệ đúng hẹn trên đơn có kết quả sau khi lọc trùng là bao nhiêu?","What is the on-time percentage among known outcomes after deduplication?"],
        unit: ["%","%"],
        value: 80,
        hint: ["Đếm D2 một lần và tạm loại D6 khỏi mẫu số.","Count D2 once and omit D6 from the denominator for now."],
        steps: [["A có 1/2 đúng hẹn, B có 3/3. Có 5 đơn biết kết quả.","A has 1/2 on time, B has 3/3. Outcomes are known for 5 orders."],["Gộp thành 4/5 = 80%. Trung bình hai phần trăm sẽ cho 75% và đặt sai trọng số.","Pooling gives 4/5 = 80%. Averaging the two percentages gives 75% with incorrect weights."]],
      },
      {
        prompt: ["Nếu D6 muộn, tính tỉ lệ đúng hẹn toàn bộ, làm tròn đến 2 chữ số sau dấu phẩy.","If D6 was late, give the overall on-time percentage to 2 decimal places."],
        unit: ["%","%"],
        value: 66.66666666666667,
        tolerance: 0.005,
        decimalPlaces: 2,
        hint: ["Lúc này mẫu số là tất cả mã duy nhất.","The denominator now includes every distinct ID."],
        steps: [["Có 4 đơn đúng trong 6 đơn. Tỉ lệ 400/6% xấp xỉ 66,67%.","4 of 6 orders are on time. The rate is 400/6%, approximately 66.67%."],["Nếu D6 đúng hẹn, tỉ lệ sẽ là 5/6, xấp xỉ 83,33%. Hai đầu mút cho biết tác động của dữ liệu thiếu.","If D6 were on time, 5/6 would give about 83.33%. The two endpoints show the effect of missing data."]],
      },
    ],
    product: ["Nộp tệp sạch, nhật ký loại dòng và bảng theo khu kèm mẫu số. Nêu rõ vì sao chưa thể coi tỉ lệ quan sát là tỉ lệ thật của mọi đơn.","Submit cleaned data, exclusions and an area report including denominators. Explain why the observed rate need not equal the full rate."],
    extend: ["Sửa một bản sao D2 thành 1. Thiết kế thông báo xung đột thay vì tự chọn một dòng.","Change one D2 entry to 1. Design a conflict report instead of silently choosing a row."],
    sources: ["missing","merge","group"],
    python: `orders = {}
for row in rows:
    key = row["order_id"]
    if not key or row["on_time"] not in {"0","1",""}:
        raise ValueError("invalid row")
    if key in orders and orders[key] != row:
        raise ValueError("conflict " + key)
    orders[key] = row
known = [int(r["on_time"]) for r in orders.values() if r["on_time"] != ""]
if not known:
    raise ValueError("no outcomes")
print(100*sum(known)/len(known), 100*sum(known)/len(orders))
`,
  },
  "kinh-te": {
    question: ["Trong mô hình của phiên chợ, ở đâu cung vừa bằng cầu và mức giá thấp hơn có gây thiếu hàng không?","Where does supply equal demand in this market model, and would a lower price cause a shortage?"],
    context: ["Giá tính bằng nghìn đồng mỗi kg. Lượng là kg mỗi phiên. Giả sử các đường thẳng nối tiếp giữa các điểm đo từ 10 đến 25, các yếu tố khác giữ nguyên. Không dự đoán ngoài miền này.","Prices are thousand VND per kg and quantities are kg per market session. Assume straight lines between observations from 10 to 25, holding other factors fixed. Avoid extrapolating outside this interval."],
    csv: `price,demand,supply
10,90,30
15,75,45
20,60,60
25,45,75
`,
    headers: [["Giá","Price"],["Cầu (kg)","Demand (kg)"],["Cung (kg)","Supply (kg)"]],
    tasks: [
      ["Trên Oxy, đặt x là lượng, y là giá. Vẽ hai đường và ghi đơn vị.","Plot both curves on axes with quantity x and price y. Label units."],
      ["Dùng hai điểm viết lượng cầu và cung theo giá p. Kiểm tra lại ở hai điểm còn lại.","Use two points to express demand and supply as functions of price p. Check the two remaining rows."],
      ["Giải phương trình cân bằng, sau đó tính lượng thiếu nếu giá giữ ở 15.","Solve for equilibrium, then estimate shortage at a fixed price of 15."],
    ],
    checks: [
      {
        prompt: ["Giá cân bằng là bao nhiêu?","What is the equilibrium price?"],
        unit: ["nghìn đồng/kg","thousand VND/kg"],
        value: 20,
        hint: ["Mỗi khi giá tăng 5, cầu giảm 15 và cung tăng 15.","Each price increase of 5 lowers demand by 15 and raises supply by 15."],
        steps: [["Theo giá p, cầu bằng 120 − 3p và cung bằng 3p.","At price p demand is 120 − 3p and supply is 3p."],["120 − 3p = 3p cho p = 20, thuộc miền xét. Cả hai lượng đều là 60 kg.","120 − 3p = 3p gives p = 20 in the domain. Both quantities are 60 kg."]],
      },
      {
        prompt: ["Ở giá 15, thiếu bao nhiêu kg?","How many kg are missing at price 15?"],
        unit: ["kg","kg"],
        value: 30,
        hint: ["Lấy phần dương của cầu trừ cung.","Take the positive part of demand minus supply."],
        steps: [["Bảng cho cầu 75 và cung 45.","The table shows demand 75 and supply 45."],["Thiếu 75 − 45 = 30 kg. Không thể kết luận lượng hàng bán thực tế chỉ từ hai đường này.","The gap is 75 − 45 = 30 kg. The curves alone do not establish actual sales."]],
      },
    ],
    product: ["Nộp đồ thị, hai phương trình và một câu mô tả tác động của giá giả định. Đánh dấu phần nội suy.","Submit the graph, both equations and a sentence about the hypothetical price. Label interpolation."],
    extend: ["Cộng thêm 12 kg cầu ở mọi mức giá, giữ nguyên cung và tìm giao điểm mới trong miền khảo sát.","Add 12 kg of demand at every price, hold supply fixed and find the new intersection within range."],
    sources: ["economy","xy"],
    python: `from fractions import Fraction

points = sorted((int(r["price"]), int(r["demand"]), int(r["supply"])) for r in rows)
p0,d0,s0 = points[0]
p1,d1,s1 = points[-1]
gap0, gap1 = d0-s0, d1-s1
for p,d,s in points:
    assert (d-d0)*(p1-p0) == (d1-d0)*(p-p0)
    assert (s-s0)*(p1-p0) == (s1-s0)*(p-p0)
if gap0 == gap1 or gap0*gap1 > 0:
    raise ValueError("no unique intersection in range")
price = p0 + Fraction(gap0*(p1-p0), gap0-gap1)
shortage = next(max(0,d-s) for p,d,s in points if p==15)
print(float(price), shortage)
`,
  },
  "doi-song": {
    question: ["Nên mua chung hay mua riêng gạch cho hai phòng nếu chỉ được mua nguyên hộp?","Should two rooms share tile purchases or buy separately if only whole boxes are sold?"],
    context: ["Hai phòng hình chữ nhật dùng chung loại gạch 40 cm × 40 cm, mỗi hộp 8 viên. Dự trù thêm 10% diện tích cho hao hụt. Giả sử có thể dùng chung phần dư, bỏ qua khe gạch. Đây là ước lượng theo diện tích.","Two rectangular rooms use the same 40 cm × 40 cm tiles with 8 per box. Allow an extra 10% of area for waste. Assume spare tiles can be shared and ignore grout. This is an area estimate."],
    csv: `room,length_m,width_m
A,4,3
B,3,2
`,
    headers: [["Phòng","Room"],["Dài (m)","Length (m)"],["Rộng (m)","Width (m)"]],
    tasks: [
      ["Đổi cạnh gạch sang mét. Tính diện tích mỗi phòng, mỗi viên và mỗi hộp.","Convert the side to metres. Compute the area per room, tile and box."],
      ["Tính nhu cầu gồm hao hụt. So sánh làm tròn lên sau khi gộp với làm tròn riêng.","Add the waste allowance. Compare rounding up after pooling with rounding each room separately."],
      ["Vẽ sơ đồ một hàng gạch. Giải thích vì sao kích thước vết cắt có thể thay đổi số hộp thực mua.","Sketch a row of tiles. Explain how cut shapes may affect the actual purchase."],
    ],
    checks: [
      {
        prompt: ["Gộp cả hai phòng thì cần tối thiểu bao nhiêu hộp theo ước lượng diện tích?","Pooling the rooms, what is the smallest box count under the area estimate?"],
        unit: ["hộp","boxes"],
        value: 16,
        hint: ["Một hộp phủ 8 × 0,4 × 0,4 mét vuông.","A box covers 8 × 0.4 × 0.4 square metres."],
        steps: [["Tổng diện tích 18 m², dự trù 19,8 m². Một hộp phủ 1,28 m².","Total area 18 m² becomes 19.8 m². A box covers 1.28 m²."],["19,8/1,28 = 15,46875 nên mua 16 hộp.","19.8/1.28 = 15.46875, so buy 16 boxes."]],
      },
      {
        prompt: ["Mua riêng từng phòng cần tổng cộng bao nhiêu hộp?","How many boxes in total if each room buys separately?"],
        unit: ["hộp","boxes"],
        value: 17,
        hint: ["Áp dụng tỉ lệ hao hụt rồi làm tròn từng phòng.","Include waste before rounding each room."],
        steps: [["A cần 13,2/1,28 = 10,3125 nên 11 hộp.","A needs 13.2/1.28 = 10.3125, hence 11 boxes."],["B cần 6,6/1,28 = 5,15625 nên 6 hộp. Tổng là 17.","B needs 6.6/1.28 = 5.15625, hence 6 boxes. Total 17."]],
      },
    ],
    product: ["Lập bảng so sánh hai cách mua, ghi đơn vị và điều kiện để dùng chung phần dư. Tách ước lượng khỏi bản vẽ lát thực tế.","Compare both plans with units and the condition for sharing extras. Distinguish area estimates from a real layout."],
    extend: ["Thử hộp 6 viên hoặc hao hụt 15%. Kiểm tra khi nào việc gộp không tiết kiệm hộp nào.","Try 6 tiles per box or 15% waste. Check when pooling saves no boxes."],
    sources: ["constraint"],
    python: `from fractions import Fraction as F
from math import ceil

coverage = 8*F(40,100)**2
boxes = [F(r["length_m"])*F(r["width_m"])*F(11,10)/coverage for r in rows]
print(ceil(sum(boxes)), sum(ceil(x) for x in boxes))
`,
  },
} satisfies Partial<Record<ScienceId, Project>>;
