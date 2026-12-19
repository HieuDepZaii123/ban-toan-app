import { markets } from "./markets.ts";
import { statisticsPractice } from "./statisticsPractice.ts";
import { programLayer } from "./programmingLessons.ts";
import type { ScienceId } from "./catalog.ts";
import { models, type ModelLesson } from "./modelLessons.ts";

type ScienceDrill = { q: string; answer: string; steps: string[]; qEn?: string; answerEn?: string; stepsEn?: string[] };
export type ScienceLayer = { bits: string[]; bitsEn?: string[]; code?: string; drill: ScienceDrill; extraDrills?: ScienceDrill[]; models?: ModelLesson[] };
type ScienceLesson = { basic: ScienceLayer; exam: ScienceLayer; adv: ScienceLayer };

export const scienceLessons: Record<ScienceId, ScienceLesson> = {
  python: {
    basic: programLayer("basic"),
    exam: programLayer("exam"),
    adv: programLayer("adv"),
  },
  "du-lieu": {
    basic: {
      bits: [
        "Trung bình cộng là tổng chia cho số phần tử.",
        "Trung vị là số đứng giữa sau khi xếp tăng. Dãy chẵn lấy trung bình hai số giữa.",
      ],
      drill: {
        q: "Dãy 2, 4, 4, 6, 9. Trung bình và trung vị?",
        answer: "Trung bình 5, trung vị 4",
        steps: ["Tổng 25, có 5 số, trung bình 5.", "Số giữa là 4."],
      },
    },
    exam: {
      bits: [
        "Phương sai quần thể: $\\dfrac1n\\sum (x_i-\\bar x)^2$.",
        "Độ lệch chuẩn là căn của phương sai.",
      ],
      drill: {
        q: "Phương sai quần thể của 2, 4, 6.",
        answer: "$8/3$",
        steps: ["Trung bình 4.", "Bình phương độ lệch: 4, 0, 4.", "Tổng 8, chia 3 được $8/3$."],
      },
    },
    adv: {
      bits: [
        "Một điểm lệch xa kéo trung bình, trung vị có thể đứng yên hơn.",
        "Đọc biểu đồ: nhìn đơn vị trục trước khi so sánh cột.",
      ],
      drill: {
        q: "Trung vị của 1, 2, 3, 100.",
        answer: "$2{,}5$",
        steps: ["Hai số giữa là 2 và 3.", "Trung vị $(2+3)/2=2{,}5$.", "Trung bình 26,5 bị 100 kéo đi."],
      },
    },
  },
  chuyen: {
    basic: {
      bits: [
        "Với $x>0$, $x+\\dfrac1x\\ge 2$, dấu bằng khi $x=1$.",
        "Đề chuyên thường hỏi đúng điểm rơi, không chỉ viết bất đẳng thức.",
      ],
      drill: {
        q: "GTNN của $x+\\dfrac4x$ với $x>0$.",
        answer: "4",
        steps: ["$x+4/x\\ge 2\\sqrt4=4$.", "Dấu bằng khi $x=2$."],
      },
    },
    exam: {
      bits: [
        "Chữ số tận cùng của lũy thừa nhìn chu kỳ. Lũy thừa của 7 lặp 7, 9, 3, 1.",
        "2026 chia 4 dư 2, nên tận cùng là chữ ở vị trí thứ 2.",
      ],
      drill: {
        q: "Chữ số tận cùng của $7^{2026}$.",
        answer: "9",
        steps: ["Chu kỳ 4.", "2026 = 4·506 + 2.", "Vị trí 2 là 9."],
      },
    },
    adv: {
      bits: [
        "Số cặp nguyên dương thỏa $\\dfrac1x+\\dfrac1y=\\dfrac1n$ bằng số ước dương của $n^2$.",
        "Với $n=6$, $36=2^2\\cdot 3^2$ có 9 ước dương.",
      ],
      drill: {
        q: "Có bao nhiêu cặp nguyên dương $(x;y)$ thỏa $1/x+1/y=1/6$?",
        answer: "9",
        steps: ["$(x-6)(y-6)=36$.", "Cả hai thừa số dương.", "36 có 9 ước dương, mỗi ước một cặp."],
      },
    },
  },
  "vat-ly": {
    basic: {
      bits: [
        "Rơi tự do gần đất: $h=4{,}9t^2$ nếu bỏ sức cản, $h$ tính bằng mét, $t$ bằng giây.",
        "Chiều thời gian lấy nghiệm dương.",
      ],
      drill: {
        q: "Từ 122,5 m, $h=4{,}9t^2$. Sau bao nhiêu giây chạm đất?",
        answer: "5",
        steps: ["$4{,}9t^2=122{,}5$.", "$t^2=25$.", "$t=5$."],
      },
    },
    exam: {
      bits: [
        "Đi một quãng với $v_1$, về cùng quãng với $v_2$: tốc độ trung bình là trung bình điều hòa $\\dfrac{2v_1v_2}{v_1+v_2}$.",
        "Không lấy trung bình cộng của hai vận tốc.",
      ],
      drill: {
        q: "Đi 60 km/h, về 40 km/h. Tốc độ trung bình cả đi lẫn về (km/h)?",
        answer: "48",
        steps: ["$2\\cdot 60\\cdot 40/(60+40)$.", "$4800/100=48$."],
      },
    },
    adv: {
      bits: [
        "Định luật Ohm: $U=IR$. Công suất một chiều $P=UI=I^2R$.",
        "Đơn vị: vôn, ampe, ôm, oát.",
      ],
      drill: {
        q: "Hiệu điện thế 12 V, điện trở 4 Ω. Cường độ dòng điện bằng bao nhiêu ampe?",
        answer: "3",
        steps: ["$I=U/R$.", "$12/4=3$."],
      },
    },
  },
  "kinh-te": {
    basic: {
      bits: ["Đo chi phí cơ hội bằng sản lượng bị bỏ qua khi chỉ có hai lựa chọn loại trừ nhau.", "Ví dụ, cùng một giờ lò có thể nướng 30 ổ bánh mì hoặc 10 bánh ngọt. Chọn cả mẻ bánh mì đồng nghĩa bỏ qua 10 bánh ngọt."],
      bitsEn: ["With two mutually exclusive options, measure opportunity cost in units of the output forgone.", "For example, an oven can bake 30 loaves or 10 cakes in an hour. Choosing the full batch of bread costs 10 cakes."],
      drill: {
        q: "Một ca lò làm được 60 ổ bánh mì hoặc 24 bánh ngọt. Nếu có thể chia thời gian theo tỉ lệ với tốc độ không đổi, làm 20 ổ bánh mì phải bỏ qua bao nhiêu bánh ngọt?",
        qEn: "An oven can produce 60 loaves or 24 cakes per shift. If time can be split at constant production rates, how many cakes are forgone to make 20 loaves?",
        steps: ["Tìm phần ca cần để làm 20 ổ.", "20/60 = 1/3 ca.", "Trong thời gian đó lò có thể làm 24 × 1/3 = 8 bánh ngọt."],
        stepsEn: ["Find the fraction of a shift needed for 20 loaves.", "20/60 = 1/3 of a shift.", "In that time the oven could make 24 × 1/3 = 8 cakes."],
        answer: "8 bánh ngọt", answerEn: "8 cakes",
      },
    },
    exam: {
      bits: ["Gọi p là giá tính bằng nghìn đồng mỗi ổ. Lượng cầu và lượng cung tính bằng ổ mỗi ngày. Chỉ xét giá và lượng không âm.", "Ví dụ, với $Q_d=80-2p$ và $Q_s=20+2p$, cân bằng khi $80-2p=20+2p$. Giá là 15 nghìn đồng mỗi ổ, hai bên cùng đạt 50 ổ mỗi ngày."],
      bitsEn: ["Let p be the price in thousands of VND per loaf. Both quantities are in loaves per day. Only nonnegative prices and quantities are valid.", "For example, with $Q_d=80-2p$ and $Q_s=20+2p$, equilibrium requires $80-2p=20+2p$. At 15 thousand VND per loaf, both quantities equal 50 loaves per day."],
      drill: {
        q: "Với cùng đơn vị, cho $Q_d=100-3p$ và $Q_s=20+p$. Tìm giá và lượng cân bằng.",
        qEn: "Using the same units, suppose $Q_d=100-3p$ and $Q_s=20+p$. Find the equilibrium price and quantity.",
        steps: ["Đặt lượng cầu bằng lượng cung.", "100 − 3p = 20 + p nên 4p = 80 và p = 20.", "Thay lại, 100 − 60 = 20 + 20 = 40. Giá và lượng đều dương."],
        stepsEn: ["Set quantity demanded equal to quantity supplied.", "100 − 3p = 20 + p gives 4p = 80 and p = 20.", "Check both sides. 100 − 60 = 20 + 20 = 40. Price and quantity are positive."],
        answer: "20 nghìn đồng/ổ, 40 ổ/ngày", answerEn: "20 thousand VND per loaf, 40 loaves per day",
      },
    },
    adv: {
      bits: ["So sánh sức mua bằng số giỏ hàng giống nhau mà thu nhập mua được. Với thu nhập ban đầu và giá giỏ đều dương, nếu thu nhập tăng theo tỉ lệ g và giá tăng theo tỉ lệ i cùng kỳ, mức thay đổi tương đối là $(1+g)/(1+i)-1$ với $i>-1$. Viết các tỉ lệ dưới dạng thập phân.", "Ví dụ, thu nhập tăng 10% và giá giỏ tăng 10% thì 1,10/1,10 = 1. Sức mua theo giỏ này giữ nguyên."],
      bitsEn: ["Measure purchasing power in identical baskets affordable on a given income. With positive initial income and basket prices, income growth g and basket price growth i over the same period give a relative change of $(1+g)/(1+i)-1$ for $i>-1$. Express rates as decimals.", "For example, if income and the basket price both rise by 10%, then 1.10/1.10 = 1. Purchasing power for this basket is unchanged."],
      drill: {
        q: "Sau một năm, thu nhập tăng 8% và giá cùng giỏ hàng tăng 12,5%. Sức mua theo giỏ này thay đổi bao nhiêu phần trăm?",
        qEn: "Over one year income rises 8% and the same basket costs 12.5% more. What is the percentage change in purchasing power for this basket?",
        steps: ["Chia hệ số tăng thu nhập cho hệ số tăng giá.", "1,08/1,125 = 0,96.", "Sức mua còn 96% mức cũ, tức giảm 4%."],
        stepsEn: ["Divide the income growth factor by the price growth factor.", "1.08/1.125 = 0.96.", "Purchasing power is 96% of its original level, a fall of 4%."],
        answer: "Giảm 4%", answerEn: "Down 4%",
      },
    },
  },
  "sinh-hoc": {
    basic: {
      bits: ["Đọc ảnh tế bào bằng thước tỉ lệ. Đo tế bào và thanh chuẩn trên cùng ảnh, cùng đơn vị.", "Ví dụ, thanh chuẩn 10 µm dài 2 cm trên ảnh. Tế bào dài 6 cm trên ảnh có chiều dài thật 6/2 × 10 = 30 µm."],
      bitsEn: ["Read a cell image using its scale bar. Measure both lengths on the same image in the same units.", "Example: a 10 µm bar measures 2 cm on the image. A cell measuring 6 cm on it is actually 6/2 × 10 = 30 µm long."],
      drill: {
        q: "Trên ảnh lá đậu, thanh chuẩn 20 µm dài 4 cm. Một tế bào dài 9 cm trên ảnh. Chiều dài thật là bao nhiêu?",
        qEn: "On a bean leaf image, a 20 µm bar measures 4 cm and a cell measures 9 cm. How long is the actual cell?",
        steps: ["Tìm độ dài thật ứng với 1 cm trên ảnh.", "Mỗi cm ứng với 20/4 = 5 µm.", "Chiều dài thật là 9 × 5 = 45 µm."],
        stepsEn: ["Find the actual length represented by 1 cm.", "Each cm represents 20/4 = 5 µm.", "The actual length is 9 × 5 = 45 µm."],
        answer: "45 µm",
      },
    },
    exam: {
      bits: ["Mô hình một gen có hai alen. A trội hoàn toàn so với a nên chỉ aa cho hoa trắng. Giả sử mỗi cây Aa truyền A hoặc a với xác suất bằng nhau và hai lần truyền độc lập.", "Ví dụ, với Aa × aa, cây thứ hai luôn truyền a. Xác suất con có hoa trắng là 1/2 × 1 = 50%."],
      bitsEn: ["Model one gene with two alleles. A is completely dominant over a, so only aa gives white flowers. Each Aa parent passes on A or a with equal probability, independently of the other parent.", "Example: in Aa × aa the second parent always passes on a. The probability of white flowers is 1/2 × 1 = 50%."],
      drill: {
        q: "Lai Aa × Aa theo mô hình trên. Xác suất một cây con có hoa trắng là bao nhiêu?",
        qEn: "For Aa × Aa in this model, what is the probability that an offspring has white flowers?",
        steps: ["Xác định alen cần nhận từ mỗi cây.", "Để có aa, cây con phải nhận a từ cả hai cây, mỗi bên có xác suất 1/2.", "Nhân hai xác suất độc lập được 1/4. Bốn cây con thực tế có thể có nhiều hơn hoặc ít hơn một cây hoa trắng."],
        stepsEn: ["Identify the allele needed from each parent.", "An aa offspring needs a from both parents, each with probability 1/2.", "Multiply the independent probabilities to get 1/4. Four actual offspring may include more or fewer than one white-flowered plant."],
        answer: "25%",
      },
    },
    adv: {
      bits: ["Ước tính số cây trong vườn bằng ô mẫu cùng diện tích, chọn ngẫu nhiên và đại diện. Lấy tổng số cây quan sát chia tổng diện tích mẫu rồi nhân diện tích vườn.", "Ví dụ, 12 cây trong 6 m² cho mật độ 2 cây/m². Với vườn 80 m², ước tính có 160 cây. Chỉ khảo sát chỗ nhiều nắng có thể làm kết quả bị lệch."],
      bitsEn: ["Estimate plant abundance using equal-sized, randomly chosen representative plots. Divide the total count by the sampled area and multiply by the garden area.", "Example: 12 plants in 6 m² gives 2 plants/m², suggesting 160 plants in 80 m². Sampling only sunny spots can bias the estimate."],
      drill: {
        q: "Vườn 120 m² có ba ô mẫu đại diện không chồng nhau, mỗi ô 2 m², lần lượt có 3, 5 và 7 cây đậu. Ước tính số cây trong vườn.",
        qEn: "Three representative, non-overlapping plots of 2 m² each contain 3, 5 and 7 bean plants. Estimate the number in a 120 m² garden.",
        steps: ["Cộng số cây và diện tích của cả ba ô.", "Có 15 cây trên 6 m², mật độ mẫu là 2,5 cây/m².", "Nhân 2,5 với 120. Nếu cây mọc thành cụm, ba ô có thể chưa phản ánh đúng mật độ toàn vườn."],
        stepsEn: ["Add the counts and the areas of all three plots.", "There are 15 plants in 6 m², giving 2.5 plants/m².", "Multiply 2.5 by 120. If plants grow in clusters, three plots may poorly reflect the whole garden."],
        answer: "Khoảng 300 cây", answerEn: "About 300 plants",
      },
    },
  },
  hoa: {
    basic: {
      bits: [
        "Lượng chất $n=m/M$, với $m$ là khối lượng và $M$ là khối lượng mol.",
        "Nước có $M=18\\ \\mathrm{g/mol}$.",
      ],
      drill: {
        q: "36 g nước là bao nhiêu mol?",
        answer: "2",
        steps: ["$n=36/18$.", "$n=2$ mol."],
      },
    },
    exam: {
      bits: [
        "Pha loãng: khối lượng chất tan giữ nguyên, khối lượng dung dịch tăng.",
        "Nồng độ phần trăm mới = chất tan / dung dịch mới.",
      ],
      drill: {
        q: "200 g dung dịch muối 10%. Thêm bao nhiêu gam nước để được dung dịch 8%?",
        answer: "50",
        steps: ["Muối: 20 g.", "$20/(200+x)=0{,}08$.", "$x=50$."],
      },
    },
    adv: {
      bits: [
        "Axit mạnh một nấc: $\\mathrm{pH}=-\\log[\\mathrm{H}^+]$.",
        "$[\\mathrm{H}^+]=10^{-2}\\ \\mathrm{mol/L}$ thì pH = 2.",
      ],
      drill: {
        q: "pH của dung dịch HCl $0{,}01\\ \\mathrm{mol/L}$.",
        answer: "2",
        steps: ["$\\mathrm{pH}=-\\log 10^{-2}$.", "pH = 2."],
      },
    },
  },
  "thong-ke": {
    basic: {
      bitsEn: [
        "The mean is the sum divided by the count. For an even count, average the two middle ordered values to find the median.",
        "Correlation alone does not establish causation. Check who could enter the sample before generalizing.",
        "Practice data are illustrative. For conditional probability, restrict the sample space to the given event of positive probability.",
      ],
      bits: [
        "Trung bình cộng là tổng chia cho số phần tử.",
        "Xếp tăng rồi lấy giá trị giữa làm trung vị. Nếu số phần tử chẵn, lấy trung bình hai giá trị giữa.",
        "Tương quan chưa chứng minh quan hệ nhân quả. Trước khi suy rộng, hãy xem ai có cơ hội được chọn.",
        "Dữ liệu bài tập là giả định. Với xác suất có điều kiện, giới hạn không gian mẫu vào biến cố đã biết có xác suất dương.",
      ],
      extraDrills: [{
        q: "Một điểm số là 64, trung bình nhóm 70, độ lệch chuẩn 4. Tính và giải thích z.",
        qEn: "A score is 64, the group mean is 70 and its standard deviation is 4. Find and interpret z.",
        steps: ["Lấy điểm trừ trung bình.", "Chia độ lệch −6 cho 4."],
        stepsEn: ["Subtract the mean from the score.", "Divide the deviation −6 by 4."],
        answer: "z = −1,5, thấp hơn trung bình 1,5 độ lệch chuẩn.",
        answerEn: "z = −1.5, or 1.5 standard deviations below the mean.",
      }, ...statisticsPractice.basic],
      drill: {
        q: "Xem 2, 4, 6 là toàn bộ tổng thể. Tính trung bình và phương sai.",
        qEn: "Find the mean and variance of the entire population 2, 4, 6.",
        stepsEn: ["Divide 12 by 3 to obtain 4.", "Average the squared deviations 4, 0 and 4."],
        answerEn: "Mean 4, variance $8/3$.",
        answer: "Trung bình 4, phương sai $8/3$",
        steps: ["Tổng 12, có 3 số, trung bình 4.", "Bình phương độ lệch: 4, 0, 4, tổng 8, chia 3 $8/3$."],
      },
    },
    exam: {
      bits: [
        "Phương sai quần thể: $\\dfrac1n\\sum (x_i-\\bar x)^2$.",
        "Độ lệch chuẩn là căn của phương sai. Khi ước lượng phương sai tổng thể từ mẫu độc lập cùng phân phối, dùng mẫu số n − 1 với n > 1.",
        "Đặt giả thuyết gốc H₀ và đối thuyết H₁ trước khi xem kết quả. Xác định tham số, đơn vị và hướng cần kiểm tra.",
        "Khoảng tin cậy đối xứng thường có dạng ước lượng ± hệ số tới hạn × sai số chuẩn. Sai số chuẩn đo độ biến thiên của ước lượng qua các mẫu.",
      ],
      bitsEn: [
        "Population variance averages squared deviations. For an unbiased estimate from independent identically distributed observations, divide the squared deviation sum by n − 1 for n > 1.",
        "Specify the null H₀ and alternative H₁ before seeing results. Identify the parameter, units and direction.",
        "A symmetric confidence interval often uses estimate ± critical value × standard error. Standard error measures variation of the estimate across samples.",
      ],
      extraDrills: statisticsPractice.exam,
      drill: {
        q: "Phương sai quần thể của 2, 4, 6.",
        qEn: "Find the population variance of 2, 4, 6.",
        stepsEn: ["The mean is 4.", "Sum 4, 0 and 4 and divide by 3."],
        answer: "$8/3$",
        steps: ["Trung bình 4.", "Bình phương độ lệch: 4, 0, 4.", "Tổng 8, chia 3 được $8/3$."],
      },
    },
    adv: {
      bits: [
        "Trung bình và phương sai bị một điểm lệch xa ảnh hưởng.",
        "Tương quan tuyến tính không chứng minh quan hệ nhân quả.",
        "Chọn mức ý nghĩa α trước. Giá trị p là xác suất, theo H₀ và mô hình đã chọn, thu được thống kê ít nhất cũng cực đoan như quan sát theo hướng kiểm định.",
        "Bác bỏ H₀ nếu p ≤ α. Nếu p > α, chưa đủ bằng chứng bác bỏ H₀. Luôn báo cả độ lớn của chênh lệch.",
        "Hệ trục tọa độ Oxy dùng để biểu diễn mối quan hệ hai biến số.",
      ],
      bitsEn: [
        "Outliers affect the mean and variance. Plot paired data on x and y axes. Linear correlation alone cannot establish causation.",
        "Prespecify α. Under H₀ and the assumed model, the p-value is the probability of a statistic at least as extreme as observed in the tested direction or directions.",
        "Reject H₀ if p ≤ α. Otherwise evidence is insufficient to reject it. Report effect size too.",
      ],
      extraDrills: [{
        q: "Kiểm định H₀ cho rằng alpha tài chính bằng 0. Chọn mức ý nghĩa 5% trước khi tính được p = 0,08. Kết luận gì?",
        qEn: "Test H₀ that financial alpha is zero. The prespecified significance level is 5% and p = 0.08. What follows?",
        steps: ["Đổi ngưỡng sang số thập phân.", "0,08 > 0,05. Dữ liệu chưa đủ mạnh để bác bỏ giả thuyết gốc."],
        stepsEn: ["Convert the threshold to a decimal.", "0.08 > 0.05. The evidence is insufficient to reject the null."],
        answer: "Chưa bác bỏ H₀, chưa thể kết luận alpha bằng 0.",
        answerEn: "Fail to reject H₀. This does not establish that alpha is zero.",
      }, ...statisticsPractice.adv],
      drill: {
        qEn: "Find Pearson’s r for (1, 2), (2, 4), (3, 6).",
        stepsEn: ["The means are 2 and 4.", "The cross-product sum is 4 and the denominator is √(2 × 8) = 4."],
        q: "Dữ liệu $(1; 2), (2; 4), (3; 6)$: hệ số tương quan $r$ bằng bao nhiêu?",
        answer: "$1$",
        steps: ["Trung bình $\\bar x = 2$, $\\bar y = 4$.", "Tổng tích các độ lệch là 4, mẫu số là √(2 × 8) = 4, nên r = 1.", "Tương quan tuyến tính dương hoàn hảo."],
      },
    },
  },
  "tai-chinh": {
    basic: {
      bits: [
        "Ngân sách là cách ghi lại thu nhập và chi tiêu trong một khoảng thời gian.",
        "Ví dụ giả định: thu 12 triệu, chi cố định 5,4 triệu, chi thay đổi 3 triệu và dành dụm 2,4 triệu. Còn lại $12-5{,}4-3-2{,}4=1{,}2$ triệu.",
        "Tỉ lệ tiết kiệm trong ví dụ là khoản dành dụm chia cho thu nhập. Đây là bài tập số học, không phải lời khuyên tài chính.",
      ],
      bitsEn: [
        "A budget records income and spending over a chosen period.",
        "Example assumptions: income is 12 million VND, fixed costs 5.4 million, variable costs 3 million and savings 2.4 million. The remainder is $12-5.4-3-2.4=1.2$ million.",
        "A savings ratio is the amount saved divided by income. This is an arithmetic example, not financial advice.",
      ],
      extraDrills: [{
        q: "Một chứng chỉ ETF giá 51, NAV cùng thời điểm là 50. Giá cao hay thấp hơn NAV bao nhiêu phần trăm?",
        qEn: "An ETF trades at 51 with a simultaneous NAV of 50 per share. What is the premium or discount?",
        steps: ["Dùng NAV làm mẫu số.", "(51 − 50)/50 = 0,02 > 0."],
        stepsEn: ["Use NAV as the denominator.", "(51 − 50)/50 = 0.02 > 0."],
        answer: "Premium 2%.",
        answerEn: "2% premium.",
      }, ...markets.basic.map(topic => topic.drill)],
      drill: {
        q: "Với các số liệu giả định trên, khoản chi bằng 2,4 triệu chiếm bao nhiêu phần trăm thu nhập 12 triệu?",
        answer: "$20\\%$",
        steps: ["Chia khoản chi cho thu nhập: $2{,}4/12=0{,}2$.", "Đổi sang phần trăm: $0{,}2\\cdot100\\%=20\\%$."],
        qEn: "Using those example figures, what percentage of 12 million VND income is a 2.4 million expense?",
        answerEn: "$20\\%$",
        stepsEn: ["Divide the amount by income: $2.4/12=0.2$.", "Convert to a percentage: $0.2\\cdot100\\%=20\\%$."],
      },
    },
    exam: {
      bits: [
        "Lãi đơn tính lãi trên vốn ban đầu: $A=P(1+rt)$.",
        "Lãi kép nhập lãi vào vốn mỗi kỳ: $A=P(1+r)^t$. Lãi suất $r$ viết dưới dạng số thập phân, thời gian $t$ phải cùng đơn vị với kỳ lãi.",
        "Ví dụ giả định: $P=100$ triệu, lãi suất năm $6\\%$, sau 3 năm: lãi đơn được $118$ triệu; ghép lãi mỗi năm được khoảng $119{,}10$ triệu.",
      ],
      bitsEn: [
        "Simple interest is calculated on the original principal: $A=P(1+rt)$.",
        "Compound interest adds each period's interest to the balance: $A=P(1+r)^t$. Write the rate $r$ as a decimal and use matching time periods.",
        "Example assumptions: $P=100$ million VND, annual rate $6\\%$, 3 years: simple interest gives 118 million; annual compounding gives about 119.10 million.",
      ],
      extraDrills: [{
        q: "Trái phiếu mệnh giá 200 được niêm yết ở mức discount 6%. Giá là bao nhiêu?",
        qEn: "A bond with face value 200 trades at a 6% discount. Find its price.",
        steps: ["Giá thấp hơn mệnh giá.", "Phần giảm là 200 × 0,06 = 12. Lấy 200 − 12."],
        stepsEn: ["The price is below par.", "The discount is 200 × 0.06 = 12. Subtract 12 from 200."],
        answer: "188 đơn vị tiền.",
        answerEn: "188 monetary units.",
      }, ...markets.exam.map(topic => topic.drill)],
      drill: {
        q: "Gửi giả định 50 triệu đồng với lãi kép 4% mỗi năm trong 2 năm, không nộp thêm hoặc rút tiền. Số dư là bao nhiêu?",
        answer: "54,08 triệu đồng",
        steps: ["Dùng $A=P(1+r)^t$ với $P=50$, $r=0{,}04$, $t=2$.", "$A=50(1{,}04)^2=54{,}08$ triệu đồng."],
        qEn: "A hypothetical 50 million VND balance earns 4% compound interest yearly for 2 years, with no deposits or withdrawals. What is the balance?",
        answerEn: "54.08 million VND",
        stepsEn: ["Use $A=P(1+r)^t$ with $P=50$, $r=0.04$, $t=2$.", "$A=50(1.04)^2=54.08$ million VND."],
      },
    },
    adv: {
      bits: [
        "Nếu lạm phát mỗi năm là $i$, giá trị sức mua hiện tại của số dư tương lai $A$ sau $t$ năm được ước tính bằng $A/(1+i)^t$.",
        "Mô hình giả định lãi suất và lạm phát giữ nguyên; chưa tính thuế, phí, rủi ro hay thay đổi giá thực tế.",
        "So sánh sức mua là một phép tính theo giả định, không dự báo chắc chắn và không phải khuyến nghị đầu tư.",
        "Ví dụ VN30 · Liệu chọn 10 mã điểm cao có tốt hơn chia đều vốn cho cả 30 mã? Sau đóng cửa 30/10/2026, dùng rổ HOSE khi đó và dữ liệu ngày SSI, đối chiếu DNSE. Cả hai nguồn cho cùng 10 mã theo thứ tự VPB, HDB, TCB, MCH, BSR, ACB, VJC, VCB, MSN, BID.",
        "Chấm bốn tiêu chí theo thứ tự sau. Động lượng (35%) lấy giá đóng cửa 01/10 chia cho 04/05 rồi trừ 1. Rủi ro giảm (25%) lấy căn bậc hai của trung bình bình phương phần âm của 63 lợi suất ngày, tính ngày không giảm bằng 0. Độ đều (25%) là tỷ lệ phiên tăng trong 63 phiên. Thanh khoản (15%) dùng trung vị khối lượng 20 phiên thay cho giá trị khớp lệnh, nên có thể ưu ái cổ phiếu giá thấp.",
        "Xếp từng tiêu chí từ 1 (kém nhất) đến 30 (tốt nhất), đồng hạng lấy hạng trung bình. Chỉ rủi ro giảm là càng thấp càng tốt. Quy đổi hạng h thành 100 × (h − 1)/29 rồi cộng theo trọng số. VPB có các hạng 28, 19, 26,5 và 25, đạt 82,5/100 nhưng giá từ mở cửa 02/11 đến đóng cửa 30/11 giảm từ 22,70 xuống 20,45, tức giảm 9,91%. Điểm xếp hạng không cho biết xác suất thắng.",
      ],
      bitsEn: [
        "If annual inflation is $i$, the estimated present purchasing power of a future balance $A$ after $t$ years is $A/(1+i)^t$.",
        "The model assumes the interest and inflation rates stay constant; it excludes taxes, fees, risk and actual price changes.",
        "A purchasing-power comparison is conditional arithmetic, not a certain forecast or an investment recommendation.",
        "VN30 case study · Can the top ten beat all thirty with equal weights in each portfolio? After the close on 30 Oct 2026, use the HOSE constituents then in force and daily SSI data cross-checked against DNSE. Both feeds rank VPB, HDB, TCB, MCH, BSR, ACB, VJC, VCB, MSN and BID in that order.",
        "Momentum (35%) divides the 1 Oct close by the 4 May close and subtracts one. Downside risk (25%) is the root mean square of 63 daily returns with nonnegative returns set to zero. Consistency (25%) is the fraction of those days with positive returns. Liquidity (15%) uses median share volume over 20 sessions in place of traded value, which may favor lower-priced shares.",
        "Rank each factor from 1 (worst) to 30 (best), averaging ties. Only downside risk favors lower values. Convert rank h to 100 × (h − 1)/29 and take the weighted sum. VPB ranked 28, 19, 26.5 and 25 for a score of 82.5/100. Its price fell from 22.70 at the 2 Nov open to 20.45 at the 30 Nov close, a 9.91% loss. A rank score does not estimate win probability.",
      ],
      extraDrills: [{
        q: "Cùng một năm, danh mục lãi 12%, thị trường lãi 9%, lãi suất phi rủi ro 3%, β = 1,2. Tính alpha theo CAPM.",
        qEn: "Over one year a portfolio returns 12%, the market 9% and the risk-free asset 3%. With β = 1.2, find CAPM alpha.",
        steps: ["Tính phần bù thị trường trước.", "Mốc là 3% + 1,2 × (9% − 3%) = 10,2%. Lấy 12% trừ mốc."],
        stepsEn: ["Find the market risk premium first.", "The benchmark is 3% + 1.2 × (9% − 3%) = 10.2%. Subtract it from 12%."],
        answer: "Alpha dương 1,8 điểm phần trăm.",
        answerEn: "Positive alpha of 1.8 percentage points.",
      }, ...markets.adv.map(topic => topic.drill), {
        q: "VN30 tháng 11/2026. Mua đều vốn lúc mở cửa 02/11, bán hết lúc đóng cửa 30/11. Lợi suất gộp theo chuỗi giá điều chỉnh của nhóm 10 mã là −6,33444%, của cả 30 mã là −3,87629%. Giả sử mua tốn thêm 0,2%, bán bị trừ 0,3%, khớp đủ và không làm tròn lô. Nhóm nào giữ được nhiều vốn hơn sau phí?",
        qEn: "VN30 in November 2026. Invest equal amounts at the 2 Nov open and sell at the 30 Nov close. Gross adjusted-price returns were −6.33444% for the top ten and −3.87629% for all thirty. Assume full fills, fractional shares, a 0.2% purchase surcharge and a 0.3% sale deduction. Which portfolio retains more capital?",
        steps: ["Từ 1 đồng vốn, tính số tiền mua được sau phí mua.", "Với lợi suất gộp r viết dạng thập phân, lợi suất ròng là (1 + r) × 0,997 / 1,002 − 1.", "Nhóm 10 mã mất 6,80%, nhóm 30 mã mất 4,36%. Lấy hiệu trước khi làm tròn. Chuẩn chia đều khác chỉ số VN30 chính thức."],
        stepsEn: ["Start with one unit of cash and deduct the purchase cost.", "For decimal gross return r, net return is (1 + r) × 0.997 / 1.002 − 1.", "The ten lose 6.80% and the thirty lose 4.36%. Subtract before rounding. The equal-weight benchmark differs from the official VN30 index."],
        answer: "Rổ 30 mã giữ được nhiều vốn hơn khoảng 2,45 điểm phần trăm.",
        answerEn: "The thirty retain about 2.45 percentage points more capital.",
      }, {
        q: "Chỉ 1 trong 10 mã tăng trong kỳ. Có thể kết luận chiến lược có xác suất thắng 10% hay bác bỏ lợi thế dài hạn không? Hãy đặt giả thuyết cho lần kiểm định tiếp theo.",
        qEn: "Only one of the ten stocks rose. Does this imply a 10% strategy win probability or rule out a long-run edge? State hypotheses for a follow-up test.",
        steps: ["Phân biệt một cổ phiếu tăng với cả danh mục vượt chuẩn.", "Các mã cùng chịu biến động thị trường. Ta mới có một kỳ của danh mục. Gọi d là lợi suất ròng tháng của nhóm 10 trừ lợi suất ròng của rổ 30 chia đều.", "Khóa quy tắc trước khi thử trên các tháng chưa dùng, dùng đúng rổ từng kỳ và giá có thể khớp. Lấy mẫu lại theo khối tháng liên tiếp để ước lượng cận dưới một phía 95% cho trung bình d khi có đủ dữ liệu."],
        stepsEn: ["Distinguish a rising stock from a portfolio beating its benchmark.", "Stocks share market shocks. We observed one portfolio period. Let d be the monthly net return of the ten minus that of the equal-weight thirty.", "Freeze the rules before testing unseen months with historical constituents and executable prices. Once enough data are available, resample consecutive monthly blocks to estimate a one-sided 95% lower bound for mean d."],
        answer: "Chưa đủ dữ liệu. H₀: E(d) ≤ 0. H₁: E(d) > 0. Chỉ bác bỏ H₀ ở mức 5% nếu cận dưới dương với phép kiểm định phù hợp.",
        answerEn: "Insufficient data. H₀: E(d) ≤ 0. H₁: E(d) > 0. Reject H₀ at 5% only if the lower bound is positive under a valid test.",
      }],
      drill: {
        q: "Số dư giả định 121 triệu đồng sau 2 năm; lạm phát 10% mỗi năm. Sức mua quy về hiện tại gần bằng bao nhiêu?",
        answer: "100 triệu đồng",
        steps: ["Chia số dư cho hệ số giá: $121/(1{,}10)^2$.", "$(1{,}10)^2=1{,}21$, nên sức mua ước tính là $100$ triệu đồng."],
        qEn: "A hypothetical balance is 121 million VND after 2 years, with 10% annual inflation. What is its approximate present purchasing power?",
        answerEn: "100 million VND",
        stepsEn: ["Divide the balance by the price-level factor: $121/(1.10)^2$.", "$(1.10)^2=1.21$, so estimated purchasing power is 100 million VND."],
      },
    },
  },
  "cau-truc-von": {
    basic: {
      bits: [
        "Nếu bạn cho xưởng vay tiền, bạn là chủ nợ (creditor). Xưởng có nghĩa vụ trả lãi và gốc theo hợp đồng. Nếu bạn góp vốn mua cổ phần, bạn là cổ đông (shareholder). Khi thanh lý, cổ đông nhận phần còn lại sau khi xưởng trả các nghĩa vụ ưu tiên.",
        "Cấu trúc vốn là cách doanh nghiệp kết hợp nợ vay D và vốn chủ sở hữu E để tài trợ tài sản. Xét hai nguồn vốn này theo giá thị trường, với $V=D+E$ và $E>0$. Tỷ trọng nợ là $D/V$, còn đòn bẩy tài chính ở đây đo bằng $D/E$.",
        "Ví dụ một xưởng trị giá 100 tỷ, nợ 40 tỷ. Vốn chủ là 60 tỷ. Nợ chiếm 40% tổng vốn nhưng bằng khoảng 66,67% vốn chủ.",
        "Vì sao cổ đông chịu thêm rủi ro? Sau một năm, giả sử tổng tiền thu khi thanh lý là 90 hoặc 130 tỷ. Chủ nợ nhận 42 tỷ cả gốc lẫn lãi trong cả hai trường hợp. Cổ đông còn 48 hoặc 88 tỷ, tức sinh lời −20% hoặc khoảng 46,67% trên 60 tỷ. Nếu chỉ dùng vốn chủ, hai mức sinh lời là −10% và 30%.",
        "Đòn bẩy tài chính (financial leverage) là dùng tiền vay để đầu tư cùng vốn của mình. Chủ nợ trong ví dụ nhận cố định 42 tỷ. Mỗi tỷ tăng hoặc giảm khi bán xưởng đều rơi vào phần của cổ đông. Vốn tự có càng nhỏ, cùng một tỷ ấy càng làm tỷ suất sinh lời biến động mạnh.",
        "Tỷ suất sinh lời kỳ vọng (expected return) là trung bình các mức sinh lời, có tính đến xác suất. Ví dụ riêng, nếu cơ hội lãi 20% là 75% và khả năng lỗ 8% là 25%, mức kỳ vọng là 0,75 × 20% + 0,25 × (−8%) = 13%. Trong một kỳ, bạn chỉ có thể lãi 20% hoặc lỗ 8%.",
        "Tỷ suất sinh lời yêu cầu (required return) là mức bạn đòi hỏi để chấp nhận rủi ro. Nếu bạn cần 15% mà dự tính chỉ đạt 13%, khoản đầu tư chưa đạt yêu cầu ở giá hiện tại. Với doanh nghiệp, mức nhà đầu tư yêu cầu chính là chi phí vốn (cost of capital). WACC gộp các mức này theo tỷ trọng tiền của từng bên.",
        "Gọi $r_D,r_E$ là tỷ suất sinh lời yêu cầu của chủ nợ và cổ đông cùng kỳ. Khi không có thuế, chi phí vốn bình quân gia quyền là $WACC=(D r_D+E r_E)/V$. Khi tăng nợ, cần tính lại rủi ro và chi phí từng nguồn vốn.",
      ],
      bitsEn: [
        "Lend to the workshop and you are a creditor with a contractual claim to interest and principal. Buy shares and you are a shareholder. In liquidation you receive what remains after higher-priority claims are paid.",
        "Capital structure is the mix of debt D and equity E financing a firm's assets. For these two claims at market values, $V=D+E$ with $E>0$. The debt weight is $D/V$, while our leverage ratio is $D/E$.",
        "A workshop worth 100 billion VND owes 40 billion. Equity is worth 60 billion. Debt is 40% of total capital and about 66.67% of equity.",
        "Why do shareholders face more risk? Suppose liquidation in a year brings 90 or 130 billion. Creditors receive 42 including interest either way. Equity receives 48 or 88, returning −20% or about 46.67% on 60. With all-equity financing the returns would be −10% and 30%.",
        "Financial leverage means investing borrowed money alongside your own. Here creditors get a fixed 42 billion. Each billion gained or lost on the sale falls on shareholders. The smaller their investment, the larger the percentage swing.",
        "Expected return is the probability-weighted average of possible returns. In a separate example, a 75% chance of gaining 20% and a 25% chance of losing 8% give 0.75 × 20% + 0.25 × (−8%) = 13%. In one period you can only gain 20% or lose 8%.",
        "Required return is what you demand for taking the risk. If you require 15% and expect 13%, the investment falls short at this price. Investors’ required returns are the firm’s costs of capital. WACC weights them by the market value of each funding source.",
        "Let $r_D,r_E$ be required debt and equity returns over the same period. Without taxes, weighted average cost of capital is $WACC=(D r_D+E r_E)/V$. Reassess risk and required returns when leverage changes.",
      ],
      drill: {
        q: "Không thuế. Nợ 40 tỷ, vốn chủ 60 tỷ. Chi phí nợ 5%, chi phí vốn chủ 15% mỗi năm. Tính WACC.",
        steps: ["Chia từng nguồn vốn cho tổng 100 tỷ.", "0,4 × 5% + 0,6 × 15% = 11%."],
        answer: "11%/năm",
        qEn: "Without taxes, debt is 40 billion and equity 60 billion. Annual debt and equity costs are 5% and 15%. Find WACC.",
        stepsEn: ["Divide each claim by the total of 100 billion.", "0.4 × 5% + 0.6 × 15% = 11%."],
        answerEn: "11% per year",
      },
    },
    exam: {
      bits: [
        "Mô hình không thuế. Hai doanh nghiệp U (không nợ) và L (có nợ) có cùng tài sản, chính sách đầu tư và dòng tiền hoạt động trong mọi tình huống. Thị trường cho phép mua bán khống, không có chi phí giao dịch, chi phí kiệt quệ tài chính hay cơ hội kiếm lời chắc chắn từ chênh lệch giá.",
        "Hãy tưởng tượng bạn mua cả nhà máy U. Với nhà máy L giống hệt, bạn mua hết cổ phiếu và cả giấy nợ. Khi L trả lãi, tiền rời túi cổ đông nhưng vào túi chủ nợ của chính bạn. Nếu cả hai nhà máy đều tạo ra 8 tỷ trong năm xấu và 14 tỷ trong năm tốt, bạn có lý do gì trả thêm cho L?",
        "Mệnh đề I (MM I). $V_L=D+E=V_U$. Đổi cách chia dòng tiền giữa chủ nợ và cổ đông không làm thay đổi tổng giá trị.",
        "Chứng minh. Ở mỗi thời điểm và mỗi tình huống, gọi X là dòng tiền phân phối và B là phần chủ nợ thực nhận. Nắm cả nợ và cổ phần của L cho $B+(X-B)=X$, đúng bằng dòng tiền khi sở hữu U. Đẳng thức vẫn đúng khi chủ nợ chỉ thu hồi một phần.",
        "Bán khống (short selling) là mượn chứng khoán để bán, rồi mua lại để hoàn trả và bù các khoản người cho mượn đáng lẽ được nhận. Kinh doanh chênh lệch giá (arbitrage) trong bài này là mua bên rẻ và bán khống bên đắt có dòng tiền giống hệt. Nhờ hai dòng tiền triệt tiêu nhau, bạn giữ được chênh lệch giá ban đầu mà không cần đoán thị trường.",
        "Nếu $D+E>V_U$, bán khống cả hai loại chứng khoán của L và mua U. Thu ngay phần chênh lệch, còn các khoản thu chi sau đó triệt tiêu nhau. Nếu bất đẳng thức đảo chiều, đảo giao dịch. Cả hai đều trái giả thiết, nên giá phải bằng nhau.",
        "Bây giờ chỉ giữ cổ phiếu. Giả sử hai kịch bản tốt và xấu có xác suất ngang nhau, giá trị cuối kỳ của nhà máy và nợ không đổi, mọi khoản thu đều được phân phối. Nhà máy trị giá 100 tỷ, nợ 40 tỷ trả lãi cố định 2 tỷ mỗi năm. Cổ đông nhận 6 hoặc 12 tỷ trên 60 tỷ, tức 10% hoặc 20%. Không vay thì họ nhận 8% hoặc 14%. Cùng một biến động 6 tỷ nay dồn lên ít vốn hơn. Lợi suất kỳ vọng tăng từ 11% lên 15%, nhưng biên độ cũng tăng từ 6 lên 10 điểm phần trăm.",
        "Mệnh đề II (MM II). Với $r_U$ là chi phí vốn của U, ta có $r_E=r_U+(r_U-r_D)D/E$. Khi $r_U>r_D$, cổ đông đòi thêm lợi suất để gánh rủi ro tài chính.",
        "Chứng minh. Hai danh mục trên có cùng giá và cùng dòng tiền kể cả giá trị cuối kỳ. Lấy kỳ vọng lợi nhuận bằng tiền trong một kỳ, $r_U(D+E)=r_D D+r_E E$. Chuyển vế được $r_E E=r_U E+(r_U-r_D)D$. Chia cho E dương thu được MM II. Chia đẳng thức ban đầu cho V cho thấy $WACC=r_U$.",
      ],
      bitsEn: [
        "No-tax model. U (unlevered) and L (levered) have identical assets, investment policies and operating cash flows in every state. Assume short selling is allowed, with no transaction costs, financial distress costs or arbitrage opportunities.",
        "Imagine buying factory U outright. For identical factory L, buy every share and every debt claim. Interest leaves your shareholder pocket and enters your creditor pocket. If each factory generates 8 billion in a bad year and 14 billion in a good year, why pay more for L?",
        "Proposition I (MM I). $V_L=D+E=V_U$. Splitting cash flows between creditors and shareholders leaves total value unchanged.",
        "Proof. At each date in each state, let X be distributable cash and B the actual payment to creditors. Holding both debt and equity of L pays $B+(X-B)=X$, exactly what U pays. This holds even under partial debt recovery.",
        "Short selling means borrowing securities to sell, buying them back to return them and compensating the lender for missed payments. Arbitrage here means buying the cheaper portfolio and shorting the more expensive one with identical payouts. Future payments cancel, so you keep the initial price difference without predicting the market.",
        "If $D+E>V_U$, short both securities of L and buy U. Keep the upfront difference while future flows cancel. Reverse the trades for the opposite inequality. Both violate no-arbitrage, so prices coincide.",
        "Now keep only the shares. Assume equally likely outcomes, unchanged year-end asset and debt values, and full payout. The factory is worth 100 billion. Debt of 40 billion pays fixed annual interest of 2 billion. Shareholders get 6 or 12 billion on 60 billion, earning 10% or 20% versus 8% or 14% without debt. The same 6 billion swing falls on less capital. Expected return rises from 11% to 15%, but the spread widens from 6 to 10 percentage points.",
        "Proposition II (MM II). With unlevered cost of capital $r_U$, equity costs $r_E=r_U+(r_U-r_D)D/E$. When $r_U>r_D$, shareholders require a premium for financial risk.",
        "Proof. Both portfolios have identical prices and payoffs including end values. Equating expected one-period monetary gains gives $r_U(D+E)=r_D D+r_E E$. Rearrange to $r_E E=r_U E+(r_U-r_D)D$. Divide by positive E for MM II. Dividing the original identity by V gives $WACC=r_U$.",
      ],
      drill: {
        q: "Không thuế. U trị giá 100 tỷ, L vay 40 tỷ. Chi phí vốn của U là 11%, chi phí nợ 5%/năm. Tính giá trị vốn chủ và chi phí vốn chủ của L.",
        steps: ["Theo MM I, E = 100 − 40 = 60 tỷ.", "MM II cho 11% + (11% − 5%) × 40/60 = 15%. Kiểm tra lại WACC bằng 11%."],
        answer: "60 tỷ đồng và 15%/năm",
        qEn: "Without taxes U is worth 100 billion VND and L has debt of 40 billion. U costs 11% and debt costs 5% annually. Find L's equity value and cost.",
        stepsEn: ["MM I gives E = 100 − 40 = 60 billion.", "MM II gives 11% + (11% − 5%) × 40/60 = 15%. WACC checks out at 11%."],
        answerEn: "60 billion VND and 15% per year",
      },
    },
    adv: {
      bits: [
        "Thêm thuế thu nhập doanh nghiệp với thuế suất T cố định, bỏ qua thuế cá nhân. Giả sử nợ vĩnh viễn D có giá bằng mệnh giá, trả lãi cố định cuối mỗi năm, $r_D>0$. Lãi được khấu trừ đầy đủ và doanh nghiệp luôn đủ lợi nhuận chịu thuế. Giả sử lãi luôn trả đủ và khoản giảm thuế phát sinh đúng lúc trả lãi, nên lá chắn thuế có cùng rủi ro với nợ.",
        "Thêm người thứ ba là cơ quan thuế. Ví dụ, với lợi nhuận trước lãi và thuế 12 tỷ và thuế suất 25%, U nộp 3 tỷ, còn 9 tỷ. L trả lãi 2 tỷ nên nộp 2,5 tỷ. Cổ đông giữ 7,5 tỷ và chủ nợ nhận 2 tỷ. Tổng là 9,5 tỷ. Khoản tăng 0,5 tỷ khớp đúng phần thuế giảm.",
        "Lá chắn thuế từ lãi vay (interest tax shield) là số thuế tiết kiệm nhờ được trừ lãi vay khỏi thu nhập chịu thuế. Trừ 2 tỷ khỏi thu nhập chỉ giúp giảm 0,5 tỷ tiền thuế ở thuế suất 25%. Xưởng vẫn trả đủ 2 tỷ cho chủ nợ, nên chi phí lãi sau thuế là 1,5 tỷ.",
        "Giá trị hiện tại (present value, PV) trả lời câu hỏi “Khoản tiết kiệm tương lai đáng giá bao nhiêu hôm nay?”. Với lãi suất chiết khấu 5% mỗi năm, khoảng 0,476 tỷ hôm nay sẽ thành 0,5 tỷ sau một năm. Nếu tiết kiệm 0,5 tỷ vào cuối mỗi năm mãi mãi, toàn bộ chuỗi đáng giá 10 tỷ hôm nay vì 10 tỷ sinh lãi 5% vừa đủ tạo ra 0,5 tỷ mỗi năm mà vẫn giữ nguyên vốn.",
        "MM I có thuế. Mỗi năm lãi vay $I=r_D D$ làm thuế giảm $T I$. Phần tiết kiệm này là lá chắn thuế. So với U, tổng tiền cho chủ nợ và cổ đông L tăng đúng bằng khoản thuế tiết kiệm.",
        "Chứng minh. Cộng giá trị hiện tại của phần tăng thêm vào giá trị hoạt động. Chuỗi hình học có công bội $1/(1+r_D)<1$, nên $PV=\\sum_{t=1}^{\\infty}TI/(1+r_D)^t=TI/r_D=TD$. Do đó $V_L=V_U+TD$.",
        "Có thể chứng minh cả hai mệnh đề bằng cách ghép dòng tiền. Mua toàn bộ U và thêm tỷ lệ T của số trái phiếu L đang lưu hành. Phần trái phiếu này có giá TD và trả TI mỗi năm, vừa đúng lá chắn thuế trong mọi tình huống theo giả thiết trên. Danh mục đó tái tạo toàn bộ L nên phải có cùng giá. Trừ đi toàn bộ nợ L ở hai vế, ta thấy nắm cổ phần L tương đương sở hữu U và bán khống phần nợ còn lại $(1-T)D$. Vì vậy trong chứng minh không thuế, chỉ cần thay D bằng $(1-T)D$. Với T = 25%, nợ thực tế vẫn là 40 tỷ, nhưng phần nợ cần bán khống để tái tạo cổ phần chỉ là 30 tỷ.",
        "MM II có thuế. $r_E=r_U+(1-T)(r_U-r_D)D/E$. Ở cùng tỷ lệ D/E và cùng chi phí nợ, phần bù rủi ro tài chính giảm theo hệ số $1-T$.",
        "Chứng minh. Tài sản hoạt động và lá chắn thuế cùng tạo nên giá trị của nợ và vốn chủ. Cân bằng lợi nhuận kỳ vọng bằng tiền cho $r_U V_U+r_D TD=r_D D+r_E E$. Thay $V_U=E+(1-T)D$, suy ra $r_E E=r_U E+(1-T)(r_U-r_D)D$. Chia cho $E>0$ được kết quả.",
        "Liên hệ DCF. Thay MM II vào $WACC=[E r_E+D r_D(1-T)]/V_L$ được $r_U(1-TD/V_L)$. Khi chiết khấu dòng tiền tự do của doanh nghiệp bằng WACC sau thuế phù hợp, tránh cộng lá chắn thuế lần nữa. Nếu lịch nợ thay đổi, hãy định giá từng khoản tiết kiệm thuế theo thời điểm và rủi ro.",
        "Kiểm tra biên. Khi T bằng 0, hai công thức trở về mô hình không thuế. Khi D bằng 0, chi phí vốn chủ bằng chi phí vốn không vay. Mô hình bỏ qua nguy cơ mất khả năng trả nợ gây tốn kém nên chưa đủ để kết luận vay tối đa là tối ưu.",
      ],
      bitsEn: [
        "Add a constant corporate income tax rate T and ignore personal taxes. Assume perpetual debt D priced at par with fixed year-end interest and $r_D>0$. Interest is fully deductible, taxable profits always suffice, interest is always paid in full, tax savings occur at each payment and the tax shield has the same risk as debt.",
        "Add a third claimant, the tax authority. With operating profit of 12 billion and a 25% tax rate, U pays 3 billion in tax and keeps 9 billion. L deducts 2 billion of interest and pays 2.5 billion in tax. Shareholders keep 7.5 billion and creditors receive 2 billion. Their total of 9.5 billion exceeds U’s by exactly the 0.5 billion reduction in tax.",
        "The interest tax shield is the tax saved by deducting interest from taxable income. A deduction of 2 billion saves only 0.5 billion in tax at 25%. The workshop still pays creditors 2 billion, leaving an after-tax interest cost of 1.5 billion.",
        "Present value (PV) asks what future savings are worth today. At a 5% annual discount rate, about 0.476 billion today grows to 0.5 billion in a year. Saving 0.5 billion at every year-end forever is worth 10 billion today because 10 billion earning 5% produces 0.5 billion each year while preserving principal.",
        "MM I with taxes. Each year interest $I=r_D D$ reduces tax by $T I$. This saving is the interest tax shield. Relative to U, the combined cash paid to L's creditors and shareholders increases by exactly the tax saved.",
        "Proof. Add the present value of incremental cash to operating value. The geometric ratio is $1/(1+r_D)<1$, so $PV=\\sum_{t=1}^{\\infty}TI/(1+r_D)^t=TI/r_D=TD$. Hence $V_L=V_U+TD$.",
        "Replicate both propositions with cash flows. Buy all of U plus a fraction T of L’s outstanding perpetual bonds. This fraction costs TD and pays TI each year, exactly matching the tax shield in every state under these assumptions. The portfolio replicates all of L and must have the same price. Subtract all of L’s debt from both sides. Holding L’s equity is equivalent to owning U and shorting the remaining debt worth $(1-T)D$. The no-tax proof therefore applies with $(1-T)D$ in place of D. At T = 25%, actual debt remains 40 billion, but replicating equity requires shorting only 30 billion.",
        "MM II with taxes. $r_E=r_U+(1-T)(r_U-r_D)D/E$. For the same D/E and debt cost, the financial risk premium scales by $1-T$.",
        "Proof. Operating assets and the tax shield together back debt and equity. Equating expected monetary gains gives $r_U V_U+r_D TD=r_D D+r_E E$. Substitute $V_U=E+(1-T)D$ to get $r_E E=r_U E+(1-T)(r_U-r_D)D$. Divide by $E>0$.",
        "DCF link. Substituting MM II into $WACC=[E r_E+D r_D(1-T)]/V_L$ yields $r_U(1-TD/V_L)$. When discounting free cash flow to the firm at an appropriate after-tax WACC, avoid adding the shield again. For changing debt schedules, value each tax saving according to timing and risk.",
        "Checks. Zero tax recovers both no-tax propositions. Zero debt makes equity cost equal to unlevered cost. The model omits costly financial distress, so it cannot establish that maximum borrowing is optimal.",
      ],
      drill: {
        q: "U trị giá 100 tỷ. L duy trì nợ 40 tỷ vĩnh viễn, lãi 5%/năm. Thuế suất giả định 25%, chi phí vốn không vay 11%. Tính giá trị L, chi phí vốn chủ và WACC theo mô hình trên.",
        steps: ["Lãi 2 tỷ giúp giảm thuế 0,5 tỷ mỗi năm. Hiện giá là 0,5/0,05 = 10 tỷ.", "L trị giá 110 tỷ, vốn chủ 70 tỷ. Chi phí vốn chủ là 11% + 0,75 × 6% × 40/70 ≈ 13,57%.", "WACC = 11% × (1 − 10/110) = 10%."],
        answer: "110 tỷ đồng, khoảng 13,57% và 10%/năm",
        qEn: "U is worth 100 billion VND. L maintains 40 billion in perpetual debt at 5% annually. Assume 25% corporate tax and 11% unlevered cost. Find L's value, equity cost and WACC under this model.",
        stepsEn: ["Interest of 2 billion saves 0.5 billion annually. Its present value is 0.5/0.05 = 10 billion.", "L is worth 110 billion and equity 70 billion. Equity costs 11% + 0.75 × 6% × 40/70 ≈ 13.57%.", "WACC = 11% × (1 − 10/110) = 10%."],
        answerEn: "110 billion VND, about 13.57% and 10% per year",
      },
    },
  },
  "dinh-gia": {
    basic: {
      bits: [
        "Ví dụ. Cửa hàng bán chịu 15 triệu tháng này, tháng sau mới thu đủ. Nếu tháng này trả 9 triệu tiền hàng thì riêng hai giao dịch này tạo dòng tiền −9 triệu tháng này và +15 triệu tháng sau.",
        "Dòng tiền (cashflow) là tiền thực thu và thực chi theo từng kỳ. Dòng tiền ròng của một kỳ bằng tiền vào trừ tiền ra, còn dòng tiền ròng cả đời dự án là tổng các kỳ.",
        "Tiền hôm nay khác tiền ngày mai: với lãi suất $10\\%$, nhận 110 triệu sau một năm tương đương nhận 100 triệu hôm nay, vì $100\\cdot1{,}1=110$.",
        "DCF (chiết khấu dòng tiền) quy mọi khoản về hiện tại: $PV=\\sum_{t=1}^{n}\\dfrac{CF_t}{(1+r)^t}$, còn $NPV=CF_0+PV$ với dòng tiền hôm nay âm nếu bỏ vốn. Dùng lãi suất $r>-1$ cùng kỳ với dòng tiền cuối kỳ. $NPV>0$ nghĩa là dự án tạo ra giá trị nhiều hơn chi phí vốn.",
        "Ví dụ giả định: chi 100 triệu hôm nay, thu 60 triệu sau mỗi năm trong hai năm, lãi suất $r=10\\%$. Ta có $PV=60/1{,}1+60/1{,}21\\approx104{,}13$ nên $NPV\\approx+4{,}13$ triệu.",
        "Mua hay thuê máy? Khi hai phương án cho cùng sản lượng và chất lượng trong cùng thời hạn, hãy so chi phí quy về hôm nay. Tính khoản chi là số dương và trừ khoản thu. Chi phí hiện tại càng thấp càng có lợi.",
        "Mua ngay với giá P, trả bảo trì M cuối mỗi năm và bán lại thu ròng S cuối năm n. Thuê trọn gói trả R cuối mỗi năm. Với suất chiết khấu năm r lớn hơn −1, đặt $A=\\sum_{t=1}^n(1+r)^{-t}$. Chi phí hiện tại là $C_{mua}=P+MA-S/(1+r)^n$ và $C_{thue}=RA$.",
        "Ví dụ giả định, đơn vị triệu đồng. Xưởng cần máy trong 2 năm, chiết khấu 10%/năm, bỏ qua thuế và phí. Mua hết 100 hôm nay, bảo trì 5,5 mỗi năm, bán lại được 24,2. Thuê hết 50 mỗi năm, đã gồm bảo trì.",
        "Mua tốn $100+5{,}5/1{,}1+(5{,}5-24{,}2)/1{,}21≈89{,}55$. Thuê tốn $50/1{,}1+50/1{,}21≈86{,}78$. Trả cuối năm, thuê tiết kiệm khoảng 2,77 triệu theo giá trị hôm nay.",
        "Đọc kỹ ngày trả tiền. Nếu trả đầu năm, khoản đầu tiên phát sinh ngay. Với tiền cọc hoàn đủ, cộng tiền cọc hôm nay rồi trừ giá trị hiện tại của khoản hoàn. Thử giảm giá bán lại hoặc tăng chi phí bảo trì để xem quyết định có đổi không.",
      ],
      bitsEn: [
        "Example. A shop sells on credit for 15 million VND, collected next month. Paying 9 million for goods now gives cash flows of −9 million this month and +15 million next month.",
        "Cash flow is the money actually received and paid in each period. The net cash flow of a period is money in minus money out, and the project's net cash flow is the sum over all periods.",
        "Money today differs from money tomorrow: at a 10% rate, receiving 110 million VND in one year is equivalent to receiving 100 million today, because $100\\cdot1.1=110$.",
        "DCF (discounted cash flow) brings every amount back to today: $PV=\\sum_{t=1}^{n}\\dfrac{CF_t}{(1+r)^t}$, and $NPV=CF_0+PV$ with a negative initial outlay. Match the rate $r>-1$ to the cash flow period. $NPV>0$ means the project creates more value than its cost of capital.",
        "Example assumptions: pay 100 million today, receive 60 million at the end of each of two years, at $r=10\\%$. Then $PV=60/1.1+60/1.21\\approx104.13$, so $NPV\\approx+4.13$ million.",
        "Buy or lease a machine? For the same output and quality over the same period, compare costs in today's money. Count payments as positive costs and subtract receipts. The lower present cost wins.",
        "Pay P now, spend M on maintenance at each year-end and receive net resale proceeds S at the end of year n. An all-inclusive lease costs R at each year-end. For an annual discount rate r above −1, let $A=\\sum_{t=1}^n(1+r)^{-t}$. Then $C_{buy}=P+MA-S/(1+r)^n$ and $C_{lease}=RA$.",
        "Illustrative example in million VND. A workshop needs a machine for two years. Discount at 10% annually and ignore taxes and fees. Buying costs 100 now plus 5.5 annually for maintenance, with resale proceeds of 24.2. Leasing costs 50 annually including maintenance.",
        "Buying costs $100+5.5/1.1+(5.5-24.2)/1.21≈89.55$. Leasing costs $50/1.1+50/1.21≈86.78$. With year-end payments, leasing saves about 2.77 million VND today.",
        "Check payment dates. A lease paid in advance starts with a payment today. For a fully refundable deposit, add the upfront payment and subtract the present value of the refund. Test lower resale proceeds or higher maintenance costs to see whether the decision changes.",
      ],
      extraDrills: [
        {
          q: "Tháng này thu 42 triệu, trả nhà cung cấp 25 triệu và trả lương 12 triệu. Khách còn nợ 6 triệu. Dòng tiền ròng tháng này là bao nhiêu?",
          answer: "+5 triệu đồng", steps: ["Chỉ tính tiền đã nhận hoặc đã trả trong tháng.", "42 − 25 − 12 = 5"],
          qEn: "This month a shop collects 42 million VND, pays suppliers 25 million and staff 12 million. Customers still owe 6 million. What is net cash flow?",
          answerEn: "+5 million VND", stepsEn: ["Count only cash received or paid this month.", "42 − 25 − 12 = 5"],
        },
        {
          q: "Chi 85 triệu hôm nay để nhận 96,8 triệu sau hai năm. Với suất chiết khấu 10% mỗi năm, NPV dương hay âm?",
          answer: "Âm, −5 triệu đồng", steps: ["Chiết khấu khoản thu qua hai kỳ rồi trừ vốn ban đầu.", "$PV=96.8/1.1^2=80$. $NPV=80-85=-5$."],
          qEn: "Pay 85 million VND now for 96.8 million in two years. At 10% annually, is NPV positive or negative?",
          answerEn: "Negative, −5 million VND", stepsEn: ["Discount the receipt over two periods, then subtract the initial cost.", "$PV=96.8/1.1^2=80$. $NPV=80-85=-5$."],
        },
        {
          q: "Xưởng thuê máy hai năm, trả 50 triệu ngay và 50 triệu sau một năm. Với suất chiết khấu 10%/năm và chi phí mua quy về hôm nay là 89,54545 triệu, nên mua hay thuê?",
          answer: "Mua, tiết kiệm khoảng 5,91 triệu đồng.",
          steps: ["Chỉ chiết khấu khoản thuê thứ hai.", "Chi phí thuê trừ chi phí mua là 50 + 50/1,1 − 89,54545 ≈ 5,91 triệu."],
          qEn: "For the same two years of use, lease payments are 50 million VND now and 50 million in one year. Buying costs 89.54545 million in present terms. At 10% annually, which costs less?",
          answerEn: "Buy and save about 5.91 million VND.",
          stepsEn: ["Only the second payment needs discounting.", "The cost difference is 50 + 50/1.1 − 89.54545 ≈ 5.91 million."],
        },
        {
          q: "Mua máy hết 100 triệu, bảo trì cuối mỗi năm 5,5 triệu và bán lại cuối năm thứ hai được 24,2 triệu. Ở mức 10%/năm, giá thuê trọn gói trả đều cuối mỗi năm bao nhiêu thì hai phương án hòa vốn?",
          answer: "Khoảng 51,60 triệu đồng/năm.",
          steps: ["Đặt chi phí thuê quy về hiện tại bằng chi phí mua. Gọi R là tiền thuê mỗi năm tính bằng triệu đồng.", "Với A = 1/1,1 + 1/1,21, ta có RA = 100 + 5,5A − 24,2/1,21. Suy ra R = 80/A + 5,5 ≈ 51,60. Dưới ngưỡng chính xác này, thuê rẻ hơn."],
          qEn: "Buying costs 100 million VND, maintenance is 5.5 million at each year-end and resale brings 24.2 million at the end of year two. At 10% annually, what equal all-inclusive year-end lease payment breaks even?",
          answerEn: "About 51.60 million VND per year.",
          stepsEn: ["Equate present costs. Let R be the annual rent in million VND.", "With A = 1/1.1 + 1/1.21, RA = 100 + 5.5A − 24.2/1.21. Thus R = 80/A + 5.5 ≈ 51.60. Below the exact threshold, leasing costs less."],
        },
      ],
      drill: {
        q: "Dự án giả định chi 100 triệu hôm nay, thu 60 triệu sau mỗi năm trong hai năm, lãi suất 10% mỗi năm. NPV gần bằng bao nhiêu?",
        answer: "khoảng +4,13 triệu đồng",
        steps: ["Chiết khấu năm 1: $60/1{,}1\\approx54{,}55$ triệu.", "Chiết khấu năm 2: $60/1{,}21\\approx49{,}59$ triệu.", "Cộng lại được $PV\\approx104{,}13$, trừ vốn 100 còn $NPV\\approx+4{,}13$ triệu."],
        qEn: "A hypothetical project costs 100 million VND today and returns 60 million at the end of each of two years, at a 10% annual rate. What is the NPV?",
        answerEn: "about +4.13 million VND",
        stepsEn: ["Discount year 1: $60/1.1\\approx54.55$ million.", "Discount year 2: $60/1.21\\approx49.59$ million.", "Sum to $PV\\approx104.13$, minus the 100 cost, so $NPV\\approx+4.13$ million."],
      },
    },
    exam: {
      bits: [
        "Ví dụ. Trái phiếu mệnh giá 100 triệu trả coupon 12 triệu, còn đúng một năm. Nếu lợi suất yêu cầu là 10%, giá hôm nay bằng $112/1.1≈101.82$ triệu. Giá vượt mệnh giá vì coupon cao hơn mức sinh lời yêu cầu trên mệnh giá.",
        "Trái phiếu là một khoản vay: người mua nhận coupon $C$ mỗi kỳ và mệnh giá $F$ khi đáo hạn. Giả sử trả đủ coupon cố định cuối kỳ và gốc khi đáo hạn. Nếu lợi suất mỗi kỳ bằng 0 thì giá là $nC+F$. Khi $r>-1$ và $r≠0$, giá là $P=C\\cdot\\dfrac{1-(1+r)^{-n}}{r}+\\dfrac{F}{(1+r)^n}$.",
        "Ví dụ giả định: $F=100$ triệu, $C=8$ triệu mỗi năm, $n=3$ năm, lãi thị trường $r=10\\%$. Ta có $P\\approx8\\cdot2{,}4869+100\\cdot0{,}7513\\approx95{,}03$ triệu, dưới mệnh giá vì coupon $8\\%$ thấp hơn lãi thị trường $10\\%$.",
        "Giá trái phiếu và lãi suất thị trường nghịch biến: lãi thị trường tăng thì giá giảm. Trái phiếu không trả coupon có giá $F/(1+r)^n$, ví dụ $100/1{,}1^3\\approx75{,}13$ triệu.",
      ],
      bitsEn: [
        "Example. A bond pays a final coupon of 12 million VND plus 100 million principal in one year. At a 10% yield its price is $112/1.1≈101.82$ million, above par because the coupon rate exceeds the yield.",
        "A bond is a loan: the buyer receives a coupon $C$ each period and the face value $F$ at maturity. Assume full payment and fixed end-of-period coupons. At zero yield the price is $nC+F$. For per-period yield $r>-1$ and $r≠0$, the price is $P=C\\cdot\\dfrac{1-(1+r)^{-n}}{r}+\\dfrac{F}{(1+r)^n}$.",
        "Example assumptions: $F=100$ million, $C=8$ million a year, $n=3$ years, market rate $r=10\\%$. Then $P\\approx8\\cdot2.4869+100\\cdot0.7513\\approx95.03$ million, below face value because the 8% coupon is lower than the 10% market rate.",
        "Bond prices and market rates move in opposite directions: when market rates rise, prices fall. A zero-coupon bond is worth $F/(1+r)^n$, for example $100/1.1^3\\approx75.13$ million.",
      ],
      extraDrills: [
        {
          q: "Trái phiếu không coupon trả 121 triệu sau hai năm. Lợi suất 10% mỗi năm. Giá hôm nay là bao nhiêu?",
          answer: "100 triệu đồng", steps: ["Chỉ có một dòng tiền khi đáo hạn.", "$P=121/1.1^2=100$."],
          qEn: "A zero-coupon bond pays 121 million VND in two years. Price it at a 10% annual yield.",
          answerEn: "100 million VND", stepsEn: ["There is only one cash flow at maturity.", "$P=121/1.1^2=100$."],
        },
        {
          q: "Trái phiếu mệnh giá 100 triệu, coupon 8%/năm trả nửa năm một lần, đáo hạn sau một năm. Lợi suất mỗi nửa năm là 4%. Tính giá ngay sau kỳ trả lãi.",
          answer: "100 triệu đồng, bằng mệnh giá", steps: ["Mỗi kỳ nhận 4 triệu. Kỳ cuối nhận thêm 100 triệu gốc.", "$P=4/1.04+104/1.04^2=100$."],
          qEn: "A 100 million VND bond pays an 8% annual coupon semiannually and matures in one year. Price it just after a coupon at a yield of 4% per half-year.",
          answerEn: "100 million VND, at par", stepsEn: ["Each coupon is 4 million. Add 100 million principal to the last payment.", "$P=4/1.04+104/1.04^2=100$."],
        },
      ],
      drill: {
        q: "Trái phiếu giả định mệnh giá 100 triệu, coupon 8 triệu mỗi năm, còn 3 năm đáo hạn, lãi thị trường 10%. Giá gần bằng bao nhiêu?",
        answer: "khoảng 95,03 triệu đồng",
        steps: ["Hệ số chiết khấu coupon: $\\dfrac{1-1{,}1^{-3}}{0{,}1}\\approx2{,}4869$.", "Coupon: $8\\cdot2{,}4869\\approx19{,}90$ triệu; mệnh giá: $100/1{,}1^3\\approx75{,}13$ triệu.", "Cộng lại được $P\\approx95{,}03$ triệu, thấp hơn mệnh giá vì lãi thị trường cao hơn coupon."],
        qEn: "A hypothetical bond has face value 100 million, an 8 million annual coupon, 3 years to maturity and a 10% market rate. What is its price?",
        answerEn: "about 95.03 million VND",
        stepsEn: ["Coupon annuity factor: $\\dfrac{1-1.1^{-3}}{0.1}\\approx2.4869$.", "Coupons: $8\\cdot2.4869\\approx19.90$ million; face value: $100/1.1^3\\approx75.13$ million.", "Adding them gives $P\\approx95.03$ million, below face value because the market rate exceeds the coupon."],
      },
    },
    adv: {
      bits: [
        "Ví dụ. Cổ tức vừa trả là 2.000 đồng. Nếu tăng đều 5% mỗi năm thì cổ tức năm tới là 2.100 đồng. Với tỷ suất yêu cầu 12%, giá Gordon là $2100/(0.12-0.05)=30000$ đồng. Dùng cổ tức vừa trả sẽ làm giá ước tính thấp đi.",
        "Cổ phiếu được định giá bằng dòng cổ tức kỳ vọng. Mô hình Gordon giả định cổ tức tăng đều mãi với tốc độ $g$: $P_0=\\dfrac{D_1}{r-g}$ với điều kiện $r>g$. Nếu $g\\ge r$ thì mẫu không dương và công thức vô nghĩa.",
        "Ví dụ giả định: $D_1=4$ nghìn đồng, $r=10\\%$, $g=4\\%$ cho $P_0=4/0{,}06\\approx66{,}67$ nghìn đồng. Giá rất nhạy: $r$ lên $11\\%$ thì $P_0=4/0{,}07\\approx57{,}14$ nghìn, giảm khoảng $14{,}3\\%$.",
        "Với doanh nghiệp, DCF dùng dòng tiền tự do thay cho cổ tức và cộng thêm giá trị cuối kỳ $TV=\\dfrac{CF_{n+1}}{r-g}$, cũng phải chiết khấu về hiện tại. Chiết khấu dòng tiền tự do cho cổ đông (FCFE) theo chi phí vốn chủ sở hữu, dòng tiền tự do cho doanh nghiệp (FCFF) theo chi phí vốn bình quân gia quyền (WACC).",
        "Ví dụ giả định (tỷ đồng). FCFF năm đầu là 10, sau đó tăng đều 2% mỗi năm, WACC là 10%. Cuối năm đầu, các dòng tiền từ năm hai có giá trị $TV_1=10{,}2/(0{,}10-0{,}02)=127{,}5$. Giá trị hoạt động hôm nay là $(10+127{,}5)/1{,}10=125$ tỷ.",
        "Cộng 5 tỷ tiền dư, trừ 30 tỷ nợ và giả sử không cần điều chỉnh khác, vốn cổ đông còn 100 tỷ. Chia cho 10 triệu cổ phiếu đang lưu hành được 10.000 đồng mỗi cổ phiếu.",
        "Mọi kết quả DCF chỉ là ước tính theo giả định về dòng tiền, $r$ và $g$. Đây là bài tập toán, không phải dự báo chắc chắn hay khuyến nghị đầu tư.",
      ],
      bitsEn: [
        "Example. A dividend of 2,000 VND just paid grows at 5% annually. Next year’s dividend is 2,100 VND. At a 12% required return, Gordon gives $2100/(0.12-0.05)=30000$ VND. Using the last dividend would understate the value.",
        "A stock is valued by its expected dividend stream. The Gordon model assumes dividends grow forever at a constant rate $g$: $P_0=\\dfrac{D_1}{r-g}$ with $r>g$. If $g\\ge r$, the denominator is not positive and the formula is meaningless.",
        "Example assumptions: $D_1=4$ thousand VND, $r=10\\%$, $g=4\\%$ give $P_0=4/0.06\\approx66.67$ thousand VND. Price is very sensitive: if $r$ rises to $11\\%$, then $P_0=4/0.07\\approx57.14$ thousand, a fall of about $14.3\\%$.",
        "For a business, DCF uses free cash flow instead of dividends and adds a terminal value $TV=\\dfrac{CF_{n+1}}{r-g}$, which must also be discounted to today. Discount free cash flow to equity (FCFE) at the cost of equity and free cash flow to the firm (FCFF) at the weighted average cost of capital (WACC).",
        "Example in billion VND. Year-one FCFF is 10, growing 2% annually thereafter at 10% WACC. At year one, flows from year two onward are worth $TV_1=10.2/(0.10-0.02)=127.5$. Operations today are worth $(10+127.5)/1.10=125$ billion.",
        "Add 5 billion in excess cash and subtract 30 billion in debt. With no other adjustments, equity is worth 100 billion. Divide by 10 million shares outstanding for 10,000 VND per share.",
        "Every DCF result is an estimate from assumptions about cash flow, $r$ and $g$. This is a maths exercise, not a certain forecast or an investment recommendation.",
      ],
      extraDrills: [
        {
          q: "Nếu cổ tức tăng 9% mãi mãi và tỷ suất yêu cầu là 8%, có thể dùng Gordon cho cổ tức năm tới 3.000 đồng không?",
          answer: "Không. Giá trị hiện tại của các cổ tức tăng dần nên tổng phân kỳ.", steps: ["Kiểm tra điều kiện hội tụ trước khi chia.", "$1.09/1.08>1$."],
          qEn: "Can Gordon price a stock with a 3,000 VND next dividend, 9% perpetual growth and an 8% required return?",
          answerEn: "No. Discounted dividends grow, so the sum diverges.", stepsEn: ["Check convergence before dividing.", "$1.09/1.08>1$."],
        },
        {
          q: "FCFF cuối năm đầu là 12 tỷ đồng và giữ nguyên mãi. WACC 10%, tiền dư 4 tỷ, nợ 24 tỷ, 5 triệu cổ phiếu. Không có điều chỉnh khác. Tính giá mỗi cổ phiếu.",
          answer: "20.000 đồng/cổ phiếu", steps: ["Dùng dòng tiền vĩnh cửu với tăng trưởng bằng 0. Cộng tiền dư và trừ nợ trước khi chia cho số cổ phiếu.", "$12/0.10=120$. $(120+4-24)×10^9/(5×10^6)=20000$."],
          qEn: "Annual FCFF is 12 billion VND forever starting in one year. WACC is 10%, excess cash 4 billion, debt 24 billion and shares outstanding 5 million. With no other adjustments, find the price per share.",
          answerEn: "20,000 VND per share", stepsEn: ["Use a zero-growth perpetuity. Add excess cash and subtract debt before dividing by shares.", "$12/0.10=120$. $(120+4-24)×10^9/(5×10^6)=20000$."],
        },
      ],
      drill: {
        q: "Cổ phiếu giả định có cổ tức kỳ tới $D_1=3$ nghìn đồng, lãi suất yêu cầu $r=12\\%$, tăng trưởng đều $g=7\\%$. Giá theo mô hình Gordon bằng bao nhiêu?",
        answer: "60 nghìn đồng",
        steps: ["Kiểm tra điều kiện $r>g$: $12\\%>7\\%$ nên dùng được công thức.", "Mẫu bằng $0{,}12-0{,}07=0{,}05$.", "Chia $3/0{,}05=60$ nghìn đồng."],
        qEn: "A hypothetical stock has next-year dividend $D_1=3$ thousand VND, required return $r=12\\%$ and constant growth $g=7\\%$. What is the Gordon-model price?",
        answerEn: "60 thousand VND",
        stepsEn: ["Check $r>g$: $12\\%>7\\%$, so the formula applies.", "The denominator is $0.12-0.07=0.05$.", "Divide $3/0.05=60$ thousand VND."],
      },
    },
  },
  "ke-toan": {
    basic: {
      bits: [
        "Cửa hàng có gì? Tiền, hàng tồn kho (hàng chưa bán) và khoản phải thu (tiền khách còn nợ) đều là tài sản.",
        "Tiền từ đâu ra? Chủ góp 6 triệu đồng, ngân hàng cho vay 4 triệu. Cửa hàng có 10 triệu tiền mặt, nhưng phải trả ngân hàng 4 triệu. Vốn chủ sở hữu là phần còn lại sau khi trừ nợ.",
        "Tài sản = Nợ phải trả + Vốn chủ sở hữu. Dùng 3 triệu tiền mặt mua hàng thì tiền giảm 3 triệu, hàng tăng 3 triệu. Tổng tài sản vẫn là 10 triệu.",
        "Nợ và Có là hai bên trái và phải của sổ kế toán. Khi mua hàng bằng tiền mặt, ghi Nợ hàng tồn kho và ghi Có tiền mặt cùng 3 triệu. Chữ Nợ ở đây không có nghĩa là đi vay.",
      ],
      bitsEn: [
        "Cash, inventory (unsold goods) and receivables (money customers owe) are assets.",
        "The owner invests 6 million VND and the bank lends 4 million. Of the 10 million in cash, 4 million is owed to the bank. Equity is what remains after deducting liabilities.",
        "Assets = liabilities + equity. Buying inventory for 3 million in cash swaps one asset for another. Assets still total 10 million.",
        "Debit and credit mean the left and right sides of an account. Debit inventory and credit cash by 3 million each. A debit need not mean borrowing.",
      ],
      extraDrills: [{
        q: "Tài sản 90 triệu, nợ phải trả 35 triệu. Nếu vay thêm 10 triệu và nhận tiền ngay, vốn chủ còn bao nhiêu?",
        qEn: "Assets are 90 million VND and liabilities 35 million. Find equity after borrowing another 10 million in cash.",
        steps: ["Tiền và nợ cùng tăng.", "Sau vay, tài sản 100 triệu và nợ 45 triệu. Vốn chủ bằng hiệu hai số."],
        stepsEn: ["Cash and liabilities both rise.", "After borrowing, assets are 100 million and liabilities 45 million. Take the difference."],
        answer: "55 triệu đồng, không đổi.",
        answerEn: "55 million VND, unchanged.",
      }],
      drill: {
        q: "Sau khi mua hàng, cửa hàng trả 1 triệu nợ gốc bằng tiền mặt. Vốn chủ còn bao nhiêu triệu đồng?",
        qEn: "After buying stock, the shop repays 1 million in principal. What is equity in millions of VND?",
        answer: "6",
        steps: ["Tiền còn 6 triệu, hàng trị giá 3 triệu, tổng tài sản 9 triệu.", "Nợ còn 3 triệu. Vốn chủ bằng 9 − 3 = 6 triệu."],
        stepsEn: ["Cash 6 plus inventory 3 gives assets of 9.", "Debt falls to 3. Equity is 9 − 3 = 6."],
      },
    },
    exam: {
      bits: [
        "Cửa hàng giao xong một đơn trị giá 5 triệu đồng. Khách trả ngay 2 triệu, hẹn trả 3 triệu. Theo kế toán dồn tích, doanh thu ghi nhận khi hoàn thành việc bán hàng ở đây là 5 triệu.",
        "Giá vốn là chi phí của hàng đã bán. Nếu lô hàng có giá vốn 3 triệu thì lãi gộp là 5 − 3 = 2 triệu. Biên lãi gộp bằng lãi gộp chia doanh thu khi doanh thu dương, ở đây là 40%.",
        "Dòng tiền thuần bằng tiền thực thu trừ tiền thực chi trong kỳ. Thu nốt 3 triệu sau này chỉ chuyển khoản phải thu thành tiền, không tạo thêm doanh thu.",
      ],
      bitsEn: [
        "The shop delivers a 5 million VND order. The buyer pays 2 million now and owes 3 million. Under accrual accounting the completed sale earns 5 million in revenue.",
        "Cost of goods sold is the cost of the items delivered. At a cost of 3 million, gross profit is 5 − 3 = 2 million. Divide by positive revenue for a gross margin of 40%.",
        "Net cash flow is cash received less cash paid during the period. Collecting the remaining 3 million converts a receivable to cash without earning revenue again.",
      ],
      extraDrills: [{
        q: "Mua hàng nhập kho 12 triệu, trả ngay 5 triệu, còn lại mua chịu. Bỏ qua thuế. Ghi Nợ và Có thế nào?",
        qEn: "Buy inventory for 12 million VND, pay 5 million now and owe the rest. Ignore taxes. Record the entry.",
        steps: ["Tách tổng giá mua thành tiền trả và khoản còn nợ.", "Hàng tăng 12, tiền giảm 5, phải trả tăng 7. Tổng hai bên đều là 12 triệu."],
        stepsEn: ["Split the cost into cash paid and the amount owed.", "Inventory rises by 12, cash falls by 5, payables rise by 7. Each side totals 12 million."],
        answer: "Nợ Hàng tồn kho 12, Có Tiền 5, Có Phải trả người bán 7 (triệu đồng).",
        answerEn: "Debit Inventory 12, credit Cash 5 and credit Accounts Payable 7 (million VND).",
      }],
      drill: {
        q: "Trong tháng chỉ thu 2 triệu từ khách và chi 3 triệu mua lô hàng trên. Dòng tiền thuần là bao nhiêu triệu đồng?",
        qEn: "The only cash movements this month are 2 million collected and 3 million paid for stock. Net cash flow in millions of VND?",
        answer: "-1",
        steps: ["Khách còn nợ 3 triệu nên chưa tính số này vào tiền thu.", "2 − 3 = −1 triệu. Lãi gộp dương nhưng tiền mặt giảm."],
        stepsEn: ["Exclude the unpaid 3 million.", "2 − 3 = −1 million. Gross profit is positive while cash falls."],
      },
    },
    adv: {
      bits: [
        "Một cửa hàng chỉ bán sổ tay. Mỗi cuốn bán 50 nghìn đồng, biến phí (chi phí tăng theo từng cuốn) là 30 nghìn. Mỗi cuốn góp 20 nghìn để bù định phí, tức chi phí cố định 3 triệu đồng mỗi tháng.",
        "Giả sử giá và biến phí mỗi cuốn giữ nguyên, không có chi phí khác. Bán q cuốn thì lợi nhuận tháng tính bằng nghìn đồng là $20q-3000$. Hòa vốn khi lợi nhuận bằng 0.",
        "Lấy định phí chia cho số dư đảm phí mỗi cuốn (giá bán trừ biến phí đơn vị). Nếu kết quả lẻ, làm tròn lên để tìm số cuốn tối thiểu không lỗ. Khi định phí dương và mỗi cuốn đóng góp không quá 0, bán thêm không thể giúp hòa vốn.",
      ],
      bitsEn: [
        "A shop sells only notebooks. In thousands of VND, price is 50 and variable cost is 30 per book. Each book contributes 20 towards fixed monthly costs of 3,000.",
        "Assume constant prices and unit costs with no other expenses. Monthly profit in thousands is $20q-3000$ for q books sold. Break-even means zero profit.",
        "Divide fixed costs by positive unit contribution (price less unit variable cost). Round up for the smallest whole quantity avoiding a loss. With positive fixed costs and nonpositive contribution, sales cannot cover costs.",
      ],
      drill: {
        q: "Cần bán ít nhất bao nhiêu cuốn trong tháng để lãi 1 triệu đồng?",
        qEn: "How many books must the shop sell this month to earn at least 1 million VND?",
        answer: "200",
        steps: ["Cần bù 3 triệu định phí và kiếm 1 triệu, tổng cộng 4.000 nghìn đồng.", "4.000 ÷ 20 = 200 cuốn. Bán 199 cuốn chỉ lãi 980 nghìn đồng."],
        stepsEn: ["Cover 3,000 in costs plus 1,000 in profit.", "4,000 ÷ 20 = 200 books. At 199 profit is only 980 thousand."],
      },
    },
  },
  "doi-song": {
    basic: {
      bits: [
        "Toán trong đời sống là dùng số, tỉ lệ và hình học để trả lời câu hỏi hằng ngày: mua gì, đo gì, chọn phương án nào.",
        "Giảm giá 20% rồi tăng 20% không trở lại giá cũ, vì $0{,}8\\cdot1{,}2=0{,}96$ nên giá mới còn 96% giá ban đầu.",
        "Một chiếc thang dài 5 m dựng cách chân tường 3 m thì đầu thang cao $\\sqrt{5^2-3^2}=4$ m, nhờ định lí Pythagore.",
      ],
      bitsEn: [
        "Everyday maths uses numbers, ratios and geometry to answer daily questions: what to buy, what to measure, which option to choose.",
        "A 20% discount followed by a 20% rise does not return to the old price, because $0.8\\cdot1.2=0.96$, so the new price is 96% of the original.",
        "A 5 m ladder standing 3 m from a wall reaches $\\sqrt{5^2-3^2}=4$ m high, by the Pythagorean theorem.",
      ],
      drill: {
        q: "Một món giá 500 nghìn đồng được giảm 20% rồi tăng lại 20%. Giá cuối là bao nhiêu?",
        answer: "480 nghìn đồng",
        steps: ["Sau khi giảm: $500\\cdot0{,}8=400$ nghìn.", "Sau khi tăng: $400\\cdot1{,}2=480$ nghìn.", "So với ban đầu, giá còn $480/500=96\\%$."],
        qEn: "An item costs 500 thousand VND, is discounted 20% and then raised 20%. What is the final price?",
        answerEn: "480 thousand VND",
        stepsEn: ["After the discount: $500\\cdot0.8=400$ thousand.", "After the rise: $400\\cdot1.2=480$ thousand.", "Compared with the start, the price is $480/500=96\\%$."],
      },
    },
    exam: {
      bits: [
        "Lãi kép $A=P(1+r)^n$ mô tả tiền gửi, lạm phát và tăng trưởng dân số; lãi đơn $A=P(1+nr)$ chỉ đúng khi lãi không được nhập vào vốn.",
        "Với lãi $8\\%$ mỗi năm, vốn gần gấp đôi sau $\\frac{\\ln 2}{\\ln 1{,}08}\\approx9$ năm, nên quy tắc nhẩm 72 chia 8 cũng cho cùng câu trả lời.",
      ],
      bitsEn: [
        "Compound interest $A=P(1+r)^n$ models savings, inflation and population growth; simple interest $A=P(1+nr)$ holds only when interest is never added to the principal.",
        "At 8% a year, savings nearly double in $\\frac{\\ln 2}{\\ln 1.08}\\approx9$ years, so the mental rule of 72 divided by 8 gives the same answer.",
      ],
      drill: {
        q: "Gửi giả định 100 triệu đồng với lãi kép 8% mỗi năm trong 9 năm, không rút hay nộp thêm. Số dư gần mốc nào?",
        answer: "khoảng 199,9 triệu đồng",
        steps: ["Dùng $A=P(1+r)^n$ với $P=100$, $r=0{,}08$, $n=9$.", "$1{,}08^9\\approx1{,}999$, nên $A\\approx199{,}9$ triệu.", "Gần gấp đôi, khớp với quy tắc $72/8=9$ năm."],
        qEn: "A hypothetical 100 million VND deposit earns 8% compound interest yearly for 9 years, with no withdrawals or deposits. Which level is the balance near?",
        answerEn: "about 199.9 million VND",
        stepsEn: ["Use $A=P(1+r)^n$ with $P=100$, $r=0.08$, $n=9$.", "$1.08^9\\approx1.999$, so $A\\approx199.9$ million.", "Nearly double, matching the rule of $72/8=9$ years."],
      },
    },
    adv: {
      bits: [
        "Logarit nén thang đo: pH, decibel và độ Richter đều dùng logarit, nên tăng 1 đơn vị nghĩa là gấp 10 lần chứ không phải cộng thêm 1.",
        "Thống kê giúp đọc dữ liệu có nhiễu: trung bình bị kéo bởi giá trị ngoại lai, trung vị thì không, nên phải xem cả hai cùng độ lệch chuẩn.",
        "Tối ưu hoá là bài toán tìm phương án tốt nhất trong giới hạn: đạo hàm cho điểm dừng, còn điều kiện biên quyết định kết quả thực tế.",
      ],
      bitsEn: [
        "Logarithms compress scales: pH, decibels and the Richter scale are all logarithmic, so one extra unit means ten times as much, not one more.",
        "Statistics reads noisy data: the mean is pulled by outliers while the median is not, so look at both together with the standard deviation.",
        "Optimisation finds the best option within limits: the derivative locates stationary points, while boundary conditions decide the real answer.",
      ],
      drill: {
        q: "Nồng độ ion $\\mathrm{H^+}$ là $10^{-4}$ mol/L. pH bằng bao nhiêu, và khi nồng độ giảm còn $10^{-5}$ thì pH tăng thêm mấy đơn vị?",
        answer: "pH 4; tăng thêm 1 đơn vị",
        steps: ["$pH=-\\log(10^{-4})=4$.", "$-\\log(10^{-5})=5$.", "Nồng độ giảm 10 lần thì pH tăng đúng 1 đơn vị."],
        qEn: "The $\\mathrm{H^+}$ concentration is $10^{-4}$ mol/L. What is the pH, and how many units does it rise when the concentration falls to $10^{-5}$?",
        answerEn: "pH 4; it rises by 1 unit",
        stepsEn: ["$pH=-\\log(10^{-4})=4$.", "$-\\log(10^{-5})=5$.", "A tenfold drop in concentration raises pH by exactly 1 unit."],
      },
    },
  },
  "may-hoc": {
    basic: {
      models: models.basic,
      bits: [
        "Đại số. Để dự đoán thời gian giao hàng, đặt $x_1$ là số kilômét và $x_2$ là số điểm dừng. Mô hình $\\hat y=3x_1+4x_2+1$ tính bằng phút. Mỗi điểm dừng thêm làm dự đoán tăng 4 phút nếu quãng đường giữ nguyên.",
        "Thống kê. Hai chuyến có sai số dự đoán $-2$ và $+2$ phút. Trung bình bằng 0 dù cả hai đều sai! Trung bình bình phương sai số (MSE) là $(4+4)/2=4$ phút², lấy căn được RMSE bằng 2 phút.",
        "Hình học. Trên hệ trục Oxy, hai trục biểu diễn quãng đường và số điểm dừng đã chuẩn hóa bằng dữ liệu huấn luyện. Với chuyến mới $P=(1,1)$, hai chuyến cũ $A=(1,2)$ và $B=(4,1)$ cách P lần lượt 1 và 3. Phương pháp một láng giềng gần nhất dùng thời gian của A để dự đoán.",
        "Học máy là dùng dữ liệu để chọn tham số cho một mô hình dự đoán; toán cung cấp cách viết mô hình, đo sai số và cập nhật tham số.",
        "Mỗi mẫu là một hàng trong ma trận dữ liệu; mô hình tuyến tính tính $\\hat y=Xw+b\\mathbf{1}$, nên dự đoán cho cả tập dữ liệu là một phép nhân ma trận.",
        "Phần tử ma trận (matrix coefficient). Với $X=\\begin{bmatrix}1&2\\\\2&1\\\\3&2\\end{bmatrix}$, mỗi hàng là một chuyến, hai cột là số km và số điểm dừng. Đọc hàng trước, cột sau: $X_{21}=2$ nghĩa là chuyến thứ hai dài 2 km. Đây là dữ liệu quan sát. Hệ số $w_1=3$ của mô hình cho biết mỗi km thêm làm dự đoán tăng 3 phút khi số điểm dừng giữ nguyên.",
        "Hiệp phương sai (covariance) cho biết hai biến thường lệch khỏi trung bình cùng chiều hay ngược chiều. Với $n>1$ cặp quan sát, hiệp phương sai mẫu là $s_{xy}=\\frac{\\sum_{i=1}^n(x_i-\\bar x)(y_i-\\bar y)}{n-1}$. Ba chuyến dài $x=(1,2,3)$ km mất $y=(10,14,18)$ phút. Trung bình là 2 km và 14 phút, nên $s_{xy}=(4+0+4)/2=4$ km·phút. Dấu dương cho thấy chuyến dài hơn thường mất nhiều thời gian hơn trong mẫu này.",
        "Tương quan (correlation). Hệ số Pearson $r=s_{xy}/(s_x s_y)$ đo chiều và độ mạnh của liên hệ tuyến tính khi cả hai độ lệch chuẩn mẫu đều dương. Ở đây $s_x=1$ km, $s_y=4$ phút nên $r=1$: ba điểm nằm trên một đường thẳng đi lên. Giá trị $-1$ ứng với đường thẳng đi xuống, còn $0$ vẫn có thể đi kèm quan hệ phi tuyến. Tương quan không chứng minh nhân quả.",
        "Sai số trung bình bình phương $L=\\frac1n\\sum(y_i-\\hat y_i)^2$ là thước đo mất mát đơn giản nhất.",
      ],
      bitsEn: [
        "Algebra. Let $x_1$ be kilometres travelled and $x_2$ the number of stops. The model $\\hat y=3x_1+4x_2+1$ predicts delivery time in minutes. At fixed distance, each extra stop adds four predicted minutes.",
        "Statistics. Prediction errors of $-2$ and $+2$ minutes average to zero even though both predictions are wrong. Mean squared error (MSE) is $(4+4)/2=4$ square minutes. Its square root (RMSE) is two minutes.",
        "Geometry. Plot distance and stop count on coordinate axes after standardising both using training data. For a new trip $P=(1,1)$, past trips $A=(1,2)$ and $B=(4,1)$ are respectively 1 and 3 units away. One-nearest-neighbour regression predicts A’s delivery time.",
        "Machine learning uses data to choose the parameters of a prediction model; maths supplies the model, the error measure and the update rule.",
        "Each sample is a row of the data matrix; a linear model computes $\\hat y=Xw+b\\mathbf{1}$, so predicting the whole data set is one matrix multiplication.",
        "Matrix coefficient (entry). In $X=\\begin{bmatrix}1&2\\\\2&1\\\\3&2\\end{bmatrix}$ each row represents one trip. The columns give kilometres and stops. Read row first, then column: $X_{21}=2$ means trip two covered 2 km. This is an observation. The model coefficient $w_1=3$ adds three predicted minutes per extra kilometre at fixed stop count.",
        "Covariance tells us whether two variables tend to deviate from their means in the same or opposite directions. For $n>1$ paired observations, sample covariance is $s_{xy}=\\frac{\\sum_{i=1}^n(x_i-\\bar x)(y_i-\\bar y)}{n-1}$. Trips of $x=(1,2,3)$ km took $y=(10,14,18)$ minutes. The means are 2 km and 14 minutes, giving $s_{xy}=(4+0+4)/2=4$ km·min. The positive sign means longer trips tended to take longer in this sample.",
        "Correlation. Pearson’s coefficient $r=s_{xy}/(s_x s_y)$ measures the strength and direction of a linear relationship when both sample standard deviations are positive. Here $s_x=1$ km and $s_y=4$ minutes, so $r=1$: the three points lie on a rising line. A falling line gives $-1$, while $0$ still allows nonlinear relationships. Correlation does not prove causation.",
        "Mean squared error $L=\\frac1n\\sum(y_i-\\hat y_i)^2$ is the simplest loss measure.",
      ],
      drill: {
        q: "Với $X=(1,2)$, $w=(3,4)$ và $b=1$, mô hình dự đoán cho chuyến này bao nhiêu phút? Nếu thực tế mất 15 phút, sai số bình phương là bao nhiêu?",
        answer: "12 phút, 9 phút²",
        steps: ["$Xw=1\\cdot3+2\\cdot4=11$.", "Cộng độ lệch: $11+1=12$.", "$(15-12)^2=9$."],
        qEn: "With $X=(1,2)$, $w=(3,4)$ and $b=1$, what does the model predict in minutes? If the trip takes 15 minutes, what is the squared error?",
        answerEn: "12 minutes, 9 minutes²",
        stepsEn: ["$Xw=1\\cdot3+2\\cdot4=11$.", "Add the bias: $11+1=12$.", "$(15-12)^2=9$."],
      },
      extraDrills: [{
        q: "Ba chuyến dài 1, 2, 3 km mất 10, 14, 18 phút. Nếu đổi cột đầu của X từ km sang mét, phần tử $X_{21}$, hiệp phương sai mẫu và hệ số Pearson thay đổi thế nào?",
        answer: "2000 m, 4000 m·phút và $r=1$.",
        steps: ["Hàng 2, cột 1 ghi quãng đường chuyến thứ hai: 2 km bằng 2000 m.", "Mỗi độ lệch quãng đường nhân 1000 nên hiệp phương sai cũng nhân 1000.", "Độ lệch chuẩn quãng đường cũng nhân 1000. Hai hệ số triệt tiêu trong $r=4000/(1000\\cdot4)=1$."],
        qEn: "Trips of 1, 2 and 3 km took 10, 14 and 18 minutes. Convert the first column of X to metres. What happens to $X_{21}$, sample covariance and Pearson’s coefficient?",
        answerEn: "2000 m, 4000 m·min and $r=1$.",
        stepsEn: ["Row 2, column 1 records trip two: 2 km equals 2000 m.", "Each distance deviation scales by 1000, so covariance does too.", "Distance standard deviation also scales by 1000. The factors cancel in $r=4000/(1000\\cdot4)=1$."],
      }],
    },
    exam: {
      models: models.exam,
      bits: [
        "Giải tích. Giữ các hệ số khác cố định. Nếu dự đoán thiếu 3 phút, tăng hệ số tự do thêm $w$ phút cho mất mát $L(w)=(w-3)^2$. Tại $w=0$, đạo hàm bằng $-6$. Với bước học $0{,}1$, ta tăng dự đoán thêm $0{,}6$ phút, giảm mất mát từ $9$ xuống $5{,}76$.",
        "Giảm gradient cập nhật $w\\leftarrow w-\\eta\\nabla L(w)$; tốc độ học $\\eta$ quá lớn có thể gây phân kỳ, quá nhỏ làm hội tụ chậm.",
        "Khi phân loại các mẫu độc lập với nhãn one-hot và xác suất dương, lấy logarit hàm hợp lý biến tích xác suất thành tổng, nên tối đa hoá log hợp lý tương đương tối thiểu hoá entropy chéo $H=-\\sum y\\log p$.",
        "Mạng nơron dùng quy tắc chuỗi để lan truyền ngược sai số, nên đạo hàm là phép tính trung tâm của toàn bộ quá trình huấn luyện.",
      ],
      bitsEn: [
        "Calculus. Keep other coefficients fixed. For a prediction three minutes short, increasing the intercept by $w$ minutes gives loss $L(w)=(w-3)^2$. At zero the derivative is $-6$. A learning rate of $0.1$ adds $0.6$ minutes and reduces loss from $9$ to $5.76$.",
        "Gradient descent updates $w\\leftarrow w-\\eta\\nabla L(w)$; too large a learning rate $\\eta$ can cause divergence, too small converges slowly.",
        "For independent observations with one-hot labels and positive class probabilities, taking logarithms turns the likelihood product into a sum, so maximising log likelihood is equivalent to minimising cross-entropy $H=-\\sum y\\log p$.",
        "Neural networks use the chain rule for backpropagation, so derivatives are the central computation of training.",
      ],
      drill: {
        q: "Với $L(w)=w^2$, $w=3$ và $\\eta=0{,}1$, một bước giảm gradient cho $w$ mới bằng bao nhiêu?",
        answer: "2,4",
        steps: ["$L'(w)=2w$, nên tại $w=3$ gradient bằng $6$.", "$w-\\eta L'=3-0{,}1\\cdot6=2{,}4$."],
        qEn: "For $L(w)=w^2$, $w=3$ and $\\eta=0.1$, what is the new $w$ after one gradient descent step?",
        answerEn: "2.4",
        stepsEn: ["$L'(w)=2w$, so at $w=3$ the gradient is $6$.", "$w-\\eta L'=3-0.1\\cdot6=2.4$."],
      },
    },
    adv: {
      models: models.adv,
      bits: [
        "Thống kê. Dùng các tuần đầu để huấn luyện, tuần tiếp theo để chọn mô hình rồi kiểm tra một lần trên tuần cuối. So sánh RMSE với cách luôn đoán thời gian trung bình của tập huấn luyện. Kiểm tra riêng giờ cao điểm vì sai số chung có thể che khuất nhóm này.",
        "Hình học và đại số. Với hai vectơ khác 0, độ tương đồng cosin đo mức cùng hướng. Trong tìm kiếm văn bản theo số lần xuất hiện của từ, $(1,2)$ và $(2,4)$ có cosin bằng 1 dù độ dài khác nhau. Vectơ toàn 0 cần xử lý riêng vì mẫu số bằng 0.",
        "Hồi quy bình phương nhỏ nhất có nghiệm $w=(X^TX)^{-1}X^Ty$ khi ma trận khả nghịch; nếu không, dùng giả nghịch đảo hoặc phương pháp lặp.",
        "SVD giữ $k$ giá trị kỳ dị lớn nhất cho xấp xỉ hạng $k$ tốt nhất, là nền của PCA và nén dữ liệu nhiều chiều.",
        "Đánh giá phải trên tập kiểm tra tách riêng và so với đường cơ sở của dữ liệu; độ chính xác cao trên tập huấn luyện chưa nói lên điều gì.",
      ],
      bitsEn: [
        "Statistics. Train on early weeks, select a model on the next week and test once on the final week. Compare RMSE against always predicting the training mean. Check rush hour separately because overall error can hide poor performance there.",
        "Geometry and algebra. Cosine similarity compares directions of nonzero vectors. In text retrieval, word counts $(1,2)$ and $(2,4)$ have cosine similarity 1 despite different lengths. A zero vector makes the denominator zero.",
        "Least squares has the solution $w=(X^TX)^{-1}X^Ty$ when the matrix is invertible; otherwise use the pseudoinverse or an iterative method.",
        "SVD keeps the $k$ largest singular values for the best rank-$k$ approximation, the basis of PCA and of compressing high-dimensional data.",
        "Evaluate on a separate test set and compare with the data's baseline; high training accuracy alone proves nothing.",
      ],
      drill: {
        q: "Dữ liệu có $100$ mẫu và $5$ đặc trưng. Với $P=(1,1)$, so sánh khoảng cách đến $A=(2,3)$ và $B=(4,1)$. Ma trận $X^TX$ có cỡ bao nhiêu?",
        answer: "$PA=\\sqrt5<PB=3$, $5\\times5$",
        steps: ["$PA=\\sqrt{1^2+2^2}=\\sqrt5$, $PB=\\sqrt{3^2+0^2}=3$.", "$X$ có cỡ $100\\times5$.", "$X^T$ có cỡ $5\\times100$, nên $X^TX$ có cỡ $5\\times5$."],
        qEn: "The data matrix has 100 samples and 5 features. For $P=(1,1)$, compare distances to $A=(2,3)$ and $B=(4,1)$. What size is $X^TX$?",
        answerEn: "$PA=\\sqrt5<PB=3$, $5\\times5$",
        stepsEn: ["$PA=\\sqrt{1^2+2^2}=\\sqrt5$, $PB=\\sqrt{3^2+0^2}=3$.", "$X$ is $100\\times5$.", "$X^T$ is $5\\times100$, so $X^TX$ is $5\\times5$."],
      },
    },
  },
};
