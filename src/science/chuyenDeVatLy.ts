/**
 * Chuyên đề Vật lý theo chương trình GDPT 2018: động lượng (lớp 10), dao động (lớp 11),
 * điện trường (lớp 11) và khí lí tưởng (lớp 12). Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const vatLy: ChuyenDe[] = [
  {
    id: "dong-luong",
    area: "vat-ly",
    title: ["Lớp 10 · Động lượng, xung lượng và va chạm", "Grade 10 · Momentum, impulse and collisions"],
    giaiThich: {
      vi: [
        R`Động lượng của một vật là $\vec p=m\vec v$, đơn vị $\mathrm{kg\cdot m/s}$. Đây là đại lượng có hướng: hai xe cùng khối lượng chạy ngược chiều nhau có động lượng trái dấu. Khi giải, chọn một chiều dương rồi viết vận tốc kèm dấu.`,
        R`Lực tác dụng trong thời gian ngắn làm động lượng thay đổi: $\vec F\,\Delta t=\Delta\vec p$. Tích $F\Delta t$ gọi là xung lượng. Cùng một độ thay đổi động lượng, thời gian va chạm càng dài thì lực càng nhỏ. Đó là lý do túi khí và đệm nhảy cao giảm chấn thương.`,
        R`Hệ kín (ngoại lực bằng không hoặc triệt tiêu nhau) giữ nguyên tổng động lượng: $m_1\vec v_1+m_2\vec v_2=m_1\vec v_1\,'+m_2\vec v_2\,'$. Định luật này đúng cho mọi va chạm, kể cả khi vật bị bẹp hay dính vào nhau.`,
        R`Va chạm mềm là khi hai vật dính lại và chuyển động cùng vận tốc $v=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}$. Động lượng bảo toàn nhưng động năng thì không: một phần biến thành nhiệt và biến dạng. Đừng dùng bảo toàn động năng cho va chạm mềm.`,
      ],
      en: [
        R`An object's momentum is $\vec p=m\vec v$, measured in $\mathrm{kg\cdot m/s}$. It is a vector: two carts of equal mass moving in opposite directions have momenta of opposite sign. Choose a positive direction first, then write each velocity with its sign.`,
        R`A force acting for a short time changes momentum: $\vec F\,\Delta t=\Delta\vec p$. The product $F\Delta t$ is the impulse. For the same change in momentum, a longer contact time means a smaller force. That is why airbags and high-jump mats reduce injuries.`,
        R`In a closed system (no net external force) total momentum is conserved: $m_1\vec v_1+m_2\vec v_2=m_1\vec v_1\,'+m_2\vec v_2\,'$. This holds in every collision, even when objects dent or stick together.`,
        R`In a perfectly inelastic collision the objects stick and move with $v=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}$. Momentum is conserved but kinetic energy is not: part of it becomes heat and deformation. Do not use conservation of kinetic energy here.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao xe có vùng hấp thụ va chạm, vì sao súng giật lùi khi bắn, và tính vận tốc sau va chạm trong các bài thi THPT về xe goòng hay viên đạn găm vào bao cát.",
      "See why cars have crumple zones and why a gun recoils, and find velocities after collisions in exam problems about carts or a bullet lodging in a sandbag.",
    ],
    kyNang: [
      "Chọn chiều dương, viết đại lượng có hướng bằng dấu và nhận ra đại lượng nào bảo toàn, đại lượng nào mất đi.",
      "Choose a positive direction, write vector quantities with signs and tell which quantities are conserved and which are lost.",
    ],
    luyen: [
      {
        q: R`Xe A khối lượng $2\ \mathrm{kg}$ chạy với vận tốc $3\ \mathrm{m/s}$ đến va chạm với xe B khối lượng $1\ \mathrm{kg}$ đang đứng yên. Sau va chạm hai xe dính vào nhau. Tính vận tốc chung và phần động năng bị mất.`,
        qEn: R`Cart A of mass $2\ \mathrm{kg}$ moving at $3\ \mathrm{m/s}$ hits cart B of mass $1\ \mathrm{kg}$ at rest. They stick together. Find their common velocity and the kinetic energy lost.`,
        answer: R`Vận tốc chung $2\ \mathrm{m/s}$, động năng mất $3\ \mathrm{J}$.`,
        answerEn: R`Common velocity $2\ \mathrm{m/s}$; $3\ \mathrm{J}$ of kinetic energy is lost.`,
        steps: [
          R`Bảo toàn động lượng: $2\cdot3+1\cdot0=(2+1)v$ nên $v=2\ \mathrm{m/s}$.`,
          R`Động năng trước: $\tfrac12\cdot2\cdot3^2=9\ \mathrm{J}$. Sau: $\tfrac12\cdot3\cdot2^2=6\ \mathrm{J}$.`,
          R`Phần mất đi là $9-6=3\ \mathrm{J}$, biến thành nhiệt và biến dạng.`,
        ],
        stepsEn: [
          R`Conserve momentum: $2\cdot3+1\cdot0=(2+1)v$, so $v=2\ \mathrm{m/s}$.`,
          R`Kinetic energy before: $\tfrac12\cdot2\cdot3^2=9\ \mathrm{J}$. After: $\tfrac12\cdot3\cdot2^2=6\ \mathrm{J}$.`,
          R`The loss is $9-6=3\ \mathrm{J}$, turned into heat and deformation.`,
        ],
        checks: [
          { expr: "(2*3 + 1*0)/(2+1)", expect: "2" },
          { expr: "Rational(1,2)*2*3**2 - Rational(1,2)*3*2**2", expect: "3" },
        ],
      },
      {
        q: R`Quả bóng $0{,}5\ \mathrm{kg}$ bay vuông góc vào tường với tốc độ $10\ \mathrm{m/s}$ rồi bật ngược lại với tốc độ $8\ \mathrm{m/s}$. Thời gian tiếp xúc là $0{,}02\ \mathrm{s}$. Tính độ lớn lực trung bình tường tác dụng lên bóng.`,
        qEn: R`A $0.5\ \mathrm{kg}$ ball flies straight at a wall at $10\ \mathrm{m/s}$ and rebounds at $8\ \mathrm{m/s}$. Contact lasts $0.02\ \mathrm{s}$. Find the magnitude of the average force from the wall.`,
        answer: R`Lực trung bình $450\ \mathrm{N}$.`,
        answerEn: R`The average force is $450\ \mathrm{N}$.`,
        steps: [
          R`Chọn chiều dương là chiều bóng bật ra. Vận tốc trước là $-10$, sau là $+8\ \mathrm{m/s}$.`,
          R`$\Delta p=0{,}5\,(8-(-10))=9\ \mathrm{kg\cdot m/s}$. Lấy $8-10$ là sai vì quên đổi chiều.`,
          R`Lực trung bình $F=\Delta p/\Delta t=9/0{,}02=450\ \mathrm{N}$.`,
        ],
        stepsEn: [
          R`Take the rebound direction as positive. The velocity is $-10$ before and $+8\ \mathrm{m/s}$ after.`,
          R`$\Delta p=0.5\,(8-(-10))=9\ \mathrm{kg\cdot m/s}$. Using $8-10$ forgets that the direction reversed.`,
          R`$F=\Delta p/\Delta t=9/0.02=450\ \mathrm{N}$.`,
        ],
        checks: [{ expr: "Rational(1,2)*(8-(-10))/Rational(2,100)", expect: "450" }],
      },
    ],
  },
  {
    id: "dao-dong",
    area: "vat-ly",
    title: ["Lớp 11 · Dao động điều hòa, con lắc lò xo và con lắc đơn", "Grade 11 · Simple harmonic motion, springs and pendulums"],
    lab: "pendulum",
    giaiThich: {
      vi: [
        R`Dao động điều hòa có li độ $x=A\cos(\omega t+\varphi)$. Biên độ $A$ là độ lệch lớn nhất, tần số góc $\omega$ tính bằng $\mathrm{rad/s}$, chu kì $T=\dfrac{2\pi}{\omega}$ là thời gian một dao động toàn phần và tần số $f=\dfrac1T$.`,
        R`Đạo hàm cho vận tốc $v=-A\omega\sin(\omega t+\varphi)$ và gia tốc $a=-\omega^2x$. Tốc độ lớn nhất $v_{\max}=A\omega$ ở vị trí cân bằng, gia tốc lớn nhất $\omega^2A$ ở biên. Hệ thức độc lập với thời gian: $A^2=x^2+\dfrac{v^2}{\omega^2}$.`,
        R`Con lắc lò xo có $\omega=\sqrt{\dfrac km}$, nên $T=2\pi\sqrt{\dfrac mk}$: vật nặng hơn thì dao động chậm hơn. Con lắc đơn với góc nhỏ có $T=2\pi\sqrt{\dfrac lg}$: chu kì không phụ thuộc khối lượng quả nặng, chỉ phụ thuộc chiều dài dây và gia tốc trọng trường.`,
        R`Vì $T$ tỉ lệ với $\sqrt l$, muốn chu kì giảm một nửa phải cắt dây còn một phần tư. Kéo thử thanh trượt bên dưới để thấy đường cong căn bậc hai này.`,
      ],
      en: [
        R`Simple harmonic motion has displacement $x=A\cos(\omega t+\varphi)$. The amplitude $A$ is the largest displacement, the angular frequency $\omega$ is in $\mathrm{rad/s}$, the period $T=\dfrac{2\pi}{\omega}$ is the time for one full oscillation and the frequency is $f=\dfrac1T$.`,
        R`Differentiating gives velocity $v=-A\omega\sin(\omega t+\varphi)$ and acceleration $a=-\omega^2x$. The top speed $v_{\max}=A\omega$ occurs at equilibrium and the largest acceleration $\omega^2A$ at the extremes. A time-free relation is $A^2=x^2+\dfrac{v^2}{\omega^2}$.`,
        R`A mass on a spring has $\omega=\sqrt{\dfrac km}$, so $T=2\pi\sqrt{\dfrac mk}$: a heavier mass oscillates more slowly. A simple pendulum at small angles has $T=2\pi\sqrt{\dfrac lg}$: the period does not depend on the bob's mass, only on the string length and gravity.`,
        R`Since $T$ is proportional to $\sqrt l$, halving the period needs a string one quarter as long. Drag the slider below to see this square-root curve.`,
      ],
    },
    ungDung: [
      "Chỉnh đồng hồ quả lắc chạy nhanh hay chậm, hiểu giảm xóc xe máy, và giải nhóm câu dao động hay gặp nhất trong đề Vật lý lớp 11 và đề tốt nghiệp.",
      "Adjust a pendulum clock that runs fast or slow, understand motorbike suspension, and solve the oscillation questions common in grade 11 and graduation physics exams.",
    ],
    kyNang: [
      R`Đọc ý nghĩa vật lý của từng tham số trong một hàm lượng giác, dùng đạo hàm để đi từ li độ sang vận tốc và gia tốc, và suy luận tỉ lệ với căn bậc hai.`,
      R`Read the physical meaning of each parameter in a trigonometric function, use derivatives to go from position to velocity and acceleration, and reason with square-root proportionality.`,
    ],
    luyen: [
      {
        q: R`Con lắc lò xo có $k=100\ \mathrm{N/m}$, vật nặng $m=0{,}25\ \mathrm{kg}$, dao động với biên độ $5\ \mathrm{cm}$. Tính tần số góc, chu kì và tốc độ lớn nhất.`,
        qEn: R`A spring with $k=100\ \mathrm{N/m}$ carries a mass $m=0.25\ \mathrm{kg}$ oscillating with amplitude $5\ \mathrm{cm}$. Find the angular frequency, the period and the top speed.`,
        answer: R`$\omega=20\ \mathrm{rad/s}$, chu kì $T=\dfrac{\pi}{10}\approx0{,}314\ \mathrm{s}$, tốc độ lớn nhất $1\ \mathrm{m/s}$.`,
        answerEn: R`$\omega=20\ \mathrm{rad/s}$, period $T=\dfrac{\pi}{10}\approx0.314\ \mathrm{s}$, top speed $1\ \mathrm{m/s}$.`,
        steps: [
          R`Tần số góc $\omega=\sqrt{k/m}=\sqrt{100/0{,}25}=\sqrt{400}=20\ \mathrm{rad/s}$.`,
          R`Chu kì $T=2\pi/\omega=2\pi/20=\pi/10\approx0{,}314\ \mathrm{s}$.`,
          R`Đổi $A=5\ \mathrm{cm}=0{,}05\ \mathrm{m}$, rồi $v_{\max}=A\omega=0{,}05\cdot20=1\ \mathrm{m/s}$.`,
        ],
        stepsEn: [
          R`$\omega=\sqrt{k/m}=\sqrt{100/0.25}=\sqrt{400}=20\ \mathrm{rad/s}$.`,
          R`$T=2\pi/\omega=2\pi/20=\pi/10\approx0.314\ \mathrm{s}$.`,
          R`Convert $A=5\ \mathrm{cm}=0.05\ \mathrm{m}$, then $v_{\max}=A\omega=0.05\cdot20=1\ \mathrm{m/s}$.`,
        ],
        checks: [
          { expr: "sqrt(100/Rational(1,4))", expect: "20" },
          { expr: "2*pi/20", expect: "pi/10" },
          { expr: "Rational(5,100)*20", expect: "1" },
        ],
      },
      {
        q: R`Con lắc đơn dài $1\ \mathrm{m}$ ở nơi có $g=\pi^2\ \mathrm{m/s^2}$. Tính chu kì. Muốn chu kì còn $1\ \mathrm{s}$ thì dây dài bao nhiêu?`,
        qEn: R`A simple pendulum is $1\ \mathrm{m}$ long where $g=\pi^2\ \mathrm{m/s^2}$. Find its period. How long must the string be for a period of $1\ \mathrm{s}$?`,
        answer: R`Chu kì $2\ \mathrm{s}$; dây cần dài $0{,}25\ \mathrm{m}$.`,
        answerEn: R`The period is $2\ \mathrm{s}$; the string must be $0.25\ \mathrm{m}$ long.`,
        steps: [
          R`Chu kì $T=2\pi\sqrt{1/\pi^2}=2\pi\cdot\tfrac1\pi=2\ \mathrm{s}$.`,
          R`Chu kì giảm một nửa nên $\sqrt l$ giảm một nửa, tức $l$ còn một phần tư.`,
          R`$l=1/4=0{,}25\ \mathrm{m}$. Kiểm lại: $2\pi\sqrt{0{,}25/\pi^2}=2\pi\cdot\tfrac{0{,}5}{\pi}=1\ \mathrm{s}$.`,
        ],
        stepsEn: [
          R`$T=2\pi\sqrt{1/\pi^2}=2\pi\cdot\tfrac1\pi=2\ \mathrm{s}$.`,
          R`Halving the period halves $\sqrt l$, so $l$ becomes one quarter.`,
          R`$l=1/4=0.25\ \mathrm{m}$. Check: $2\pi\sqrt{0.25/\pi^2}=2\pi\cdot\tfrac{0.5}{\pi}=1\ \mathrm{s}$.`,
        ],
        checks: [
          { expr: "2*pi*sqrt(1/pi**2)", expect: "2" },
          { expr: "2*pi*sqrt(Rational(1,4)/pi**2)", expect: "1" },
        ],
      },
    ],
  },
  {
    id: "dien-truong",
    area: "vat-ly",
    title: ["Lớp 11 · Định luật Coulomb và điện trường", "Grade 11 · Coulomb's law and electric fields"],
    giaiThich: {
      vi: [
        R`Hai điện tích điểm $q_1$, $q_2$ cách nhau $r$ trong chân không đẩy hoặc hút nhau bằng lực $F=k\dfrac{|q_1q_2|}{r^2}$ với $k=9\cdot10^9\ \mathrm{N\cdot m^2/C^2}$. Cùng dấu thì đẩy, trái dấu thì hút. Trong môi trường có hằng số điện môi $\varepsilon$, lực giảm $\varepsilon$ lần.`,
        R`Lực tỉ lệ nghịch với bình phương khoảng cách: tăng khoảng cách lên gấp đôi thì lực còn một phần tư, gấp ba thì còn một phần chín. Nhớ đổi $\mathrm{cm}$ sang $\mathrm{m}$ và $\mu\mathrm C$ sang $10^{-6}\ \mathrm C$ trước khi thay số.`,
        R`Điện trường là tính chất của không gian quanh điện tích: $\vec E=\dfrac{\vec F}{q}$ với $q$ là điện tích thử, đơn vị $\mathrm{V/m}$. Quanh điện tích điểm $Q$, $E=k\dfrac{|Q|}{r^2}$, hướng ra xa nếu $Q>0$ và hướng vào nếu $Q<0$.`,
        R`Nhiều điện tích cùng tạo điện trường thì cộng các vectơ cường độ (nguyên lý chồng chất). Giữa hai bản kim loại phẳng song song tích điện trái dấu, điện trường gần như đều: $E=\dfrac Ud$ với $U$ là hiệu điện thế và $d$ là khoảng cách hai bản.`,
      ],
      en: [
        R`Two point charges $q_1$, $q_2$ a distance $r$ apart in vacuum repel or attract with force $F=k\dfrac{|q_1q_2|}{r^2}$, where $k=9\cdot10^9\ \mathrm{N\cdot m^2/C^2}$. Like charges repel and unlike charges attract. In a medium of permittivity $\varepsilon$, the force is $\varepsilon$ times smaller.`,
        R`The force follows an inverse square law: doubling the distance leaves a quarter of the force, tripling it leaves a ninth. Convert $\mathrm{cm}$ to $\mathrm{m}$ and $\mu\mathrm C$ to $10^{-6}\ \mathrm C$ before substituting.`,
        R`The electric field describes the space around charges: $\vec E=\dfrac{\vec F}{q}$ for a test charge $q$, measured in $\mathrm{V/m}$. Around a point charge $Q$, $E=k\dfrac{|Q|}{r^2}$, pointing away if $Q>0$ and towards it if $Q<0$.`,
        R`Fields from several charges add as vectors (superposition). Between two parallel plates with opposite charges the field is nearly uniform: $E=\dfrac Ud$, where $U$ is the voltage and $d$ the plate separation.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao lược nhựa hút giấy vụn sau khi chải tóc, máy lọc bụi tĩnh điện và máy photocopy hoạt động thế nào, và tính lực trong các bài điện tích lớp 11.",
      "Understand why a plastic comb picks up paper after brushing hair, how electrostatic dust filters and photocopiers work, and compute forces in grade 11 charge problems.",
    ],
    kyNang: [
      "Đổi đơn vị có lũy thừa của 10, lập luận theo tỉ lệ nghịch bình phương và cộng vectơ.",
      "Convert units with powers of ten, reason with an inverse square law and add vectors.",
    ],
    luyen: [
      {
        q: R`Hai điện tích $q_1=2\ \mu\mathrm C$ và $q_2=3\ \mu\mathrm C$ đặt cách nhau $3\ \mathrm{cm}$ trong chân không. Tính lực tương tác. Nếu dời ra cách nhau $6\ \mathrm{cm}$ thì lực bằng bao nhiêu?`,
        qEn: R`Charges $q_1=2\ \mu\mathrm C$ and $q_2=3\ \mu\mathrm C$ are $3\ \mathrm{cm}$ apart in vacuum. Find the force between them. What is it when they are $6\ \mathrm{cm}$ apart?`,
        answer: R`Lực đẩy $60\ \mathrm{N}$; ở $6\ \mathrm{cm}$ còn $15\ \mathrm{N}$.`,
        answerEn: R`A repulsive force of $60\ \mathrm{N}$; at $6\ \mathrm{cm}$ it is $15\ \mathrm{N}$.`,
        steps: [
          R`Đổi đơn vị: $q_1q_2=6\cdot10^{-12}\ \mathrm{C^2}$, $r=0{,}03\ \mathrm m$ nên $r^2=9\cdot10^{-4}\ \mathrm{m^2}$.`,
          R`$F=9\cdot10^9\cdot\dfrac{6\cdot10^{-12}}{9\cdot10^{-4}}=60\ \mathrm N$. Hai điện tích cùng dấu nên đẩy nhau.`,
          R`Khoảng cách gấp đôi nên lực chia bốn: $60/4=15\ \mathrm N$.`,
        ],
        stepsEn: [
          R`Convert units: $q_1q_2=6\cdot10^{-12}\ \mathrm{C^2}$ and $r=0.03\ \mathrm m$, so $r^2=9\cdot10^{-4}\ \mathrm{m^2}$.`,
          R`$F=9\cdot10^9\cdot\dfrac{6\cdot10^{-12}}{9\cdot10^{-4}}=60\ \mathrm N$. Both charges are positive, so they repel.`,
          R`Doubling the distance divides the force by four: $60/4=15\ \mathrm N$.`,
        ],
        checks: [
          { expr: "9*10**9*2*10**-6*3*10**-6/(Rational(3,100))**2", expect: "60" },
          { expr: "9*10**9*2*10**-6*3*10**-6/(Rational(6,100))**2", expect: "15" },
        ],
      },
      {
        q: R`Tính cường độ điện trường do điện tích $Q=4\ \mathrm{nC}$ gây ra tại điểm cách nó $10\ \mathrm{cm}$ trong chân không. Đặt tại đó electron $e=1{,}6\cdot10^{-19}\ \mathrm C$ thì lực điện lên electron bằng bao nhiêu?`,
        qEn: R`Find the field strength of a charge $Q=4\ \mathrm{nC}$ at a point $10\ \mathrm{cm}$ away in vacuum. What force acts on an electron with $e=1.6\cdot10^{-19}\ \mathrm C$ placed there?`,
        answer: R`$E=3600\ \mathrm{V/m}$; lực lên electron $5{,}76\cdot10^{-16}\ \mathrm N$, hướng về phía $Q$.`,
        answerEn: R`$E=3600\ \mathrm{V/m}$; the force on the electron is $5.76\cdot10^{-16}\ \mathrm N$, towards $Q$.`,
        steps: [
          R`Đổi $10\ \mathrm{cm}=0{,}1\ \mathrm m$, rồi $E=9\cdot10^9\cdot\dfrac{4\cdot10^{-9}}{0{,}1^2}=\dfrac{36}{0{,}01}=3600\ \mathrm{V/m}$.`,
          R`Lực lên electron $F=|e|E=1{,}6\cdot10^{-19}\cdot3600=5{,}76\cdot10^{-16}\ \mathrm N$.`,
          R`Electron mang điện âm nên lực ngược chiều điện trường, tức hướng về $Q$.`,
        ],
        stepsEn: [
          R`$E=9\cdot10^9\cdot\dfrac{4\cdot10^{-9}}{0.1^2}=\dfrac{36}{0.01}=3600\ \mathrm{V/m}$.`,
          R`$F=|e|E=1.6\cdot10^{-19}\cdot3600=5.76\cdot10^{-16}\ \mathrm N$.`,
          R`The electron is negative, so the force points against the field, towards $Q$.`,
        ],
        checks: [
          { expr: "9*10**9*4*10**-9/(Rational(1,10))**2", expect: "3600" },
          { expr: "Rational(16,10)*10**-19*3600", expect: "Rational(576,100)*10**-16" },
        ],
      },
    ],
  },
  {
    id: "khi-li-tuong",
    area: "vat-ly",
    title: ["Lớp 12 · Khí lí tưởng và phương trình trạng thái", "Grade 12 · Ideal gases and the equation of state"],
    giaiThich: {
      vi: [
        R`Trạng thái một lượng khí được mô tả bằng ba thông số: áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$ tính bằng kelvin, với $T=t+273$ khi $t$ đo bằng $^\circ\mathrm C$. Quên đổi sang kelvin là lỗi hay gặp nhất.`,
        R`Với một lượng khí không đổi: đẳng nhiệt thì $pV$ không đổi (Boyle), đẳng tích thì $\dfrac pT$ không đổi (Charles), đẳng áp thì $\dfrac VT$ không đổi (Gay-Lussac). Gộp cả ba: $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$.`,
        R`Phương trình Clapeyron gắn với số mol: $pV=nRT$ với $R\approx8{,}31\ \mathrm{J/(mol\cdot K)}$. Dùng đơn vị SI: $p$ theo $\mathrm{Pa}$, $V$ theo $\mathrm{m^3}$. Một lít bằng $10^{-3}\ \mathrm{m^3}$.`,
        R`Mô hình khí lí tưởng coi phân tử như chất điểm va chạm đàn hồi, bỏ qua lực hút giữa chúng. Nó khớp tốt với không khí ở áp suất thường, kém đi khi khí bị nén rất mạnh hoặc gần hóa lỏng.`,
      ],
      en: [
        R`A fixed amount of gas is described by its pressure $p$, volume $V$ and absolute temperature $T$ in kelvin, with $T=t+273$ when $t$ is in $^\circ\mathrm C$. Forgetting to convert to kelvin is the most common mistake.`,
        R`For a fixed amount of gas: at constant temperature $pV$ is constant (Boyle), at constant volume $\dfrac pT$ is constant (Charles), at constant pressure $\dfrac VT$ is constant (Gay-Lussac). Together: $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$.`,
        R`The ideal gas law links these to the number of moles: $pV=nRT$ with $R\approx8.31\ \mathrm{J/(mol\cdot K)}$. Use SI units: $p$ in $\mathrm{Pa}$ and $V$ in $\mathrm{m^3}$. One litre is $10^{-3}\ \mathrm{m^3}$.`,
        R`The ideal gas model treats molecules as points colliding elastically and ignores attraction between them. It fits air at ordinary pressure well and works less well for strongly compressed gases or gases close to liquefying.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao lốp xe căng hơn khi trời nắng, vì sao bình xịt ghi cảnh báo không để gần lửa, và tính áp suất, thể tích trong các câu khí lí tưởng của đề tốt nghiệp.",
      "See why tyres get harder on hot days and why aerosol cans warn against heat, and compute pressure and volume in ideal gas questions on the graduation exam.",
    ],
    kyNang: [
      "Đổi nhiệt độ sang kelvin, nhận ra đại lượng nào giữ nguyên và dùng tỉ lệ thuận, tỉ lệ nghịch giữa các đại lượng.",
      "Convert temperatures to kelvin, spot which quantity is held fixed and use direct and inverse proportion.",
    ],
    luyen: [
      {
        q: R`Lốp xe được bơm đến $2{,}0\ \mathrm{atm}$ lúc $27^\circ\mathrm C$. Buổi trưa lốp nóng lên $57^\circ\mathrm C$, coi thể tích lốp không đổi. Áp suất trong lốp lúc trưa là bao nhiêu?`,
        qEn: R`A tyre is pumped to $2.0\ \mathrm{atm}$ at $27^\circ\mathrm C$. At noon it warms to $57^\circ\mathrm C$ with its volume unchanged. What is the pressure at noon?`,
        answer: R`Áp suất $2{,}2\ \mathrm{atm}$.`,
        answerEn: R`The pressure is $2.2\ \mathrm{atm}$.`,
        steps: [
          R`Đổi sang kelvin: $T_1=300\ \mathrm K$, $T_2=330\ \mathrm K$.`,
          R`Đẳng tích: $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}$ nên $p_2=2{,}0\cdot\dfrac{330}{300}=2{,}2\ \mathrm{atm}$.`,
          R`Nếu quên đổi kelvin sẽ ra $2\cdot57/27\approx4{,}2\ \mathrm{atm}$, gấp đôi một cách vô lý.`,
        ],
        stepsEn: [
          R`Convert to kelvin: $T_1=300\ \mathrm K$, $T_2=330\ \mathrm K$.`,
          R`Constant volume: $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}$, so $p_2=2.0\cdot\dfrac{330}{300}=2.2\ \mathrm{atm}$.`,
          R`Forgetting kelvin gives $2\cdot57/27\approx4.2\ \mathrm{atm}$, an absurd doubling.`,
        ],
        checks: [{ expr: "2*(57+273)/(27+273)", expect: "Rational(11,5)" }],
      },
      {
        q: R`Bình kín chứa $2\ \mathrm{mol}$ khí ở $300\ \mathrm K$, thể tích $50\ \mathrm L$. Lấy $R=8{,}31\ \mathrm{J/(mol\cdot K)}$. Tính áp suất khí. Nén đẳng nhiệt khí xuống còn $20\ \mathrm L$ thì áp suất bằng bao nhiêu?`,
        qEn: R`A sealed vessel holds $2\ \mathrm{mol}$ of gas at $300\ \mathrm K$ in $50\ \mathrm L$. Take $R=8.31\ \mathrm{J/(mol\cdot K)}$. Find the pressure. If the gas is compressed isothermally to $20\ \mathrm L$, what is the new pressure?`,
        answer: R`Áp suất $99\,720\ \mathrm{Pa}\approx1{,}0\cdot10^5\ \mathrm{Pa}$; sau khi nén $249\,300\ \mathrm{Pa}$.`,
        answerEn: R`The pressure is $99\,720\ \mathrm{Pa}\approx1.0\cdot10^5\ \mathrm{Pa}$; after compression it is $249\,300\ \mathrm{Pa}$.`,
        steps: [
          R`Đổi $V=50\ \mathrm L=0{,}05\ \mathrm{m^3}$.`,
          R`Áp suất $p=\dfrac{nRT}{V}=\dfrac{2\cdot8{,}31\cdot300}{0{,}05}=99\,720\ \mathrm{Pa}$.`,
          R`Đẳng nhiệt: $p_2=p_1\dfrac{V_1}{V_2}=99\,720\cdot\dfrac{50}{20}=249\,300\ \mathrm{Pa}$.`,
        ],
        stepsEn: [
          R`Convert $V=50\ \mathrm L=0.05\ \mathrm{m^3}$.`,
          R`$p=\dfrac{nRT}{V}=\dfrac{2\cdot8.31\cdot300}{0.05}=99\,720\ \mathrm{Pa}$.`,
          R`Isothermal: $p_2=p_1\dfrac{V_1}{V_2}=99\,720\cdot\dfrac{50}{20}=249\,300\ \mathrm{Pa}$.`,
        ],
        checks: [
          { expr: "2*Rational(831,100)*300/Rational(5,100)", expect: "99720" },
          { expr: "99720*Rational(50,20)", expect: "249300" },
        ],
      },
    ],
  },
];
