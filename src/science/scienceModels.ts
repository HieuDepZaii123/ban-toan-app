import { appliedModels } from "./appliedModels.ts";
import type { ScienceId } from "./catalog.ts";
import { MORE_LESSONS } from "./scienceModelsMore.ts";

/**
 * Bài "Toán trong khoa học" theo một khuôn: câu hỏi thật → mô hình toán → mô phỏng có đồ thị →
 * giải từng bước → giới hạn của mô hình → ba câu luyện theo cấu trúc đề tốt nghiệp THPT
 * (trắc nghiệm nhiều phương án, đúng sai, trả lời ngắn) → đường dẫn về bài THPT.
 * Công thức viết trong $...$ và hiện bằng KaTeX.
 */
export type Pair = readonly [vi: string, en: string];

type Choice = string | Pair;

export type ModelLesson = {
  id: string;
  area: ScienceId;
  strand: Pair;
  title: Pair;
  question: Pair;
  model: string;
  modelNote: Pair;
  slider: { label: Pair; min: number; max: number; step: number; initial: number; unit?: string };
  source?: { label: string; href: string };
  chart: { discrete?: boolean; xMax: number; yMax: number; xLabel: Pair; yLabel: Pair; xTicks: number[]; yTicks: number[] };
  curve: (x: number, s: number) => number;
  marker: (s: number) => readonly [number, number] | null;
  metrics: (s: number) => readonly { label: Pair; value: number; digits?: number; unit?: Pair }[];
  steps: readonly { claim: Pair; why: Pair }[];
  limit: Pair;
  mcq: { prompt: Pair; options: readonly [Choice, Choice, Choice, Choice]; hint: Pair; answer: 0 | 1 | 2 | 3; why: Pair };
  tf: { context: Pair; items: readonly { text: Pair; truth: boolean; why: Pair }[] };
  short: { prompt: Pair; hint: Pair; answer: number; why: Pair };
  links: readonly { href: string; label: Pair }[];
};

const HALF_LIFE = 5730;
const carbonAge = (percent: number) => HALF_LIFE * Math.log2(100 / percent);

const K = 1000;
const P0 = 50;
const logistic = (t: number, r: number) => K / (1 + ((K - P0) / P0) * Math.exp(-r * t));

const CASES = 10;

const V = 20;
const G = 10;
const rad = (deg: number) => (deg * Math.PI) / 180;
const height = (x: number, angle: number) => {
  const a = rad(angle);
  return x * Math.tan(a) - (G * x * x) / (2 * V * V * Math.cos(a) ** 2);
};
const range = (angle: number) => (V * V * Math.sin(2 * rad(angle))) / G;
const peak = (angle: number) => (V * V * Math.sin(rad(angle)) ** 2) / (2 * G);

/** Motion in seconds with equal launch and landing heights. Stop at the ground. */
export function flight(angle: number) {
  const vx = V * Math.cos(rad(angle));
  const vy = V * Math.sin(rad(angle));
  const duration = 2 * vy / G;
  return {
    duration, distance: range(angle),
    at(seconds: number) {
      const t = Math.min(duration, Math.max(0, seconds));
      return { x: vx * t, y: G * t * (duration - t) / 2 };
    },
  };
}

const BASE_LESSONS: readonly ModelLesson[] = [
  {
    id: "carbon-14",
    area: "hoa",
    strand: ["Hóa học và khảo cổ", "Chemistry and archaeology"],
    title: ["Mẩu than này bao nhiêu tuổi?", "How old is this piece of charcoal?"],
    question: [
      "Một mẩu than gỗ ở di chỉ chỉ còn 30% lượng carbon-14 so với gỗ tươi. Nó đã nằm đó bao lâu?",
      "A piece of charcoal from a dig keeps only 30% of the carbon-14 in fresh wood. How long has it lain there?",
    ],
    model: "N(t)=N_0\\cdot\\left(\\frac{1}{2}\\right)^{\\frac{t}{5730}}\\iff t=5730\\cdot\\log_2\\frac{N_0}{N}",
    modelNote: [
      "Carbon-14 có chu kì bán rã $T\\approx 5730$ năm. Sinh vật sống luôn trao đổi carbon với không khí; khi chết, việc trao đổi dừng và $N(t)$ bắt đầu giảm.",
      "Carbon-14 has a half-life of $T\\approx 5730$ years. Living things keep exchanging carbon with the air; once they die the exchange stops and $N(t)$ starts to fall.",
    ],
    slider: { label: ["Lượng C-14 còn lại", "Carbon-14 left"], min: 1, max: 100, step: 1, initial: 30, unit: "%" },
    chart: { xMax: 40000, yMax: 100, xLabel: ["năm", "years"], yLabel: ["% còn lại", "% left"], xTicks: [0, 10000, 20000, 30000, 40000], yTicks: [0, 25, 50, 75, 100] },
    curve: (t) => 100 * 0.5 ** (t / HALF_LIFE),
    marker: (p) => [carbonAge(p), p],
    metrics: (p) => [
      { label: ["Tuổi ước tính", "Estimated age"], value: carbonAge(p), digits: 0, unit: [" năm", " years"] },
      { label: ["Số chu kì bán rã", "Half-lives"], value: carbonAge(p) / HALF_LIFE, digits: 2 },
    ],
    steps: [
      { claim: ["Đặt $\\dfrac{N}{N_0}=0{,}3$.", "Set $\\dfrac{N}{N_0}=0.3$."], why: ["Đề cho phần còn lại so với gỗ tươi, không cần biết $N_0$.", "The question gives the share left compared with fresh wood, so $N_0$ is not needed."] },
      { claim: ["$\\dfrac{t}{5730}=\\log_2\\dfrac{1}{0{,}3}\\approx 1{,}737$.", "$\\dfrac{t}{5730}=\\log_2\\dfrac{1}{0.3}\\approx 1.737$."], why: ["Lấy logarit cơ số 2 để đưa số mũ xuống.", "Take a base-2 logarithm to bring the exponent down."] },
      { claim: ["$t\\approx 5730\\cdot 1{,}737\\approx 9953$ năm.", "$t\\approx 5730\\cdot 1.737\\approx 9953$ years."], why: ["Kết quả nằm giữa 1 và 2 chu kì, khớp với 30% nằm giữa 50% và 25%.", "The answer lies between 1 and 2 half-lives, matching 30% between 50% and 25%."] },
    ],
    limit: [
      "Sau khoảng 50 000 năm lượng còn lại dưới 0,3%, khó đo. Lượng C-14 trong khí quyển cũng đổi theo thời kì, nên phòng thí nghiệm dùng đường hiệu chỉnh.",
      "After about 50,000 years less than 0.3% is left, which is hard to measure. Atmospheric carbon-14 also varied over time, so laboratories use a calibration curve.",
    ],
    mcq: {
      prompt: ["Sau 11 460 năm, lượng C-14 còn lại bao nhiêu phần trăm so với ban đầu?", "After 11,460 years, what percentage of the carbon-14 is left?"],
      options: ["50%", "25%", ["12,5%", "12.5%"], "75%"],
      hint: ["Chia 11 460 cho 5 730. Sau mỗi chu kì, lượng còn lại giảm một nửa.", "Divide 11,460 by 5,730. Halve the amount for each half-life."],
      answer: 1,
      why: ["11 460 năm là hai chu kì bán rã, nên còn $\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}$.", "11,460 years is two half-lives, so $\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}$ is left."],
    },
    tf: {
      context: ["Cho $N(t)=N_0\\cdot\\left(\\frac{1}{2}\\right)^{\\frac{t}{5730}}$ là lượng C-14 còn lại sau $t$ năm.", "Let $N(t)=N_0\\cdot\\left(\\frac{1}{2}\\right)^{\\frac{t}{5730}}$ be the carbon-14 left after $t$ years."],
      items: [
        { text: ["Sau 5730 năm, lượng còn lại bằng $\\frac{1}{2}N_0$.", "After 5730 years, $\\frac{1}{2}N_0$ is left."], truth: true, why: ["Đúng theo định nghĩa chu kì bán rã.", "That is the definition of the half-life."] },
        { text: ["$N(t)$ đồng biến trên $[0;+\\infty)$.", "$N(t)$ is increasing on $[0,+\\infty)$."], truth: false, why: ["Cơ số $\\frac{1}{2}<1$ nên hàm nghịch biến.", "The base $\\frac{1}{2}<1$, so the function decreases."] },
        { text: ["Mẫu còn 10% thì có tuổi lớn hơn 19 000 năm.", "A sample with 10% left is older than 19,000 years."], truth: true, why: ["$t=5730\\cdot\\log_2 10\\approx 19\\,035$.", "$t=5730\\cdot\\log_2 10\\approx 19\\,035$."] },
        { text: ["Cứ mỗi 1000 năm, số nguyên tử mất đi là như nhau.", "Every 1000 years the same number of atoms is lost."], truth: false, why: ["Mất cùng một tỉ lệ, nên số nguyên tử mất đi giảm dần.", "The same fraction is lost, so the number of atoms lost shrinks."] },
      ],
    },
    short: {
      prompt: ["Một mẫu xương còn 40% lượng C-14. Tuổi của mẫu là bao nhiêu năm, làm tròn đến hàng trăm?", "A bone keeps 40% of its carbon-14. How old is it in years, to the nearest hundred?"],
      hint: ["Đổi 40% thành 0,4. Tính 5 730 × log₂(1/0,4) rồi làm tròn đến hàng trăm.", "Write 40% as 0.4. Evaluate 5,730 × log₂(1/0.4), then round to the nearest hundred."],
      answer: 7600,
      why: ["$t=5730\\cdot\\log_2 2{,}5\\approx 7575\\approx 7600$.", "$t=5730\\cdot\\log_2 2.5\\approx 7575\\approx 7600$."],
    },
    links: [
      { href: "/kien-thuc/11/ham-mu", label: ["Lớp 11: Hàm số mũ", "Grade 11: Exponential functions"] },
      { href: "/kien-thuc/11/pt-log", label: ["Lớp 11: Phương trình logarit", "Grade 11: Logarithmic equations"] },
    ],
  },
  {
    id: "quan-the-logistic",
    area: "sinh-hoc",
    strand: ["Sinh học và sinh thái", "Biology and ecology"],
    title: ["Hồ nuôi được bao nhiêu con cá?", "How many fish can the lake hold?"],
    question: [
      "Thả 50 con cá vào một hồ chỉ đủ thức ăn cho khoảng 1000 con. Số cá tăng thế nào, và khi nào đạt một nửa sức chứa?",
      "Fifty fish are released into a lake with food for about 1000. How does the number grow, and when does it reach half the capacity?",
    ],
    model: "P(t)=\\frac{K}{1+\\frac{K-P_0}{P_0}e^{-rt}}=\\frac{1000}{1+19e^{-rt}}",
    modelNote: [
      "$K=1000$ là sức chứa của hồ, $P_0=50$ là số cá ban đầu, $r$ là tốc độ sinh sản. Lúc đầu gần như tăng theo hàm mũ, gần $K$ thì chậm lại.",
      "$K=1000$ is the lake's capacity, $P_0=50$ the starting number, $r$ the breeding rate. Growth is nearly exponential at first and slows near $K$.",
    ],
    slider: { label: ["Tốc độ sinh sản r", "Breeding rate r"], min: 0.2, max: 1, step: 0.1, initial: 0.5, unit: "" },
    chart: { xMax: 20, yMax: 1100, xLabel: ["năm", "years"], yLabel: ["số cá", "fish"], xTicks: [0, 5, 10, 15, 20], yTicks: [0, 250, 500, 750, 1000] },
    curve: (t, r) => logistic(t, r),
    marker: (r) => [Math.log(19) / r, 500],
    metrics: (r) => [
      { label: ["Đạt 500 con sau", "Reaches 500 after"], value: Math.log(19) / r, digits: 1, unit: [" năm", " years"] },
      { label: ["Số cá sau 4 năm", "Fish after 4 years"], value: logistic(4, r), digits: 0 },
    ],
    steps: [
      { claim: ["Đặt $P(t)=500$: $1+19e^{-rt}=2$.", "Set $P(t)=500$: $1+19e^{-rt}=2$."], why: ["$\\dfrac{1000}{500}=2$.", "$\\dfrac{1000}{500}=2$."] },
      { claim: ["$e^{-rt}=\\dfrac{1}{19}$ nên $t=\\dfrac{\\ln 19}{r}$.", "$e^{-rt}=\\dfrac{1}{19}$, so $t=\\dfrac{\\ln 19}{r}$."], why: ["Lấy logarit tự nhiên hai vế.", "Take natural logarithms of both sides."] },
      { claim: ["Với $r=0{,}5$: $t\\approx\\dfrac{2{,}944}{0{,}5}\\approx 5{,}9$ năm.", "With $r=0.5$: $t\\approx\\dfrac{2.944}{0.5}\\approx 5.9$ years."], why: ["Tại đó đồ thị đổi từ cong lên sang cong xuống: đây là lúc cá tăng nhanh nhất.", "There the graph switches from curving up to curving down: the fish grow fastest at that moment."] },
    ],
    limit: [
      "Mô hình coi sức chứa $K$ cố định. Trong hồ thật, thức ăn, mùa và việc đánh bắt làm $K$ và $r$ thay đổi.",
      "The model keeps the capacity $K$ fixed. In a real lake, food, seasons and fishing change both $K$ and $r$.",
    ],
    mcq: {
      prompt: ["Với $P(t)=\\dfrac{1000}{1+19e^{-0{,}5t}}$, số cá ban đầu là", "For $P(t)=\\dfrac{1000}{1+19e^{-0.5t}}$, the starting number of fish is"],
      options: ["50", "19", "500", "1000"],
      hint: ["Thay t = 0 vào mẫu số. Nhớ rằng e⁰ = 1.", "Substitute t = 0 in the denominator. Remember that e⁰ = 1."],
      answer: 0,
      why: ["$P(0)=\\dfrac{1000}{1+19}=50$.", "$P(0)=\\dfrac{1000}{1+19}=50$."],
    },
    tf: {
      context: ["Cho $P(t)=\\dfrac{1000}{1+19e^{-0{,}5t}}$ với $t\\ge 0$ tính bằng năm.", "Let $P(t)=\\dfrac{1000}{1+19e^{-0.5t}}$ for $t\\ge 0$ in years."],
      items: [
        { text: ["$P(t)$ nghịch biến trên $[0;+\\infty)$.", "$P(t)$ decreases on $[0,+\\infty)$."], truth: false, why: ["$e^{-0{,}5t}$ giảm nên mẫu số giảm và $P$ tăng.", "$e^{-0.5t}$ falls, so the denominator falls and $P$ rises."] },
        { text: ["$P(t)<1000$ với mọi $t\\ge 0$.", "$P(t)<1000$ for every $t\\ge 0$."], truth: true, why: ["Mẫu số luôn lớn hơn 1.", "The denominator is always greater than 1."] },
        { text: ["Số cá tăng nhanh nhất khi gần đạt 1000 con.", "The fish grow fastest when close to 1000."], truth: false, why: ["Tăng nhanh nhất khi $P=\\dfrac{K}{2}=500$.", "Growth is fastest at $P=\\dfrac{K}{2}=500$."] },
        { text: ["Quần thể đạt 500 con khi $t=2\\ln 19\\approx 5{,}9$.", "The population reaches 500 when $t=2\\ln 19\\approx 5.9$."], truth: true, why: ["$t=\\dfrac{\\ln 19}{0{,}5}=2\\ln 19$.", "$t=\\dfrac{\\ln 19}{0.5}=2\\ln 19$."] },
      ],
    },
    short: {
      prompt: ["Tính $P(4)$, làm tròn đến hàng đơn vị.", "Find $P(4)$ to the nearest whole fish."],
      hint: ["Thay t = 4 để số mũ bằng −2. Tính cả mẫu số trước khi chia.", "Set t = 4 so the exponent is −2. Evaluate the whole denominator before dividing."],
      answer: 280,
      why: ["$P(4)=\\dfrac{1000}{1+19e^{-2}}\\approx\\dfrac{1000}{3{,}571}\\approx 280$.", "$P(4)=\\dfrac{1000}{1+19e^{-2}}\\approx\\dfrac{1000}{3.571}\\approx 280$."],
    },
    links: [
      { href: "/kien-thuc/11/ham-mu", label: ["Lớp 11: Hàm số mũ", "Grade 11: Exponential functions"] },
      { href: "/kien-thuc/12/tiem-can", label: ["Lớp 12: Tiệm cận", "Grade 12: Asymptotes"] },
    ],
  },
  {
    id: "lay-lan-dich",
    area: "sinh-hoc",
    strand: ["Y học và sức khỏe", "Medicine and health"],
    title: ["Một ca bệnh thành bao nhiêu ca?", "How many cases does one case become?"],
    question: [
      "Mỗi người bệnh lây trung bình cho $R$ người. Bắt đầu với 10 ca, số ca mới ở mỗi thế hệ lây thay đổi ra sao?",
      "Each ill person infects $R$ others on average. Starting from 10 cases, how do new cases change from one generation of spread to the next?",
    ],
    model: "I_n=I_0\\cdot R^n,\\qquad I_0+I_1+\\dots+I_n=I_0\\cdot\\frac{R^{n+1}-1}{R-1}",
    modelNote: [
      "Số ca mới ở thế hệ $n$ là một cấp số nhân với công bội $R$. Khi $R<1$, dịch tắt dần; khi $R>1$, dịch bùng lên.",
      "New cases in generation $n$ form a geometric sequence with ratio $R$. When $R<1$ the outbreak fades; when $R>1$ it grows.",
    ],
    slider: { label: ["Hệ số lây R", "Reproduction number R"], min: 0.5, max: 2.5, step: 0.1, initial: 1.5, unit: "" },
    chart: { xMax: 8, yMax: 200, xLabel: ["thế hệ", "generation"], yLabel: ["ca mới", "new cases"], xTicks: [0, 2, 4, 6, 8], yTicks: [0, 50, 100, 150, 200] },
    curve: (n, r) => CASES * r ** n,
    marker: (r) => [4, CASES * r ** 4],
    metrics: (r) => [
      { label: ["Ca mới ở thế hệ 4", "New cases in generation 4"], value: CASES * r ** 4, digits: 1 },
      { label: ["Tổng 5 thế hệ đầu", "Total of the first 5 generations"], value: Math.abs(r - 1) < 1e-9 ? 5 * CASES : (CASES * (r ** 5 - 1)) / (r - 1), digits: 0 },
    ],
    steps: [
      { claim: ["Với $R=2$: $I_3=10\\cdot 2^3=80$.", "With $R=2$: $I_3=10\\cdot 2^3=80$."], why: ["Mỗi thế hệ nhân thêm $R$.", "Each generation multiplies by $R$."] },
      { claim: ["Với $R=0{,}5$, tổng mọi thế hệ là $\\dfrac{10}{1-0{,}5}=20$.", "With $R=0.5$, all generations add to $\\dfrac{10}{1-0.5}=20$."], why: ["Tổng của cấp số nhân lùi vô hạn $\\dfrac{I_0}{1-R}$.", "The sum of an infinite geometric series $\\dfrac{I_0}{1-R}$."] },
      { claim: ["Giảm $R$ xuống dưới 1 là mục tiêu của tiêm chủng và cách li.", "Bringing $R$ below 1 is the aim of vaccination and isolation."], why: ["Khi đó $R^n\\to 0$.", "Then $R^n\\to 0$."] },
    ],
    limit: [
      "$R$ thật thay đổi theo thời gian. Khi nhiều người đã khỏi hoặc được tiêm, số người có thể bị lây giảm, nên dịch không tăng mãi như cấp số nhân.",
      "Real $R$ changes over time. As more people recover or are vaccinated, fewer can be infected, so an outbreak does not grow like a geometric sequence for ever.",
    ],
    mcq: {
      prompt: ["Với $I_0=10$ và $R=2$, số ca mới ở thế hệ thứ 3 là", "With $I_0=10$ and $R=2$, the new cases in generation 3 number"],
      options: ["30", "60", "80", "160"],
      hint: ["Bắt đầu từ thế hệ 0 với 10 ca. Nhân đôi ba lần để tìm số ca mới.", "Start with 10 cases in generation 0. Double three times to count new cases."],
      answer: 2,
      why: ["$10\\cdot 2^3=80$.", "$10\\cdot 2^3=80$."],
    },
    tf: {
      context: ["Số ca mới ở thế hệ $n$ là $I_n=10\\cdot R^n$.", "New cases in generation $n$ are $I_n=10\\cdot R^n$."],
      items: [
        { text: ["Với $R=1{,}5$, thế hệ thứ 4 có ít hơn 50 ca mới.", "With $R=1.5$, generation 4 has fewer than 50 new cases."], truth: false, why: ["$10\\cdot 1{,}5^4\\approx 50{,}6$.", "$10\\cdot 1.5^4\\approx 50.6$."] },
        { text: ["Với $R=1$, mỗi thế hệ có cùng số ca mới.", "With $R=1$, every generation has the same number of new cases."], truth: true, why: ["$1^n=1$.", "$1^n=1$."] },
        { text: ["Với $R=0{,}8$, dãy $I_n$ là cấp số nhân có công bội $0{,}8$.", "With $R=0.8$, $I_n$ is a geometric sequence with ratio $0.8$."], truth: true, why: ["$I_{n+1}=0{,}8\\cdot I_n$.", "$I_{n+1}=0.8\\cdot I_n$."] },
        { text: ["Với $R=0{,}5$, tổng số ca qua mọi thế hệ là 20.", "With $R=0.5$, all generations together have 20 cases."], truth: true, why: ["$\\dfrac{10}{1-0{,}5}=20$.", "$\\dfrac{10}{1-0.5}=20$."] },
      ],
    },
    short: {
      prompt: ["Với $R=1{,}2$, thế hệ $n$ nhỏ nhất có ít nhất 50 ca mới là bao nhiêu?", "With $R=1.2$, what is the smallest generation $n$ with at least 50 new cases?"],
      hint: ["Tìm số nguyên nhỏ nhất sao cho 1,2ⁿ ≥ 5. Kiểm tra cả thế hệ liền trước.", "Find the least integer with 1.2ⁿ ≥ 5. Check the previous generation too."],
      answer: 9,
      why: ["$1{,}2^n\\ge 5\\iff n\\ge\\dfrac{\\ln 5}{\\ln 1{,}2}\\approx 8{,}83$, nên $n=9$.", "$1.2^n\\ge 5\\iff n\\ge\\dfrac{\\ln 5}{\\ln 1.2}\\approx 8.83$, so $n=9$."],
    },
    links: [
      { href: "/kien-thuc/11/cap-so", label: ["Lớp 11: Cấp số nhân", "Grade 11: Geometric sequences"] },
      { href: "/kien-thuc/12/bayes", label: ["Lớp 12: Công thức Bayes", "Grade 12: Bayes' formula"] },
    ],
  },
  {
    id: "dong-dat",
    area: "vat-ly",
    strand: ["Trái đất và môi trường", "Earth and environment"],
    title: ["Động đất 7 độ mạnh hơn 5 độ bao nhiêu?", "How much stronger is a magnitude 7 quake than a 5?"],
    question: [
      "Thang độ lớn động đất là thang logarit. Tăng 2 độ thì năng lượng giải phóng gấp bao nhiêu lần?",
      "Earthquake magnitude is a logarithmic scale. How many times more energy is released two magnitudes up?",
    ],
    model: "\\frac{A_2}{A_1}=10^{M_2-M_1},\\qquad \\frac{E_2}{E_1}=10^{1{,}5(M_2-M_1)}",
    modelNote: [
      "$A$ là biên độ sóng đo được, $E$ là năng lượng. Hai con số trên thang chênh nhau một đơn vị nghĩa là biên độ gấp 10 và năng lượng gấp khoảng 31,6 lần.",
      "$A$ is the measured wave amplitude and $E$ the energy. One unit up the scale means 10 times the amplitude and about 31.6 times the energy.",
    ],
    slider: { label: ["Chênh lệch độ lớn ΔM", "Magnitude difference ΔM"], min: 0, max: 2, step: 0.1, initial: 1, unit: "" },
    chart: { xMax: 2, yMax: 1100, xLabel: ["ΔM", "ΔM"], yLabel: ["năng lượng gấp", "energy ratio"], xTicks: [0, 0.5, 1, 1.5, 2], yTicks: [0, 250, 500, 750, 1000] },
    curve: (d) => 10 ** (1.5 * d),
    marker: (d) => [d, 10 ** (1.5 * d)],
    metrics: (d) => [
      { label: ["Biên độ gấp", "Amplitude ratio"], value: 10 ** d, digits: 1 },
      { label: ["Năng lượng gấp", "Energy ratio"], value: 10 ** (1.5 * d), digits: 1 },
    ],
    steps: [
      { claim: ["$\\Delta M=7-5=2$.", "$\\Delta M=7-5=2$."], why: ["Chỉ cần hiệu hai độ lớn.", "Only the difference in magnitude matters."] },
      { claim: ["$\\dfrac{E_2}{E_1}=10^{1{,}5\\cdot 2}=10^3=1000$.", "$\\dfrac{E_2}{E_1}=10^{1.5\\cdot 2}=10^3=1000$."], why: ["Thay vào công thức năng lượng.", "Substitute into the energy formula."] },
      { claim: ["Trận 7 độ giải phóng năng lượng gấp khoảng 1000 lần trận 5 độ.", "A magnitude 7 releases about 1000 times the energy of a 5."], why: ["Thang logarit nén những con số rất khác nhau vào vài đơn vị.", "A logarithmic scale squeezes very different sizes into a few units."] },
    ],
    limit: [
      "Hệ số 1,5 là xấp xỉ thực nghiệm. Thiệt hại còn phụ thuộc độ sâu chấn tiêu, nền đất và công trình, không chỉ độ lớn.",
      "The factor 1.5 is an empirical approximation. Damage also depends on depth, ground and buildings, not on magnitude alone.",
    ],
    mcq: {
      prompt: ["Trận động đất 7,0 độ giải phóng năng lượng gấp bao nhiêu lần trận 5,0 độ?", "How many times the energy of a magnitude 5.0 quake does a 7.0 release?"],
      options: ["2", "20", "100", "1000"],
      hint: ["Lấy chênh lệch độ lớn nhân với 1,5 rồi dùng kết quả làm số mũ của 10.", "Multiply the magnitude difference by 1.5 and use that as the exponent of 10."],
      answer: 3,
      why: ["$10^{1{,}5\\cdot 2}=10^3$.", "$10^{1.5\\cdot 2}=10^3$."],
    },
    tf: {
      context: ["Dùng $\\dfrac{A_2}{A_1}=10^{\\Delta M}$ và $\\dfrac{E_2}{E_1}=10^{1{,}5\\Delta M}$.", "Use $\\dfrac{A_2}{A_1}=10^{\\Delta M}$ and $\\dfrac{E_2}{E_1}=10^{1.5\\Delta M}$."],
      items: [
        { text: ["Tăng 1 độ thì năng lượng gấp 10 lần.", "One unit up multiplies the energy by 10."], truth: false, why: ["$10^{1{,}5}\\approx 31{,}6$.", "$10^{1.5}\\approx 31.6$."] },
        { text: ["Trận 6,0 độ có năng lượng gấp đôi trận 3,0 độ.", "A 6.0 quake has twice the energy of a 3.0."], truth: false, why: ["$10^{4{,}5}\\approx 31\\,623$ lần.", "$10^{4.5}\\approx 31\\,623$ times."] },
        { text: ["Tăng 1 độ thì biên độ gấp 10 lần.", "One unit up multiplies the amplitude by 10."], truth: true, why: ["$10^1=10$.", "$10^1=10$."] },
        { text: ["Tăng 2 độ thì năng lượng gấp 1000 lần.", "Two units up multiply the energy by 1000."], truth: true, why: ["$10^{3}=1000$.", "$10^{3}=1000$."] },
      ],
    },
    short: {
      prompt: ["Tăng 0,4 độ thì năng lượng gấp bao nhiêu lần? Làm tròn đến hàng đơn vị.", "How many times the energy does 0.4 units up give? Round to a whole number."],
      hint: ["Tính 10 mũ (1,5 × 0,4) trước khi làm tròn.", "Raise 10 to the power (1.5 × 0.4) before rounding."],
      answer: 4,
      why: ["$10^{1{,}5\\cdot 0{,}4}=10^{0{,}6}\\approx 3{,}98$.", "$10^{1.5\\cdot 0.4}=10^{0.6}\\approx 3.98$."],
    },
    links: [
      { href: "/kien-thuc/11/phep-tinh-log", label: ["Lớp 11: Phép tính logarit", "Grade 11: Logarithm rules"] },
      { href: "/t/exp", label: ["Chuyên đề Mũ và logarit", "Topic: exponentials and logarithms"] },
    ],
  },
  {
    id: "nem-xien",
    area: "vat-ly",
    strand: ["Vật lý mở rộng", "More physics"],
    title: ["Ném góc nào thì bóng bay xa nhất?", "Which angle throws a ball the furthest?"],
    question: [
      "Ném một quả bóng với vận tốc 20 m/s, bỏ qua sức cản không khí. Góc ném nào cho tầm xa lớn nhất?",
      "A ball is thrown at 20 m/s and air resistance is ignored. Which angle gives the longest throw?",
    ],
    model: "y=x\\tan\\alpha-\\frac{g\\,x^2}{2v^2\\cos^2\\alpha},\\qquad L=\\frac{v^2\\sin 2\\alpha}{g},\\qquad H=\\frac{v^2\\sin^2\\alpha}{2g}",
    modelNote: [
      "Với $v=20$ m/s và $g=10$ m/s², quỹ đạo là một phần parabol. Tầm xa $L$ lớn nhất khi $\\sin 2\\alpha=1$.",
      "With $v=20$ m/s and $g=10$ m/s², the path is part of a parabola. The range $L$ is largest when $\\sin 2\\alpha=1$.",
    ],
    slider: { label: ["Góc ném α", "Launch angle α"], min: 15, max: 75, step: 5, initial: 30, unit: "°" },
    chart: { xMax: 42, yMax: 22, xLabel: ["m", "m"], yLabel: ["độ cao (m)", "height (m)"], xTicks: [0, 10, 20, 30, 40], yTicks: [0, 5, 10, 15, 20] },
    curve: (x, angle) => (x <= range(angle) + 1e-9 ? height(x, angle) : Number.NaN),
    marker: (angle) => [range(angle), 0],
    metrics: (angle) => [
      { label: ["Tầm xa L", "Range L"], value: range(angle), digits: 1, unit: [" m", " m"] },
      { label: ["Độ cao lớn nhất H", "Greatest height H"], value: peak(angle), digits: 1, unit: [" m", " m"] },
    ],
    steps: [
      { claim: ["$L=\\dfrac{20^2\\sin 2\\alpha}{10}=40\\sin 2\\alpha$.", "$L=\\dfrac{20^2\\sin 2\\alpha}{10}=40\\sin 2\\alpha$."], why: ["Thay $v$ và $g$ vào công thức tầm xa.", "Substitute $v$ and $g$ into the range formula."] },
      { claim: ["$\\sin 2\\alpha\\le 1$, dấu bằng khi $2\\alpha=90^\\circ$.", "$\\sin 2\\alpha\\le 1$, with equality when $2\\alpha=90^\\circ$."], why: ["Giá trị lớn nhất của hàm sin là 1.", "The sine function never exceeds 1."] },
      { claim: ["Góc $45^\\circ$ cho $L=40$ m.", "An angle of $45^\\circ$ gives $L=40$ m."], why: ["Hai góc phụ nhau như $30^\\circ$ và $60^\\circ$ cho cùng tầm xa.", "Complementary angles such as $30^\\circ$ and $60^\\circ$ give the same range."] },
    ],
    limit: [
      "Sức cản không khí làm bóng thật bay gần hơn, và góc tốt nhất thường nhỏ hơn $45^\\circ$. Mô hình cũng coi điểm ném ở mặt đất.",
      "Air resistance makes a real ball fall shorter, and the best angle is usually below $45^\\circ$. The model also launches from ground level.",
    ],
    mcq: {
      prompt: ["Với $v=20$ m/s và $g=10$ m/s², góc nào cho tầm xa lớn nhất?", "With $v=20$ m/s and $g=10$ m/s², which angle gives the longest range?"],
      options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$75^\\circ$"],
      hint: ["Tìm góc α để sin(2α) đạt giá trị lớn nhất.", "Find the angle α that maximizes sin(2α)."],
      answer: 1,
      why: ["$\\sin 2\\alpha$ đạt 1 khi $\\alpha=45^\\circ$.", "$\\sin 2\\alpha$ reaches 1 at $\\alpha=45^\\circ$."],
    },
    tf: {
      context: ["Quả bóng được ném với $v=20$ m/s, $g=10$ m/s², bỏ qua sức cản.", "A ball is thrown at $v=20$ m/s with $g=10$ m/s² and no air resistance."],
      items: [
        { text: ["Quỹ đạo là một phần của parabol.", "The path is part of a parabola."], truth: true, why: ["$y$ là hàm bậc hai của $x$.", "$y$ is a quadratic function of $x$."] },
        { text: ["Góc $30^\\circ$ và $60^\\circ$ cho cùng tầm xa.", "Angles of $30^\\circ$ and $60^\\circ$ give the same range."], truth: true, why: ["$\\sin 60^\\circ=\\sin 120^\\circ$.", "$\\sin 60^\\circ=\\sin 120^\\circ$."] },
        { text: ["Tăng góc ném thì tầm xa luôn tăng.", "A steeper angle always gives a longer range."], truth: false, why: ["Qua $45^\\circ$ thì tầm xa giảm.", "Beyond $45^\\circ$ the range falls."] },
        { text: ["Với $\\alpha=45^\\circ$, tầm xa là 40 m.", "At $\\alpha=45^\\circ$, the range is 40 m."], truth: true, why: ["$40\\sin 90^\\circ=40$.", "$40\\sin 90^\\circ=40$."] },
      ],
    },
    short: {
      prompt: ["Với $\\alpha=30^\\circ$, độ cao lớn nhất của bóng là bao nhiêu mét?", "At $\\alpha=30^\\circ$, what is the ball's greatest height in metres?"],
      hint: ["Tính vận tốc thẳng đứng ban đầu 20 × sin(30°). Bình phương giá trị đó rồi chia cho 2g.", "Find the initial vertical speed 20 × sin(30°). Square it and divide by 2g."],
      answer: 5,
      why: ["$H=\\dfrac{400\\cdot\\frac{1}{4}}{20}=5$.", "$H=\\dfrac{400\\cdot\\frac{1}{4}}{20}=5$."],
    },
    links: [
      { href: "/t/quadratic", label: ["Chuyên đề Hàm số bậc hai", "Topic: quadratic functions"] },
      { href: "/kien-thuc/11/cong-thuc", label: ["Lớp 11: Công thức lượng giác", "Grade 11: Trigonometric identities"] },
    ],
  },
];

export const MODEL_LESSONS: readonly ModelLesson[] = [...BASE_LESSONS, ...MORE_LESSONS, ...appliedModels];

export function modelLessonsFor(area: ScienceId): readonly ModelLesson[] {
  return MODEL_LESSONS.filter((lesson) => lesson.area === area);
}
