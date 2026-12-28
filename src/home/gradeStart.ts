/**
 * The first lesson of each grade, so a newcomer who says "I'm in grade 7" lands on a grade 7 lesson
 * straight away instead of on one default topic for everyone. Kept here, not loaded from the grade
 * books, so the home page stays light; GradeStart.test.tsx checks each entry against the real book.
 */
export type GradeFirst = { grade: number; id: string; title: string; titleEn: string };

export const GRADE_FIRST: readonly GradeFirst[] = [
  { grade: 1, id: "dem-10", title: "Đếm các số từ 1 đến 10", titleEn: "Counting from 1 to 10" },
  { grade: 2, id: "cong-nho", title: "Phép cộng có nhớ", titleEn: "Addition with carrying" },
  { grade: 3, id: "doc-100000", title: "Đọc và viết số đến 100 000", titleEn: "Reading and writing numbers to 100 000" },
  { grade: 4, id: "doc-trieu", title: "Đọc số có lớp triệu", titleEn: "Reading numbers in the millions" },
  { grade: 5, id: "nhan-thap-phan", title: "Nhân số thập phân", titleEn: "Multiplying decimals" },
  { grade: 6, id: "thu-tu-tinh", title: "Thứ tự thực hiện phép tính", titleEn: "Order of operations" },
  { grade: 7, id: "huu-ti-bai", title: "Phép tính với số hữu tỉ", titleEn: "Operations with rational numbers" },
  { grade: 8, id: "binh-phuong-tong", title: "Bình phương của tổng và của hiệu", titleEn: "Square of a sum and of a difference" },
  { grade: 9, id: "rut-gon-can", title: "Đưa thừa số ra ngoài căn", titleEn: "Taking a factor out of a square root" },
  { grade: 10, id: "menh-de-bai", title: "Mệnh đề", titleEn: "Propositions" },
  { grade: 11, id: "goc-lg", title: "Góc lượng giác", titleEn: "Trigonometric angles" },
  { grade: 12, id: "cuc-tri", title: "Tính đơn điệu và cực trị", titleEn: "Monotonicity and extrema" },
];

/** The grade the learner picked on this device. Not synced and not sent anywhere. */
export const MY_GRADE_KEY = "bt-my-grade";

export function readMyGrade(): number | null {
  try {
    const value = Number(localStorage.getItem(MY_GRADE_KEY));
    return GRADE_FIRST.some((row) => row.grade === value) ? value : null;
  } catch {
    return null;
  }
}

export function writeMyGrade(grade: number | null): void {
  try {
    if (grade === null) localStorage.removeItem(MY_GRADE_KEY);
    else localStorage.setItem(MY_GRADE_KEY, String(grade));
  } catch {
    /* private mode: the pick still holds for this visit */
  }
}
