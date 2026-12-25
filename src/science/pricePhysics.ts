import type { ScienceLayer } from "./lessons.ts";

type Pair = [string, string];

export type PricePhysicsId = "brownian" | "alpha" | "entropy";

export type PricePhysicsConcept = {
  id: PricePhysicsId;
  label: Pair;
  title: Pair;
  bridge: Pair;
  physics: Pair;
  finance: Pair;
  formula: Pair;
  limits: Pair;
  example: Pair;
  drill: ScienceLayer["drill"];
};

export const pricePhysics: PricePhysicsConcept[] = [
  {
    id: "brownian",
    label: ["Chuyển động Brown", "Brownian motion"],
    title: [
      "Chuyển động Brown: biến động tăng theo căn bậc hai thời gian",
      "Brownian motion: volatility grows with the square root of time",
    ],
    bridge: [
      "Va chạm ngẫu nhiên làm độ dời quân phương tăng theo thời gian; trong tài chính, độ lệch chuẩn của log return tăng theo căn bậc hai thời gian.",
      "Random collisions make mean squared displacement grow with time; in finance, the standard deviation of log returns grows with the square root of time.",
    ],
    physics: [
      "Trong nước, hạt phấn hoa chuyển động dích dắc vì bị vô số phân tử nước va chạm ngẫu nhiên. Einstein (1905) mô tả giới hạn khuếch tán: độ dời trung bình bằng 0, còn độ dời quân phương trong một chiều là $\\langle (x(t)-x(0))^2\\rangle = 2Dt$, với $D$ là hệ số khuếch tán. Trong ba chiều, $\\langle r^2\\rangle = 6Dt$.",
      "In water, a pollen grain jitters because countless water molecules strike it at random. Einstein (1905) described the diffusive limit: mean displacement is zero, while the mean squared displacement in one dimension is $\\langle (x(t)-x(0))^2\\rangle = 2Dt$, where $D$ is the diffusion coefficient. In three dimensions, $\\langle r^2\\rangle = 6Dt$.",
    ],
    finance: [
      "Bachelier (1900) dùng chuyển động Brown để mô tả giá. Trong mô hình Brown hình học, giá dương $S_t$ thỏa $dS_t=\\mu S_t\\,dt+\\sigma S_t\\,dW_t$, với $\\mu$ là tốc độ tăng kỳ vọng và $\\sigma$ là độ biến động. Logarit tỷ lệ giá có phân phối chuẩn với kỳ vọng $(\\mu-\\sigma^2/2)t$ và phương sai $\\sigma^2t$. Vì vậy độ lệch chuẩn của log return tỷ lệ với $\\sqrt{t}$: nếu độ biến động năm là $\\sigma$, một quý có độ lệch chuẩn $\\sigma/2$ và một tháng có khoảng $\\sigma/\\sqrt{12}$.",
      "Bachelier (1900) used Brownian motion to model prices. In the geometric Brownian model, the positive price $S_t$ satisfies $dS_t=\\mu S_t\\,dt+\\sigma S_t\\,dW_t$, where $\\mu$ is the expected growth rate and $\\sigma$ is volatility. The logarithm of the price ratio is normal with mean $(\\mu-\\sigma^2/2)t$ and variance $\\sigma^2t$. The standard deviation of log returns therefore scales with $\\sqrt{t}$: with annual volatility $\\sigma$, one quarter has standard deviation $\\sigma/2$ and one month has about $\\sigma/\\sqrt{12}$.",
    ],
    formula: [
      "$\\ln(S_t/S_0)\\sim N\\left((\\mu-\\sigma^2/2)t,\\ \\sigma^2t\\right),\\qquad \\mathrm{SD}[\\ln(S_t/S_0)]=\\sigma\\sqrt{t}$.",
      "$\\ln(S_t/S_0)\\sim N\\left((\\mu-\\sigma^2/2)t,\\ \\sigma^2t\\right),\\qquad \\mathrm{SD}[\\ln(S_t/S_0)]=\\sigma\\sqrt{t}$.",
    ],
    limits: [
      "Mô hình giả định các số gia độc lập, dừng và có phương sai hữu hạn. Lợi suất thực tế thường có đuôi béo, cụm biến động và bước nhảy, nên $\\sigma\\sqrt{t}$ là quy tắc của mô hình chứ không phải định luật hay dự báo chắc chắn. Giá cổ phiếu không thể âm, vì thế Brown hình học phù hợp hơn Brown cộng tính cho giá.",
      "The model assumes independent, stationary increments with finite variance. Real returns often have fat tails, volatility clustering and jumps, so $\\sigma\\sqrt{t}$ is a model rule, not a law or a certain forecast. Stock prices cannot be negative, which is why geometric rather than arithmetic Brownian motion is used for prices.",
    ],
    example: [
      "Giả định $\\sigma=20\\%$ một năm và trung bình log return bằng 0. Trong 3 tháng, $t=1/4$, độ lệch chuẩn là $20\\%\\times\\sqrt{1/4}=10\\%$. Trong 1 tháng, $t=1/12$, độ lệch chuẩn khoảng $5{,}77\\%$. Độ lệch chuẩn tăng gấp đôi khi thời gian tăng gấp bốn.",
      "Assume annual volatility $\\sigma=20\\%$ and zero mean log return. Over 3 months, $t=1/4$, the standard deviation is $20\\%\\times\\sqrt{1/4}=10\\%$. Over 1 month, $t=1/12$, it is about $5.77\\%$. Doubling the standard deviation requires four times the time.",
    ],
    drill: {
      q: "Giả định log return một cổ phiếu tuân theo mô hình Brown với độ lệch chuẩn năm $\\sigma=30\\%$ và trung bình log return bằng 0. Độ lệch chuẩn của log return trong 4 tháng là bao nhiêu? Làm tròn đến 0,1 điểm phần trăm.",
      qEn: "Assume a stock's log return follows a Brownian model with annual volatility $\\sigma=30\\%$ and zero mean log return. What is the standard deviation of the log return over 4 months? Round to 0.1 percentage point.",
      steps: [
        "Đổi 4 tháng sang năm: $t=4/12=1/3$.",
        "Dùng quy tắc căn bậc hai: $\\mathrm{SD}=\\sigma\\sqrt{t}=0{,}30\\times\\sqrt{1/3}\\approx0{,}1732$.",
        "Đổi sang phần trăm và làm tròn: khoảng $17{,}3\\%$.",
      ],
      stepsEn: [
        "Convert 4 months to years: $t=4/12=1/3$.",
        "Apply the square-root rule: $\\mathrm{SD}=\\sigma\\sqrt{t}=0.30\\times\\sqrt{1/3}\\approx0.1732$.",
        "Convert to percent and round: about $17.3\\%$.",
      ],
      answer: "Khoảng $17{,}3\\%$ (chính xác hơn: $17{,}32\\%$).",
      answerEn: "About $17.3\\%$ (more precisely $17.32\\%$).",
    },
  },
  {
    id: "alpha",
    label: ["Phân rã alpha", "Alpha decay"],
    title: [
      "Phân rã alpha: mô hình suy giảm theo chu kỳ bán rã",
      "Alpha decay: a model of decline with a half-life",
    ],
    bridge: [
      "Số hạt nhân còn lại giảm theo hàm mũ với chu kỳ bán rã; cùng dạng hàm này dùng cho tác động giá suy giảm dần hoặc độ lệch khỏi giá trị cân bằng.",
      "The number of remaining nuclei falls exponentially with a half-life; the same function models a fading price impact or a deviation returning toward equilibrium.",
    ],
    physics: [
      "Hạt nhân không bền có thể phát ra hạt alpha, tức hạt nhân helium-4 gồm hai proton và hai neutron: ${}^{A}_{Z}\\mathrm{X}\\to{}^{A-4}_{Z-2}\\mathrm{Y}+{}^{4}_{2}\\mathrm{He}$. Với một mẫu gồm nhiều hạt nhân giống nhau, tốc độ phân rã tỷ lệ với số hạt còn lại: $dN/dt=-\\lambda N$, nên $N(t)=N_0e^{-\\lambda t}$. Chu kỳ bán rã $T_{1/2}=\\ln 2/\\lambda$ là thời gian để một nửa số hạt phân rã. Mỗi hạt nhân phân rã ngẫu nhiên, nhưng hằng số phân rã $\\lambda$ đặc trưng cho từng loại hạt nhân.",
      "An unstable nucleus can emit an alpha particle, a helium-4 nucleus of two protons and two neutrons: ${}^{A}_{Z}\\mathrm{X}\\to{}^{A-4}_{Z-2}\\mathrm{Y}+{}^{4}_{2}\\mathrm{He}$. In a sample of many identical nuclei, the decay rate is proportional to the number remaining: $dN/dt=-\\lambda N$, so $N(t)=N_0e^{-\\lambda t}$. The half-life $T_{1/2}=\\ln 2/\\lambda$ is the time for half the nuclei to decay. Each nucleus decays at random, but the decay constant $\\lambda$ is characteristic of the nuclide.",
    ],
    finance: [
      "Hàm mũ mô tả một tác động lớn lên giá hoặc một độ lệch khỏi giá trị cân bằng đang tan dần. Nếu hiệu ứng $x$ giảm theo thời gian liên tục với $dx/dt=-\\lambda x$, hoặc theo các bước $x_n=\\phi^n x_0$ với $0<\\phi<1$, thì thời gian bán rã là $T_{1/2}=\\ln 2/\\lambda$ hoặc $T_{1/2}=\\ln(1/2)/\\ln\\phi$. Sau $k$ chu kỳ bán rã, chỉ còn lại tỷ lệ $(1/2)^k$ của tác động ban đầu. Trong tài chính, 'alpha' còn là tên của lợi suất vượt mức Jensen, hoàn toàn khác hạt alpha và phân rã alpha.",
      "An exponential function describes a large trade's price impact or a deviation from equilibrium fading over time. If an effect $x$ decays continuously as $dx/dt=-\\lambda x$, or in discrete steps as $x_n=\\phi^n x_0$ with $0<\\phi<1$, the half-life is $T_{1/2}=\\ln 2/\\lambda$ or $T_{1/2}=\\ln(1/2)/\\ln\\phi$. After $k$ half-lives, the fraction of the initial effect left is $(1/2)^k$. In finance, 'alpha' is also the name of Jensen's excess return, which has nothing to do with alpha particles or alpha decay.",
    ],
    formula: [
      "$N(t)=N_0e^{-\\lambda t}=N_0\\,2^{-t/T_{1/2}},\\qquad T_{1/2}=\\dfrac{\\ln 2}{\\lambda}$.",
      "$N(t)=N_0e^{-\\lambda t}=N_0\\,2^{-t/T_{1/2}},\\qquad T_{1/2}=\\dfrac{\\ln 2}{\\lambda}$.",
    ],
    limits: [
      "Đây là tương tự toán học về hàm mũ, không phải cơ chế vật lý của thị trường. Chu kỳ bán rã của tác động giá hay độ lệch phải được ước lượng từ dữ liệu và có thể thay đổi theo thời gian. Một cú sốc giá không phải là chất phóng xạ, và mô hình phân rã đều là giả định cần kiểm tra.",
      "This is a mathematical analogy through the exponential function, not a physical mechanism inside markets. The half-life of a price impact or deviation must be estimated from data and can change over time. A price shock is not radioactive material, and smooth exponential decay is an assumption to test.",
    ],
    example: [
      "Một cú sốc giả định 80 bps suy giảm với chu kỳ bán rã 20 phút. Sau 60 phút, tức 3 chu kỳ, còn $80\\times(1/2)^3=10$ bps; sau 120 phút còn $1{,}25$ bps. Với một mẫu vật lý có $T_{1/2}=8$ ngày, sau 24 ngày còn $1/8$ số hạt.",
      "A hypothetical shock of 80 bps fades with a 20-minute half-life. After 60 minutes, or 3 half-lives, $80\\times(1/2)^3=10$ bps remain; after 120 minutes, $1.25$ bps remain. For a physical sample with $T_{1/2}=8$ days, one eighth of the nuclei remain after 24 days.",
    ],
    drill: {
      q: "Một cú sốc giá giả định là 60 bps và suy giảm theo hàm mũ với chu kỳ bán rã 10 phút. Sau 40 phút còn bao nhiêu bps?",
      qEn: "A hypothetical price shock of 60 bps decays exponentially with a 10-minute half-life. How many bps remain after 40 minutes?",
      steps: [
        "40 phút bằng $40/10=4$ chu kỳ bán rã.",
        "Mỗi chu kỳ còn một nửa, nên sau 4 chu kỳ còn $60\\times2^{-4}$.",
        "$60/16=3{,}75$.",
      ],
      stepsEn: [
        "40 minutes equals $40/10=4$ half-lives.",
        "Each half-life leaves one half, so after 4 half-lives the remainder is $60\\times2^{-4}$.",
        "$60/16=3.75$.",
      ],
      answer: "Còn $3{,}75$ bps.",
      answerEn: "$3.75$ bps remain.",
    },
  },
  {
    id: "entropy",
    label: ["Entropy", "Entropy"],
    title: [
      "Entropy: đo mức bất định, không phải định luật của giá",
      "Entropy: a measure of uncertainty, not a law of prices",
    ],
    bridge: [
      "Entropy nhiệt động lực học đo mức phân tán năng lượng; trong tài chính, entropy Shannon cùng họ công thức được dùng để đo mức bất định của phân phối lợi suất, nhưng hai đại lượng khác nhau.",
      "Thermodynamic entropy measures how energy spreads out; in finance, Shannon entropy uses a related formula to measure uncertainty in a return distribution, but the two quantities are different.",
    ],
    physics: [
      "Entropy là một đại lượng trạng thái của hệ nhiệt động lực học. Với quá trình thuận nghịch, độ biến thiên của nó là $\\Delta S=Q_{\\mathrm{rev}}/T$. Ở mức vi mô, Boltzmann viết $S=k_B\\ln\\Omega$, với $\\Omega$ là số cách sắp xếp vi mô tương ứng với một trạng thái vĩ mô và $k_B=1{,}380649\\times10^{-23}\\,\\mathrm{J/K}$. Định luật thứ hai nói rằng trong một hệ cô lập, $\\Delta S\\ge0$: hệ tiến tới những trạng thái vĩ mô có nhiều cách sắp xếp hơn. Entropy không đơn giản chỉ là 'hỗn loạn'; nó gắn với số trạng thái vi mô và nhiệt độ.",
      "Entropy is a state quantity of a thermodynamic system. In a reversible process its change is $\\Delta S=Q_{\\mathrm{rev}}/T$. At the microscopic level Boltzmann wrote $S=k_B\\ln\\Omega$, where $\\Omega$ is the number of microstates compatible with a macrostate and $k_B=1.380649\\times10^{-23}\\,\\mathrm{J/K}$. The second law says that in an isolated system $\\Delta S\\ge0$: the system moves toward macrostates with more arrangements. Entropy is not simply 'disorder'; it is tied to the number of microstates and to temperature.",
    ],
    finance: [
      "Trong lý thuyết thông tin, entropy Shannon của một biến ngẫu nhiên rời rạc nhận các giá trị $x_i$ với xác suất $p_i$ là $H=-\\sum_i p_i\\log_2 p_i$, quy ước $0\\log_2 0=0$. Đơn vị là bit khi dùng logarit cơ số 2. Với một phiên chỉ có hai kết quả tăng hoặc giảm, xác suất tăng $p$ cho $H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$. $H$ lớn nhất bằng 1 bit khi $p=0{,}5$ và bằng 0 khi kết quả đã chắc chắn. Trong tài chính, người ta dùng độ đo này cho độ bất định của dấu lợi suất, của phân phối lợi suất sau khi chia thành các khoảng, hoặc của phân phối hàm ý từ quyền chọn. Với phân phối liên tục có phương sai cố định $\\sigma^2$, phân phối chuẩn có entropy vi phân lớn nhất, $h(X)=\\tfrac{1}{2}\\ln(2\\pi e\\sigma^2)$. Đó là một lý do mô hình hóa bằng phân phối chuẩn, không phải bằng chứng rằng lợi suất thực tế có phân phối chuẩn.",
      "In information theory, the Shannon entropy of a discrete random variable taking values $x_i$ with probabilities $p_i$ is $H=-\\sum_i p_i\\log_2 p_i$, with the convention $0\\log_2 0=0$. The unit is the bit when logarithms are base 2. For a session that only rises or falls, an up probability $p$ gives $H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$. $H$ is largest at 1 bit when $p=0.5$ and equals 0 when the outcome is certain. In finance this measure describes uncertainty in the sign of returns, in return distributions after binning, or in a risk-neutral distribution implied by options. Among continuous distributions with fixed variance $\\sigma^2$, the normal distribution maximizes differential entropy, $h(X)=\\tfrac{1}{2}\\ln(2\\pi e\\sigma^2)$. That is one reason to use a normal model, not evidence that actual returns are normal.",
    ],
    formula: [
      "$H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$. Số kết quả đồng khả năng tương đương là $2^H$.",
      "$H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$. The equivalent number of equally likely outcomes is $2^H$.",
    ],
    limits: [
      "Entropy nhiệt động lực học $S$ có đơn vị J/K; entropy Shannon $H$ đo thông tin và bất định. Chúng có dạng toán học tương tự nhưng khác đơn vị, định nghĩa và ý nghĩa, nên không thể thay thế nhau. Entropy của dữ liệu quá khứ không dự báo hướng giá, và ước lượng entropy từ mẫu nhỏ bị lệch; việc chọn khoảng chia dữ liệu cũng làm thay đổi kết quả. Các mô hình chọn phân phối có entropy cực đại là giả định mô hình hóa, không phải quy luật thị trường.",
      "Thermodynamic entropy $S$ has units of J/K; Shannon entropy $H$ measures information and uncertainty. They share a mathematical form but differ in units, definition and meaning, so one cannot replace the other. Entropy of past data does not predict the direction of prices, and estimates from small samples are biased; the chosen data bins also change the result. Choosing a maximum-entropy distribution is a modelling assumption, not a law of markets.",
    ],
    example: [
      "Nếu xác suất phiên tăng là $p=0{,}9$ và giảm là $0{,}1$, entropy nhị phân là $H\\approx0{,}469$ bit, tương đương khoảng $2^{0{,}469}\\approx1{,}38$ khả năng đồng xác suất. Nếu $p=0{,}5$, $H=1$ bit. Khi một chiều gần như chắc chắn, entropy giảm, nhưng điều đó không cho biết chiều nào sẽ xảy ra.",
      "If the probability of an up session is $p=0.9$ and of a down session is $0.1$, binary entropy is $H\\approx0.469$ bits, equivalent to about $2^{0.469}\\approx1.38$ equally likely outcomes. If $p=0.5$, $H=1$ bit. When one direction is nearly certain, entropy falls, but that does not say which direction will occur.",
    ],
    drill: {
      q: "Một mô hình ước lượng xác suất phiên tăng là 0,8 và phiên giảm là 0,2. Tính entropy nhị phân theo bit, làm tròn 3 chữ số thập phân.",
      qEn: "A model estimates an up-session probability of 0.8 and a down-session probability of 0.2. Find the binary entropy in bits, rounded to 3 decimal places.",
      steps: [
        "Dùng $H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$ với $p=0{,}8$.",
        "$-0{,}8\\log_2 0{,}8\\approx0{,}2575$.",
        "$-0{,}2\\log_2 0{,}2\\approx0{,}4644$.",
        "Cộng lại: $H\\approx0{,}7219$, làm tròn $0{,}722$ bit.",
      ],
      stepsEn: [
        "Use $H(p)=-p\\log_2p-(1-p)\\log_2(1-p)$ with $p=0.8$.",
        "$-0.8\\log_2 0.8\\approx0.2575$.",
        "$-0.2\\log_2 0.2\\approx0.4644$.",
        "Add: $H\\approx0.7219$, which rounds to $0.722$ bits.",
      ],
      answer: "Khoảng $0{,}722$ bit.",
      answerEn: "About $0.722$ bits.",
    },
  },
];

export const pricePhysicsReferences = [
  "Einstein, A. (1905). Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen. Annalen der Physik, 322(8), 549–560.",
  "Bachelier, L. (1900). Théorie de la spéculation. Annales scientifiques de l’École Normale Supérieure, 17, 21–86.",
  "Shannon, C. E. (1948). A Mathematical Theory of Communication. Bell System Technical Journal, 27, 379–423 and 623–656.",
  "Krane, K. S. (1988). Introductory Nuclear Physics. Wiley.",
  "Boltzmann, L. (1877). Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung respektive den Sätzen über das Gleichgewicht der lebendigen Kraft. Wiener Berichte, 76, 373–435.",
];

/** Standard deviation of a Brownian log return over `years`, given annual volatility in percent. */
export function brownianStdDev(annualVolPercent: number, years: number) {
  return annualVolPercent * Math.sqrt(years);
}

/** Remaining amount after `elapsed` when a quantity decays with the given half-life. */
export function halfLifeRemaining(initial: number, halfLife: number, elapsed: number) {
  return initial * 2 ** (-elapsed / halfLife);
}

/** Shannon entropy in bits of a Bernoulli outcome with probability `p` of success. */
export function binaryEntropyBits(p: number) {
  if (p <= 0 || p >= 1) return 0;
  return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}
