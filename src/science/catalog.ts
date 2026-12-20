const core = [
  {
    id: "python",
    title: "Toán trong lập trình",
    titleEn: "Maths in programming",
    blurb: "Đổi đầu vào, theo dõi từng bước và thử sức với 18 bài Python, từ vòng lặp đến tìm đường trên đồ thị.",
    blurbEn: "Change inputs and trace 18 Python examples, from simple loops to finding paths in a graph.",
  },
  {
    id: "du-lieu",
    title: "Ứng dụng dữ liệu",
    titleEn: "Data in practice",
    blurb: "Dãy 2, 3, 4, 5, 20: trung vị 4, trung bình 6,8.",
    blurbEn: "The list 2, 3, 4, 5, 20: median 4, mean 6.8.",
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
    blurb: "Kiến thức nền tảng về chuyển động, lực, năng lượng, nhiệt, sóng và điện.",
    blurbEn: "Foundations of motion, forces, energy, heat, waves and electricity.",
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
    blurb: "Trung bình, phương sai, tương quan, tọa độ, z-score và mức ý nghĩa alpha.",
    blurbEn: "Mean, variance, correlation, coordinates, z-scores and significance level alpha.",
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
    blurb: "Lập ngân sách, so sánh lãi đơn và lãi kép, sức mua, premium/discount và alpha Jensen.",
    blurbEn: "Budgeting, comparing simple and compound interest, purchasing power, premiums, discounts and Jensen’s alpha.",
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
] as const;

const more = [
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

export const sciences = [...core, ...more] as const;
export type CoreScienceId = (typeof core)[number]["id"];
export type ExtraScienceId = (typeof more)[number]["id"];

export type ScienceId = (typeof sciences)[number]["id"];

export function scienceById(id: string): (typeof sciences)[number] | undefined {
  return sciences.find((item) => item.id === id);
}

export type PracticeScienceId = "python" | "du-lieu" | "chuyen" | "vat-ly" | "hoa";
export type WorkedScienceId = PracticeScienceId | ExtraScienceId;
