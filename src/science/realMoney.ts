/**
 * "Tiền thật: đừng tin, hãy tính": 9 thẻ Thật hay Giả và hai đề đo trước, sau.
 * Ý tưởng ba nhóm (tiền, thầy, tài sản) lấy từ cuốn "Fake" (2019) của Robert Kiyosaki; lời văn, tình huống
 * và số liệu là của Bàn Toán, dùng để luyện tính, không phải lời khuyên đầu tư.
 * Đáp số được đối chiếu độc lập trong realMoney.test.ts.
 */
export type Pair = [vi: string, en: string];
export type Verdict = "true" | "false" | "depends" | "unknown";
export type LabId = "money" | "teacher" | "asset";

export const VERDICTS: { id: Verdict; label: Pair }[] = [
  { id: "true", label: ["Đúng", "True"] },
  { id: "false", label: ["Sai", "False"] },
  { id: "depends", label: ["Còn tùy", "It depends"] },
  { id: "unknown", label: ["Thiếu dữ liệu", "Not enough data"] },
];

export const LABS: { id: LabId; title: Pair; topic: string; topicTitle: Pair }[] = [
  { id: "money", title: ["Lab Tiền: số dư tăng có phải giàu lên?", "Money lab: is a bigger balance richer?"], topic: "fake-tien-phap-dinh", topicTitle: ["tiền pháp định và lạm phát", "fiat money and inflation"] },
  { id: "teacher", title: ["Lab Thầy: giỏi hay chỉ may?", "Teacher lab: skill or luck?"], topic: "fake-giao-duc-tai-chinh", topicTitle: ["\"thầy giả\" và phí", "\"fake teachers\" and fees"] },
  { id: "asset", title: ["Lab Tài sản: đút vào túi hay móc ra?", "Asset lab: money in or money out?"], topic: "fake-tai-san-tieu-san", topicTitle: ["tài sản, tiêu sản và dòng tiền", "assets, liabilities and cash flow"] },
];

export const power = (rate: number, n: number) => (1 + rate) ** n;
export const realRate = (nominal: number, inflation: number) => (1 + nominal) / (1 + inflation) - 1;
/** Khoản trả đều mỗi kỳ của khoản vay. */
export const payment = (loan: number, rate: number, periods: number) =>
  rate === 0 ? loan / periods : loan * rate / (1 - (1 + rate) ** -periods);

export type Card = {
  id: string;
  lab: LabId;
  claim: Pair;
  setup: Pair;
  ask: Pair;
  answer: number;
  /** Sai số chấp nhận khi người học tự tính. */
  tolerance: number;
  unit: Pair;
  verdict: Verdict;
  why: Pair;
  /** Một giả định để kéo thử. */
  vary: { label: Pair; min: number; max: number; step: number; start: number; unit: Pair; out: Pair; outUnit: Pair; value: (x: number) => number };
};

const million: Pair = ["triệu đồng", "million VND"];
const percent: Pair = ["%", "%"];

export const cards: Card[] = [
  {
    id: "real-balance", lab: "money",
    claim: ["Gửi 100 triệu, 10 năm sau có 162,9 triệu, vậy là giàu thêm 62,9%.", "Deposit 100 million, have 162.9 million in 10 years, so you are 62.9% richer."],
    setup: ["Lãi 5%/năm nhập gốc. Lạm phát giả định 4%/năm.", "5% a year, compounded. Assume 4% yearly inflation."],
    ask: ["Sau 10 năm, sức mua bằng bao nhiêu triệu đồng hôm nay?", "After 10 years, what is it worth in today's million VND?"],
    answer: 110, tolerance: 0.5, unit: million, verdict: "false",
    why: ["100 × (1,05 / 1,04)^10 ≈ 110. Sức mua chỉ tăng khoảng 10%, không phải 62,9%.", "100 × (1.05 / 1.04)^10 ≈ 110. Buying power grows about 10%, not 62.9%."],
    vary: { label: ["Lạm phát", "Inflation"], min: 0, max: 10, step: 0.5, start: 4, unit: percent, out: ["Sức mua sau 10 năm", "Buying power after 10 years"], outUnit: million,
      value: x => 100 * power(realRate(0.05, x / 100), 10) },
  },
  {
    id: "savers", lab: "money",
    claim: ["\"Người tiết kiệm là kẻ thua cuộc\" (quan điểm Kiyosaki nhiều lần nêu).", "\"Savers are losers\" (a view Kiyosaki often states)."],
    setup: ["Xe hỏng, cần 20 triệu. Không có quỹ dự phòng thì vay 3%/tháng, trả đều 12 tháng.", "Your vehicle breaks down and you need 20 million. With no emergency fund you borrow at 3% a month, repaid over 12 equal months."],
    ask: ["Vay như vậy tốn bao nhiêu triệu đồng tiền lãi?", "How much interest, in million VND, does that loan cost?"],
    answer: 4.11, tolerance: 0.1, unit: million, verdict: "depends",
    why: ["Trả mỗi tháng ≈ 2,009 triệu, tổng lãi ≈ 4,11 triệu. Giữ 30 triệu dự phòng với lạm phát 4% chỉ mất khoảng 1,15 triệu sức mua một năm, chưa kể lãi gửi. Tiền để dài hạn quá nhiều thì bị bào mòn, quỹ khẩn cấp thì đáng giá.", "The monthly payment is about 2.009 million, so interest is about 4.11 million. Holding a 30 million buffer at 4% inflation loses only about 1.15 million of buying power a year, before any deposit interest. Too much idle long-term cash erodes; an emergency fund earns its keep."],
    vary: { label: ["Lãi vay mỗi tháng", "Monthly loan rate"], min: 0, max: 5, step: 0.5, start: 3, unit: percent, out: ["Tiền lãi phải trả", "Interest paid"], outUnit: million,
      value: x => 12 * payment(20, x / 100, 12) - 20 },
  },
  {
    id: "higher-rate", lab: "money",
    claim: ["Lãi gửi 7% luôn tốt hơn lãi gửi 5%.", "A 7% deposit rate always beats a 5% one."],
    setup: ["Hai mức lãi ở hai nơi, hai thời kỳ khác nhau. Lời tuyên bố không nói lạm phát. Thử giả định nơi lãi 7% có lạm phát 8%.", "The two rates come from different places and times. The claim says nothing about inflation. Suppose the 7% place has 8% inflation."],
    ask: ["Lãi thực của mức 7% khi lạm phát 8% là bao nhiêu %? (âm thì ghi dấu trừ)", "What is the real rate, in %, of 7% under 8% inflation? (use a minus sign if negative)"],
    answer: -0.93, tolerance: 0.05, unit: percent, verdict: "unknown",
    why: ["1,07 / 1,08 − 1 ≈ −0,93%. Trong khi 5% với lạm phát 2% cho lãi thực ≈ 2,94%. Chưa biết lạm phát thì chưa so được.", "1.07 / 1.08 − 1 ≈ −0.93%, while 5% under 2% inflation gives about 2.94%. Without inflation you cannot compare."],
    vary: { label: ["Lạm phát nơi lãi 7%", "Inflation where the rate is 7%"], min: 0, max: 12, step: 0.5, start: 8, unit: percent, out: ["Lãi thực", "Real rate"], outUnit: percent,
      value: x => 100 * realRate(0.07, x / 100) },
  },
  {
    id: "five-right", lab: "teacher",
    claim: ["Ai đoán đúng thị trường 5 năm liền thì chắc chắn có tài.", "Anyone who calls the market right 5 years running is surely skilled."],
    setup: ["1.000 người đoán \"lên hay xuống\" mỗi năm bằng cách tung đồng xu cân đối.", "1,000 people guess \"up or down\" each year by tossing a fair coin."],
    ask: ["Trung bình có bao nhiêu người đúng cả 5 năm?", "On average, how many are right all 5 years?"],
    answer: 31.25, tolerance: 0.5, unit: ["người", "people"], verdict: "false",
    why: ["1.000 × (1/2)^5 = 31,25. May mắn thuần túy cũng tạo ra khoảng 31 \"cao thủ\". Nếu chỉ nhìn họ, ta quên 969 người còn lại (sai lệch người sống sót).", "1,000 × (1/2)^5 = 31.25. Pure luck produces about 31 \"experts\". Looking only at them forgets the other 969 (survivorship bias)."],
    vary: { label: ["Số năm đúng liên tiếp", "Years right in a row"], min: 1, max: 10, step: 1, start: 5, unit: ["năm", "years"], out: ["Số người đúng nhờ may", "Lucky streaks expected"], outUnit: ["người", "people"],
      value: x => 1000 * 0.5 ** x },
  },
  {
    id: "small-fee", lab: "teacher",
    claim: ["Phí 2% thay vì 0,5% mỗi năm thì chênh chẳng đáng là bao.", "Paying a 2% yearly fee instead of 0.5% makes little difference."],
    setup: ["Đầu tư 200 triệu trong 20 năm, lợi suất trước phí 9%/năm. Tính gần đúng lợi suất sau phí = 9% − phí.", "Invest 200 million for 20 years at 9% a year before fees. Approximate the net return as 9% minus the fee."],
    ask: ["Sau 20 năm, hai lựa chọn chênh bao nhiêu triệu đồng?", "After 20 years, how far apart are the two, in million VND?"],
    answer: 248.5, tolerance: 1, unit: million, verdict: "false",
    why: ["200 × 1,085^20 ≈ 1.022,4 và 200 × 1,07^20 ≈ 773,9. Chênh khoảng 248,5 triệu, hơn cả vốn ban đầu.", "200 × 1.085^20 ≈ 1,022.4 and 200 × 1.07^20 ≈ 773.9. The gap of about 248.5 million exceeds the starting sum."],
    vary: { label: ["Phí cao", "Higher fee"], min: 0.5, max: 3, step: 0.5, start: 2, unit: percent, out: ["Chênh so với phí 0,5%", "Gap against a 0.5% fee"], outUnit: million,
      value: x => 200 * (power(0.085, 20) - power(0.09 - x / 100, 20)) },
  },
  {
    id: "one-great-year", lab: "teacher",
    claim: ["Thầy khoe danh mục lãi 40% năm ngoái, vậy đáng theo.", "A guru shows a 40% gain last year, so they are worth following."],
    setup: ["Chỉ có một năm, không rõ rủi ro, phí, hay các danh mục thua đã bị giấu. Giả sử năm sau lỗ 30%.", "One year only; risk, fees and hidden losing portfolios are unknown. Suppose the next year loses 30%."],
    ask: ["Gộp cả hai năm, lãi hay lỗ bao nhiêu %? (lỗ thì ghi dấu trừ)", "Over both years, what is the total return in %? (use a minus sign for a loss)"],
    answer: -2, tolerance: 0.05, unit: percent, verdict: "unknown",
    why: ["1,4 × 0,7 = 0,98, tức lỗ 2% dù trung bình cộng là +5%. Một năm đẹp chưa nói gì về tay nghề.", "1.4 × 0.7 = 0.98, a 2% loss although the simple average is +5%. One good year says little about skill."],
    vary: { label: ["Lợi suất năm sau", "Next year's return"], min: -50, max: 40, step: 5, start: -30, unit: percent, out: ["Cả hai năm", "Two-year total"], outUnit: percent,
      value: x => 100 * (1.4 * (1 + x / 100) - 1) },
  },
  {
    id: "rental", lab: "asset",
    claim: ["Căn hộ cho thuê thì tháng nào cũng đút tiền vào túi.", "A rented-out flat puts money in your pocket every month."],
    setup: ["Thuê 12 triệu/tháng, chi phí 1,5 triệu/tháng. Vay 2.000 triệu, 10%/năm, trả đều trong 240 tháng.", "Rent 12 million a month, costs 1.5 million. A 2,000 million loan at 10% a year, repaid over 240 equal months."],
    ask: ["Dòng tiền mỗi tháng là bao nhiêu triệu đồng? (âm thì ghi dấu trừ)", "What is the monthly cash flow in million VND? (use a minus sign if negative)"],
    answer: -8.8, tolerance: 0.1, unit: million, verdict: "false",
    why: ["Trả góp ≈ 19,3 triệu; 12 − 1,5 − 19,3 ≈ −8,8. Âm dòng tiền chưa chắc là lỗ vì một phần trả góp là trả gốc, nhưng bạn vẫn phải có tiền bù mỗi tháng.", "The payment is about 19.3 million; 12 − 1.5 − 19.3 ≈ −8.8. Negative cash flow is not necessarily a loss, since part of the payment repays principal, but you still have to fund it monthly."],
    vary: { label: ["Số tiền vay", "Loan amount"], min: 0, max: 2500, step: 100, start: 2000, unit: million, out: ["Dòng tiền mỗi tháng", "Monthly cash flow"], outUnit: million,
      value: x => 12 - 1.5 - payment(x, 0.1 / 12, 240) },
  },
  {
    id: "own-home", lab: "asset",
    claim: ["\"Nhà đang ở không phải là tài sản.\"", "\"The home you live in is not an asset.\""],
    setup: ["Nhà giá 3.000 triệu, còn nợ 1.800 triệu, đang trả góp hằng tháng và không cho thuê.", "A home worth 3,000 million with 1,800 million still owed, monthly payments and no rent coming in."],
    ask: ["Theo bảng cân đối, phần vốn của gia đình trong căn nhà là bao nhiêu triệu đồng?", "On a balance sheet, what is the family's equity in the home, in million VND?"],
    answer: 1200, tolerance: 0.5, unit: million, verdict: "depends",
    why: ["3.000 − 1.800 = 1.200. Theo định nghĩa dòng tiền của Kiyosaki, nhà đang lấy tiền ra khỏi túi. Theo kế toán, nhà là tài sản và khoản vay là nợ phải trả. Hai định nghĩa trả lời hai câu hỏi khác nhau.", "3,000 − 1,800 = 1,200. By Kiyosaki's cash-flow definition the home takes money out of your pocket. In accounting the home is an asset and the loan a liability. The two definitions answer different questions."],
    vary: { label: ["Giá nhà trên thị trường", "Market price of the home"], min: 1200, max: 4000, step: 100, start: 3000, unit: million, out: ["Vốn của gia đình", "Family equity"], outUnit: million,
      value: x => x - 1800 },
  },
  {
    id: "leverage", lab: "asset",
    claim: ["Khi giá giảm, người vay để mua mất tỷ lệ vốn tự có lớn hơn người không vay.", "When the price falls, a borrower loses a larger share of their own money than a cash buyer."],
    setup: ["Tài sản 1.000 triệu: vốn tự có 400, vay 600 lãi 9%/năm. Không có dòng tiền. Sau một năm giá giảm 20%.", "A 1,000 million asset: 400 of your own, 600 borrowed at 9% a year. No income. After one year the price is down 20%."],
    ask: ["Lãi hay lỗ bao nhiêu % trên vốn tự có? (lỗ thì ghi dấu trừ)", "What is the return on your own money, in %? (use a minus sign for a loss)"],
    answer: -63.5, tolerance: 0.1, unit: percent, verdict: "true",
    why: ["Bán được 800, trả 600 + 54 lãi, còn 146. 146 / 400 − 1 = −63,5%, trong khi người mua đứt chỉ lỗ 20%.", "Sell for 800, repay 600 plus 54 interest, keep 146. 146 / 400 − 1 = −63.5%, while a cash buyer loses only 20%."],
    vary: { label: ["Giá thay đổi", "Price change"], min: -30, max: 30, step: 5, start: -20, unit: percent, out: ["Lợi suất trên vốn tự có", "Return on your own money"], outUnit: percent,
      value: x => 100 * ((1000 * (1 + x / 100) - 654) / 400 - 1) },
  },
];

export type Question = { ask: Pair; answer: number; tolerance: number };
/** Hai đề cùng dạng, khác số: lãi thực (câu 1, 2) và dòng tiền hằng tháng (câu 3, 4). */
export const tests: Record<"pre" | "post", Question[]> = {
  pre: [
    { ask: ["Lãi gửi 8%, lạm phát 5%. Lãi thực một năm là bao nhiêu %?", "Deposit rate 8%, inflation 5%. What is the real yearly rate in %?"], answer: 2.86, tolerance: 0.05 },
    { ask: ["Lãi gửi 3%, lạm phát 6%. Lãi thực một năm là bao nhiêu %?", "Deposit rate 3%, inflation 6%. What is the real yearly rate in %?"], answer: -2.83, tolerance: 0.05 },
    { ask: ["Thu tiền thuê 9 triệu, trả góp 7 triệu, chi phí 3 triệu mỗi tháng. Dòng tiền mỗi tháng (triệu)?", "Monthly rent 9 million, loan payment 7 million, costs 3 million. Monthly cash flow (million)?"], answer: -1, tolerance: 0.01 },
    { ask: ["Phòng trọ thu 5 triệu/tháng, mỗi năm trống 2 tháng. Trả góp và chi phí 3 triệu/tháng. Dòng tiền trung bình mỗi tháng (triệu)?", "A room rents for 5 million a month and is empty 2 months a year. Payments and costs are 3 million a month. Average monthly cash flow (million)?"], answer: 1.17, tolerance: 0.02 },
  ],
  post: [
    { ask: ["Lãi gửi 9%, lạm phát 6%. Lãi thực một năm là bao nhiêu %?", "Deposit rate 9%, inflation 6%. What is the real yearly rate in %?"], answer: 2.83, tolerance: 0.05 },
    { ask: ["Lãi gửi 4%, lạm phát 7%. Lãi thực một năm là bao nhiêu %?", "Deposit rate 4%, inflation 7%. What is the real yearly rate in %?"], answer: -2.8, tolerance: 0.05 },
    { ask: ["Thu tiền thuê 11 triệu, trả góp 10 triệu, chi phí 3 triệu mỗi tháng. Dòng tiền mỗi tháng (triệu)?", "Monthly rent 11 million, loan payment 10 million, costs 3 million. Monthly cash flow (million)?"], answer: -2, tolerance: 0.01 },
    { ask: ["Phòng trọ thu 6 triệu/tháng, mỗi năm trống 2 tháng. Trả góp và chi phí 4 triệu/tháng. Dòng tiền trung bình mỗi tháng (triệu)?", "A room rents for 6 million a month and is empty 2 months a year. Payments and costs are 4 million a month. Average monthly cash flow (million)?"], answer: 1, tolerance: 0.02 },
  ],
};

/** Đọc số kiểu Việt hoặc Anh: "-8,8", "−8.8". Trả về null khi không phải một số. */
export function readNumber(text: string): number | null {
  const s = text.trim().replace(/−/g, "-").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
export const near = (text: string, answer: number, tolerance: number) => {
  const n = readNumber(text);
  return n !== null && Math.abs(n - answer) <= tolerance + 1e-9;
};
