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
        { kind: "vi-du", text: "Với n=10 và p=0,5, kỳ vọng bằng 5 và phương sai bằng 2,5. Sau 500 lượt, hãy so sánh hai đại lượng này với trung bình và phương sai thực nghiệm." }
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
        { kind: "cach-lam", title: "Đọc histogram", text: "Khi chiều cao cột biểu thị số lần xuất hiện, chia số đó cho tổng số lượt để tìm tần suất tương đối. Trên biểu đồ mật độ, hãy đọc diện tích của cột." },
        { kind: "cong-thuc", title: "Sai số chuẩn của trung bình mẫu", text: "Với N quan sát độc lập cùng phân phối có phương sai hữu hạn, độ lệch chuẩn của trung bình mẫu bằng √Var(X)/√N. Tăng gấp bốn số quan sát sẽ giảm một nửa sai số chuẩn." },
        {
  "kind": "luu-y",
  "text": "Khi tăng số lượt, sai lệch có thể lớn hơn ở một lần chạy cụ thể. Hội tụ không có nghĩa là khoảng cách đến giá trị lý thuyết giảm sau từng lượt. Hãy so sánh nhiều lần chạy độc lập thay vì chọn kết quả gần nhất."
}
      ]
    },
    {
  "title": "Chọn mô hình từ cách thu thập dữ liệu",
  "items": [
    {
      "kind": "cach-lam",
      "text": "Trước khi chọn công thức, hãy mô tả một quan sát và ghi đơn vị của nó. Số khách đến trong một giờ là biến đếm. Khoảng thời gian từ lúc mở cửa đến khi gặp khách đầu tiên là biến liên tục dù cả hai được ghi tại cùng một quầy."
    },
    {
      "kind": "luu-y",
      "text": "Rút thẻ không hoàn lại làm thay đổi thành phần hộp. Xác suất ở lượt thứ hai phụ thuộc vào màu vừa rút. Nếu biết số thẻ từng màu, hãy dùng phân phối siêu bội để đếm số thẻ cùng màu trong mẫu ngẫu nhiên không hoàn lại."
    },
    {
      "kind": "cong-thuc",
      "text": "Trong n phép thử độc lập cùng xác suất thành công p, xác suất không lần nào thành công là $(1-p)^n$. Biến cố đối cho xác suất thành công ít nhất một lần bằng $1-(1-p)^n$. Công thức vẫn đúng khi p bằng không hoặc một và n là số nguyên dương."
    },
    {
      "kind": "vi-du",
      "text": "Tung ba lần độc lập một đồng xu cân đối. Trong tám dãy kết quả đồng khả năng, chỉ dãy gồm toàn mặt sấp không có mặt ngửa. Xác suất có ít nhất một mặt ngửa bằng $7/8$. Muốn có đúng một mặt ngửa thì chỉ có ba dãy phù hợp."
    },
    {
      "kind": "cong-thuc",
      "text": "Khi các lượt đến tuân theo quá trình Poisson đồng nhất với tốc độ r trên một đơn vị thời gian, số lượt trong khoảng dài t có tham số $rt$. Kỳ vọng và phương sai của số lượt đều bằng tham số này. Cần đo t theo đúng đơn vị của tốc độ."
    },
    {
      "kind": "vi-du",
      "text": "Một quầy có trung bình 6 lượt khách mỗi giờ theo mô hình Poisson đồng nhất. Trong 20 phút, số lượt kỳ vọng là 2. Xác suất không có khách trong khoảng ấy bằng $e^{-2}$. Kỳ vọng bằng hai không bắt buộc quầy phải đón đúng hai người."
    },
    {
      "kind": "luu-y",
      "text": "Khi có giờ cao điểm, tốc độ trung bình cả ngày có thể che mất khác biệt giữa các khung giờ. Hãy kiểm tra số lượt theo từng khoảng dài bằng nhau trước khi áp dụng cùng một tốc độ cho mọi thời điểm."
    }
  ]
},
{
  "title": "Từ mật độ đến xác suất trên một khoảng",
  "items": [
    {
      "kind": "dinh-nghia",
      "text": "Mật độ mô tả mức tập trung của xác suất quanh một điểm. Với biến có mật độ, xác suất tại một điểm riêng lẻ bằng không. Muốn tính xác suất đo được một giá trị sau khi làm tròn, hãy xét cả khoảng làm tròn về giá trị đó."
    },
    {
      "kind": "cong-thuc",
      "text": "Với phân phối đều liên tục trên đoạn từ a đến b và a nhỏ hơn b, xác suất thuộc đoạn con từ c đến d là $(d-c)/(b-a)$. Nếu khoảng hỏi vượt ra ngoài miền giá trị thì trước hết phải lấy phần giao với đoạn ban đầu."
    },
    {
      "kind": "vi-du",
      "text": "Thời gian chờ phân phối đều từ 0 đến 10 phút. Khoảng từ 8 đến 12 phút chỉ giao miền giá trị ở đoạn từ 8 đến 10. Độ dài phần giao là 2 phút nên xác suất bằng $1/5$. Việc lấy cả bốn phút sẽ làm kết quả lớn gấp đôi."
    },
    {
      "kind": "cach-lam",
      "text": "Với biến chuẩn có độ lệch chuẩn dương, trừ trung bình khỏi từng đầu mút rồi chia cho độ lệch chuẩn. Tra hàm phân phối chuẩn tắc tại hai giá trị mới. Lấy kết quả ở cận trên trừ kết quả ở cận dưới."
    },
    {
      "kind": "luu-y",
      "text": "Trong ký hiệu chuẩn dùng phương sai làm tham số thứ hai, phải lấy căn bậc hai của tham số đó trước khi chuẩn hóa. Có thể kiểm tra bằng đơn vị vì độ lệch chuẩn cùng đơn vị với biến quan sát còn phương sai mang đơn vị bình phương."
    },
    {
      "kind": "vi-du",
      "text": "Một biến chuẩn có trung bình 5 và phương sai 4 nên độ lệch chuẩn bằng 2. Hai cận 3 và 7 đổi thành âm một và một. Diện tích ở giữa xấp xỉ 68,27 phần trăm, không phải xác suất của riêng giá trị trung bình."
    },
    {
      "kind": "cong-thuc",
      "text": "Với thời gian chờ mũ có tốc độ r dương, xác suất chờ lâu hơn t bằng $e^{-rt}$ khi t không âm. Nếu chuyển từ giờ sang phút, số đo thời gian nhân với sáu mươi còn tốc độ phải chia cho sáu mươi để tích không đổi."
    },
    {
      "kind": "luu-y",
      "text": "Tham số tốc độ và thời gian chờ trung bình là nghịch đảo của nhau. Đọc kỹ quy ước của công cụ mô phỏng trước khi nhập số liệu. Nhập thời gian trung bình vào ô tốc độ có thể làm đảo ngược cả xu hướng dự đoán."
    }
  ]
}
  ],
  canNho: [
  "Biến đếm nhận giá trị nguyên không âm.",
  "Khi lấy mẫu không hoàn lại, cần kiểm tra sự phụ thuộc.",
  "Tốc độ và thời gian phải dùng đơn vị tương ứng.",
  "Độ lệch chuẩn là căn bậc hai của phương sai."
,"Nhị thức đếm số lần thành công trong số phép thử cố định.", "Với phân phối liên tục, xác suất trên một khoảng là diện tích dưới đường mật độ."],
  lienQuan: [{
  "id": "probability",
  "vi": "Biến cố đối giúp tính xác suất ít nhất một lần."
},{id:"probability-advanced",vi:"Kỳ vọng và phương sai mô tả vị trí và độ phân tán."}],
  checks: [
  {
    "expr": "10/2",
    "expect": "5"
  },
  {
    "expr": "10/4",
    "expect": "5/2"
  },
  {
    "expr": "1-(1/2)**3",
    "expect": "7/8"
  },
  {
    "expr": "6*20/60",
    "expect": "2"
  },
  {
    "expr": "exp(-6/3)",
    "expect": "exp(-2)"
  },
  {
    "expr": "(10-8)/10",
    "expect": "1/5"
  },
  {
    "expr": "sqrt(4)",
    "expect": "2"
  },
  {
    "expr": "(3-5)/2",
    "expect": "-1"
  },
  {
    "expr": "(7-5)/2",
    "expect": "1"
  }
,{expr:"12*(1/2)*(1-1/2)",expect:"3"}]
};
