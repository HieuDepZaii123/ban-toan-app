import type { CardId } from "../content/cards.ts";

export const captions = {
  quadratic: [
    "Đỉnh parabol trượt khi a đổi, vì hoành độ đỉnh là −b/(2a).",
    "The vertex slides as a changes, because its x-coordinate is −b/(2a).",
  ],
  ineq: [
    "Khi a dương, nghiệm là x ≤ 2. Đổi dấu a thì tia nghiệm đổi chiều.",
    "When a is positive the solution is x ≤ 2. Changing the sign of a flips the ray.",
  ],
  exp: [
    "Điểm chạy trên y = 2ˣ và ảnh gương của nó trên y = log₂ x.",
    "A point travels on y = 2ˣ and its mirror travels on y = log₂ x.",
  ],
  sequence: [
    "Số hạng 8, 4, 2, … tiến về 0 nhưng không bằng 0. Tổng tiến tới 16.",
    "Terms 8, 4, 2, … approach 0 without equalling it. The sum approaches 16.",
  ],
  trig: [
    "Điểm chạy trên đường tròn đơn vị. Cạnh ngang là cos, cạnh đứng là sin.",
    "A point travels the unit circle. The horizontal side is cos, the vertical side is sin.",
  ],
  limit: [
    "Hai phía cùng tiến tới lỗ hổng. Giới hạn tại x = 1 là 2.",
    "Both sides approach the hole. The limit at x = 1 is 2.",
  ],
  derivative: [
    "Cát tuyến qua x = 1 và x = 1 + h nằm xuống thành tiếp tuyến khi h về 0.",
    "The secant through x = 1 and x = 1 + h settles onto the tangent as h goes to 0.",
  ],
  survey: [
    "Điểm chạy trên y = x³ − 3x. Màu tiếp tuyến theo dấu của y′.",
    "A point travels on y = x³ − 3x. The tangent colour follows the sign of y′.",
  ],
  integral: [
    "Hình chữ nhật trung điểm lấp đầy diện tích dưới y = 2x − x² trên [0; 2].",
    "Midpoint rectangles fill the area under y = 2x − x² on [0, 2].",
  ],
  vector: [
    "Đi hết u rồi sang v thì tới u + v, cùng chỗ với đường chéo.",
    "Walking along u then v ends at u + v, the same place as the diagonal.",
  ],
  analytic: [
    "Đoạn vuông góc từ điểm xuống đường thẳng là khoảng cách.",
    "The perpendicular from the point to the line is the distance.",
  ],
  triangle: [
    "Đường song song với đáy cắt ra một tam giác đồng dạng.",
    "A line parallel to the base cuts a similar triangle.",
  ],
  combo: [
    "Ba vật có 6 cách xếp. Mỗi bước đổi chỗ hai vật đứng cạnh nhau.",
    "Three objects have 6 orders. Each step swaps two neighbours.",
  ],
  probability: [
    "36 kết quả của hai xúc xắc dựng histogram của tổng. Cột 7 cao nhất, bằng 6.",
    "All 36 outcomes of two dice build the histogram of the sum. The bar at 7 is tallest, height 6.",
  ],
  "thong-ke": [
    "Một giá trị chạy ra xa: số trung bình đi theo, vạch trung vị đứng yên.",
    "One value runs far out: the mean follows it, the median line stays put.",
  ],
  "linear-algebra": [
    "Ma trận biến đổi hình vuông đơn vị; định thức cho tỉ lệ diện tích.",
    "A matrix transforms the unit square; the determinant gives the area scale.",
  ],
  "calculus-advanced": [
    "Tổng riêng của chuỗi tiến gần giá trị hội tụ khi thêm số hạng.",
    "Partial sums of a series approach the convergent value as terms are added.",
  ],
  distributions: ["Mật độ chuẩn có dạng chuông đối xứng quanh trung bình.", "The normal density is symmetric about its mean."],
  "probability-advanced": [
    "Đường cong chuẩn mô tả xác suất tập trung quanh trung bình.",
    "The normal curve describes probability concentrated around the mean.",
  ],
} satisfies Record<CardId, [string, string]>;

export function captionFor(id: string, english: boolean): string {
  if (!Object.prototype.hasOwnProperty.call(captions, id)) return "";
  const pair = captions[id as CardId];
  return pair[english ? 1 : 0];
}
