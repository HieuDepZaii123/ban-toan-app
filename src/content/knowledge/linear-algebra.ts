// Generated from content-rust/src/library. Run npm run content:generate.
import type { TopicKnowledge } from "./types.ts";

export const linearAlgebraKnowledge: TopicKnowledge = {
  "id": "linear-algebra",
  "tongQuat": {
    "la": "Đại số tuyến tính là ngành nghiên cứu vectơ, ma trận, không gian vectơ và các ánh xạ tuyến tính. Đối tượng trung tâm là hệ phương trình tuyến tính, được viết gọn dưới dạng $Ax=b$ để có thể phân tích bằng hạng, định thức và phép biến đổi sơ cấp.",
    "dungDe": "Dùng để giải hệ phương trình tuyến tính, kiểm tra ma trận có khả nghịch hay không, tìm giá trị riêng, phân tích độc lập tuyến tính và mô tả các phép biến đổi hình học như quay, co giãn hay chiếu trong không gian nhiều chiều.",
    "lienHe": "Nối với Vectơ và ma trận ở cấp phổ thông, với Hình giải tích qua tọa độ và phương trình đường, và với Xác suất nâng cao qua kỳ vọng, hiệp phương sai và các mô hình tuyến tính trong dữ liệu."
  },
  "canBiet": [
    "Phép cộng, nhân số thực và quy tắc dấu trong các biểu thức đại số.",
    "Khái niệm vectơ, tọa độ và tích vô hướng trong mặt phẳng hoặc không gian.",
    "Cách giải hệ hai ẩn bằng phương pháp thế hoặc cộng đại số."
  ],
  "sections": [
    {
      "title": "Ma trận và phép toán",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Ma trận",
          "text": "Ma trận cỡ $m\\times n$ là một bảng gồm $m$ hàng và $n$ cột các số thực hoặc số phức. Phần tử ở hàng $i$, cột $j$ được ký hiệu $a_{ij}$, và hai ma trận bằng nhau khi cùng cỡ và mọi phần tử tương ứng bằng nhau."
        },
        {
          "kind": "cong-thuc",
          "title": "Cộng ma trận",
          "text": "Nếu $A$ và $B$ cùng cỡ $m\\times n$ thì $(A+B)_{ij}=a_{ij}+b_{ij}$. Phép cộng thực hiện theo từng vị trí, nên ma trận khác cỡ không được cộng với nhau."
        },
        {
          "kind": "cong-thuc",
          "title": "Nhân ma trận",
          "text": "Nếu $A$ cỡ $m\\times n$ và $B$ cỡ $n\\times p$ thì $(AB)_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}$. Phép nhân chỉ xác định khi số cột của $A$ bằng số hàng của $B$."
        },
        {
          "kind": "tinh-chat",
          "title": "Không giao hoán",
          "text": "Nói chung $AB\\neq BA$, ngay cả khi cả hai tích đều xác định. Vì thế khi biến đổi phương trình ma trận phải giữ đúng thứ tự nhân trái hoặc nhân phải."
        },
        {
          "kind": "luu-y",
          "title": "Thứ tự nhân",
          "text": "Phép nhân ma trận không giao hoán là lỗi phổ biến. Khi rút gọn $AX=B$, chỉ được nhân $A^{-1}$ về đúng phía có $A$, và chỉ khi $A^{-1}$ tồn tại."
        },
        {
          "kind": "vi-du",
          "text": "Với $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$, phần tử $(1,1)$ của $AB$ là $1\\cdot2+2\\cdot1=4$."
        }
      ]
    },
    {
      "title": "Định thức và ma trận nghịch đảo",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Định thức",
          "text": "Định thức là một số gắn với ma trận vuông, ký hiệu $\\det(A)$ hoặc $|A|$. Với ma trận $2\\times2$, $\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$."
        },
        {
          "kind": "tinh-chat",
          "title": "Điều kiện khả nghịch",
          "text": "Ma trận vuông $A$ khả nghịch khi và chỉ khi $\\det(A)\\neq0$. Khi đó tồn tại $A^{-1}$ sao cho $AA^{-1}=A^{-1}A=I$."
        },
        {
          "kind": "cong-thuc",
          "title": "Nghịch đảo 2x2",
          "text": "Nếu $ad-bc\\neq0$ thì $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$. Công thức này chỉ áp dụng cho ma trận $2\\times2$."
        },
        {
          "kind": "luu-y",
          "title": "Định thức bằng 0",
          "text": "Khi $\\det(A)=0$, ma trận suy biến, không tự kết luận hệ $Ax=b$ vô nghiệm. Cần xét thêm vế phải để phân biệt vô nghiệm và vô số nghiệm."
        },
        {
          "kind": "cach-lam",
          "title": "Kiểm tra nhanh 2x2",
          "text": "Tính $ad-bc$ trước. Nếu khác $0$, ma trận có nghịch đảo và hệ tương ứng có nghiệm duy nhất; nếu bằng $0$, chuyển sang xét hạng hoặc tỉ lệ hàng."
        },
        {
          "kind": "vi-du",
          "text": "Ma trận $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$ có định thức $2\\cdot3-1\\cdot5=1$, nên nó khả nghịch."
        }
      ]
    },
    {
      "title": "Hệ phương trình tuyến tính",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Hệ tuyến tính",
          "text": "Hệ phương trình tuyến tính là tập các phương trình bậc nhất đối với các ẩn. Dạng ma trận là $Ax=b$, trong đó $A$ là ma trận hệ số, $x$ là vectơ ẩn và $b$ là vectơ vế phải."
        },
        {
          "kind": "dinh-ly",
          "title": "Nghiệm duy nhất",
          "text": "Nếu $A$ là ma trận vuông và $\\det(A)\\neq0$ thì hệ $Ax=b$ có nghiệm duy nhất $x=A^{-1}b$. Đây là hệ quả trực tiếp của sự tồn tại ma trận nghịch đảo."
        },
        {
          "kind": "cach-lam",
          "title": "Khử Gauss",
          "text": "Dùng phép biến đổi sơ cấp trên hàng để đưa ma trận bổ sung $[A|b]$ về dạng bậc thang. Từ đó đọc nghiệm, hoặc kết luận vô nghiệm nếu xuất hiện hàng mâu thuẫn."
        },
        {
          "kind": "luu-y",
          "title": "Hàng mâu thuẫn",
          "text": "Nếu sau biến đổi xuất hiện hàng $[0\\;\\cdots\\;0\\;|\\;c]$ với $c\\neq0$ thì hệ vô nghiệm. Nếu có ẩn tự do và không mâu thuẫn thì hệ có vô số nghiệm."
        },
        {
          "kind": "vi-du",
          "text": "Hệ $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$ cho $2x=6$, suy ra $x=3$ và $y=1$. Thay lại thấy cả hai phương trình đều thỏa."
        }
      ]
    },
    {
      "title": "Không gian vectơ và độc lập tuyến tính",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Tổ hợp tuyến tính",
          "text": "Vectơ $v$ là tổ hợp tuyến tính của $v_1,\\ldots,v_k$ nếu tồn tại các vô hướng $c_1,\\ldots,c_k$ sao cho $v=c_1v_1+\\cdots+c_kv_k$. Khái niệm này dùng để mô tả cách sinh ra vectơ mới từ một họ vectơ."
        },
        {
          "kind": "dinh-nghia",
          "title": "Độc lập tuyến tính",
          "text": "Họ $v_1,\\ldots,v_k$ độc lập tuyến tính nếu $c_1v_1+\\cdots+c_kv_k=0$ chỉ xảy ra khi $c_1=\\cdots=c_k=0$. Nếu có hệ số không tầm thường thì họ phụ thuộc tuyến tính."
        },
        {
          "kind": "tinh-chat",
          "title": "Cơ sở và chiều",
          "text": "Một cơ sở của không gian vectơ là họ độc lập tuyến tính sinh ra toàn bộ không gian. Số vectơ trong mọi cơ sở của cùng một không gian hữu hạn chiều đều bằng nhau và gọi là chiều."
        },
        {
          "kind": "luu-y",
          "title": "Đếm vectơ chưa đủ",
          "text": "Có đúng $n$ vectơ trong không gian $n$ chiều chưa bảo đảm chúng là cơ sở. Cần kiểm tra độc lập tuyến tính hoặc kiểm tra định thức ma trận tạo bởi các vectơ cột."
        },
        {
          "kind": "cach-lam",
          "title": "Kiểm tra phụ thuộc",
          "text": "Xếp các vectơ thành cột của ma trận và giải hệ thuần nhất. Nếu chỉ có nghiệm tầm thường thì độc lập tuyến tính; nếu có nghiệm tự do thì phụ thuộc."
        },
        {
          "kind": "vi-du",
          "text": "Vì $(2,4)=2(1,2)$ nên hai vectơ $(1,2)$ và $(2,4)$ phụ thuộc tuyến tính trong $\\mathbb{R}^2$."
        }
      ]
    },
    {
      "title": "Giá trị riêng và vectơ riêng",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Giá trị riêng",
          "text": "Số $\\lambda$ là giá trị riêng của ma trận vuông $A$ nếu tồn tại vectơ $v\\neq0$ sao cho $Av=\\lambda v$. Vectơ $v$ khi đó gọi là vectơ riêng ứng với $\\lambda$."
        },
        {
          "kind": "cong-thuc",
          "title": "Đa thức đặc trưng",
          "text": "Giá trị riêng là nghiệm của phương trình đặc trưng $\\det(A-\\lambda I)=0$. Đây là công cụ chuẩn để tìm giá trị riêng của ma trận vuông cỡ nhỏ."
        },
        {
          "kind": "tinh-chat",
          "title": "Ma trận đường chéo",
          "text": "Nếu $A$ là ma trận đường chéo thì các phần tử trên đường chéo chính là giá trị riêng. Các vectơ cơ sở chuẩn tương ứng thường là vectơ riêng."
        },
        {
          "kind": "luu-y",
          "title": "Vectơ riêng khác 0",
          "text": "Vectơ không không được chấp nhận là vectơ riêng, vì khi đó $A0=\\lambda0$ đúng với mọi $\\lambda$ và không mang thông tin về ma trận."
        },
        {
          "kind": "cach-lam",
          "title": "Quy trình tìm giá trị riêng",
          "text": "Viết $A-\\lambda I$, tính định thức, giải phương trình đặc trưng để được $\\lambda$, rồi giải $(A-\\lambda I)v=0$ để tìm vectơ riêng tương ứng."
        },
        {
          "kind": "vi-du",
          "text": "Với $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$, phương trình đặc trưng là $(3-\\lambda)(5-\\lambda)=0$, nên giá trị riêng là $3$ và $5$."
        }
      ]
    },
    {
      "title": "Toán của học máy",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Dữ liệu là ma trận",
          "text": "Xếp mỗi mẫu thành một hàng của ma trận $X\\in\\mathbb R^{n\\times d}$. Có $n$ mẫu và $d$ đặc trưng. Với một cột trọng số $w\\in\\mathbb R^d$, tích $Xw$ có một giá trị cho mỗi mẫu."
        },
        {
          "kind": "cong-thuc",
          "title": "Lớp tuyến tính",
          "text": "Với một đầu ra và độ lệch vô hướng $b$, dự đoán là $\\hat y=Xw+b\\mathbf1_n$, trong đó $\\mathbf1_n$ gồm toàn số 1. Khi giữ các đặc trưng khác cố định, tăng đặc trưng thứ j thêm một đơn vị làm dự đoán thay đổi một lượng $w_j$."
        },
        {
          "kind": "tinh-chat",
          "title": "Tích vô hướng và độ tương đồng",
          "text": "Tích vô hướng $u\\cdot v=\\sum_i u_iv_i$ phụ thuộc cả hướng lẫn độ dài. Với hai vectơ khác 0, độ tương đồng cosin là $\\frac{u\\cdot v}{\\|u\\|\\|v\\|}$. Nhân một vectơ với số dương giữ nguyên cosin, nhưng thường đổi tích vô hướng."
        },
        {
          "kind": "cach-lam",
          "title": "Hồi quy bình phương nhỏ nhất",
          "text": "Gộp hệ số tự do vào ma trận thiết kế bằng một cột toàn số 1 nếu cần. Cực tiểu hóa $\\|Xw-y\\|_2^2$ dẫn đến $X^T(Xw-y)=0$. Nếu các cột độc lập tuyến tính thì nghiệm duy nhất là $w=(X^TX)^{-1}X^Ty$. Khi phụ thuộc tuyến tính, giả nghịch đảo cho nghiệm có chuẩn nhỏ nhất."
        },
        {
          "kind": "cach-lam",
          "title": "Giảm chiều bằng SVD",
          "text": "Phân rã $X=U\\Sigma V^T$. Giữ $k$ giá trị kỳ dị lớn nhất cùng các vectơ kỳ dị tương ứng cho một xấp xỉ tốt nhất có hạng không quá $k$ theo chuẩn Frobenius. Khi dùng SVD cho phân tích thành phần chính, trước hết trừ trung bình từng cột."
        },
        {
          "kind": "luu-y",
          "title": "Chuẩn hoá và số điều kiện",
          "text": "Chênh lệch lớn về thang đo có thể làm bài toán nhạy với nhiễu. Chuẩn hóa có thể giúp, song các cột gần phụ thuộc vẫn gây khó khăn. Hãy tách dữ liệu trước, ước lượng tham số chuẩn hóa trên tập huấn luyện rồi dùng lại chúng cho tập kiểm tra."
        },
        {
          "kind": "vi-du",
          "title": "Một bước dự đoán",
          "text": "Với $X=\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}$ và $w=(4,5)^T$, ta có $Xw=(14,19)^T$. Xét riêng ba điểm $(1,1),(2,2),(3,2)$. Đường thẳng bình phương nhỏ nhất là $\\hat y=\\frac23+\\frac12x$. Các sai lệch dự đoán trừ quan sát là $(1,-2,1)/6$. Tổng sai lệch và tổng sai lệch nhân với hoành độ đều bằng 0."
        }
      ]
    }
  ],
  "canNho": [
    "Nhân ma trận chỉ xác định khi số cột của ma trận trái bằng số hàng của ma trận phải.",
    "Phép nhân ma trận nói chung không giao hoán: $AB$ có thể khác $BA$.",
    "Với ma trận $2\\times2$, $\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.",
    "Ma trận vuông khả nghịch khi và chỉ khi định thức khác $0$.",
    "Khi $\\det(A)=0$, chưa kết luận hệ vô nghiệm; cần xét hạng hoặc ma trận bổ sung.",
    "Giá trị riêng thỏa $\\det(A-\\lambda I)=0$ và vectơ riêng phải khác vectơ không.",
    "Dự đoán trên n mẫu với hệ số tự do chung có dạng $\\hat y=Xw+b\\mathbf1_n$. Kiểm tra số hàng của X bằng số phần tử của vectơ đích.",
    "Khi $X^TX$ khả nghịch, nghiệm bình phương nhỏ nhất là $w=(X^TX)^{-1}X^Ty$. Nếu không, có thể dùng giả nghịch đảo của X."
  ],
  "lienQuan": [
    {
      "id": "vector",
      "vi": "Vectơ và ma trận cung cấp nền tảng về độ dài, tích vô hướng và định thức ở mức phổ thông."
    },
    {
      "id": "analytic",
      "vi": "Hình giải tích dùng tọa độ và vectơ pháp tuyến để mô tả đường, mặt và khoảng cách."
    },
    {
      "id": "probability-advanced",
      "vi": "Xác suất nâng cao dùng ma trận hiệp phương sai và mô hình tuyến tính khi xử lý dữ liệu."
    }
  ],
  "checks": [
    {
      "expr": "Integer(1)*Integer(2)+Integer(2)*Integer(1)",
      "expect": "4"
    },
    {
      "expr": "1*4+2*5",
      "expect": "14"
    },
    {
      "expr": "1*4+3*5",
      "expect": "19"
    },
    {
      "expr": "3*Rational(2,3)+6*Rational(1,2)",
      "expect": "5"
    },
    {
      "expr": "6*Rational(2,3)+14*Rational(1,2)",
      "expect": "11"
    },
    {
      "expr": "det(Matrix([[3,6],[6,14]]))",
      "expect": "6"
    },
    {
      "expr": "Rational(7,1)/sqrt(5*10)",
      "expect": "7/sqrt(50)"
    },
    {
      "expr": "Integer(2)*Integer(3)-Integer(1)*Integer(5)",
      "expect": "1"
    },
    {
      "expr": "Integer(1)*Integer(4)-Integer(2)*Integer(3)",
      "expect": "-2"
    },
    {
      "expr": "Integer(1)*Integer(2)+Integer(2)*Integer(1)",
      "expect": "4"
    },
    {
      "expr": "Integer(3)+Integer(1)",
      "expect": "4"
    },
    {
      "expr": "Integer(3)-Integer(1)",
      "expect": "2"
    },
    {
      "expr": "Integer(3)*Integer(5)-Integer(0)*Integer(0)",
      "expect": "15"
    },
    {
      "expr": "Rational(1,1)*(Integer(1)*Integer(4)-Integer(2)*Integer(2))",
      "expect": "0"
    },
    {
      "expr": "Integer(1)+Integer(3)",
      "expect": "4"
    }
  ]
};
