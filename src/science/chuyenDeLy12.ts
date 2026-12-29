/**
 * Vật lý lớp 12 theo chương trình GDPT 2018: vật lý nhiệt, từ trường và cảm ứng điện từ, vật lý hạt nhân.
 * Chọn theo các mảng mà đề tốt nghiệp 2025–2026 hỏi nhiều. Số liệu trong bài là số tự đặt; mọi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const vatLy12: ChuyenDe[] = [
  {
    id: "vat-ly-nhiet",
    area: "vat-ly",
    title: ["Lớp 12 · Vật lý nhiệt: nhiệt dung riêng, chuyển thể và định luật I", "Grade 12 · Thermal physics: specific heat, phase change and the first law"],
    giaiThich: {
      vi: [
        R`Nhiệt lượng là phần năng lượng truyền đi vì hai vật có nhiệt độ khác nhau. Để làm vật khối lượng $m$ nóng thêm $\Delta t$ cần $Q=mc\Delta t$, với $c$ là nhiệt dung riêng, đơn vị $\mathrm{J/(kg\cdot K)}$. Nước có $c\approx4200\ \mathrm{J/(kg\cdot K)}$, lớn hơn nhiều kim loại, nên nước nóng lên và nguội đi chậm.`,
        R`Khi chuyển thể ở nhiệt độ không đổi, vật vẫn nhận hoặc tỏa nhiệt mà nhiệt độ không đổi: nóng chảy cần $Q=m\lambda$, hóa hơi cần $Q=mL$. Đông đặc và ngưng tụ tỏa ra đúng lượng ấy. Ở thể rắn, phân tử dao động quanh vị trí cố định; ở thể lỏng, vị trí đó trượt dần; ở thể khí, phân tử chuyển động hỗn loạn và chiếm hết bình chứa.`,
        R`Định luật I của nhiệt động lực học là bảo toàn năng lượng: $\Delta U=A+Q$, trong đó $A$ là công hệ nhận và $Q$ là nhiệt hệ nhận. Nhận vào thì dương, mất đi thì âm. Có tài liệu gọi $A$ là công hệ sinh ra và viết $\Delta U=Q-A$; hai cách chỉ khác quy ước dấu.`,
        R`Cân bằng nhiệt trong bình cách nhiệt: tổng nhiệt tỏa ra bằng tổng nhiệt thu vào. Nhiệt độ chung luôn nằm giữa hai nhiệt độ ban đầu; nếu đáp số nằm ngoài khoảng đó là đã sai dấu.`,
      ],
      en: [
        R`Heat is energy that flows because two bodies are at different temperatures. Warming a mass $m$ by $\Delta t$ needs $Q=mc\Delta t$, where $c$ is the specific heat in $\mathrm{J/(kg\cdot K)}$. Water has $c\approx4200\ \mathrm{J/(kg\cdot K)}$, far more than metals, so water heats and cools slowly.`,
        R`During a phase change at constant temperature a body still gains or loses heat without its temperature changing: melting needs $Q=m\lambda$ and boiling needs $Q=mL$. Freezing and condensing release the same amounts. In a solid, molecules vibrate about fixed positions; in a liquid those positions slowly slide; in a gas, molecules move at random and fill the whole container.`,
        R`The first law of thermodynamics is energy conservation: $\Delta U=A+Q$, where $A$ is work done on the system and $Q$ is heat received by it. Gains are positive and losses negative. Some texts call $A$ the work done by the system and write $\Delta U=Q-A$; the two differ only in sign convention.`,
        R`Thermal equilibrium in an insulated vessel: total heat given out equals total heat taken in. The final temperature always lies between the two starting temperatures; an answer outside that range means a sign error.`,
      ],
    },
    ungDung: [
      "Tính tiền điện đun nước, hiểu vì sao đổ mồ hôi làm mát cơ thể, vì sao bơm xe nóng lên khi nén nhanh, và giải nhóm câu nhiệt chiếm gần một nửa đề Vật lý tốt nghiệp gần đây.",
      "Estimate the electricity used to boil water, see why sweating cools you and why a bicycle pump warms when compressed quickly, and solve the thermal questions that make up close to half of recent graduation physics exams.",
    ],
    kyNang: [
      "Tách bài toán thành từng giai đoạn, giữ quy ước dấu nhất quán và dùng một phương trình cân bằng để tìm ẩn.",
      "Split a process into stages, keep a consistent sign convention and use a balance equation to find the unknown.",
    ],
    luyen: [
      {
        q: R`Tính nhiệt lượng cần để đun $0{,}5\ \mathrm{kg}$ nước từ $20^\circ\mathrm C$ đến sôi rồi làm bay hơi hết ở $100^\circ\mathrm C$. Lấy $c=4200\ \mathrm{J/(kg\cdot K)}$, $L=2{,}26\cdot10^6\ \mathrm{J/kg}$.`,
        qEn: R`Find the heat needed to warm $0.5\ \mathrm{kg}$ of water from $20^\circ\mathrm C$ to boiling and then boil it all away at $100^\circ\mathrm C$. Use $c=4200\ \mathrm{J/(kg\cdot K)}$ and $L=2.26\cdot10^6\ \mathrm{J/kg}$.`,
        answer: R`Tổng cộng $1\,298\,000\ \mathrm J\approx1{,}3\cdot10^6\ \mathrm J$.`,
        answerEn: R`In total $1\,298\,000\ \mathrm J\approx1.3\cdot10^6\ \mathrm J$.`,
        steps: [
          R`Giai đoạn đun nóng: $Q_1=0{,}5\cdot4200\cdot80=168\,000\ \mathrm J$.`,
          R`Giai đoạn hóa hơi: $Q_2=0{,}5\cdot2{,}26\cdot10^6=1\,130\,000\ \mathrm J$, gần gấp bảy lần $Q_1$.`,
          R`Cộng hai giai đoạn: $Q=168\,000+1\,130\,000=1\,298\,000\ \mathrm J$.`,
        ],
        stepsEn: [
          R`Warming stage: $Q_1=0.5\cdot4200\cdot80=168\,000\ \mathrm J$.`,
          R`Boiling stage: $Q_2=0.5\cdot2.26\cdot10^6=1\,130\,000\ \mathrm J$, almost seven times $Q_1$.`,
          R`Add both stages: $Q=168\,000+1\,130\,000=1\,298\,000\ \mathrm J$.`,
        ],
        checks: [
          { expr: "Rational(1,2)*4200*(100-20)", expect: "168000" },
          { expr: "Rational(1,2)*4200*80 + Rational(1,2)*Rational(226,100)*10**6", expect: "1298000" },
        ],
      },
      {
        q: R`Thả một khối nhôm $0{,}2\ \mathrm{kg}$ ở $100^\circ\mathrm C$ vào $0{,}5\ \mathrm{kg}$ nước ở $20^\circ\mathrm C$ trong bình cách nhiệt. Nhôm có $c=880$, nước có $c=4200\ \mathrm{J/(kg\cdot K)}$. Tìm nhiệt độ khi cân bằng.`,
        qEn: R`A $0.2\ \mathrm{kg}$ aluminium block at $100^\circ\mathrm C$ is dropped into $0.5\ \mathrm{kg}$ of water at $20^\circ\mathrm C$ in an insulated vessel. Aluminium has $c=880$ and water $c=4200\ \mathrm{J/(kg\cdot K)}$. Find the equilibrium temperature.`,
        answer: R`Khoảng $26{,}2^\circ\mathrm C$ (đúng bằng $\tfrac{14900}{569}$ độ).`,
        answerEn: R`About $26.2^\circ\mathrm C$ (exactly $\tfrac{14900}{569}$ degrees).`,
        steps: [
          R`Nhiệt nhôm tỏa: $0{,}2\cdot880\,(100-t)=176\,(100-t)$. Nhiệt nước thu: $0{,}5\cdot4200\,(t-20)=2100\,(t-20)$.`,
          R`Cân bằng: $176\,(100-t)=2100\,(t-20)$ nên $2276\,t=59\,600$.`,
          R`Vậy $t\approx26{,}2^\circ\mathrm C$, nằm giữa $20$ và $100$ như phải thế. Nước có nhiệt dung lớn nên chỉ ấm thêm khoảng $6$ độ.`,
        ],
        stepsEn: [
          R`Heat given by aluminium: $0.2\cdot880\,(100-t)=176\,(100-t)$. Heat taken by water: $0.5\cdot4200\,(t-20)=2100\,(t-20)$.`,
          R`Balance: $176\,(100-t)=2100\,(t-20)$, so $2276\,t=59\,600$.`,
          R`Hence $t\approx26.2^\circ\mathrm C$, between $20$ and $100$ as it must be. Water's large heat capacity means it warms by only about $6$ degrees.`,
        ],
        checks: [
          { expr: "solve(Eq(Rational(2,10)*880*(100-t), Rational(1,2)*4200*(t-20)), t)[0]", expect: "Rational(14900,569)" },
        ],
      },
      {
        q: R`Một lượng khí nhận nhiệt lượng $500\ \mathrm J$ và đồng thời đẩy pit-tông, thực hiện công $200\ \mathrm J$ lên môi trường. Nội năng của khí thay đổi bao nhiêu?`,
        qEn: R`A gas receives $500\ \mathrm J$ of heat and at the same time pushes a piston, doing $200\ \mathrm J$ of work on the surroundings. By how much does its internal energy change?`,
        answer: R`Nội năng tăng $300\ \mathrm J$.`,
        answerEn: R`The internal energy rises by $300\ \mathrm J$.`,
        steps: [
          R`Khí nhận nhiệt nên $Q=+500\ \mathrm J$. Khí sinh công nên công nó nhận là $A=-200\ \mathrm J$.`,
          R`Theo định luật I: $\Delta U=A+Q=-200+500=300\ \mathrm J$.`,
        ],
        stepsEn: [
          R`The gas gains heat, so $Q=+500\ \mathrm J$. It does work, so the work done on it is $A=-200\ \mathrm J$.`,
          R`By the first law: $\Delta U=A+Q=-200+500=300\ \mathrm J$.`,
        ],
        checks: [{ expr: "-200 + 500", expect: "300" }],
      },
    ],
  },
  {
    id: "tu-truong-cam-ung",
    area: "vat-ly",
    title: ["Lớp 12 · Từ trường, lực từ và cảm ứng điện từ", "Grade 12 · Magnetic fields, magnetic force and electromagnetic induction"],
    giaiThich: {
      vi: [
        R`Dòng điện tạo ra từ trường, và từ trường tác dụng lực lên dòng điện khác. Đoạn dây dài $l$ mang dòng $I$ đặt trong từ trường đều $B$ chịu lực $F=BIl\sin\alpha$, với $\alpha$ là góc giữa dây và đường sức. Dây song song với đường sức thì không chịu lực. Hai cực từ cùng tên đẩy nhau, khác tên hút nhau.`,
        R`Hạt mang điện $q$ chuyển động với vận tốc $v$ chịu lực Lorentz $f=|q|vB\sin\alpha$. Lực này luôn vuông góc với vận tốc nên không sinh công: nó bẻ cong quỹ đạo mà không làm hạt nhanh lên.`,
        R`Từ thông qua khung $N$ vòng diện tích $S$ là $\Phi=NBS\cos\alpha$, đơn vị weber (Wb). Khi từ thông biến thiên, trong khung xuất hiện suất điện động cảm ứng $|e|=\dfrac{|\Delta\Phi|}{\Delta t}$ (định luật Faraday). Theo định luật Lenz, dòng cảm ứng có chiều chống lại nguyên nhân sinh ra nó.`,
        R`Thanh dẫn dài $l$ trượt với vận tốc $v$ vuông góc với từ trường có $e=Blv$. Nếu mạch có điện trở $R$ thì $I=\dfrac eR$ và lực từ cản thanh $F=BIl$. Người kéo phải cung cấp đúng công suất $Fv=I^2R$, phần năng lượng này biến thành nhiệt.`,
      ],
      en: [
        R`Currents create magnetic fields, and magnetic fields push on other currents. A wire of length $l$ carrying current $I$ in a uniform field $B$ feels $F=BIl\sin\alpha$, where $\alpha$ is the angle between wire and field lines. A wire parallel to the field feels no force. Like magnetic poles repel and unlike poles attract.`,
        R`A charge $q$ moving at speed $v$ feels the Lorentz force $f=|q|vB\sin\alpha$. It is always perpendicular to the velocity, so it does no work: it bends the path without speeding the particle up.`,
        R`The magnetic flux through a coil of $N$ turns and area $S$ is $\Phi=NBS\cos\alpha$, in webers (Wb). When the flux changes, an induced emf $|e|=\dfrac{|\Delta\Phi|}{\Delta t}$ appears (Faraday's law). By Lenz's law, the induced current opposes the change that causes it.`,
        R`A rod of length $l$ sliding at speed $v$ perpendicular to the field has $e=Blv$. With circuit resistance $R$, $I=\dfrac eR$ and the magnetic drag on the rod is $F=BIl$. Whoever pulls must supply exactly $Fv=I^2R$ of power, which becomes heat.`,
      ],
    },
    ungDung: [
      "Hiểu bếp từ, máy phát điện, sạc không dây và đinamô xe đạp hoạt động thế nào, vì sao truyền tải điện dùng điện áp cao, và giải các câu lực từ, thanh trượt trong đề tốt nghiệp.",
      "Understand induction hobs, generators, wireless chargers and bicycle dynamos, why power lines use high voltage, and solve magnetic force and sliding-rod exam questions.",
    ],
    kyNang: [
      "Đọc hướng của các đại lượng có hướng, nhận ra góc nào làm lực bằng không, và theo dõi năng lượng đi từ cơ sang điện rồi sang nhiệt.",
      "Read the directions of vector quantities, spot which angle makes a force vanish, and follow energy from mechanical to electrical to heat.",
    ],
    luyen: [
      {
        q: R`Đoạn dây dài $20\ \mathrm{cm}$ mang dòng $5\ \mathrm A$ đặt trong từ trường đều $B=0{,}4\ \mathrm T$. Tính lực từ khi dây vuông góc với đường sức và khi dây hợp với đường sức góc $30^\circ$.`,
        qEn: R`A $20\ \mathrm{cm}$ wire carrying $5\ \mathrm A$ sits in a uniform field $B=0.4\ \mathrm T$. Find the force when the wire is perpendicular to the field lines and when it makes a $30^\circ$ angle with them.`,
        answer: R`Vuông góc: $0{,}4\ \mathrm N$; góc $30^\circ$: $0{,}2\ \mathrm N$.`,
        answerEn: R`Perpendicular: $0.4\ \mathrm N$; at $30^\circ$: $0.2\ \mathrm N$.`,
        steps: [
          R`Đổi $l=0{,}2\ \mathrm m$. Vuông góc: $F=0{,}4\cdot5\cdot0{,}2\cdot\sin90^\circ=0{,}4\ \mathrm N$.`,
          R`Góc $30^\circ$: $F=0{,}4\cdot\sin30^\circ=0{,}4\cdot\tfrac12=0{,}2\ \mathrm N$.`,
        ],
        stepsEn: [
          R`Convert $l=0.2\ \mathrm m$. Perpendicular: $F=0.4\cdot5\cdot0.2\cdot\sin90^\circ=0.4\ \mathrm N$.`,
          R`At $30^\circ$: $F=0.4\cdot\sin30^\circ=0.4\cdot\tfrac12=0.2\ \mathrm N$.`,
        ],
        checks: [
          { expr: "Rational(4,10)*5*Rational(2,10)", expect: "Rational(2,5)" },
          { expr: "Rational(4,10)*5*Rational(2,10)*sin(pi/6)", expect: "Rational(1,5)" },
        ],
      },
      {
        q: R`Thanh kim loại dài $0{,}4\ \mathrm m$ trượt đều với vận tốc $5\ \mathrm{m/s}$ trên hai ray, vuông góc với từ trường $B=0{,}5\ \mathrm T$. Mạch có điện trở $0{,}5\ \Omega$. Tính suất điện động, cường độ dòng, lực từ cản và công suất người kéo phải cung cấp.`,
        qEn: R`A $0.4\ \mathrm m$ metal rod slides steadily at $5\ \mathrm{m/s}$ on two rails, perpendicular to a field $B=0.5\ \mathrm T$. The circuit resistance is $0.5\ \Omega$. Find the emf, the current, the magnetic drag and the power the puller must supply.`,
        answer: R`$e=1\ \mathrm V$, $I=2\ \mathrm A$, lực cản $0{,}4\ \mathrm N$, công suất $2\ \mathrm W$.`,
        answerEn: R`$e=1\ \mathrm V$, $I=2\ \mathrm A$, drag $0.4\ \mathrm N$, power $2\ \mathrm W$.`,
        steps: [
          R`Suất điện động $e=Blv=0{,}5\cdot0{,}4\cdot5=1\ \mathrm V$, nên $I=1/0{,}5=2\ \mathrm A$.`,
          R`Lực từ cản $F=BIl=0{,}5\cdot2\cdot0{,}4=0{,}4\ \mathrm N$.`,
          R`Công suất kéo $Fv=0{,}4\cdot5=2\ \mathrm W$, đúng bằng $I^2R=4\cdot0{,}5=2\ \mathrm W$ tỏa thành nhiệt.`,
        ],
        stepsEn: [
          R`The emf is $e=Blv=0.5\cdot0.4\cdot5=1\ \mathrm V$, so $I=1/0.5=2\ \mathrm A$.`,
          R`Magnetic drag $F=BIl=0.5\cdot2\cdot0.4=0.4\ \mathrm N$.`,
          R`Pulling power $Fv=0.4\cdot5=2\ \mathrm W$, exactly $I^2R=4\cdot0.5=2\ \mathrm W$ turned into heat.`,
        ],
        checks: [
          { expr: "Rational(1,2)*Rational(4,10)*5", expect: "1" },
          { expr: "Rational(1,2)*2*Rational(4,10)*5", expect: "2**2*Rational(1,2)" },
        ],
      },
      {
        q: R`Khung dây $100$ vòng, diện tích mỗi vòng $50\ \mathrm{cm^2}$, đặt vuông góc với từ trường. Từ trường tăng đều từ $0$ đến $0{,}2\ \mathrm T$ trong $0{,}1\ \mathrm s$. Tính độ lớn suất điện động cảm ứng.`,
        qEn: R`A coil of $100$ turns, each of area $50\ \mathrm{cm^2}$, faces a magnetic field head-on. The field rises steadily from $0$ to $0.2\ \mathrm T$ in $0.1\ \mathrm s$. Find the size of the induced emf.`,
        answer: R`Suất điện động $1\ \mathrm V$.`,
        answerEn: R`The emf is $1\ \mathrm V$.`,
        steps: [
          R`Đổi $S=50\ \mathrm{cm^2}=5\cdot10^{-3}\ \mathrm{m^2}$. Độ biến thiên từ thông: $\Delta\Phi=NS\Delta B=100\cdot5\cdot10^{-3}\cdot0{,}2=0{,}1\ \mathrm{Wb}$.`,
          R`Theo định luật Faraday $|e|=0{,}1/0{,}1=1\ \mathrm V$.`,
        ],
        stepsEn: [
          R`Convert $S=50\ \mathrm{cm^2}=5\cdot10^{-3}\ \mathrm{m^2}$. Flux change: $\Delta\Phi=NS\Delta B=100\cdot5\cdot10^{-3}\cdot0.2=0.1\ \mathrm{Wb}$.`,
          R`By Faraday $|e|=0.1/0.1=1\ \mathrm V$.`,
        ],
        checks: [{ expr: "100*Rational(5,1000)*Rational(2,10)/Rational(1,10)", expect: "1" }],
      },
    ],
  },
  {
    id: "hat-nhan-phong-xa",
    area: "vat-ly",
    title: ["Lớp 12 · Hạt nhân nguyên tử, năng lượng liên kết và phóng xạ", "Grade 12 · Nuclei, binding energy and radioactivity"],
    lab: "decay",
    giaiThich: {
      vi: [
        R`Hạt nhân $^A_Z\mathrm X$ có $Z$ proton và $A-Z$ neutron; $A$ gọi là số khối. Nguyên tử trung hòa có $Z$ electron, không phải $A$. Thí nghiệm Rutherford cho thấy hầu hết hạt alpha đi xuyên lá vàng, chỉ rất ít bị bật lại: nguyên tử gần như rỗng, khối lượng tập trung ở một hạt nhân rất nhỏ.`,
        R`Khối lượng hạt nhân nhỏ hơn tổng khối lượng các nucleon riêng lẻ một lượng $\Delta m$ gọi là độ hụt khối. Năng lượng liên kết $W_{lk}=\Delta m\,c^2$, với $1\ \mathrm u$ tương ứng khoảng $931{,}5\ \mathrm{MeV}$. Độ bền của hạt nhân đo bằng năng lượng liên kết riêng $\dfrac{W_{lk}}{A}$, lớn nhất ở vùng sắt và niken; cả phân hạch hạt nặng lẫn nhiệt hạch hạt nhẹ đều tỏa năng lượng vì đi về vùng bền hơn.`,
        R`Phóng xạ là quá trình hạt nhân không bền tự biến đổi. Số hạt còn lại sau thời gian $t$ là $N=N_0\cdot2^{-t/T}$ với $T$ là chu kì bán rã: cứ mỗi $T$ còn một nửa. Độ phóng xạ $H=\lambda N$ với $\lambda=\dfrac{\ln2}{T}$, đơn vị becquerel (Bq) là một phân rã mỗi giây.`,
        R`Đồng vị dùng trong chẩn đoán y tế thường có chu kì bán rã ngắn để lượng phóng xạ còn lại trong cơ thể giảm nhanh. Ba cách giảm liều chiếu là rút ngắn thời gian, tăng khoảng cách và che chắn, ví dụ bằng chì. Kéo thanh trượt bên dưới để thấy đường giảm theo cấp số nhân.`,
      ],
      en: [
        R`A nucleus $^A_Z\mathrm X$ has $Z$ protons and $A-Z$ neutrons; $A$ is the mass number. A neutral atom has $Z$ electrons, not $A$. Rutherford's experiment showed that almost all alpha particles pass through gold foil and very few bounce back: the atom is mostly empty, with its mass concentrated in a tiny nucleus.`,
        R`A nucleus weighs less than its separate nucleons by an amount $\Delta m$, the mass defect. The binding energy is $W_{b}=\Delta m\,c^2$, with $1\ \mathrm u$ equivalent to about $931.5\ \mathrm{MeV}$. Stability is measured by binding energy per nucleon $\dfrac{W_{b}}{A}$, highest near iron and nickel; both fission of heavy nuclei and fusion of light ones release energy because they move towards that more stable region.`,
        R`Radioactivity is the spontaneous change of unstable nuclei. The number left after time $t$ is $N=N_0\cdot2^{-t/T}$, where $T$ is the half-life: each $T$ halves it. The activity is $H=\lambda N$ with $\lambda=\dfrac{\ln2}{T}$, measured in becquerels (Bq), one decay per second.`,
        R`Isotopes for medical diagnosis usually have short half-lives so the radiation left in the body falls quickly. The three ways to cut exposure are less time, more distance and shielding, for example with lead. Drag the slider below to see the exponential decline.`,
      ],
    },
    ungDung: [
      "Hiểu cách xác định tuổi cổ vật bằng carbon-14, vì sao chụp xạ hình dùng đồng vị phân rã nhanh, pin phóng xạ trên tàu vũ trụ, và giải nhóm câu hạt nhân chiếm khoảng một phần tư đề Vật lý tốt nghiệp.",
      "See how carbon-14 dates ancient objects, why medical scans use fast-decaying isotopes and how radioisotope batteries power spacecraft, and solve the nuclear questions that make up about a quarter of the graduation physics exam.",
    ],
    kyNang: [
      R`Làm việc với hàm mũ cơ số $\tfrac12$, đổi đơn vị năng lượng và phân biệt đại lượng tuyệt đối với đại lượng tính trên mỗi phần tử.`,
      R`Work with exponentials in base $\tfrac12$, convert energy units and tell an absolute quantity from a per-particle one.`,
    ],
    luyen: [
      {
        q: R`Iodine-131 dùng trong y tế có chu kì bán rã $8$ ngày. Sau $24$ ngày, lượng iodine-131 còn lại bằng bao nhiêu phần trăm ban đầu?`,
        qEn: R`Iodine-131, used in medicine, has a half-life of $8$ days. What percentage of it remains after $24$ days?`,
        answer: R`Còn $12{,}5\%$.`,
        answerEn: R`$12.5\%$ remains.`,
        steps: [
          R`Số chu kì đã qua: $24/8=3$.`,
          R`Phần còn lại: $2^{-3}=\tfrac18=12{,}5\%$. Đây là lý do đồng vị chẩn đoán chọn loại có chu kì ngắn.`,
        ],
        stepsEn: [
          R`Half-lives elapsed: $24/8=3$.`,
          R`Fraction left: $2^{-3}=\tfrac18=12.5\%$. This is why diagnostic isotopes have short half-lives.`,
        ],
        checks: [{ expr: "2**(-Rational(24,8))", expect: "Rational(1,8)" }],
      },
      {
        q: R`Hạt nhân helium $^4_2\mathrm{He}$ có độ hụt khối $0{,}0304\ \mathrm u$. Lấy $1\ \mathrm u\cdot c^2=931{,}5\ \mathrm{MeV}$. Tính năng lượng liên kết và năng lượng liên kết riêng.`,
        qEn: R`A helium nucleus $^4_2\mathrm{He}$ has a mass defect of $0.0304\ \mathrm u$. Take $1\ \mathrm u\cdot c^2=931.5\ \mathrm{MeV}$. Find the binding energy and the binding energy per nucleon.`,
        answer: R`Năng lượng liên kết khoảng $28{,}3\ \mathrm{MeV}$, năng lượng liên kết riêng khoảng $7{,}08\ \mathrm{MeV}$ trên mỗi nucleon.`,
        answerEn: R`Binding energy about $28.3\ \mathrm{MeV}$; about $7.08\ \mathrm{MeV}$ per nucleon.`,
        steps: [
          R`Năng lượng liên kết $W_{lk}=0{,}0304\cdot931{,}5=28{,}3176\ \mathrm{MeV}$.`,
          R`Hạt nhân có $A=4$ nucleon nên $W_{lk}/A=28{,}3176/4\approx7{,}08\ \mathrm{MeV}$.`,
        ],
        stepsEn: [
          R`Binding energy $W_{b}=0.0304\cdot931.5=28.3176\ \mathrm{MeV}$.`,
          R`The nucleus has $A=4$ nucleons, so $W_{b}/A=28.3176/4\approx7.08\ \mathrm{MeV}$.`,
        ],
        checks: [
          { expr: "Rational(304,10000)*Rational(9315,10)", expect: "Rational(283176,10000)" },
          { expr: "Rational(304,10000)*Rational(9315,10)/4", expect: "Rational(70794,10000)" },
        ],
      },
      {
        q: R`Mẫu gỗ cổ có lượng carbon-14 chỉ còn $25\%$ so với gỗ tươi cùng khối lượng. Chu kì bán rã của carbon-14 là $5730$ năm. Mẫu gỗ khoảng bao nhiêu tuổi?`,
        qEn: R`An ancient wood sample has only $25\%$ of the carbon-14 of fresh wood of the same mass. Carbon-14 has a half-life of $5730$ years. About how old is the sample?`,
        answer: R`Khoảng $11\,460$ năm.`,
        answerEn: R`About $11\,460$ years.`,
        steps: [
          R`Giải $2^{-t/T}=\tfrac14=2^{-2}$ nên $t/T=2$.`,
          R`Tuổi mẫu: $t=2\cdot5730=11\,460$ năm.`,
        ],
        stepsEn: [
          R`Solve $2^{-t/T}=\tfrac14=2^{-2}$, so $t/T=2$.`,
          R`Age: $t=2\cdot5730=11\,460$ years.`,
        ],
        checks: [{ expr: "solve(Eq(2**(-x), Rational(1,4)), x)[0]*5730", expect: "11460" }],
      },
    ],
  },
];
