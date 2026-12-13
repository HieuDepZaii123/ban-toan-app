import type { ScienceId } from "./catalog.ts";

type ScienceDrill = { q: string; answer: string; steps: string[]; qEn?: string; answerEn?: string; stepsEn?: string[] };
export type ScienceLayer = { bits: string[]; bitsEn?: string[]; code?: string; drill: ScienceDrill };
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
};
