import type { ScienceId } from "./catalog.ts";

type ScienceDrill = { q: string; answer: string; steps: string[]; qEn?: string; answerEn?: string; stepsEn?: string[] };
export type ScienceLayer = { bits: string[]; bitsEn?: string[]; code?: string; drill: ScienceDrill; extraDrills?: ScienceDrill[] };
type ScienceLesson = { basic: ScienceLayer; exam: ScienceLayer; adv: ScienceLayer };

export const scienceLessons: Record<ScienceId, ScienceLesson> = {
  python: {
    basic: {
      bits: [
        "Biến giữ một số. `for i in range(1, n+1)` chạy i từ 1 đến n.",
        "Hàm nhận đầu vào và trả một giá trị: `def f(x): return x*x`.",
      ],
      code: "s = 0\nfor i in range(1, 11):\n    s = s + i\n# s = 55",
      drill: {
        q: "Tổng 1 + 2 + … + 10 tính bằng vòng lặp trên bằng bao nhiêu?",
        answer: "55",
        steps: ["Có 10 số.", "Tổng n số đầu là n(n+1)/2.", "10·11/2 = 55."],
      },
    },
    exam: {
      bits: [
        "Bậc hai trong chương trình: tính $\\Delta=b^2-4ac$, rồi phân nhánh theo dấu.",
        "Với $x^2-5x+6=0$: $\\Delta=1$, nghiệm 2 và 3.",
      ],
      code: "delta = b*b - 4*a*c\nif delta > 0:\n    x1 = (-b + delta**0.5) / (2*a)\n    x2 = (-b - delta**0.5) / (2*a)",
      drill: {
        q: "$\\Delta$ của $x^2-5x+6=0$ bằng bao nhiêu?",
        answer: "1",
        steps: ["$b^2-4ac=25-24$.", "$\\Delta=1$."],
      },
    },
    adv: {
      bits: [
        "Tổng Riemann của $x^2$ trên $[0;1]$ tiến tới tích phân $\\int_0^1 x^2\\,dx=\\dfrac13$.",
        "Càng nhiều hình chữ nhật, tổng càng sát $1/3$.",
      ],
      code: "n = 100\ns = 0\nfor i in range(1, n+1):\n    x = i / n\n    s = s + x*x * (1/n)",
      drill: {
        q: "$\\int_0^1 x^2\\,dx$ bằng bao nhiêu?",
        answer: "$1/3$",
        steps: ["Nguyên hàm $x^3/3$.", "Từ 0 đến 1 còn $1/3$."],
      },
    },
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
      bits: [
        "Trung bình cộng là tổng chia cho số phần tử.",
        "Trung vị là số đứng giữa sau khi xếp tăng.",
        "Bảng tương quan chỉ ra mối đi kèm nhưng không bằng nhân lý.",
      ],
      drill: {
        q: "Dãy 2, 4, 6: trung bình và phương sai?",
        answer: "Trung bình 4, phương sai $8/3$",
        steps: ["Tổng 12, có 3 số, trung bình 4.", "Bình phương độ lệch: 4, 0, 4, tổng 8, chia 3 $8/3$."],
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
        "Trung bình và phương sai bị một điểm lệch xa ảnh hưởng.",
        "Bảng tương quan chỉ ra mối đi kèm nhưng không bằng nhân lý.",
        "Hệ trục tọa độ Oxy dùng để biểu diễn mối quan hệ hai biến số.",
      ],
      drill: {
        q: "Dữ liệu $(1; 2), (2; 4), (3; 6)$: hệ số tương quan $r$ bằng bao nhiêu?",
        answer: "$1$",
        steps: ["Trung bình $\\bar x = 2$, $\\bar y = 4$.", "Tích lệch tổng là $4$, căn lý là $4$, nên $r = 4/4 = 1$.", "Tương quan dương hoàn hẳn."],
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
      ],
      bitsEn: [
        "If annual inflation is $i$, the estimated present purchasing power of a future balance $A$ after $t$ years is $A/(1+i)^t$.",
        "The model assumes the interest and inflation rates stay constant; it excludes taxes, fees, risk and actual price changes.",
        "A purchasing-power comparison is conditional arithmetic, not a certain forecast or an investment recommendation.",
      ],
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
};
