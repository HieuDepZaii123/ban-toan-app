import type { Lesson, Question } from "./types.ts";

export const lesson: Lesson = {
  basic: [
    { k: "mo", vi: "Đếm số lần thành công hay đo thời gian chờ? Hai câu hỏi cần hai mô hình khác nhau.", en: "Counting successes or measuring waiting time? These require different models." },
    { k: "dinh", vi: "Nhị thức đếm số thành công trong n phép thử độc lập cùng xác suất p. Poisson đếm sự kiện với số lần trung bình λ trong một khoảng.", en: "A binomial counts successes in n independent trials with common probability p. A Poisson count has mean λ over an interval." },
    { k: "vd", vi: "Tung đồng xu cân đối 10 lần độc lập, số mặt ngửa kỳ vọng là 5.", en: "Ten independent fair flips give five heads on average." }
  ],
  exam: [
    { k: "dinh", vi: "Phân phối đều có mật độ hằng trên đoạn. Phân phối chuẩn đối xứng quanh trung bình. Phân phối mũ với tốc độ λ dương có thời gian chờ trung bình 1/λ.", en: "Uniform density is constant on its interval. A normal curve is symmetric about its mean. An exponential wait with positive rate λ has mean 1/λ." },
    { k: "vd", vi: "Chờ đều từ 0 đến 10 phút, xác suất chờ dưới 3 phút là 3/10.", en: "For a uniform wait from 0 to 10 minutes, the probability of waiting less than 3 minutes is 3/10." },
    { k: "loi", vi: "Trong ký hiệu N(μ, σ²), tham số thứ hai là phương sai.", en: "In N(μ, σ²), the second parameter is variance." },
    { k: "kiem", vi: "Xác suất trên toàn miền phải bằng 1.", en: "Total probability must equal one." }
  ]
};

const rows: [string,string,string,string,string,number][] = [
  ["B(20, 0.4)", "kỳ vọng","mean","np","20 × 0.4",8],
  ["B(12, 0.5)", "phương sai","variance","np(1−p)","12 × 0.5 × 0.5",3],
  ["B(16, 0.5)", "độ lệch chuẩn","standard deviation","√(np(1−p))","√4",2],
  ["Poisson(9)", "độ lệch chuẩn","standard deviation","√λ","√9",3],
  ["Poisson(7)", "phương sai","variance","λ","7",7],
  ["U[2, 10]", "kỳ vọng","mean","(a+b)/2","(2+10)/2",6],
  ["U[1, 7]", "phương sai","variance","(b−a)²/12","36/12",3],
  ["N(5, 16)", "độ lệch chuẩn","standard deviation","√σ²","√16",4],
  ["N(8, 9)", "trung vị","median","μ","8",8],
  ["Exp(rate = 0.25)", "kỳ vọng","mean","1/λ","1/0.25",4],
  ["Exp(rate = 0.5)", "phương sai","variance","1/λ²","1/0.25",4],
  ["N(12, 25)", "phương sai","variance","σ²","25",25],
];

export const questions: Question[] = rows.map(([model, vi, en, rule, calculation, result], i) => {
  const answer = ([2,0,3,1] as const)[i % 4]!;
  const choices: Question["choices"] = [String(result - 1), String(result + 1), String(result * 2 + 1), String(result + 2)];
  choices[answer] = String(result);
  return {
    id: "distributions-" + (i + 1), prompt: "Với X ∼ " + model + ", " + vi + " của X bằng bao nhiêu?",
    promptEn: "For X ∼ " + model + ", what is its " + en + "?",
    choices, choicesEn: [...choices], answer,
    hint: "Dùng công thức " + rule, hintEn: "Use " + rule,
    steps: ["Công thức cho " + vi + " là " + rule, "Thay tham số được " + calculation, "Kết quả bằng " + result],
    stepsEn: ["Formula for the " + en + " is " + rule, "Substitute to get " + calculation, "The result is " + result]
  };
});
