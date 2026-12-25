use super::{Node, Node::*};

pub(super) static LINEARALGEBRAKNOWLEDGE: Node = Object(&[
    ("id", Text("linear-algebra")),
    ("tongQuat", Object(&[
        ("la", Text("Đại số tuyến tính là ngành nghiên cứu vectơ, ma trận, không gian vectơ và các ánh xạ tuyến tính. Đối tượng trung tâm là hệ phương trình tuyến tính, được viết gọn dưới dạng $Ax=b$ để có thể phân tích bằng hạng, định thức và phép biến đổi sơ cấp.")),
        ("dungDe", Text("Dùng để giải hệ phương trình tuyến tính, kiểm tra ma trận có khả nghịch hay không, tìm giá trị riêng, phân tích độc lập tuyến tính và mô tả các phép biến đổi hình học như quay, co giãn hay chiếu trong không gian nhiều chiều.")),
        ("lienHe", Text("Nối với Vectơ và ma trận ở cấp phổ thông, với Hình giải tích qua tọa độ và phương trình đường, và với Xác suất nâng cao qua kỳ vọng, hiệp phương sai và các mô hình tuyến tính trong dữ liệu.")),
    ])),
    ("canBiet", List(&[
        Text("Phép cộng, nhân số thực và quy tắc dấu trong các biểu thức đại số."),
        Text("Khái niệm vectơ, tọa độ và tích vô hướng trong mặt phẳng hoặc không gian."),
        Text("Cách giải hệ hai ẩn bằng phương pháp thế hoặc cộng đại số."),
    ])),
    ("sections", List(&[
        Object(&[
            ("title", Text("Ma trận và phép toán")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Ma trận")),
                    ("text", Text("Ma trận cỡ $m\\times n$ là một bảng gồm $m$ hàng và $n$ cột các số thực hoặc số phức. Phần tử ở hàng $i$, cột $j$ được ký hiệu $a_{ij}$, và hai ma trận bằng nhau khi cùng cỡ và mọi phần tử tương ứng bằng nhau.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Cộng ma trận")),
                    ("text", Text("Nếu $A$ và $B$ cùng cỡ $m\\times n$ thì $(A+B)_{ij}=a_{ij}+b_{ij}$. Phép cộng thực hiện theo từng vị trí, nên ma trận khác cỡ không được cộng với nhau.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Nhân ma trận")),
                    ("text", Text("Nếu $A$ cỡ $m\\times n$ và $B$ cỡ $n\\times p$ thì $(AB)_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}$. Phép nhân chỉ xác định khi số cột của $A$ bằng số hàng của $B$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Không giao hoán")),
                    ("text", Text("Nói chung $AB\\neq BA$, ngay cả khi cả hai tích đều xác định. Vì thế khi biến đổi phương trình ma trận phải giữ đúng thứ tự nhân trái hoặc nhân phải.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Thứ tự nhân")),
                    ("text", Text("Phép nhân ma trận không giao hoán là lỗi phổ biến. Khi rút gọn $AX=B$, chỉ được nhân $A^{-1}$ về đúng phía có $A$, và chỉ khi $A^{-1}$ tồn tại.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$, phần tử $(1,1)$ của $AB$ là $1\\cdot2+2\\cdot1=4$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Định thức và ma trận nghịch đảo")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Định thức")),
                    ("text", Text("Định thức là một số gắn với ma trận vuông, ký hiệu $\\det(A)$ hoặc $|A|$. Với ma trận $2\\times2$, $\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Điều kiện khả nghịch")),
                    ("text", Text("Ma trận vuông $A$ khả nghịch khi và chỉ khi $\\det(A)\\neq0$. Khi đó tồn tại $A^{-1}$ sao cho $AA^{-1}=A^{-1}A=I$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Nghịch đảo 2x2")),
                    ("text", Text("Nếu $ad-bc\\neq0$ thì $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$. Công thức này chỉ áp dụng cho ma trận $2\\times2$.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Định thức bằng 0")),
                    ("text", Text("Khi $\\det(A)=0$, ma trận suy biến, không tự kết luận hệ $Ax=b$ vô nghiệm. Cần xét thêm vế phải để phân biệt vô nghiệm và vô số nghiệm.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm tra nhanh 2x2")),
                    ("text", Text("Tính $ad-bc$ trước. Nếu khác $0$, ma trận có nghịch đảo và hệ tương ứng có nghiệm duy nhất; nếu bằng $0$, chuyển sang xét hạng hoặc tỉ lệ hàng.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Ma trận $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$ có định thức $2\\cdot3-1\\cdot5=1$, nên nó khả nghịch.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Hệ phương trình tuyến tính")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hệ tuyến tính")),
                    ("text", Text("Hệ phương trình tuyến tính là tập các phương trình bậc nhất đối với các ẩn. Dạng ma trận là $Ax=b$, trong đó $A$ là ma trận hệ số, $x$ là vectơ ẩn và $b$ là vectơ vế phải.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Nghiệm duy nhất")),
                    ("text", Text("Nếu $A$ là ma trận vuông và $\\det(A)\\neq0$ thì hệ $Ax=b$ có nghiệm duy nhất $x=A^{-1}b$. Đây là hệ quả trực tiếp của sự tồn tại ma trận nghịch đảo.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Khử Gauss")),
                    ("text", Text("Dùng phép biến đổi sơ cấp trên hàng để đưa ma trận bổ sung $[A|b]$ về dạng bậc thang. Từ đó đọc nghiệm, hoặc kết luận vô nghiệm nếu xuất hiện hàng mâu thuẫn.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Hàng mâu thuẫn")),
                    ("text", Text("Nếu sau biến đổi xuất hiện hàng $[0\\;\\cdots\\;0\\;|\\;c]$ với $c\\neq0$ thì hệ vô nghiệm. Nếu có ẩn tự do và không mâu thuẫn thì hệ có vô số nghiệm.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Hệ $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$ cho $2x=6$, suy ra $x=3$ và $y=1$. Thay lại thấy cả hai phương trình đều thỏa.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Không gian vectơ và độc lập tuyến tính")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Tổ hợp tuyến tính")),
                    ("text", Text("Vectơ $v$ là tổ hợp tuyến tính của $v_1,\\ldots,v_k$ nếu tồn tại các vô hướng $c_1,\\ldots,c_k$ sao cho $v=c_1v_1+\\cdots+c_kv_k$. Khái niệm này dùng để mô tả cách sinh ra vectơ mới từ một họ vectơ.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Độc lập tuyến tính")),
                    ("text", Text("Họ $v_1,\\ldots,v_k$ độc lập tuyến tính nếu $c_1v_1+\\cdots+c_kv_k=0$ chỉ xảy ra khi $c_1=\\cdots=c_k=0$. Nếu có hệ số không tầm thường thì họ phụ thuộc tuyến tính.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Cơ sở và chiều")),
                    ("text", Text("Một cơ sở của không gian vectơ là họ độc lập tuyến tính sinh ra toàn bộ không gian. Số vectơ trong mọi cơ sở của cùng một không gian hữu hạn chiều đều bằng nhau và gọi là chiều.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Đếm vectơ chưa đủ")),
                    ("text", Text("Có đúng $n$ vectơ trong không gian $n$ chiều chưa bảo đảm chúng là cơ sở. Cần kiểm tra độc lập tuyến tính hoặc kiểm tra định thức ma trận tạo bởi các vectơ cột.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm tra phụ thuộc")),
                    ("text", Text("Xếp các vectơ thành cột của ma trận và giải hệ thuần nhất. Nếu chỉ có nghiệm tầm thường thì độc lập tuyến tính; nếu có nghiệm tự do thì phụ thuộc.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Vì $(2,4)=2(1,2)$ nên hai vectơ $(1,2)$ và $(2,4)$ phụ thuộc tuyến tính trong $\\mathbb{R}^2$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Giá trị riêng và vectơ riêng")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Giá trị riêng")),
                    ("text", Text("Số $\\lambda$ là giá trị riêng của ma trận vuông $A$ nếu tồn tại vectơ $v\\neq0$ sao cho $Av=\\lambda v$. Vectơ $v$ khi đó gọi là vectơ riêng ứng với $\\lambda$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Đa thức đặc trưng")),
                    ("text", Text("Giá trị riêng là nghiệm của phương trình đặc trưng $\\det(A-\\lambda I)=0$. Đây là công cụ chuẩn để tìm giá trị riêng của ma trận vuông cỡ nhỏ.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Ma trận đường chéo")),
                    ("text", Text("Nếu $A$ là ma trận đường chéo thì các phần tử trên đường chéo chính là giá trị riêng. Các vectơ cơ sở chuẩn tương ứng thường là vectơ riêng.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Vectơ riêng khác 0")),
                    ("text", Text("Vectơ không không được chấp nhận là vectơ riêng, vì khi đó $A0=\\lambda0$ đúng với mọi $\\lambda$ và không mang thông tin về ma trận.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Quy trình tìm giá trị riêng")),
                    ("text", Text("Viết $A-\\lambda I$, tính định thức, giải phương trình đặc trưng để được $\\lambda$, rồi giải $(A-\\lambda I)v=0$ để tìm vectơ riêng tương ứng.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$, phương trình đặc trưng là $(3-\\lambda)(5-\\lambda)=0$, nên giá trị riêng là $3$ và $5$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Toán của học máy")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Dữ liệu là ma trận")),
                    ("text", Text("Xếp mỗi mẫu thành một hàng của ma trận $X\\in\\mathbb R^{n\\times d}$. Có $n$ mẫu và $d$ đặc trưng. Với một cột trọng số $w\\in\\mathbb R^d$, tích $Xw$ có một giá trị cho mỗi mẫu.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Lớp tuyến tính")),
                    ("text", Text("Với một đầu ra và độ lệch vô hướng $b$, dự đoán là $\\hat y=Xw+b\\mathbf1_n$, trong đó $\\mathbf1_n$ gồm toàn số 1. Khi giữ các đặc trưng khác cố định, tăng đặc trưng thứ j thêm một đơn vị làm dự đoán thay đổi một lượng $w_j$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Tích vô hướng và độ tương đồng")),
                    ("text", Text("Tích vô hướng $u\\cdot v=\\sum_i u_iv_i$ phụ thuộc cả hướng lẫn độ dài. Với hai vectơ khác 0, độ tương đồng cosin là $\\frac{u\\cdot v}{\\|u\\|\\|v\\|}$. Nhân một vectơ với số dương giữ nguyên cosin, nhưng thường đổi tích vô hướng.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Hồi quy bình phương nhỏ nhất")),
                    ("text", Text("Gộp hệ số tự do vào ma trận thiết kế bằng một cột toàn số 1 nếu cần. Cực tiểu hóa $\\|Xw-y\\|_2^2$ dẫn đến $X^T(Xw-y)=0$. Nếu các cột độc lập tuyến tính thì nghiệm duy nhất là $w=(X^TX)^{-1}X^Ty$. Khi phụ thuộc tuyến tính, giả nghịch đảo cho nghiệm có chuẩn nhỏ nhất.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Giảm chiều bằng SVD")),
                    ("text", Text("Phân rã $X=U\\Sigma V^T$. Giữ $k$ giá trị kỳ dị lớn nhất cùng các vectơ kỳ dị tương ứng cho một xấp xỉ tốt nhất có hạng không quá $k$ theo chuẩn Frobenius. Khi dùng SVD cho phân tích thành phần chính, trước hết trừ trung bình từng cột.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Chuẩn hoá và số điều kiện")),
                    ("text", Text("Chênh lệch lớn về thang đo có thể làm bài toán nhạy với nhiễu. Chuẩn hóa có thể giúp, song các cột gần phụ thuộc vẫn gây khó khăn. Hãy tách dữ liệu trước, ước lượng tham số chuẩn hóa trên tập huấn luyện rồi dùng lại chúng cho tập kiểm tra.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Một bước dự đoán")),
                    ("text", Text("Với $X=\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}$ và $w=(4,5)^T$, ta có $Xw=(14,19)^T$. Xét riêng ba điểm $(1,1),(2,2),(3,2)$. Đường thẳng bình phương nhỏ nhất là $\\hat y=\\frac23+\\frac12x$. Các sai lệch dự đoán trừ quan sát là $(1,-2,1)/6$. Tổng sai lệch và tổng sai lệch nhân với hoành độ đều bằng 0.")),
                ]),
            ])),
        ]),
    ])),
    ("canNho", List(&[
        Text("Nhân ma trận chỉ xác định khi số cột của ma trận trái bằng số hàng của ma trận phải."),
        Text("Phép nhân ma trận nói chung không giao hoán: $AB$ có thể khác $BA$."),
        Text("Với ma trận $2\\times2$, $\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$."),
        Text("Ma trận vuông khả nghịch khi và chỉ khi định thức khác $0$."),
        Text("Khi $\\det(A)=0$, chưa kết luận hệ vô nghiệm; cần xét hạng hoặc ma trận bổ sung."),
        Text("Giá trị riêng thỏa $\\det(A-\\lambda I)=0$ và vectơ riêng phải khác vectơ không."),
        Text("Dự đoán trên n mẫu với hệ số tự do chung có dạng $\\hat y=Xw+b\\mathbf1_n$. Kiểm tra số hàng của X bằng số phần tử của vectơ đích."),
        Text("Khi $X^TX$ khả nghịch, nghiệm bình phương nhỏ nhất là $w=(X^TX)^{-1}X^Ty$. Nếu không, có thể dùng giả nghịch đảo của X."),
    ])),
    ("lienQuan", List(&[
        Object(&[
            ("id", Text("vector")),
            ("vi", Text("Vectơ và ma trận cung cấp nền tảng về độ dài, tích vô hướng và định thức ở mức phổ thông.")),
        ]),
        Object(&[
            ("id", Text("analytic")),
            ("vi", Text("Hình giải tích dùng tọa độ và vectơ pháp tuyến để mô tả đường, mặt và khoảng cách.")),
        ]),
        Object(&[
            ("id", Text("probability-advanced")),
            ("vi", Text("Xác suất nâng cao dùng ma trận hiệp phương sai và mô hình tuyến tính khi xử lý dữ liệu.")),
        ]),
    ])),
    ("checks", List(&[
        Object(&[("expr", Text("Integer(1)*Integer(2)+Integer(2)*Integer(1)")), ("expect", Text("4"))]),
        Object(&[("expr", Text("1*4+2*5")), ("expect", Text("14"))]),
        Object(&[("expr", Text("1*4+3*5")), ("expect", Text("19"))]),
        Object(&[("expr", Text("3*Rational(2,3)+6*Rational(1,2)")), ("expect", Text("5"))]),
        Object(&[("expr", Text("6*Rational(2,3)+14*Rational(1,2)")), ("expect", Text("11"))]),
        Object(&[("expr", Text("det(Matrix([[3,6],[6,14]]))")), ("expect", Text("6"))]),
        Object(&[("expr", Text("Rational(7,1)/sqrt(5*10)")), ("expect", Text("7/sqrt(50)"))]),
        Object(&[("expr", Text("Integer(2)*Integer(3)-Integer(1)*Integer(5)")), ("expect", Text("1"))]),
        Object(&[("expr", Text("Integer(1)*Integer(4)-Integer(2)*Integer(3)")), ("expect", Text("-2"))]),
        Object(&[("expr", Text("Integer(1)*Integer(2)+Integer(2)*Integer(1)")), ("expect", Text("4"))]),
        Object(&[("expr", Text("Integer(3)+Integer(1)")), ("expect", Text("4"))]),
        Object(&[("expr", Text("Integer(3)-Integer(1)")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Integer(3)*Integer(5)-Integer(0)*Integer(0)")), ("expect", Text("15"))]),
        Object(&[("expr", Text("Rational(1,1)*(Integer(1)*Integer(4)-Integer(2)*Integer(2))")), ("expect", Text("0"))]),
        Object(&[("expr", Text("Integer(1)+Integer(3)")), ("expect", Text("4"))]),
    ])),
]);
