/**
 * Chuyên đề Hóa học theo chương trình GDPT 2018: tính theo phương trình (lớp 10),
 * tốc độ phản ứng (lớp 10), cân bằng hóa học (lớp 11) và hóa hữu cơ (lớp 11 và 12).
 * Khối lượng mol làm tròn như trong sách giáo khoa. Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const hoa: ChuyenDe[] = [
  {
    id: "chat-du-hieu-suat",
    area: "hoa",
    title: ["Lớp 10 · Tính theo phương trình: chất dư và hiệu suất", "Grade 10 · Reaction stoichiometry: excess reagent and yield"],
    giaiThich: {
      vi: [
        R`Phương trình hóa học đã cân bằng cho tỉ lệ số mol, không phải tỉ lệ khối lượng. Với $2\mathrm{H_2}+\mathrm{O_2}\to2\mathrm{H_2O}$, cứ $2$ mol hydrogen phản ứng với $1$ mol oxygen tạo $2$ mol nước. Vì vậy bước đầu luôn là đổi khối lượng sang mol bằng $n=\dfrac mM$.`,
        R`Khi cho biết lượng của hai chất tham gia, chia số mol mỗi chất cho hệ số của nó trong phương trình. Chất có thương nhỏ hơn hết trước, gọi là chất hạn chế; chất kia còn dư. Mọi sản phẩm phải tính theo chất hạn chế.`,
        R`Lượng tính được theo phương trình là lượng lí thuyết. Thực tế thường thu ít hơn vì phản ứng không hoàn toàn hoặc hao hụt. Hiệu suất $H=\dfrac{m_{tt}}{m_{lt}}\cdot100\%$ với $m_{tt}$ là lượng thực tế, $m_{lt}$ là lượng lí thuyết, luôn không vượt quá $100\%$.`,
        R`Khi cần tính lượng chất ban đầu để thu được một lượng sản phẩm với hiệu suất $H$, chia cho $H$ chứ không nhân: cần nhiều nguyên liệu hơn mức lí thuyết.`,
      ],
      en: [
        R`A balanced equation gives mole ratios, not mass ratios. In $2\mathrm{H_2}+\mathrm{O_2}\to2\mathrm{H_2O}$, $2$ mol of hydrogen react with $1$ mol of oxygen to give $2$ mol of water. So the first step is always to convert mass to moles with $n=\dfrac mM$.`,
        R`When amounts of two reactants are given, divide each one's moles by its coefficient in the equation. The smaller quotient runs out first and is the limiting reagent; the other is in excess. Every product is computed from the limiting reagent.`,
        R`The amount computed from the equation is the theoretical yield. In practice less is obtained because reactions are incomplete or material is lost. The percentage yield is $H=\dfrac{m_a}{m_t}\cdot100\%$, with $m_a$ the actual and $m_t$ the theoretical amount, and never exceeds $100\%$.`,
        R`To find how much starting material is needed for a given product at yield $H$, divide by $H$ instead of multiplying: more material than the theoretical amount is needed.`,
      ],
    },
    ungDung: [
      "Tính nguyên liệu cho một mẻ sản xuất vôi, phân bón hay xà phòng, biết chất nào hết trước để không lãng phí, và giải dạng bài chất dư thường gặp trong đề Hóa.",
      "Work out raw materials for a batch of lime, fertiliser or soap, know which reagent runs out first to avoid waste, and solve the excess-reagent questions common in chemistry exams.",
    ],
    kyNang: [
      "Đổi giữa khối lượng và số mol, so sánh tỉ lệ để tìm yếu tố hạn chế và phân biệt giá trị lí thuyết với giá trị thực tế.",
      "Convert between mass and moles, compare ratios to find the limiting factor and tell theoretical values from actual ones.",
    ],
    luyen: [
      {
        q: R`Đốt $4\ \mathrm g$ khí hydrogen trong bình chứa $48\ \mathrm g$ khí oxygen. Chất nào còn dư và dư bao nhiêu gam? Tính khối lượng nước tạo thành ($\mathrm H=1$, $\mathrm O=16$).`,
        qEn: R`Burn $4\ \mathrm g$ of hydrogen in a vessel with $48\ \mathrm g$ of oxygen. Which gas is left over and by how many grams? Find the mass of water formed ($\mathrm H=1$, $\mathrm O=16$).`,
        answer: R`Oxygen dư $16\ \mathrm g$; thu được $36\ \mathrm g$ nước.`,
        answerEn: R`Oxygen is in excess by $16\ \mathrm g$; $36\ \mathrm g$ of water forms.`,
        steps: [
          R`Đổi ra số mol: $n_{\mathrm{H_2}}=4/2=2$, $n_{\mathrm{O_2}}=48/32=1{,}5$.`,
          R`Chia cho hệ số: $2/2=1$ và $1{,}5/1=1{,}5$. Hydrogen hết trước, chỉ cần $1$ mol oxygen nên oxygen dư $0{,}5$ mol, tức $16\ \mathrm g$.`,
          R`Nước tính theo hydrogen: $2$ mol, khối lượng $2\cdot18=36\ \mathrm g$. Kiểm khối lượng: $4+48=36+16$.`,
        ],
        stepsEn: [
          R`$n_{\mathrm{H_2}}=4/2=2$ mol, $n_{\mathrm{O_2}}=48/32=1.5$ mol.`,
          R`Divide by coefficients: $2/2=1$ and $1.5/1=1.5$. Hydrogen runs out first and needs only $1$ mol of oxygen, so $0.5$ mol, or $16\ \mathrm g$, of oxygen remains.`,
          R`Water follows hydrogen: $2$ mol, mass $2\cdot18=36\ \mathrm g$. Mass check: $4+48=36+16$.`,
        ],
        checks: [
          { expr: "(Rational(48,32) - Rational(4,2)/2)*32", expect: "16" },
          { expr: "Rational(4,2)*18", expect: "36" },
          { expr: "4 + 48 - 36", expect: "16" },
        ],
      },
      {
        q: R`Nung $50\ \mathrm g$ đá vôi $\mathrm{CaCO_3}$ thu được $22{,}4\ \mathrm g$ vôi sống $\mathrm{CaO}$. Tính hiệu suất phản ứng ($\mathrm{Ca}=40$, $\mathrm C=12$, $\mathrm O=16$).`,
        qEn: R`Heating $50\ \mathrm g$ of limestone $\mathrm{CaCO_3}$ gives $22.4\ \mathrm g$ of quicklime $\mathrm{CaO}$. Find the percentage yield ($\mathrm{Ca}=40$, $\mathrm C=12$, $\mathrm O=16$).`,
        answer: R`Hiệu suất $80\%$.`,
        answerEn: R`The yield is $80\%$.`,
        steps: [
          R`$\mathrm{CaCO_3}\to\mathrm{CaO}+\mathrm{CO_2}$, tỉ lệ mol $1:1$. $n_{\mathrm{CaCO_3}}=50/100=0{,}5$ mol.`,
          R`Lí thuyết thu $0{,}5$ mol $\mathrm{CaO}$, tức $0{,}5\cdot56=28\ \mathrm g$.`,
          R`Hiệu suất $H=22{,}4/28=0{,}8=80\%$.`,
        ],
        stepsEn: [
          R`$\mathrm{CaCO_3}\to\mathrm{CaO}+\mathrm{CO_2}$, mole ratio $1:1$. $n_{\mathrm{CaCO_3}}=50/100=0.5$ mol.`,
          R`Theory gives $0.5$ mol of $\mathrm{CaO}$, or $0.5\cdot56=28\ \mathrm g$.`,
          R`$H=22.4/28=0.8=80\%$.`,
        ],
        checks: [{ expr: "Rational(224,10)/(Rational(50,100)*56)", expect: "Rational(4,5)" }],
      },
    ],
  },
  {
    id: "toc-do-phan-ung",
    area: "hoa",
    title: ["Lớp 10 · Tốc độ phản ứng và các yếu tố ảnh hưởng", "Grade 10 · Reaction rate and what affects it"],
    giaiThich: {
      vi: [
        R`Tốc độ trung bình của phản ứng đo độ thay đổi nồng độ theo thời gian, đơn vị $\mathrm{mol/(L\cdot s)}$. Tính theo sản phẩm thì $\bar v=\dfrac{\Delta C}{\Delta t}$; tính theo chất đầu thì $\bar v=-\dfrac{\Delta C}{\Delta t}$. Dấu trừ giúp tốc độ luôn dương vì chất đầu giảm dần.`,
        R`Với phản ứng $a\mathrm A+b\mathrm B\to\dots$, chia tốc độ theo từng chất cho hệ số của nó để có tốc độ chung của phản ứng. Nếu không chia, dùng $\mathrm A$ hay $\mathrm B$ sẽ cho hai con số khác nhau.`,
        R`Tốc độ tăng khi tăng nồng độ, tăng áp suất với chất khí, tăng diện tích tiếp xúc (nghiền nhỏ chất rắn), tăng nhiệt độ và khi có chất xúc tác. Chất xúc tác không bị tiêu hao và không làm thay đổi lượng sản phẩm cuối cùng.`,
        R`Quy tắc Van 't Hoff ước lượng ảnh hưởng của nhiệt độ: tăng $10^\circ\mathrm C$ thì tốc độ tăng $\gamma$ lần, thường $\gamma$ từ $2$ đến $4$. Khi nhiệt độ tăng $\Delta t$ độ, tốc độ nhân với $\gamma^{\Delta t/10}$.`,
      ],
      en: [
        R`The average rate measures how fast concentration changes, in $\mathrm{mol/(L\cdot s)}$. For a product $\bar v=\dfrac{\Delta C}{\Delta t}$; for a reactant $\bar v=-\dfrac{\Delta C}{\Delta t}$. The minus sign keeps the rate positive because reactants are used up.`,
        R`For $a\mathrm A+b\mathrm B\to\dots$, divide each substance's rate by its coefficient to get a single rate for the reaction. Otherwise $\mathrm A$ and $\mathrm B$ give two different numbers.`,
        R`The rate rises with higher concentration, higher pressure for gases, larger surface area (grinding solids), higher temperature and a catalyst. A catalyst is not used up and does not change the final amount of product.`,
        R`The Van 't Hoff rule estimates the effect of temperature: each $10^\circ\mathrm C$ rise multiplies the rate by $\gamma$, usually between $2$ and $4$. A rise of $\Delta t$ degrees multiplies the rate by $\gamma^{\Delta t/10}$.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao thức ăn để tủ lạnh lâu hỏng, vì sao nồi áp suất nấu nhanh, vì sao than tổ ong có lỗ, và vai trò của bộ xúc tác trong ống xả xe máy.",
      "See why food keeps longer in the fridge, why a pressure cooker is faster, why honeycomb coal briquettes have holes, and what the catalytic converter in an exhaust does.",
    ],
    kyNang: [
      "Tính tốc độ thay đổi trung bình, làm việc với lũy thừa có số mũ phân số và liên hệ một quy luật toán học với hiện tượng đời sống.",
      "Compute an average rate of change, work with fractional exponents and connect a mathematical rule to everyday observations.",
    ],
    luyen: [
      {
        q: R`Trong phản ứng $\mathrm{Br_2}+\mathrm{HCOOH}\to2\mathrm{HBr}+\mathrm{CO_2}$, nồng độ bromine giảm từ $0{,}20$ xuống $0{,}12\ \mathrm{mol/L}$ sau $40$ giây. Tính tốc độ trung bình của phản ứng và tốc độ tạo thành $\mathrm{HBr}$.`,
        qEn: R`In $\mathrm{Br_2}+\mathrm{HCOOH}\to2\mathrm{HBr}+\mathrm{CO_2}$, the bromine concentration falls from $0.20$ to $0.12\ \mathrm{mol/L}$ in $40$ seconds. Find the average reaction rate and the rate at which $\mathrm{HBr}$ forms.`,
        answer: R`Tốc độ phản ứng $0{,}002\ \mathrm{mol/(L\cdot s)}$; $\mathrm{HBr}$ tạo thành với tốc độ $0{,}004\ \mathrm{mol/(L\cdot s)}$.`,
        answerEn: R`The reaction rate is $0.002\ \mathrm{mol/(L\cdot s)}$; $\mathrm{HBr}$ forms at $0.004\ \mathrm{mol/(L\cdot s)}$.`,
        steps: [
          R`Brom giảm $0{,}20-0{,}12=0{,}08\ \mathrm{mol/L}$.`,
          R`Hệ số của bromine là $1$ nên tốc độ phản ứng là $0{,}08/40=0{,}002\ \mathrm{mol/(L\cdot s)}$.`,
          R`Hệ số của $\mathrm{HBr}$ là $2$ nên nó tạo thành nhanh gấp đôi: $0{,}004\ \mathrm{mol/(L\cdot s)}$.`,
        ],
        stepsEn: [
          R`Bromine drops by $0.20-0.12=0.08\ \mathrm{mol/L}$.`,
          R`Bromine's coefficient is $1$, so the reaction rate is $0.08/40=0.002\ \mathrm{mol/(L\cdot s)}$.`,
          R`$\mathrm{HBr}$ has coefficient $2$, so it forms twice as fast: $0.004\ \mathrm{mol/(L\cdot s)}$.`,
        ],
        checks: [
          { expr: "(Rational(20,100)-Rational(12,100))/40", expect: "Rational(2,1000)" },
          { expr: "2*(Rational(20,100)-Rational(12,100))/40", expect: "Rational(4,1000)" },
        ],
      },
      {
        q: R`Một phản ứng có $\gamma=2$. Khi tăng nhiệt độ từ $30^\circ\mathrm C$ lên $60^\circ\mathrm C$ thì tốc độ tăng bao nhiêu lần? Nếu ở $30^\circ\mathrm C$ phản ứng mất $16$ phút thì ở $60^\circ\mathrm C$ mất bao lâu?`,
        qEn: R`A reaction has $\gamma=2$. By what factor does its rate grow from $30^\circ\mathrm C$ to $60^\circ\mathrm C$? If it takes $16$ minutes at $30^\circ\mathrm C$, how long at $60^\circ\mathrm C$?`,
        answer: R`Tốc độ tăng $8$ lần; thời gian còn $2$ phút.`,
        answerEn: R`The rate grows $8$ times; the time drops to $2$ minutes.`,
        steps: [
          R`Nhiệt độ tăng $30$ độ, tức $3$ lần $10$ độ.`,
          R`Tốc độ nhân với $2^{30/10}=2^3=8$.`,
          R`Thời gian tỉ lệ nghịch với tốc độ: $16/8=2$ phút.`,
        ],
        stepsEn: [
          R`The temperature rises by $30$ degrees, three steps of $10$.`,
          R`The rate is multiplied by $2^{30/10}=2^3=8$.`,
          R`Time is inversely proportional to rate: $16/8=2$ minutes.`,
        ],
        checks: [
          { expr: "2**((60-30)/10)", expect: "8" },
          { expr: "16/2**3", expect: "2" },
        ],
      },
    ],
  },
  {
    id: "can-bang-hoa-hoc",
    area: "hoa",
    title: ["Lớp 11 · Cân bằng hóa học và hằng số cân bằng", "Grade 11 · Chemical equilibrium and the equilibrium constant"],
    giaiThich: {
      vi: [
        R`Phản ứng thuận nghịch $\rightleftharpoons$ xảy ra theo cả hai chiều. Khi tốc độ chiều thuận bằng tốc độ chiều nghịch, nồng độ các chất không đổi nữa dù phản ứng vẫn diễn ra: đó là cân bằng động.`,
        R`Với $a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D$, hằng số cân bằng $K_C=\dfrac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}$ dùng nồng độ lúc cân bằng. Chất rắn và nước làm dung môi không có mặt trong biểu thức. $K_C$ chỉ phụ thuộc nhiệt độ.`,
        R`Để tìm nồng độ lúc cân bằng, lập bảng ba dòng: ban đầu, phản ứng (theo ẩn $x$ nhân hệ số), cân bằng. Thay dòng cân bằng vào biểu thức $K_C$ rồi giải phương trình theo $x$, chỉ nhận nghiệm làm mọi nồng độ không âm.`,
        R`Nguyên lý Le Chatelier: khi bị tác động từ bên ngoài, cân bằng chuyển dịch theo chiều làm giảm tác động đó. Thêm chất đầu thì cân bằng dịch sang phải; tăng áp suất thì dịch về phía ít phân tử khí hơn; tăng nhiệt độ thì dịch theo chiều thu nhiệt. Chất xúc tác không làm cân bằng chuyển dịch.`,
      ],
      en: [
        R`A reversible reaction $\rightleftharpoons$ runs both ways. When the forward and reverse rates are equal, concentrations stop changing although reaction continues: this is a dynamic equilibrium.`,
        R`For $a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D$, the equilibrium constant $K_C=\dfrac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}$ uses equilibrium concentrations. Solids and solvent water are left out. $K_C$ depends only on temperature.`,
        R`To find equilibrium concentrations, build a three-row table: initial, change (an unknown $x$ times each coefficient), equilibrium. Substitute the equilibrium row into $K_C$ and solve for $x$, keeping only the root that makes every concentration nonnegative.`,
        R`Le Chatelier's principle: when disturbed, an equilibrium shifts to reduce the disturbance. Adding a reactant shifts it to the right; raising pressure shifts it towards fewer gas molecules; raising temperature shifts it in the endothermic direction. A catalyst does not shift the equilibrium.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao nhà máy sản xuất ammonia chạy ở áp suất cao, vì sao nước ngọt có ga sủi bọt khi mở nắp, và giải các câu cân bằng hóa học lớp 11.",
      "Understand why ammonia plants run at high pressure and why fizzy drinks bubble when opened, and solve grade 11 equilibrium questions.",
    ],
    kyNang: [
      "Lập bảng biến thiên theo một ẩn, giải phương trình bậc hai và chọn nghiệm có nghĩa vật lý.",
      "Set up a change table in one unknown, solve a quadratic and choose the physically meaningful root.",
    ],
    luyen: [
      {
        q: R`Cho cân bằng $\mathrm{H_2}+\mathrm{I_2}\rightleftharpoons2\mathrm{HI}$. Lúc cân bằng $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}1\ \mathrm{mol/L}$ và $[\mathrm{HI}]=0{,}8\ \mathrm{mol/L}$. Tính $K_C$.`,
        qEn: R`For $\mathrm{H_2}+\mathrm{I_2}\rightleftharpoons2\mathrm{HI}$ at equilibrium, $[\mathrm{H_2}]=[\mathrm{I_2}]=0.1\ \mathrm{mol/L}$ and $[\mathrm{HI}]=0.8\ \mathrm{mol/L}$. Find $K_C$.`,
        answer: R`$K_C=64$, cân bằng nghiêng hẳn về phía tạo $\mathrm{HI}$.`,
        answerEn: R`$K_C=64$; the equilibrium lies well towards $\mathrm{HI}$.`,
        steps: [
          R`$K_C=\dfrac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]}$, có bình phương vì hệ số của $\mathrm{HI}$ là $2$.`,
          R`Thay số: $K_C=\dfrac{0{,}8^2}{0{,}1\cdot0{,}1}=\dfrac{0{,}64}{0{,}01}=64$.`,
        ],
        stepsEn: [
          R`$K_C=\dfrac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]}$, squared because $\mathrm{HI}$ has coefficient $2$.`,
          R`$K_C=\dfrac{0.8^2}{0.1\cdot0.1}=\dfrac{0.64}{0.01}=64$.`,
        ],
        checks: [{ expr: "Rational(8,10)**2/(Rational(1,10)*Rational(1,10))", expect: "64" }],
      },
      {
        q: R`Với $\mathrm{H_2}+\mathrm{I_2}\rightleftharpoons2\mathrm{HI}$ có $K_C=64$ ở cùng nhiệt độ, cho vào bình $1\ \mathrm L$ đúng $1$ mol $\mathrm{H_2}$ và $1$ mol $\mathrm{I_2}$. Tính nồng độ $\mathrm{HI}$ lúc cân bằng.`,
        qEn: R`With $K_C=64$ for $\mathrm{H_2}+\mathrm{I_2}\rightleftharpoons2\mathrm{HI}$ at the same temperature, put exactly $1$ mol of $\mathrm{H_2}$ and $1$ mol of $\mathrm{I_2}$ in a $1\ \mathrm L$ vessel. Find $[\mathrm{HI}]$ at equilibrium.`,
        answer: R`Nồng độ $[\mathrm{HI}]=1{,}6\ \mathrm{mol/L}$.`,
        answerEn: R`$[\mathrm{HI}]=1.6\ \mathrm{mol/L}$.`,
        steps: [
          R`Gọi $x$ là nồng độ $\mathrm{H_2}$ phản ứng. Cân bằng: $[\mathrm{H_2}]=[\mathrm{I_2}]=1-x$, $[\mathrm{HI}]=2x$.`,
          R`$\dfrac{(2x)^2}{(1-x)^2}=64$. Hai vế dương nên lấy căn: $\dfrac{2x}{1-x}=8$, suy ra $x=0{,}8$.`,
          R`Nghiệm $\dfrac{2x}{1-x}=-8$ cho $x>1$, làm nồng độ âm nên loại. Vậy $[\mathrm{HI}]=1{,}6\ \mathrm{mol/L}$.`,
        ],
        stepsEn: [
          R`Let $x$ be the $\mathrm{H_2}$ that reacts. At equilibrium $[\mathrm{H_2}]=[\mathrm{I_2}]=1-x$ and $[\mathrm{HI}]=2x$.`,
          R`$\dfrac{(2x)^2}{(1-x)^2}=64$. Both sides are positive, so take roots: $\dfrac{2x}{1-x}=8$, giving $x=0.8$.`,
          R`The root of $\dfrac{2x}{1-x}=-8$ has $x>1$ and makes concentrations negative, so reject it. Thus $[\mathrm{HI}]=1.6\ \mathrm{mol/L}$.`,
        ],
        checks: [
          { expr: "(2*Rational(4,5))**2/(1-Rational(4,5))**2", expect: "64" },
          { expr: "2*Rational(4,5)", expect: "Rational(8,5)" },
        ],
      },
    ],
  },
  {
    id: "huu-co",
    area: "hoa",
    title: ["Lớp 11–12 · Hóa hữu cơ: lập công thức phân tử, đốt cháy và lên men", "Grades 11–12 · Organic chemistry: molecular formulas, combustion and fermentation"],
    giaiThich: {
      vi: [
        R`Từ phần trăm khối lượng các nguyên tố và khối lượng mol $M$, số nguyên tử của nguyên tố X trong phân tử là $\dfrac{M\cdot\%\mathrm X}{100\cdot A_{\mathrm X}}$ với $A_{\mathrm X}$ là nguyên tử khối. Kết quả phải là số nguyên; nếu không, kiểm tra lại số liệu.`,
        R`Đốt cháy hoàn toàn hợp chất chứa C, H (và có thể O) cho $\mathrm{CO_2}$ và $\mathrm{H_2O}$. Bảo toàn nguyên tố: $n_{\mathrm C}=n_{\mathrm{CO_2}}$, $n_{\mathrm H}=2n_{\mathrm{H_2O}}$. Với alkane $\mathrm{C_nH_{2n+2}}$ luôn có $n_{\mathrm{H_2O}}>n_{\mathrm{CO_2}}$ và $n_{\text{alkane}}=n_{\mathrm{H_2O}}-n_{\mathrm{CO_2}}$.`,
        R`Lên men rượu biến glucose thành ethanol: $\mathrm{C_6H_{12}O_6}\to2\mathrm{C_2H_5OH}+2\mathrm{CO_2}$. Một mol glucose ($180\ \mathrm g$) cho tối đa $2$ mol ethanol ($92\ \mathrm g$). Hiệu suất lên men thường dưới $100\%$ vì men còn dùng đường để sống.`,
        R`Ester tạo thành từ carboxylic acid và alcohol: $\mathrm{RCOOH}+\mathrm{R'OH}\rightleftharpoons\mathrm{RCOOR'}+\mathrm{H_2O}$. Phản ứng thuận nghịch nên hiệu suất bị giới hạn bởi cân bằng, không đạt $100\%$ dù để lâu.`,
      ],
      en: [
        R`From the mass percentages of the elements and the molar mass $M$, the number of atoms of element X per molecule is $\dfrac{M\cdot\%\mathrm X}{100\cdot A_{\mathrm X}}$, where $A_{\mathrm X}$ is the atomic mass. It must be a whole number; if not, recheck the data.`,
        R`Complete combustion of a compound of C, H (and possibly O) gives $\mathrm{CO_2}$ and $\mathrm{H_2O}$. Conserve atoms: $n_{\mathrm C}=n_{\mathrm{CO_2}}$ and $n_{\mathrm H}=2n_{\mathrm{H_2O}}$. For an alkane $\mathrm{C_nH_{2n+2}}$ there is always more water than carbon dioxide, and $n_{\text{alkane}}=n_{\mathrm{H_2O}}-n_{\mathrm{CO_2}}$.`,
        R`Alcoholic fermentation turns glucose into ethanol: $\mathrm{C_6H_{12}O_6}\to2\mathrm{C_2H_5OH}+2\mathrm{CO_2}$. One mole of glucose ($180\ \mathrm g$) gives at most $2$ mol of ethanol ($92\ \mathrm g$). The yield is usually below $100\%$ because the yeast also uses sugar to live.`,
        R`An ester forms from a carboxylic acid and an alcohol: $\mathrm{RCOOH}+\mathrm{R'OH}\rightleftharpoons\mathrm{RCOOR'}+\mathrm{H_2O}$. Being reversible, its yield is capped by equilibrium and never reaches $100\%$ however long you wait.`,
      ],
    },
    ungDung: [
      "Hiểu cách người ta xác định công thức một chất lạ trong phòng thí nghiệm, tính lượng cồn từ một mẻ nấu rượu hay ủ men, và giải nhóm câu hữu cơ chiếm phần lớn đề Hóa lớp 12.",
      "See how chemists identify an unknown compound, estimate the alcohol from a batch of fermentation, and solve the organic questions that make up much of the grade 12 chemistry exam.",
    ],
    kyNang: [
      "Dùng bảo toàn nguyên tố như một bất biến, đổi giữa phần trăm, khối lượng và số mol, và kiểm tra kết quả phải là số nguyên.",
      "Use conservation of atoms as an invariant, convert between percentages, masses and moles, and check that a count comes out whole.",
    ],
    luyen: [
      {
        q: R`Một acid hữu cơ có $M=60\ \mathrm{g/mol}$, chứa $40\%$ C, $\tfrac{20}{3}\%\approx6{,}67\%$ H, còn lại là O theo khối lượng. Tìm công thức phân tử.`,
        qEn: R`An organic acid has $M=60\ \mathrm{g/mol}$ and contains by mass $40\%$ C, $\tfrac{20}{3}\%\approx6.67\%$ H and the rest O. Find its molecular formula.`,
        answer: R`$\mathrm{C_2H_4O_2}$, chính là acetic acid $\mathrm{CH_3COOH}$.`,
        answerEn: R`$\mathrm{C_2H_4O_2}$, which is acetic acid $\mathrm{CH_3COOH}$.`,
        steps: [
          R`Số C: $\dfrac{60\cdot40}{100\cdot12}=2$. Số H: $\dfrac{60\cdot20/3}{100\cdot1}=4$.`,
          R`Oxygen chiếm $100-40-\tfrac{20}{3}=\tfrac{160}{3}\%$. Số O: $\dfrac{60\cdot160/3}{100\cdot16}=2$.`,
          R`Kiểm lại: $2\cdot12+4\cdot1+2\cdot16=60$.`,
        ],
        stepsEn: [
          R`Carbon: $\dfrac{60\cdot40}{100\cdot12}=2$. Hydrogen: $\dfrac{60\cdot20/3}{100\cdot1}=4$.`,
          R`Oxygen is $100-40-\tfrac{20}{3}=\tfrac{160}{3}\%$. Oxygen atoms: $\dfrac{60\cdot160/3}{100\cdot16}=2$.`,
          R`Check: $2\cdot12+4\cdot1+2\cdot16=60$.`,
        ],
        checks: [
          { expr: "60*40/(100*12)", expect: "2" },
          { expr: "60*Rational(20,3)/100", expect: "4" },
          { expr: "60*(100-40-Rational(20,3))/(100*16)", expect: "2" },
        ],
      },
      {
        q: R`Đốt cháy hoàn toàn $0{,}1$ mol một alkane thu được $0{,}3$ mol $\mathrm{CO_2}$. Tìm công thức alkane và số mol nước tạo thành.`,
        qEn: R`Burning $0.1$ mol of an alkane completely gives $0.3$ mol of $\mathrm{CO_2}$. Find the alkane and the moles of water formed.`,
        answer: R`Propane $\mathrm{C_3H_8}$; tạo $0{,}4$ mol nước.`,
        answerEn: R`Propane $\mathrm{C_3H_8}$; $0.4$ mol of water forms.`,
        steps: [
          R`Số C trong phân tử: $0{,}3/0{,}1=3$, vậy alkane là $\mathrm{C_3H_8}$.`,
          R`Mỗi phân tử có $8$ nguyên tử H nên cho $4$ phân tử nước: $0{,}1\cdot4=0{,}4$ mol.`,
          R`Kiểm: $n_{\mathrm{H_2O}}-n_{\mathrm{CO_2}}=0{,}4-0{,}3=0{,}1$ đúng bằng số mol alkane.`,
        ],
        stepsEn: [
          R`Carbon atoms per molecule: $0.3/0.1=3$, so the alkane is $\mathrm{C_3H_8}$.`,
          R`Each molecule has $8$ hydrogen atoms and gives $4$ water molecules: $0.1\cdot4=0.4$ mol.`,
          R`Check: $n_{\mathrm{H_2O}}-n_{\mathrm{CO_2}}=0.4-0.3=0.1$, the moles of alkane.`,
        ],
        checks: [
          { expr: "Rational(3,10)/Rational(1,10)", expect: "3" },
          { expr: "Rational(1,10)*(2*3+2)/2", expect: "Rational(2,5)" },
        ],
      },
      {
        q: R`Lên men $360\ \mathrm g$ glucose với hiệu suất $75\%$. Tính khối lượng ethanol thu được ($\mathrm C=12$, $\mathrm H=1$, $\mathrm O=16$).`,
        qEn: R`Ferment $360\ \mathrm g$ of glucose at $75\%$ yield. Find the mass of ethanol obtained ($\mathrm C=12$, $\mathrm H=1$, $\mathrm O=16$).`,
        answer: R`Thu được $138\ \mathrm g$ ethanol.`,
        answerEn: R`$138\ \mathrm g$ of ethanol is obtained.`,
        steps: [
          R`$n_{\mathrm{C_6H_{12}O_6}}=360/180=2$ mol, lí thuyết cho $4$ mol ethanol.`,
          R`Khối lượng lí thuyết: $4\cdot46=184\ \mathrm g$.`,
          R`Nhân hiệu suất: $184\cdot0{,}75=138\ \mathrm g$.`,
        ],
        stepsEn: [
          R`$n_{\mathrm{C_6H_{12}O_6}}=360/180=2$ mol, giving $4$ mol of ethanol in theory.`,
          R`Theoretical mass: $4\cdot46=184\ \mathrm g$.`,
          R`Apply the yield: $184\cdot0.75=138\ \mathrm g$.`,
        ],
        checks: [{ expr: "360/180*2*46*Rational(3,4)", expect: "138" }],
      },
    ],
  },
];
