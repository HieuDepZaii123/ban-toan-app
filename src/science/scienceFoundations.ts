export type ScienceFoundation = {
  title: string;
  introduction: string;
  concepts: { title: string; description: string }[];
};

export const scienceFoundations: Record<"vat-ly" | "hoa" | "sinh-hoc" | "kinh-te" | "tai-chinh" | "ke-toan" | "thong-ke" | "du-lieu", Record<"vi" | "en", ScienceFoundation>> = {
  "tai-chinh": {
    vi: {
      title: "Giá so với giá trị tham chiếu và hiệu quả đầu tư",
      introduction: "Trước khi nói giá cao hay thấp, hãy xác định mốc so sánh. Các ví dụ dưới đây dùng số liệu giả định.",
      concepts: [
        { title: "Premium và discount", description: "Gọi P là giá thị trường và B > 0 là giá tham chiếu cùng đơn vị, cùng thời điểm. Chênh lệch tương đối là (P − B)/B. Dương là premium (giá cao hơn mốc), âm là discount (giá thấp hơn mốc), bằng 0 là ngang giá. Mẫu số là B." },
        { title: "Chọn đúng mốc", description: "Trái phiếu mệnh giá 100 có giá niêm yết 103 thì cao hơn mệnh giá 3%. Với quỹ ETF, so giá một chứng chỉ với giá trị tài sản ròng (NAV) trên mỗi chứng chỉ. Giá 48 so với NAV 50 là discount 4%. Chênh lệch này không bảo đảm giá sẽ quay về NAV. Phần bù rủi ro (risk premium) lại so sánh lợi suất." },
        { title: "Alpha của Jensen (α)", description: "Theo mô hình CAPM, lợi suất tham chiếu là Rf + β(Rm − Rf). Rf là lãi suất phi rủi ro, Rm là lợi suất thị trường, β đo độ nhạy với thị trường. Lấy lợi suất danh mục trừ mốc này để tính alpha cho kỳ đang xét. Dùng cùng kỳ và cùng đồng tiền." },
        { title: "Lãi mà alpha vẫn âm", description: "Nếu Rf = 2%, Rm = 8% và β = 1,5 thì mốc là 11%. Danh mục lãi 10% vẫn kém mốc 1 điểm phần trăm. Alpha bằng 0 nghĩa là vừa bằng mốc. Alpha dương một kỳ chưa chứng minh kỹ năng, kết quả phụ thuộc mô hình và cách tính phí." },
        { title: "Vật lý trong biến động giá", description: "Chuyển động Brown cho mô hình độ lệch chuẩn của log return tỷ lệ với căn bậc hai thời gian. Phân rã alpha cho hàm mũ suy giảm theo chu kỳ bán rã. Entropy Shannon đo mức bất định của phân phối kết quả và khác entropy nhiệt động lực học. Đây là các công cụ toán học mượn từ vật lý và lý thuyết thông tin, không phải định luật chi phối giá; phần Vật lý của biến động giá phân tích chi tiết." },
      ],
    },
    en: {
      title: "Price versus reference value and investment performance",
      introduction: "First identify the benchmark. All examples below use hypothetical data.",
      concepts: [
        { title: "Premium and discount", description: "Let P be the market price and B > 0 the reference value in the same units at the same time. The relative gap is (P − B)/B. A positive gap is a premium, a negative gap a discount, and zero means the price matches the reference." },
        { title: "Choosing the reference", description: "A bond quoted at 103 per 100 of face value trades at a 3% premium. For an ETF, compare price with net asset value (NAV) per share. A price of 48 versus NAV of 50 means a 4% discount. Convergence is not guaranteed. A risk premium compares returns instead." },
        { title: "Jensen’s alpha (α)", description: "Under CAPM the benchmark return is Rf + β(Rm − Rf). Rf is the risk-free rate, Rm the market return and β the portfolio’s sensitivity to the market. Subtract this benchmark from the portfolio return for the period. Use the same period and currency." },
        { title: "Positive return, negative alpha", description: "With Rf = 2%, Rm = 8% and β = 1.5, the benchmark is 11%. A 10% return trails it by one percentage point. Zero alpha means matching the benchmark. One positive period cannot establish skill. Model choice and fees matter." },
        { title: "Physics in price movements", description: "Brownian motion gives a model in which the standard deviation of log returns scales with the square root of time. Alpha decay gives an exponential decline with a half-life. Shannon entropy measures uncertainty in an outcome distribution and differs from thermodynamic entropy. These are mathematical tools borrowed from physics and information theory, not laws governing prices; the Physics of price movements section explains each one." },
      ],
    },
  },
  "ke-toan": {
    vi: {
      title: "Phương trình kế toán và ghi sổ kép",
      introduction: "Một cửa hàng có 100 triệu đồng tiền mặt, trong đó 40 triệu đi vay và 60 triệu do chủ góp. Cùng một khoản tiền được nhìn từ hai phía.",
      concepts: [
        { title: "Tài sản = Nợ phải trả + Vốn chủ sở hữu", description: "Tài sản là nguồn lực doanh nghiệp kiểm soát. Nợ phải trả là nghĩa vụ hiện tại. Vốn chủ sở hữu là phần còn lại sau khi trừ nợ. Ban đầu 100 = 40 + 60, đơn vị triệu đồng. Tiền vay làm tăng cả tiền và nghĩa vụ trả nợ, nên không tạo doanh thu." },
        { title: "Nợ (Debit, Dr) và Có (Credit, Cr)", description: "Nợ là bên trái tài khoản chữ T, Có là bên phải. Tài sản và chi phí thường tăng bên Nợ. Nợ phải trả, vốn chủ sở hữu và doanh thu thường tăng bên Có. Giảm thì ghi bên ngược lại. Chi phí làm giảm lợi nhuận và qua đó giảm vốn chủ. Chữ Nợ trong bút toán chỉ bên ghi sổ, khác với khoản nợ phải trả." },
        { title: "Mua chịu rồi trả một phần", description: "Mua chịu hàng 20 triệu, ghi Nợ Hàng tồn kho 20 và Có Phải trả người bán 20. Khi đó 120 = 60 + 60. Trả người bán 5 triệu, ghi Nợ Phải trả người bán 5 và Có Tiền 5. Còn 115 = 55 + 60. Trả nợ gốc không làm phát sinh chi phí." },
        { title: "Kiểm tra bút toán", description: "Mỗi nghiệp vụ tác động ít nhất hai tài khoản và tổng Nợ phải bằng tổng Có. Nếu trả ngay 3 triệu tiền điện đã dùng trong tháng, ghi Nợ Chi phí điện 3 và Có Tiền 3. Còn 112 = 55 + 57. Ghi nhầm chi phí điện thành hàng tồn kho vẫn cân sổ nhưng làm sai lợi nhuận." },
      ],
    },
    en: {
      title: "The accounting equation and double entry",
      introduction: "A shop holds 100 million VND in cash, financed by a loan of 40 million and an owner contribution of 60 million. These are two views of the same resources.",
      concepts: [
        { title: "Assets = Liabilities + Equity", description: "Assets are resources the business controls. Liabilities are present obligations. Equity is the residual after deducting liabilities. Initially 100 = 40 + 60 in millions of VND. Borrowing raises cash and liabilities equally, generating no revenue." },
        { title: "Debit (Dr) and credit (Cr)", description: "Debit is the left side of a T-account and credit the right. Assets and expenses usually increase with debits. Liabilities, equity and revenue usually increase with credits. Reverse the entry for decreases. Expenses reduce profit and thus equity. A debit does not necessarily mean a debt." },
        { title: "Buying on account and settling part of the bill", description: "Buy 20 million of inventory on account. Debit Inventory 20 and credit Accounts Payable 20, giving 120 = 60 + 60. Pay the supplier 5. Debit Accounts Payable 5 and credit Cash 5, leaving 115 = 55 + 60. Repaying principal creates no expense." },
        { title: "Checking an entry", description: "Every transaction affects at least two accounts and total debits must equal total credits. Pay 3 million for this month’s electricity. Debit Utilities Expense 3 and credit Cash 3, leaving 112 = 55 + 57. Debiting Inventory by mistake would still balance but overstate profit." },
      ],
    },
  },
  "thong-ke": {
    vi: {
      title: "Đọc z-score và mức ý nghĩa α",
      introduction: "Z-score mô tả vị trí của một giá trị. Alpha trong kiểm định là ngưỡng rủi ro chọn trước khi xem kết quả.",
      concepts: [
        { title: "Điểm chuẩn hóa z-score", description: "Với trung bình μ và độ lệch chuẩn σ > 0 của nhóm tham chiếu, z = (x − μ)/σ. Dấu cho biết phía trên hay dưới trung bình. |z| cho biết khoảng cách tính bằng độ lệch chuẩn. Nếu σ = 0 thì không xác định được z." },
        { title: "Từ lợi suất đến z", description: "Nếu lợi suất tháng trung bình 1% và độ lệch chuẩn 2 điểm phần trăm, tháng đạt −3% có z = −2. Tháng đó thấp hơn trung bình hai độ lệch chuẩn. Chuẩn hóa không đòi hỏi phân phối chuẩn và không tự cho biết xác suất hay tín hiệu mua bán." },
        { title: "Mức ý nghĩa alpha (α)", description: "Giả thuyết gốc H₀ là phát biểu đem kiểm định. Chọn α = 5% nghĩa là khi H₀ đúng và các giả định thỏa mãn, quy tắc kiểm định kiểm soát xác suất bác bỏ nhầm H₀ ở mức tối đa 5%. Đây không phải xác suất H₀ đúng hay sai." },
        { title: "So sánh p với α", description: "Giá trị p là xác suất, nếu H₀ đúng, thu được thống kê kiểm định ít nhất cực đoan như đã quan sát theo hướng kiểm định. Với p ≤ α, bác bỏ H₀. Với p > α, chưa đủ bằng chứng bác bỏ. Ví dụ p = 0,03 đạt ngưỡng 5% nhưng chưa đạt ngưỡng 1%. Khi kiểm định alpha tài chính bằng 0, mức ý nghĩa và alpha tài chính là hai đại lượng khác nhau." },
      ],
    },
    en: {
      title: "Interpreting z-scores and significance level α",
      introduction: "A z-score locates a value. In hypothesis testing, alpha sets an error threshold before examining results.",
      concepts: [
        { title: "Standard score (z-score)", description: "For a reference group with mean μ and standard deviation σ > 0, z = (x − μ)/σ. The sign indicates above or below the mean. |z| measures distance in standard deviations. If σ = 0, z is undefined." },
        { title: "From return to z", description: "With mean monthly return 1% and standard deviation 2 percentage points, a −3% month has z = −2, two standard deviations below average. Standardizing requires no normality assumption and by itself gives neither a probability nor a trading signal." },
        { title: "Significance level alpha (α)", description: "The null hypothesis H₀ is the claim being tested. Choosing α = 5% limits the probability of falsely rejecting a true H₀ to at most 5% under the test assumptions. It does not give the probability that H₀ is true or false." },
        { title: "Comparing p with α", description: "Under H₀, the p-value is the probability of a test statistic at least as extreme as observed in the direction(s) tested. Reject H₀ if p ≤ α. Otherwise evidence is insufficient to reject it. A p-value of 0.03 meets a 5% threshold but not 1%. When testing whether financial alpha equals zero, the significance level and financial alpha are distinct." },
      ],
    },
  },
  "du-lieu": {
    vi: {
      title: "Kiến thức đại cương về Phân tích dữ liệu",
      introduction: "Phân tích dữ liệu biến bảng số thô thành kết luận có căn cứ bằng cách kiểm tra đơn vị quan sát, chất lượng dữ liệu và giả định của từng thước đo. Các ví dụ dưới đây dùng số liệu minh họa.",
      concepts: [
        { title: "Đơn vị quan sát và làm sạch dữ liệu", description: "Xác định một dòng đại diện cho gì (như một mã đơn). Chuẩn hóa đơn vị, tách bản sao giống hệt khỏi xung đột cùng mã khác giá trị, phân biệt số 0 đã xác nhận với ô trống (thiếu) và ghi rõ độ phủ |V|/|U|." },
        { title: "Trung tâm và độ phân tán", description: "Trung bình cộng x̄ nhạy với điểm lệch xa; trung vị ít bị kéo hơn. Độ lệch chuẩn đo mức phân tán theo đúng đơn vị dữ liệu; phân biệt phương sai quần thể (chia n) với phương sai mẫu hiệu chỉnh (chia n − 1 khi n ≥ 2)." },
        { title: "Ngoại lệ và khoảng tứ phân vị (IQR)", description: "Sắp tăng dãy số và tách hai nửa (bỏ số giữa nếu n lẻ, với n ≥ 4) để tính Q₁, Q₃ và IQR = Q₃ − Q₁. Quy ước hàng rào [Q₁ − 1,5·IQR, Q₃ + 1,5·IQR] giúp gắn cờ điểm lạ để điều tra chứ không tự động xóa dữ liệu thật." },
        { title: "Gộp tỉ lệ và nối bảng SQL", description: "Khi gộp các nhóm rời nhau, dùng tỉ lệ gộp ∑kᵢ/∑nᵢ thay vì trung bình cộng phần trăm các nhóm. Khi nối bảng 1–nhiều, gom bảng con theo khóa trước rồi mới LEFT JOIN để tránh nhân đôi tổng tiền và mất bản ghi chưa khớp." },
        { title: "Phân tầng và hồi quy với phần dư", description: "Nghịch lý Simpson xảy ra khi cơ cấu nhóm khác nhau làm đảo chiều kết quả gộp; hãy chuẩn hóa theo cùng trọng số nhóm. Với hai biến (x, y), đường bình phương tối thiểu ŷ = a + bx giảm thiểu tổng bình phương phần dư eᵢ = yᵢ − ŷᵢ; luôn kiểm tra biểu đồ phần dư và tránh ngoại suy ngoài miền." },
      ],
    },
    en: {
      title: "Data analysis foundations",
      introduction: "Data analysis turns raw tables into defensible conclusions by checking what each row represents, data quality and metric assumptions. All examples below use illustrative data.",
      concepts: [
        { title: "Observation grain and data cleaning", description: "Define what one row represents (such as one order ID). Standardise units, separate exact duplicates from conflicting records with the same ID, distinguish verified zeros from blanks and report coverage |V|/|U|." },
        { title: "Centre and spread", description: "The mean x̄ responds to extreme values while the median is more resistant. Standard deviation measures spread in the original units; distinguish population variance (dividing by n) from corrected sample variance (dividing by n − 1 for n ≥ 2)." },
        { title: "Outliers and interquartile range (IQR)", description: "Sort values and split into halves (omitting the middle item when n is odd, for n ≥ 4) to obtain Q₁, Q₃ and IQR = Q₃ − Q₁. Tukey fences [Q₁ − 1.5·IQR, Q₃ + 1.5·IQR] flag points for inspection rather than automatic deletion." },
        { title: "Pooled rates and SQL joins", description: "When combining disjoint groups, compute the pooled rate ∑kᵢ/∑nᵢ instead of averaging group percentages. In one-to-many joins, aggregate the child table by key first, then LEFT JOIN to avoid duplicating totals or dropping unmatched rows." },
        { title: "Stratification and regression residuals", description: "Simpson’s paradox occurs when differing group mixes reverse a pooled comparison; standardise using common stratum weights. For paired (x, y), least squares ŷ = a + bx minimises squared residuals eᵢ = yᵢ − ŷᵢ; inspect residual plots and avoid out-of-range extrapolation." },
      ],
    },
  },
  "vat-ly": {
    vi: {
      title: "Kiến thức đại cương về Vật lý",
      introduction: "Vật lý tìm hiểu các quy luật của vật chất, chuyển động, năng lượng và tương tác. Những ý chính dưới đây là nền tảng để đọc các chủ đề sâu hơn, không thay thế chương trình riêng của từng lớp.",
      concepts: [
        { title: "Đại lượng và phép đo", description: "Đại lượng vật lý gắn với một giá trị và đơn vị. Một số đơn vị SI cơ bản thường gặp là mét (m), kilôgam (kg), giây (s) và ampe (A); các đại lượng khác có thể được suy ra từ chúng." },
        { title: "Chuyển động và hệ quy chiếu", description: "Mô tả chuyển động cần chọn vật làm mốc và khoảng thời gian. Quãng đường là độ dài đường đi; độ dời cho biết vị trí cuối thay đổi thế nào so với vị trí đầu. Tốc độ trung bình bằng quãng đường chia thời gian." },
        { title: "Lực và sự thay đổi chuyển động", description: "Lực là một dạng tương tác có thể làm thay đổi chuyển động hoặc gây biến dạng. Trong cơ học cổ điển, với khối lượng không đổi, hợp lực liên hệ với gia tốc theo F = ma; cần phân biệt hợp lực với từng lực riêng lẻ." },
        { title: "Công, năng lượng và công suất", description: "Năng lượng mô tả khả năng gây biến đổi và có thể chuyển từ dạng này sang dạng khác. Trong một hệ cô lập, tổng năng lượng được bảo toàn; công suất cho biết tốc độ truyền hoặc chuyển hóa năng lượng." },
        { title: "Nhiệt độ và truyền nhiệt", description: "Nhiệt độ mô tả trạng thái nhiệt của vật; nhiệt là năng lượng truyền giữa các vật do chênh lệch nhiệt độ. Nhiệt có thể truyền bằng dẫn nhiệt, đối lưu hoặc bức xạ." },
        { title: "Entropy và định luật thứ hai", description: "Entropy là đại lượng trạng thái đo mức phân tán năng lượng. Với quá trình thuận nghịch, độ biến thiên là ΔS = Q/T. Ở mức vi mô, Boltzmann viết S = k_B ln Ω, với Ω là số cách sắp xếp vi mô tương ứng một trạng thái vĩ mô. Trong hệ cô lập, entropy không giảm. Entropy Shannon trong lý thuyết thông tin có dạng toán học tương tự nhưng là độ đo thông tin và bất định, không phải entropy nhiệt động lực học." },
        { title: "Phân rã alpha và chu kỳ bán rã", description: "Hạt nhân không bền có thể phát ra hạt alpha, tức hạt nhân helium-4 gồm hai proton và hai neutron; số khối giảm 4 và số hiệu nguyên tử giảm 2. Với nhiều hạt nhân giống nhau, tốc độ phân rã tỷ lệ với số hạt còn lại nên N(t) = N₀e^(−λt). Chu kỳ bán rã T½ = ln 2 / λ là thời gian để một nửa số hạt phân rã và đặc trưng cho từng loại hạt nhân." },
        { title: "Chuyển động Brown", description: "Hạt nhỏ lơ lửng trong chất lỏng chuyển động dích dắc do va chạm ngẫu nhiên với các phân tử. Độ dời trung bình bằng 0, còn độ dời quân phương tăng tỷ lệ với thời gian: trong một chiều, ⟨x²⟩ = 2Dt. Einstein giải thích hiện tượng này năm 1905 và liên hệ nó với chuyển động của phân tử." },
        { title: "Sóng, ánh sáng và âm thanh", description: "Sóng truyền dao động và năng lượng. Âm thanh là sóng cơ nên cần môi trường truyền; ánh sáng là sóng điện từ nên có thể truyền trong chân không. Tần số cho biết số dao động trong một giây." },
        { title: "Giao thoa sóng", description: "Khi hai sóng kết hợp gặp nhau, độ dời cộng lại. Hiệu đường đi bằng số nguyên lần bước sóng cho cực đại (cùng pha); bằng nửa bước sóng lẻ cho cực tiểu (ngược pha). Với hai khe Young cách nhau d, màn cách L, bước sóng λ và góc nhỏ, khoảng vân là i = λL/d; cần nguồn kết hợp thì vân mới ổn định." },
        { title: "Quang phổ", description: "Quang phổ phân bố cường độ theo bước sóng hoặc tần số. Nguồn nóng đặc cho quang phổ liên tục; khí loãng bị kích thích cho các vạch phát xạ đặc trưng; khí lạnh trước nguồn liên tục để lại các vạch hấp thụ. Mỗi photon có năng lượng E = hf = hc/λ; các vạch hydrogen trong vùng nhìn thấy gồm 656 nm, 486 nm, 434 nm và 410 nm." },
        { title: "Bức xạ nhiệt", description: "Mọi vật có nhiệt độ tuyệt đối lớn hơn 0 K đều phát bức xạ điện từ. Vật đen lý tưởng có bước sóng đỉnh λ_max = b/T với b ≈ 2,898×10⁻³ m·K, và công suất trên mỗi mét vuông M = σT⁴ với σ ≈ 5,670×10⁻⁸ W·m⁻²·K⁻⁴; T tính bằng kelvin. Nhiệt độ càng cao, vật phát càng mạnh và đỉnh phổ càng lệch về sóng ngắn." },
        { title: "Bức xạ điện từ và thang sóng", description: "Ánh sáng, tia hồng ngoại, tử ngoại, tia X và sóng radio đều là bức xạ điện từ lan truyền với tốc độ c ≈ 3,00×10⁸ m/s trong chân không, liên hệ bước sóng và tần số bởi c = λf. Tia cực tím năng lượng cao, tia X và tia gamma có thể ion hóa nguyên tử, gây tổn thương mô nên cần che chắn và liều lượng an toàn; hồng ngoại, vi ba và radio nói chung không ion hóa ở cường độ thông thường." },
        { title: "Điện và từ", description: "Điện tích tạo nên các tương tác điện; dòng điện là sự chuyển dời có hướng của điện tích. Điện áp gắn với năng lượng trên mỗi điện tích, còn điện trở mô tả mức cản dòng điện trong những mô hình mạch thích hợp." },
        { title: "Dòng điện một chiều và xoay chiều", description: "Dòng một chiều (DC) chạy theo một chiều không đổi; dòng xoay chiều (AC) đổi chiều tuần hoàn, như dạng hình sin u(t) = U₀cos(ωt) với f = ω/(2π). Với AC hình sin, U_rms = U₀/√2 và I_rms = I₀/√2; với điện trở thuần R, I_rms = U_rms/R và công suất trung bình P = U_rms²/R. Lưới điện Việt Nam dùng khoảng 220 V hiệu dụng, 50 Hz; cả AC và DC đều nguy hiểm nếu dòng đủ lớn." },
        { title: "Từ trường", description: "Từ trường là trường vectơ tác dụng lực lên nam châm, dòng điện và điện tích chuyển động. Dây thẳng dài mang dòng I tạo từ trường có độ lớn B = μ₀I/(2πr) = 2×10⁻⁷ I/r tại khoảng cách r, với μ₀ ≈ 4π×10⁻⁷ T·m/A; đường sức là các vòng tròn quanh dây, chiều xác định theo quy tắc bàn tay phải. Lực từ lên đoạn dây dài L là F = BIL sinθ. Từ trường Trái Đất ở bề mặt khoảng 25–65 µT." },
        { title: "Cảm ứng điện từ và máy biến áp", description: "Khi từ thông Φ = BA cosθ xuyên qua mạch thay đổi, trong mạch xuất hiện suất điện động cảm ứng ε = −ΔΦ/Δt (định luật Faraday); dấu trừ thể hiện định luật Lenz: dòng cảm ứng chống lại sự thay đổi từ thông. Máy biến áp lý tưởng có U₁/U₂ = N₁/N₂; đây là cơ sở của máy phát điện xoay chiều và truyền tải điện." },
      ],
    },
    en: {
      title: "Physics foundations",
      introduction: "Physics studies the rules of matter, motion, energy and interactions. These ideas provide a starting point for deeper topics; they do not replace the curriculum for a particular grade.",
      concepts: [
        { title: "Physical quantities and measurement", description: "A physical quantity has a value and a unit. Common SI base units include the metre (m), kilogram (kg), second (s) and ampere (A); other quantities can be derived from them." },
        { title: "Motion and reference frames", description: "Describing motion requires a reference object and a time interval. Distance is the length of the path; displacement describes the change from the starting to the ending position. Average speed is distance divided by time." },
        { title: "Forces and changes in motion", description: "A force is an interaction that can change motion or deform an object. In classical mechanics, for constant mass, the net force is related to acceleration by F = ma; the net force is not the same as each individual force." },
        { title: "Work, energy and power", description: "Energy describes the capacity for change and can transfer between forms. In an isolated system, total energy is conserved; power describes how quickly energy is transferred or transformed." },
        { title: "Temperature and heat transfer", description: "Temperature describes a body's thermal state; heat is energy transferred between bodies because of a temperature difference. Heat can transfer by conduction, convection or radiation." },
        { title: "Entropy and the second law", description: "Entropy is a state quantity measuring how energy spreads out. In a reversible process its change is ΔS = Q/T. At the microscopic level Boltzmann wrote S = k_B ln Ω, where Ω is the number of microstates compatible with a macrostate. In an isolated system entropy does not decrease. Shannon entropy in information theory has a similar mathematical form but measures information and uncertainty, not thermodynamic entropy." },
        { title: "Alpha decay and half-life", description: "An unstable nucleus can emit an alpha particle, a helium-4 nucleus of two protons and two neutrons; the mass number falls by 4 and the atomic number by 2. For many identical nuclei, the decay rate is proportional to the number remaining, so N(t) = N₀e^(−λt). The half-life T½ = ln 2 / λ is the time for half the nuclei to decay and is characteristic of the nuclide." },
        { title: "Brownian motion", description: "Small particles suspended in a liquid jitter because molecules strike them at random. Mean displacement is zero, while mean squared displacement grows in proportion to time: in one dimension, ⟨x²⟩ = 2Dt. Einstein explained this in 1905 and connected it to molecular motion." },
        { title: "Waves, light and sound", description: "Waves carry oscillations and energy. Sound is a mechanical wave and needs a medium; light is an electromagnetic wave and can travel through a vacuum. Frequency is the number of oscillations per second." },
        { title: "Wave interference", description: "When two coherent waves meet, their displacements add. A path difference of a whole number of wavelengths gives a maximum (in phase); an odd number of half-wavelengths gives a minimum (out of phase). For Young's two slits separated by d, a screen at distance L, wavelength λ and small angles, the fringe spacing is i = λL/d; coherent sources are needed for steady fringes." },
        { title: "Spectra", description: "A spectrum distributes intensity over wavelength or frequency. A hot, dense source gives a continuous spectrum; a low-density excited gas gives characteristic emission lines; cool gas in front of a continuous source leaves absorption lines. A photon has energy E = hf = hc/λ; visible hydrogen lines include 656 nm, 486 nm, 434 nm and 410 nm." },
        { title: "Thermal radiation", description: "Every object at an absolute temperature above 0 K emits electromagnetic radiation. An ideal blackbody has peak wavelength λ_max = b/T with b ≈ 2.898×10⁻³ m·K, and power per square metre M = σT⁴ with σ ≈ 5.670×10⁻⁸ W·m⁻²·K⁻⁴; T is in kelvin. Hotter objects radiate more strongly and peak at shorter wavelengths." },
        { title: "Electromagnetic radiation and the spectrum", description: "Visible light, infrared, ultraviolet, X-rays and radio waves are all electromagnetic radiation travelling at c ≈ 3.00×10⁸ m/s in vacuum, with c = λf. High-energy ultraviolet, X-rays and gamma rays can ionize atoms and damage tissue, so shielding and safe doses matter; infrared, microwaves and radio waves are generally non-ionizing at ordinary intensities." },
        { title: "Electricity and magnetism", description: "Electric charge gives rise to electrical interactions; current is the directed flow of charge. Voltage relates to energy per unit charge, while resistance describes opposition to current in suitable circuit models." },
        { title: "Direct and alternating current", description: "Direct current (DC) flows in one unchanging direction; alternating current (AC) reverses periodically, as in the sinusoidal form u(t) = U₀cos(ωt) with f = ω/(2π). For sinusoidal AC, U_rms = U₀/√2 and I_rms = I₀/√2; across a pure resistor R, I_rms = U_rms/R and average power P = U_rms²/R. Vietnam's grid uses about 220 V RMS at 50 Hz; both AC and DC are dangerous when the current is large enough." },
        { title: "Magnetic fields", description: "A magnetic field is a vector field that exerts forces on magnets, currents and moving charges. A long straight wire carrying current I produces a field B = μ₀I/(2πr) = 2×10⁻⁷ I/r at distance r, with μ₀ ≈ 4π×10⁻⁷ T·m/A; its field lines are circles around the wire, directed by the right-hand grip rule. The force on a wire segment of length L is F = BIL sinθ. Earth's surface field is about 25–65 µT." },
        { title: "Electromagnetic induction and transformers", description: "When the magnetic flux Φ = BA cosθ through a circuit changes, an induced emf ε = −ΔΦ/Δt appears (Faraday's law); the minus sign expresses Lenz's law: the induced current opposes the change in flux. An ideal transformer satisfies U₁/U₂ = N₁/N₂; this underlies AC generators and power transmission." },
      ],
    },
  },
  "kinh-te": {
    vi: {
      title: "Kiến thức đại cương về Kinh tế học",
      introduction: "Vì sao tiệm bánh có hôm bán hết từ sớm, có hôm lại thừa cả khay? Từ một ổ bánh mì, ta có thể tìm hiểu cách người mua, người bán và cả nền kinh tế vận hành.",
      concepts: [
        { title: "Nền kinh tế và kinh tế học", description: "Nền kinh tế gồm các hoạt động sản xuất, phân phối, trao đổi và tiêu dùng hàng hóa, dịch vụ. Kinh tế học nghiên cứu cách con người và xã hội lựa chọn sử dụng nguồn lực có hạn." },
        { title: "Khan hiếm và chi phí cơ hội", description: "Một lò chỉ nướng được một mẻ mỗi lần. Nếu chọn làm bánh mì, chi phí cơ hội là giá trị của phương án tốt nhất bị bỏ qua, chẳng hạn một mẻ bánh ngọt." },
        { title: "Kinh tế vi mô và vĩ mô", description: "Vi mô xem xét lựa chọn của từng hộ gia đình, doanh nghiệp và thị trường. Vĩ mô nghiên cứu toàn nền kinh tế qua các vấn đề như tăng trưởng, thất nghiệp và lạm phát." },
        { title: "Cầu và cung", description: "Cầu cho biết lượng người mua sẵn lòng và có khả năng mua ở từng mức giá trong một khoảng thời gian. Cung mô tả lượng người bán sẵn lòng và có khả năng bán ở các mức giá ấy." },
        { title: "Giá cân bằng", description: "Ở giá cân bằng, lượng cầu bằng lượng cung. Nếu người mua muốn và có thể mua 70 ổ nhưng các tiệm chỉ chào bán 50 ổ, thị trường thiếu 20 ổ ở giá đó." },
        { title: "Doanh thu, chi phí và lợi nhuận", description: "Với một giá bán, doanh thu bằng giá nhân số ổ bán được. Trừ đi các chi phí trong cùng kỳ sẽ ra lợi nhuận. Bán hết bánh vẫn có thể lỗ nếu chi phí quá cao." },
        { title: "Tổng sản phẩm trong nước (GDP)", description: "GDP đo giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước trong một kỳ. Khi tính theo sản phẩm cuối cùng, không cộng thêm giá trị bột đã nằm trong giá ổ bánh bán cho người tiêu dùng." },
        { title: "Lạm phát và sức mua", description: "Lạm phát là sự tăng của mức giá chung theo thời gian. Riêng bánh mì tăng giá chưa đủ để kết luận có lạm phát. Khi giá cả tăng nhanh hơn thu nhập, cùng khoản thu nhập ấy mua được ít hàng hơn trước." },
      ],
    },
    en: {
      title: "Economics foundations",
      introduction: "Why does a bakery sell out early one day and have a whole tray left the next? Follow a loaf of bread from the oven to the customer to see how an economy works.",
      concepts: [
        { title: "The economy and economics", description: "An economy includes the production, distribution, exchange and consumption of goods and services. Economics studies how people and societies choose to use limited resources." },
        { title: "Scarcity and opportunity cost", description: "An oven takes just one batch at a time. The opportunity cost of baking bread is the value of the best alternative forgone, perhaps a batch of cakes." },
        { title: "Microeconomics and macroeconomics", description: "Microeconomics studies individual households, firms and markets. Macroeconomics looks at the economy as a whole, including growth, unemployment and inflation." },
        { title: "Demand and supply", description: "Demand describes how much buyers are willing and able to buy at each price over a period. Supply describes how much sellers are willing and able to sell at those prices." },
        { title: "Equilibrium price", description: "At equilibrium, quantity demanded equals quantity supplied. If customers want and can afford 70 loaves while bakeries offer 50, the shortage at that price is 20 loaves." },
        { title: "Revenue, costs and profit", description: "At a single price, revenue equals price times loaves sold. Subtract costs for the same period to find profit. Even a bakery that sells out can lose money if costs are too high." },
        { title: "Gross domestic product (GDP)", description: "GDP measures the value of final goods and services produced within a country over a period. When counting final products, the flour in a loaf sold to a consumer is already included in its price." },
        { title: "Inflation and purchasing power", description: "Inflation is a rise in the general price level over time. A rise in bread prices alone cannot establish inflation. When prices rise faster than income, that income buys less than before." },
      ],
    },
  },
  "sinh-hoc": {
    vi: {
      title: "Kiến thức đại cương về Sinh học",
      introduction: "Một cây đậu lớn lên nhờ đâu? Vì sao cây con có thể mang màu hoa khác cây mẹ? Hãy lần theo những câu hỏi ấy từ tế bào đến cả khu vườn.",
      concepts: [
        { title: "Tế bào và các cấp tổ chức", description: "Tế bào là đơn vị cơ bản của sự sống. Ở cây đậu, các tế bào cùng thực hiện một chức năng tạo thành mô. Nhiều loại mô phối hợp trong một cơ quan như lá." },
        { title: "Màng tế bào và sự thẩm thấu", description: "Màng tế bào kiểm soát sự trao đổi chất với môi trường. Khi áp suất hai bên bằng nhau và chất tan không qua được màng, nước có xu hướng đi từ phía loãng sang phía đậm đặc hơn." },
        { title: "Quang hợp và hô hấp tế bào", description: "Trong lục lạp, năng lượng ánh sáng giúp cây tạo đường từ CO₂ và nước, đồng thời giải phóng O₂. Cả ngày lẫn đêm, tế bào cây có thể dùng O₂ để phân giải đường và tạo ATP, nguồn năng lượng trực tiếp cho nhiều hoạt động." },
        { title: "ADN, gen và tính trạng", description: "Gen là đoạn ADN mang thông tin tạo ra một sản phẩm chức năng như ARN hoặc protein. Các phiên bản của cùng một gen gọi là alen. Màu hoa có thể phụ thuộc vào nhiều gen và điều kiện môi trường." },
        { title: "Phân bào và sinh sản", description: "Nguyên phân giúp cây tăng số tế bào khi lớn lên. Ở thực vật có hoa, giảm phân tạo bào tử mang một bộ nhiễm sắc thể. Bào tử phát triển thành thể giao tử, nơi hình thành giao tử. Thụ tinh kết hợp hai giao tử tạo hợp tử." },
        { title: "Điều hòa ở cơ thể", description: "Khi thiếu nước, cây có thể khép khí khổng trên lá. Cách này giảm mất nước nhưng cũng hạn chế CO₂ đi vào lá, khiến quang hợp có thể giảm." },
        { title: "Tiến hóa và chọn lọc tự nhiên", description: "Nếu một đặc điểm di truyền giúp cây để lại nhiều con sống sót hơn trong môi trường khô hạn, đặc điểm ấy có thể phổ biến dần trong quần thể qua nhiều thế hệ." },
        { title: "Hệ sinh thái và đa dạng sinh học", description: "Cây đậu, sâu ăn lá và chim ăn sâu tạo thành một chuỗi thức ăn trong lưới thức ăn của vườn. Sinh vật phân giải đưa chất dinh dưỡng trở lại môi trường. Vật chất tuần hoàn, còn một phần năng lượng tỏa ra dưới dạng nhiệt ở mỗi bậc." },
      ],
    },
    en: {
      title: "Biology foundations",
      introduction: "How does a bean plant grow? Why might its offspring have different flower colours? Follow these questions from a single cell to the whole garden.",
      concepts: [
        { title: "Cells and levels of organisation", description: "The cell is the basic unit of life. In a bean plant, cells working together form tissues. Several tissues cooperate in an organ such as a leaf." },
        { title: "Cell membranes and osmosis", description: "Cell membranes regulate exchange with the environment. At equal pressure, when a membrane lets water through but blocks the solute, water tends to move from the more dilute solution to the more concentrated one." },
        { title: "Photosynthesis and cellular respiration", description: "In chloroplasts, light energy helps plants make sugars from CO₂ and water, releasing O₂. Day and night, plant cells can use O₂ to break down sugars and produce ATP, which powers many cellular processes." },
        { title: "DNA, genes and traits", description: "A gene is a stretch of DNA with instructions for a functional product such as RNA or a protein. Versions of a gene are called alleles. Flower colour can depend on several genes and environmental conditions." },
        { title: "Cell division and reproduction", description: "Mitosis increases cell numbers as a plant grows. In flowering plants, meiosis produces spores with one set of chromosomes. Spores develop into gametophytes that make gametes. Two gametes fuse at fertilisation to form a zygote." },
        { title: "Regulation in organisms", description: "During water shortages, plants can close tiny pores called stomata on their leaves. This reduces water loss but also limits CO₂ uptake, which can slow photosynthesis." },
        { title: "Evolution and natural selection", description: "If an inherited trait helps plants leave more surviving offspring in dry conditions, it may become more common in the population over generations." },
        { title: "Ecosystems and biodiversity", description: "A bean plant, a leaf-eating caterpillar and a bird that eats it form one chain in the garden food web. Decomposers return nutrients to the environment. Matter cycles, while some energy escapes as heat at each level." },
      ],
    },
  },
  hoa: {
    vi: {
      title: "Kiến thức đại cương về Hóa học",
      introduction: "Hóa học nghiên cứu thành phần, cấu tạo, tính chất của chất và cách các chất biến đổi. Các khái niệm sau giúp kết nối công thức, phương trình phản ứng và hiện tượng trong đời sống.",
      concepts: [
        { title: "Nguyên tử, nguyên tố và hợp chất", description: "Nguyên tử gồm hạt nhân và electron. Nguyên tố hóa học được xác định bởi số proton trong hạt nhân; hợp chất chứa từ hai nguyên tố trở lên liên kết theo tỉ lệ xác định." },
        { title: "Bảng tuần hoàn", description: "Bảng tuần hoàn sắp xếp các nguyên tố theo số hiệu nguyên tử. Vị trí của nguyên tố giúp nhận ra một số xu hướng và tính chất chung, nhưng không thay thế việc xét cấu tạo và điều kiện phản ứng cụ thể." },
        { title: "Liên kết hóa học", description: "Liên kết hóa học giúp các nguyên tử hoặc ion tạo nên cấu trúc bền hơn. Liên kết ion thường gắn với sự hút nhau giữa ion trái dấu; liên kết cộng hóa trị gắn với các cặp electron dùng chung." },
        { title: "Phản ứng và bảo toàn nguyên tử", description: "Trong phản ứng hóa học thông thường, nguyên tử được sắp xếp lại để tạo chất mới. Vì số nguyên tử mỗi nguyên tố được bảo toàn, phương trình phản ứng cần được cân bằng; trong hệ kín, khối lượng toàn hệ được bảo toàn." },
        { title: "Mol và lượng chất", description: "Mol là đơn vị lượng chất; một mol chứa hằng số Avogadro các thực thể. Khối lượng mol giúp đổi giữa khối lượng và số mol, còn hệ số trong phương trình cân bằng cho biết tỉ lệ mol tham gia." },
        { title: "Dung dịch và nồng độ", description: "Dung dịch là hỗn hợp đồng nhất gồm chất tan và dung môi. Nồng độ mô tả lượng chất tan so với một lượng dung dịch hoặc dung môi xác định; khi pha loãng bằng dung môi, lượng chất tan được giữ nguyên nếu không có phản ứng hay hao hụt." },
        { title: "Axit, bazơ và pH", description: "Axit và bazơ được định nghĩa theo mô hình đang dùng; trong mô hình Brønsted–Lowry, axit cho proton và bazơ nhận proton. pH biểu thị mức độ axit của dung dịch nước; cách tính gần đúng từ nồng độ thường cần xét điều kiện và loại dung dịch." },
        { title: "An toàn khi học hóa", description: "Chỉ làm thí nghiệm theo hướng dẫn của giáo viên, đọc nhãn hóa chất và dùng bảo hộ phù hợp. Không nếm hóa chất, không tự ý trộn chất chưa biết và báo ngay cho người phụ trách nếu xảy ra sự cố." },
      ],
    },
    en: {
      title: "Chemistry foundations",
      introduction: "Chemistry studies the composition, structure and properties of substances and how they change. These ideas connect formulas and reaction equations with observations in everyday life.",
      concepts: [
        { title: "Atoms, elements and compounds", description: "An atom has a nucleus and electrons. A chemical element is defined by the number of protons in its nucleus; a compound contains two or more elements combined in a definite ratio." },
        { title: "The periodic table", description: "The periodic table arranges elements by atomic number. An element's position helps reveal some trends and shared properties, but does not replace checking its structure and the conditions of a particular reaction." },
        { title: "Chemical bonds", description: "Chemical bonds help atoms or ions form more stable structures. Ionic bonding commonly involves attraction between oppositely charged ions; covalent bonding involves shared pairs of electrons." },
        { title: "Reactions and conservation of atoms", description: "In an ordinary chemical reaction, atoms rearrange to form new substances. Because the number of atoms of each element is conserved, reaction equations must be balanced; total mass is conserved for a closed system." },
        { title: "The mole and amount of substance", description: "The mole is a unit of amount of substance; one mole contains Avogadro's constant of entities. Molar mass converts between mass and amount, while balanced equation coefficients give mole ratios." },
        { title: "Solutions and concentration", description: "A solution is a homogeneous mixture of solute and solvent. Concentration describes the amount of solute relative to a specified amount of solution or solvent; dilution with solvent keeps the solute amount unchanged if there is no reaction or loss." },
        { title: "Acids, bases and pH", description: "Acids and bases are defined by the model being used; in the Brønsted–Lowry model, acids donate protons and bases accept them. pH indicates how acidic an aqueous solution is; concentration-based approximations depend on the solution and conditions." },
        { title: "Safety when learning chemistry", description: "Carry out experiments only with teacher guidance, read chemical labels and use suitable protective equipment. Never taste chemicals or mix unknown substances, and tell the responsible adult immediately if something goes wrong." },
      ],
    },
  },
};
