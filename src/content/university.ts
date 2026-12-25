/**
 * Cấp Đại học: bài khởi động cho mỗi chủ đề có `grade: "university"` trong cards.ts (cùng id).
 * Trang /dai-hoc là mục lục: tên và mô tả lấy từ thẻ chủ đề, rồi ý chính, một bài tự giải và lời giải.
 * Số liệu kiểm trong scripts/university.test.ts.
 */
export type UniTopic = {
  id: string;
  title: string;
  titleEn: string;
  blurb: string;
  blurbEn: string;
  lines: string[];
  linesEn: string[];
  drill: string;
  drillEn: string;
  answer: string;
  answerEn: string;
  steps: string[];
  stepsEn: string[];
};


import { UNI_TOPICS as generated } from "./university.generated.ts";
export const UNI_TOPICS: UniTopic[] = [...generated, {
  id: "distributions", title: "Phân phối thường gặp", titleEn: "Common distributions",
  blurb: "Từ phép thử độc lập đến xác suất đếm.", blurbEn: "From independent trials to count probabilities.",
  lines: ["Nhị thức đếm số lần thành công khi số lần thử cố định.", "Các phép thử phải độc lập và có cùng xác suất thành công."],
  linesEn: ["A binomial variable counts successes in a fixed number of trials.", "Trials must be independent with the same success probability."],
  drill: "Tung đồng xu cân đối ba lần độc lập. Xác suất có đúng hai mặt ngửa bằng bao nhiêu?",
  drillEn: "Flip a fair coin independently three times. What is the probability of exactly two heads?",
  answer: "$3/8$", answerEn: "$3/8$",
  steps: ["Có ba cách chọn vị trí của mặt sấp duy nhất.", "Mỗi dãy có xác suất $1/8$. Cộng ba trường hợp rời nhau được $3/8$."],
  stepsEn: ["The only tail can occur in three positions.", "Each sequence has probability $1/8$. The three disjoint cases give $3/8$."],
}];
