/**
 * Hóa học theo chương trình GDPT 2018: năng lượng phản ứng (lớp 10), ester, chất béo và xà phòng (lớp 12),
 * pin điện hóa và điện phân (lớp 12). Danh pháp theo sách giáo khoa 2018; thể tích khí ở điều kiện chuẩn
 * ($25^\circ$C, 1 bar) lấy $24{,}79$ L/mol. Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const hoa12: ChuyenDe[] = [
  {
    id: "enthalpy-hess",
    area: "hoa",
    title: ["Lớp 10 · Enthalpy phản ứng, năng lượng liên kết và định luật Hess", "Grade 10 · Reaction enthalpy, bond energy and Hess's law"],
    giaiThich: {
      vi: [
        R`Biến thiên enthalpy $\Delta_rH$ cho biết phản ứng trao đổi bao nhiêu nhiệt ở áp suất không đổi. Phản ứng tỏa nhiệt có $\Delta_rH<0$, thu nhiệt có $\Delta_rH>0$. Giá trị ghi kèm phương trình áp dụng cho đúng các hệ số đã viết và đúng trạng thái của từng chất.`,
        R`Enthalpy tạo thành chuẩn $\Delta_fH^\circ$ là nhiệt khi tạo $1$ mol chất từ đơn chất bền nhất; đơn chất bền như $\mathrm{O_2}$ hay than chì có $\Delta_fH^\circ=0$. Khi biết bảng này: $\Delta_rH^\circ=\sum\Delta_fH^\circ(\text{sp})-\sum\Delta_fH^\circ(\text{cd})$, với sp là sản phẩm, cd là chất đầu, mỗi giá trị nhân với hệ số của chất.`,
        R`Tính từ năng lượng liên kết thì làm ngược lại: $\Delta_rH=\sum E_b(\text{cd})-\sum E_b(\text{sp})$, vì phá liên kết ở chất đầu tốn năng lượng còn tạo liên kết ở sản phẩm giải phóng năng lượng.`,
        R`Định luật Hess: $\Delta H$ chỉ phụ thuộc trạng thái đầu và cuối, không phụ thuộc đường đi. Đảo chiều phương trình thì đổi dấu $\Delta H$, nhân hệ số thì nhân $\Delta H$, cộng phương trình thì cộng $\Delta H$. Chất xúc tác chỉ hạ năng lượng hoạt hóa, không đổi $\Delta H$.`,
      ],
      en: [
        R`The enthalpy change $\Delta_rH$ tells how much heat a reaction exchanges at constant pressure. Exothermic reactions have $\Delta_rH<0$ and endothermic ones $\Delta_rH>0$. The value given with an equation applies to exactly those coefficients and those states.`,
        R`The standard enthalpy of formation $\Delta_fH^\circ$ is the heat for making $1$ mol of a substance from its most stable elements; stable elements such as $\mathrm{O_2}$ or graphite have $\Delta_fH^\circ=0$. With such a table: $\Delta_rH^\circ=\sum\Delta_fH^\circ(\text{products})-\sum\Delta_fH^\circ(\text{reactants})$, each multiplied by its coefficient.`,
        R`From bond energies it goes the other way: $\Delta_rH=\sum E_b(\text{reactants})-\sum E_b(\text{products})$, because breaking bonds in the reactants costs energy and forming bonds in the products releases it.`,
        R`Hess's law: $\Delta H$ depends only on the start and end states, not on the route. Reversing an equation flips the sign of $\Delta H$, multiplying it multiplies $\Delta H$, and adding equations adds their $\Delta H$. A catalyst lowers the activation energy but leaves $\Delta H$ unchanged.`,
      ],
    },
    ungDung: [
      "So sánh nhiên liệu theo nhiệt lượng trên mỗi gam, ước tính gas cần để đun nước, và tính nhiệt của những phản ứng khó đo trực tiếp như đốt than thành CO.",
      "Compare fuels by heat per gram, estimate the gas needed to boil water, and find the heat of reactions that are hard to measure directly, such as burning carbon to CO.",
    ],
    kyNang: [
      "Giữ đúng dấu và hệ số, cộng trừ phương trình như cộng trừ đẳng thức, và đổi giữa kJ/mol với kJ/g.",
      "Keep signs and coefficients straight, add and subtract equations like identities, and convert between kJ/mol and kJ/g.",
    ],
    luyen: [
      {
        q: R`Cho $\Delta_fH^\circ$ của $\mathrm{CO_2}(g)$, $\mathrm{H_2O}(l)$, $\mathrm{CH_4}(g)$ lần lượt là $-393{,}5$; $-285{,}8$; $-74{,}8\ \mathrm{kJ/mol}$. Tính enthalpy đốt cháy methane. Đốt $8\ \mathrm g$ methane tỏa bao nhiêu nhiệt?`,
        qEn: R`Given $\Delta_fH^\circ$ of $\mathrm{CO_2}(g)$, $\mathrm{H_2O}(l)$ and $\mathrm{CH_4}(g)$ as $-393.5$, $-285.8$ and $-74.8\ \mathrm{kJ/mol}$, find the enthalpy of combustion of methane. How much heat does burning $8\ \mathrm g$ of methane release?`,
        answer: R`$\Delta_cH^\circ=-890{,}3\ \mathrm{kJ/mol}$; $8\ \mathrm g$ methane tỏa khoảng $445{,}2\ \mathrm{kJ}$.`,
        answerEn: R`$\Delta_cH^\circ=-890.3\ \mathrm{kJ/mol}$; $8\ \mathrm g$ of methane releases about $445.2\ \mathrm{kJ}$.`,
        steps: [
          R`Phương trình: $\mathrm{CH_4}+2\mathrm{O_2}\to\mathrm{CO_2}+2\mathrm{H_2O}$; oxygen có $\Delta_fH^\circ=0$.`,
          R`Thay số: $\Delta_rH^\circ=(-393{,}5)+2(-285{,}8)-(-74{,}8)=-890{,}3\ \mathrm{kJ}$.`,
          R`Số mol: $8/16=0{,}5$ nên nhiệt tỏa ra là $0{,}5\cdot890{,}3=445{,}15\ \mathrm{kJ}$.`,
        ],
        stepsEn: [
          R`Equation: $\mathrm{CH_4}+2\mathrm{O_2}\to\mathrm{CO_2}+2\mathrm{H_2O}$; oxygen has $\Delta_fH^\circ=0$.`,
          R`Substitute: $\Delta_rH^\circ=(-393.5)+2(-285.8)-(-74.8)=-890.3\ \mathrm{kJ}$.`,
          R`Moles: $8/16=0.5$, so the heat released is $0.5\cdot890.3=445.15\ \mathrm{kJ}$.`,
        ],
        checks: [
          { expr: "-Rational(3935,10) + 2*(-Rational(2858,10)) - (-Rational(748,10))", expect: "-Rational(8903,10)" },
          { expr: "Rational(8,16)*Rational(8903,10)", expect: "Rational(44515,100)" },
        ],
      },
      {
        q: R`Cho $\mathrm C+\mathrm{O_2}\to\mathrm{CO_2}$ có $\Delta H_1=-393{,}5\ \mathrm{kJ}$ và $\mathrm{CO}+\tfrac12\mathrm{O_2}\to\mathrm{CO_2}$ có $\Delta H_2=-283{,}0\ \mathrm{kJ}$. Tính $\Delta H$ của $\mathrm C+\tfrac12\mathrm{O_2}\to\mathrm{CO}$.`,
        qEn: R`Given $\mathrm C+\mathrm{O_2}\to\mathrm{CO_2}$ with $\Delta H_1=-393.5\ \mathrm{kJ}$ and $\mathrm{CO}+\tfrac12\mathrm{O_2}\to\mathrm{CO_2}$ with $\Delta H_2=-283.0\ \mathrm{kJ}$, find $\Delta H$ for $\mathrm C+\tfrac12\mathrm{O_2}\to\mathrm{CO}$.`,
        answer: R`Biến thiên enthalpy $\Delta H=-110{,}5\ \mathrm{kJ}$.`,
        answerEn: R`$\Delta H=-110.5\ \mathrm{kJ}$.`,
        steps: [
          R`Giữ phương trình 1, đảo phương trình 2 thành $\mathrm{CO_2}\to\mathrm{CO}+\tfrac12\mathrm{O_2}$ với $+283{,}0\ \mathrm{kJ}$.`,
          R`Cộng lại, $\mathrm{CO_2}$ hai vế triệt tiêu: $\Delta H=-393{,}5+283{,}0=-110{,}5\ \mathrm{kJ}$.`,
        ],
        stepsEn: [
          R`Keep equation 1 and reverse equation 2 to $\mathrm{CO_2}\to\mathrm{CO}+\tfrac12\mathrm{O_2}$ with $+283.0\ \mathrm{kJ}$.`,
          R`Add them; $\mathrm{CO_2}$ cancels: $\Delta H=-393.5+283.0=-110.5\ \mathrm{kJ}$.`,
        ],
        checks: [{ expr: "-Rational(3935,10) + Rational(2830,10)", expect: "-Rational(1105,10)" }],
      },
      {
        q: R`Năng lượng liên kết: $\mathrm{H{-}H}$ $436$, $\mathrm{Cl{-}Cl}$ $243$, $\mathrm{H{-}Cl}$ $432\ \mathrm{kJ/mol}$. Tính $\Delta_rH$ của $\mathrm{H_2}+\mathrm{Cl_2}\to2\mathrm{HCl}$.`,
        qEn: R`Bond energies: $\mathrm{H{-}H}$ $436$, $\mathrm{Cl{-}Cl}$ $243$, $\mathrm{H{-}Cl}$ $432\ \mathrm{kJ/mol}$. Find $\Delta_rH$ for $\mathrm{H_2}+\mathrm{Cl_2}\to2\mathrm{HCl}$.`,
        answer: R`$\Delta_rH=-185\ \mathrm{kJ}$, phản ứng tỏa nhiệt.`,
        answerEn: R`$\Delta_rH=-185\ \mathrm{kJ}$; the reaction is exothermic.`,
        steps: [
          R`Phá liên kết chất đầu: $436+243=679\ \mathrm{kJ}$.`,
          R`Tạo hai liên kết $\mathrm{H{-}Cl}$: $2\cdot432=864\ \mathrm{kJ}$.`,
          R`Vậy $\Delta_rH=679-864=-185\ \mathrm{kJ}$. Viết ngược thành sản phẩm trừ chất đầu là lỗi hay gặp.`,
        ],
        stepsEn: [
          R`Breaking reactant bonds: $436+243=679\ \mathrm{kJ}$.`,
          R`Forming two $\mathrm{H{-}Cl}$ bonds: $2\cdot432=864\ \mathrm{kJ}$.`,
          R`So $\Delta_rH=679-864=-185\ \mathrm{kJ}$. Writing products minus reactants here is a common mistake.`,
        ],
        checks: [{ expr: "436 + 243 - 2*432", expect: "-185" }],
      },
    ],
  },
  {
    id: "ester-chat-beo",
    area: "hoa",
    title: ["Lớp 12 · Ester, chất béo, xà phòng và chất giặt rửa", "Grade 12 · Esters, fats, soap and detergents"],
    giaiThich: {
      vi: [
        R`Ester có nhóm $-\mathrm{COO}-$, gọi tên theo kiểu gốc alkyl cộng tên muối, ví dụ $\mathrm{CH_3COOC_2H_5}$ là ethyl ethanoate (ethyl acetate). Nhiều ester ngắn mạch có mùi thơm của hoa quả và ít tan trong nước hơn acid hay alcohol cùng số carbon vì không có liên kết hydrogen giữa các phân tử.`,
        R`Ester hóa giữa carboxylic acid và alcohol với $\mathrm{H_2SO_4}$ đặc là phản ứng thuận nghịch, nên hiệu suất bị cân bằng giới hạn. Thủy phân trong acid cũng thuận nghịch. Còn xà phòng hóa trong $\mathrm{NaOH}$ là một chiều và cho muối $\mathrm{RCOONa}$, không cho acid.`,
        R`Chất béo là triester của glycerol với acid béo, $(\mathrm{RCOO})_3\mathrm{C_3H_5}$. Mỗi mol chất béo cần $3$ mol $\mathrm{NaOH}$ và cho $1$ mol glycerol. Gốc acid béo no (như stearic) làm chất béo rắn; gốc không no dạng cis (như oleic) làm chất béo lỏng. Hydrogen hóa dầu cộng $\mathrm{H_2}$ vào liên kết đôi chứ không cắt liên kết ester.`,
        R`Xà phòng và chất giặt rửa có đầu ưa nước và đuôi hydrocarbon dài kị nước. Đuôi chui vào vết dầu, đầu hướng ra nước, vết bẩn bị chia nhỏ rồi trôi đi: đây là quá trình vật lí. Trong nước cứng, xà phòng tạo kết tủa với $\mathrm{Ca^{2+}}$, còn chất giặt rửa tổng hợp gốc sulfonate thì không.`,
      ],
      en: [
        R`Esters contain the $-\mathrm{COO}-$ group and are named alkyl plus the salt name, for example $\mathrm{CH_3COOC_2H_5}$ is ethyl ethanoate (ethyl acetate). Many short esters smell of fruit and dissolve less in water than acids or alcohols with the same carbon count because they form no hydrogen bonds between molecules.`,
        R`Esterification of a carboxylic acid with an alcohol over concentrated $\mathrm{H_2SO_4}$ is reversible, so its yield is limited by equilibrium. Acid hydrolysis is reversible too. Saponification in $\mathrm{NaOH}$, however, goes one way and gives the salt $\mathrm{RCOONa}$, not the acid.`,
        R`Fats are triesters of glycerol with fatty acids, $(\mathrm{RCOO})_3\mathrm{C_3H_5}$. Each mole of fat needs $3$ mol of $\mathrm{NaOH}$ and gives $1$ mol of glycerol. Saturated chains (such as stearic) make fats solid; cis unsaturated chains (such as oleic) make them liquid. Hydrogenating oil adds $\mathrm{H_2}$ across double bonds and does not break the ester links.`,
        R`Soaps and detergents have a water-loving head and a long water-hating hydrocarbon tail. Tails dig into grease, heads face the water, and the dirt is broken up and rinsed away: a physical process. In hard water soap precipitates with $\mathrm{Ca^{2+}}$, while sulfonate detergents do not.`,
      ],
    },
    ungDung: [
      "Hiểu cách nấu xà phòng từ dầu dừa, vì sao bột giặt vẫn giặt tốt bằng nước giếng khoan, biodiesel làm từ dầu ăn thải, và giải các bài khối lượng xà phòng, glycerol trong đề lớp 12.",
      "See how soap is made from coconut oil, why washing powder still works in hard well water and how biodiesel comes from used cooking oil, and solve soap and glycerol mass problems in grade 12 exams.",
    ],
    kyNang: [
      "Dùng tỉ lệ mol cố định của phản ứng, kiểm lại bằng bảo toàn khối lượng và phân biệt phản ứng một chiều với phản ứng thuận nghịch.",
      "Use the fixed mole ratios of a reaction, check with conservation of mass and tell one-way reactions from reversible ones.",
    ],
    luyen: [
      {
        q: R`Xà phòng hóa hoàn toàn $17{,}8\ \mathrm{kg}$ tristearin $(\mathrm{C_{17}H_{35}COO})_3\mathrm{C_3H_5}$ ($M=890$) bằng $\mathrm{NaOH}$ vừa đủ. Tính khối lượng sodium stearate ($M=306$), glycerol ($M=92$) và $\mathrm{NaOH}$ đã dùng.`,
        qEn: R`Fully saponify $17.8\ \mathrm{kg}$ of tristearin $(\mathrm{C_{17}H_{35}COO})_3\mathrm{C_3H_5}$ ($M=890$) with just enough $\mathrm{NaOH}$. Find the masses of sodium stearate ($M=306$), glycerol ($M=92$) and $\mathrm{NaOH}$ used.`,
        answer: R`Sodium stearate $18{,}36\ \mathrm{kg}$, glycerol $1{,}84\ \mathrm{kg}$, dùng $2{,}4\ \mathrm{kg}$ $\mathrm{NaOH}$.`,
        answerEn: R`Sodium stearate $18.36\ \mathrm{kg}$, glycerol $1.84\ \mathrm{kg}$, using $2.4\ \mathrm{kg}$ of $\mathrm{NaOH}$.`,
        steps: [
          R`Số mol chất béo: $17{,}8/890=0{,}02\ \mathrm{kmol}$.`,
          R`Tỉ lệ $1:3:3:1$: muối $0{,}06\cdot306=18{,}36\ \mathrm{kg}$, glycerol $0{,}02\cdot92=1{,}84\ \mathrm{kg}$, $\mathrm{NaOH}$ $0{,}06\cdot40=2{,}4\ \mathrm{kg}$.`,
          R`Kiểm khối lượng: $17{,}8+2{,}4=18{,}36+1{,}84=20{,}2\ \mathrm{kg}$.`,
        ],
        stepsEn: [
          R`Moles of fat: $17.8/890=0.02\ \mathrm{kmol}$.`,
          R`Ratio $1:3:3:1$: salt $0.06\cdot306=18.36\ \mathrm{kg}$, glycerol $0.02\cdot92=1.84\ \mathrm{kg}$, $\mathrm{NaOH}$ $0.06\cdot40=2.4\ \mathrm{kg}$.`,
          R`Mass check: $17.8+2.4=18.36+1.84=20.2\ \mathrm{kg}$.`,
        ],
        checks: [
          { expr: "3*Rational(178,10)/890*306", expect: "Rational(1836,100)" },
          { expr: "Rational(178,10)/890*92", expect: "Rational(184,100)" },
          { expr: "Rational(178,10) + 3*Rational(178,10)/890*40 - 3*Rational(178,10)/890*306 - Rational(178,10)/890*92", expect: "0" },
        ],
      },
      {
        q: R`Đun $12\ \mathrm g$ acetic acid với $13{,}8\ \mathrm g$ ethanol có $\mathrm{H_2SO_4}$ đặc, hiệu suất ester hóa $50\%$. Tính khối lượng ethyl acetate ($M=88$) thu được.`,
        qEn: R`Heat $12\ \mathrm g$ of acetic acid with $13.8\ \mathrm g$ of ethanol over concentrated $\mathrm{H_2SO_4}$ at $50\%$ yield. Find the mass of ethyl acetate ($M=88$) obtained.`,
        answer: R`Thu được $8{,}8\ \mathrm g$ ethyl acetate.`,
        answerEn: R`$8.8\ \mathrm g$ of ethyl acetate is obtained.`,
        steps: [
          R`Số mol acid $12/60=0{,}2$, ethanol $13{,}8/46=0{,}3$. Tỉ lệ $1:1$ nên acid là chất hạn chế.`,
          R`Lí thuyết thu $0{,}2$ mol ester. Thực tế: $0{,}2\cdot0{,}5\cdot88=8{,}8\ \mathrm g$.`,
        ],
        stepsEn: [
          R`Moles: acid $12/60=0.2$, ethanol $13.8/46=0.3$. The ratio is $1:1$, so the acid is limiting.`,
          R`Theory gives $0.2$ mol of ester. Actual: $0.2\cdot0.5\cdot88=8.8\ \mathrm g$.`,
        ],
        checks: [{ expr: "Min(Rational(12,60), Rational(138,10)/46)*Rational(1,2)*88", expect: "Rational(88,10)" }],
      },
    ],
  },
  {
    id: "pin-dien-phan",
    area: "hoa",
    title: ["Lớp 12 · Pin điện hóa, điện phân và định luật Faraday", "Grade 12 · Galvanic cells, electrolysis and Faraday's law"],
    giaiThich: {
      vi: [
        R`Trong pin điện hóa, kim loại có thế điện cực chuẩn nhỏ hơn bị oxi hóa ở anode (cực âm), ion của kim loại có thế lớn hơn bị khử ở cathode (cực dương). Sức điện động chuẩn $E^\circ_{\text{pin}}=E^\circ_{(+)}-E^\circ_{(-)}$, luôn dương với một pin hoạt động. Pin Zn–Cu có $E^\circ=0{,}34-(-0{,}76)=1{,}10\ \mathrm V$.`,
        R`Điện phân dùng dòng điện ngoài để gây phản ứng không tự xảy ra. Ở cathode, ion dễ bị khử (như $\mathrm{Ag^+}$, $\mathrm{Cu^{2+}}$) nhận electron trước nước; ion như $\mathrm{Na^+}$, $\mathrm{K^+}$, $\mathrm{Al^{3+}}$ trong dung dịch không bị khử, nước bị khử thành $\mathrm{H_2}$. Ở anode trơ, $\mathrm{Cl^-}$ bị oxi hóa thành $\mathrm{Cl_2}$, còn với $\mathrm{SO_4^{2-}}$ hay $\mathrm{NO_3^-}$ thì nước bị oxi hóa thành $\mathrm{O_2}$.`,
        R`Định luật Faraday: số mol electron $n_e=\dfrac{It}{F}$ với $F\approx96\,500\ \mathrm{C/mol}$ và $t$ tính bằng giây. Khối lượng chất thu được $m=\dfrac{AIt}{nF}$, với $n$ là số electron trao đổi của một ion. Các bình mắc nối tiếp có cùng điện lượng chạy qua.`,
        R`Điện phân dung dịch $\mathrm{NaCl}$ có màng ngăn cho $\mathrm{H_2}$, $\mathrm{Cl_2}$ và $\mathrm{NaOH}$, không cho natri kim loại; muốn có natri phải điện phân $\mathrm{NaCl}$ nóng chảy. Không có màng ngăn thì $\mathrm{Cl_2}$ gặp $\mathrm{NaOH}$ tạo nước Javel.`,
      ],
      en: [
        R`In a galvanic cell the metal with the lower standard electrode potential is oxidised at the anode (negative pole) and ions of the metal with the higher potential are reduced at the cathode (positive pole). The standard emf is $E^\circ_{\text{cell}}=E^\circ_{(+)}-E^\circ_{(-)}$, always positive for a working cell. The Zn–Cu cell has $E^\circ=0.34-(-0.76)=1.10\ \mathrm V$.`,
        R`Electrolysis uses an outside current to drive a reaction that would not happen on its own. At the cathode, easily reduced ions (such as $\mathrm{Ag^+}$, $\mathrm{Cu^{2+}}$) take electrons before water; ions such as $\mathrm{Na^+}$, $\mathrm{K^+}$ and $\mathrm{Al^{3+}}$ in solution are not reduced and water gives $\mathrm{H_2}$ instead. At an inert anode, $\mathrm{Cl^-}$ is oxidised to $\mathrm{Cl_2}$, while with $\mathrm{SO_4^{2-}}$ or $\mathrm{NO_3^-}$ water is oxidised to $\mathrm{O_2}$.`,
        R`Faraday's law: moles of electrons $n_e=\dfrac{It}{F}$, with $F\approx96\,500\ \mathrm{C/mol}$ and $t$ in seconds. The mass deposited is $m=\dfrac{AIt}{nF}$, where $n$ is the electrons per ion. Cells in series carry the same charge.`,
        R`Electrolysing $\mathrm{NaCl}$ solution with a membrane gives $\mathrm{H_2}$, $\mathrm{Cl_2}$ and $\mathrm{NaOH}$, not sodium metal; sodium needs molten $\mathrm{NaCl}$. Without a membrane, $\mathrm{Cl_2}$ meets $\mathrm{NaOH}$ and makes bleach.`,
      ],
    },
    ungDung: [
      "Hiểu pin trong điều khiển, mạ vàng mạ niken, tinh luyện đồng làm dây điện, sản xuất xút và nước Javel, và vì sao gắn kẽm vào vỏ tàu biển để chống gỉ.",
      "Understand remote-control batteries, gold and nickel plating, copper refining for wiring, making caustic soda and bleach, and why zinc blocks are fixed to ship hulls against rust.",
    ],
    kyNang: [
      "Xếp thứ tự ưu tiên của các quá trình cạnh tranh, đổi giữa điện lượng, số mol electron và khối lượng, và giữ đơn vị giây trong công thức.",
      "Rank competing processes, convert between charge, moles of electrons and mass, and keep time in seconds in the formula.",
    ],
    luyen: [
      {
        q: R`Điện phân dung dịch $\mathrm{CuSO_4}$ với điện cực trơ, dòng $2\ \mathrm A$ trong $1930\ \mathrm s$. Tính khối lượng đồng bám ở cathode và thể tích khí ở anode (điều kiện chuẩn, $24{,}79\ \mathrm{L/mol}$).`,
        qEn: R`Electrolyse $\mathrm{CuSO_4}$ solution with inert electrodes at $2\ \mathrm A$ for $1930\ \mathrm s$. Find the copper deposited at the cathode and the gas volume at the anode (standard conditions, $24.79\ \mathrm{L/mol}$).`,
        answer: R`Đồng $1{,}28\ \mathrm g$; khí oxygen khoảng $0{,}248\ \mathrm L$.`,
        answerEn: R`Copper $1.28\ \mathrm g$; about $0.248\ \mathrm L$ of oxygen.`,
        steps: [
          R`Số mol electron: $n_e=2\cdot1930/96\,500=0{,}04$.`,
          R`Cathode: $\mathrm{Cu^{2+}}+2e\to\mathrm{Cu}$ nên có $0{,}02$ mol đồng, tức $1{,}28\ \mathrm g$.`,
          R`Anode: nước bị oxi hóa, $4e$ cho một $\mathrm{O_2}$, được $0{,}01$ mol, tức $0{,}2479\ \mathrm L$.`,
        ],
        stepsEn: [
          R`Moles of electrons: $n_e=2\cdot1930/96\,500=0.04$.`,
          R`Cathode: $\mathrm{Cu^{2+}}+2e\to\mathrm{Cu}$, giving $0.02$ mol of copper, or $1.28\ \mathrm g$.`,
          R`Anode: water is oxidised, $4e$ per $\mathrm{O_2}$, giving $0.01$ mol, or $0.2479\ \mathrm L$.`,
        ],
        checks: [
          { expr: "2*1930/96500", expect: "Rational(1,25)" },
          { expr: "2*1930/96500/2*64", expect: "Rational(128,100)" },
          { expr: "2*1930/96500/4*Rational(2479,100)", expect: "Rational(2479,10000)" },
        ],
      },
      {
        q: R`Điện phân dung dịch $\mathrm{NaCl}$ dư có màng ngăn, dòng $5\ \mathrm A$ trong $3860\ \mathrm s$. Tính số mol mỗi khí và khối lượng $\mathrm{NaOH}$ tạo thành.`,
        qEn: R`Electrolyse excess $\mathrm{NaCl}$ solution with a membrane at $5\ \mathrm A$ for $3860\ \mathrm s$. Find the moles of each gas and the mass of $\mathrm{NaOH}$ formed.`,
        answer: R`Có $0{,}1$ mol $\mathrm{H_2}$, $0{,}1$ mol $\mathrm{Cl_2}$ và $8\ \mathrm g$ $\mathrm{NaOH}$.`,
        answerEn: R`$0.1$ mol of $\mathrm{H_2}$, $0.1$ mol of $\mathrm{Cl_2}$ and $8\ \mathrm g$ of $\mathrm{NaOH}$.`,
        steps: [
          R`Số mol electron: $n_e=5\cdot3860/96\,500=0{,}2$.`,
          R`Cathode $2\mathrm{H_2O}+2e\to\mathrm{H_2}+2\mathrm{OH^-}$: $0{,}1$ mol $\mathrm{H_2}$ và $0{,}2$ mol $\mathrm{OH^-}$. Anode $2\mathrm{Cl^-}\to\mathrm{Cl_2}+2e$: $0{,}1$ mol $\mathrm{Cl_2}$.`,
          R`Dung dịch có $0{,}2$ mol $\mathrm{NaOH}$, tức $0{,}2\cdot40=8\ \mathrm g$. Không có natri kim loại.`,
        ],
        stepsEn: [
          R`Moles of electrons: $n_e=5\cdot3860/96\,500=0.2$.`,
          R`Cathode $2\mathrm{H_2O}+2e\to\mathrm{H_2}+2\mathrm{OH^-}$: $0.1$ mol of $\mathrm{H_2}$ and $0.2$ mol of $\mathrm{OH^-}$. Anode $2\mathrm{Cl^-}\to\mathrm{Cl_2}+2e$: $0.1$ mol of $\mathrm{Cl_2}$.`,
          R`The solution holds $0.2$ mol of $\mathrm{NaOH}$, or $0.2\cdot40=8\ \mathrm g$. No sodium metal forms.`,
        ],
        checks: [
          { expr: "5*3860/96500", expect: "Rational(1,5)" },
          { expr: "5*3860/96500*40", expect: "8" },
        ],
      },
    ],
  },
];
