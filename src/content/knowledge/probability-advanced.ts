// Generated from content-rust/src/library. Run npm run content:generate.
import type { TopicKnowledge } from "./types.ts";

export const probabilityAdvancedKnowledge: TopicKnowledge = {
  "id": "probability-advanced",
  "tongQuat": {
    "la": "Xác suất nâng cao mô tả hiện tượng ngẫu nhiên bằng biến ngẫu nhiên, phân phối, kỳ vọng và phương sai. Thay vì chỉ đếm kết quả như ở xác suất cơ bản, ta làm việc với hàm khối xác suất, hàm mật độ và các định lý giới hạn.",
    "dungDe": "Dùng để mô hình hóa dữ liệu ngẫu nhiên, tính kỳ vọng và độ phân tán, phân tích phân phối nhị thức hoặc chuẩn, và xấp xỉ các tổng mẫu lớn bằng định lý giới hạn trung tâm trong thống kê và khoa học dữ liệu.",
    "lienHe": "Nối với Xác suất ở cấp phổ thông, với Thống kê mô tả qua trung bình và phương sai mẫu, và với Giải tích nâng cao qua tích phân mật độ và tính kỳ vọng của biến liên tục."
  },
  "canBiet": [
    "Xác suất cơ bản, biến cố, phép thử và quy tắc cộng nhân xác suất.",
    "Tổng, trung bình, phương sai và ký hiệu tổng $\\sum$.",
    "Tích phân xác định ở mức cơ bản để đọc công thức mật độ liên tục."
  ],
  "sections": [
    {
      "title": "Biến ngẫu nhiên và phân phối",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Biến ngẫu nhiên",
          "text": "Biến ngẫu nhiên là một quy tắc gán mỗi kết quả của phép thử với một số thực. Biến rời rạc nhận các giá trị đếm được, còn biến liên tục nhận giá trị trên một khoảng với xác suất mô tả bởi mật độ."
        },
        {
          "kind": "dinh-nghia",
          "title": "Hàm khối xác suất",
          "text": "Với biến rời rạc $X$, hàm khối xác suất là $p(x)=P(X=x)$. Mọi giá trị $p(x)$ phải không âm và tổng trên tất cả giá trị có thể của $X$ bằng $1$."
        },
        {
          "kind": "dinh-nghia",
          "title": "Hàm mật độ",
          "text": "Với biến liên tục $X$, hàm mật độ $f(x)$ thỏa $f(x)\\ge0$ và $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$. Xác suất trên khoảng là tích phân của $f$ trên khoảng đó."
        },
        {
          "kind": "luu-y",
          "title": "Xác suất tại một điểm",
          "text": "Với biến liên tục, $P(X=a)=0$ cho mọi điểm $a$, nhưng điều đó không có nghĩa sự kiện không thể xảy ra trong thực tế. Xác suất dương xuất hiện trên các khoảng."
        },
        {
          "kind": "cach-lam",
          "title": "Kiểm tra phân phối",
          "text": "Với biến rời rạc, cộng tất cả xác suất và kiểm tra bằng $1$. Với biến liên tục, kiểm tra hàm không âm và tích phân toàn miền bằng $1$."
        },
        {
          "kind": "vi-du",
          "text": "Nếu $X$ nhận $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$ thì tổng xác suất là $1$, nên đây là một phân phối rời rạc hợp lệ."
        }
      ]
    },
    {
      "title": "Kỳ vọng và phương sai",
      "items": [
        {
          "kind": "cong-thuc",
          "title": "Kỳ vọng rời rạc",
          "text": "Với biến rời rạc $X$, kỳ vọng là $E[X]=\\sum_x xP(X=x)$ khi tổng hội tụ tuyệt đối. Kỳ vọng là giá trị trung bình theo trọng số xác suất."
        },
        {
          "kind": "cong-thuc",
          "title": "Phương sai",
          "text": "Phương sai là $\\operatorname{Var}(X)=E[(X-E[X])^2]=E[X^2]-(E[X])^2$. Giá trị này đo mức độ phân tán quanh kỳ vọng và luôn không âm."
        },
        {
          "kind": "tinh-chat",
          "title": "Biến đổi tuyến tính",
          "text": "Với hằng số $a,b$, ta có $E[aX+b]=aE[X]+b$ và $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$. Hằng số cộng không làm đổi phương sai."
        },
        {
          "kind": "luu-y",
          "title": "Kỳ vọng không phải mode",
          "text": "Kỳ vọng có thể không phải giá trị có xác suất lớn nhất và cũng có thể không nằm trong tập giá trị của biến rời rạc. Ví dụ xúc xắc đều có kỳ vọng $3{,}5$."
        },
        {
          "kind": "cach-lam",
          "title": "Tính phương sai nhanh",
          "text": "Tính $E[X]$, rồi tính $E[X^2]$ bằng cách nhân $x^2$ với xác suất, cuối cùng lấy hiệu $E[X^2]-(E[X])^2$. Kiểm tra kết quả không âm."
        },
        {
          "kind": "vi-du",
          "text": "Với phân phối $0,1,2$ có xác suất $0{,}2;0{,}5;0{,}3$, ta có $E[X]=1{,}1$, $E[X^2]=1{,}7$, nên $\\operatorname{Var}(X)=1{,}7-1{,}21=0{,}49$."
        }
      ]
    },
    {
      "title": "Phân phối nhị thức",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Thử Bernoulli",
          "text": "Thử Bernoulli chỉ có hai kết quả, thường gọi là thành công với xác suất $p$ và thất bại với xác suất $1-p$. Biến Bernoulli nhận giá trị $1$ hoặc $0$."
        },
        {
          "kind": "cong-thuc",
          "title": "Xác suất nhị thức",
          "text": "Nếu $X\\sim \\operatorname{Bin}(n,p)$ thì $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$ với $k=0,1,\\ldots,n$. Công thức giả định các phép thử độc lập và cùng xác suất thành công."
        },
        {
          "kind": "cong-thuc",
          "title": "Kỳ vọng và phương sai nhị thức",
          "text": "Với $X\\sim \\operatorname{Bin}(n,p)$, kỳ vọng là $E[X]=np$ và phương sai là $\\operatorname{Var}(X)=np(1-p)$. Các công thức này suy ra từ tổng các biến Bernoulli độc lập."
        },
        {
          "kind": "luu-y",
          "title": "Điều kiện áp dụng",
          "text": "Mô hình nhị thức chỉ đúng khi số phép thử cố định, mỗi phép thử có hai kết quả, các phép thử độc lập và xác suất $p$ không đổi. Thiếu một điều kiện là phải đổi mô hình."
        },
        {
          "kind": "vi-du",
          "text": "Với $X\\sim \\operatorname{Bin}(4,0{,}5)$, ta có $P(X=2)=\\binom{4}{2}(0{,}5)^4=6/16=3/8$."
        }
      ]
    },
    {
      "title": "Phân phối chuẩn",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Phân phối chuẩn",
          "text": "Biến $X$ có phân phối chuẩn $N(\\mu,\\sigma^2)$ nếu mật độ của nó là $f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$ với $\\sigma>0$."
        },
        {
          "kind": "tinh-chat",
          "title": "Đối xứng và tham số",
          "text": "Phân phối chuẩn đối xứng quanh $\\mu$. Tham số $\\mu$ quyết định vị trí trung tâm, còn $\\sigma$ quyết định độ dẹt hoặc độ tập trung của đường cong."
        },
        {
          "kind": "cong-thuc",
          "title": "Chuẩn hóa",
          "text": "Nếu $X\\sim N(\\mu,\\sigma^2)$ thì $Z=\\frac{X-\\mu}{\\sigma}\\sim N(0,1)$. Phép chuẩn hóa đưa mọi phân phối chuẩn về cùng dạng chuẩn tắc để tra bảng hoặc tính xấp xỉ."
        },
        {
          "kind": "luu-y",
          "title": "Quy tắc 68–95–99,7",
          "text": "Với phân phối chuẩn, khoảng một độ lệch chuẩn quanh trung bình chứa khoảng $68\\%$ giá trị, hai độ lệch chuẩn khoảng $95\\%$, và ba độ lệch chuẩn khoảng $99{,}7\\%$. Đây là xấp xỉ thực nghiệm quen dùng."
        },
        {
          "kind": "cach-lam",
          "title": "Tính xác suất chuẩn",
          "text": "Đưa giá trị về biến chuẩn hóa $Z$, xác định khoảng tương ứng trên phân phối chuẩn tắc, rồi dùng bảng hoặc phần mềm. Luôn kiểm tra lại hướng bất đẳng thức."
        },
        {
          "kind": "vi-du",
          "text": "Với $X\\sim N(10,4)$ và $x=14$, ta có $\\sigma=2$ nên $Z=(14-10)/2=2$. Giá trị này nằm hai độ lệch chuẩn phía trên trung bình."
        }
      ]
    },
    {
      "title": "Định lý giới hạn trung tâm",
      "items": [
        {
          "kind": "dinh-ly",
          "title": "CLT",
          "text": "Định lý giới hạn trung tâm nói rằng tổng hoặc trung bình của nhiều biến ngẫu nhiên độc lập, cùng phân phối và có phương sai hữu hạn sẽ có phân phối xấp xỉ chuẩn khi kích thước mẫu đủ lớn."
        },
        {
          "kind": "tinh-chat",
          "title": "Ý nghĩa thực hành",
          "text": "CLT giải thích vì sao phân phối chuẩn xuất hiện thường xuyên trong thống kê mẫu. Nó cho phép dùng xấp xỉ chuẩn cho trung bình mẫu ngay cả khi dữ liệu gốc không chuẩn, với điều kiện phù hợp."
        },
        {
          "kind": "luu-y",
          "title": "Không áp dụng mù quáng",
          "text": "CLT cần giả thiết độc lập, cùng phân phối và phương sai hữu hạn. Với mẫu nhỏ, phân phối rất lệch hoặc đuôi nặng, xấp xỉ chuẩn có thể kém chính xác."
        },
        {
          "kind": "cach-lam",
          "title": "Dùng CLT",
          "text": "Tính trung bình và độ lệch chuẩn của trung bình mẫu, chuẩn hóa biến quan tâm, rồi dùng phân phối chuẩn tắc. Luôn nêu rõ đây là xấp xỉ khi mẫu hữu hạn."
        },
        {
          "kind": "vi-du",
          "text": "Nếu tung đồng xu công bằng $100$ lần, số mặt ngửa có phân phối nhị thức nhưng có thể xấp xỉ chuẩn với trung bình $50$ và phương sai $25$."
        }
      ]
    },
    {
      "title": "Học máy và xác suất",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Hợp lý cực đại",
          "text": "Với các quan sát độc lập cùng mô hình, $L(\\theta)=\\prod_i p_\\theta(x_i)$. Ở đây p là hàm khối xác suất cho dữ liệu rời rạc hoặc mật độ cho dữ liệu liên tục. Khi các thừa số dương, logarit biến tích thành tổng và bảo toàn thứ tự."
        },
        {
          "kind": "cong-thuc",
          "title": "Entropy chéo",
          "text": "Dùng logarit tự nhiên. Với nhãn chỉ báo y và xác suất dự đoán p, entropy chéo là $H=-\\sum_i y_i\\ln p_i$. Khi chỉ có một lớp đúng c, $H=-\\ln p_c$ nếu $p_c>0$. Khi xác suất lớp đúng tiến về 0, mất mát tăng không bị chặn."
        },
        {
          "kind": "dinh-ly",
          "title": "Bayes cho bộ phân loại",
          "text": "Với dữ liệu rời rạc và $P(x)>0$, công thức Bayes cho $P(C\\mid x)=P(x\\mid C)P(C)/P(x)$ khi $P(C)>0$. Nếu mọi lỗi phân loại có cùng chi phí, chọn một lớp có xác suất hậu nghiệm lớn nhất sẽ giảm thiểu xác suất sai tại x."
        },
        {
          "kind": "cach-lam",
          "title": "Đánh giá mô hình",
          "text": "Ước lượng tham số trên tập huấn luyện, chọn mô hình bằng tập xác thực hoặc kiểm định chéo. Giữ riêng tập kiểm tra để đánh giá cuối cùng. Chênh lệch lớn giữa hai kết quả có thể do học quá khớp hoặc do phân phối dữ liệu thay đổi."
        },
        {
          "kind": "luu-y",
          "title": "So với đường cơ sở",
          "text": "Nếu lớp chiếm đa số lúc huấn luyện cũng chiếm $80\\%$ tập kiểm tra thì luôn chọn lớp đó đạt $80\\%$. Mô hình đạt $85\\%$ chỉ hơn mốc này $5$ điểm phần trăm. Cần xem riêng tỉ lệ phát hiện lớp thiểu số."
        },
        {
          "kind": "vi-du",
          "title": "Cái giá của một dự đoán sai đầy tự tin",
          "text": "Xác suất dự đoán cho lớp đúng là 0,9 thì $-\\ln(0{,}9)\\approx0{,}105$. Nếu giảm xuống 0,1 thì $-\\ln(0{,}1)\\approx2{,}303$. Tỉ số hai mức mất mát xấp xỉ 21,85."
        }
      ]
    }
  ],
  "canNho": [
    "Phân phối rời rạc có tổng xác suất bằng $1$; mật độ liên tục có tích phân toàn miền bằng $1$.",
    "Với biến liên tục, $P(X=a)=0$ nhưng xác suất trên khoảng có thể dương.",
    "Kỳ vọng rời rạc $E[X]=\\sum xP(X=x)$ và phương sai $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
    "Kỳ vọng là trung bình có trọng số, không nhất thiết là giá trị xuất hiện nhiều nhất.",
    "Nếu $X\\sim \\operatorname{Bin}(n,p)$ thì $E[X]=np$ và $\\operatorname{Var}(X)=np(1-p)$.",
    "Chuẩn hóa phân phối chuẩn bằng $Z=\\frac{X-\\mu}{\\sigma}$ khi $\\sigma>0$.",
    "Giữ dữ liệu quan sát cố định và thay đổi tham số để cực đại hóa hàm hợp lý. Với hàm hợp lý dương, lấy logarit không làm đổi tập điểm cực đại toàn cục.",
    "Khi có một lớp đúng và xác suất dự đoán cho lớp đó là $p>0$, mất mát entropy chéo dùng logarit tự nhiên bằng $-\\ln p$."
  ],
  "lienQuan": [
    {
      "id": "probability",
      "vi": "Xác suất cơ bản cung cấp phép đếm, biến cố và quy tắc cộng nhân trước khi dùng biến ngẫu nhiên."
    },
    {
      "id": "thong-ke",
      "vi": "Thống kê mô tả dùng trung bình, phương sai và tương quan để tóm tắt dữ liệu quan sát."
    },
    {
      "id": "calculus-advanced",
      "vi": "Giải tích nâng cao cung cấp tích phân và giới hạn để xử lý mật độ và định lý giới hạn."
    }
  ],
  "checks": [
    {
      "expr": "log(Rational(1,10))",
      "expect": "-log(10)"
    },
    {
      "expr": "log(Rational(9,10))",
      "expect": "log(9)-log(10)"
    },
    {
      "expr": "Rational(85,100)-Rational(80,100)",
      "expect": "Rational(1,20)"
    },
    {
      "expr": "Rational(9,10)*Rational(8,10)*Rational(7,10)",
      "expect": "Rational(63,125)"
    },
    {
      "expr": "Integer(0)*Rational(1,5) + Integer(1)*Rational(1,2) + Integer(2)*Rational(3,10)",
      "expect": "Rational(11,10)"
    },
    {
      "expr": "Rational(17,10) - Rational(121,100)",
      "expect": "Rational(49,100)"
    },
    {
      "expr": "binomial(4,2)*Rational(1,16)",
      "expect": "Rational(3,8)"
    },
    {
      "expr": "Rational(14-10,2)",
      "expect": "2"
    },
    {
      "expr": "Integer(10)*Rational(1,2)",
      "expect": "5"
    },
    {
      "expr": "Integer(10)*Rational(1,2)*Rational(1,2)",
      "expect": "Rational(5,2)"
    },
    {
      "expr": "Rational(1,5)+Rational(1,2)+Rational(3,10)",
      "expect": "1"
    },
    {
      "expr": "Integer(3)*Rational(1,2)*Rational(1,2)",
      "expect": "Rational(3,4)"
    }
  ]
};
