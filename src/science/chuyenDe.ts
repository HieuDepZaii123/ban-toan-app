/**
 * Chuyên đề mở rộng cho các môn ứng dụng: mỗi chuyên đề giải thích một khái niệm bằng toán,
 * có ví dụ tính tay, ứng dụng thực tế, kỹ năng rèn được và bài luyện có đáp số kiểm bằng SymPy.
 * Số liệu là ví dụ minh họa để học cách tính, không phải lời khuyên tài chính.
 */
import type { ScienceId } from "./catalog.ts";
import { keToan } from "./chuyenDeKeToan.ts";
import { cauTrucVon } from "./chuyenDeVon.ts";
import { baoMat } from "./chuyenDeBaoMat.ts";
import { vatLy } from "./chuyenDeVatLy.ts";
import { hoa } from "./chuyenDeHoa.ts";
import { sinh } from "./chuyenDeSinh.ts";
import { vatLy12 } from "./chuyenDeLy12.ts";
import { hoa12 } from "./chuyenDeHoa12.ts";
import { sinh12 } from "./chuyenDeSinh12.ts";
import { kinhTe } from "./chuyenDeKinhTe.ts";
import { fake } from "./chuyenDeFake.ts";

const R = String.raw;

type Pair = [vi: string, en: string];
export type ChuyenDeDrill = {
  q: string; qEn: string;
  answer: string; answerEn: string;
  steps: string[]; stepsEn: string[];
  checks: { expr: string; expect: string }[];
};
export type ChuyenDe = {
  id: string;
  area: ScienceId;
  title: Pair;
  /** Các đoạn giải thích, mỗi đoạn một ý; tiếng Việt và tiếng Anh cùng số đoạn. */
  giaiThich: { vi: string[]; en: string[] };
  ungDung: Pair;
  kyNang: Pair;
  /** Hình hoặc phòng thử đi kèm, vẽ trong ScienceChuyenDe. */
  lab?: "portfolio" | "ledger" | "rsa" | "caesar" | "pendulum" | "hardy" | "decay" | "selection";
  /** Góc nhìn phản biện khi chuyên đề kể lại quan điểm của một tác giả; hai thứ tiếng cùng số đoạn. */
  phanBien?: { vi: string[]; en: string[] };
  /** Nguồn đã dùng, mỗi nguồn một nhãn và một địa chỉ https. */
  nguon?: { label: string; url: string }[];
  luyen: ChuyenDeDrill[];
};

export const chuyenDe: ChuyenDe[] = [
  {
    "id": "web-generative-ai",
    "area": "lap-trinh-web",
    "title": [
      "AI tạo sinh cho web: từ mạng nơ-ron đến chi phí mỗi câu trả lời",
      "Generative AI for the web: from neural networks to cost per reply"
    ],
    "giaiThich": {
      "vi": [
        "AI tạo sinh học các mẫu trong dữ liệu để tạo văn bản, ảnh hoặc âm thanh mới. Với tin nhắn “Còn bánh chanh không?”, bộ phân loại gắn nhãn “hỏi tồn kho”, còn mô hình tạo sinh có thể soạn cả câu trả lời.",
        "Mô hình ngôn ngữ chia câu thành token, có thể là một phần của từ hoặc dấu câu. Mỗi token được biểu diễn bằng một dãy số. Trong Transformer, cơ chế chú ý kết hợp thông tin từ các vị trí trong ngữ cảnh, chẳng hạn để liên hệ “loại đó” với “bánh chanh”.",
        "Một nơ-ron nhân từng đầu vào với trọng số tương ứng, cộng lại rồi cộng độ lệch. Hàm ReLU giữ phần dương và đưa số âm về 0. Ví dụ, với đầu vào 3 và 1, ta có max(0, 2×3 − 1 − 2) = 3. Nhiều lớp như vậy kết hợp được các đặc trưng phức tạp.",
        "Khi huấn luyện dự đoán token tiếp theo, mô hình bị phạt nhiều nếu gán xác suất thấp cho token thật. Lan truyền ngược tính đạo hàm của hàm mất mát theo các trọng số để bộ tối ưu điều chỉnh chúng. Khi trả lời, mô hình thường giữ nguyên trọng số, chọn một token theo phân bố dự đoán, nối vào câu rồi lặp lại đến khi gặp tín hiệu dừng hoặc hết hạn mức.",
        "Chi phí mỗi token bằng giá một triệu token chia cho một triệu. Tính riêng đầu vào (kể cả lịch sử gửi lại) và đầu ra rồi cộng tiền. Dùng số token tính phí của dịch vụ vì cùng một câu có thể được chia khác nhau. Các giá dưới đây là giả định, bỏ qua phí khác và giảm giá.",
        "Đo riêng thời gian đến token đầu tiên và tốc độ sinh sau đó. Nếu token đầu đến sau 2 giây, 100 token tiếp theo ở tốc độ 25 token/giây cần thêm 4 giây. Người đọc chờ tổng cộng 6 giây cho 101 token.",
        "AI cục bộ chạy mô hình ngay trên máy. Với 4 tỉ tham số lưu ở 4 bit mỗi tham số, riêng trọng số chiếm khoảng 2 GB, chưa kể dữ liệu phụ, bộ nhớ đệm ngữ cảnh và phần mềm. Trước khi chọn máy hay API, thử cùng bộ câu hỏi, so độ đúng, tốc độ và tiền điện. Kiểm tra cả nơi gửi nhật ký nếu cần giữ kín dữ liệu."
      ],
      "en": [
        "Generative AI learns patterns in data to produce new text, images or audio. Given “Any lemon cakes left?”, a classifier might label it as a stock query. A generative model can draft the reply.",
        "A language model splits text into tokens, which can be word fragments or punctuation. Each becomes a vector of numbers. In a Transformer, attention combines information across positions in context, for instance linking “that kind” to “lemon cake”.",
        "A neuron weights and sums its inputs, then adds a bias. ReLU keeps positive values and clips negative ones to zero. For inputs 3 and 1, one example is max(0, 2×3 − 1 − 2) = 3. Stacking layers lets the network combine more complex features.",
        "During next-token training, assigning low probability to the actual token incurs a large loss. Backpropagation computes loss gradients so an optimizer can adjust weights. When answering, weights usually stay fixed. The model selects a token from its predicted distribution, appends it and repeats until a stop signal or length limit.",
        "Cost per token is the price per million divided by one million. Bill input (including resubmitted history) and output separately, then add. Use the service’s billed counts because tokenization varies. Prices below are illustrative and exclude other fees and discounts.",
        "Measure time to first token separately from subsequent generation speed. If the first token takes 2 seconds and the next 100 arrive at 25 tokens per second, that adds 4 seconds. The reader waits 6 seconds for 101 tokens.",
        "Local AI runs the model on your device. At 4 bits each, 4 billion weights alone take about 2 GB, before metadata, context cache and software. Compare local inference and a hosted API on the same questions for accuracy, speed and electricity costs. Check where logs go for sensitive data."
      ]
    },
    "ungDung": [
      "Tra kho trước khi soạn câu trả lời. Nếu truy vấn lỗi, báo chưa xác nhận được thay vì đoán số bánh.",
      "Look up stock before drafting. If the lookup fails, say stock is unconfirmed instead of guessing."
    ],
    "kyNang": [
      "Ước tính chi phí và thời gian chờ cho mỗi lượt hỏi.",
      "Estimate cost and waiting time per request."
    ],
    "nguon": [
      {
        "label": "Google ML Crash Course",
        "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers"
      },
      {
        "label": "OpenAI",
        "url": "https://openai.com/api/pricing/"
      },
      {
        "label": "llama.cpp",
        "url": "https://github.com/ggml-org/llama.cpp"
      }
    ],
    "luyen": [
      {
        "q": "Một lượt dùng 800 token vào và 200 token ra. Giá mỗi triệu lần lượt là 2 và 8 USD. 1.000 lượt giống nhau tốn bao nhiêu?",
        "qEn": "One request uses 800 input and 200 output tokens at 2 and 8 USD per million respectively. What do 1,000 identical requests cost?",
        "steps": [
          "Tính riêng hai phần cho một lượt.",
          "Mỗi phần tốn 1.600 phần triệu USD. Tổng là 0,0032 USD mỗi lượt, rồi nhân 1.000."
        ],
        "stepsEn": [
          "Price each part of one request separately.",
          "Each part costs 1,600 millionths of a dollar. Multiply the combined 0.0032 USD by 1,000."
        ],
        "answer": "Tổng chi phí là 3,20 USD.",
        "answerEn": "The bill is 3.20 USD.",
        "checks": [
          {
            "expr": "1000*(800*2+200*8)/1000000",
            "expect": "Rational(16,5)"
          }
        ]
      },
      {
        "q": "Máy chạy cục bộ trả token đầu sau 1 giây. Muốn xong 121 token trong tối đa 5 giây, cần tốc độ trung bình tối thiểu nào sau token đầu?",
        "qEn": "A local model takes 1 second for the first token. To finish 121 tokens within 5 seconds, what minimum average speed is needed after that first token?",
        "steps": [
          "Trừ thời gian đã chờ và token đã nhận.",
          "Còn 120 token trong 4 giây. Chia 120 cho 4."
        ],
        "stepsEn": [
          "Subtract elapsed time and the token already received.",
          "Divide the remaining 120 tokens by the 4 seconds left."
        ],
        "answer": "30 token/giây.",
        "answerEn": "30 tokens per second.",
        "checks": [
          {
            "expr": "(121-1)/(5-1)",
            "expect": "30"
          }
        ]
      }
    ]
  },
  {
    id: "ytm",
    area: "dinh-gia",
    title: ["Lợi suất đến hạn (YTM) bằng hàm số mũ", "Yield to maturity with exponential functions"],
    giaiThich: {
      vi: [
        R`Trái phiếu là một chuỗi khoản tiền hẹn trước: tiền lãi định kỳ (coupon) và mệnh giá trả lúc đáo hạn. Lợi suất đến hạn (YTM) là lãi suất $y$ mỗi năm làm tổng giá trị hiện tại của mọi khoản đó đúng bằng giá đang mua.`,
        R`Với trái phiếu không trả lãi, chỉ có một khoản $F$ sau $T$ năm. Giá $P=\frac{F}{(1+y)^T}$ là một hàm mũ theo $T$, nên $y=\left(\frac FP\right)^{1/T}-1$. Nếu tính lãi kép liên tục thì $P=Fe^{-yT}$ và $y=\frac1T\ln\frac FP$.`,
        R`Với trái phiếu có coupon $C$ mỗi năm, $P=\sum_{t=1}^{T}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^T}$. Vế phải giảm khi $y$ tăng, nên phương trình có đúng một nghiệm dương và ta tìm nó bằng cách thử dần hoặc chia đôi khoảng.`,
        R`Giá và lợi suất đi ngược chiều nhau: mua rẻ hơn mệnh giá thì YTM cao hơn lãi coupon, mua đắt hơn mệnh giá thì YTM thấp hơn.`,
      ],
      en: [
        R`A bond is a promised stream of payments: periodic coupons and the face value at maturity. Yield to maturity (YTM) is the annual rate $y$ that makes the present value of all those payments equal to the price paid.`,
        R`A zero-coupon bond pays a single amount $F$ after $T$ years. Its price $P=\frac{F}{(1+y)^T}$ is exponential in $T$, so $y=\left(\frac FP\right)^{1/T}-1$. With continuous compounding $P=Fe^{-yT}$ and $y=\frac1T\ln\frac FP$.`,
        R`With an annual coupon $C$, $P=\sum_{t=1}^{T}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^T}$. The right side falls as $y$ rises, so there is exactly one positive solution, found by trial or bisection.`,
        R`Price and yield move in opposite directions: buying below face value gives a YTM above the coupon rate, buying above face value gives a lower YTM.`,
      ],
    },
    ungDung: [
      "So sánh trái phiếu có kỳ hạn và lãi coupon khác nhau trên cùng một thước đo, đọc bảng lợi suất trên báo tài chính và hiểu vì sao giá trái phiếu đang nắm giảm khi lãi suất thị trường tăng.",
      "Compare bonds with different maturities and coupons on one scale, read yield tables in financial news and see why a bond you hold loses value when market rates rise.",
    ],
    kyNang: [
      "Lập phương trình từ dòng tiền, giải phương trình mũ bằng logarit và tìm nghiệm gần đúng của phương trình đơn điệu.",
      "Set up an equation from cash flows, solve exponential equations with logarithms and approximate the root of a monotone equation.",
    ],
    luyen: [
      {
        q: "Trái phiếu không trả lãi, mệnh giá 100 triệu đồng, đáo hạn sau 2 năm, giá hôm nay 90 triệu đồng. Tính YTM theo lãi kép năm và theo lãi kép liên tục.",
        qEn: "A zero-coupon bond with face value 100 million VND matures in 2 years and costs 90 million VND today. Find its YTM with annual and with continuous compounding.",
        answer: R`Khoảng $5{,}41\%$ mỗi năm theo lãi kép năm và $5{,}27\%$ mỗi năm theo lãi kép liên tục.`,
        answerEn: R`About $5.41\%$ a year with annual compounding and $5.27\%$ with continuous compounding.`,
        steps: [
          R`Viết phương trình giá: $90=\frac{100}{(1+y)^2}$.`,
          R`Suy ra $(1+y)^2=\frac{10}{9}$, nên $y=\sqrt{10/9}-1\approx0{,}0541$.`,
          R`Lãi kép liên tục: $90=100e^{-2y}$, lấy logarit được $y=\frac12\ln\frac{10}{9}\approx0{,}0527$.`,
        ],
        stepsEn: [
          R`Write the price equation $90=\frac{100}{(1+y)^2}$.`,
          R`Then $(1+y)^2=\frac{10}{9}$, so $y=\sqrt{10/9}-1\approx0.0541$.`,
          R`Continuous compounding: $90=100e^{-2y}$, so $y=\frac12\ln\frac{10}{9}\approx0.0527$.`,
        ],
        checks: [
          { expr: "floor(10000*(sqrt(Rational(10,9))-1)+Rational(1,2))", expect: "541" },
          { expr: "floor(10000*log(Rational(10,9))/2+Rational(1,2))", expect: "527" },
        ],
      },
      {
        q: "Trái phiếu mệnh giá 100, lãi coupon 8 mỗi năm, còn 3 năm, đang bán giá 95,03. Kiểm tra rằng YTM khoảng 10% và giải thích vì sao YTM lớn hơn lãi coupon 8%.",
        qEn: "A bond with face value 100 pays a coupon of 8 a year, has 3 years left and trades at 95.03. Check that its YTM is about 10% and explain why the YTM exceeds the 8% coupon rate.",
        answer: R`Với $y=10\%$, tổng giá trị hiện tại là $95{,}03$, khớp với giá. YTM lớn hơn $8\%$ vì trái phiếu được mua dưới mệnh giá.`,
        answerEn: R`At $y=10\%$ the present value is $95.03$, matching the price. The YTM exceeds $8\%$ because the bond is bought below face value.`,
        steps: [
          R`Chiết khấu từng khoản với $y=0{,}1$: $\frac{8}{1{,}1}+\frac{8}{1{,}1^2}+\frac{108}{1{,}1^3}$.`,
          R`Ba số hạng xấp xỉ $7{,}27$, $6{,}61$ và $81{,}14$, cộng lại được $95{,}03$.`,
          R`Người mua nhận thêm $100-95{,}03$ lúc đáo hạn ngoài tiền coupon, nên lợi suất thực nhận cao hơn $8\%$.`,
        ],
        stepsEn: [
          R`Discount each payment at $y=0.1$: $\frac{8}{1.1}+\frac{8}{1.1^2}+\frac{108}{1.1^3}$.`,
          R`The terms are about $7.27$, $6.61$ and $81.14$, summing to $95.03$.`,
          R`The buyer also gains $100-95.03$ at maturity on top of the coupons, so the yield is above $8\%$.`,
        ],
        checks: [
          { expr: "floor(100*(8/Rational(11,10)+8/Rational(11,10)**2+108/Rational(11,10)**3)+Rational(1,2))", expect: "9503" },
        ],
      },
    ],
  },
  {
    id: "npv-irr",
    area: "dinh-gia",
    title: ["NPV và IRR: ý nghĩa và khi nào dùng", "NPV and IRR: meaning and when to use each"],
    giaiThich: {
      vi: [
        R`NPV (giá trị hiện tại ròng) đo một dự án làm giàu thêm bao nhiêu tiền tính theo giá trị hôm nay: $\mathrm{NPV}=-C_0+\sum_{t=1}^{n}\frac{CF_t}{(1+r)^t}$ với $r$ là chi phí vốn. NPV dương nghĩa là dự án trả nhiều hơn mức mà vốn đó đòi hỏi.`,
        R`IRR (suất sinh lời nội bộ) là lãi suất làm $\mathrm{NPV}=0$. Nó trả lời câu hỏi khác: dự án tự sinh lời bao nhiêu phần trăm mỗi năm. Dự án đáng làm khi IRR lớn hơn chi phí vốn.`,
        R`Khi xét một dự án độc lập có dòng tiền đổi dấu một lần, hai tiêu chí cho cùng kết luận. Khi phải chọn một trong nhiều dự án khác quy mô hoặc khác thời hạn, hãy chọn theo NPV, vì IRR là tỉ lệ phần trăm và không cho biết lượng tiền tạo ra.`,
        R`IRR tiện để nói chuyện nhanh và so sánh với lãi vay. Nhưng dòng tiền đổi dấu nhiều lần có thể có nhiều IRR hoặc không có IRR, còn NPV luôn tính được khi đã chọn $r$.`,
      ],
      en: [
        R`NPV (net present value) measures how much richer a project makes you in today's money: $\mathrm{NPV}=-C_0+\sum_{t=1}^{n}\frac{CF_t}{(1+r)^t}$ where $r$ is the cost of capital. A positive NPV means the project pays more than that capital requires.`,
        R`IRR (internal rate of return) is the rate that makes $\mathrm{NPV}=0$. It answers a different question: what percentage a year the project itself earns. A project is worth doing when its IRR exceeds the cost of capital.`,
        R`For a single independent project whose cash flows change sign once, the two criteria agree. When choosing one of several projects of different size or length, choose by NPV, because IRR is a percentage and says nothing about how much money is created.`,
        R`IRR is handy for quick talk and for comparing with a loan rate. But cash flows that change sign several times can have several IRRs or none, while NPV can always be computed once $r$ is chosen.`,
      ],
    },
    ungDung: [
      "Quyết định có nên mở thêm chi nhánh, mua máy mới hay thuê ngoài, so sánh hai phương án đầu tư loại trừ nhau và đọc các báo cáo thẩm định dự án.",
      "Decide whether to open a branch, buy a machine or outsource, compare mutually exclusive investments and read project appraisal reports.",
    ],
    kyNang: [
      "Chiết khấu dòng tiền, giải phương trình bậc hai sau khi đặt ẩn phụ $x=1+r$ và chọn tiêu chí phù hợp với câu hỏi.",
      "Discount cash flows, solve a quadratic after substituting $x=1+r$ and match the criterion to the question.",
    ],
    luyen: [
      {
        q: "Chi phí vốn 10% mỗi năm. Dự án A bỏ 100 triệu đồng, sau 1 năm thu 130 triệu đồng. Dự án B bỏ 500 triệu đồng, sau 1 năm thu 600 triệu đồng. Chỉ được chọn một dự án. Tính IRR, NPV của mỗi dự án và cho biết nên chọn dự án nào.",
        qEn: "The cost of capital is 10% a year. Project A costs 100 million VND and returns 130 million after one year. Project B costs 500 million and returns 600 million after one year. Only one can be chosen. Find each IRR and NPV and say which to choose.",
        answer: R`IRR của A là $30\%$, của B là $20\%$; NPV của A khoảng $18{,}18$ triệu, của B khoảng $45{,}45$ triệu. Nên chọn B vì NPV lớn hơn.`,
        answerEn: R`A has IRR $30\%$ and B has $20\%$; A's NPV is about $18.18$ million and B's about $45.45$ million. Choose B because its NPV is larger.`,
        steps: [
          R`IRR một kỳ: $\frac{130}{100}-1=30\%$ và $\frac{600}{500}-1=20\%$.`,
          R`NPV: $-100+\frac{130}{1{,}1}\approx18{,}18$ và $-500+\frac{600}{1{,}1}\approx45{,}45$ triệu đồng.`,
          R`Hai dự án loại trừ nhau và khác quy mô, nên chọn theo lượng giá trị tạo thêm, tức NPV.`,
        ],
        stepsEn: [
          R`One-period IRR: $\frac{130}{100}-1=30\%$ and $\frac{600}{500}-1=20\%$.`,
          R`NPV: $-100+\frac{130}{1.1}\approx18.18$ and $-500+\frac{600}{1.1}\approx45.45$ million VND.`,
          R`The projects exclude each other and differ in size, so choose by the value created, that is NPV.`,
        ],
        checks: [
          { expr: "floor(100*(-100+130/Rational(11,10))+Rational(1,2))", expect: "1818" },
          { expr: "floor(100*(-500+600/Rational(11,10))+Rational(1,2))", expect: "4545" },
        ],
      },
      {
        q: "Một dự án bỏ 100 triệu đồng và thu 60 triệu đồng vào cuối mỗi năm trong 2 năm. Tìm IRR.",
        qEn: "A project costs 100 million VND and returns 60 million at the end of each of two years. Find its IRR.",
        answer: R`IRR bằng $\frac{\sqrt{69}-7}{10}\approx13{,}07\%$.`,
        answerEn: R`IRR $=\frac{\sqrt{69}-7}{10}\approx13.07\%$.`,
        steps: [
          R`Đặt $x=1+r$, phương trình $\frac{60}{x}+\frac{60}{x^2}=100$ thành $100x^2-60x-60=0$, tức $5x^2-3x-3=0$.`,
          R`Nghiệm dương là $x=\frac{3+\sqrt{69}}{10}$.`,
          R`Vậy $r=x-1=\frac{\sqrt{69}-7}{10}\approx0{,}1307$.`,
        ],
        stepsEn: [
          R`Put $x=1+r$; then $\frac{60}{x}+\frac{60}{x^2}=100$ becomes $100x^2-60x-60=0$, that is $5x^2-3x-3=0$.`,
          R`The positive root is $x=\frac{3+\sqrt{69}}{10}$.`,
          R`So $r=x-1=\frac{\sqrt{69}-7}{10}\approx0.1307$.`,
        ],
        checks: [
          { expr: "simplify(60/x+60/x**2-100).subs(x,(3+sqrt(69))/10)", expect: "0" },
          { expr: "floor(10000*(sqrt(69)-7)/10+Rational(1,2))", expect: "1307" },
        ],
      },
    ],
  },
  {
    id: "lai-suat-ytm",
    area: "tai-chinh",
    title: ["Lãi suất ngân hàng trung ương tác động lên YTM", "How central bank rates affect bond yields"],
    giaiThich: {
      vi: [
        R`Ngân hàng trung ương đặt lãi suất điều hành cho các khoản vay ngắn hạn giữa các ngân hàng. Khi lãi suất này tăng, tiền gửi và cho vay ngắn hạn trả lãi cao hơn, nên nhà đầu tư chỉ chịu giữ trái phiếu nếu trái phiếu cũng cho lợi suất cao hơn.`,
        R`Trái phiếu đã phát hành có coupon cố định, nên cách duy nhất để lợi suất của nó tăng lên là giá của nó giảm xuống. Vì thế lãi suất điều hành tăng thường kéo YTM tăng và giá trái phiếu giảm; lãi suất giảm thì ngược lại.`,
        R`Mức thay đổi giá được ước lượng bằng thời lượng điều chỉnh $D_{\text{mod}}$: $\frac{\Delta P}{P}\approx-D_{\text{mod}}\,\Delta y$. Trái phiếu càng dài hạn thì càng nhạy với lãi suất. Với trái phiếu không trả lãi kỳ hạn $T$, $D_{\text{mod}}=\frac{T}{1+y}$.`,
        R`Kỳ vọng cũng quan trọng: thị trường thường điều chỉnh lợi suất dài hạn ngay khi dự đoán ngân hàng trung ương sẽ đổi lãi suất, và lạm phát kỳ vọng cao làm người cho vay đòi lợi suất cao hơn.`,
      ],
      en: [
        R`A central bank sets a policy rate for short-term lending between banks. When it rises, short-term deposits and loans pay more, so investors only hold bonds if bonds also yield more.`,
        R`An existing bond has a fixed coupon, so its yield can only rise if its price falls. A higher policy rate therefore usually pushes YTM up and bond prices down; a lower rate does the opposite.`,
        R`The size of the price change is estimated with modified duration $D_{\text{mod}}$: $\frac{\Delta P}{P}\approx-D_{\text{mod}}\,\Delta y$. Longer bonds are more sensitive. For a zero-coupon bond with maturity $T$, $D_{\text{mod}}=\frac{T}{1+y}$.`,
        R`Expectations matter too: markets often move long-term yields as soon as they expect the central bank to change rates, and higher expected inflation makes lenders demand higher yields.`,
      ],
    },
    ungDung: [
      "Đọc tin ngân hàng trung ương tăng hay giảm lãi suất và đoán chiều biến động của giá trái phiếu, của lãi suất vay mua nhà và của tiền gửi tiết kiệm.",
      "Read news of a central bank rate move and predict the direction of bond prices, mortgage rates and savings rates.",
    ],
    kyNang: [
      "Dùng đạo hàm để xấp xỉ thay đổi nhỏ, so sánh xấp xỉ với giá trị đúng và suy luận nhân quả trong kinh tế.",
      "Use a derivative to approximate a small change, compare the approximation with the exact value and reason about cause and effect in economics.",
    ],
    luyen: [
      {
        q: "Trái phiếu không trả lãi mệnh giá 100, kỳ hạn 10 năm. Lợi suất thị trường tăng từ 5% lên 6% sau khi lãi suất điều hành tăng. Giá thay đổi bao nhiêu phần trăm? So sánh với ước lượng bằng thời lượng điều chỉnh.",
        qEn: "A 10-year zero-coupon bond has face value 100. After a policy rate rise its market yield goes from 5% to 6%. By what percentage does its price change? Compare with the modified-duration estimate.",
        answer: R`Giá giảm từ khoảng $61{,}39$ xuống $55{,}84$, tức giảm khoảng $9{,}04\%$. Ước lượng thời lượng cho giảm khoảng $9{,}52\%$.`,
        answerEn: R`The price falls from about $61.39$ to $55.84$, about $9.04\%$. The duration estimate gives about $9.52\%$.`,
        steps: [
          R`Giá cũ $\frac{100}{1{,}05^{10}}\approx61{,}39$, giá mới $\frac{100}{1{,}06^{10}}\approx55{,}84$.`,
          R`Tỉ lệ thay đổi $\frac{55{,}84}{61{,}39}-1\approx-9{,}04\%$.`,
          R`Thời lượng điều chỉnh $\frac{10}{1{,}05}\approx9{,}52$, nhân với $\Delta y=1\%$ cho ước lượng $-9{,}52\%$; sai khác nhỏ vì đường giá theo lợi suất cong.`,
        ],
        stepsEn: [
          R`Old price $\frac{100}{1.05^{10}}\approx61.39$, new price $\frac{100}{1.06^{10}}\approx55.84$.`,
          R`Change $\frac{55.84}{61.39}-1\approx-9.04\%$.`,
          R`Modified duration $\frac{10}{1.05}\approx9.52$; times $\Delta y=1\%$ gives $-9.52\%$. The small gap comes from the curvature of price against yield.`,
        ],
        checks: [
          { expr: "floor(100*100/Rational(105,100)**10+Rational(1,2))", expect: "6139" },
          { expr: "floor(100*100/Rational(106,100)**10+Rational(1,2))", expect: "5584" },
          { expr: "floor(10000*(1-(Rational(105,100)/Rational(106,100))**10)+Rational(1,2))", expect: "904" },
          { expr: "floor(100*10/Rational(105,100)+Rational(1,2))", expect: "952" },
        ],
      },
    ],
  },
  {
    id: "tai-chinh-ca-nhan",
    area: "tai-chinh",
    title: ["Quản lý tài chính cá nhân bằng toán", "Managing personal finances with maths"],
    giaiThich: {
      vi: [
        R`Ngân sách bắt đầu từ một phép trừ: thu nhập trừ các khoản chi cố định và chi linh hoạt, phần còn lại để tiết kiệm. Một cách chia hay được dùng làm điểm xuất phát là 50% cho nhu cầu thiết yếu, 30% cho mong muốn và 20% để tiết kiệm; mỗi người điều chỉnh theo hoàn cảnh của mình.`,
        R`Quỹ dự phòng nên đủ trang trải vài tháng chi tiêu thiết yếu, gửi ở nơi rút được nhanh, để một khoản bất ngờ không buộc phải vay lãi cao.`,
        R`Gửi đều $P$ mỗi kỳ với lãi $i$ mỗi kỳ trong $n$ kỳ (cuối kỳ) thì sau cùng có $FV=P\,\frac{(1+i)^n-1}{i}$. Đây là tổng của một cấp số nhân, và phần lãi chồng lãi lớn dần theo thời gian.`,
        R`Vay $L$ trả góp đều trong $n$ kỳ với lãi $i$ mỗi kỳ thì mỗi kỳ trả $A=\frac{L\,i}{1-(1+i)^{-n}}$. Tổng tiền lãi là $nA-L$, nên so sánh các khoản vay bằng tổng tiền phải trả chứ không chỉ bằng số tiền mỗi tháng.`,
        R`Lạm phát $\pi$ làm tiền mất sức mua. Lãi suất thực xấp xỉ $\frac{1+r}{1+\pi}-1$; nếu lãi suất danh nghĩa thấp hơn lạm phát thì tiền gửi thực ra đang mất giá trị.`,
      ],
      en: [
        R`A budget starts with a subtraction: income minus fixed and flexible spending leaves the amount to save. A common starting split is 50% for needs, 30% for wants and 20% for saving; everyone adjusts it to their own situation.`,
        R`An emergency fund should cover a few months of essential spending and sit somewhere it can be withdrawn quickly, so a surprise bill does not force a high-interest loan.`,
        R`Saving $P$ each period at rate $i$ per period for $n$ periods (end of period) gives $FV=P\,\frac{(1+i)^n-1}{i}$. This is a geometric series sum, and interest on interest grows over time.`,
        R`Borrowing $L$ repaid in $n$ equal instalments at rate $i$ per period costs $A=\frac{L\,i}{1-(1+i)^{-n}}$ each period. Total interest is $nA-L$, so compare loans by the total repaid, not just the monthly amount.`,
        R`Inflation $\pi$ erodes purchasing power. The real rate is about $\frac{1+r}{1+\pi}-1$; if the nominal rate is below inflation, savings are actually losing value.`,
      ],
    },
    ungDung: [
      "Lập ngân sách tháng, tính thời gian để đạt một khoản tiết kiệm, so sánh các gói trả góp khi mua xe hay điện thoại và kiểm tra lãi tiết kiệm có thắng lạm phát hay không.",
      "Build a monthly budget, work out how long a savings goal takes, compare instalment plans for a motorbike or phone and check whether savings beat inflation.",
    ],
    kyNang: [
      "Dùng tổng cấp số nhân, lũy thừa và tỉ lệ phần trăm để ra quyết định, và tách tiền gốc khỏi tiền lãi.",
      "Use geometric series, powers and percentages to make decisions, and separate principal from interest.",
    ],
    luyen: [
      {
        q: "Mỗi cuối tháng gửi 2 triệu đồng với lãi 0,5% mỗi tháng trong 36 tháng. Cuối cùng có bao nhiêu tiền và bao nhiêu trong đó là tiền lãi?",
        qEn: "Save 2 million VND at the end of each month at 0.5% a month for 36 months. How much is there at the end, and how much of it is interest?",
        answer: R`Khoảng $78{,}67$ triệu đồng, trong đó khoảng $6{,}67$ triệu đồng là tiền lãi.`,
        answerEn: R`About $78.67$ million VND, of which about $6.67$ million is interest.`,
        steps: [
          R`Áp dụng $FV=2\cdot\frac{1{,}005^{36}-1}{0{,}005}\approx78{,}67$ triệu đồng.`,
          R`Tiền gốc đã gửi là $36\cdot2=72$ triệu đồng.`,
          R`Tiền lãi là $78{,}67-72\approx6{,}67$ triệu đồng.`,
        ],
        stepsEn: [
          R`Apply $FV=2\cdot\frac{1.005^{36}-1}{0.005}\approx78.67$ million VND.`,
          R`The deposits total $36\cdot2=72$ million VND.`,
          R`Interest is $78.67-72\approx6.67$ million VND.`,
        ],
        checks: [
          { expr: "floor(100*2*(Rational(201,200)**36-1)/Rational(1,200)+Rational(1,2))", expect: "7867" },
        ],
      },
      {
        q: "Vay 100 triệu đồng, lãi 1% mỗi tháng, trả góp đều trong 12 tháng. Mỗi tháng trả bao nhiêu và tổng tiền lãi là bao nhiêu?",
        qEn: "Borrow 100 million VND at 1% a month, repaid in 12 equal monthly instalments. What is each instalment and the total interest?",
        answer: R`Mỗi tháng khoảng $8{,}88$ triệu đồng, tổng tiền lãi khoảng $6{,}62$ triệu đồng.`,
        answerEn: R`About $8.88$ million VND a month, with total interest of about $6.62$ million.`,
        steps: [
          R`Áp dụng $A=\frac{100\cdot0{,}01}{1-1{,}01^{-12}}\approx8{,}885$ triệu đồng.`,
          R`Tổng phải trả $12A\approx106{,}62$ triệu đồng.`,
          R`Tổng tiền lãi $106{,}62-100\approx6{,}62$ triệu đồng.`,
        ],
        stepsEn: [
          R`Apply $A=\frac{100\cdot0.01}{1-1.01^{-12}}\approx8.885$ million VND.`,
          R`Total repaid $12A\approx106.62$ million VND.`,
          R`Total interest $106.62-100\approx6.62$ million VND.`,
        ],
        checks: [
          { expr: "floor(100*1/(1-Rational(101,100)**-12)+Rational(1,2))", expect: "888" },
          { expr: "floor(100*(12/(1-Rational(101,100)**-12)-100)+Rational(1,2))", expect: "662" },
        ],
      },
      {
        q: "Tiền gửi trả lãi 8% mỗi năm, lạm phát 4% mỗi năm. Lãi suất thực khoảng bao nhiêu?",
        qEn: "A deposit pays 8% a year and inflation is 4% a year. What is the real rate?",
        answer: R`Khoảng $3{,}85\%$ mỗi năm.`,
        answerEn: R`About $3.85\%$ a year.`,
        steps: [
          R`Sau một năm, một đồng thành $1{,}08$ đồng, nhưng giá cả tăng gấp $1{,}04$ lần.`,
          R`Sức mua tăng gấp $\frac{1{,}08}{1{,}04}\approx1{,}0385$ lần, tức lãi thực khoảng $3{,}85\%$.`,
        ],
        stepsEn: [
          R`After a year one unit grows to $1.08$, but prices rise by a factor $1.04$.`,
          R`Purchasing power grows by $\frac{1.08}{1.04}\approx1.0385$, a real rate of about $3.85\%$.`,
        ],
        checks: [
          { expr: "floor(10000*(Rational(108,104)-1)+Rational(1,2))", expect: "385" },
        ],
      },
    ],
  },
  {
    id: "danh-muc",
    area: "tai-chinh",
    title: ["Quản lý và tối ưu danh mục đầu tư", "Portfolio management and optimisation"],
    lab: "portfolio",
    giaiThich: {
      vi: [
        R`Danh mục là cái giỏ chứa nhiều tài sản, ví dụ tiền gửi, trái phiếu và cổ phiếu. Quản lý danh mục gồm bốn việc: đặt mục tiêu (muốn lãi bao nhiêu, chịu sụt giảm tới đâu, trong bao lâu), chọn loại tài sản, chia tỉ trọng, rồi định kỳ cân lại khi tỉ trọng lệch đi.`,
        R`Lợi nhuận kỳ vọng của danh mục là trung bình có trọng số: $E_p=wE_1+(1-w)E_2$. Rủi ro đo bằng độ lệch chuẩn thì không cộng thẳng như vậy: $\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$, với $\rho$ là hệ số tương quan.`,
        R`Khi $\rho<1$, hai tài sản không lên xuống cùng lúc nên một phần dao động triệt tiêu nhau: rủi ro của giỏ nhỏ hơn trung bình rủi ro từng món. Đó là lý do của câu “đừng bỏ hết trứng vào một giỏ”.`,
        R`Tối ưu danh mục theo Markowitz là tìm tỉ trọng sao cho với mỗi mức rủi ro thì lợi nhuận kỳ vọng lớn nhất. Các danh mục tốt nhất đó nằm trên đường biên hiệu quả; người đầu tư chọn một điểm trên đường theo mức rủi ro mình chịu được.`,
        R`Mô hình dùng số liệu quá khứ để ước lượng $E$, $\sigma$ và $\rho$, mà các số này thay đổi theo thời gian. Kết quả là công cụ để suy nghĩ có hệ thống, không phải lời khuyên mua bán.`,
      ],
      en: [
        R`A portfolio is a basket of assets such as deposits, bonds and shares. Managing it involves four jobs: set goals (target return, tolerable drawdown, horizon), choose asset classes, set weights and rebalance periodically when the weights drift.`,
        R`Expected return is a weighted average: $E_p=wE_1+(1-w)E_2$. Risk measured by standard deviation does not add that simply: $\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\sigma_1\sigma_2$, where $\rho$ is the correlation.`,
        R`When $\rho<1$ the two assets do not move together, so part of their swings cancel and the basket is less risky than the average of its parts. That is the maths behind not putting all your eggs in one basket.`,
        R`Markowitz optimisation looks for weights that give the highest expected return for each level of risk. Those best portfolios form the efficient frontier; an investor picks the point that matches the risk they can bear.`,
        R`The model estimates $E$, $\sigma$ and $\rho$ from past data, and these change over time. The result is a tool for thinking clearly, not advice to buy or sell.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao các quỹ chia vốn vào nhiều nhóm tài sản, chọn tỉ lệ giữa tiền gửi và tài sản rủi ro theo mục tiêu của bản thân và đọc báo cáo rủi ro của một quỹ.",
      "See why funds spread money across asset classes, choose a split between deposits and risky assets that fits your goals and read a fund's risk report.",
    ],
    kyNang: [
      "Dùng phương sai, hiệp phương sai và đạo hàm để tìm cực tiểu, và đọc đồ thị đánh đổi giữa hai mục tiêu.",
      "Use variance, covariance and derivatives to find a minimum, and read a graph of the trade-off between two goals.",
    ],
    luyen: [
      {
        q: "Tài sản 1 có độ lệch chuẩn 20%, tài sản 2 có 10%, hệ số tương quan 0. Tìm tỉ trọng $w$ của tài sản 1 để danh mục có rủi ro nhỏ nhất và tính rủi ro đó.",
        qEn: "Asset 1 has standard deviation 20%, asset 2 has 10%, correlation 0. Find the weight $w$ of asset 1 that minimises portfolio risk and compute that risk.",
        answer: R`$w=0{,}2$, khi đó $\sigma_p\approx8{,}94\%$, nhỏ hơn cả rủi ro của tài sản ít rủi ro hơn.`,
        answerEn: R`$w=0.2$, giving $\sigma_p\approx8.94\%$, lower than the safer asset on its own.`,
        steps: [
          R`Với $\rho=0$: $\sigma_p^2=0{,}04w^2+0{,}01(1-w)^2$.`,
          R`Đạo hàm theo $w$: $0{,}08w-0{,}02(1-w)=0$, nên $w=0{,}2$.`,
          R`Thay vào: $\sigma_p^2=0{,}04\cdot0{,}04+0{,}01\cdot0{,}64=0{,}008$, nên $\sigma_p\approx0{,}0894$.`,
        ],
        stepsEn: [
          R`With $\rho=0$: $\sigma_p^2=0.04w^2+0.01(1-w)^2$.`,
          R`Differentiate in $w$: $0.08w-0.02(1-w)=0$, so $w=0.2$.`,
          R`Substitute: $\sigma_p^2=0.04\cdot0.04+0.01\cdot0.64=0.008$, so $\sigma_p\approx0.0894$.`,
        ],
        checks: [
          { expr: "solve(diff(Rational(4,100)*w**2+Rational(1,100)*(1-w)**2, w), w)[0]", expect: "1/5" },
          { expr: "floor(10000*sqrt(Rational(4,100)*Rational(1,25)+Rational(1,100)*Rational(16,25))+Rational(1,2))", expect: "894" },
        ],
      },
      {
        q: "Cùng hai tài sản như trên nhưng hệ số tương quan $\\rho=-1$. Tìm tỉ trọng làm rủi ro bằng 0. Với $\\rho=1$ thì danh mục 50/50 có rủi ro bao nhiêu?",
        qEn: "Same two assets but correlation $\\rho=-1$. Find the weight that makes risk zero. With $\\rho=1$, what is the risk of a 50/50 portfolio?",
        answer: R`Với $\rho=-1$, $w=\frac13$ cho rủi ro bằng $0$. Với $\rho=1$, danh mục 50/50 có rủi ro $15\%$, đúng bằng trung bình, không được lợi gì từ đa dạng hóa.`,
        answerEn: R`With $\rho=-1$, $w=\frac13$ gives zero risk. With $\rho=1$ the 50/50 portfolio has risk $15\%$, exactly the average, so diversification brings no benefit.`,
        steps: [
          R`Khi $\rho=-1$: $\sigma_p=|0{,}2w-0{,}1(1-w)|$, bằng $0$ khi $0{,}3w=0{,}1$, tức $w=\frac13$.`,
          R`Khi $\rho=1$: $\sigma_p=0{,}2w+0{,}1(1-w)$, với $w=0{,}5$ được $0{,}15$.`,
        ],
        stepsEn: [
          R`When $\rho=-1$: $\sigma_p=|0.2w-0.1(1-w)|$, which is $0$ when $0.3w=0.1$, so $w=\frac13$.`,
          R`When $\rho=1$: $\sigma_p=0.2w+0.1(1-w)$; at $w=0.5$ this is $0.15$.`,
        ],
        checks: [
          { expr: "Rational(2,10)*Rational(1,3)-Rational(1,10)*Rational(2,3)", expect: "0" },
          { expr: "Rational(2,10)*Rational(1,2)+Rational(1,10)*Rational(1,2)", expect: "3/20" },
        ],
      },
    ],
  },
  {
    id: "bias-tai-chinh",
    area: "tai-chinh",
    title: ["Bias (thiên lệch) dưới góc nhìn tài chính", "Bias from a finance view"],
    giaiThich: {
      vi: [
        R`Thiên lệch sống sót: chỉ nhìn các quỹ hay cổ phiếu còn tồn tại thì quên mất những cái đã đóng cửa vì thua lỗ, nên lợi nhuận trung bình trông đẹp hơn thực tế.`,
        R`Thiên lệch nhìn trước (look-ahead): khi thử một chiến lược trên dữ liệu quá khứ, nếu dùng thông tin chưa có vào lúc ra quyết định, ví dụ giá đóng cửa của chính ngày đặt lệnh hay báo cáo tài chính công bố sau, thì kết quả kiểm thử sẽ đẹp giả tạo.`,
        R`Thiên lệch quá khớp: thử rất nhiều quy tắc rồi chỉ giữ quy tắc tốt nhất trên dữ liệu cũ thì gần như chắc chắn chọn được một quy tắc may mắn. Cần kiểm tra lại trên giai đoạn chưa dùng.`,
        R`Thiên lệch hành vi: tự tin quá mức, sợ lỗ hơn thích lãi (giữ cổ phiếu lỗ quá lâu, bán cổ phiếu lãi quá sớm), neo vào giá mua ban đầu và chỉ tìm thông tin ủng hộ điều mình đã tin.`,
      ],
      en: [
        R`Survivorship bias: looking only at funds or shares that still exist forgets those that closed after losses, so the average return looks better than it was.`,
        R`Look-ahead bias: backtesting a strategy with information not available at decision time, such as the same day's closing price or a report published later, makes results look falsely good.`,
        R`Overfitting bias: trying many rules and keeping the best one on old data almost guarantees picking a lucky rule. Check it again on a period that was not used.`,
        R`Behavioural biases: overconfidence, loss aversion (holding losers too long, selling winners too early), anchoring on the purchase price and seeking only information that confirms what you already believe.`,
      ],
    },
    ungDung: [
      "Đọc quảng cáo “lợi nhuận trung bình của các quỹ” với con mắt phê phán, tự kiểm tra một chiến lược trước khi tin vào nó và nhận ra cảm xúc của mình khi ra quyết định tiền bạc.",
      "Read claims about average fund returns critically, test a strategy before trusting it and notice your own emotions in money decisions.",
    ],
    kyNang: [
      "Tính trung bình có trọng số trên toàn bộ tổng thể, phân biệt mẫu với tổng thể và đặt câu hỏi dữ liệu nào đang bị thiếu.",
      "Compute weighted averages over the whole population, tell a sample from the population and ask which data are missing.",
    ],
    luyen: [
      {
        q: "Năm ngoái có 10 quỹ. 4 quỹ đã đóng cửa với lợi nhuận trung bình −10%, 6 quỹ còn lại có lợi nhuận trung bình 8%. Báo cáo chỉ tính các quỹ còn tồn tại. Lợi nhuận trung bình thật của cả 10 quỹ là bao nhiêu?",
        qEn: "Last year there were 10 funds. 4 closed with an average return of −10% and the 6 survivors averaged 8%. A report counts only the survivors. What was the true average over all 10 funds?",
        answer: R`Khoảng $0{,}8\%$, thấp hơn rất nhiều so với con số $8\%$ trong báo cáo.`,
        answerEn: R`About $0.8\%$, far below the $8\%$ in the report.`,
        steps: [
          R`Trung bình có trọng số: $\frac{6\cdot8+4\cdot(-10)}{10}$.`,
          R`Tử số là $48-40=8$, chia $10$ được $0{,}8\%$.`,
        ],
        stepsEn: [
          R`Weighted average: $\frac{6\cdot8+4\cdot(-10)}{10}$.`,
          R`The numerator is $48-40=8$; dividing by $10$ gives $0.8\%$.`,
        ],
        checks: [{ expr: "(6*8+4*(-10))/Integer(10)", expect: "4/5" }],
      },
    ],
  },
  {
    id: "loi-the-so-sanh",
    area: "kinh-te",
    title: ["Lợi thế so sánh", "Comparative advantage"],
    giaiThich: {
      vi: [
        R`Lợi thế tuyệt đối là làm ra một món hàng tốn ít nguồn lực hơn người khác. Lợi thế so sánh là làm ra món hàng đó với chi phí cơ hội thấp hơn, tức phải bỏ đi ít món hàng khác hơn.`,
        R`David Ricardo chỉ ra rằng kể cả khi một nước giỏi hơn ở mọi mặt hàng, hai nước vẫn cùng có lợi nếu mỗi nước chuyên làm mặt hàng mình có lợi thế so sánh rồi trao đổi.`,
        R`Cách làm: tính chi phí cơ hội của mỗi mặt hàng ở mỗi nước, so sánh, gán mặt hàng cho nước có chi phí cơ hội thấp hơn. Giá trao đổi có lợi cho cả hai phải nằm giữa hai chi phí cơ hội.`,
      ],
      en: [
        R`Absolute advantage means producing a good with fewer resources than others. Comparative advantage means producing it at a lower opportunity cost, that is giving up less of other goods.`,
        R`David Ricardo showed that even if one country is better at everything, both gain when each specialises in the good where it has a comparative advantage and they trade.`,
        R`Method: compute each good's opportunity cost in each country, compare, and assign each good to the country with the lower opportunity cost. A trading price that helps both must lie between the two opportunity costs.`,
      ],
    },
    ungDung: [
      "Giải thích vì sao các nước buôn bán với nhau, vì sao trong một nhóm làm việc nên chia việc theo thế mạnh tương đối và vì sao một bác sĩ giỏi đánh máy vẫn thuê thư ký.",
      "Explain why countries trade, why a team should split work by relative strengths and why a doctor who types fast still hires an assistant.",
    ],
    kyNang: [
      "Lập tỉ số, so sánh chi phí cơ hội và kiểm tra lợi ích bằng cách so tổng sản lượng trước và sau.",
      "Form ratios, compare opportunity costs and verify gains by comparing total output before and after.",
    ],
    luyen: [
      {
        q: "Trong 1 giờ, nước A làm được 6 kg gạo hoặc 2 m vải; nước B làm được 1 kg gạo hoặc 1 m vải. Mỗi nước có 12 giờ. Khi tự cung tự cấp, mỗi nước chia đôi thời gian. Nước nào có lợi thế so sánh về vải? Nếu A dành 9 giờ làm gạo, 3 giờ làm vải và B chỉ làm vải thì tổng sản lượng thay đổi thế nào?",
        qEn: "In one hour country A makes 6 kg of rice or 2 m of cloth; country B makes 1 kg of rice or 1 m of cloth. Each has 12 hours. Without trade each splits its time in half. Which country has the comparative advantage in cloth? If A spends 9 hours on rice and 3 on cloth while B makes only cloth, how does total output change?",
        answer: R`B có lợi thế so sánh về vải. Tổng vải giữ nguyên $18$ m, tổng gạo tăng từ $42$ kg lên $54$ kg, tức thêm $12$ kg.`,
        answerEn: R`B has the comparative advantage in cloth. Total cloth stays at $18$ m while total rice rises from $42$ kg to $54$ kg, a gain of $12$ kg.`,
        steps: [
          R`Chi phí cơ hội của 1 m vải: ở A là $\frac62=3$ kg gạo, ở B là $\frac11=1$ kg gạo, nên B có lợi thế so sánh về vải dù A giỏi hơn ở cả hai mặt hàng.`,
          R`Tự cung tự cấp: A làm $36$ kg gạo và $12$ m vải, B làm $6$ kg gạo và $6$ m vải; tổng $42$ kg và $18$ m.`,
          R`Chuyên môn hóa: A làm $54$ kg gạo và $6$ m vải, B làm $12$ m vải; tổng $54$ kg và $18$ m.`,
        ],
        stepsEn: [
          R`Opportunity cost of 1 m of cloth: in A it is $\frac62=3$ kg of rice, in B $\frac11=1$ kg, so B has the comparative advantage in cloth even though A is better at both goods.`,
          R`Without trade: A makes $36$ kg of rice and $12$ m of cloth, B makes $6$ kg and $6$ m; totals $42$ kg and $18$ m.`,
          R`With specialisation: A makes $54$ kg of rice and $6$ m of cloth, B makes $12$ m of cloth; totals $54$ kg and $18$ m.`,
        ],
        checks: [
          { expr: "(9*6) - (6*6 + 6*1)", expect: "12" },
          { expr: "(3*2 + 12*1) - (6*2 + 6*1)", expect: "0" },
        ],
      },
    ],
  },
  {
    id: "chuc-nang-tien",
    area: "kinh-te",
    title: ["Tiền và các chức năng của tiền", "Money and its functions"],
    giaiThich: {
      vi: [
        R`Phương tiện trao đổi: không có tiền thì người bán gạo phải tìm đúng người vừa có vải vừa cần gạo. Tiền làm trung gian cho mọi cuộc mua bán, nên không cần sự trùng khớp kép như vậy.`,
        R`Thước đo giá trị (đơn vị tính toán): khi mọi món hàng đều được định giá bằng tiền, $n$ món hàng chỉ cần $n$ con số giá thay vì $\frac{n(n-1)}{2}$ tỉ lệ đổi giữa từng cặp hàng.`,
        R`Phương tiện cất trữ giá trị: tiền giữ được sức mua để dùng về sau. Nhưng lạm phát $\pi$ mỗi năm làm một đồng sau $t$ năm chỉ còn sức mua $\frac{1}{(1+\pi)^t}$ đồng hôm nay.`,
        R`Phương tiện thanh toán: tiền dùng để trả nợ, trả lương, nộp thuế và thanh toán chậm theo hợp đồng. Ngoài ra, trong thương mại quốc tế tiền của một số nước còn được dùng như tiền tệ thế giới.`,
      ],
      en: [
        R`Medium of exchange: without money a rice seller must find someone who has cloth and wants rice. Money stands in the middle of every trade, so that double coincidence of wants is no longer needed.`,
        R`Measure of value (unit of account): when every good is priced in money, $n$ goods need only $n$ prices instead of $\frac{n(n-1)}{2}$ exchange ratios between pairs.`,
        R`Store of value: money keeps purchasing power for later. But inflation $\pi$ a year means one unit after $t$ years buys only $\frac{1}{(1+\pi)^t}$ of what it buys today.`,
        R`Means of payment: money settles debts, wages, taxes and deferred payments under contracts. Some currencies also serve as world money in international trade.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao mọi thứ đều có giá niêm yết, vì sao giữ quá nhiều tiền mặt lâu ngày bị thiệt khi có lạm phát và vì sao hợp đồng ghi rõ đồng tiền thanh toán.",
      "See why everything has a listed price, why holding lots of cash for years loses value under inflation and why contracts name the currency of payment.",
    ],
    kyNang: [
      "Đếm tổ hợp để thấy lợi ích của một đơn vị chung, và dùng lũy thừa để đo sức mua qua thời gian.",
      "Count combinations to see the benefit of a common unit, and use powers to measure purchasing power over time.",
    ],
    luyen: [
      {
        q: "Một chợ có 100 loại hàng. Nếu đổi hàng trực tiếp thì cần bao nhiêu tỉ lệ đổi giữa từng cặp? Nếu dùng tiền thì cần bao nhiêu con số giá?",
        qEn: "A market has 100 goods. With barter, how many pairwise exchange ratios are needed? With money, how many prices?",
        answer: R`Cần $4950$ tỉ lệ đổi khi đổi hàng trực tiếp, nhưng chỉ cần $100$ con số giá khi dùng tiền.`,
        answerEn: R`Barter needs $4950$ exchange ratios, but money needs only $100$ prices.`,
        steps: [
          R`Mỗi cặp hàng cần một tỉ lệ đổi, số cặp là $C_{100}^2=\frac{100\cdot99}{2}=4950$.`,
          R`Dùng tiền thì mỗi món chỉ cần một giá, tổng cộng $100$ con số.`,
        ],
        stepsEn: [
          R`Each pair of goods needs one ratio; there are $\binom{100}{2}=\frac{100\cdot99}{2}=4950$ pairs.`,
          R`With money each good needs one price, $100$ numbers in total.`,
        ],
        checks: [{ expr: "binomial(100,2)", expect: "4950" }],
      },
      {
        q: "Lạm phát 4% mỗi năm trong 5 năm. Số tiền 10 triệu đồng cất trong tủ sau 5 năm có sức mua bằng bao nhiêu tiền hôm nay?",
        qEn: "Inflation runs at 4% a year for 5 years. What is 10 million VND kept in a drawer worth in today's money after 5 years?",
        answer: R`Khoảng $8{,}22$ triệu đồng theo giá hôm nay.`,
        answerEn: R`About $8.22$ million VND in today's prices.`,
        steps: [
          R`Giá cả tăng gấp $1{,}04^5$ lần sau 5 năm.`,
          R`Sức mua còn $\frac{10}{1{,}04^5}\approx8{,}22$ triệu đồng.`,
        ],
        stepsEn: [
          R`Prices rise by a factor $1.04^5$ over 5 years.`,
          R`Purchasing power is $\frac{10}{1.04^5}\approx8.22$ million VND.`,
        ],
        checks: [{ expr: "floor(100*10/Rational(104,100)**5+Rational(1,2))", expect: "822" }],
      },
    ],
  },
  {
    id: "bias-thong-ke",
    area: "thong-ke",
    title: ["Bias (độ chệch) dưới góc nhìn thống kê", "Bias from a statistics view"],
    giaiThich: {
      vi: [
        R`Một ước lượng $\hat\theta$ cho tham số $\theta$ có độ chệch $E[\hat\theta]-\theta$. Ước lượng không chệch là ước lượng mà trung bình qua rất nhiều lần lấy mẫu đúng bằng giá trị thật.`,
        R`Phương sai mẫu chia cho $n$ là ước lượng chệch: $E\left[\frac1n\sum(x_i-\bar x)^2\right]=\frac{n-1}{n}\sigma^2$, luôn nhỏ hơn giá trị thật. Lý do là $\bar x$ được tính từ chính mẫu nên nằm gần các điểm dữ liệu hơn trung bình thật. Chia cho $n-1$ sửa đúng phần hụt đó.`,
        R`Thiên lệch chọn mẫu: mẫu không đại diện cho tổng thể, ví dụ khảo sát trực tuyến bỏ sót người không dùng mạng. Thiên lệch sống sót: chỉ quan sát những cá thể còn lại sau một quá trình sàng lọc.`,
        R`Thiên lệch đo lường và thiên lệch trả lời: câu hỏi dẫn dắt hoặc người trả lời muốn tỏ ra tốt đẹp làm số liệu lệch một chiều. Lấy mẫu nhiều hơn không sửa được độ chệch, chỉ thiết kế lại cách lấy mẫu mới sửa được.`,
      ],
      en: [
        R`An estimator $\hat\theta$ of a parameter $\theta$ has bias $E[\hat\theta]-\theta$. An unbiased estimator averages exactly to the true value over many repeated samples.`,
        R`The sample variance divided by $n$ is biased: $E\left[\frac1n\sum(x_i-\bar x)^2\right]=\frac{n-1}{n}\sigma^2$, always too small. The reason is that $\bar x$ comes from the same sample, so it sits closer to the data than the true mean does. Dividing by $n-1$ corrects exactly that shortfall.`,
        R`Selection bias: the sample does not represent the population, for example an online survey misses people without internet. Survivorship bias: observing only the units left after a screening process.`,
        R`Measurement and response bias: leading questions or respondents who want to look good push data one way. A bigger sample does not remove bias; only a better design does.`,
      ],
    },
    ungDung: [
      "Đánh giá một cuộc khảo sát có tin được không, hiểu vì sao máy tính cầm tay có hai nút độ lệch chuẩn và thiết kế bảng hỏi ít bị dẫn dắt.",
      "Judge whether a survey can be trusted, see why calculators offer two standard deviation keys and design less leading questionnaires.",
    ],
    kyNang: [
      "Tính kỳ vọng qua mọi mẫu có thể, phân biệt sai số ngẫu nhiên với sai số hệ thống và phê phán cách thu thập dữ liệu.",
      "Compute expectations over all possible samples, separate random error from systematic error and critique how data were collected.",
    ],
    luyen: [
      {
        q: "Tổng thể chỉ có hai giá trị 0 và 2 với xác suất bằng nhau, nên phương sai thật là 1. Lấy mẫu 2 phần tử có hoàn lại. Tính trung bình của phương sai mẫu khi chia cho $n$ và khi chia cho $n-1$ qua cả bốn mẫu có thể.",
        qEn: "A population takes only the values 0 and 2 with equal probability, so its true variance is 1. Draw samples of size 2 with replacement. Average the sample variance divided by $n$ and divided by $n-1$ over all four possible samples.",
        answer: R`Chia cho $n$ cho trung bình $\frac12$, bị chệch xuống. Chia cho $n-1$ cho trung bình $1$, đúng bằng phương sai thật.`,
        answerEn: R`Dividing by $n$ averages $\frac12$, biased low. Dividing by $n-1$ averages $1$, exactly the true variance.`,
        steps: [
          R`Bốn mẫu là $(0,0)$, $(0,2)$, $(2,0)$, $(2,2)$ với tổng bình phương độ lệch lần lượt $0$, $2$, $2$, $0$.`,
          R`Chia cho $n=2$ được $0,1,1,0$, trung bình $\frac12=\frac{n-1}{n}\sigma^2$.`,
          R`Chia cho $n-1=1$ được $0,2,2,0$, trung bình $1=\sigma^2$.`,
        ],
        stepsEn: [
          R`The four samples $(0,0)$, $(0,2)$, $(2,0)$, $(2,2)$ have squared-deviation sums $0$, $2$, $2$, $0$.`,
          R`Dividing by $n=2$ gives $0,1,1,0$ with mean $\frac12=\frac{n-1}{n}\sigma^2$.`,
          R`Dividing by $n-1=1$ gives $0,2,2,0$ with mean $1=\sigma^2$.`,
        ],
        checks: [
          { expr: "(0+1+1+0)/Integer(4)", expect: "1/2" },
          { expr: "(0+2+2+0)/Integer(4)", expect: "1" },
        ],
      },
      {
        q: "Mẫu gồm ba số 2, 4, 6. Tính phương sai khi chia cho $n$ và khi chia cho $n-1$.",
        qEn: "A sample is 2, 4, 6. Compute the variance dividing by $n$ and dividing by $n-1$.",
        answer: R`Chia cho $n$ được $\frac83$, chia cho $n-1$ được $4$.`,
        answerEn: R`Dividing by $n$ gives $\frac83$; dividing by $n-1$ gives $4$.`,
        steps: [
          R`Trung bình là $4$, tổng bình phương độ lệch là $4+0+4=8$.`,
          R`Chia cho $3$ được $\frac83$, chia cho $2$ được $4$.`,
        ],
        stepsEn: [
          R`The mean is $4$ and the squared deviations sum to $4+0+4=8$.`,
          R`Dividing by $3$ gives $\frac83$; dividing by $2$ gives $4$.`,
        ],
        checks: [
          { expr: "((2-4)**2+(4-4)**2+(6-4)**2)/Integer(3)", expect: "8/3" },
          { expr: "((2-4)**2+(4-4)**2+(6-4)**2)/Integer(2)", expect: "4" },
        ],
      },
    ],
  },
  {
    id: "so-cai",
    area: "ke-toan",
    title: ["Sổ cái, tài khoản chữ T và ghi Nợ/Có", "The ledger, T-accounts and debits/credits"],
    lab: "ledger",
    giaiThich: {
      vi: [
        R`Sổ cái là tập hợp các tài khoản, mỗi tài khoản theo dõi một thứ: tiền mặt, hàng tồn kho, khoản phải trả, vốn chủ sở hữu, doanh thu, chi phí. Mỗi tài khoản vẽ như chữ T: bên trái ghi Nợ (debit), bên phải ghi Có (credit).`,
        R`Ghi sổ kép: mỗi nghiệp vụ ghi vào ít nhất hai tài khoản với tổng bên Nợ bằng tổng bên Có. Nhờ vậy phương trình kế toán luôn cân: tài sản bằng nợ phải trả cộng vốn chủ sở hữu.`,
        R`Quy tắc tăng giảm: tài sản và chi phí tăng ghi Nợ, giảm ghi Có; nợ phải trả, vốn chủ sở hữu và doanh thu tăng ghi Có, giảm ghi Nợ. Doanh thu làm vốn chủ sở hữu tăng, chi phí làm vốn chủ sở hữu giảm.`,
        R`Số dư của tài khoản tài sản bằng tổng Nợ trừ tổng Có; của tài khoản nguồn vốn bằng tổng Có trừ tổng Nợ. Cộng các số dư lại là kiểm tra được sổ có cân hay không.`,
      ],
      en: [
        R`A ledger is a set of accounts, each tracking one thing: cash, inventory, payables, owner's equity, revenue, expenses. Each account is drawn as a T: debits on the left, credits on the right.`,
        R`Double entry: every transaction is recorded in at least two accounts with total debits equal to total credits. That keeps the accounting equation balanced: assets equal liabilities plus equity.`,
        R`Rules: assets and expenses increase with a debit and decrease with a credit; liabilities, equity and revenue increase with a credit and decrease with a debit. Revenue raises equity and expenses lower it.`,
        R`An asset account's balance is total debits minus total credits; a liability or equity account's balance is total credits minus total debits. Adding up the balances checks whether the books balance.`,
      ],
    },
    ungDung: [
      "Ghi sổ cho cửa hàng gia đình hay câu lạc bộ ở trường, đọc bảng cân đối kế toán và tìm ra chỗ sai khi sổ không cân.",
      "Keep the books for a family shop or a school club, read a balance sheet and find the mistake when the books do not balance.",
    ],
    kyNang: [
      "Phân loại, ghi chép có hệ thống và dùng một đẳng thức bất biến để tự kiểm tra kết quả.",
      "Classify, record systematically and use an invariant equation to check your own work.",
    ],
    luyen: [
      {
        q: "Chủ cửa hàng góp 50 triệu đồng tiền mặt. Cửa hàng mua hàng 30 triệu đồng, trả ngay 20 triệu đồng, còn nợ người bán 10 triệu đồng. Sau đó bán số hàng có giá vốn 15 triệu đồng với giá 25 triệu đồng, thu tiền mặt. Tính số dư tiền mặt, hàng tồn kho, nợ phải trả, vốn chủ sở hữu và kiểm tra phương trình kế toán.",
        qEn: "The owner puts in 50 million VND cash. The shop buys goods for 30 million, paying 20 million now and owing the supplier 10 million. It then sells goods that cost 15 million for 25 million in cash. Find the balances of cash, inventory, payables and equity and check the accounting equation.",
        answer: R`Tiền mặt $55$, hàng tồn kho $15$, nợ phải trả $10$, vốn chủ sở hữu $60$ triệu đồng; $55+15=10+60$.`,
        answerEn: R`Cash $55$, inventory $15$, payables $10$, equity $60$ million VND; $55+15=10+60$.`,
        steps: [
          R`Góp vốn: Nợ Tiền mặt $50$ / Có Vốn chủ sở hữu $50$.`,
          R`Mua hàng: Nợ Hàng tồn kho $30$ / Có Tiền mặt $20$, Có Phải trả người bán $10$.`,
          R`Bán hàng: Nợ Tiền mặt $25$ / Có Doanh thu $25$; Nợ Giá vốn $15$ / Có Hàng tồn kho $15$.`,
          R`Số dư: tiền mặt $50-20+25=55$, hàng tồn kho $30-15=15$, vốn chủ sở hữu $50+25-15=60$; tài sản $70$ bằng nguồn vốn $10+60$.`,
        ],
        stepsEn: [
          R`Capital: Debit Cash $50$ / Credit Equity $50$.`,
          R`Purchase: Debit Inventory $30$ / Credit Cash $20$, Credit Payables $10$.`,
          R`Sale: Debit Cash $25$ / Credit Revenue $25$; Debit Cost of goods sold $15$ / Credit Inventory $15$.`,
          R`Balances: cash $50-20+25=55$, inventory $30-15=15$, equity $50+25-15=60$; assets $70$ equal $10+60$.`,
        ],
        checks: [
          { expr: "(50-20+25) + (30-15)", expect: "70" },
          { expr: "10 + (50+25-15)", expect: "70" },
        ],
      },
    ],
  },
  ...keToan,
  ...cauTrucVon,
  ...baoMat,
  ...vatLy,
  ...vatLy12,
  ...hoa,
  ...hoa12,
  ...sinh,
  ...sinh12,
  ...kinhTe,
  ...fake,
];

export function chuyenDeFor(area: ScienceId): ChuyenDe[] {
  return chuyenDe.filter((item) => item.area === area);
}
