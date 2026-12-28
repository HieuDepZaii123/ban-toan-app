const core = [
  {
    id: "python",
    title: "Toán trong lập trình",
    titleEn: "Maths in programming",
    blurb: "Đổi đầu vào, theo dõi từng bước và thử sức với 24 bài Python, từ vòng lặp, sắp xếp đến tìm đường trên đồ thị.",
    blurbEn: "Change inputs and trace 24 Python examples, from simple loops and sorting to finding paths in a graph.",
  },
  {
    id: "du-lieu",
    title: "Phân tích dữ liệu",
    titleEn: "Data analysis",
    blurb: "Từ trung vị và phương sai đến làm sạch dữ liệu, nối bảng SQL, tính tỉ lệ gộp và đọc phần dư hồi quy.",
    blurbEn: "From medians and variance to cleaning data, SQL joins, pooled rates and regression residuals.",
  },
  {
    id: "chuyen",
    title: "Đề trường chuyên",
    titleEn: "Specialist school papers",
    blurb: "Bài kiểu chuyên: viết điều kiện, rồi thử lại vào đề.",
    blurbEn: "Specialist-style problems: write the conditions, then check back in the question.",
  },
  {
    id: "vat-ly",
    title: "Vật lý",
    titleEn: "Physics",
    blurb: "Kiến thức nền tảng về chuyển động, lực, năng lượng, nhiệt, entropy, phóng xạ, sóng, quang phổ, bức xạ, điện xoay chiều và từ trường.",
    blurbEn: "Foundations of motion, forces, energy, heat, entropy, radioactivity, waves, spectra, radiation, alternating current and magnetic fields.",
  },
  {
    id: "hoa",
    title: "Hóa học",
    titleEn: "Chemistry",
    blurb: "Nguyên tử, bảng tuần hoàn, liên kết, phản ứng, mol, dung dịch và axit–bazơ.",
    blurbEn: "Atoms, the periodic table, bonds, reactions, moles, solutions and acids and bases.",
  },
  {
    id: "sinh-hoc",
    title: "Sinh học",
    titleEn: "Biology",
    blurb: "Tế bào, quang hợp, hô hấp, ADN, di truyền, tiến hóa và hệ sinh thái.",
    blurbEn: "Cells, photosynthesis, respiration, DNA, inheritance, evolution and ecosystems.",
  },
  {
    id: "thong-ke",
    title: "Thống kê toán",
    titleEn: "Statistics in maths",
    blurb: "Chọn mẫu, xác suất có điều kiện, phương sai, tương quan, z-score, khoảng tin cậy, kiểm định giả thuyết và thử nghiệm A/B.",
    blurbEn: "Sampling, conditional probability, variance, correlation, z-scores, confidence intervals, hypothesis tests and A/B experiments.",
  },
  {
    id: "kinh-te",
    title: "Kinh tế học",
    titleEn: "Economics",
    blurb: "Khan hiếm, chi phí cơ hội, cung cầu, giá cân bằng, GDP và lạm phát.",
    blurbEn: "Scarcity, opportunity cost, supply and demand, equilibrium, GDP and inflation.",
  },
  {
    id: "tai-chinh",
    title: "Toán trong tài chính",
    titleEn: "Maths in finance",
    blurb: "Ngân sách, lãi kép, sức mua, alpha Jensen, lệnh market/limit/stop, pip và tick, phái sinh (futures/options), quản trị rủi ro, phân tích định lượng và quản lý quỹ. Nối vật lý với biến động giá qua chuyển động Brown, phân rã alpha và entropy.",
    blurbEn: "Budgets, compounding, purchasing power, Jensen’s alpha, market/limit/stop orders, pips and ticks, futures, options, risk management, quantitative analysis and fund management. Connects physics to price movements through Brownian motion, alpha decay and entropy.",
  },
  {
    id: "cau-truc-von",
    title: "Cấu trúc vốn và định lý Modigliani–Miller",
    titleEn: "Capital structure and the Modigliani–Miller theorem",
    blurb: "Đòn bẩy, WACC và chứng minh hai mệnh đề MM khi có và không có thuế.",
    blurbEn: "Leverage, WACC and proofs of MM I and II with and without corporate tax.",
  },
  {
    id: "dinh-gia",
    title: "Dòng tiền và định giá",
    titleEn: "Cash flow and valuation",
    blurb: "Dòng tiền, DCF, so sánh mua và thuê, định giá trái phiếu và cổ phiếu.",
    blurbEn: "Cash flow, DCF, buying versus leasing, bond and stock valuation.",
  },
  {
    id: "doi-song",
    title: "Toán trong đời sống",
    titleEn: "Maths in everyday life",
    blurb: "Giảm giá, đo đạc, lãi kép, thang logarit và vì sao toán cần thiết.",
    blurbEn: "Discounts, measuring, compound interest, log scales and why maths matters.",
  },
  {
    id: "ke-toan",
    title: "Toán trong kế toán",
    titleEn: "Maths in accounting",
    blurb: "Theo sổ một cửa hàng để hiểu tài sản, dòng tiền, lợi nhuận, điểm hòa vốn và ghi Nợ/Có (debit/credit).",
    blurbEn: "Follow a shop’s books to understand assets, cash flow, profit, break-even sales and debits/credits.",
  },
  {
    id: "may-hoc",
    title: "Toán trong học máy",
    titleEn: "Maths in machine learning",
    blurb: "Cơ bản học hồi quy, K-means, KNN và ma trận nhầm lẫn. Chuẩn thi có Ridge, SVM, Naive Bayes, cây quyết định, Random Forest, Gradient Boosting và mạng nơ-ron. Nâng cao có CNN, PCA, Transformer, fine-tuning và RAG.",
    blurbEn: "Foundations covers regression, K-means, KNN and confusion matrices. Exam practice covers ridge, SVM, Naive Bayes, decision trees, random forests, gradient boosting and neural networks. Advanced explores CNN, PCA, Transformers, fine-tuning and RAG.",
  },
  {
    id: "dinh-luong",
    title: "Phân tích định lượng",
    titleEn: "Quantitative analysis",
    blurb: "Đo lợi suất, mức sụt giảm và rủi ro theo kịch bản. Kiểm tra mô hình bằng dữ liệu ngoài mẫu và tính cả chi phí.",
    blurbEn: "Measure returns, drawdowns and scenario risk. Check models on unseen periods and include costs.",
  },
  {
    id: "thuat-toan",
    title: "Thuật toán và cấu trúc dữ liệu",
    titleEn: "Algorithms and data structures",
    blurb: "Chọn cách lưu dữ liệu, chứng minh thuật toán đúng, ước lượng thời gian và thử mã từ hai con trỏ đến quy hoạch động.",
    blurbEn: "Choose data structures, justify correctness, estimate running time and try code from two pointers to dynamic programming.",
  },
  {
    id: "lap-trinh-web",
    title: "Lập trình web và thực hành phát triển phần mềm",
    titleEn: "Web development and software practice",
    blurb: "Từ HTML, CSS và JavaScript đến API Node.js. Tự làm bảng theo dõi đơn hàng, tìm lỗi, viết kiểm thử và rà thay đổi bằng Git.",
    blurbEn: "From HTML, CSS and JavaScript to a Node.js API. Build an order dashboard, debug it, write tests and review changes with Git.",
  },
] as const;

export const extraSciences = [
  {
    id: "sinh",
    titleEn: "Computational biology",
    blurbEn: "Model inheritance and estimate the doubling time of a population.",
    title: "Di truyền và quần thể",
    blurb: "Lai Aa × Aa cho trội : lặn = 3 : 1; quần thể tăng gấp đôi sau 70/r năm.",
  },
  {
    id: "thuat-toan",
    titleEn: "Algorithms and complexity",
    blurbEn: "Write numbers in binary and count the steps of a binary search.",
    title: "Thuật toán và độ phức tạp",
    blurb: "Số 13 là 1101 nhị phân; tìm nhị phân 1000 số chỉ cần 10 lần chia đôi.",
  },
  {
    id: "song-quang",
    titleEn: "Waves and optics",
    blurbEn: "Connect frequency to wavelength and locate the image formed by a lens.",
    title: "Sóng và quang học",
    blurb: "v = λf; thấu kính f = 10 cm, vật cách 30 cm cho ảnh cách 15 cm.",
  },
  {
    id: "nhiet-khi",
    titleEn: "Heat and gases",
    blurbEn: "Calculate heat transfer and changes in volume at constant temperature.",
    title: "Nhiệt và chất khí",
    blurb: "Q = mcΔt; nén đẳng nhiệt gấp đôi áp suất thì thể tích giảm một nửa.",
  },
] as const;

export const sciences = core;
export type CoreScienceId = (typeof core)[number]["id"];
export type ExtraScienceId = (typeof extraSciences)[number]["id"];

export type ScienceId = (typeof sciences)[number]["id"];

export function scienceById(id: string): (typeof sciences)[number] | undefined {
  return sciences.find((item) => item.id === id);
}

export type PracticeScienceId = "python" | "du-lieu" | "chuyen" | "vat-ly" | "hoa";
export type WorkedScienceId = PracticeScienceId | ExtraScienceId;
