use super::{Node, Node::*};

pub(super) static PROBABILITYADVANCEDKNOWLEDGE: Node = Object(&[
    ("id", Text("probability-advanced")),
    ("tongQuat", Object(&[
        ("la", Text("Xác suất nâng cao mô tả hiện tượng ngẫu nhiên bằng biến ngẫu nhiên, phân phối, kỳ vọng và phương sai. Thay vì chỉ đếm kết quả như ở xác suất cơ bản, ta làm việc với hàm khối xác suất, hàm mật độ và các định lý giới hạn.")),
        ("dungDe", Text("Dùng để mô hình hóa dữ liệu ngẫu nhiên, tính kỳ vọng và độ phân tán, phân tích phân phối nhị thức hoặc chuẩn, và xấp xỉ các tổng mẫu lớn bằng định lý giới hạn trung tâm trong thống kê và khoa học dữ liệu.")),
        ("lienHe", Text("Nối với Xác suất ở cấp phổ thông, với Thống kê mô tả qua trung bình và phương sai mẫu, và với Giải tích nâng cao qua tích phân mật độ và tính kỳ vọng của biến liên tục.")),
    ])),
    ("canBiet", List(&[
        Text("Xác suất cơ bản, biến cố, phép thử và quy tắc cộng nhân xác suất."),
        Text("Tổng, trung bình, phương sai và ký hiệu tổng $\\sum$."),
        Text("Tích phân xác định ở mức cơ bản để đọc công thức mật độ liên tục."),
    ])),
    ("sections", List(&[
        Object(&[
            ("title", Text("Biến ngẫu nhiên và phân phối")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Biến ngẫu nhiên")),
                    ("text", Text("Biến ngẫu nhiên là một quy tắc gán mỗi kết quả của phép thử với một số thực. Biến rời rạc nhận các giá trị đếm được, còn biến liên tục nhận giá trị trên một khoảng với xác suất mô tả bởi mật độ.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hàm khối xác suất")),
                    ("text", Text("Với biến rời rạc $X$, hàm khối xác suất là $p(x)=P(X=x)$. Mọi giá trị $p(x)$ phải không âm và tổng trên tất cả giá trị có thể của $X$ bằng $1$.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hàm mật độ")),
                    ("text", Text("Với biến liên tục $X$, hàm mật độ $f(x)$ thỏa $f(x)\\ge0$ và $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$. Xác suất trên khoảng là tích phân của $f$ trên khoảng đó.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Xác suất tại một điểm")),
                    ("text", Text("Với biến liên tục, $P(X=a)=0$ cho mọi điểm $a$, nhưng điều đó không có nghĩa sự kiện không thể xảy ra trong thực tế. Xác suất dương xuất hiện trên các khoảng.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm tra phân phối")),
                    ("text", Text("Với biến rời rạc, cộng tất cả xác suất và kiểm tra bằng $1$. Với biến liên tục, kiểm tra hàm không âm và tích phân toàn miền bằng $1$.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Nếu $X$ nhận $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$ thì tổng xác suất là $1$, nên đây là một phân phối rời rạc hợp lệ.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Kỳ vọng và phương sai")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Kỳ vọng rời rạc")),
                    ("text", Text("Với biến rời rạc $X$, kỳ vọng là $E[X]=\\sum_x xP(X=x)$ khi tổng hội tụ tuyệt đối. Kỳ vọng là giá trị trung bình theo trọng số xác suất.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Phương sai")),
                    ("text", Text("Phương sai là $\\operatorname{Var}(X)=E[(X-E[X])^2]=E[X^2]-(E[X])^2$. Giá trị này đo mức độ phân tán quanh kỳ vọng và luôn không âm.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Biến đổi tuyến tính")),
                    ("text", Text("Với hằng số $a,b$, ta có $E[aX+b]=aE[X]+b$ và $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$. Hằng số cộng không làm đổi phương sai.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Kỳ vọng không phải mode")),
                    ("text", Text("Kỳ vọng có thể không phải giá trị có xác suất lớn nhất và cũng có thể không nằm trong tập giá trị của biến rời rạc. Ví dụ xúc xắc đều có kỳ vọng $3{,}5$.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Tính phương sai nhanh")),
                    ("text", Text("Tính $E[X]$, rồi tính $E[X^2]$ bằng cách nhân $x^2$ với xác suất, cuối cùng lấy hiệu $E[X^2]-(E[X])^2$. Kiểm tra kết quả không âm.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với phân phối $0,1,2$ có xác suất $0{,}2;0{,}5;0{,}3$, ta có $E[X]=1{,}1$, $E[X^2]=1{,}7$, nên $\\operatorname{Var}(X)=1{,}7-1{,}21=0{,}49$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Phân phối nhị thức")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Thử Bernoulli")),
                    ("text", Text("Thử Bernoulli chỉ có hai kết quả, thường gọi là thành công với xác suất $p$ và thất bại với xác suất $1-p$. Biến Bernoulli nhận giá trị $1$ hoặc $0$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Xác suất nhị thức")),
                    ("text", Text("Nếu $X\\sim \\operatorname{Bin}(n,p)$ thì $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$ với $k=0,1,\\ldots,n$. Công thức giả định các phép thử độc lập và cùng xác suất thành công.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Kỳ vọng và phương sai nhị thức")),
                    ("text", Text("Với $X\\sim \\operatorname{Bin}(n,p)$, kỳ vọng là $E[X]=np$ và phương sai là $\\operatorname{Var}(X)=np(1-p)$. Các công thức này suy ra từ tổng các biến Bernoulli độc lập.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Điều kiện áp dụng")),
                    ("text", Text("Mô hình nhị thức chỉ đúng khi số phép thử cố định, mỗi phép thử có hai kết quả, các phép thử độc lập và xác suất $p$ không đổi. Thiếu một điều kiện là phải đổi mô hình.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $X\\sim \\operatorname{Bin}(4,0{,}5)$, ta có $P(X=2)=\\binom{4}{2}(0{,}5)^4=6/16=3/8$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Phân phối chuẩn")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Phân phối chuẩn")),
                    ("text", Text("Biến $X$ có phân phối chuẩn $N(\\mu,\\sigma^2)$ nếu mật độ của nó là $f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$ với $\\sigma>0$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Đối xứng và tham số")),
                    ("text", Text("Phân phối chuẩn đối xứng quanh $\\mu$. Tham số $\\mu$ quyết định vị trí trung tâm, còn $\\sigma$ quyết định độ dẹt hoặc độ tập trung của đường cong.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Chuẩn hóa")),
                    ("text", Text("Nếu $X\\sim N(\\mu,\\sigma^2)$ thì $Z=\\frac{X-\\mu}{\\sigma}\\sim N(0,1)$. Phép chuẩn hóa đưa mọi phân phối chuẩn về cùng dạng chuẩn tắc để tra bảng hoặc tính xấp xỉ.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Quy tắc 68–95–99,7")),
                    ("text", Text("Với phân phối chuẩn, khoảng một độ lệch chuẩn quanh trung bình chứa khoảng $68\\%$ giá trị, hai độ lệch chuẩn khoảng $95\\%$, và ba độ lệch chuẩn khoảng $99{,}7\\%$. Đây là xấp xỉ thực nghiệm quen dùng.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Tính xác suất chuẩn")),
                    ("text", Text("Đưa giá trị về biến chuẩn hóa $Z$, xác định khoảng tương ứng trên phân phối chuẩn tắc, rồi dùng bảng hoặc phần mềm. Luôn kiểm tra lại hướng bất đẳng thức.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Với $X\\sim N(10,4)$ và $x=14$, ta có $\\sigma=2$ nên $Z=(14-10)/2=2$. Giá trị này nằm hai độ lệch chuẩn phía trên trung bình.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Định lý giới hạn trung tâm")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("CLT")),
                    ("text", Text("Định lý giới hạn trung tâm nói rằng tổng hoặc trung bình của nhiều biến ngẫu nhiên độc lập, cùng phân phối và có phương sai hữu hạn sẽ có phân phối xấp xỉ chuẩn khi kích thước mẫu đủ lớn.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Ý nghĩa thực hành")),
                    ("text", Text("CLT giải thích vì sao phân phối chuẩn xuất hiện thường xuyên trong thống kê mẫu. Nó cho phép dùng xấp xỉ chuẩn cho trung bình mẫu ngay cả khi dữ liệu gốc không chuẩn, với điều kiện phù hợp.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Không áp dụng mù quáng")),
                    ("text", Text("CLT cần giả thiết độc lập, cùng phân phối và phương sai hữu hạn. Với mẫu nhỏ, phân phối rất lệch hoặc đuôi nặng, xấp xỉ chuẩn có thể kém chính xác.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Dùng CLT")),
                    ("text", Text("Tính trung bình và độ lệch chuẩn của trung bình mẫu, chuẩn hóa biến quan tâm, rồi dùng phân phối chuẩn tắc. Luôn nêu rõ đây là xấp xỉ khi mẫu hữu hạn.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("text", Text("Nếu tung đồng xu công bằng $100$ lần, số mặt ngửa có phân phối nhị thức nhưng có thể xấp xỉ chuẩn với trung bình $50$ và phương sai $25$.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Học máy và xác suất")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hợp lý cực đại")),
                    ("text", Text("Với các quan sát độc lập cùng mô hình, $L(\\theta)=\\prod_i p_\\theta(x_i)$. Ở đây p là hàm khối xác suất cho dữ liệu rời rạc hoặc mật độ cho dữ liệu liên tục. Khi các thừa số dương, logarit biến tích thành tổng và bảo toàn thứ tự.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Entropy chéo")),
                    ("text", Text("Dùng logarit tự nhiên. Với nhãn chỉ báo y và xác suất dự đoán p, entropy chéo là $H=-\\sum_i y_i\\ln p_i$. Khi chỉ có một lớp đúng c, $H=-\\ln p_c$ nếu $p_c>0$. Khi xác suất lớp đúng tiến về 0, mất mát tăng không bị chặn.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Bayes cho bộ phân loại")),
                    ("text", Text("Với dữ liệu rời rạc và $P(x)>0$, công thức Bayes cho $P(C\\mid x)=P(x\\mid C)P(C)/P(x)$ khi $P(C)>0$. Nếu mọi lỗi phân loại có cùng chi phí, chọn một lớp có xác suất hậu nghiệm lớn nhất sẽ giảm thiểu xác suất sai tại x.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Đánh giá mô hình")),
                    ("text", Text("Ước lượng tham số trên tập huấn luyện, chọn mô hình bằng tập xác thực hoặc kiểm định chéo. Giữ riêng tập kiểm tra để đánh giá cuối cùng. Chênh lệch lớn giữa hai kết quả có thể do học quá khớp hoặc do phân phối dữ liệu thay đổi.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("So với đường cơ sở")),
                    ("text", Text("Nếu lớp chiếm đa số lúc huấn luyện cũng chiếm $80\\%$ tập kiểm tra thì luôn chọn lớp đó đạt $80\\%$. Mô hình đạt $85\\%$ chỉ hơn mốc này $5$ điểm phần trăm. Cần xem riêng tỉ lệ phát hiện lớp thiểu số.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Cái giá của một dự đoán sai đầy tự tin")),
                    ("text", Text("Xác suất dự đoán cho lớp đúng là 0,9 thì $-\\ln(0{,}9)\\approx0{,}105$. Nếu giảm xuống 0,1 thì $-\\ln(0{,}1)\\approx2{,}303$. Tỉ số hai mức mất mát xấp xỉ 21,85.")),
                ]),
            ])),
        ]),
    ])),
    ("canNho", List(&[
        Text("Phân phối rời rạc có tổng xác suất bằng $1$; mật độ liên tục có tích phân toàn miền bằng $1$."),
        Text("Với biến liên tục, $P(X=a)=0$ nhưng xác suất trên khoảng có thể dương."),
        Text("Kỳ vọng rời rạc $E[X]=\\sum xP(X=x)$ và phương sai $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$."),
        Text("Kỳ vọng là trung bình có trọng số, không nhất thiết là giá trị xuất hiện nhiều nhất."),
        Text("Nếu $X\\sim \\operatorname{Bin}(n,p)$ thì $E[X]=np$ và $\\operatorname{Var}(X)=np(1-p)$."),
        Text("Chuẩn hóa phân phối chuẩn bằng $Z=\\frac{X-\\mu}{\\sigma}$ khi $\\sigma>0$."),
        Text("Giữ dữ liệu quan sát cố định và thay đổi tham số để cực đại hóa hàm hợp lý. Với hàm hợp lý dương, lấy logarit không làm đổi tập điểm cực đại toàn cục."),
        Text("Khi có một lớp đúng và xác suất dự đoán cho lớp đó là $p>0$, mất mát entropy chéo dùng logarit tự nhiên bằng $-\\ln p$."),
    ])),
    ("lienQuan", List(&[
        Object(&[
            ("id", Text("probability")),
            ("vi", Text("Xác suất cơ bản cung cấp phép đếm, biến cố và quy tắc cộng nhân trước khi dùng biến ngẫu nhiên.")),
        ]),
        Object(&[
            ("id", Text("thong-ke")),
            ("vi", Text("Thống kê mô tả dùng trung bình, phương sai và tương quan để tóm tắt dữ liệu quan sát.")),
        ]),
        Object(&[
            ("id", Text("calculus-advanced")),
            ("vi", Text("Giải tích nâng cao cung cấp tích phân và giới hạn để xử lý mật độ và định lý giới hạn.")),
        ]),
    ])),
    ("checks", List(&[
        Object(&[("expr", Text("log(Rational(1,10))")), ("expect", Text("-log(10)"))]),
        Object(&[("expr", Text("log(Rational(9,10))")), ("expect", Text("log(9)-log(10)"))]),
        Object(&[("expr", Text("Rational(85,100)-Rational(80,100)")), ("expect", Text("Rational(1,20)"))]),
        Object(&[("expr", Text("Rational(9,10)*Rational(8,10)*Rational(7,10)")), ("expect", Text("Rational(63,125)"))]),
        Object(&[
            ("expr", Text("Integer(0)*Rational(1,5) + Integer(1)*Rational(1,2) + Integer(2)*Rational(3,10)")),
            ("expect", Text("Rational(11,10)")),
        ]),
        Object(&[("expr", Text("Rational(17,10) - Rational(121,100)")), ("expect", Text("Rational(49,100)"))]),
        Object(&[("expr", Text("binomial(4,2)*Rational(1,16)")), ("expect", Text("Rational(3,8)"))]),
        Object(&[("expr", Text("Rational(14-10,2)")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Integer(10)*Rational(1,2)")), ("expect", Text("5"))]),
        Object(&[("expr", Text("Integer(10)*Rational(1,2)*Rational(1,2)")), ("expect", Text("Rational(5,2)"))]),
        Object(&[("expr", Text("Rational(1,5)+Rational(1,2)+Rational(3,10)")), ("expect", Text("1"))]),
        Object(&[("expr", Text("Integer(3)*Rational(1,2)*Rational(1,2)")), ("expect", Text("Rational(3,4)"))]),
    ])),
]);
