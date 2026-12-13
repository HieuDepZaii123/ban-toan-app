use super::{Node, Node::*};

pub(super) static CALCULUSADVANCEDKNOWLEDGE: Node = Object(&[
    ("id", Text("calculus-advanced")),
    ("tongQuat", Object(&[
        ("la", Text("Giải tích nâng cao mở rộng các ý tưởng của giới hạn, đạo hàm và tích phân sang chuỗi vô hạn, hàm nhiều biến và tích phân bội. Trọng tâm là hiểu điều kiện hội tụ, cách đạo hàm theo từng biến và cách tính tích phân lặp trên miền phẳng hoặc không gian.")),
        ("dungDe", Text("Dùng để xét hội tụ chuỗi, xấp xỉ hàm, tính đạo hàm riêng, gradient, cực trị có điều kiện ở mức nhập môn và tính diện tích, thể tích bằng tích phân bội. Các công cụ này xuất hiện trong vật lý, tối ưu hóa và mô hình dữ liệu.")),
        ("lienHe", Text("Nối với Giới hạn, Đạo hàm và Tích phân ở chương trình phổ thông, với Đại số tuyến tính qua gradient và ma trận Jacobi, và với Xác suất nâng cao qua mật độ, kỳ vọng và tích phân trên miền liên tục.")),
    ])),
    ("canBiet", List(&[
        Text("Giới hạn dãy, đạo hàm và tích phân xác định của hàm một biến."),
        Text("Quy tắc đạo hàm cơ bản và công thức nguyên hàm thường gặp."),
        Text("Hàm số nhiều biến ở mức tọa độ và cách đọc miền tích phân đơn giản."),
    ])),
    ("sections", List(&[
        Object(&[
            ("title", Text("Chuỗi số và hội tụ")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Chuỗi vô hạn")),
                    ("text", Text("Chuỗi $\\sum_{n=1}^{\\infty}a_n$ là giới hạn của dãy tổng riêng $S_N=\\sum_{n=1}^{N}a_n$ khi $N\\to\\infty$. Chuỗi hội tụ nếu giới hạn này tồn tại hữu hạn, ngược lại chuỗi phân kỳ.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Điều kiện cần")),
                    ("text", Text("Nếu chuỗi $\\sum a_n$ hội tụ thì $a_n\\to0$. Đây là điều kiện cần, không phải điều kiện đủ, nên không được dùng chiều ngược lại để kết luận hội tụ.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Chuỗi hình học")),
                    ("text", Text("Chuỗi $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$. Khi $|r|\\ge1$, chuỗi hình học phân kỳ.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Số hạng tiến về 0")),
                    ("text", Text("Điều kiện $a_n\\to0$ chưa đủ để chuỗi hội tụ. Chuỗi điều hòa $\\sum_{n=1}^{\\infty}\\frac{1}{n}$ có số hạng tiến về $0$ nhưng vẫn phân kỳ.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Quy trình kiểm tra")),
                    ("text", Text("Kiểm tra trước điều kiện cần $a_n\\to0$. Nếu không thỏa thì phân kỳ ngay; nếu thỏa thì dùng tiêu chuẩn phù hợp như so sánh, tỉ số, căn hoặc nhận dạng chuỗi p.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Chuỗi $\\sum_{n=0}^{\\infty}(1/3)^n$ có $r=1/3$ và $|r|<1$, nên hội tụ và có tổng $\\frac{1}{1-1/3}=\\frac{3}{2}$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Chuỗi p và tiêu chuẩn cơ bản")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Chuỗi p")),
                    ("text", Text("Chuỗi p có dạng $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ với $p$ là hằng số thực. Đây là họ chuỗi chuẩn dùng để so sánh tốc độ giảm của số hạng.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Hội tụ của chuỗi p")),
                    ("text", Text("Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$. Kết quả này thường được chứng minh bằng tiêu chuẩn tích phân.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("So sánh tốc độ")),
                    ("text", Text("Khi $p$ càng lớn, số hạng $1/n^p$ giảm càng nhanh và chuỗi càng dễ hội tụ. Trường hợp biên $p=1$ cho chuỗi điều hòa phân kỳ.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Đừng nhầm với hình học")),
                    ("text", Text("Chuỗi p và chuỗi hình học có điều kiện hội tụ khác nhau. Với chuỗi p, nhìn vào lũy thừa của $n$; với chuỗi hình học, nhìn vào công bội $r$.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Chuỗi $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$ là chuỗi p với $p=2>1$, nên hội tụ.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Đạo hàm riêng và gradient")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Đạo hàm riêng")),
                    ("text", Text("Với hàm $f(x,y)$, đạo hàm riêng theo $x$ tại $(x_0,y_0)$ là giới hạn của tỉ số sai phân khi chỉ thay đổi $x$ và giữ $y=y_0$. Ký hiệu thường dùng là $\\frac{\\partial f}{\\partial x}$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Gradient")),
                    ("text", Text("Gradient của $f(x,y)$ là vectơ $\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)$. Khi $f$ khả vi, gradient chỉ hướng tăng nhanh nhất của hàm và độ lớn của nó là tốc độ tăng lớn nhất.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Tính đạo hàm riêng")),
                    ("text", Text("Khi tính $\\frac{\\partial f}{\\partial x}$, coi $y$ như hằng số và áp dụng quy tắc đạo hàm một biến. Làm tương tự với $\\frac{\\partial f}{\\partial y}$ bằng cách coi $x$ là hằng.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Đạo hàm riêng chưa đủ")),
                    ("text", Text("Tồn tại đạo hàm riêng tại một điểm chưa bảo đảm hàm khả vi tại điểm đó. Khả vi là điều kiện mạnh hơn và cần xấp xỉ tuyến tính tốt theo mọi hướng.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $f(x,y)=x^2y+3y^2$, ta có $\\frac{\\partial f}{\\partial x}=2xy$ và $\\frac{\\partial f}{\\partial y}=x^2+6y$. Tại $(1,2)$, giá trị $\\frac{\\partial f}{\\partial x}$ là $4$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Tích phân bội")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Tích phân kép")),
                    ("text", Text("Tích phân kép $\\iint_D f(x,y)\\,dA$ mô tả tổng tích lũy của $f$ trên miền phẳng $D$. Khi $f=1$, giá trị tích phân là diện tích của miền.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Fubini trên hình chữ nhật")),
                    ("text", Text("Nếu $f$ liên tục trên hình chữ nhật $[a,b]\\times[c,d]$, ta có thể tính bằng tích phân lặp theo hai thứ tự: $\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy$.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Tính tích phân lặp")),
                    ("text", Text("Tích phân theo biến trong trước, coi biến ngoài là hằng, rồi tích phân kết quả theo biến ngoài. Cần viết đúng cận theo từng biến.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Cận tích phân")),
                    ("text", Text("Đổi thứ tự tích phân đòi hỏi đổi lại cận cho đúng miền. Giữ nguyên cận cũ sau khi đổi thứ tự là lỗi thường gặp dẫn đến sai kết quả.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Ta có $\\int_0^1\\int_0^2 1\\,dy\\,dx=\\int_0^1 2\\,dx=2$, đây là diện tích hình chữ nhật có chiều rộng $1$ và chiều cao $2$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Ứng dụng và kiểm tra")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Tuyến tính của tích phân")),
                    ("text", Text("Tích phân bội tuyến tính: $\\iint_D (af+bg)\\,dA=a\\iint_D f\\,dA+b\\iint_D g\\,dA$ khi các tích phân tồn tại. Tính chất này giúp tách hàm phức tạp thành các phần đơn giản. Khi chia miền thành các phần không chồng lấn, tích phân trên toàn miền bằng tổng tích phân trên từng phần.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm tra bằng trường hợp đặc biệt")),
                    ("text", Text("Với hàm hằng, tích phân kép phải cho giá trị hàm nhân diện tích miền. Với đạo hàm riêng, thử một điểm cụ thể để kiểm tra dấu và hệ số. Với chuỗi, so sánh vài tổng riêng đầu giúp phát hiện sai sót tính toán.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Miền xác định")),
                    ("text", Text("Luôn kiểm tra miền hội tụ của chuỗi hoặc miền xác định của hàm nhiều biến trước khi áp dụng công thức. Một công thức đúng ngoài miền áp dụng sẽ cho kết luận sai. Nêu rõ điều kiện như $|r|<1$ hoặc cận tích phân trước khi tính.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $f(x,y)=x^2+y^2$, gradient tại $(1,2)$ là $(2,4)$. Vectơ này chỉ hướng tăng nhanh nhất của $f$ tại điểm đang xét.")),
                ]),
            ])),
        ]),
    ])),
    ("canNho", List(&[
        Text("Chuỗi hội tụ khi tổng riêng có giới hạn hữu hạn; $a_n\\to0$ chỉ là điều kiện cần."),
        Text("Chuỗi hình học $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$."),
        Text("Chuỗi p $\\sum_{n=1}^{\\infty}1/n^p$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$."),
        Text("Khi lấy đạo hàm riêng theo một biến, coi các biến còn lại là hằng."),
        Text("Gradient $\\nabla f$ là vectơ các đạo hàm riêng và chỉ hướng tăng nhanh nhất."),
        Text("Tích phân kép trên hình chữ nhật có thể đổi thứ tự khi điều kiện Fubini thỏa."),
    ])),
    ("lienQuan", List(&[
        Object(&[
            ("id", Text("derivative")),
            ("vi", Text("Đạo hàm một biến là nền tảng để hiểu đạo hàm riêng và xấp xỉ tuyến tính.")),
        ]),
        Object(&[
            ("id", Text("integral")),
            ("vi", Text("Tích phân xác định một biến mở rộng thành tích phân bội trên miền phẳng và không gian.")),
        ]),
        Object(&[
            ("id", Text("limit")),
            ("vi", Text("Giới hạn là cơ sở để định nghĩa hội tụ chuỗi, đạo hàm riêng và tích phân.")),
        ]),
    ])),
    ("checks", List(&[
        Object(&[("expr", Text("Rational(1, 1-Rational(1,3))")), ("expect", Text("Rational(3,2)"))]),
        Object(&[("expr", Text("Rational(1, 1-Rational(1,2))")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Integer(2)*Integer(1)*Integer(2)")), ("expect", Text("4"))]),
        Object(&[("expr", Text("Integer(1)**2 + Integer(3)*Integer(2)**2")), ("expect", Text("13"))]),
        Object(&[("expr", Text("Integer(2)*Integer(1)")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Integer(2)*Integer(2)")), ("expect", Text("4"))]),
        Object(&[("expr", Text("Integer(1)*Integer(2)")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Rational(1,2) + Rational(1,2)")), ("expect", Text("1"))]),
    ])),
]);
