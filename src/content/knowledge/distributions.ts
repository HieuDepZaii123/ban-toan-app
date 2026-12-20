import type { TopicKnowledge } from "./types.ts";

export const distributionsKnowledge: TopicKnowledge = {
  id: "distributions",
  tongQuat: {
    la: "Năm phân phối thường gặp gồm nhị thức, Poisson, chuẩn, đều và mũ. Mô phỏng bằng trình sinh ngẫu nhiên có hạt giống giúp quan sát tần suất tiến gần xác suất lý thuyết khi tăng số lượt lặp.",
    dungDe: "Dùng để mô hình số thành công trong n phép thử, số sự kiện trong khoảng thời gian, sai số đo, kết quả đồng khả năng trên một đoạn và thời gian chờ giữa các sự kiện.",
    lienHe: "Nối với Xác suất nâng cao qua biến ngẫu nhiên và kỳ vọng, với Thống kê mô tả qua trung bình và phương sai mẫu."
  },
  canBiet: [
    "Phép thử Bernoulli độc lập và xác suất thành công p.",
    "Kỳ vọng E(X) và phương sai Var(X) của biến ngẫu nhiên.",
    "Histogram tần số và cách đọc tần suất tương đối."
  ],
  sections: [
    {
      title: "Các phân phối rời rạc",
      items: [
        { kind: "dinh-nghia", title: "Nhị thức", text: "Số thành công X trong n phép thử Bernoulli độc lập, cùng xác suất p, có E(X)=np và Var(X)=np(1−p)." },
        { kind: "dinh-nghia", title: "Poisson", text: "Poisson(λ) mô hình số sự kiện trong khoảng cố định khi chúng xảy ra độc lập với cường độ λ. E(X)=Var(X)=λ." },
        { kind: "vi-du", text: "Với n=10, p=0,5 thì E(X)=5 và Var(X)=2,5; mô phỏng 500 lượt cho tần suất gần các giá trị này." }
      ]
    },
    {
      title: "Các phân phối liên tục",
      items: [
        { kind: "dinh-nghia", title: "Chuẩn", text: "N(μ, σ²) có mật độ đối xứng quanh μ, E(X)=μ và Var(X)=σ². Quy tắc 68–95–99,7 mô tả xác suất trong một, hai, ba độ lệch chuẩn." },
        { kind: "dinh-nghia", title: "Đều và mũ", text: "U(a,b) có E(X)=(a+b)/2 và Var(X)=(b−a)²/12. Exponential(rate) có E(X)=1/rate và Var(X)=1/rate²." },
        { kind: "luu-y", title: "Hạt giống", text: "Cùng hạt giống cho cùng dãy mẫu, giúp kiểm chứng lại kết quả. Đổi hạt giống chỉ đổi dãy mẫu, không đổi phân phối lý thuyết." }
      ]
    },
    {
      title: "Đối chiếu mô phỏng với lý thuyết",
      items: [
        { kind: "cach-lam", title: "Đọc histogram", text: "Chiều cao cột là tần số. Chia cho số lượt lặp để được tần suất tương đối, tiến gần xác suất khi số lượt lớn." },
        { kind: "cong-thuc", title: "Sai số chuẩn của trung bình mẫu", text: "Trung bình của N giá trị độc lập có độ lệch chuẩn bằng √Var(X)/√N, nên tăng lượt lặp làm trung bình mẫu ổn định hơn." }
      ]
    }
  ],
  canNho: ["Nhị thức đếm số lần thành công trong số phép thử cố định.", "Với phân phối liên tục, xác suất trên một khoảng là diện tích dưới đường mật độ."],
  lienQuan: [{id:"probability-advanced",vi:"Kỳ vọng và phương sai mô tả vị trí và độ phân tán."}],
  checks: [{expr:"12*(1/2)*(1-1/2)",expect:"3"}]
};
