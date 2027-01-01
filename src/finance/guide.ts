import type { FinanceLang } from "./cashflow.ts";

export type GuideBlock =
  | { kind: "p"; text: string; source?: { href: string; label: string } }
  | { kind: "formula"; lines: string[]; note?: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "table"; caption: string; headers: string[]; rows: string[][] };

export type GuideSection = {
  id: string;
  title: string;
  blocks: GuideBlock[];
};

export const guideMeta: Record<FinanceLang, { kicker: string; title: string; lead: string }> = {
  vi: {
    kicker: "Vì sao dòng tiền quan trọng",
    title: "Thu nhập cho biết bạn kiếm được bao nhiêu. Dòng tiền cho biết bạn có tiền đúng lúc cần hay không.",
    lead: "Một tháng có thể kết thúc với số dư dương mà giữa tháng quỹ vẫn âm. Phần này trình bày định nghĩa, lập luận, chứng minh, ví dụ thường ngày và giới hạn của kết luận — để bạn đọc sổ ở trên không chỉ nhìn con số cuối cùng.",
  },
  en: {
    kicker: "Why cash flow matters",
    title: "Income tells you how much you earn. Cash flow tells you whether the money is there when it is due.",
    lead: "A month can end with a positive balance and still dip below zero halfway through. This section sets out the definition, the argument, a proof, everyday examples and the limits of the conclusion — so you read the ledger above for more than its final number.",
  },
};

const VI: GuideSection[] = [
  {
    id: "dinh-nghia",
    title: "1. Định nghĩa: dòng tiền ghi cái gì?",
    blocks: [
      {
        kind: "p",
        text: "Dòng tiền (cash flow) là tiền thực tế đi vào và đi ra trong một khoảng thời gian, ghi theo ngày phát sinh. Tổng thu trừ tổng chi gọi là dòng tiền ròng. Số dư cuối kỳ chỉ cần số dư đầu kỳ, tổng thu và tổng chi; nhưng muốn biết có lúc nào thiếu tiền, ta phải xét số dư sau từng khoản.",
      },
      {
        kind: "formula",
        lines: [
          "Số dư cuối kỳ = Số dư đầu kỳ + Tổng thu − Tổng chi",
          "Số dư sau khoản thứ k = Số dư đầu kỳ + Thu − Chi của k khoản đầu",
        ],
        note: "Cùng một tổng thu và tổng chi cho cùng số dư cuối kỳ. Thứ tự các khoản thu, chi lại quyết định số dư ở giữa kỳ.",
      },
      {
        kind: "p",
        text: "Vì vậy, một bản sổ dòng tiền hữu ích phải trả lời hai câu hỏi khác nhau: (1) cả kỳ còn lại bao nhiêu? và (2) số dư thấp nhất trong kỳ là bao nhiêu, rơi vào ngày nào?",
      },
    ],
  },
  {
    id: "vi-sao",
    title: "2. Lập luận: vì sao thời điểm quyết định?",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Tiền đề 1 — Nghĩa vụ có hạn: hóa đơn, tiền nhà, tiền học, lãi vay phải trả đúng hạn. Khoản thu ngày 25 không thể dùng để trả hóa đơn ngày 5 nếu không có quỹ đệm hoặc hạn mức tín dụng.",
          "Tiền đề 2 — Tổng kỳ không xác định số dư trung gian: đổi thứ tự một khoản thu và một khoản chi không làm đổi tổng cuối kỳ, nhưng làm đổi số dư giữa kỳ. Phép cộng thì giao hoán được, hạn thanh toán thì không.",
          "Tiền đề 3 — Thiếu hụt ngắn hạn gây chi phí thật (đây là giả định thực tế, không phải định lý): khi sắp hết tiền, bạn thường phải vay nóng, chịu phí trả chậm hoặc bán đồ gấp. Những chi phí này làm giảm tài sản ròng, dù cuối tháng lương vẫn về.",
        ],
      },
      {
        kind: "p",
        text: "Kết luận: một kế hoạch tiền mặt vững cần hai điều kiện. (a) Dài hạn: thu không ít hơn chi, nếu không quỹ sẽ cạn dần. (b) Ngắn hạn: sau mọi khoản, số dư không âm. Hai điều kiện độc lập với nhau: dư cả tháng vẫn có thể âm giữa tháng (đạt a, hỏng b); có quỹ lớn thì một tháng chi nhiều hơn thu vẫn không âm (đạt b, hỏng a), nhưng lặp mãi thì quỹ sẽ cạn.",
      },
      {
        kind: "p",
        text: "Nói ngắn gọn: “tổng thu lớn hơn tổng chi” chưa bảo đảm trả được đúng hạn, còn “tháng này không âm” cũng chưa bảo đảm các tháng sau ổn. Cần cả hai.",
      },
    ],
  },
  {
    id: "chung-minh",
    title: "3. Chứng minh bằng logic",
    blocks: [
      {
        kind: "p",
        text: "Giả thiết: (G1) mỗi khoản chi phải trả bằng tiền đang có, đúng ngày đến hạn; (G2) không vay, không thấu chi; (G3) biết trước số tiền và ngày của mọi khoản. Gọi B₀ ≥ 0 là tiền có đầu kỳ, I là tổng thu, O là tổng chi, B(k) là số dư sau khoản thứ k. Định nghĩa: lịch thu chi “trả được đúng hạn” khi B(k) ≥ 0 với mọi k.",
      },
      {
        kind: "formula",
        lines: [
          "Định lý 1 — Biết tổng thu, tổng chi vẫn chưa đủ",
          "O ≤ B₀: lịch nào cũng trả được đúng hạn.",
          "O > B₀ + I: không lịch nào trả được.",
          "B₀ < O ≤ B₀ + I: có lịch trả được, có lịch không.",
        ],
      },
      {
        kind: "p",
        text: "Chứng minh. Trường hợp đầu: số dư nào cũng không nhỏ hơn B₀ − O ≥ 0. Trường hợp hai: số dư cuối kỳ B₀ + I − O đã âm. Trường hợp ba: xếp hết khoản thu lên trước thì số dư tăng đến B₀ + I rồi giảm dần về B₀ + I − O ≥ 0, không lúc nào âm; xếp hết khoản chi lên trước thì trả xong còn B₀ − O < 0. Cùng ba số B₀, I, O mà hai kết quả trái ngược, nên không công thức nào chỉ dùng ba số đó trả lời được. Phải biết thời điểm, tức là thông tin dòng tiền. ∎",
      },
      {
        kind: "formula",
        lines: [
          "Định lý 2 — Quỹ đệm tối thiểu cần có",
          "x = max(0, −m), với m là số dư thấp nhất trong kỳ (tính cả B₀)",
        ],
      },
      {
        kind: "p",
        text: "Chứng minh. Thêm x vào đầu kỳ làm mọi số dư cùng tăng x. Trả được đúng hạn khi B(k) + x ≥ 0 với mọi k (tính cả k = 0), tức x ≥ −m. Kèm x ≥ 0, số nhỏ nhất là max(0, −m). ∎ Với An ở mục 4: m = −4,4 nên cần đúng 4,4 triệu; 4,3 triệu vẫn thiếu.",
      },
      {
        kind: "formula",
        lines: [
          "Định lý 3 — Dài hạn: tháng nào cũng lặp lại y hệt, dòng tiền ròng n = I − O",
          "Trả được đúng hạn mãi mãi ⇔ tháng đầu không lúc nào âm và n ≥ 0.",
        ],
      },
      {
        kind: "p",
        text: "Chứng minh. Số dư ở tháng thứ k bằng số dư cùng thời điểm của tháng đầu cộng (k − 1)·n. Vậy tháng đầu không âm và n ≥ 0 thì tháng nào cũng không âm. Ngược lại, tháng đầu âm thì đã trễ hạn ngay; còn n < 0 thì cuối tháng k số dư là B₀ + k·n, sẽ âm khi k > B₀/(−n). ∎",
      },
      {
        kind: "formula",
        lines: [
          "Định lý 4 — Tiền đến sớm đáng giá hơn (giả sử gửi không rủi ro, lãi r > 0 mỗi kỳ)",
          "Nhận A hôm nay tốt hơn nhận A sau một kỳ, với mọi A > 0.",
        ],
      },
      {
        kind: "p",
        text: "Chứng minh. Nhận A hôm nay rồi đem gửi, sau một kỳ có A(1 + r) > A. ∎ Ví dụ với lãi giả định 5%/năm: 20 triệu hôm nay thành 21 triệu sau một năm, còn 20 triệu nhận sau một năm chỉ đáng khoảng 19,05 triệu hôm nay. Vì vậy trong tài chính, người ta không cộng thẳng các khoản ở những thời điểm khác nhau mà quy về giá trị hiện tại PV = C₀ + C₁/(1 + r) + C₂/(1 + r)² + …, với C₀, C₁, C₂ là tiền nhận hôm nay, sau một kỳ, sau hai kỳ. Đó là nền tảng của phương pháp chiết khấu dòng tiền để định giá dự án và doanh nghiệp.",
      },
      {
        kind: "p",
        text: "Phạm vi kết luận: bốn định lý cho thấy dòng tiền (cả thời điểm lẫn phần ròng) quyết định việc trả được đúng hạn, khoản đệm cần có và khả năng trụ lâu dài; thời điểm còn làm thay đổi giá trị của tiền. Chúng không nói dòng tiền quan trọng hơn lợi nhuận hay tài sản ròng: ba thước đo trả lời ba câu hỏi khác nhau (xem mục 5).",
      },
    ],
  },
  {
    id: "vi-du",
    title: "4. Ví dụ thường ngày: tháng dư 5,1 triệu vẫn có ngày âm 4,4 triệu",
    blocks: [
      {
        kind: "p",
        text: "An có 8 triệu đồng đầu tháng. Lương 20 triệu về ngày 12, thu nhập thêm 3 triệu về ngày 25. Tổng thu 23 triệu; tổng chi 17,9 triệu; cuối tháng còn 13,1 triệu, tức dư 5,1 triệu (khoảng 22,2% thu nhập). Nhìn con số cuối tháng, mọi thứ có vẻ ổn.",
      },
      {
        kind: "table",
        caption: "Số dư của An cho tới khi lương về (triệu đồng)",
        headers: ["Ngày", "Khoản", "Số dư sau khoản"],
        rows: [
          ["1", "Tiền nhà −6,0", "2,0"],
          ["4", "Chợ thực phẩm −2,5", "−0,5"],
          ["5", "Điện, nước −1,2", "−1,7"],
          ["8", "Trả nợ khoản vay −2,0", "−3,7"],
          ["10", "Điện thoại, internet −0,7", "−4,4"],
          ["12", "Lương tháng +20,0", "15,6"],
        ],
      },
      {
        kind: "p",
        text: "Từ ngày 4 cho tới khi lương về ngày 12, quỹ của An âm. Đáy là −4,4 triệu vào ngày 10. Nếu không có khoản bù, ngay từ ngày 4 An đã phải hoãn chi, trả chậm hoặc vay ngắn hạn. Giả sử chỉ một khoản phí trả chậm 0,2 triệu, phần dư 5,1 triệu còn 4,9 triệu, chưa kể lãi vay nếu kéo dài hay uy tín tín dụng bị ảnh hưởng. Ngược lại, nếu An có sẵn 4,4 triệu đệm, hoặc lương về đầu tháng trước mọi khoản chi, cùng mức thu chi đó không gây căng thẳng.",
      },
      {
        kind: "p",
        text: "Một ví dụ khác: hai người cùng lương 15 triệu, cùng tiền nhà 5 triệu đến hạn ngày 3, đầu tháng đều không còn đồng nào. Người nhận lương ngày 5 phải xoay đủ 5 triệu cho 2 ngày; người nhận lương ngày 1 trả nhà xong vẫn còn 10 triệu. Thu nhập và chi phí giống hệt nhau, chỉ khác lịch, mà rủi ro khác hẳn.",
      },
      {
        kind: "p",
        text: "Ví dụ kinh doanh (số giả định): một tiệm may nhận đơn 30 triệu, phải trả ngay 12 triệu tiền vải và 8 triệu tiền công, còn khách trả sau 45 ngày. Trên giấy, đơn lãi 10 triệu; nhưng suốt 45 ngày đó tiệm đã chi 20 triệu mà chưa thu đồng nào. Không có sẵn 20 triệu hoặc tiền đặt cọc thì một đơn hàng có lãi vẫn có thể làm tiệm không trả nổi tiền công.",
      },
    ],
  },
  {
    id: "phan-vi-du",
    title: "5. Phản ví dụ và giới hạn suy luận",
    blocks: [
      {
        kind: "list",
        items: [
          "Thu nhập cao chưa chắc dòng tiền tốt: người thu 100 triệu nhưng mọi khoản nợ và tiền thuê đến hạn trước ngày lương, lại không có đệm, vẫn có thể âm quỹ tạm thời.",
          "Dòng tiền vào chưa chắc là thu nhập: vay 100 triệu tạo dòng tiền vào nhưng cũng tạo nghĩa vụ trả nợ; bán xe tạo dòng tiền vào nhưng là đổi một tài sản lấy tiền. Dòng tiền dương chưa chắc làm tài sản ròng tăng.",
          "Dòng tiền ròng âm không luôn xấu: chi có kế hoạch cho học tập hoặc vật dụng thiết yếu có thể khiến một kỳ chi nhiều hơn thu, miễn là vẫn trả được khoản đến hạn (từ quỹ có sẵn hoặc nguồn vay đã tính kỹ). Điều cần tránh là thiếu tiền bất ngờ, không có nguồn bù.",
          "Dự báo không phải lời tiên tri: công cụ lặp lại lịch thu chi của tháng này; thực tế còn có thưởng, lạm phát, ốm đau, mất việc. Kịch bản xấu dùng để thử sức chịu đựng, không phải để dự đoán xác suất.",
        ],
      },
      {
        kind: "p",
        text: "Do đó, ba câu hỏi cần ba bảng khác nhau. Sổ dòng tiền trả lời “tiền có đến đúng lúc không?”. Báo cáo thu nhập – chi phí trả lời “kỳ này có lãi không?”. Bảng tài sản – nợ trả lời “lúc này mình thực sự có bao nhiêu sau khi trừ nợ?”. Không lấy câu trả lời của bảng này thay cho bảng kia.",
      },
    ],
  },
  {
    id: "quy-tac",
    title: "6. Quy tắc thực hành trong 5 bước",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Ghi ngày đến hạn thật của từng khoản, không dồn hết vào cuối tháng.",
          "Tìm số dư thấp nhất và ngày xảy ra. So với 0 để biết có thiếu hụt tạm thời không.",
          "Nếu có lúc âm, hãy xử lý trước ngày đầu tiên bị âm (với An là ngày 4, đừng đợi tới đáy ngày 10): dời khoản chi không gấp, xin nhận tiền sớm hơn hoặc chuẩn bị đúng phần đệm còn thiếu (An cần 4,4 triệu).",
          "Xem tỷ lệ 50/30/20 như mốc tham chiếu, không phải luật. Ưu tiên chi thiết yếu và trả nợ; nếu chi mong muốn vượt 30% thu nhập, hãy cắt khoản ít quan trọng trước.",
          "Giữ quỹ khẩn cấp khoảng 3–6 tháng chi thiết yếu (người thu nhập thất thường có thể cần nhiều hơn) và thử kịch bản thu giảm hoặc chi tăng trước khi nhận thêm khoản trả cố định.",
        ],
      },
    ],
  },
  {
    id: "gioi-han",
    title: "7. Công cụ này làm gì và không làm gì",
    blocks: [
      {
        kind: "p",
        text: "Sổ dùng đơn vị triệu đồng và lưu ngay trong trình duyệt của bạn (localStorage); dữ liệu không được gửi lên máy chủ. Đổi trình duyệt, dùng chế độ riêng tư hoặc xóa dữ liệu trang có thể làm mất sổ, hãy xuất CSV nếu cần giữ bản sao. Nếu muốn dùng đơn vị khác, hãy quy mọi số tiền về cùng một đơn vị trước khi nhập.",
      },
      {
        kind: "p",
        text: "Công cụ bỏ qua thuế, lãi thẻ tín dụng, lạm phát và thay đổi lãi suất; số liệu mẫu là giả định. Đây là bảng tính giáo dục để rèn cách nhìn dòng tiền, không phải lời khuyên đầu tư, tín dụng hay pháp lý cá nhân.",
      },
    ],
  },
];

const EN: GuideSection[] = [
  {
    id: "dinh-nghia",
    title: "1. Definition: what does cash flow record?",
    blocks: [
      {
        kind: "p",
        text: "Cash flow is the money that actually comes in and goes out over a period, recorded on the day it happens. Total in minus total out is the net cash flow. The closing balance needs only the opening balance and the two totals; to know whether money is ever short, we must look at the balance after each item.",
      },
      {
        kind: "formula",
        lines: [
          "Closing balance = Opening balance + Total in − Total out",
          "Balance after item k = Opening balance + inflows − outflows of the first k items",
        ],
        note: "The same totals give the same closing balance. The order of receipts and payments decides the balances in between.",
      },
      {
        kind: "p",
        text: "A useful cash-flow ledger therefore answers two different questions: (1) how much is left for the period? and (2) what is the lowest balance in the period, and on which day does it occur?",
      },
    ],
  },
  {
    id: "vi-sao",
    title: "2. The argument: why timing matters",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Premise 1 — Dues have deadlines: bills, rent, school fees and loan payments must be paid on time. Money arriving on the 25th cannot pay a bill due on the 5th unless there is a buffer or a credit line.",
          "Premise 2 — A period total does not determine the interim balance: swapping one receipt and one payment leaves the closing total unchanged but changes the balance in between. Addition is commutative; a due date is not.",
          "Premise 3 — Short-term shortfalls cost real money (a practical assumption, not a theorem): when cash is about to run out you usually borrow at a high rate, pay a late fee or sell something in a hurry. Those costs reduce net worth even though salary arrives later.",
        ],
      },
      {
        kind: "p",
        text: "Conclusion: a sound cash plan needs two conditions. (a) Long run: income is not below spending, or the fund slowly drains. (b) Short run: the balance is non-negative after every item. Neither implies the other: a month with a surplus can still dip below zero halfway (a holds, b fails); with a large fund, a month that spends more than it earns stays positive (b holds, a fails), but repeating it drains the fund.",
      },
      {
        kind: "p",
        text: "In short: “income above spending” does not guarantee you can pay on time, and “not negative this month” does not guarantee the months after. You need both.",
      },
    ],
  },
  {
    id: "chung-minh",
    title: "3. The proof, step by step",
    blocks: [
      {
        kind: "p",
        text: "Assumptions: (A1) every payment is made from money in hand, on its due date; (A2) no borrowing and no overdraft; (A3) every amount and date is known in advance. Let B₀ ≥ 0 be the money at the start, I the total in, O the total out and B(k) the balance after item k. Definition: a schedule “pays on time” when B(k) ≥ 0 for every k.",
      },
      {
        kind: "formula",
        lines: [
          "Theorem 1 — Totals alone cannot decide",
          "O ≤ B₀: every schedule pays on time.",
          "O > B₀ + I: no schedule does.",
          "B₀ < O ≤ B₀ + I: some schedules do, some do not.",
        ],
      },
      {
        kind: "p",
        text: "Proof. First case: no balance can fall below B₀ − O ≥ 0. Second case: the closing balance B₀ + I − O is already negative. Third case: put every receipt first and the balance rises to B₀ + I, then falls to B₀ + I − O ≥ 0, never negative; put every payment first and you are left with B₀ − O < 0 once they are paid. The same three numbers B₀, I, O give opposite outcomes, so no rule using only those numbers can answer. You need the timing, which is exactly cash-flow information. ∎",
      },
      {
        kind: "formula",
        lines: [
          "Theorem 2 — The smallest buffer you need",
          "x = max(0, −m), where m is the lowest balance of the period (B₀ included)",
        ],
      },
      {
        kind: "p",
        text: "Proof. Adding x at the start raises every balance by x. You pay on time when B(k) + x ≥ 0 for every k (k = 0 included), that is x ≥ −m. With x ≥ 0, the smallest choice is max(0, −m). ∎ For An in section 4, m = −4.4, so exactly 4.4 million is needed; 4.3 million still falls short.",
      },
      {
        kind: "formula",
        lines: [
          "Theorem 3 — The long run: every month repeats exactly, net flow n = I − O",
          "Paid on time forever ⇔ the first month is never negative and n ≥ 0.",
        ],
      },
      {
        kind: "p",
        text: "Proof. A balance in month k equals the balance at the same moment of month 1 plus (k − 1)·n. So if month 1 is never negative and n ≥ 0, no month is. Conversely, if month 1 goes negative a payment is already late; and if n < 0, the balance at the end of month k is B₀ + k·n, which is negative once k > B₀/(−n). ∎",
      },
      {
        kind: "formula",
        lines: [
          "Theorem 4 — Earlier money is worth more (a risk-free deposit earns r > 0 per period)",
          "Receiving A today beats receiving A one period later, for every A > 0.",
        ],
      },
      {
        kind: "p",
        text: "Proof. Take A today and deposit it: after one period you hold A(1 + r) > A. ∎ With a hypothetical 5% a year, 20 million today becomes 21 million in a year, while 20 million received in a year is worth only about 19.05 million today. That is why finance does not simply add amounts from different dates but converts them into a present value, PV = C₀ + C₁/(1 + r) + C₂/(1 + r)² + …, where C₀, C₁, C₂ arrive today, after one period and after two. This is the basis of discounted cash-flow valuation of projects and companies.",
      },
      {
        kind: "p",
        text: "What has been shown: cash flow, both its timing and its net amount, decides whether dues are met, how big a buffer is needed and whether a plan lasts; timing also changes what money is worth. It does not show that cash flow matters more than profit or net worth: the three measures answer different questions (see section 5).",
      },
    ],
  },
  {
    id: "vi-du",
    title: "4. Everyday example: a month that ends +5.1 million still dips to −4.4 million",
    blocks: [
      {
        kind: "p",
        text: "An starts the month with 8 million VND. Their 20 million salary arrives on day 12 and 3 million of side income arrives on day 25. Total inflows are 23 million; total outflows are 17.9 million; the month closes at 13.1 million, a surplus of 5.1 million (about 22.2% of income). Looking only at the closing number, everything seems fine.",
      },
      {
        kind: "table",
        caption: "An's balance until payday (million VND)",
        headers: ["Day", "Item", "Balance after"],
        rows: [
          ["1", "Rent −6.0", "2.0"],
          ["4", "Groceries −2.5", "−0.5"],
          ["5", "Electricity and water −1.2", "−1.7"],
          ["8", "Loan repayment −2.0", "−3.7"],
          ["10", "Phone and internet −0.7", "−4.4"],
          ["12", "Monthly salary +20.0", "15.6"],
        ],
      },
      {
        kind: "p",
        text: "From day 4 until the salary lands on day 12, An's balance is negative. The trough is −4.4 million on day 10. Without something to cover it, An must postpone, pay late or borrow from day 4 on. A single hypothetical 0.2 million late fee turns the 5.1 million surplus into 4.9 million, before any interest if the debt lingers or any damage to their credit record. With a 4.4 million buffer already in place, or a payday at the very start of the month, the same income and spending would cause no strain.",
      },
      {
        kind: "p",
        text: "Another example: two people both earn 15 million, both owe 5 million rent on day 3 and both start the month with nothing. The one paid on day 5 has to find 5 million for two days; the one paid on day 1 still has 10 million after rent. Same income, same expense, different calendar, very different risk.",
      },
      {
        kind: "p",
        text: "A business example (hypothetical numbers): a tailor shop takes a 30 million order, must pay 12 million for fabric and 8 million in wages now, and is paid by the customer after 45 days. On paper the order earns 10 million, yet for those 45 days the shop has spent 20 million and received nothing. Without 20 million in hand or a deposit, a profitable order can leave the shop unable to pay wages.",
      },
    ],
  },
  {
    id: "phan-vi-du",
    title: "5. Counterexamples and limits of the conclusion",
    blocks: [
      {
        kind: "list",
        items: [
          "High income does not guarantee good cash flow: someone earning 100 million whose debt and rent fall due before payday, with no buffer, can still have a negative interim balance.",
          "Cash inflow is not the same as income: borrowing 100 million creates an inflow and a repayment obligation; selling a car creates an inflow by swapping one asset for cash. Positive cash flow does not by itself raise net worth.",
          "Negative net cash flow is not always bad: planned spending on education or essential equipment can make a period spend more than it receives, as long as dues are still met (from savings or a carefully planned loan). What hurts is an unplanned shortfall with no cover.",
          "A forecast is not a prophecy: the tool repeats this month's schedule; real life has bonuses, inflation, illness and job loss. A bad scenario tests resilience rather than predicting a probability.",
        ],
      },
      {
        kind: "p",
        text: "Three questions therefore need three different statements. The cash-flow ledger answers “does the money arrive on time?”. The income statement answers “did this period make a profit?”. The balance sheet answers “what do I really own right now after subtracting debts?”. One cannot replace another.",
      },
    ],
  },
  {
    id: "quy-tac",
    title: "6. A five-step practical rule",
    blocks: [
      {
        kind: "list",
        ordered: true,
        items: [
          "Record the actual due date of each item instead of bunching everything at month-end.",
          "Find the lowest balance and the day it occurs. Compare it with zero to see whether there is a temporary shortfall.",
          "If the balance ever goes negative, act before the first negative day (day 4 for An, not the day-10 trough): delay non-urgent spending, ask to be paid earlier or prepare the exact missing buffer (An needs 4.4 million).",
          "Treat 50/30/20 as a benchmark, not a law. Cover essentials and required debt first; if wants exceed 30% of income, trim the least important items first.",
          "Hold an emergency fund of roughly 3–6 months of essential spending (irregular earners may need more), and stress-test a drop in income or a rise in costs before taking on a new fixed payment.",
        ],
      },
    ],
  },
  {
    id: "gioi-han",
    title: "7. What this tool does and does not do",
    blocks: [
      {
        kind: "p",
        text: "The ledger uses million VND and saves in your browser (localStorage); nothing is sent to a server. Changing browser, using private mode or clearing site data can remove the ledger, so export a CSV if you want a copy. To use another currency, convert every amount to one unit before entering it.",
      },
      {
        kind: "p",
        text: "The tool ignores taxes, credit-card interest, inflation and changing interest rates; the sample numbers are hypothetical. It is an educational worksheet for reading cash flow, not personal investment, credit or legal advice.",
      },
    ],
  },
];

export function guideSections(lang: FinanceLang): GuideSection[] {
  return lang === "vi" ? VI : EN;
}
