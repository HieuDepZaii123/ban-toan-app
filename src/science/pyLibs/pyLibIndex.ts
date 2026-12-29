// Chỉ mục nhẹ cho ô tìm kiếm, tách khỏi nội dung bài.
export const pyLibTopics = [
  { id: "math", vi: "Thư viện math và fractions", en: "The math and fractions modules", tags: "căn lượng giác giai thừa tổ hợp phân số chính xác factorial combinations exact fractions" },
  { id: "numpy", vi: "Thư viện NumPy", en: "The NumPy library", tags: "mảng ma trận hệ phương trình mô phỏng ngẫu nhiên array matrix linear system random simulation" },
  { id: "sympy", vi: "Thư viện SymPy", en: "The SymPy library", tags: "tính toán ký hiệu đạo hàm nguyên hàm giới hạn giải phương trình symbolic derivative integral limit solve" },
  { id: "pandas", vi: "Thư viện pandas", en: "The pandas library", tags: "bảng dữ liệu thống kê trung bình trung vị lọc nhóm dataframe table statistics groupby csv" },
  { id: "matplotlib", vi: "Thư viện Matplotlib", en: "The Matplotlib library", tags: "vẽ đồ thị hàm số biểu đồ tần số plot graph chart histogram" },
  { id: "scipy", vi: "Thư viện SciPy", en: "The SciPy library", tags: "tích phân số tìm nghiệm cực trị phân phối nhị thức chuẩn numerical integration root optimisation distribution" },
] as const;

export type PyLibId = (typeof pyLibTopics)[number]["id"];

export function pyLibHref(id: PyLibId) {
  return `/khoa-hoc/python?thu-vien=${id}`;
}
