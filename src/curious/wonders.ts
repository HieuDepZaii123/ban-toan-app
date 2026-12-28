/**
 * Đoán rồi kéo: những kết quả toán học trái với trực giác. Người học chọn một dự đoán trước,
 * rồi kéo thanh trượt để tự thấy con số thật. Các hàm tính ở đây là thuần, được kiểm lại bằng
 * SymPy trong scripts/curious_sympy.py.
 */
import type { Bi } from "./puzzles.ts";

export type Wonder = {
  id: string;
  title: Bi;
  /** Câu hỏi gây tò mò, hỏi trước khi cho kéo. */
  ask: Bi;
  options: Bi[];
  /** Chỉ số phương án đúng trong `options`. */
  answer: number;
  /** Các giá trị thanh trượt đi qua, theo thứ tự. */
  steps: number[];
  /** Vị trí thanh trượt lúc mở. */
  start: number;
  /** Nhãn cho giá trị đang chọn, ví dụ "23 người". */
  input: (x: number, en: boolean) => string;
  /** Kết quả đọc ra cho giá trị đang chọn. */
  output: (x: number, en: boolean) => string;
  why: Bi;
  href: string;
  more: Bi;
};

const range = (a: number, b: number): number[] => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** In số theo ngôn ngữ: dấu phẩy thập phân và dấu cách ngăn nghìn cho tiếng Việt. */
export function fmt(x: number, digits: number, en: boolean): string {
  const text = x.toLocaleString(en ? "en-US" : "vi-VN", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
  return en ? text : text.replace(/\./g, " ");
}

/** Xác suất có ít nhất hai người trùng ngày sinh trong n người (năm 365 ngày). */
export function birthday(n: number): number {
  let none = 1;
  for (let k = 0; k < n; k++) none *= (365 - k) / 365;
  return 1 - none;
}

/** Độ dày (mét) của tờ giấy 0,1 mm sau n lần gấp đôi. */
export function foldThickness(n: number): number {
  return 0.0001 * 2 ** n;
}

/** Khoảng hở (mét) khi nối dài sợi dây quấn quanh một hình tròn thêm L mét. Không phụ thuộc bán kính. */
export function ropeGap(extra: number): number {
  return extra / (2 * Math.PI);
}

/** Tổng số hạt gạo trên k ô đầu của bàn cờ khi ô sau gấp đôi ô trước. */
export function riceGrains(k: number): number {
  return 2 ** k - 1;
}

/** Monty Hall với n cửa: người dẫn mở n − 2 cửa trống. Xác suất thắng nếu đổi. */
export function montySwitch(n: number): number {
  return (n - 1) / n;
}

/** Gửi 1 đồng, lãi 100% một năm chia làm n kỳ. Số tiền cuối năm. */
export function compound(n: number): number {
  return (1 + 1 / n) ** n;
}

/** Tổng điều hòa 1 + 1/2 + ... + 1/n. */
export function harmonic(n: number): number {
  let s = 0;
  for (let k = n; k >= 1; k--) s += 1 / k;
  return s;
}

/** Số cái bắt tay giữa n người. */
export function handshakes(n: number): number {
  return (n * (n - 1)) / 2;
}

const MOON_KM = 384_400;
const RICE_GRAM = 0.025;

function length(m: number, en: boolean): string {
  if (m < 0.01) return `${fmt(m * 1000, 2, en)} mm`;
  if (m < 1) return `${fmt(m * 100, 1, en)} cm`;
  if (m < 1000) return `${fmt(m, 1, en)} m`;
  return `${fmt(m / 1000, 0, en)} km`;
}

function big(x: number, en: boolean): string {
  const units: [number, string, string][] = [
    [1e18, "tỷ tỷ", "quintillion"],
    [1e12, "nghìn tỷ", "trillion"],
    [1e9, "tỷ", "billion"],
    [1e6, "triệu", "million"],
  ];
  for (const [size, vi, english] of units) {
    if (x >= size) return `${fmt(x / size, 1, en)} ${en ? english : vi}`;
  }
  return fmt(x, 0, en);
}

export const WONDERS: Wonder[] = [
  {
    id: "sinh-nhat",
    title: { vi: "Trùng ngày sinh nhật", en: "Shared birthdays" },
    ask: {
      vi: "Cần ít nhất bao nhiêu người trong một phòng để khả năng có hai người trùng ngày sinh nhật vượt quá 50%?",
      en: "How many people must be in a room for the chance that two share a birthday to pass 50%?",
    },
    options: [
      { vi: "23 người", en: "23 people" },
      { vi: "57 người", en: "57 people" },
      { vi: "183 người", en: "183 people" },
      { vi: "366 người", en: "366 people" },
    ],
    answer: 0,
    steps: range(2, 70),
    start: 8,
    input: (n, en) => (en ? `${n} people` : `${n} người`),
    output: (n, en) => (en ? `Chance of a shared birthday: ${fmt(birthday(n) * 100, 1, en)}%` : `Khả năng có hai người trùng ngày sinh: ${fmt(birthday(n) * 100, 1, en)}%`),
    why: {
      vi: "Với 23 người đã có 253 cặp người, và mỗi cặp là một cơ hội trùng. Ta tính phần bù: xác suất không ai trùng là (365/365)(364/365)...(343/365) ≈ 49,3%, nên có trùng là khoảng 50,7%. Lớp 40 bạn thì gần 90%.",
      en: "23 people already make 253 pairs, and each pair is a chance to match. Use the complement: no match has chance (365/365)(364/365)...(343/365) ≈ 49.3%, so a match is about 50.7%. A class of 40 is almost 90%.",
    },
    href: "/t/probability",
    more: { vi: "Xác suất", en: "Probability" },
  },
  {
    id: "gap-giay",
    title: { vi: "Gấp giấy tới Mặt Trăng", en: "Folding paper to the Moon" },
    ask: {
      vi: "Một tờ giấy dày 0,1 mm. Giả sử gấp đôi được mãi, cần gấp bao nhiêu lần để xấp giấy dày hơn khoảng cách từ Trái Đất tới Mặt Trăng (384 400 km)?",
      en: "A sheet of paper is 0.1 mm thick. If you could keep folding it in half, how many folds would make it thicker than the distance to the Moon (384,400 km)?",
    },
    options: [
      { vi: "42 lần", en: "42 folds" },
      { vi: "Khoảng 1 000 lần", en: "About 1,000 folds" },
      { vi: "Khoảng 1 triệu lần", en: "About a million folds" },
      { vi: "Không bao giờ tới được", en: "It never gets there" },
    ],
    answer: 0,
    steps: range(0, 50),
    start: 10,
    input: (n, en) => (en ? `${n} fold${n === 1 ? "" : "s"}` : `${n} lần gấp`),
    output: (n, en) => {
      const m = foldThickness(n);
      const moon = m / 1000 >= MOON_KM ? (en ? " Past the Moon!" : " Đã vượt Mặt Trăng!") : "";
      return (en ? `Thickness: ${length(m, en)}.` : `Độ dày: ${length(m, en)}.`) + moon;
    },
    why: {
      vi: "Mỗi lần gấp nhân đôi độ dày, nên sau n lần là 0,1 mm · 2^n. 2^41 · 0,1 mm ≈ 219 900 km còn thiếu, 2^42 · 0,1 mm ≈ 439 800 km thì vượt. Nhân đôi 42 lần là nhân với hơn 4 nghìn tỷ.",
      en: "Each fold doubles the thickness, so after n folds it is 0.1 mm · 2^n. 2^41 · 0.1 mm ≈ 219,900 km falls short, 2^42 · 0.1 mm ≈ 439,800 km goes past. Doubling 42 times multiplies by over 4 trillion.",
    },
    href: "/t/exp",
    more: { vi: "Hàm mũ", en: "Exponentials" },
  },
  {
    id: "soi-day",
    title: { vi: "Sợi dây quanh Trái Đất", en: "A rope round the Earth" },
    ask: {
      vi: "Quấn một sợi dây sát mặt đất quanh xích đạo dài khoảng 40 000 km. Nối dài sợi dây thêm đúng 1 m rồi nâng đều lên. Khe hở giữa dây và mặt đất rộng chừng nào?",
      en: "Wrap a rope tight round the equator, about 40,000 km long. Add just 1 m to it and lift it evenly. How big is the gap between rope and ground?",
    },
    options: [
      { vi: "Mỏng hơn sợi tóc", en: "Thinner than a hair" },
      { vi: "Khoảng 16 cm, một con mèo chui lọt", en: "About 16 cm, a cat could crawl under" },
      { vi: "Khoảng 1 m", en: "About 1 m" },
    ],
    answer: 1,
    steps: [0.1, 0.2, 0.5, 1, 2, 3, 5, 10],
    start: 3,
    input: (x, en) => (en ? `Add ${fmt(x, 1, en)} m of rope` : `Nối thêm ${fmt(x, 1, en)} m dây`),
    output: (x, en) => {
      const gap = length(ropeGap(x), en);
      return en
        ? `Gap round the Earth: ${gap}. Round a football: also ${gap}.`
        : `Khe hở quanh Trái Đất: ${gap}. Quanh một quả bóng đá: cũng ${gap}.`;
    },
    why: {
      vi: "Chu vi là 2πR. Thêm L mét vào chu vi thì bán kính tăng L/(2π), không phụ thuộc R. Với L = 1 m, khe hở là 1/(2π) ≈ 15,9 cm, dù quanh Trái Đất hay quanh quả cam.",
      en: "The circumference is 2πR. Adding L metres raises the radius by L/(2π), whatever R is. For L = 1 m the gap is 1/(2π) ≈ 15.9 cm, round the Earth or round an orange.",
    },
    href: "/t/trig",
    more: { vi: "Đường tròn", en: "Circles" },
  },
  {
    id: "hat-gao",
    title: { vi: "Hạt gạo trên bàn cờ", en: "Rice on a chessboard" },
    ask: {
      vi: "Đặt 1 hạt gạo ở ô đầu tiên của bàn cờ, 2 hạt ở ô thứ hai, 4 hạt ở ô thứ ba, cứ thế gấp đôi đến ô thứ 64. Tổng số gạo nặng khoảng bao nhiêu? (Mỗi hạt khoảng 25 mg.)",
      en: "Put 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling up to square 64. About how much does it all weigh? (Each grain is about 25 mg.)",
    },
    options: [
      { vi: "Khoảng một bao gạo", en: "About one sack" },
      { vi: "Khoảng 1 000 tấn", en: "About 1,000 tonnes" },
      { vi: "Hơn 400 tỷ tấn, gấp hàng trăm lần lượng gạo cả thế giới làm ra trong một năm", en: "Over 400 billion tonnes, hundreds of times the world's yearly rice crop" },
    ],
    answer: 2,
    steps: range(1, 64),
    start: 9,
    input: (k, en) => (en ? (k === 1 ? "First square" : `First ${k} squares`) : `${k} ô đầu`),
    output: (k, en) => {
      const grains = riceGrains(k);
      const kg = (grains * RICE_GRAM) / 1000;
      const weight = kg < 0.001 ? `${fmt(kg * 1e6, 0, en)} mg` : kg < 1 ? `${fmt(kg * 1000, 1, en)} g` : kg < 1000 ? `${fmt(kg, 1, en)} kg` : en ? `${big(kg / 1000, en)} tonnes` : `${big(kg / 1000, en)} tấn`;
      return en ? `${big(grains, en)} grain${grains === 1 ? "" : "s"}, about ${weight}` : `${big(grains, en)} hạt, khoảng ${weight}`;
    },
    why: {
      vi: "Tổng 1 + 2 + 4 + ... + 2^63 = 2^64 − 1 ≈ 18,4 tỷ tỷ hạt. Nhân với 25 mg được khoảng 461 tỷ tấn. Ô cuối cùng một mình đã nhiều hơn tất cả 63 ô trước cộng lại.",
      en: "1 + 2 + 4 + ... + 2^63 = 2^64 − 1 ≈ 18.4 quintillion grains. At 25 mg each that is about 461 billion tonnes. The last square alone holds more than all 63 before it.",
    },
    href: "/t/sequence",
    more: { vi: "Cấp số nhân", en: "Geometric sequences" },
  },
  {
    id: "monty-hall",
    title: { vi: "Đổi cửa hay giữ cửa?", en: "Switch or stay?" },
    ask: {
      vi: "Có 3 cánh cửa, sau một cửa có xe máy, hai cửa còn lại trống. Bạn chọn cửa số 1. Người dẫn biết xe ở đâu, mở một cửa trống khác, rồi hỏi bạn có muốn đổi không. Nên làm gì?",
      en: "There are 3 doors: a motorbike behind one, nothing behind the others. You pick door 1. The host, who knows where the bike is, opens another empty door and offers a switch. What should you do?",
    },
    options: [
      { vi: "Giữ hay đổi đều như nhau, 50% mỗi bên", en: "It makes no difference, 50% each" },
      { vi: "Nên đổi, thắng 2/3 số lần", en: "Switch, you win 2/3 of the time" },
      { vi: "Nên giữ, cửa đầu tiên may hơn", en: "Stay, your first pick is luckier" },
    ],
    answer: 1,
    steps: [3, 4, 5, 6, 8, 10, 20, 50, 100],
    start: 0,
    input: (n, en) => (en ? `${n} doors, host opens ${n - 2}` : `${n} cửa, người dẫn mở ${n - 2} cửa trống`),
    output: (n, en) =>
      en
        ? `Switch wins ${fmt(montySwitch(n) * 100, 1, en)}%, stay wins ${fmt(100 / n, 1, en)}%`
        : `Đổi thắng ${fmt(montySwitch(n) * 100, 1, en)}%, giữ thắng ${fmt(100 / n, 1, en)}%`,
    why: {
      vi: "Cửa bạn chọn đúng với xác suất 1/n và người dẫn không làm thay đổi điều đó. Phần (n − 1)/n còn lại dồn hết vào cửa đóng duy nhất kia. Với 100 cửa, khi người dẫn mở 98 cửa trống, đổi cửa thắng 99%.",
      en: "Your door is right with chance 1/n and the host cannot change that. The other (n − 1)/n all moves to the one closed door left. With 100 doors and 98 opened, switching wins 99%.",
    },
    href: "/t/probability",
    more: { vi: "Xác suất có điều kiện", en: "Conditional probability" },
  },
  {
    id: "so-e",
    title: { vi: "Lãi nhập vốn mỗi giây", en: "Interest every second" },
    ask: {
      vi: "Gửi 1 triệu đồng với lãi 100% một năm. Nếu ngân hàng chia lãi thành nhiều kỳ và nhập vốn mỗi kỳ, thậm chí mỗi giây, thì cuối năm bạn có bao nhiêu?",
      en: "Deposit 1 million đồng at 100% interest a year. If the bank splits the interest into more and more periods, even every second, how much do you have at year end?",
    },
    options: [
      { vi: "Càng chia nhỏ càng giàu, không có giới hạn", en: "The more periods, the richer, without limit" },
      { vi: "Không quá khoảng 2,72 triệu", en: "Never more than about 2.72 million" },
      { vi: "Luôn đúng 2 triệu", en: "Always exactly 2 million" },
    ],
    answer: 1,
    steps: [1, 2, 4, 12, 52, 365, 8760, 525600, 31536000],
    start: 0,
    input: (n, en) => {
      const names: Record<number, Bi> = {
        1: { vi: "1 kỳ một năm", en: "Once a year" },
        2: { vi: "2 kỳ (nửa năm)", en: "Twice (half-yearly)" },
        4: { vi: "4 kỳ (quý)", en: "4 times (quarterly)" },
        12: { vi: "12 kỳ (tháng)", en: "12 times (monthly)" },
        52: { vi: "52 kỳ (tuần)", en: "52 times (weekly)" },
        365: { vi: "365 kỳ (ngày)", en: "365 times (daily)" },
        8760: { vi: "8 760 kỳ (giờ)", en: "8,760 times (hourly)" },
        525600: { vi: "525 600 kỳ (phút)", en: "525,600 times (every minute)" },
        31536000: { vi: "31 536 000 kỳ (giây)", en: "31,536,000 times (every second)" },
      };
      const name = names[n];
      return name ? (en ? name.en : name.vi) : String(n);
    },
    output: (n, en) => (en ? `Year end: ${fmt(compound(n), 6, en)} million đồng` : `Cuối năm: ${fmt(compound(n), 6, en)} triệu đồng`),
    why: {
      vi: "Số tiền là (1 + 1/n)^n. Nó tăng khi n tăng nhưng tiến dần tới một số cố định e ≈ 2,718281..., không vượt qua được. Số e xuất hiện khắp nơi: lãi liên tục, phân rã phóng xạ, tăng trưởng dân số.",
      en: "The amount is (1 + 1/n)^n. It rises with n but approaches a fixed number e ≈ 2.718281... and never passes it. e turns up everywhere: continuous interest, radioactive decay, population growth.",
    },
    href: "/t/limit",
    more: { vi: "Giới hạn và số e", en: "Limits and e" },
  },
  {
    id: "dieu-hoa",
    title: { vi: "Cộng mãi những số nhỏ dần", en: "Adding ever smaller numbers" },
    ask: {
      vi: "Cộng 1 + 1/2 + 1/3 + 1/4 + ... Các số hạng nhỏ dần tới 0. Tổng có bao giờ vượt quá 10 không?",
      en: "Add 1 + 1/2 + 1/3 + 1/4 + ... The terms shrink towards 0. Does the total ever pass 10?",
    },
    options: [
      { vi: "Không, tổng dừng lại dưới 2", en: "No, it stays below 2" },
      { vi: "Có, sau hơn 12 nghìn số hạng, và nó lớn mãi không có giới hạn", en: "Yes, after over 12 thousand terms, and it grows without limit" },
      { vi: "Có, chỉ sau khoảng 20 số hạng", en: "Yes, after only about 20 terms" },
    ],
    answer: 1,
    steps: [1, 2, 4, 10, 31, 100, 1000, 10000, 12366, 12367, 100000, 1000000],
    start: 3,
    input: (n, en) => (en ? (n === 1 ? "First term" : `First ${fmt(n, 0, en)} terms`) : `${fmt(n, 0, en)} số hạng đầu`),
    output: (n, en) => (en ? `Total: ${fmt(harmonic(n), 4, en)}` : `Tổng: ${fmt(harmonic(n), 4, en)}`),
    why: {
      vi: "Gom thành từng nhóm: 1/3 + 1/4 > 1/2, 1/5 + ... + 1/8 > 1/2, 1/9 + ... + 1/16 > 1/2, ... Có vô số nhóm như thế, mỗi nhóm thêm hơn 1/2, nên tổng lớn vô hạn. Nhưng lớn rất chậm: phải tới số hạng thứ 12 367 mới qua 10.",
      en: "Group the terms: 1/3 + 1/4 > 1/2, 1/5 + ... + 1/8 > 1/2, 1/9 + ... + 1/16 > 1/2, ... There are endless such groups, each adding more than 1/2, so the total grows without bound. But slowly: it passes 10 only at term 12,367.",
    },
    href: "/t/limit",
    more: { vi: "Giới hạn", en: "Limits" },
  },
  {
    id: "bat-tay-lop",
    title: { vi: "Cả lớp bắt tay", en: "The whole class shakes hands" },
    ask: {
      vi: "Lớp có 40 bạn. Ngày đầu năm, mỗi bạn bắt tay mỗi bạn khác một lần. Có tất cả bao nhiêu cái bắt tay?",
      en: "A class has 40 students. On the first day each shakes hands with every other once. How many handshakes are there?",
    },
    options: [
      { vi: "40", en: "40" },
      { vi: "80", en: "80" },
      { vi: "780", en: "780" },
      { vi: "1 600", en: "1,600" },
    ],
    answer: 2,
    steps: range(2, 50),
    start: 3,
    input: (n, en) => (en ? `${n} students` : `${n} bạn`),
    output: (n, en) => (en ? `${fmt(handshakes(n), 0, en)} handshake${n === 2 ? "" : "s"}` : `${fmt(handshakes(n), 0, en)} cái bắt tay`),
    why: {
      vi: "Mỗi bạn bắt 39 cái, nhưng mỗi cái bắt tay có hai người, nên 40 · 39/2 = 780. Số người tăng gấp đôi thì số cái bắt tay tăng gần gấp bốn, vì nó tỉ lệ với bình phương số người.",
      en: "Each student shakes 39 hands, but each handshake has two people, so 40 · 39/2 = 780. Double the people and the handshakes nearly quadruple, because they grow with the square.",
    },
    href: "/t/combo",
    more: { vi: "Tổ hợp", en: "Combinations" },
  },
];
