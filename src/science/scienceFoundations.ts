export type ScienceFoundation = {
  title: string;
  introduction: string;
  concepts: { title: string; description: string }[];
};

export const scienceFoundations: Record<"vat-ly" | "hoa" | "sinh-hoc" | "kinh-te" | "tai-chinh" | "ke-toan" | "thong-ke", Record<"vi" | "en", ScienceFoundation>> = {
  "tai-chinh": {
    vi: {
      title: "Giá so với giá trị tham chiếu và hiệu quả đầu tư",
      introduction: "Trước khi nói giá cao hay thấp, hãy xác định mốc so sánh. Các ví dụ dưới đây dùng số liệu giả định.",
      concepts: [
        { title: "Premium và discount", description: "Gọi P là giá thị trường và B > 0 là giá tham chiếu cùng đơn vị, cùng thời điểm. Chênh lệch tương đối là (P − B)/B. Dương là premium (giá cao hơn mốc), âm là discount (giá thấp hơn mốc), bằng 0 là ngang giá. Mẫu số là B." },
        { title: "Chọn đúng mốc", description: "Trái phiếu mệnh giá 100 có giá niêm yết 103 thì cao hơn mệnh giá 3%. Với quỹ ETF, so giá một chứng chỉ với giá trị tài sản ròng (NAV) trên mỗi chứng chỉ. Giá 48 so với NAV 50 là discount 4%. Chênh lệch này không bảo đảm giá sẽ quay về NAV. Phần bù rủi ro (risk premium) lại so sánh lợi suất." },
        { title: "Alpha của Jensen (α)", description: "Theo mô hình CAPM, lợi suất tham chiếu là Rf + β(Rm − Rf). Rf là lãi suất phi rủi ro, Rm là lợi suất thị trường, β đo độ nhạy với thị trường. Lấy lợi suất danh mục trừ mốc này để tính alpha cho kỳ đang xét. Dùng cùng kỳ và cùng đồng tiền." },
        { title: "Lãi mà alpha vẫn âm", description: "Nếu Rf = 2%, Rm = 8% và β = 1,5 thì mốc là 11%. Danh mục lãi 10% vẫn kém mốc 1 điểm phần trăm. Alpha bằng 0 nghĩa là vừa bằng mốc. Alpha dương một kỳ chưa chứng minh kỹ năng, kết quả phụ thuộc mô hình và cách tính phí." },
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
        { title: "Sóng, ánh sáng và âm thanh", description: "Sóng truyền dao động và năng lượng. Âm thanh là sóng cơ nên cần môi trường truyền; ánh sáng là sóng điện từ nên có thể truyền trong chân không. Tần số cho biết số dao động trong một giây." },
        { title: "Điện và từ", description: "Điện tích tạo nên các tương tác điện; dòng điện là sự chuyển dời có hướng của điện tích. Điện áp gắn với năng lượng trên mỗi điện tích, còn điện trở mô tả mức cản dòng điện trong những mô hình mạch thích hợp." },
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
        { title: "Waves, light and sound", description: "Waves carry oscillations and energy. Sound is a mechanical wave and needs a medium; light is an electromagnetic wave and can travel through a vacuum. Frequency is the number of oscillations per second." },
        { title: "Electricity and magnetism", description: "Electric charge gives rise to electrical interactions; current is the directed flow of charge. Voltage relates to energy per unit charge, while resistance describes opposition to current in suitable circuit models." },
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
