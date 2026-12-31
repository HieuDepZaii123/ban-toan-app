import type { ModelLesson } from "./scienceModels.ts";

/**
 * Năm bài thêm theo khuôn carbon-14: thang pH, vi khuẩn nhân đôi, decibel, nhiệt độ theo độ cao
 * và sai số khảo sát. Mỗi đáp số đã được tính lại trong ScienceModels.test.tsx.
 */

const pH = (mmol: number) => -Math.log10(mmol / 1000);

const START = 100;
const TARGET = 1_000_000;
const toMillion = (doubling: number) => doubling * Math.log2(TARGET / START);

const BASE_DB = 70;
const loud = (n: number) => (n >= 1 ? BASE_DB + 10 * Math.log10(n) : Number.NaN);

const LAPSE = 6.5;
const FOOT = 0.3;
const PEAK = 3.147;
const tempAt = (h: number, foot: number) => foot - LAPSE * (h - FOOT);

const margin = (n: number) => (n > 0 ? 100 / Math.sqrt(n) : Number.POSITIVE_INFINITY);

export const MORE_LESSONS: readonly ModelLesson[] = [
  {
    id: "thang-ph",
    area: "hoa",
    strand: ["Hóa học", "Chemistry"],
    title: ["Pha loãng axit thì pH đổi thế nào?", "What happens to pH when you dilute an acid?"],
    question: [
      "Dung dịch HCl có nồng độ 0,01 mol/L. pH của nó bằng bao nhiêu, và nếu pha loãng 10 lần thì pH tăng hay giảm, bao nhiêu?",
      "A hydrochloric acid solution is 0.01 mol/L. What is its pH, and if you dilute it tenfold does the pH rise or fall, and by how much?",
    ],
    model: "\\mathrm{pH}\\approx -\\log_{10}\\left(\\frac{[\\mathrm{H^+}]}{1\\,\\mathrm{mol/L}}\\right)",
    modelNote: [
      "pH được định nghĩa theo hoạt độ ion H⁺. Với HCl loãng, ta dùng gần đúng giá trị nồng độ H⁺ theo mol/L và coi HCl phân li hoàn toàn. Khi pH tăng 1 đơn vị, nồng độ này giảm 10 lần trong mô hình.",
      "pH is defined using hydrogen ion activity. For dilute HCl, we approximate activity by the numerical H⁺ concentration in mol/L and assume full dissociation. A rise of one pH unit corresponds to a tenfold fall in concentration in this model.",
    ],
    slider: { label: ["Nồng độ HCl (mmol/L)", "HCl concentration (mmol/L)"], min: 1, max: 100, step: 1, initial: 10, unit: "" },
    chart: { xMax: 100, yMax: 4, xLabel: ["mmol/L", "mmol/L"], yLabel: ["pH", "pH"], xTicks: [0, 25, 50, 75, 100], yTicks: [0, 1, 2, 3, 4] },
    curve: (x) => (x > 0 ? pH(x) : Number.NaN),
    marker: (c) => [c, pH(c)],
    metrics: (c) => [
      { label: ["pH", "pH"], value: pH(c), digits: 2 },
      { label: ["[H⁺] gấp nước tinh khiết", "[H⁺] versus pure water"], value: (c / 1000) / 1e-7, digits: 0, unit: [" lần", " times"] },
    ],
    steps: [
      { claim: ["$[\\mathrm{H^+}]=0{,}01=10^{-2}$ mol/L.", "$[\\mathrm{H^+}]=0.01=10^{-2}$ mol/L."], why: ["Axit mạnh phân li hết, mỗi phân tử HCl cho một ion $\\mathrm{H^+}$.", "A strong acid dissociates fully; each HCl gives one $\\mathrm{H^+}$ ion."] },
      { claim: ["$\\mathrm{pH}=-\\log 10^{-2}=2$.", "$\\mathrm{pH}=-\\log 10^{-2}=2$."], why: ["$\\log 10^{a}=a$.", "$\\log 10^{a}=a$."] },
      { claim: ["Pha loãng 10 lần: $[\\mathrm{H^+}]=10^{-3}$ nên pH tăng lên 3.", "Dilute tenfold: $[\\mathrm{H^+}]=10^{-3}$, so the pH rises to 3."], why: ["$\\log\\dfrac{c}{10}=\\log c-1$, nên pH tăng đúng 1 đơn vị.", "$\\log\\dfrac{c}{10}=\\log c-1$, so the pH rises by exactly one unit."] },
    ],
    limit: [
      "Ở đây ta xét HCl loãng ở 25 °C. Khi nồng độ axit xuống gần $10^{-7}$ mol/L, ion $\\mathrm{H^+}$ do nước phân li cũng phải tính vào, nên pH không vượt quá 7 dù pha loãng mãi.",
      "Here we consider dilute HCl at 25 °C. Near $10^{-7}$ mol/L the $\\mathrm{H^+}$ from water itself counts too, so the pH never passes 7 however much you dilute.",
    ],
    mcq: {
      prompt: ["Dung dịch có pH = 3 có $[\\mathrm{H^+}]$ gấp bao nhiêu lần dung dịch có pH = 5?", "A solution at pH 3 has how many times the $[\\mathrm{H^+}]$ of one at pH 5?"],
      options: [["2 lần", "2 times"], ["10 lần", "10 times"], ["100 lần", "100 times"], ["1000 lần", "1000 times"]],
      hint: ["Mỗi khi pH giảm 1 đơn vị, nồng độ H⁺ tăng gấp 10 trong mô hình này.", "In this model each drop of one pH unit multiplies the H⁺ concentration by ten."],
      answer: 2,
      why: ["Chênh 2 đơn vị pH là $10^2=100$ lần.", "Two pH units apart is $10^2=100$ times."],
    },
    tf: {
      context: ["Trong mô hình gần đúng cho HCl loãng với nồng độ $c$ mol/L, dùng $\\mathrm{pH}=-\\log c$.", "For dilute HCl at $c$ mol/L, use the approximation $\\mathrm{pH}=-\\log c$."],
      items: [
        { text: ["Với $c=0{,}001$ thì pH = 3.", "With $c=0.001$, the pH is 3."], truth: true, why: ["$-\\log 10^{-3}=3$.", "$-\\log 10^{-3}=3$."] },
        { text: ["pH là hàm số đồng biến theo $c$.", "pH increases with $c$."], truth: false, why: ["$-\\log c$ nghịch biến: axit đặc hơn thì pH nhỏ hơn.", "$-\\log c$ decreases: a stronger acid has a smaller pH."] },
        { text: ["Tăng nồng độ gấp đôi thì pH tăng khoảng 0,3.", "Doubling the concentration raises the pH by about 0.3."], truth: false, why: ["$-\\log 2c=-\\log c-\\log 2$ và $\\log 2\\approx 0{,}301$.", "$-\\log 2c=-\\log c-\\log 2$ and $\\log 2\\approx 0.301$."] },
        { text: ["pH = 0 nghĩa là dung dịch không có ion $\\mathrm{H^+}$.", "pH 0 means the solution has no $\\mathrm{H^+}$ ions."], truth: false, why: ["pH = 0 ứng với $c=1$ mol/L, rất nhiều $\\mathrm{H^+}$.", "pH 0 means $c=1$ mol/L, a great deal of $\\mathrm{H^+}$."] },
      ],
    },
    short: {
      prompt: ["Dung dịch có $[\\mathrm{H^+}]=0{,}0005$ mol/L. Tính pH, làm tròn đến hàng phần mười.", "A solution has $[\\mathrm{H^+}]=0.0005$ mol/L. Find the pH to one decimal place."],
      hint: ["Viết 0,0005 thành 5 × 10⁻⁴. Tính 4 − log₁₀(5).", "Write 0.0005 as 5 × 10⁻⁴. Evaluate 4 − log₁₀(5)."],
      answer: 3.3,
      why: ["$-\\log(5\\cdot 10^{-4})=4-\\log 5\\approx 4-0{,}699\\approx 3{,}3$.", "$-\\log(5\\cdot 10^{-4})=4-\\log 5\\approx 4-0.699\\approx 3.3$."],
    },
    links: [
      { href: "/kien-thuc/11/phep-tinh-log", label: ["Lớp 11: Phép tính logarit", "Grade 11: Logarithm rules"] },
      { href: "/kien-thuc/11/ham-mu", label: ["Lớp 11: Hàm số mũ và logarit", "Grade 11: Exponential and log functions"] },
    ],
  },
  {
    id: "vi-khuan",
    area: "sinh-hoc",
    strand: ["Sinh học", "Biology"],
    title: ["Bao lâu thì đĩa thạch có một triệu vi khuẩn?", "How long until the dish holds a million bacteria?"],
    question: [
      "Một đĩa thạch có 100 vi khuẩn, cứ 20 phút số vi khuẩn lại nhân đôi. Sau bao lâu đĩa có 1 triệu vi khuẩn?",
      "A dish starts with 100 bacteria, and the number doubles every 20 minutes. When does it reach one million?",
    ],
    model: "N(t)=N_0\\cdot 2^{\\frac{t}{d}}\\iff t=d\\cdot\\log_2\\frac{N}{N_0}",
    modelNote: [
      "$N_0=100$ là số vi khuẩn ban đầu, $d$ là thời gian nhân đôi (phút). Trên đồ thị, số vi khuẩn tính bằng nghìn con.",
      "$N_0=100$ is the starting count and $d$ the doubling time in minutes. The chart counts bacteria in thousands.",
    ],
    slider: { label: ["Thời gian nhân đôi (phút)", "Doubling time (minutes)"], min: 10, max: 40, step: 5, initial: 20, unit: "" },
    chart: { xMax: 10, yMax: 1200, xLabel: ["giờ", "hours"], yLabel: ["nghìn con", "thousand"], xTicks: [0, 2, 4, 6, 8, 10], yTicks: [0, 300, 600, 900, 1200] },
    curve: (hours, d) => (START * 2 ** ((60 * hours) / d)) / 1000,
    marker: (d) => [toMillion(d) / 60, TARGET / 1000],
    metrics: (d) => [
      { label: ["Đạt 1 triệu con sau", "Reaches one million after"], value: toMillion(d), digits: 0, unit: [" phút", " minutes"] },
      { label: ["Số lần nhân đôi", "Doublings"], value: Math.log2(TARGET / START), digits: 1 },
    ],
    steps: [
      { claim: ["$100\\cdot 2^{\\frac{t}{20}}=10^6$ nên $2^{\\frac{t}{20}}=10^4$.", "$100\\cdot 2^{\\frac{t}{20}}=10^6$, so $2^{\\frac{t}{20}}=10^4$."], why: ["Chia hai vế cho 100.", "Divide both sides by 100."] },
      { claim: ["$\\dfrac{t}{20}=\\log_2 10^4=4\\log_2 10\\approx 13{,}29$.", "$\\dfrac{t}{20}=\\log_2 10^4=4\\log_2 10\\approx 13.29$."], why: ["Lấy logarit cơ số 2 để đưa số mũ xuống.", "Take a base-2 logarithm to bring the exponent down."] },
      { claim: ["$t\\approx 20\\cdot 13{,}29\\approx 266$ phút, tức khoảng 4 giờ 26 phút.", "$t\\approx 20\\cdot 13.29\\approx 266$ minutes, about 4 hours 26 minutes."], why: ["Chỉ khoảng 13 lần nhân đôi đã đủ đi từ 100 lên 1 triệu: đó là sức mạnh của hàm mũ.", "Only about 13 doublings take 100 to a million: that is how fast exponentials grow."] },
    ],
    limit: [
      "Trên đĩa thật, thức ăn và chỗ ở cạn dần nên vi khuẩn chậm lại và dừng, giống bài cá trong hồ theo mô hình logistic. Mô hình mũ chỉ đúng ở giai đoạn đầu.",
      "On a real dish food and space run out, so growth slows and stops, like the lake-fish lesson's logistic model. The exponential model only fits the early phase.",
    ],
    mcq: {
      prompt: ["Với thời gian nhân đôi 20 phút, sau 2 giờ số vi khuẩn gấp bao nhiêu lần ban đầu?", "With a 20-minute doubling time, how many times the start is the count after 2 hours?"],
      options: ["6", "12", "32", "64"],
      hint: ["Đổi hai giờ ra phút rồi chia cho 20. Dùng số lần nhân đôi làm số mũ của 2.", "Convert two hours to minutes and divide by 20. Use this number of doublings as the exponent of 2."],
      answer: 3,
      why: ["2 giờ là 6 lần nhân đôi, nên gấp $2^6=64$ lần.", "Two hours is 6 doublings, so $2^6=64$ times."],
    },
    tf: {
      context: ["Cho $N(t)=100\\cdot 2^{\\frac{t}{20}}$ là số vi khuẩn sau $t$ phút.", "Let $N(t)=100\\cdot 2^{\\frac{t}{20}}$ be the bacteria after $t$ minutes."],
      items: [
        { text: ["Sau 40 phút, số vi khuẩn tăng thêm 200 con.", "After 40 minutes the count has grown by 200."], truth: false, why: ["$N(40)=400$, tức tăng thêm 300 con.", "$N(40)=400$, an increase of 300."] },
        { text: ["$N(60)=800$.", "$N(60)=800$."], truth: true, why: ["$100\\cdot 2^3=800$.", "$100\\cdot 2^3=800$."] },
        { text: ["Có thể viết $N(t)=100e^{kt}$ với $k=\\dfrac{\\ln 2}{20}\\approx 0{,}0347$.", "We can write $N(t)=100e^{kt}$ with $k=\\dfrac{\\ln 2}{20}\\approx 0.0347$."], truth: true, why: ["$2^{\\frac{t}{20}}=e^{\\frac{t\\ln 2}{20}}$.", "$2^{\\frac{t}{20}}=e^{\\frac{t\\ln 2}{20}}$."] },
        { text: ["Tăng từ 1000 lên 2000 con mất thời gian gấp 10 lần so với tăng từ 100 lên 200 con.", "Going from 1000 to 2000 takes ten times as long as going from 100 to 200."], truth: false, why: ["Mỗi lần nhân đôi đều mất 20 phút, dù đang có bao nhiêu con.", "Every doubling takes 20 minutes, whatever the count."] },
      ],
    },
    short: {
      prompt: ["Sau bao nhiêu phút đĩa có 25 600 vi khuẩn?", "After how many minutes does the dish hold 25,600 bacteria?"],
      hint: ["Chia 25 600 cho 100 để tìm hệ số tăng. Mỗi lần nhân đôi cần 20 phút.", "Divide 25,600 by 100 to find the growth factor. Each doubling takes 20 minutes."],
      answer: 160,
      why: ["$\\dfrac{25\\,600}{100}=256=2^8$, nên $t=8\\cdot 20=160$ phút.", "$\\dfrac{25\\,600}{100}=256=2^8$, so $t=8\\cdot 20=160$ minutes."],
    },
    links: [
      { href: "/kien-thuc/11/ham-mu", label: ["Lớp 11: Hàm số mũ", "Grade 11: Exponential functions"] },
      { href: "/kien-thuc/11/pt-log", label: ["Lớp 11: Phương trình logarit", "Grade 11: Logarithmic equations"] },
    ],
  },
  {
    id: "decibel",
    area: "vat-ly",
    strand: ["Âm học", "Acoustics"],
    title: ["Hai cái loa có to gấp đôi không?", "Are two loudspeakers twice as loud?"],
    question: [
      "Một cái loa phát ra âm 70 dB. Bật thêm một loa giống hệt bên cạnh thì tiếng ồn có thành 140 dB không?",
      "One loudspeaker gives 70 dB. Switch on an identical one beside it: is the noise now 140 dB?",
    ],
    model: "L=10\\log\\frac{I}{I_0},\\qquad L_n=70+10\\log n",
    modelNote: [
      "$L$ tính bằng dB, $I$ là cường độ âm, $I_0$ là ngưỡng nghe, $L_n$ là mức của $n$ loa 70 dB. Các loa cộng cường độ $I$ lại với nhau, còn mức dB thì đi theo logarit của tổng đó.",
      "$L$ is in dB, $I$ is the sound intensity, $I_0$ the hearing threshold and $L_n$ the level of $n$ speakers at 70 dB. Speakers add their intensities $I$, while the dB level follows the logarithm of that total.",
    ],
    slider: { label: ["Số loa cùng phát", "Speakers playing"], min: 1, max: 20, step: 1, initial: 2, unit: "" },
    chart: { xMax: 20, yMax: 90, xLabel: ["số loa", "speakers"], yLabel: ["dB", "dB"], xTicks: [0, 5, 10, 15, 20], yTicks: [0, 30, 60, 90] },
    curve: (n) => loud(n),
    marker: (n) => [n, loud(n)],
    metrics: (n) => [
      { label: ["Mức cường độ âm", "Sound level"], value: loud(n), digits: 1, unit: [" dB", " dB"] },
      { label: ["Tăng thêm so với một loa", "Gain over one speaker"], value: loud(n) - BASE_DB, digits: 1, unit: [" dB", " dB"] },
    ],
    steps: [
      { claim: ["Hai loa giống nhau cho cường độ $2I$.", "Two identical speakers give intensity $2I$."], why: ["Âm từ các nguồn độc lập cộng cường độ, không cộng số dB.", "Independent sources add intensities, not decibels."] },
      { claim: ["$L_2=10\\log\\dfrac{2I}{I_0}=10\\log\\dfrac{I}{I_0}+10\\log 2$.", "$L_2=10\\log\\dfrac{2I}{I_0}=10\\log\\dfrac{I}{I_0}+10\\log 2$."], why: ["$\\log(ab)=\\log a+\\log b$.", "$\\log(ab)=\\log a+\\log b$."] },
      { claim: ["$L_2\\approx 70+3{,}01\\approx 73$ dB, không phải 140 dB.", "$L_2\\approx 70+3.01\\approx 73$ dB, not 140 dB."], why: ["$10\\log 2\\approx 3{,}01$.", "$10\\log 2\\approx 3.01$."] },
    ],
    limit: [
      "Mô hình coi các loa phát độc lập, không cùng pha. Tai người cảm thấy âm to gấp đôi khi mức tăng khoảng 10 dB, chứ không phải 3 dB. Nghe lâu ở mức từ khoảng 85 dB trở lên có thể hại tai.",
      "The model treats the speakers as independent, not in phase. Ears sense roughly twice the loudness at about +10 dB, not +3 dB. Long exposure from about 85 dB up can damage hearing.",
    ],
    mcq: {
      prompt: ["Mười loa giống nhau, mỗi loa 70 dB, cùng phát thì mức cường độ âm là", "Ten identical speakers at 70 dB each, playing together, give"],
      options: ["80 dB", "700 dB", "77 dB", "170 dB"],
      hint: ["Cộng 10 × log₁₀(số loa) vào mức của một loa.", "Add 10 × log₁₀(number of speakers) to the level of one speaker."],
      answer: 0,
      why: ["$70+10\\log 10=70+10=80$ dB.", "$70+10\\log 10=70+10=80$ dB."],
    },
    tf: {
      context: ["Cho mức cường độ âm $L=10\\log\\dfrac{I}{I_0}$ (dB).", "Let the sound level be $L=10\\log\\dfrac{I}{I_0}$ (dB)."],
      items: [
        { text: ["Cường độ âm tăng 10 lần thì $L$ tăng 10 dB.", "Ten times the intensity raises $L$ by 10 dB."], truth: true, why: ["$10\\log 10=10$.", "$10\\log 10=10$."] },
        { text: ["Âm 90 dB có cường độ gấp 100 lần âm 70 dB.", "A 90 dB sound has 100 times the intensity of a 70 dB sound."], truth: true, why: ["Chênh 20 dB là $10^2$ lần.", "A 20 dB gap is $10^2$ times."] },
        { text: ["$L=0$ dB nghĩa là không có âm thanh.", "$L=0$ dB means there is no sound."], truth: false, why: ["$L=0$ khi $I=I_0$, tức âm vừa đủ nghe.", "$L=0$ when $I=I_0$, a sound just at the edge of hearing."] },
        { text: ["Hai loa 70 dB cùng phát cho mức 140 dB.", "Two 70 dB speakers together give 140 dB."], truth: false, why: ["Chỉ khoảng 73 dB.", "Only about 73 dB."] },
      ],
    },
    short: {
      prompt: ["Cần bao nhiêu loa giống nhau, mỗi loa 70 dB, để đạt 90 dB?", "How many identical 70 dB speakers are needed to reach 90 dB?"],
      hint: ["Tính mức tăng 90 − 70 rồi chia cho 10 để tìm log₁₀ của số loa.", "Divide the increase 90 − 70 by 10 to find the base-10 logarithm of the speaker count."],
      answer: 100,
      why: ["$10\\log n=20\\iff n=10^2=100$.", "$10\\log n=20\\iff n=10^2=100$."],
    },
    links: [
      { href: "/kien-thuc/11/phep-tinh-log", label: ["Lớp 11: Phép tính logarit", "Grade 11: Logarithm rules"] },
      { href: "/kien-thuc/11/pt-log", label: ["Lớp 11: Phương trình logarit", "Grade 11: Logarithmic equations"] },
    ],
  },
  {
    id: "nhiet-do-do-cao",
    area: "doi-song",
    strand: ["Trái đất và khí hậu", "Earth and climate"],
    title: ["Trên đỉnh Fansipan lạnh bao nhiêu?", "How cold is it on top of Fansipan?"],
    question: [
      "Ở chân núi cao 300 m, nhiệt độ là 25 °C. Lên đỉnh Fansipan, cao khoảng 3147 m, thì nhiệt độ khoảng bao nhiêu?",
      "At the foot of the mountain, 300 m up, it is 25 °C. What is the temperature on Fansipan's summit, about 3147 m up?",
    ],
    model: "T(h)=T_0-a\\,(h-h_0)",
    modelNote: [
      "$T_0$ là nhiệt độ ở chân núi, $h_0=0{,}3$ km là độ cao chân núi, $h$ tính bằng km. Trong tầng đối lưu, trung bình cứ lên cao 1 km thì không khí lạnh đi khoảng $a=6{,}5$ °C, nên nhiệt độ là hàm số bậc nhất của độ cao.",
      "$T_0$ is the temperature at the foot, $h_0=0.3$ km the foot's height, and $h$ is in km. In the lower atmosphere the air cools on average about $a=6.5$ °C per kilometre, so temperature is a linear function of height.",
    ],
    slider: { label: ["Nhiệt độ ở chân núi (°C)", "Temperature at the foot (°C)"], min: 15, max: 35, step: 1, initial: 25, unit: "" },
    chart: { xMax: 3.5, yMax: 40, xLabel: ["km", "km"], yLabel: ["°C", "°C"], xTicks: [0, 1, 2, 3], yTicks: [0, 10, 20, 30, 40] },
    curve: (h, foot) => tempAt(h, foot),
    marker: (foot) => [PEAK, tempAt(PEAK, foot)],
    metrics: (foot) => [
      { label: ["Nhiệt độ trên đỉnh", "Summit temperature"], value: tempAt(PEAK, foot), digits: 1, unit: [" °C", " °C"] },
      { label: ["Lạnh hơn chân núi", "Colder than the foot by"], value: LAPSE * (PEAK - FOOT), digits: 1, unit: [" °C", " °C"] },
    ],
    steps: [
      { claim: ["Độ cao chênh lệch: $3147-300=2847$ m $=2{,}847$ km.", "Height gained: $3147-300=2847$ m $=2.847$ km."], why: ["Mô hình tính theo km, nên đổi đơn vị trước.", "The model works in km, so convert first."] },
      { claim: ["Nhiệt độ giảm $6{,}5\\cdot 2{,}847\\approx 18{,}5$ °C.", "The temperature drops $6.5\\cdot 2.847\\approx 18.5$ °C."], why: ["Hệ số góc cho biết mỗi km giảm bao nhiêu độ.", "The slope says how many degrees are lost per km."] },
      { claim: ["$T\\approx 25-18{,}5=6{,}5$ °C.", "$T\\approx 25-18.5=6.5$ °C."], why: ["Vì vậy leo Fansipan mùa hè vẫn cần áo ấm.", "That is why a summer climb up Fansipan still needs a warm jacket."] },
    ],
    limit: [
      "6,5 °C mỗi km là mức trung bình. Không khí khô lạnh nhanh hơn, không khí ẩm lạnh chậm hơn, và nhiệt độ còn đổi theo mùa, giờ trong ngày, gió và mây.",
      "6.5 °C per km is an average. Dry air cools faster, moist air slower, and temperature also shifts with season, time of day, wind and cloud.",
    ],
    mcq: {
      prompt: ["Theo mô hình, cứ lên cao thêm 1000 m thì nhiệt độ", "By the model, each extra 1000 m of height makes the temperature"],
      options: [["tăng 6,5 °C", "rise by 6.5 °C"], ["giảm 6,5 °C", "fall by 6.5 °C"], ["giảm 65 °C", "fall by 65 °C"], ["không đổi", "stay the same"]],
      hint: ["Đổi 1 000 m thành 1 km rồi xét dấu của hệ số góc.", "Convert 1,000 m to 1 km and check the sign of the slope."],
      answer: 1,
      why: ["1000 m là 1 km, và hệ số góc là $-6{,}5$.", "1000 m is 1 km, and the slope is $-6.5$."],
    },
    tf: {
      context: ["Cho $T(h)=25-6{,}5(h-0{,}3)$ với $h$ là độ cao tính bằng km.", "Let $T(h)=25-6.5(h-0.3)$ with height $h$ in km."],
      items: [
        { text: ["$T(0)=25$.", "$T(0)=25$."], truth: false, why: ["Chân núi ở độ cao 0,3 km. Thay $h=0$ ta được $T(0)=26{,}95$ °C.", "The foot is at 0.3 km. Substituting $h=0$ gives $T(0)=26.95$ °C."] },
        { text: ["$T$ là hàm số đồng biến.", "$T$ is an increasing function."], truth: false, why: ["Hệ số góc $-6{,}5<0$ nên hàm nghịch biến.", "The slope $-6.5<0$, so it decreases."] },
        { text: ["Ở độ cao 2 km, nhiệt độ khoảng 14 °C.", "At 2 km it is about 14 °C."], truth: true, why: ["$25-6{,}5\\cdot 1{,}7=13{,}95$.", "$25-6.5\\cdot 1.7=13.95$."] },
        { text: ["Nhiệt độ bằng 0 °C ở độ cao khoảng 5 km.", "It reaches 0 °C at about 5 km."], truth: false, why: ["$h=0{,}3+\\dfrac{25}{6{,}5}\\approx 4{,}1$ km.", "$h=0.3+\\dfrac{25}{6.5}\\approx 4.1$ km."] },
      ],
    },
    short: {
      prompt: ["Theo mô hình $T(h)=25-6{,}5(h-0{,}3)$, ở độ cao bao nhiêu mét thì nhiệt độ là 12 °C?", "By $T(h)=25-6.5(h-0.3)$, at what height in metres is it 12 °C?"],
      hint: ["Chia độ giảm 25 − 12 cho 6,5. Cộng độ cao chân núi rồi đổi từ km sang m.", "Divide the drop 25 − 12 by 6.5. Add the elevation at the foot, then convert km to metres."],
      answer: 2300,
      why: ["$6{,}5(h-0{,}3)=13\\iff h-0{,}3=2\\iff h=2{,}3$ km $=2300$ m.", "$6.5(h-0.3)=13\\iff h-0.3=2\\iff h=2.3$ km $=2300$ m."],
    },
    links: [
      { href: "/kien-thuc/8/ham-bac-nhat", label: ["Lớp 8: Hàm số bậc nhất", "Grade 8: Linear functions"] },
    ],
  },
  {
    id: "sai-so-khao-sat",
    area: "thong-ke",
    strand: ["Thống kê và xã hội", "Statistics and society"],
    title: ["Hỏi bao nhiêu người thì đủ tin?", "How many people must a survey ask?"],
    question: [
      "Một khảo sát hỏi ngẫu nhiên 400 học sinh, 60% nói thích học buổi sáng. Có thể kết luận về toàn bộ học sinh với sai số bao nhiêu?",
      "A survey asks 400 randomly chosen students, and 60% prefer morning lessons. How far off could that be for all students?",
    ],
    model: "E\\approx\\frac{1}{\\sqrt{n}}",
    modelNote: [
      "Với độ tin cậy khoảng 95% và mẫu chọn ngẫu nhiên gồm $n$ người, tỉ lệ thật thường nằm trong khoảng tỉ lệ khảo sát cộng trừ $E$. Công thức gần đúng này dùng trường hợp xấu nhất, khi tỉ lệ gần 50%.",
      "At about 95% confidence, for a random sample of $n$ people, the true share usually lies within the survey's share plus or minus $E$. This rule of thumb uses the worst case, a share near 50%.",
    ],
    slider: { label: ["Cỡ mẫu n", "Sample size n"], min: 100, max: 2500, step: 100, initial: 400, unit: "" },
    chart: { xMax: 2500, yMax: 12, xLabel: ["người", "people"], yLabel: ["sai số %", "margin %"], xTicks: [0, 500, 1000, 1500, 2000, 2500], yTicks: [0, 4, 8, 12] },
    curve: (n) => margin(n),
    marker: (n) => [n, margin(n)],
    metrics: (n) => [
      { label: ["Sai số khoảng ±", "Margin about ±"], value: margin(n), digits: 1, unit: [" %", " %"] },
      { label: ["Cỡ mẫu để sai số giảm một nửa", "Sample to halve the margin"], value: 4 * n, digits: 0, unit: [" người", " people"] },
    ],
    steps: [
      { claim: ["$E\\approx\\dfrac{1}{\\sqrt{400}}=\\dfrac{1}{20}=5\\%$.", "$E\\approx\\dfrac{1}{\\sqrt{400}}=\\dfrac{1}{20}=5\\%$."], why: ["Thay $n=400$ vào công thức.", "Put $n=400$ into the rule."] },
      { claim: ["Tỉ lệ thật khoảng từ 55% đến 65%.", "The true share is likely between 55% and 65%."], why: ["Lấy $60\\%\\pm 5\\%$.", "Take $60\\%\\pm 5\\%$."] },
      { claim: ["Muốn sai số còn 2,5% phải hỏi $4\\cdot 400=1600$ người.", "To get 2.5% you must ask $4\\cdot 400=1600$ people."], why: ["$E$ tỉ lệ với $\\dfrac{1}{\\sqrt{n}}$, nên giảm một nửa $E$ cần gấp bốn $n$. Một khảo sát chỉ 40 người có sai số tới khoảng 16%.", "$E$ scales like $\\dfrac{1}{\\sqrt{n}}$, so halving it takes four times the people. A survey of only 40 has a margin near 16%."] },
    ],
    limit: [
      "Công thức chỉ đúng khi mẫu được chọn ngẫu nhiên. Nếu chỉ hỏi bạn cùng lớp hay người tự nguyện trả lời trên mạng, mẫu bị lệch và hỏi thêm bao nhiêu người cũng không sửa được.",
      "The rule only holds for a random sample. Asking only classmates, or whoever answers online, biases the sample, and no number of extra people fixes that.",
    ],
    mcq: {
      prompt: ["Muốn sai số giảm từ 5% xuống 2,5% thì cỡ mẫu phải", "To cut the margin from 5% to 2.5%, the sample size must"],
      options: [["gấp đôi", "double"], ["gấp ba", "triple"], ["gấp bốn", "quadruple"], ["gấp tám", "increase eightfold"]],
      hint: ["Sai số tỉ lệ nghịch với căn bậc hai của cỡ mẫu. Muốn căn bậc hai tăng gấp đôi thì cỡ mẫu tăng bao nhiêu lần?", "The margin varies inversely with the square root of the sample size. What factor doubles that square root?"],
      answer: 2,
      why: ["$\\dfrac{1}{\\sqrt{4n}}=\\dfrac{1}{2}\\cdot\\dfrac{1}{\\sqrt{n}}$.", "$\\dfrac{1}{\\sqrt{4n}}=\\dfrac{1}{2}\\cdot\\dfrac{1}{\\sqrt{n}}$."],
    },
    tf: {
      context: ["Dùng công thức gần đúng $E\\approx\\dfrac{1}{\\sqrt{n}}$ cho sai số của một tỉ lệ khảo sát ngẫu nhiên, độ tin cậy khoảng 95%.", "Use the rule $E\\approx\\dfrac{1}{\\sqrt{n}}$ for the margin of a random survey share, at about 95% confidence."],
      items: [
        { text: ["Với $n=100$ thì $E\\approx 10\\%$.", "With $n=100$, $E\\approx 10\\%$."], truth: true, why: ["$\\dfrac{1}{\\sqrt{100}}=0{,}1$.", "$\\dfrac{1}{\\sqrt{100}}=0.1$."] },
        { text: ["Tăng cỡ mẫu thì sai số tăng.", "A larger sample gives a larger margin."], truth: false, why: ["$\\dfrac{1}{\\sqrt{n}}$ giảm khi $n$ tăng.", "$\\dfrac{1}{\\sqrt{n}}$ falls as $n$ grows."] },
        { text: ["Cỡ mẫu đủ lớn luôn sửa được mẫu chọn lệch.", "A big enough sample always fixes a biased one."], truth: false, why: ["Sai số này chỉ đo độ dao động ngẫu nhiên, không đo độ lệch khi chọn mẫu.", "This margin only measures random wobble, not bias in how people were picked."] },
        { text: ["Khảo sát 2500 người cho sai số khoảng 2%.", "Asking 2500 people gives a margin near 2%."], truth: true, why: ["$\\dfrac{1}{\\sqrt{2500}}=\\dfrac{1}{50}$.", "$\\dfrac{1}{\\sqrt{2500}}=\\dfrac{1}{50}$."] },
      ],
    },
    short: {
      prompt: ["Cần hỏi ít nhất bao nhiêu người để sai số không quá 4%?", "What is the smallest sample with a margin of at most 4%?"],
      hint: ["Đổi 4% thành 0,04 rồi giải bất phương trình 1/√n ≤ 0,04.", "Write 4% as 0.04, then solve 1/√n ≤ 0.04."],
      answer: 625,
      why: ["$\\dfrac{1}{\\sqrt{n}}\\le 0{,}04\\iff\\sqrt{n}\\ge 25\\iff n\\ge 625$.", "$\\dfrac{1}{\\sqrt{n}}\\le 0.04\\iff\\sqrt{n}\\ge 25\\iff n\\ge 625$."],
    },
    links: [
      { href: "/kien-thuc/10/so-trung-binh", label: ["Lớp 10: Số trung bình của mẫu số liệu", "Grade 10: Sample mean"] },
      { href: "/kien-thuc/10/liet-ke", label: ["Lớp 10: Xác suất cổ điển bằng liệt kê", "Grade 10: Probability by enumeration"] },
    ],
  },
];
