// Generated from content-rust/src/library. Run npm run content:generate.
import type { TopicKnowledge } from "./types.ts";

export const calculusAdvancedKnowledge: TopicKnowledge = {
  "id": "calculus-advanced",
  "tongQuat": {
    "la": "Giải tích nâng cao mở rộng các ý tưởng của giới hạn, đạo hàm và tích phân sang chuỗi vô hạn, hàm nhiều biến và tích phân bội. Trọng tâm là hiểu điều kiện hội tụ, cách đạo hàm theo từng biến và cách tính tích phân lặp trên miền phẳng hoặc không gian.",
    "dungDe": "Dùng để xét hội tụ chuỗi, xấp xỉ hàm, tính đạo hàm riêng, gradient, cực trị có điều kiện ở mức nhập môn và tính diện tích, thể tích bằng tích phân bội. Các công cụ này xuất hiện trong vật lý, tối ưu hóa và mô hình dữ liệu.",
    "lienHe": "Nối với Giới hạn, Đạo hàm và Tích phân ở chương trình phổ thông, với Đại số tuyến tính qua gradient và ma trận Jacobi, và với Xác suất nâng cao qua mật độ, kỳ vọng và tích phân trên miền liên tục."
  },
  "canBiet": [
    "Giới hạn dãy, đạo hàm và tích phân xác định của hàm một biến.",
    "Quy tắc đạo hàm cơ bản và công thức nguyên hàm thường gặp.",
    "Hàm số nhiều biến ở mức tọa độ và cách đọc miền tích phân đơn giản."
  ],
  "sections": [
    {
      "title": "Chuỗi số và hội tụ",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Chuỗi vô hạn",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}a_n$ là giới hạn của dãy tổng riêng $S_N=\\sum_{n=1}^{N}a_n$ khi $N\\to\\infty$. Chuỗi hội tụ nếu giới hạn này tồn tại hữu hạn, ngược lại chuỗi phân kỳ."
        },
        {
          "kind": "dinh-ly",
          "title": "Điều kiện cần",
          "text": "Nếu chuỗi $\\sum a_n$ hội tụ thì $a_n\\to0$. Đây là điều kiện cần, không phải điều kiện đủ, nên không được dùng chiều ngược lại để kết luận hội tụ."
        },
        {
          "kind": "cong-thuc",
          "title": "Chuỗi hình học",
          "text": "Chuỗi $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$. Khi $|r|\\ge1$, chuỗi hình học phân kỳ."
        },
        {
          "kind": "luu-y",
          "title": "Số hạng tiến về 0",
          "text": "Điều kiện $a_n\\to0$ chưa đủ để chuỗi hội tụ. Chuỗi điều hòa $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ có số hạng tiến về $0$ nhưng vẫn phân kỳ."
        },
        {
          "kind": "cach-lam",
          "title": "Quy trình kiểm tra",
          "text": "Kiểm tra trước điều kiện cần $a_n\\to0$. Nếu không thỏa thì phân kỳ ngay; nếu thỏa thì dùng tiêu chuẩn phù hợp như so sánh, tỉ số, căn hoặc nhận dạng chuỗi p."
        },
        {
          "kind": "vi-du",
          "text": "Chuỗi $\\sum_{n=0}^{\\infty}(1/3)^n$ có $r=1/3$ và $|r|<1$, nên hội tụ và có tổng $\\frac{1}{1-1/3}=\\frac{3}{2}$."
        }
      ]
    },
    {
      "title": "Chuỗi p và tiêu chuẩn cơ bản",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Chuỗi p",
          "text": "Chuỗi p có dạng $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ với $p$ là hằng số thực. Đây là họ chuỗi chuẩn dùng để so sánh tốc độ giảm của số hạng."
        },
        {
          "kind": "dinh-ly",
          "title": "Hội tụ của chuỗi p",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$. Kết quả này thường được chứng minh bằng tiêu chuẩn tích phân."
        },
        {
          "kind": "tinh-chat",
          "title": "So sánh tốc độ",
          "text": "Khi $p$ càng lớn, số hạng $1/n^p$ giảm càng nhanh và chuỗi càng dễ hội tụ. Trường hợp biên $p=1$ cho chuỗi điều hòa phân kỳ."
        },
        {
          "kind": "luu-y",
          "title": "Đừng nhầm với hình học",
          "text": "Chuỗi p và chuỗi hình học có điều kiện hội tụ khác nhau. Với chuỗi p, nhìn vào lũy thừa của $n$; với chuỗi hình học, nhìn vào công bội $r$."
        },
        {
          "kind": "vi-du",
          "text": "Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ là chuỗi p với $p=2>1$, nên hội tụ."
        }
      ]
    },
    {
      "title": "Đạo hàm riêng và gradient",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Đạo hàm riêng",
          "text": "Với hàm $f(x,y)$, đạo hàm riêng theo $x$ tại $(x_0,y_0)$ là giới hạn của tỉ số sai phân khi chỉ thay đổi $x$ và giữ $y=y_0$. Ký hiệu thường dùng là $\\frac{\\partial f}{\\partial x}$."
        },
        {
          "kind": "cong-thuc",
          "title": "Gradient",
          "text": "Gradient của $f(x,y)$ là vectơ $\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)$. Khi $f$ khả vi, gradient chỉ hướng tăng nhanh nhất của hàm và độ lớn của nó là tốc độ tăng lớn nhất."
        },
        {
          "kind": "cach-lam",
          "title": "Tính đạo hàm riêng",
          "text": "Khi tính $\\frac{\\partial f}{\\partial x}$, coi $y$ như hằng số và áp dụng quy tắc đạo hàm một biến. Làm tương tự với $\\frac{\\partial f}{\\partial y}$ bằng cách coi $x$ là hằng."
        },
        {
          "kind": "luu-y",
          "title": "Đạo hàm riêng chưa đủ",
          "text": "Tồn tại đạo hàm riêng tại một điểm chưa bảo đảm hàm khả vi tại điểm đó. Khả vi là điều kiện mạnh hơn và cần xấp xỉ tuyến tính tốt theo mọi hướng."
        },
        {
          "kind": "vi-du",
          "text": "Với $f(x,y)=x^2y+3y^2$, ta có $\\frac{\\partial f}{\\partial x}=2xy$ và $\\frac{\\partial f}{\\partial y}=x^2+6y$. Tại $(1,2)$, giá trị $\\frac{\\partial f}{\\partial x}$ là $4$."
        }
      ]
    },
    {
      "title": "Tích phân bội",
      "items": [
        {
          "kind": "dinh-nghia",
          "title": "Tích phân kép",
          "text": "Tích phân kép $\\iint_D f(x,y)\\,dA$ mô tả tổng tích lũy của $f$ trên miền phẳng $D$. Khi $f=1$, giá trị tích phân là diện tích của miền."
        },
        {
          "kind": "dinh-ly",
          "title": "Fubini trên hình chữ nhật",
          "text": "Nếu $f$ liên tục trên hình chữ nhật $[a,b]\\times[c,d]$, ta có thể tính bằng tích phân lặp theo hai thứ tự: $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$."
        },
        {
          "kind": "cach-lam",
          "title": "Tính tích phân lặp",
          "text": "Tích phân theo biến trong trước, coi biến ngoài là hằng, rồi tích phân kết quả theo biến ngoài. Cần viết đúng cận theo từng biến."
        },
        {
          "kind": "luu-y",
          "title": "Cận tích phân",
          "text": "Đổi thứ tự tích phân đòi hỏi đổi lại cận cho đúng miền. Giữ nguyên cận cũ sau khi đổi thứ tự là lỗi thường gặp dẫn đến sai kết quả."
        },
        {
          "kind": "vi-du",
          "text": "Ta có $\\int_0^1\\int_0^2 1\\,dy\\,dx=\\int_0^1 2\\,dx=2$, đây là diện tích hình chữ nhật có chiều rộng $1$ và chiều cao $2$."
        }
      ]
    },
    {
      "title": "Ứng dụng và kiểm tra",
      "items": [
        {
          "kind": "tinh-chat",
          "title": "Tuyến tính của tích phân",
          "text": "Tích phân bội tuyến tính: $\\iint_D (af+bg)\\,dA=a\\iint_D f\\,dA+b\\iint_D g\\,dA$ khi các tích phân tồn tại. Tính chất này giúp tách hàm phức tạp thành các phần đơn giản. Khi chia miền thành các phần không chồng lấn, tích phân trên toàn miền bằng tổng tích phân trên từng phần."
        },
        {
          "kind": "cach-lam",
          "title": "Kiểm tra bằng trường hợp đặc biệt",
          "text": "Với hàm hằng, tích phân kép phải cho giá trị hàm nhân diện tích miền. Với đạo hàm riêng, thử một điểm cụ thể để kiểm tra dấu và hệ số. Với chuỗi, so sánh vài tổng riêng đầu giúp phát hiện sai sót tính toán."
        },
        {
          "kind": "luu-y",
          "title": "Miền xác định",
          "text": "Luôn kiểm tra miền hội tụ của chuỗi hoặc miền xác định của hàm nhiều biến trước khi áp dụng công thức. Một công thức đúng ngoài miền áp dụng sẽ cho kết luận sai. Nêu rõ điều kiện như $|r|<1$ hoặc cận tích phân trước khi tính."
        },
        {
          "kind": "vi-du",
          "text": "Với $f(x,y)=x^2+y^2$, gradient tại $(1,2)$ là $(2,4)$. Vectơ này chỉ hướng tăng nhanh nhất của $f$ tại điểm đang xét."
        }
      ]
    }
  ],
  "canNho": [
    "Chuỗi hội tụ khi tổng riêng có giới hạn hữu hạn; $a_n\\to0$ chỉ là điều kiện cần.",
    "Chuỗi hình học $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$.",
    "Chuỗi p $\\sum_{n=1}^{\\infty}1/n^p$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$.",
    "Khi lấy đạo hàm riêng theo một biến, coi các biến còn lại là hằng.",
    "Gradient $\\nabla f$ là vectơ các đạo hàm riêng và chỉ hướng tăng nhanh nhất.",
    "Tích phân kép trên hình chữ nhật có thể đổi thứ tự khi điều kiện Fubini thỏa."
  ],
  "lienQuan": [
    {
      "id": "derivative",
      "vi": "Đạo hàm một biến là nền tảng để hiểu đạo hàm riêng và xấp xỉ tuyến tính."
    },
    {
      "id": "integral",
      "vi": "Tích phân xác định một biến mở rộng thành tích phân bội trên miền phẳng và không gian."
    },
    {
      "id": "limit",
      "vi": "Giới hạn là cơ sở để định nghĩa hội tụ chuỗi, đạo hàm riêng và tích phân."
    }
  ],
  "checks": [
    {
      "expr": "Rational(1, 1-Rational(1,3))",
      "expect": "Rational(3,2)"
    },
    {
      "expr": "Rational(1, 1-Rational(1,2))",
      "expect": "2"
    },
    {
      "expr": "Integer(2)*Integer(1)*Integer(2)",
      "expect": "4"
    },
    {
      "expr": "Integer(1)**2 + Integer(3)*Integer(2)**2",
      "expect": "13"
    },
    {
      "expr": "Integer(2)*Integer(1)",
      "expect": "2"
    },
    {
      "expr": "Integer(2)*Integer(2)",
      "expect": "4"
    },
    {
      "expr": "Integer(1)*Integer(2)",
      "expect": "2"
    },
    {
      "expr": "Rational(1,2) + Rational(1,2)",
      "expect": "1"
    }
  ]
};
