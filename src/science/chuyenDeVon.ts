/**
 * Chuyên đề cấu trúc vốn: định lý Modigliani–Miller khi không có thuế (homemade leverage,
 * kinh doanh chênh lệch giá, mệnh đề II), khi có thuế (lá chắn thuế, WACC giảm theo nợ) và
 * lý thuyết đánh đổi với chi phí kiệt quệ tài chính. Số liệu là ví dụ để học cách tính.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const cauTrucVon: ChuyenDe[] = [
  {
    id: "mm-khong-thue",
    area: "cau-truc-von",
    title: ["Định lý Modigliani–Miller khi không có thuế và homemade leverage", "Modigliani–Miller without taxes and homemade leverage"],
    giaiThich: {
      vi: [
        R`Mệnh đề I của Modigliani–Miller (MM I): trong thị trường không có thuế, không có chi phí phá sản, nhà đầu tư vay được cùng lãi suất với công ty và thông tin hoàn hảo, giá trị doanh nghiệp không phụ thuộc vào tỉ lệ nợ: $V_L=V_U$. Không có cấu trúc vốn tối ưu, vì chia chiếc bánh dòng tiền thành nợ và cổ phần không làm chiếc bánh to ra.`,
        R`Lý do là homemade leverage, tức đòn bẩy tự tạo: nhà đầu tư có thể tự vay hoặc tự cho vay để có đúng mức đòn bẩy mình muốn, nên họ không trả thêm cho một công ty chỉ vì công ty vay hộ họ. Xét hai công ty giống hệt nhau, lợi nhuận trước lãi vay và thuế (EBIT) mỗi năm là $150$, lãi vay $10\%$. Công ty U không nợ, vốn cổ phần $1000$, cổ đông nhận $150$, tức $15\%$. Công ty L nợ $500$, cổ phần $500$, cổ đông nhận $150-50=100$, tức $20\%$.`,
        R`Muốn có dòng tiền như $10\%$ cổ phần L (nhận $10$ mỗi năm), bạn mua $10\%$ cổ phần U giá $100$ và tự vay $50$ với lãi $10\%$. Bạn bỏ ra $100-50=50$ và nhận $15-5=10$, y như cầm $10\%$ cổ phần L. Hai cách cho cùng dòng tiền thì phải cùng giá, nên $10\%$ cổ phần L đáng giá $50$, cả cổ phần L đáng giá $500$.`,
        R`Nếu cổ phần L bị định giá $600$ (khi đó $V_L=1100>V_U$), bạn bán $10\%$ cổ phần L được $60$ rồi tự tạo đòn bẩy như trên chỉ tốn $50$: lãi chắc $10$ ngay hôm nay mà dòng tiền về sau không đổi. Ai cũng làm vậy thì giá cổ phần L tụt về $500$. Ngược lại, nếu L bị định giá thấp, nhà đầu tư bán cổ phần U, mua cổ phần L kèm trái phiếu L để gỡ đòn bẩy, và giá lại kéo về $V_L=V_U=1000$.`,
        R`Hệ quả là mệnh đề II (MM II): $r_E=r_A+\frac{D}{E}\left(r_A-r_D\right)$, với $r_A$ là chi phí vốn của tài sản (bằng lợi suất của công ty không nợ). Ở ví dụ, $r_E=15\%+1\cdot(15\%-10\%)=20\%$. Nợ rẻ hơn nhưng cổ phần đắt lên đúng phần đó, nên chi phí vốn bình quân $WACC=\frac{E}{V}r_E+\frac{D}{V}r_D=0{,}5\cdot 20\%+0{,}5\cdot 10\%=15\%$ ở mọi tỉ lệ nợ.`,
      ],
      en: [
        R`Modigliani–Miller Proposition I (MM I): in a market with no taxes, no bankruptcy costs, investors able to borrow at the firm's rate and perfect information, firm value does not depend on leverage: $V_L=V_U$. There is no optimal capital structure, because slicing the cash-flow pie into debt and equity does not make the pie bigger.`,
        R`The reason is homemade leverage: investors can borrow or lend on their own to get exactly the leverage they want, so they will not pay extra for a firm just because it borrows for them. Take two identical firms with earnings before interest and taxes (EBIT) of $150$ a year and a $10\%$ interest rate. Firm U has no debt and equity of $1000$; shareholders get $150$, or $15\%$. Firm L has debt $500$ and equity $500$; shareholders get $150-50=100$, or $20\%$.`,
        R`To copy the cash flow of $10\%$ of L's shares (receiving $10$ a year), buy $10\%$ of U for $100$ and borrow $50$ yourself at $10\%$. You put in $100-50=50$ and receive $15-5=10$, exactly like holding $10\%$ of L. Two ways to get the same cash flow must cost the same, so $10\%$ of L's equity is worth $50$ and all of it is worth $500$.`,
        R`If L's equity were priced at $600$ (so $V_L=1100>V_U$), you would sell $10\%$ of L for $60$ and build the same position with homemade leverage for only $50$: a sure profit of $10$ today with unchanged future cash flow. Everyone doing this pushes L's equity back to $500$. If instead L were underpriced, investors would sell U and buy L's shares together with L's bonds to undo the leverage, again pulling prices to $V_L=V_U=1000$.`,
        R`The consequence is Proposition II (MM II): $r_E=r_A+\frac{D}{E}\left(r_A-r_D\right)$, where $r_A$ is the cost of capital of the assets (the return of the unlevered firm). In the example $r_E=15\%+1\cdot(15\%-10\%)=20\%$. Debt is cheaper, but equity becomes more expensive by exactly that amount, so the weighted average cost of capital $WACC=\frac{E}{V}r_E+\frac{D}{V}r_D=0.5\cdot 20\%+0.5\cdot 10\%=15\%$ at every level of debt.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao một công ty không thể làm cổ đông giàu hơn chỉ bằng cách vay nhiều hơn, nhận ra cơ hội chênh lệch giá khi hai cách tạo cùng một dòng tiền có giá khác nhau, và đọc đúng mức lợi suất cao của cổ phiếu công ty nhiều nợ.",
      "See why a firm cannot make shareholders richer just by borrowing more, spot an arbitrage when two ways of building the same cash flow have different prices, and read the high return on a heavily indebted firm's shares correctly.",
    ],
    kyNang: [
      "Lập danh mục sao chép dòng tiền, dùng nguyên lý một giá để định giá, và kiểm lại một công thức bằng bình quân có trọng số.",
      "Build a portfolio that copies a cash flow, use the law of one price to value it, and check a formula with a weighted average.",
    ],
    luyen: [
      {
        q: "Cùng hai công ty U và L (EBIT 150, giá trị 1000, lãi vay 10%, không thuế), nhưng L vay 300 thay vì 500. Tính giá trị cổ phần L, lợi suất cổ phần bằng dòng tiền và bằng MM II, rồi kiểm tra WACC.",
        qEn: "Use the same firms U and L (EBIT 150, value 1000, interest 10%, no taxes), but L borrows 300 instead of 500. Find L's equity value, its equity return from cash flows and from MM II, and check WACC.",
        answer: R`Cổ phần L đáng giá $700$, $r_E=\frac{120}{700}\approx 17{,}14\%$ theo cả hai cách, và WACC vẫn bằng $15\%$.`,
        answerEn: R`L's equity is worth $700$, $r_E=\frac{120}{700}\approx 17.14\%$ by both methods, and WACC is still $15\%$.`,
        steps: [
          R`Theo MM I, $V_L=1000$ nên cổ phần $E=1000-300=700$; cổ đông nhận $150-30=120$ mỗi năm, tức $r_E=\frac{120}{700}$.`,
          R`Theo MM II, $r_E=15\%+\frac{300}{700}(15\%-10\%)=\frac{120}{700}$, khớp với cách tính bằng dòng tiền.`,
          R`Ta có $WACC=\frac{700}{1000}\cdot\frac{120}{700}+\frac{300}{1000}\cdot 10\%=12\%+3\%=15\%$.`,
        ],
        stepsEn: [
          R`By MM I, $V_L=1000$, so equity $E=1000-300=700$; shareholders get $150-30=120$ a year, so $r_E=\frac{120}{700}$.`,
          R`By MM II, $r_E=15\%+\frac{300}{700}(15\%-10\%)=\frac{120}{700}$, matching the cash-flow result.`,
          R`Then $WACC=\frac{700}{1000}\cdot\frac{120}{700}+\frac{300}{1000}\cdot 10\%=12\%+3\%=15\%$.`,
        ],
        checks: [
          { expr: "Rational(15,100)+Rational(300,700)*(Rational(15,100)-Rational(10,100))", expect: "Rational(120,700)" },
          { expr: "Rational(700,1000)*Rational(120,700)+Rational(300,1000)*Rational(10,100)", expect: "Rational(15,100)" },
        ],
      },
      {
        q: "Giả sử cổ phần L (nợ 500) bị định giá chỉ 400, tức giá trị công ty L chỉ còn 900. Bạn đang giữ 10% cổ phần U. Hãy lập giao dịch kinh doanh chênh lệch giá và tính khoản lãi chắc chắn.",
        qEn: "Suppose L's equity (debt 500) is priced at only 400, so firm L is valued at only 900. You hold 10% of U. Set up the arbitrage and find the sure profit.",
        answer: R`Bán $10\%$ cổ phần U được $100$, mua $10\%$ cổ phần L ($40$) và $10\%$ trái phiếu L ($50$), lãi chắc $10$ mà dòng tiền vẫn là $15$ mỗi năm.`,
        answerEn: R`Sell $10\%$ of U for $100$, buy $10\%$ of L's shares ($40$) and $10\%$ of L's bonds ($50$): a sure profit of $10$ with the same $15$ a year.`,
        steps: [
          R`Giữ $10\%$ cổ phần L nhận $10$, giữ $10\%$ trái phiếu L nhận $5$, cộng lại $15$, đúng bằng $10\%$ dòng tiền của U.`,
          R`Danh mục mới tốn $40+50=90$, còn $10\%$ cổ phần U bán được $100$, nên lãi chắc $100-90=10$.`,
        ],
        stepsEn: [
          R`Holding $10\%$ of L's shares pays $10$ and $10\%$ of L's bonds pays $5$, a total of $15$, exactly $10\%$ of U's cash flow.`,
          R`The new portfolio costs $40+50=90$ while $10\%$ of U sells for $100$, so the sure profit is $100-90=10$.`,
        ],
        checks: [
          { expr: "Rational(1,10)*(150-50)+Rational(1,10)*50", expect: "15" },
          { expr: "Rational(1,10)*1000-(Rational(1,10)*400+Rational(1,10)*500)", expect: "10" },
        ],
      },
    ],
  },
  {
    id: "mm-co-thue",
    area: "cau-truc-von",
    title: ["Modigliani–Miller khi có thuế doanh nghiệp: lá chắn thuế", "Modigliani–Miller with corporate taxes: the tax shield"],
    giaiThich: {
      vi: [
        R`Khi có thuế thu nhập doanh nghiệp với thuế suất $T_c$, lãi vay được trừ trước khi tính thuế, còn cổ tức thì không. Mỗi năm công ty có nợ nộp ít thuế hơn một khoản $T_c\cdot r_D D$, gọi là lá chắn thuế. Tổng dòng tiền về cho chủ nợ và cổ đông vì thế lớn hơn của công ty không nợ đúng bằng khoản ấy.`,
        R`Nếu nợ là vĩnh viễn và lá chắn thuế rủi ro ngang với nợ, giá trị hiện tại của lá chắn thuế là $\frac{T_c r_D D}{r_D}=T_cD$. Mệnh đề I khi có thuế: $V_L=V_U+T_cD$. Tiếp tục ví dụ với $T_c=20\%$: công ty U có EBIT $150$, nộp thuế $30$, còn $120$; với chi phí vốn $r_U=12\%$ thì $V_U=\frac{120}{0{,}12}=1000$. Công ty L nợ $500$ lãi $10\%$, nên $V_L=1000+0{,}2\cdot 500=1100$ và cổ phần $E=600$.`,
        R`Kiểm tra bằng dòng tiền: L trả lãi $50$, lợi nhuận trước thuế $100$, thuế $20$, cổ đông nhận $80$. Tổng cho chủ nợ và cổ đông là $80+50=130=120+10$, đúng bằng dòng tiền của U cộng lá chắn thuế $0{,}2\cdot 50=10$.`,
        R`Mệnh đề II khi có thuế: $r_E=r_U+\frac{D}{E}\left(1-T_c\right)\left(r_U-r_D\right)$. Ở ví dụ, $r_E=12\%+\frac{500}{600}\cdot 0{,}8\cdot 2\%=\frac{80}{600}\approx 13{,}33\%$, khớp với $\frac{80}{600}$ tính từ dòng tiền. Phần rủi ro cổ đông gánh thêm nhỏ hơn trường hợp không thuế, vì nhà nước chia một phần chi phí lãi vay.`,
        R`Chi phí vốn bình quân sau thuế là $WACC=\frac{E}{V}r_E+\frac{D}{V}r_D(1-T_c)=\frac{80+40}{1100}\approx 10{,}91\%$, và cũng bằng $r_U\left(1-T_c\frac{D}{V}\right)$. WACC giảm khi nợ tăng, nên nếu chỉ xét thuế thì công ty càng vay càng có lợi. Điều đó trái với thực tế, và chính chi phí kiệt quệ tài chính ở chuyên đề sau giải thích vì sao.`,
      ],
      en: [
        R`With a corporate tax rate $T_c$, interest is deducted before tax but dividends are not. Each year a levered firm pays less tax by $T_c\cdot r_D D$, called the tax shield. Total cash flow to creditors and shareholders is larger than the unlevered firm's by exactly that amount.`,
        R`If the debt is permanent and the tax shield is as risky as the debt, its present value is $\frac{T_c r_D D}{r_D}=T_cD$. Proposition I with taxes: $V_L=V_U+T_cD$. Continue the example with $T_c=20\%$: firm U has EBIT $150$, pays tax $30$ and keeps $120$; with cost of capital $r_U=12\%$, $V_U=\frac{120}{0.12}=1000$. Firm L borrows $500$ at $10\%$, so $V_L=1000+0.2\cdot 500=1100$ and equity $E=600$.`,
        R`Check with cash flows: L pays interest $50$, profit before tax $100$, tax $20$, shareholders get $80$. Creditors and shareholders together get $80+50=130=120+10$, exactly U's cash flow plus the tax shield $0.2\cdot 50=10$.`,
        R`Proposition II with taxes: $r_E=r_U+\frac{D}{E}\left(1-T_c\right)\left(r_U-r_D\right)$. In the example $r_E=12\%+\frac{500}{600}\cdot 0.8\cdot 2\%=\frac{80}{600}\approx 13.33\%$, matching $\frac{80}{600}$ from the cash flows. Shareholders take on less extra risk than without taxes, because the state shares part of the interest cost.`,
        R`The after-tax weighted average cost of capital is $WACC=\frac{E}{V}r_E+\frac{D}{V}r_D(1-T_c)=\frac{80+40}{1100}\approx 10.91\%$, which also equals $r_U\left(1-T_c\frac{D}{V}\right)$. WACC falls as debt rises, so looking at taxes alone, more borrowing is always better. That contradicts practice, and the financial distress costs in the next topic explain why.`,
      ],
    },
    ungDung: [
      "Tính phần giá trị mà lãi vay được trừ thuế mang lại cho doanh nghiệp, giải thích vì sao các công ty có lợi nhuận ổn định thường vay nhiều hơn, và dùng WACC sau thuế để chiết khấu dòng tiền dự án.",
      "Measure the value created by deductible interest, explain why firms with steady profits tend to borrow more, and use the after-tax WACC to discount project cash flows.",
    ],
    kyNang: [
      "Theo dõi một dòng tiền qua từng bước thuế, định giá một dòng tiền đều vĩnh viễn, và kiểm một công thức bằng hai cách tính độc lập.",
      "Follow a cash flow through each tax step, value a level perpetuity, and check a formula by two independent calculations.",
    ],
    luyen: [
      {
        q: "Với công ty U như trên (giá trị 1000, chi phí vốn 12%, thuế suất 20%), công ty L vay 800 với lãi 10%. Tính giá trị công ty L, giá trị cổ phần, và lợi suất cổ phần theo dòng tiền và theo MM II.",
        qEn: "With firm U as above (value 1000, cost of capital 12%, tax rate 20%), firm L borrows 800 at 10%. Find firm L's value, its equity value, and the equity return from cash flows and from MM II.",
        answer: R`Ta có $V_L=1160$, cổ phần $360$, và $r_E=\frac{56}{360}\approx 15{,}56\%$ theo cả hai cách.`,
        answerEn: R`We get $V_L=1160$, equity $360$, and $r_E=\frac{56}{360}\approx 15.56\%$ by both methods.`,
        steps: [
          R`Lá chắn thuế có giá trị $0{,}2\cdot 800=160$, nên $V_L=1160$ và $E=1160-800=360$.`,
          R`Lãi vay $80$, lợi nhuận trước thuế $70$, thuế $14$, cổ đông nhận $56$, nên $r_E=\frac{56}{360}$.`,
          R`Dùng mệnh đề MM II, $r_E=12\%+\frac{800}{360}\cdot 0{,}8\cdot 2\%=\frac{56}{360}$.`,
        ],
        stepsEn: [
          R`The tax shield is worth $0.2\cdot 800=160$, so $V_L=1160$ and $E=1160-800=360$.`,
          R`Interest is $80$, profit before tax $70$, tax $14$, shareholders get $56$, so $r_E=\frac{56}{360}$.`,
          R`By MM II, $r_E=12\%+\frac{800}{360}\cdot 0.8\cdot 2\%=\frac{56}{360}$.`,
        ],
        checks: [
          { expr: "(150-80)*Rational(8,10)", expect: "56" },
          { expr: "Rational(12,100)+Rational(800,360)*Rational(8,10)*Rational(2,100)", expect: "Rational(56,360)" },
        ],
      },
      {
        q: "Với số liệu của công ty L nợ 800 ở bài trên, tính WACC sau thuế bằng hai cách và so với trường hợp nợ 500.",
        qEn: "Using firm L with debt 800 from the previous exercise, compute the after-tax WACC in two ways and compare with the debt 500 case.",
        answer: R`WACC bằng $\frac{120}{1160}\approx 10{,}34\%$, thấp hơn mức $10{,}91\%$ khi nợ $500$.`,
        answerEn: R`WACC is $\frac{120}{1160}\approx 10.34\%$, lower than $10.91\%$ with debt $500$.`,
        steps: [
          R`Cách một: $WACC=\frac{360}{1160}\cdot\frac{56}{360}+\frac{800}{1160}\cdot 10\%\cdot 0{,}8=\frac{56+64}{1160}$.`,
          R`Cách hai: $WACC=12\%\left(1-0{,}2\cdot\frac{800}{1160}\right)=\frac{120}{1160}$, và nợ nhiều hơn cho WACC thấp hơn.`,
        ],
        stepsEn: [
          R`Method one: $WACC=\frac{360}{1160}\cdot\frac{56}{360}+\frac{800}{1160}\cdot 10\%\cdot 0.8=\frac{56+64}{1160}$.`,
          R`Method two: $WACC=12\%\left(1-0.2\cdot\frac{800}{1160}\right)=\frac{120}{1160}$, and more debt gives a lower WACC.`,
        ],
        checks: [
          { expr: "Rational(360,1160)*Rational(56,360)+Rational(800,1160)*Rational(10,100)*Rational(8,10)", expect: "Rational(120,1160)" },
          { expr: "Rational(12,100)*(1-Rational(2,10)*Rational(800,1160))", expect: "Rational(120,1160)" },
        ],
      },
    ],
  },
  {
    id: "ly-thuyet-danh-doi",
    area: "cau-truc-von",
    title: ["Chi phí kiệt quệ tài chính và lý thuyết đánh đổi", "Financial distress costs and the trade-off theory"],
    giaiThich: {
      vi: [
        R`Nợ càng nhiều thì khả năng công ty không trả nổi lãi và gốc càng cao. Khi đó phát sinh chi phí kiệt quệ tài chính: chi phí trực tiếp như luật sư, tòa án khi phá sản, và chi phí gián tiếp như mất khách hàng, nhà cung cấp đòi trả tiền ngay, nhân viên giỏi bỏ đi, phải bán rẻ tài sản.`,
        R`Lý thuyết đánh đổi cộng cả hai mặt: $V_L=V_U+T_cD-PV(\text{kd})$, trong đó $PV(\text{kd})$ là giá trị hiện tại của chi phí kiệt quệ, tăng nhanh dần theo nợ. Ở mức nợ thấp, lá chắn thuế thắng; ở mức nợ cao, chi phí kiệt quệ thắng. Cấu trúc vốn tối ưu nằm ở chỗ lợi ích biên của một đồng nợ thêm bằng chi phí biên của nó.`,
        R`Ví dụ giả định: $V_U=1000$, $T_c=20\%$ và chi phí kiệt quệ có giá trị hiện tại $0{,}0002D^2$. Khi đó $V_L(D)=1000+0{,}2D-0{,}0002D^2$. Đạo hàm $V_L'(D)=0{,}2-0{,}0004D$ bằng $0$ tại $D=500$, và đạo hàm cấp hai âm nên đây là cực đại: $V_L=1000+100-50=1050$.`,
        R`Bài học thực tế: công ty có tài sản hữu hình, dòng tiền ổn định và nộp thuế nhiều (điện, nước, hạ tầng) vay được nhiều; công ty có tài sản vô hình, doanh thu biến động (công nghệ, khởi nghiệp) nên vay ít vì chi phí kiệt quệ của họ tăng nhanh. Đây là cách dùng đạo hàm để tìm cực trị cho một bài toán tài chính thật.`,
      ],
      en: [
        R`The more debt a firm has, the more likely it cannot meet interest and principal. That brings financial distress costs: direct costs such as lawyers and courts in bankruptcy, and indirect costs such as lost customers, suppliers demanding cash up front, good staff leaving and fire-sale asset prices.`,
        R`The trade-off theory adds both sides: $V_L=V_U+T_cD-PV(\text{kd})$, where $PV(\text{kd})$ is the present value of distress costs, which grows faster and faster with debt. At low debt the tax shield wins; at high debt the distress costs win. The optimal capital structure is where the marginal benefit of one more unit of debt equals its marginal cost.`,
        R`A made-up example: $V_U=1000$, $T_c=20\%$ and distress costs with present value $0.0002D^2$. Then $V_L(D)=1000+0.2D-0.0002D^2$. The derivative $V_L'(D)=0.2-0.0004D$ is $0$ at $D=500$, and the second derivative is negative, so this is a maximum: $V_L=1000+100-50=1050$.`,
        R`The practical lesson: firms with tangible assets, steady cash flows and high tax bills (power, water, infrastructure) can borrow a lot; firms with intangible assets and volatile revenue (technology, start-ups) should borrow less because their distress costs rise quickly. This is derivatives used to find an optimum in a real finance problem.`,
      ],
    },
    ungDung: [
      "Giải thích vì sao các ngành khác nhau có tỉ lệ nợ khác nhau, đánh giá một công ty đang vay quá ít hay quá nhiều, và đọc cảnh báo khi lãi vay chiếm phần lớn lợi nhuận hoạt động.",
      "Explain why industries have different debt ratios, judge whether a firm borrows too little or too much, and read the warning when interest eats most of operating profit.",
    ],
    kyNang: [
      "Mô hình hóa lợi ích và chi phí bằng hàm số, tìm cực đại bằng đạo hàm, và diễn giải điều kiện biên bằng lời.",
      "Model benefits and costs as functions, find the maximum with derivatives, and explain the marginal condition in words.",
    ],
    luyen: [
      {
        q: "Một công ty khi không nợ có giá trị 1000 và chịu thuế suất 20%. Chi phí kiệt quệ tài chính có giá trị hiện tại 0,0005·D². Tìm mức nợ tối ưu và giá trị doanh nghiệp lớn nhất.",
        qEn: "A firm is worth 1000 with no debt and faces a 20% tax rate. Financial distress costs have present value 0.0005·D². Find the optimal debt and the largest firm value.",
        answer: R`Nợ tối ưu là $D=200$ và giá trị lớn nhất là $V_L=1020$.`,
        answerEn: R`The optimal debt is $D=200$ and the largest value is $V_L=1020$.`,
        steps: [
          R`Ta có $V_L(D)=1000+0{,}2D-0{,}0005D^2$, nên $V_L'(D)=0{,}2-0{,}001D=0$ khi $D=200$.`,
          R`Đạo hàm cấp hai bằng $-0{,}001<0$ nên là cực đại, và $V_L(200)=1000+40-20=1020$.`,
        ],
        stepsEn: [
          R`We have $V_L(D)=1000+0.2D-0.0005D^2$, so $V_L'(D)=0.2-0.001D=0$ when $D=200$.`,
          R`The second derivative is $-0.001<0$, so this is a maximum, and $V_L(200)=1000+40-20=1020$.`,
        ],
        checks: [
          { expr: "solve(diff(1000+Rational(2,10)*D-Rational(5,10000)*D**2, D), D)[0]", expect: "200" },
          { expr: "1000+Rational(2,10)*200-Rational(5,10000)*200**2", expect: "1020" },
        ],
      },
      {
        q: "Với ví dụ trong bài (chi phí kiệt quệ 0,0002·D²), so sánh giá trị doanh nghiệp khi nợ 300, 500 và 800.",
        qEn: "With the lesson's example (distress costs 0.0002·D²), compare firm value at debt 300, 500 and 800.",
        answer: R`Giá trị lần lượt là $1042$, $1050$ và $1032$, nên mức nợ $500$ cho giá trị cao nhất.`,
        answerEn: R`The values are $1042$, $1050$ and $1032$, so debt $500$ gives the highest value.`,
        steps: [
          R`Ta có $V_L(300)=1000+60-18=1042$ và $V_L(500)=1000+100-50=1050$.`,
          R`Ta có $V_L(800)=1000+160-128=1032$: vay quá mức tối ưu làm mất nhiều giá trị hơn phần lá chắn thuế thu thêm.`,
        ],
        stepsEn: [
          R`We get $V_L(300)=1000+60-18=1042$ and $V_L(500)=1000+100-50=1050$.`,
          R`We get $V_L(800)=1000+160-128=1032$: borrowing past the optimum loses more value than the extra tax shield adds.`,
        ],
        checks: [
          { expr: "1000+Rational(2,10)*300-Rational(2,10000)*300**2", expect: "1042" },
          { expr: "1000+Rational(2,10)*800-Rational(2,10000)*800**2", expect: "1032" },
        ],
      },
    ],
  },
];
