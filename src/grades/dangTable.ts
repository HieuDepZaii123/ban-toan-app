/**
 * Dạng bài tập của từng lớp, gắn với các mẫu sinh câu trong practiceGen.
 * Lớp 1–9 gom mẫu thành các dạng theo mạch kiến thức; lớp 10–12 dùng
 * đúng chủ đề của Luyện THPT để một câu chỉ thuộc một dạng.
 */
import { templateKeyOf, thptTopics } from "./practiceGen.ts";

export type GradeDang = {
  id: string;
  grade: number;
  vi: string;
  en: string;
  keys: readonly string[];
};

const lowerDang: GradeDang[] = [
  /* ---------- lớp 1 ---------- */
  { id: "d1-thoi", grade: 1, vi: "Giờ đến", en: "Arrival times", keys: ["thoi"] },
  { id: "d1-cong-tru-10", grade: 1, vi: "Cộng, trừ trong phạm vi 10", en: "Addition and subtraction within 10", keys: ["cong10", "tru10"] },
  { id: "d1-them-bot", grade: 1, vi: "Bài toán thêm, bớt", en: "Add-to and take-away word problems", keys: ["them", "bot"] },
  { id: "d1-so-sanh", grade: 1, vi: "So sánh số có hai chữ số", en: "Comparing two-digit numbers", keys: ["solon"] },
  { id: "d1-cong-tru-100", grade: 1, vi: "Cộng, trừ không nhớ trong phạm vi 100", en: "Addition and subtraction within 100 without regrouping", keys: ["cong2", "tru2"] },
  { id: "d1-lien", grade: 1, vi: "Số liền trước, số liền sau", en: "Previous and next number", keys: ["lien"] },
  { id: "d1-chuc", grade: 1, vi: "Chục, đơn vị và số tròn chục", en: "Tens, ones and round tens", keys: ["chuc", "chan"] },

  { id: "d1-cong-ba-so", grade: 1, vi: "Cộng ba số", en: "Adding three numbers", keys: ["tong3"] },
  { id: "d1-tien", grade: 1, vi: "Bài toán về tiền", en: "Money word problems", keys: ["tien"] },

  /* ---------- lớp 2 ---------- */
  { id: "d2-tien-le", grade: 2, vi: "Tiền trả lại", en: "Making change", keys: ["tien-le"] },
  { id: "d2-cong-tru-nho", grade: 2, vi: "Cộng, trừ có nhớ trong phạm vi 100", en: "Addition and subtraction within 100 with regrouping", keys: ["congnho", "trunho"] },
  { id: "d2-nhan-chia", grade: 2, vi: "Bảng nhân 2, 5 và phép chia", en: "Times tables of 2 and 5, and division", keys: ["bang", "chia"] },
  { id: "d2-nhom", grade: 2, vi: "Bài toán có phép nhân", en: "Multiplication word problems", keys: ["nhom"] },
  { id: "d2-doi-don-vi", grade: 2, vi: "Đổi đơn vị đo độ dài", en: "Converting length units", keys: ["doi"] },
  { id: "d2-tram", grade: 2, vi: "Số có ba chữ số", en: "Three-digit numbers", keys: ["tram"] },
  { id: "d2-gapkhuc", grade: 2, vi: "Độ dài đường gấp khúc", en: "Length of a broken line", keys: ["gapkhuc"] },
  { id: "d2-cong-ba-so", grade: 2, vi: "Cộng hai số có ba chữ số", en: "Adding three-digit numbers", keys: ["cong3"] },
  { id: "d2-o-trong", grade: 2, vi: "Tìm số trong ô trống", en: "Missing number in an equation", keys: ["oTrong"] },

  { id: "d2-tru-ba-so", grade: 2, vi: "Trừ có nhớ với số có ba chữ số", en: "Subtracting from three-digit numbers with regrouping", keys: ["trunho2"] },
  { id: "d2-mot-phan", grade: 2, vi: "Một phần hai và một phần năm", en: "One-half and one-fifth", keys: ["phan"] },

  /* ---------- lớp 3 ---------- */
  { id: "d3-nhan-chia", grade: 3, vi: "Nhân, chia số có hai, ba chữ số", en: "Multiplying and dividing two- and three-digit numbers", keys: ["nhan", "chia", "chia3"] },
  { id: "d3-chia-du", grade: 3, vi: "Phép chia có dư", en: "Division with remainder", keys: ["du"] },
  { id: "d3-chu-vi-dien-tich", grade: 3, vi: "Chu vi và diện tích hình chữ nhật, hình vuông", en: "Perimeter and area of rectangles and squares", keys: ["cvcn", "dtcn", "vuong"] },
  { id: "d3-mot-phan", grade: 3, vi: "Một phần mấy của một số", en: "Unit fractions of a number", keys: ["motphan"] },
  { id: "d3-gap-giam", grade: 3, vi: "Gấp lên và giảm đi một số lần", en: "Scaling up and down by a factor", keys: ["gap", "giam"] },
  { id: "d3-thu-tu", grade: 3, vi: "Thứ tự thực hiện phép tính", en: "Order of operations", keys: ["thutu"] },

  { id: "d3-do", grade: 3, vi: "So sánh độ dài", en: "Comparing lengths", keys: ["do"] },

  /* ---------- lớp 4 ---------- */
  { id: "d4-trung-binh", grade: 4, vi: "Trung bình cộng", en: "Arithmetic mean", keys: ["tbc"] },
  { id: "d4-tong-hieu", grade: 4, vi: "Tìm hai số biết tổng và hiệu", en: "Two numbers from their sum and difference", keys: ["tonghieu"] },
  { id: "d4-nhan-chia", grade: 4, vi: "Nhân, chia số có hai chữ số", en: "Multiplying and dividing two-digit numbers", keys: ["nhan2", "chia2"] },
  { id: "d4-phan-so", grade: 4, vi: "Cộng, trừ, nhân phân số", en: "Adding, subtracting and multiplying fractions", keys: ["pscong", "pstru", "psnhan"] },
  { id: "d4-phan-cua-so", grade: 4, vi: "Phân số của một số", en: "A fraction of a number", keys: ["phancua"] },
  { id: "d4-don-vi", grade: 4, vi: "Đổi đơn vị đo", en: "Converting measurement units", keys: ["donvi"] },
  { id: "d4-lam-tron", grade: 4, vi: "Làm tròn số", en: "Rounding numbers", keys: ["lamtron"] },

  /* ---------- lớp 5 ---------- */
  { id: "d5-so-thap-phan", grade: 5, vi: "Cộng, nhân số thập phân", en: "Adding and multiplying decimals", keys: ["tpcong", "tpnhan"] },
  { id: "d5-ti-so-phan-tram", grade: 5, vi: "Tỉ số phần trăm", en: "Percentages", keys: ["ptcua", "ptla"] },
  { id: "d5-dien-tich", grade: 5, vi: "Diện tích tam giác, hình thang", en: "Area of triangles and trapeziums", keys: ["tamgiac", "thang"] },
  { id: "d5-hinh-tron", grade: 5, vi: "Chu vi hình tròn", en: "Circumference of a circle", keys: ["tron"] },
  { id: "d5-the-tich", grade: 5, vi: "Thể tích hình hộp, hình lập phương", en: "Volume of cuboids and cubes", keys: ["hop", "lapphuong"] },
  { id: "d5-chuyen-dong", grade: 5, vi: "Bài toán chuyển động", en: "Speed, distance and time", keys: ["vantoc"] },

  /* ---------- lớp 6 ---------- */
  { id: "d6-so-nguyen", grade: 6, vi: "Cộng, trừ, nhân số nguyên", en: "Adding, subtracting and multiplying integers", keys: ["cong", "tru", "nhan"] },
  { id: "d6-uoc-boi", grade: 6, vi: "ƯCLN và BCNN", en: "GCD and LCM", keys: ["ucln", "bcnn"] },
  { id: "d6-luy-thua", grade: 6, vi: "Lũy thừa", en: "Powers", keys: ["luythua"] },
  { id: "d6-phan-so", grade: 6, vi: "Cộng phân số", en: "Adding fractions", keys: ["ps"] },
  { id: "d6-tim-so", grade: 6, vi: "Tìm số chưa biết", en: "Finding an unknown number", keys: ["timso", "timx"] },
  { id: "d6-hinh-thoi", grade: 6, vi: "Diện tích hình thoi", en: "Area of a rhombus", keys: ["thoi"] },

  /* ---------- lớp 7 ---------- */
  { id: "d7-phuong-trinh", grade: 7, vi: "Phương trình bậc nhất một ẩn", en: "Linear equations in one unknown", keys: ["pt"] },
  { id: "d7-nhan-huu-ti", grade: 7, vi: "Nhân số hữu tỉ", en: "Multiplying rational numbers", keys: ["nhanq"] },
  { id: "d7-ti-le", grade: 7, vi: "Tỉ lệ thức và đại lượng tỉ lệ", en: "Proportions and proportional quantities", keys: ["tile", "chiatile", "tilenghich"] },
  { id: "d7-goc", grade: 7, vi: "Góc trong và góc ngoài tam giác", en: "Interior and exterior angles of a triangle", keys: ["goc", "gocngoai"] },
  { id: "d7-bieu-thuc", grade: 7, vi: "Biểu thức đại số", en: "Algebraic expressions", keys: ["giatri", "thugon"] },
  { id: "d7-xac-suat", grade: 7, vi: "Xác suất của biến cố", en: "Probability of an event", keys: ["xucxac"] },

  /* ---------- lớp 8 ---------- */
  { id: "d8-hang-dang-thuc", grade: 8, vi: "Hằng đẳng thức và phân tích thành nhân tử", en: "Identities and factorisation", keys: ["binhphuong", "hieubp", "phantich"] },
  { id: "d8-pythagore", grade: 8, vi: "Định lí Pythagore", en: "Pythagoras' theorem", keys: ["huyen", "canhgv"] },
  { id: "d8-ham-bac-nhat", grade: 8, vi: "Hàm số bậc nhất", en: "Linear functions", keys: ["hambac1"] },
  { id: "d8-phuong-trinh", grade: 8, vi: "Phương trình đưa về bậc nhất", en: "Equations reducible to linear form", keys: ["ptngoac"] },
  { id: "d8-tu-giac", grade: 8, vi: "Tứ giác", en: "Quadrilaterals", keys: ["tugiac"] },
  { id: "d8-duong-trung-binh", grade: 8, vi: "Đường trung bình", en: "Midsegments", keys: ["trungbinh"] },
  { id: "d8-phan-thuc", grade: 8, vi: "Rút gọn phân thức", en: "Simplifying rational expressions", keys: ["phanthuc"] },

  /* ---------- lớp 9 ---------- */
  { id: "d9-viete", grade: 9, vi: "Hệ thức Viète", en: "Vieta's formulas", keys: ["vietetong", "vietetich"] },
  { id: "d9-he-phuong-trinh", grade: 9, vi: "Hệ hai phương trình bậc nhất", en: "Systems of two linear equations", keys: ["he"] },
  { id: "d9-can-thuc", grade: 9, vi: "Rút gọn căn thức", en: "Simplifying square roots", keys: ["can"] },
  { id: "d9-phuong-trinh-bac-hai", grade: 9, vi: "Phương trình bậc hai", en: "Quadratic equations", keys: ["delta", "nghiemlon"] },
  { id: "d9-he-thuc-luong", grade: 9, vi: "Hệ thức lượng trong tam giác vuông", en: "Right-triangle trigonometry", keys: ["goc30"] },
  { id: "d9-duong-tron", grade: 9, vi: "Đường tròn", en: "Circles", keys: ["tron", "noitiep"] },
  { id: "d9-parabol", grade: 9, vi: "Hàm số bậc hai", en: "Quadratic functions", keys: ["parabol"] },
];

const upperDang: GradeDang[] = thptTopics.map((topic) => ({
  id: topic.id,
  grade: topic.grade,
  vi: topic.vi,
  en: topic.en,
  keys: topic.keys,
}));

export const gradeDangTable: readonly GradeDang[] = [...lowerDang, ...upperDang];

const byGrade = new Map<number, GradeDang[]>();
for (const dang of gradeDangTable) {
  const list = byGrade.get(dang.grade);
  if (list) list.push(dang);
  else byGrade.set(dang.grade, [dang]);
}

/** Các dạng bài của một lớp, giữ thứ tự trong chương trình. */
export function gradeDangs(grade: number): readonly GradeDang[] {
  return byGrade.get(grade) ?? [];
}

/** Khóa mẫu của câu: id sinh `l10-dinh-3` và id viết tay `l7-pt` đều đọc được. */
export function questionKey(id: string): string {
  const generated = templateKeyOf(id);
  if (generated) return generated;
  return /^l\d+-(?:vd-)?(.+)$/.exec(id)?.[1] ?? "";
}

export function dangOf(grade: number, questionId: string): GradeDang | undefined {
  const key = questionKey(questionId);
  return gradeDangs(grade).find((dang) => dang.keys.includes(key));
}
