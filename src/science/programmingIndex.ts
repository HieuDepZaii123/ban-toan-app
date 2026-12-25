// Keep the quick search index independent of the simulator and lesson text.
export const programTopics = [
  { level: "basic", id: "sum", vi: "Vòng lặp và tổng", en: "Loops and sums", tags: "biến hàm tích lũy range triangular numbers" },
  { level: "basic", id: "modulo", vi: "Chia dư và chu kỳ", en: "Remainders and cycles", tags: "modulo đồng hồ floor division" },
  { level: "basic", id: "logic", vi: "Logic và năm nhuận", en: "Logic and leap years", tags: "điều kiện Boolean and or not" },
  { level: "basic", id: "bits", vi: "Biểu diễn nhị phân", en: "Binary representation", tags: "cơ số 2 bits base two" },
  { level: "basic", id: "distance", vi: "Khoảng cách trên Oxy", en: "Distance on a plane", tags: "hình học tọa độ Pythagoras coordinates collision" },
  { level: "basic", id: "precision", vi: "Sai số khi tính số thực", en: "Floating-point error", tags: "làm tròn thập phân float tolerance" },
  { level: "exam", id: "roots", vi: "Phương trình bậc hai", en: "Quadratic equations", tags: "biệt thức delta nghiệm discriminant roots" },
  { level: "exam", id: "gcd", vi: "Ước chung và Euclid", en: "Euclid and the GCD", tags: "ước chung lớn nhất UCLN phân số greatest common divisor" },
  { level: "exam", id: "sieve", vi: "Sàng số nguyên tố", en: "Sieve of Eratosthenes", tags: "prime numbers bội số" },
  { level: "exam", id: "prefix", vi: "Tổng tiền tố", en: "Prefix sums", tags: "mảng cộng dồn đoạn array range sum" },
  { level: "exam", id: "search", vi: "Tìm kiếm nhị phân", en: "Binary search", tags: "logarit độ phức tạp big O logarithm complexity" },
  { level: "exam", id: "dice", vi: "Xác suất có điều kiện", en: "Conditional probability", tags: "xúc xắc không gian mẫu liệt kê dice enumeration" },
  { level: "adv", id: "integral", vi: "Tích phân số", en: "Numerical integration", tags: "tổng Riemann xấp xỉ integral approximation" },
  { level: "adv", id: "bisect", vi: "Chia đôi tìm nghiệm", en: "Bisection method", tags: "căn bậc hai sai số định lý giá trị trung gian root finding" },
  { level: "adv", id: "power", vi: "Lũy thừa nhanh", en: "Fast modular powers", tags: "bình phương nhân modulo exponentiation squaring" },
  { level: "adv", id: "paths", vi: "Quy hoạch động", en: "Dynamic programming", tags: "đếm đường đi lưới tổ hợp truy hồi DP grid paths" },
  { level: "adv", id: "bfs", vi: "Đường đi ngắn nhất", en: "Shortest paths", tags: "đồ thị duyệt theo chiều rộng BFS graph queue breadth first search" },
  { level: "adv", id: "rotation", vi: "Ma trận và phép quay", en: "Rotation matrices", tags: "đại số tuyến tính vectơ đồ họa matrix vector geometry" },
] as const;

export type ProgramTopic = (typeof programTopics)[number];
export type ProgramId = ProgramTopic["id"];
export type ProgramLevel = ProgramTopic["level"];

export function programHref(id: ProgramId) {
  return `/khoa-hoc/python?bai=${id}`;
}
