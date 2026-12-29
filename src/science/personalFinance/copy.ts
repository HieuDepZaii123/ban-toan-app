export type Pair = readonly [vi: string, en: string];

export const knowledge: { title: Pair; body: Pair }[] = [
  { title: ["Bắt đầu từ dòng tiền", "Start with cash flow"], body: [
    "Thu nhập ròng − chi thiết yếu − chi mong muốn − trả nợ = phần tiết kiệm. Ghi đủ một tháng trước khi đặt mục tiêu. Số âm nghĩa là đang vay tương lai để chi hiện tại.",
    "Net income − essentials − wants − debt payments = saving. Record a full month before setting goals. A negative result means borrowing from the future to spend today."] },
  { title: ["Quy tắc 50/30/20 chỉ là mốc tham chiếu", "50/30/20 is only a benchmark"], body: [
    "Khoảng 50% thu nhập cho nhu cầu thiết yếu (gồm trả nợ bắt buộc), 30% cho mong muốn, 20% cho tiết kiệm và đầu tư. Chi phí sống đắt hoặc thu nhập thấp có thể làm tỷ lệ này khó đạt; hãy điều chỉnh theo hoàn cảnh thay vì coi là luật.",
    "Roughly 50% of income for essentials (including required debt payments), 30% for wants and 20% for saving and investing. High living costs or low income can make this hard; adapt it instead of treating it as a law."] },
  { title: ["Quỹ khẩn cấp trước khi đầu tư", "Emergency fund before investing"], body: [
    "Số tháng quỹ đủ = quỹ ÷ chi thiết yếu mỗi tháng. Nhiều hướng dẫn gợi ý 3–6 tháng; người thu nhập bấp bênh có thể cần nhiều hơn. Giữ ở nơi dễ rút, ít biến động.",
    "Months covered = fund ÷ monthly essentials. Many guides suggest 3–6 months; people with irregular income may need more. Keep it accessible and low-volatility."] },
  { title: ["Trả nợ hay đầu tư?", "Pay debt or invest?"], body: [
    "Trả nợ trước hạn tiết kiệm lãi chắc chắn bằng lãi suất vay; đầu tư chỉ có lợi suất kỳ vọng và có rủi ro. Nợ lãi cao (thẻ tín dụng, vay tiêu dùng) thường nên xử lý trước. Với nợ lãi thấp, hãy so sánh với lợi suất kỳ vọng sau thuế, phí, rủi ro và phí phạt trả trước.",
    "Prepaying debt saves interest at the loan rate with certainty; investing offers only an expected return with risk. High-rate debt (cards, consumer loans) usually comes first. For low-rate debt, compare with the expected return after tax, fees, risk and any prepayment penalty."] },
  { title: ["Lợi suất thực", "Real return"], body: [
    "Lợi suất thực = (1 + danh nghĩa) ÷ (1 + lạm phát) − 1, không phải phép trừ đơn giản. Lãi 6% khi lạm phát 4% cho khoảng 1,92% thực, không phải 2%.",
    "Real return = (1 + nominal) ÷ (1 + inflation) − 1, not a plain subtraction. A 6% gain with 4% inflation is about 1.92% real, not 2%."] },
  { title: ["Chi phí cơ hội", "Opportunity cost"], body: [
    "Mỗi đồng chi vào một thứ là đồng không dùng cho thứ khác. Khoản nhỏ lặp lại đều đặn có thể lớn khi cộng dồn, nhưng phép tính phụ thuộc lợi suất giả định; đó là kịch bản, không phải lời hứa.",
    "Each unit spent on one thing is unavailable for another. Small recurring costs can add up, but the figure depends on an assumed return; it is a scenario, not a promise."] },
  { title: ["Các bước ra quyết định", "A decision routine"], body: [
    "1) Nêu mục tiêu và hạn chót. 2) Liệt kê lựa chọn, gồm cả không làm gì. 3) Ước tính dòng tiền và chi phí ẩn. 4) Thử kịch bản xấu (mất thu nhập, lãi tăng). 5) Chọn phương án vẫn chịu được khi kịch bản xấu xảy ra. 6) Đặt ngày xem lại.",
    "1) State the goal and deadline. 2) List options, including doing nothing. 3) Estimate cash flows and hidden costs. 4) Test a bad scenario (income loss, higher rates). 5) Pick the option you can survive if it happens. 6) Set a review date."] },
  { title: ["Giới hạn", "Limits"], body: [
    "Công cụ dưới đây bỏ qua thuế, phí và thay đổi lãi suất; số liệu mặc định là ví dụ giả định, không phải lời khuyên tài chính cá nhân.",
    "The tools below ignore taxes, fees and changing rates; default numbers are hypothetical examples, not personal financial advice."] },
];

export const moreKnowledge: { title: Pair; body: Pair }[] = [
  { title: ["Lãi đơn và lãi kép", "Simple versus compound interest"], body: [
    "Lãi đơn chỉ tính trên vốn gốc; lãi kép tính cả trên lãi đã nhập vốn. Với 100 và 10%/năm trong 3 năm: lãi đơn cho 130, lãi kép cho 133,1. Chênh lệch nhỏ lúc đầu, lớn dần theo thời gian.",
    "Simple interest accrues on principal only; compound interest also accrues on interest already added. With 100 at 10% a year for 3 years: simple gives 130, compound gives 133.1. The gap is small at first and widens with time."] },
  { title: ["Quy tắc 72", "The rule of 72"], body: [
    "Số năm để tiền gấp đôi xấp xỉ 72 ÷ lãi suất (%/năm). Ở 6% là khoảng 12 năm; công thức chính xác ln 2 ÷ ln(1,06) ≈ 11,9 năm. Đây là ước lượng nhanh, chỉ tin được với lãi suất vừa phải và lãi tái đầu tư đều.",
    "Years to double are roughly 72 ÷ the rate (% a year). At 6% that is about 12 years; the exact figure ln 2 ÷ ln(1.06) ≈ 11.9 years. It is a quick estimate, reliable only for moderate rates with interest reinvested."] },
  { title: ["Lãi danh nghĩa (APR) và lãi hiệu dụng (EAR)", "Nominal (APR) versus effective (EAR) rate"], body: [
    "Lãi 24%/năm tính gộp theo tháng nghĩa là 2% mỗi tháng. Lãi hiệu dụng = (1 + 24%/12)^12 − 1 ≈ 26,82%/năm. Khi so hai khoản vay, hãy so cùng một loại lãi suất và hỏi cả phí đi kèm.",
    "A 24% a year rate compounded monthly means 2% each month. Effective rate = (1 + 24%/12)^12 − 1 ≈ 26.82% a year. When comparing two loans, compare the same kind of rate and ask about attached fees."] },
  { title: ["Phí nhỏ, tác động lớn", "Small fees, large effect"], body: [
    "Giả sử lợi suất 6%/năm trong 30 năm. Nếu phí 1%/năm làm còn 5%, giá trị cuối chỉ bằng khoảng 75% so với không phí (1,05³⁰ ÷ 1,06³⁰ ≈ 0,753). Đây là phép tính giả định; phí thực tế và lợi suất thay đổi theo sản phẩm.",
    "Assume a 6% a year return for 30 years. If a 1% a year fee cuts it to 5%, the final value is only about 75% of the no-fee value (1.05³⁰ ÷ 1.06³⁰ ≈ 0.753). This is a hypothetical calculation; real fees and returns vary by product."] },
  { title: ["Đa dạng hóa", "Diversification"], body: [
    "Dàn tiền qua nhiều tài sản ít liên quan giúp giảm rủi ro riêng của từng tài sản (một công ty phá sản), nhưng không loại bỏ rủi ro chung của thị trường. Đa dạng hóa không bảo đảm có lãi hay tránh được lỗ.",
    "Spreading money across assets that are not closely related reduces risk specific to one asset (one company failing) but not market-wide risk. Diversification guarantees neither a gain nor protection from loss."] },
  { title: ["Bảo hiểm và rủi ro lớn", "Insurance and large risks"], body: [
    "Bảo hiểm trả một khoản phí nhỏ, đều đặn để tránh một tổn thất lớn, hiếm gặp có thể phá vỡ cả kế hoạch tài chính. Nó không nhằm sinh lời. Hãy đọc kỹ phạm vi chi trả, mức miễn thường (phần bạn tự chịu) và các loại trừ.",
    "Insurance trades a small, regular premium for protection against a large, rare loss that could wreck a financial plan. It is not meant to earn a return. Read the coverage, the deductible (the part you pay yourself) and the exclusions."] },
  { title: ["Tỷ lệ nợ trên thu nhập (DTI)", "Debt-to-income ratio (DTI)"], body: [
    "DTI = tổng tiền trả nợ hằng tháng ÷ thu nhập gộp hằng tháng. Ví dụ trả nợ 9 triệu trên thu nhập 30 triệu là 30%. Ngưỡng mà ngân hàng chấp nhận khác nhau theo nơi và loại vay, nên hãy hỏi trực tiếp thay vì dựa vào một con số chung.",
    "DTI = total monthly debt payments ÷ gross monthly income. For example 9 million of payments on 30 million of income is 30%. Lender thresholds differ by place and loan type, so ask directly instead of relying on one universal number."] },
  { title: ["Thiên kiến khi chi tiêu", "Behavioural traps"], body: [
    "Chi phí chìm (tiền đã mất không lấy lại được) không nên quyết định lựa chọn kế tiếp. Ngoài ra, chi bằng thẻ hay trả góp thường khiến ta thấy giá nhẹ hơn thật. Hãy quy mọi khoản về tổng số tiền phải trả và tính cả chi phí cơ hội.",
    "Sunk costs (money already spent and unrecoverable) should not drive the next choice. Paying by card or in instalments also makes prices feel lighter than they are. Convert every offer to the total you will pay and include opportunity cost."] },
];
