import type { ModelLesson, Pair } from "./scienceModels.ts";

type Claim = ModelLesson["tf"]["items"][number];
type Reading = readonly [input: number, proposed: number];
type Experiment = Pick<ModelLesson, "area" | "id" | "title" | "model" | "limit" | "source"> & {
  context: Pair;
  input: Pair;
  output: Pair;
  start: number;
  min?: number;
  max?: number;
  step?: number;
  discrete?: boolean;
  xTicks: number[];
  yTicks: number[];
  calculate: (x: number) => number;
  extra: (x: number) => ReturnType<ModelLesson["metrics"]>[number];
  explain: Pair;
  calculation: Pair;
  takeaway: Pair;
  quiz: { x: number; choices: readonly [number, number, number, number]; why: Pair };
  checks: readonly [Claim | Reading, Claim | Reading, Claim | Reading, Claim | Reading];
  challenge: ModelLesson["short"];
  review: keyof typeof links;
};

const links = {
  percent: ["/kien-thuc/6/ti-so-phan-tram", "Lớp 6 · Tỉ số phần trăm", "Grade 6 · Percentages"],
  expression: ["/kien-thuc/7/gia-tri-bt", "Lớp 7 · Giá trị biểu thức", "Grade 7 · Expressions"],
  linear: ["/kien-thuc/8/ham-bac-nhat", "Lớp 8 · Hàm số bậc nhất", "Grade 8 · Linear functions"],
  equation: ["/kien-thuc/8/pt-bac-nhat", "Lớp 8 · Phương trình bậc nhất", "Grade 8 · Linear equations"],
  mean: ["/kien-thuc/10/so-trung-binh", "Lớp 10 · Số trung bình", "Grade 10 · Sample mean"],
  quadratic: ["/kien-thuc/10/do-thi", "Lớp 10 · Hàm số bậc hai", "Grade 10 · Quadratic functions"],
  sequence: ["/kien-thuc/11/cap-so", "Lớp 11 · Cấp số cộng", "Grade 11 · Arithmetic sequences"],
  exponential: ["/kien-thuc/11/ham-mu", "Lớp 11 · Hàm số mũ", "Grade 11 · Exponential functions"],
  log: ["/kien-thuc/11/phep-tinh-log", "Lớp 11 · Logarit", "Grade 11 · Logarithms"],
} as const;

function claim(truth: boolean, text: Pair, why: Pair): Claim { return { text, truth, why }; }
function vi(n: number) { return String(n).replace(".", ","); }
function rounded(n: number) { return Math.round(n * 1e8) / 1e8; }

// Use the same function for the graph, marker, worked example and numerical checks.
function experiment(e: Experiment): ModelLesson {
  const { xTicks, yTicks, input, output, start, calculate, quiz } = e;
  const [href, vn, en] = links[e.review];
  const result = calculate(start);
  const answer = quiz.choices.indexOf(rounded(calculate(quiz.x)));
  if (answer === -1 || new Set(quiz.choices).size !== 4) throw Error("Invalid choices for " + e.id);
  const read = (x: number, y: number): Pair => [
    input[0] + " = " + vi(x) + " → " + output[0] + " = " + vi(y) + ".",
    input[1] + " = " + x + " → " + output[1] + " = " + y + ".",
  ];
  const predict = (x: number): Pair => [
    input[0] + " = " + vi(x) + ". " + output[0] + " bằng bao nhiêu?",
    input[1] + " = " + x + ". Find the following value — " + output[1] + ".",
  ];
  const choice = (n: number): Pair => [vi(n), String(n)];
  const [a, b, c, d] = quiz.choices;
  return {
    id: e.id, area: e.area, title: e.title, strand: [vn, en], model: e.model, modelNote: e.explain,
    question: [e.context[0] + " " + predict(start)[0], e.context[1] + " " + predict(start)[1]],
    slider: { label: input, min: e.min ?? 0, max: e.max ?? xTicks[xTicks.length - 1]!, step: e.step ?? 1, initial: start },
    chart: { xLabel: input, yLabel: output, xTicks, yTicks, xMax: xTicks[xTicks.length - 1]!, yMax: yTicks[yTicks.length - 1]!, discrete: e.discrete },
    curve: calculate, marker: x => [x, calculate(x)],
    metrics: x => [{ label: output, value: calculate(x) }, e.extra(x)],
    steps: [
      { claim: ["Xác định dữ kiện", "Identify the inputs"], why: e.context },
      { claim: ["Thay số vào mô hình", "Substitute the values"], why: e.calculation },
      { claim: Number.isInteger(rounded(result)) ? read(start, rounded(result)) : [
        output[0] + " ≈ " + vi(Number(result.toFixed(2))),
        output[1] + " ≈ " + result.toFixed(2),
      ], why: e.takeaway },
    ],
    limit: e.limit, source: e.source, links: [{ href, label: [vn, en] }],
    mcq: {
      prompt: predict(quiz.x), hint: e.explain, why: quiz.why, answer: answer as 0 | 1 | 2 | 3,
      options: [choice(a), choice(b), choice(c), choice(d)],
    },
    tf: {
      context: e.context,
      items: e.checks.map(item => {
        if ("truth" in item) return item;
        const [x, proposed] = item;
        const actual = rounded(calculate(x));
        return claim(actual === proposed, read(x, proposed), read(x, actual));
      }),
    },
    short: e.challenge,
  };
}

export const appliedModels: readonly ModelLesson[] = [
  experiment({
    id: "tong-vong-lap", area: "python", review: "sequence",
    title: ["Vòng lặp in bao nhiêu ngôi sao?", "How many stars does the loop print?"],
    context: ["Với n dòng, vòng lặp range(1, n + 1) in i dấu sao ở dòng thứ i.", "For n rows, the loop range(1, n + 1) prints i stars on row i."],
    input: ["Số dòng", "Rows"], output: ["Tổng số sao", "Total stars"],
    model: "S(n)=1+2+\\cdots+n=\\frac{n(n+1)}{2}",
    start: 8, discrete: true, xTicks: [0,5,10,15,20], yTicks: [0,55,110,165,220],
    calculate: n => n*(n+1)/2, extra: n => ({ label: ["Sao ở dòng tiếp theo", "Stars in the next row"], value: n+1 }),
    explain: ["Ghép dòng đầu với dòng cuối, dòng thứ hai với dòng áp cuối.", "Pair the first row with the last, the second with the second to last."],
    calculation: ["1 + 8 = 2 + 7 = 3 + 6 = 4 + 5 = 9.", "1 + 8 = 2 + 7 = 3 + 6 = 4 + 5 = 9."],
    takeaway: ["Bốn cặp cho 4 × 9 sao. Thêm dòng thứ 9, tổng thành 45.", "Four pairs give 4 × 9 stars. Row 9 raises the total to 45."],
    limit: ["Chỉ đếm dấu sao, bỏ qua ký tự xuống dòng và khoảng trắng.", "Count only stars, excluding newlines and spaces."],
    quiz: { x: 5, choices: [15,10,20,25], why: ["1 + 2 + 3 + 4 + 5 = 15.", "1 + 2 + 3 + 4 + 5 = 15."] },
    checks: [[0,0], claim(false, ["range(1, 5) chạy 5 lượt.", "range(1, 5) runs five times."], ["Chỉ lấy 1, 2, 3, 4.", "It yields only 1, 2, 3, 4."]), [4,8],
      claim(true, ["Dòng thứ 11 thêm 11 sao.", "Row 11 adds 11 stars."], ["S(11) − S(10) = 11.", "S(11) − S(10) = 11."])],
    challenge: { prompt: ["Cần mấy dòng để in đúng 78 sao?", "How many rows print exactly 78 stars?"], answer: 12, hint: ["Tìm hai số liên tiếp có tích 156.", "Find consecutive integers whose product is 156."], why: ["12 × 13 / 2 = 78.", "12 × 13 / 2 = 78."] },
  }),
  experiment({
    id: "trung-binh-bon-lan", area: "du-lieu", review: "mean",
    title: ["Một đơn giao chậm làm thay đổi số trung bình thế nào?", "How does a late delivery affect the mean?"],
    context: ["Ba đơn đầu mất 4, 6 và 8 phút. Đơn cuối mất x phút. Mỗi đơn có trọng số như nhau.", "The first three deliveries take 4, 6 and 8 minutes. The last takes x minutes. All have equal weight."],
    input: ["Đơn cuối (phút)", "Last delivery (min)"], output: ["Trung bình (phút)", "Mean (min)"],
    model: "\\bar t=\\frac{18+x}{4}",
    start: 22, xTicks: [0,10,20,30,40], yTicks: [0,5,10,15],
    calculate: x => (18+x)/4, extra: x => ({ label: ["Trung vị (phút)", "Median (min)"], value: 3 + Math.min(8,Math.max(4,x))/2 }),
    explain: ["Tổng ban đầu là 18 phút. Sau khi thêm x, chia tổng mới cho 4.", "Add x to the original 18 minutes, then divide by four."],
    calculation: ["(18 + 22) / 4 = 40 / 4.", "(18 + 22) / 4 = 40 / 4."],
    takeaway: ["Khi x ≥ 8, trung vị vẫn là 7 vì hai số giữa luôn là 6 và 8.", "For x ≥ 8 the median stays at 7 because 6 and 8 remain in the middle."],
    limit: ["Đơn giao chậm có thể là dữ liệu thật. Hãy tìm nguyên nhân trước khi loại một quan sát.", "A late delivery may be genuine. Investigate before dropping an observation."],
    quiz: { x: 14, choices: [7,6,8,9], why: ["32 / 4 = 8.", "32 / 4 = 8."] },
    checks: [[6,8], [10,7],
      claim(true, ["Tăng x 8 phút thì trung bình tăng 2 phút.", "Adding 8 minutes to x raises the mean by 2 minutes."], ["8 / 4 = 2.", "8 / 4 = 2."]),
      claim(false, ["Nếu x = 2 thì trung vị là 6.", "At x = 2 the median is 6."], ["Dãy 2, 4, 6, 8 có trung vị 5.", "The median of 2, 4, 6, 8 is 5."])],
    challenge: { prompt: ["Trung bình là 12 phút. Đơn cuối mất mấy phút?", "The mean is 12 minutes. How many minutes did the last delivery take?"], answer: 30, hint: ["Tìm tổng bốn thời gian rồi trừ 18.", "Find the total for four deliveries, then subtract 18."], why: ["4 × 12 − 18 = 30.", "4 × 12 − 18 = 30."] },
  }),
  experiment({
    id: "vuon-chu-vi", area: "chuyen", review: "quadratic",
    title: ["Rào khu vườn nào được diện tích lớn nhất?", "Which fenced garden has the largest area?"],
    context: ["Dùng hết 40 m hàng rào cho bốn cạnh một hình chữ nhật. Hai cạnh kề dài x và 20 − x mét.", "Fence all four sides of a rectangle with exactly 40 m. Adjacent sides measure x and 20 − x metres."],
    input: ["Cạnh thứ nhất (m)", "First side (m)"], output: ["Diện tích (m²)", "Area (m²)"],
    model: "S=x(20-x)=100-(x-10)^2",
    min: 0.5, max: 19.5, step: 0.5, start: 6, xTicks: [0,5,10,15,20], yTicks: [0,25,50,75,100],
    calculate: x => x*(20-x), extra: x => ({ label: ["Cạnh kia (m)", "Other side (m)"], value: 20-x }),
    explain: ["Tổng hai cạnh kề bằng nửa chu vi. Nhân hai cạnh để tính diện tích.", "Adjacent sides sum to half the perimeter. Multiply the two lengths."],
    calculation: ["Cạnh kia dài 20 − 6 = 14 m. Diện tích bằng 6 × 14.", "The other side is 20 − 6 = 14 m. Area is 6 × 14."],
    takeaway: ["Thử x = 10. Khi đó (x − 10)² nhỏ nhất và diện tích đạt 100 m².", "Try x = 10. This minimises (x − 10)² and gives 100 m²."],
    limit: ["Nếu tận dụng tường có sẵn làm một cạnh, ràng buộc sẽ đổi.", "Using a wall as one side changes the constraint."],
    quiz: { x: 8, choices: [64,96,80,100], why: ["8 × 12 = 96.", "8 × 12 = 96."] },
    checks: [[12,96], [5,100],
      claim(true, ["Đổi chỗ hai cạnh giữ nguyên diện tích.", "Swapping sides preserves area."], ["Hai thừa số đổi vị trí.", "The factors simply swap."]),
      claim(false, ["Có thể đạt 105 m².", "An area of 105 m² is possible."], ["100 trừ một bình phương không vượt 100.", "100 minus a square cannot exceed 100."])],
    challenge: { prompt: ["Vườn rộng 91 m². Cạnh ngắn dài bao nhiêu mét?", "A garden has area 91 m². Find the shorter side in metres."], answer: 7, hint: ["Tìm khoảng cách từ x đến 10 rồi chọn nghiệm nhỏ.", "Find the distance from x to 10 and take the smaller root."], why: ["(x − 10)² = 9 nên cạnh ngắn là 10 − 3 = 7.", "(x − 10)² = 9 gives 10 − 3 = 7."] },
  }),
  experiment({
    id: "gia-ve", area: "kinh-te", review: "quadratic",
    title: ["Giá vé nào đem lại doanh thu lớn nhất?", "Which ticket price maximises revenue?"],
    context: ["Câu lạc bộ dự tính bán 100 − 2p vé khi giá là p nghìn đồng, với p từ 0 đến 50.", "A club expects to sell 100 − 2p tickets at a price of p thousand VND, with p between 0 and 50."],
    input: ["Giá (nghìn đồng)", "Price (thousand VND)"], output: ["Doanh thu (nghìn đồng)", "Revenue (thousand VND)"],
    model: "R(p)=p(100-2p)=1250-2(p-25)^2",
    start: 20, xTicks: [0,10,20,30,40,50], yTicks: [0,350,700,1050,1400],
    calculate: p => p*(100-2*p), extra: p => ({ label: ["Số vé", "Tickets"], value: 100-2*p }),
    explain: ["Tìm số vé dự kiến rồi nhân với giá vé.", "Find expected sales and multiply by the price."],
    calculation: ["100 − 2 × 20 = 60 vé, mỗi vé 20 nghìn đồng.", "100 − 2 × 20 = 60 tickets at 20 thousand VND each."],
    takeaway: ["So sánh p = 20 và p = 30. Hai mức giá đối xứng qua 25 cho cùng doanh thu.", "Compare 20 and 30. Prices symmetric about 25 yield the same revenue."],
    limit: ["Đây là lượng cầu giả định. Muốn tính lợi nhuận phải trừ chi phí.", "Demand is hypothetical. Deduct costs to find profit."],
    quiz: { x: 10, choices: [80,400,1000,800], why: ["10 × 80 = 800.", "10 × 80 = 800."] },
    checks: [[50,500], [25,1250],
      claim(false, ["Giá 30 bán được 30 vé.", "At price 30 sales are 30."], ["100 − 60 = 40.", "100 − 60 = 40."]),
      claim(true, ["Tăng giá từ 30 lên 31 làm giảm doanh thu.", "Raising the price from 30 to 31 lowers revenue."], ["Giảm từ 1200 còn 1178.", "It drops from 1200 to 1178."])],
    challenge: { prompt: ["Giá nào tính bằng nghìn đồng cho doanh thu cao nhất?", "Which price in thousands of VND maximises revenue?"], answer: 25, hint: ["Tìm p để bình phương trong công thức bằng 0.", "Make the square in the formula zero."], why: ["Đỉnh parabol ở p = 25.", "The vertex is at p = 25."] },
  }),
  experiment({
    id: "coupon-trai-phieu", area: "tai-chinh", review: "percent",
    title: ["Trái phiếu trả bao nhiêu tiền mỗi kỳ?", "How much is each bond coupon payment?"],
    context: ["Trái phiếu mệnh giá 1 triệu đồng trả lãi cố định hai kỳ bằng nhau mỗi năm. Lãi suất coupon năm r% tính trên mệnh giá.", "A one-million-VND bond pays a fixed annual coupon of r% of face value in two equal instalments."],
    input: ["Coupon năm (%)", "Annual coupon (%)"], output: ["Lãi mỗi kỳ (nghìn đồng)", "Payment (thousand VND)"],
    model: "C=\\frac{1000\\cdot r}{100\\cdot 2}=5r",
    start: 6, step: 0.5, xTicks: [0,3,6,9,12], yTicks: [0,15,30,45,60],
    calculate: r => 5*r, extra: r => ({ label: ["Lãi cả năm (nghìn đồng)", "Annual interest (thousand VND)"], value: 10*r }),
    explain: ["Đổi 1 triệu thành 1000 nghìn. Nhân với lãi suất năm rồi chia hai.", "Express one million as 1000 thousand. Multiply by the annual rate and divide by two."],
    calculation: ["Cả năm nhận 1000 × 0,06 = 60 nghìn đồng.", "Annual interest is 1000 × 0.06 = 60 thousand VND."],
    takeaway: ["Trong trái phiếu, coupon là khoản lãi định kỳ. Khi mua sắm, coupon thường là phiếu giảm giá giúp giảm số tiền phải trả.", "A bond coupon is a periodic interest payment. A shopping coupon usually reduces the amount you pay."],
    limit: ["Giả sử thanh toán đúng hạn. Lợi suất còn phụ thuộc giá mua và các dòng tiền khác.", "Assume timely payments. Yield also depends on purchase price and other cash flows."],
    source: { label: "FINRA · Bonds", href: "https://www.finra.org/index.php/investors/investing/investment-products/bonds" },
    quiz: { x: 8, choices: [8,40,80,160], why: ["1000 × 0,08 / 2 = 40.", "1000 × 0.08 / 2 = 40."] },
    checks: [[4,20], claim(true, ["Tăng r thêm 1 điểm phần trăm làm C tăng 5 nghìn đồng.", "An extra percentage point adds 5 thousand VND per payment."], ["Hệ số của r là 5.", "The coefficient of r is 5."]),
      claim(false, ["Giá mua tăng thì coupon cố định tự tăng.", "A higher purchase price raises the fixed coupon."], ["Mệnh giá và lãi suất đã ấn định.", "Face value and coupon rate are fixed."]), [10,100]],
    challenge: { prompt: ["Mỗi kỳ trả 35 nghìn đồng. Coupon năm là bao nhiêu phần trăm?", "Each payment is 35 thousand VND. Find the annual coupon rate in percent."], answer: 7, hint: ["Tìm r khi 5r = 35.", "Solve 5r = 35."], why: ["35 / 5 = 7.", "35 / 5 = 7."] },
  }),
  experiment({
    id: "no-tren-von", area: "cau-truc-von", review: "equation",
    title: ["Một đồng vốn chủ sở hữu đi cùng mấy đồng nợ?", "How much debt per unit of equity?"],
    context: ["Tổng nguồn vốn 100 triệu đồng gồm nợ vay D và vốn chủ sở hữu E. Cả hai tính bằng triệu đồng.", "A company has 100 million VND in debt D and equity E combined. Both are in millions of VND."],
    input: ["Nợ vay (triệu đồng)", "Debt (million VND)"], output: ["Tỉ số nợ trên vốn chủ", "Debt-to-equity ratio"],
    model: "L=\\frac{D}{E}=\\frac{D}{100-D}",
    start: 60, xTicks: [0,20,40,60,80], yTicks: [0,1,2,3,4],
    calculate: d => d/(100-d), extra: d => ({ label: ["Vốn chủ (triệu đồng)", "Equity (million VND)"], value: 100-d }),
    explain: ["Lấy tổng vốn trừ nợ để tìm vốn chủ. Chia nợ cho vốn chủ.", "Subtract debt from total funding to get equity. Divide debt by equity."],
    calculation: ["E = 100 − 60 = 40. Mỗi 40 triệu vốn chủ đi cùng 60 triệu nợ.", "E = 100 − 60 = 40. There are 60 million in loans for 40 million in equity."],
    takeaway: ["Giữ tổng vốn cố định và tăng nợ thì tử số tăng và mẫu số giảm.", "With total funding fixed, more debt increases the numerator and reduces the denominator."],
    limit: ["Mô hình chỉ có hai nguồn vốn. Tỉ số này chưa cho biết doanh nghiệp có đủ tiền trả nợ đúng hạn hay không.", "This two-source model does not measure whether cash will be available when payments are due."],
    source: { label: "OpenStax · Solvency Ratios", href: "https://openstax.org/books/principles-finance/pages/6-4-solvency-ratios" },
    quiz: { x: 50, choices: [0.5,2,50,1], why: ["Nợ và vốn chủ đều bằng 50.", "Debt and equity both equal 50."] },
    checks: [[20,1], claim(false, ["Gấp đôi nợ thì L luôn gấp đôi.", "Doubling debt always doubles L."], ["Từ 25 lên 50, L tăng từ 1/3 lên 1.", "From 25 to 50, L rises from 1/3 to 1."]), [75,3],
      claim(true, ["Nợ lớn hơn 50 thì L > 1.", "Debt above 50 implies L > 1."], ["Khi đó nợ lớn hơn vốn chủ.", "Debt then exceeds equity."])],
    challenge: { prompt: ["Nợ gấp bốn lần vốn chủ. Nợ bao nhiêu triệu đồng?", "Debt is four times equity. Find debt in millions of VND."], answer: 80, hint: ["Chia 100 thành 5 phần bằng nhau.", "Split 100 into five equal parts."], why: ["Nợ chiếm 4 phần nên bằng 4 × 20 = 80.", "Debt takes four parts, so 4 × 20 = 80."] },
  }),
  experiment({
    id: "gia-tri-hien-tai", area: "dinh-gia", review: "exponential",
    title: ["Khoản thu tương lai đáng giá bao nhiêu hôm nay?", "What is a future payment worth today?"],
    context: ["Quy đổi khoản thu 121 triệu đồng sau n năm về hôm nay với tỉ lệ chiết khấu giả định 10% mỗi năm, ghép lãi hằng năm.", "Discount a single payment of 121 million VND due in n years at a hypothetical 10% per year compounded annually."],
    input: ["Số năm", "Years"], output: ["Giá trị hiện tại (triệu đồng)", "Present value (million VND)"],
    model: "V(n)=\\frac{121}{(1+0.10)^n}",
    start: 2, discrete: true, xTicks: [0,2,4,6,8,10], yTicks: [0,35,70,105,140],
    calculate: n => 121/1.1**n, extra: n => ({ label: ["Hệ số tích lũy", "Growth factor"], value: 1.1**n }),
    explain: ["Mỗi năm quy ngược về trước, chia cho 1,1 một lần.", "For each year back in time, divide by 1.1 once."],
    calculation: ["121 / 1,1 = 110. Lùi thêm một năm, 110 / 1,1 = 100.", "121 / 1.1 = 110. One more year back gives 110 / 1.1 = 100."],
    takeaway: ["Kiểm tra theo chiều ngược lại bằng cách nhân 100 với 1,1 hai lần.", "Check by multiplying 100 by 1.1 twice."],
    limit: ["Tỉ lệ chiết khấu được giả định cố định. Chỉ có một khoản thu cuối kỳ.", "The rate is constant and there is a single final payment."],
    source: { label: "OpenStax · Time Value of Money", href: "https://openstax.org/books/principles-finance-2e/pages/7-3-methods-for-solving-time-value-of-money-problems" },
    quiz: { x: 0, choices: [121,110,100,0], why: ["Nhận ngay thì hệ số quy đổi bằng 1.", "For immediate payment the factor is 1."] },
    checks: [[1,110], claim(true, ["Chờ thêm một năm làm V giảm.", "An extra year reduces V."], ["Chia số dương cho 1,1 làm nó nhỏ đi.", "Dividing a positive amount by 1.1 reduces it."]), [2,100],
      claim(false, ["Mỗi năm chờ thêm làm V giảm cùng một số tiền.", "The same amount is lost per extra year."], ["Năm đầu giảm 11 triệu, năm tiếp theo giảm 10 triệu.", "The first drop is 11 million and the next is 10 million."])],
    challenge: { prompt: ["Nếu V bằng 110 triệu đồng thì còn mấy năm đến ngày nhận tiền?", "If V is 110 million VND, how many years until payment?"], answer: 1, hint: ["Tìm n khi 1,1 mũ n bằng 121/110.", "Find n when 1.1 to the power n equals 121/110."], why: ["110 × 1,1 = 121.", "110 × 1.1 = 121."] },
  }),
  experiment({
    id: "hoa-von-so-tay", area: "ke-toan", review: "linear",
    title: ["Bán bao nhiêu cuốn sổ thì hòa vốn?", "How many notebooks cover the costs?"],
    context: ["Một quầy sổ tốn 120 nghìn đồng tiền thuê. Mỗi cuốn bán 10 nghìn và có chi phí biến đổi 4 nghìn đồng.", "A stall costs 120 thousand VND to rent. Each notebook sells for 10 thousand with a variable cost of 4 thousand VND."],
    input: ["Số cuốn bán", "Notebooks sold"], output: ["Lợi nhuận (nghìn đồng)", "Profit (thousand VND)"],
    model: "P(q)=10q-(120+4q)=6q-120",
    start: 15, discrete: true, xTicks: [0,10,20,30,40], yTicks: [-120,-60,0,60,120],
    calculate: q => 6*q-120, extra: q => ({ label: ["Tổng chi phí (nghìn đồng)", "Total cost (thousand VND)"], value: 120+4*q }),
    explain: ["Mỗi cuốn đóng góp 6 nghìn để bù tiền thuê. Trừ tiền thuê một lần.", "Each sale contributes 6 thousand towards rent. Subtract the rent once."],
    calculation: ["15 cuốn tạo ra 90 nghìn để bù 120 nghìn tiền thuê.", "15 sales contribute 90 thousand towards rent of 120 thousand."],
    takeaway: ["Số âm nghĩa là lỗ. Kéo đến 20 cuốn để thấy lợi nhuận chạm 0.", "A negative result is a loss. Slide to 20 sales to see zero profit."],
    limit: ["Giá bán và chi phí mỗi cuốn không đổi. Bỏ qua thuế và các khoản khác.", "Unit prices and costs are fixed. Taxes and other charges are excluded."],
    source: { label: "OpenStax · Break-Even Point", href: "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars" },
    quiz: { x: 25, choices: [250,150,30,220], why: ["25 × 6 − 120 = 30.", "25 × 6 − 120 = 30."] },
    checks: [[0,0], [20,200], claim(false, ["Mỗi cuốn thêm làm lợi nhuận tăng 10 nghìn.", "Profit rises by 10 thousand per additional sale."], ["Cần trừ chi phí 4 nghìn của cuốn đó.", "Subtract its variable cost of 4 thousand."]), [21,6]],
    challenge: { prompt: ["Muốn lãi 60 nghìn đồng phải bán mấy cuốn?", "How many sales give a profit of 60 thousand VND?"], answer: 30, hint: ["Tìm q khi 6q − 120 = 60.", "Solve 6q − 120 = 60."], why: ["(120 + 60) / 6 = 30.", "(120 + 60) / 6 = 30."] },
  }),
  experiment({
    id: "sai-so-tuyet-doi", area: "may-hoc", review: "mean",
    title: ["Dự đoán nào làm sai số tuyệt đối trung bình nhỏ nhất?", "Which prediction minimises mean absolute error?"],
    context: ["Ba chuyến xe đến trễ 2, 5 và 8 phút. Một mô hình luôn dự đoán trễ x phút. MAE là trung bình độ lớn ba sai số.", "Three buses are 2, 5 and 8 minutes late. A model always predicts x minutes late. MAE averages the three absolute errors."],
    input: ["Dự đoán (phút)", "Prediction (min)"], output: ["MAE (phút)", "MAE (min)"],
    model: "\\mathrm{MAE}=\\frac{|2-x|+|5-x|+|8-x|}{3}",
    start: 4, step: 0.5, xTicks: [0,2,4,6,8,10], yTicks: [0,2,4,6],
    calculate: x => (Math.abs(2-x)+Math.abs(5-x)+Math.abs(8-x))/3,
    extra: x => ({ label: ["Sai số lớn nhất (phút)", "Largest absolute error (min)"], value: Math.max(Math.abs(x-2),Math.abs(x-8)) }),
    explain: ["Đo khoảng cách từ dự đoán đến từng giá trị rồi lấy trung bình.", "Find each distance from the prediction, then take the mean."],
    calculation: ["Ba khoảng cách là 2, 1 và 4. Tổng bằng 7 phút.", "The distances are 2, 1 and 4. They total 7 minutes."],
    takeaway: ["Từ 2 đến 8, hai khoảng cách ngoài cộng lại luôn bằng 6. Chọn trung vị 5 để khoảng cách còn lại bằng 0.", "Between 2 and 8 the two outer distances sum to 6. The median 5 makes the remaining distance zero."],
    limit: ["Đánh giá trên ba chuyến này chưa cho biết sai số trên chuyến mới.", "These three observations do not determine the error on a new trip."],
    quiz: { x: 5, choices: [2,0,3,6], why: ["(3 + 0 + 3) / 3 = 2.", "(3 + 0 + 3) / 3 = 2."] },
    checks: [[5,0], [2,3], claim(true, ["MAE luôn không âm.", "MAE is non-negative."], ["Các khoảng cách đều không âm.", "All distances are non-negative."]), [0,5]],
    challenge: { prompt: ["Dự đoán trễ 8 phút thì MAE bằng mấy phút?", "For a prediction of 8 minutes, what is the MAE in minutes?"], answer: 3, hint: ["Tìm khoảng cách từ 8 đến 2, 5, 8.", "Take distances from 8 to 2, 5 and 8."], why: ["(6 + 3 + 0) / 3 = 3.", "(6 + 3 + 0) / 3 = 3."] },
  }),
  experiment({
    id: "phuc-hoi-chi-so", area: "dinh-luong", review: "percent",
    title: ["Giảm 20% thì cần tăng bao nhiêu để về mức cũ?", "What gain reverses a 20% drop?"],
    context: ["Một chỉ số khởi đầu ở 100 điểm rồi giảm d%. Tìm mức tăng theo phần trăm tính từ đáy để trở về 100.", "An index starts at 100 points and falls by d%. Find the percentage gain from the low needed to return to 100."],
    input: ["Mức giảm (%)", "Decline (%)"], output: ["Mức tăng cần thiết (%)", "Required gain (%)"],
    model: "g=100\\cdot\\frac{d}{100-d}",
    start: 20, xTicks: [0,15,30,45,60], yTicks: [0,40,80,120,160],
    calculate: d => 100*d/(100-d), extra: d => ({ label: ["Điểm sau giảm", "Index after decline"], value: 100-d }),
    explain: ["Chia số điểm cần bù cho số điểm sau giảm rồi đổi ra phần trăm.", "Divide the missing points by the lower level, then convert to percent."],
    calculation: ["Chỉ số còn 80 điểm. Muốn bù 20 điểm, lấy 20 chia cho 80.", "At 80 points, divide the missing 20 points by 80."],
    takeaway: ["Thử tăng 20% từ 80. Kết quả chỉ là 96 vì gốc tính phần trăm đã đổi.", "A 20% gain from 80 only reaches 96 because the percentage base has changed."],
    limit: ["Đây là phép tính trên hai mốc giả định, không dự báo thời gian phục hồi.", "These two hypothetical levels do not predict a recovery time."],
    quiz: { x: 50, choices: [25,50,75,100], why: ["Từ 50 về 100 phải gấp đôi giá trị.", "Going from 50 to 100 requires doubling."] },
    checks: [[50,100], [10,10], claim(false, ["Mức tăng cũng được tính trên 100 điểm.", "The gain also uses a base of 100 points after a drop."], ["Gốc mới là 100 − d.", "The new base is 100 − d."]), [20,20]],
    challenge: { prompt: ["Giảm 60% thì cần tăng bao nhiêu phần trăm để về mức cũ?", "What percentage gain offsets a 60% drop?"], answer: 150, hint: ["Còn 40 điểm, cần thêm 60.", "40 points remain and 60 more are needed."], why: ["100 × 60 / 40 = 150.", "100 × 60 / 40 = 150."] },
  }),
  experiment({
    id: "tim-nhi-phan", area: "thuat-toan", review: "log",
    title: ["Tìm kiếm nhị phân cần nhiều nhất mấy lượt?", "How many probes can binary search need?"],
    context: ["Danh sách tăng dần có n số phân biệt. Mỗi lượt kiểm tra phần tử giữa, dừng nếu tìm thấy hoặc tìm tiếp trong một nửa còn lại.", "A sorted list contains n distinct numbers. Probe the middle value, then stop if found or search the appropriate half."],
    input: ["Số phần tử", "List size"], output: ["Số lượt tối đa", "Maximum probes"],
    model: "T(n)=\\lfloor\\log_2 n\\rfloor+1,\\quad n\\ge 1",
    min: 1, start: 32, discrete: true, xTicks: [1,16,32,48,64], yTicks: [0,2,4,6,8],
    calculate: n => n > 0 ? Math.floor(Math.log2(n))+1 : 0, extra: n => ({ label: ["Còn lại tối đa sau lượt đầu", "Most left after first probe"], value: Math.floor(n/2) }),
    explain: ["Luôn theo nửa lớn hơn. Đếm cả lượt kiểm tra phần tử cuối cùng.", "Follow the larger half and count the final single-element probe."],
    calculation: ["Số phần tử trước mỗi lượt là 32, 16, 8, 4, 2, 1.", "The sizes before each probe are 32, 16, 8, 4, 2, 1."],
    takeaway: ["Thử chuyển từ 31 sang 32 phần tử. Tại mỗi lũy thừa của 2, số lượt tối đa tăng một.", "Try moving from 31 to 32. Each power of two adds one probe to the maximum."],
    limit: ["Chỉ đếm lượt xem phần tử giữa, bỏ qua thời gian sắp xếp và truy cập.", "Only middle probes count. Sorting and access times are excluded."],
    quiz: { x: 7, choices: [2,3,4,7], why: ["7 → 3 → 1 nên có 3 lượt.", "7 → 3 → 1 gives 3 probes."] },
    checks: [[1,0], [8,3], [16,5], claim(false, ["Với 32 số, lần nào cũng cần 6 lượt.", "32 values always require 6 probes."], ["Có thể gặp ngay số cần tìm ở giữa.", "The first middle value may match."])],
    challenge: { prompt: ["Danh sách dài nhất nào vẫn bảo đảm tối đa 5 lượt? Nhập số phần tử.", "What is the largest list size guaranteed to need at most 5 probes?"], answer: 31, hint: ["Tìm số ngay trước 2 mũ 5.", "Find the number just before 2 to the fifth power."], why: ["31 → 15 → 7 → 3 → 1. Với 32 số cần tối đa 6 lượt.", "31 → 15 → 7 → 3 → 1. At 32 the maximum becomes 6."] },
  }),
  experiment({
    id: "luoi-the", area: "lap-trinh-web", review: "expression",
    title: ["Một hàng vừa bao nhiêu thẻ?", "How many cards fit in a row?"],
    context: ["Trong vùng nội dung rộng w pixel, mỗi thẻ rộng 160 pixel. Hai thẻ kề nhau cách 16 pixel. Hai mép ngoài không có khoảng đệm.", "In a w-pixel content area each card is 160 pixels wide. Adjacent cards have a 16-pixel gap with no outer padding."],
    input: ["Chiều rộng (px)", "Width (px)"], output: ["Số thẻ mỗi hàng", "Cards per row"],
    model: "n=\\left\\lfloor\\frac{w+16}{176}\\right\\rfloor",
    min: 160, start: 512, step: 16, discrete: true, xTicks: [160,336,512,688,864,1040], yTicks: [0,2,4,6],
    calculate: w => Math.floor((w+16)/176), extra: w => ({ label: ["Chiều rộng dư (px)", "Unused width (px)"], value: (w+16)%176 }),
    explain: ["Có n thẻ thì có n − 1 khe. Giải 160n + 16(n − 1) ≤ w rồi làm tròn xuống.", "For n cards there are n − 1 gaps. Solve 160n + 16(n − 1) ≤ w and round down."],
    calculation: ["(512 + 16) / 176 = 3. Ba thẻ và hai khe dùng hết 512 px.", "(512 + 16) / 176 = 3. Three cards and two gaps use all 512 px."],
    takeaway: ["Giảm 16 px làm thẻ thứ ba xuống dòng. Tăng 16 px chỉ tạo thêm chỗ trống.", "Losing 16 px wraps the third card. Adding 16 px only creates spare space."],
    limit: ["Thẻ có chiều rộng cố định. Thanh trượt lấy mẫu mỗi 16 px.", "Cards are fixed-width. The slider samples every 16 px."],
    quiz: { x: 480, choices: [1,3,2,4], why: ["Ba thẻ cần thêm 32 px cho hai khe.", "Three cards need another 32 px for two gaps."] },
    checks: [[336,2], claim(true, ["Năm thẻ cần bốn khe.", "Five cards need four gaps."], ["Chỉ có khe giữa hai thẻ.", "Only adjacent cards need gaps."]),
      claim(false, ["Tăng chiều rộng 1 px luôn thêm được thẻ.", "One extra pixel always fits another card."], ["Từ 512 lên 513 px vẫn chỉ đủ ba thẻ.", "Both 512 and 513 px fit just three cards."]), [512,3]],
    challenge: { prompt: ["Bốn thẻ cần ít nhất bao nhiêu pixel?", "What minimum width in pixels fits four cards?"], answer: 688, hint: ["Tính cả ba khe.", "Include three gaps."], why: ["4 × 160 + 3 × 16 = 688.", "4 × 160 + 3 × 16 = 688."] },
  }),
  experiment({
    id: "be-nuoc", area: "lien-mon", review: "linear",
    title: ["Vừa bơm vừa xả, khi nào đầy bể?", "When does a tank with two flows fill up?"],
    context: ["Bể 80 lít đang có 20 lít nước. Mỗi phút bơm vào 5 lít và xả ra 2 lít, cả hai dòng chảy đều.", "An 80-litre tank holds 20 litres. Water flows in at 5 litres and out at 2 litres per minute, both at constant rates."],
    input: ["Thời gian (phút)", "Time (min)"], output: ["Nước trong bể (lít)", "Water in tank (L)"],
    model: "V(t)=20+(5-2)t=20+3t",
    start: 10, step: 0.5, xTicks: [0,5,10,15,20], yTicks: [0,20,40,60,80],
    calculate: t => 20+3*t, extra: t => ({ label: ["Dung tích còn trống (lít)", "Unused capacity (L)"], value: 60-3*t }),
    explain: ["Mỗi phút lượng nước tăng bằng lượng vào trừ lượng ra.", "Subtract outflow from inflow to find the increase each minute."],
    calculation: ["Trong 10 phút, 50 lít vào và 20 lít ra. Cộng thêm 20 lít ban đầu.", "In ten minutes 50 litres enter and 20 leave. Add the original 20 litres."],
    takeaway: ["Độ dốc của đồ thị chính là lưu lượng thực 3 lít mỗi phút.", "The slope represents the net flow of 3 litres per minute."],
    limit: ["Dừng mô hình khi bể đầy. Nếu vẫn bơm và xả, nước bắt đầu tràn.", "Stop the model when the tank fills. Continued flow would cause overflow."],
    quiz: { x: 5, choices: [15,35,45,55], why: ["20 + 3 × 5 = 35.", "20 + 3 × 5 = 35."] },
    checks: [[0,20], [4,40], claim(true, ["Sau mỗi 2 phút lượng nước tăng 6 lít trước khi đầy.", "Every two minutes add six litres before the tank fills."], ["2 × 3 = 6.", "2 × 3 = 6."]), [15,75]],
    challenge: { prompt: ["Sau bao nhiêu phút thì bể đầy?", "How many minutes until the tank is full?"], answer: 20, hint: ["Chia dung tích trống ban đầu cho mức tăng mỗi phút.", "Divide initial spare capacity by the net inflow rate."], why: ["(80 − 20) / 3 = 20.", "(80 − 20) / 3 = 20."] },
  }),
];
