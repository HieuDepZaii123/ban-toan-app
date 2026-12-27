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
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Hàm phân phối tích lũy nhị thức")),
                    ("text", Text("Với $X\\sim\\operatorname{Bin}(n,p)$, hàm phân phối tích lũy là $F(k)=P(X\\le k)=\\sum_{i=0}^{k}\\binom{n}{i}p^i(1-p)^{n-i}$. Từ đó $P(X\\ge k)=1-F(k-1)$, công thức hữu ích cho câu hỏi «ít nhất $k$ lần thành công». Điều kiện vẫn là $n$ phép thử Bernoulli độc lập cùng xác suất $p$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Xấp xỉ chuẩn của phân phối nhị thức")),
                    ("text", Text("Khi $np\\ge5$ và $n(1-p)\\ge5$, phân phối của $X\\sim\\operatorname{Bin}(n,p)$ xấp xỉ chuẩn có trung bình $np$ và phương sai $np(1-p)$, nên $Z=\\frac{X-np}{\\sqrt{np(1-p)}}$ gần chuẩn tắc. Với xác suất trên một khoảng rời rạc, hiệu chỉnh liên tục bằng cách thay $X\\le k$ bởi $X<k+\\frac{1}{2}$ giúp xấp xỉ tốt hơn.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Tính xác suất tích lũy nhị thức")),
                    ("text", Text("Tung $10$ lần đồng xu cân đối, $X\\sim\\operatorname{Bin}\\left(10,\\frac{1}{2}\\right)$. Xác suất có không quá $1$ lần ngửa là $F(1)=\\frac{1}{1024}+\\frac{10}{1024}=\\frac{11}{1024}$, nên xác suất có ít nhất $2$ lần ngửa là $1-\\frac{11}{1024}=\\frac{1013}{1024}$. Kỳ vọng là $5$ và phương sai là $\\frac{5}{2}$.")),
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
        Object(&[
            ("title", Text("Hàm phân phối, mật độ và phân vị")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hàm phân phối tích lũy (CDF)")),
                    ("text", Text("Hàm phân phối tích lũy của biến ngẫu nhiên $X$ là $F(x)=P(X\\le x)$ cho mọi số thực $x$. Hàm này không giảm, liên tục phải và có giới hạn $0$ khi $x\\to-\\infty$, $1$ khi $x\\to+\\infty$. Mọi xác suất khoảng đều đọc được từ CDF: $P(a<X\\le b)=F(b)-F(a)$ và $P(X>a)=1-F(a)$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("CDF rời rạc và liên tục")),
                    ("text", Text("Nếu $X$ rời rạc với hàm khối $p(k)$ thì $F(x)=\\sum_{k\\le x}p(k)$ là hàm bậc thang, nhảy tại các giá trị có xác suất dương. Nếu $X$ liên tục với mật độ $f$ thì $F(x)=\\int_{-\\infty}^{x}f(t)\\,dt$ là hàm liên tục, và $F'(x)=f(x)$ tại mọi điểm mà $f$ liên tục.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Hàm mật độ xác suất (PDF)")),
                    ("text", Text("Hàm mật độ xác suất $f$ của biến liên tục thỏa $f(x)\\ge0$ và $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$. Xác suất không phải là giá trị của mật độ tại một điểm, mà là diện tích dưới đường mật độ trên một khoảng: $P(a\\le X\\le b)=\\int_a^b f(x)\\,dx$. Vì vậy $f(x)$ có thể lớn hơn $1$ mà vẫn là mật độ hợp lệ.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Phân vị và hàm ngược CDF")),
                    ("text", Text("Với $0<p<1$, phân vị bậc $p$ là $Q(p)=\\inf\\{x:F(x)\\ge p\\}$. Khi $F$ liên tục và tăng nghiêm ngặt thì $Q=F^{-1}$ và $F(Q(p))=p$. Trung vị là $Q(0{,}5)$, các tứ phân vị là $Q(0{,}25)$ và $Q(0{,}75)$; nếu $F$ có bậc thang thì dùng định nghĩa infimum thay vì tìm nghiệm $F(x)=p$, vì nghiệm có thể không tồn tại.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Phân vị của phân phối chuẩn")),
                    ("text", Text("Nếu $X\\sim N(\\mu,\\sigma^2)$ thì $F(x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$ và $Q(p)=\\mu+\\sigma\\Phi^{-1}(p)$ với $\\sigma>0$. Các mốc thường dùng là $\\Phi^{-1}(0{,}5)=0$, $\\Phi^{-1}(0{,}975)\\approx1{,}96$ và $\\Phi^{-1}(0{,}995)\\approx2{,}576$, nền tảng của khoảng tin cậy và kiểm định giả thuyết.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Tính xác suất qua CDF")),
                    ("text", Text("Xác định đúng dạng biến rời rạc hay liên tục, viết $F(x)$ theo công thức của phân phối đó, rồi biến mọi câu hỏi về hiệu hai giá trị của $F$. Với biến chuẩn, chuẩn hóa đầu mút bằng $z=\\frac{x-\\mu}{\\sigma}$ trước khi tra $\\Phi$; vẽ sơ đồ khoảng cần tính để tránh nhầm dấu bất đẳng thức.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("CDF của phân phối đều và mũ")),
                    ("text", Text("Với $X\\sim U(0,10)$, $F(x)=\\frac{x}{10}$ trên $[0;10]$, nên $P(2<X\\le7)=\\frac{7}{10}-\\frac{2}{10}=\\frac{1}{2}$ và $Q(0{,}9)=9$. Với thời gian chờ mũ có tốc độ $r>0$, $F(x)=1-e^{-rx}$ khi $x\\ge0$, nên $P(X>t)=e^{-rt}$; ở $r=\\frac{1}{5}$ và $t=5$ ta được $e^{-1}\\approx0{,}368$.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Đọc đúng CDF ở điểm rời rạc")),
                    ("text", Text("Với biến rời rạc, $P(X\\le k)=F(k)$ khác $P(X<k)=F(k^-)$ vì có nhảy tại $k$. Đừng dùng $F(k)$ thay cho $F(k^-)$ trong công thức $P(X\\ge k)=1-F(k^-)$; nếu tính nhầm thì chính giá trị $X=k$ bị loại hoặc được cộng hai lần.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Kiểm định giả thuyết")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Giả thuyết không và giả thuyết đối")),
                    ("text", Text("Kiểm định giả thuyết bắt đầu từ giả thuyết không $H_0$, thường là «không có khác biệt» hay «tham số bằng giá trị chuẩn», và giả thuyết đối $H_1$ là điều muốn tìm bằng chứng. Chọn mức ý nghĩa $\\alpha$ trước khi tính, thường $0{,}05$ hoặc $0{,}01$. Bác bỏ $H_0$ không chứng minh $H_1$ đúng tuyệt đối, còn không bác bỏ không chứng minh $H_0$ đúng.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Mức ý nghĩa, p-value và hai loại sai")),
                    ("text", Text("Giá trị p là xác suất, giả sử $H_0$ đúng, nhận được thống kê kiểm định ít nhất cực đoan như dữ liệu quan sát. Bác bỏ $H_0$ khi $p\\le\\alpha$. Sai loại I là bác bỏ $H_0$ dù nó đúng, xác suất do $\\alpha$ kiểm soát; sai loại II là không bác bỏ $H_0$ dù nó sai. Giá trị p không phải xác suất $H_0$ đúng.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm định z cho số trung bình")),
                    ("text", Text("Khi độ lệch chuẩn tổng thể $\\sigma$ đã biết hoặc cỡ mẫu đủ lớn, kiểm định giá trị $\\mu_0$ dùng $Z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}$. Với $H_1:\\mu\\ne\\mu_0$ thì bác bỏ $H_0$ khi $|Z|>z_{1-\\alpha/2}$, trong đó $z_{0{,}975}\\approx1{,}96$ ở mức $5\\%$. Cần các quan sát độc lập và $\\sigma>0$.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm định t cho số trung bình")),
                    ("text", Text("Khi $\\sigma$ chưa biết, thay $\\sigma$ bằng độ lệch chuẩn mẫu $s$ và dùng $T=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$ có phân phối $t$ với $n-1$ bậc tự do nếu dữ liệu xấp xỉ chuẩn. Với hai mẫu độc lập có phương sai xấp xỉ bằng nhau, $t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}}$ với $s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$ và $n_1+n_2-2$ bậc tự do.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm định Chi-square")),
                    ("text", Text("Kiểm định phù hợp so sánh tần số quan sát $O_i$ với tần số kỳ vọng $E_i$ bằng $\\chi^2=\\sum_{i=1}^{k}\\frac{(O_i-E_i)^2}{E_i}$, bậc tự do $k-1$, cần mọi $E_i$ đủ lớn, thường không nhỏ hơn $5$. Trên bảng liên bảng có $r$ hàng và $c$ cột, $E_{ij}=\\frac{O_{i\\cdot}O_{\\cdot j}}{n}$ và bậc tự do là $(r-1)(c-1)$ để kiểm định tính độc lập của hai biến phân loại.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Kiểm định F về phương sai")),
                    ("text", Text("Để so sánh phương sai của hai mẫu độc lập xấp xỉ chuẩn, dùng $F=\\frac{s_1^2}{s_2^2}$, đặt mẫu có phương sai lớn hơn lên tử, với bậc tự do $(n_1-1,\\,n_2-1)$; nếu hai tổng thể có cùng phương sai thì $F$ gần $1$. Đây là kiểm định F của hai phương sai, khác với thống kê $F=\\frac{MSG}{MSE}$ trong ANOVA so sánh ba nhóm trung bình trở lên.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Áp dụng kiểm định z và Chi-square")),
                    ("text", Text("Một mẫu $n=100$ có $\\bar x=52$ và $\\sigma=10$; với $H_0:\\mu=50$ ta có $Z=\\frac{52-50}{10/\\sqrt{100}}=2$, vượt ngưỡng $1{,}96$ nên bác bỏ $H_0$ ở mức $5\\%$. Trong bảng liên bảng $2\\times2$, nếu một tần số kỳ vọng nhỏ hơn $5$ thì không dùng công thức $\\chi^2$ trên mà cần gộp nhóm hoặc dùng kiểm định chính xác của Fisher.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Điều kiện áp dụng và cách đọc p-value")),
                    ("text", Text("Mỗi kiểm định có giả thiết riêng: z cần $\\sigma$ biết hoặc $n$ lớn, t cần dữ liệu gần chuẩn khi $n$ nhỏ, $\\chi^2$ cần tần số kỳ vọng đủ lớn, còn F rất nhạy với độ lệch khỏi phân phối chuẩn. Kết quả có ý nghĩa thống kê chưa chắc quan trọng trong thực tế, và chạy nhiều kiểm định cùng lúc làm tăng xác suất báo sai ít nhất một lần.")),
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
        Text("CDF $F(x)=P(X\\le x)$ tăng từ $0$ đến $1$; $P(a<X\\le b)=F(b)-F(a)$ và $Q(p)=F^{-1}(p)$ khi $F$ liên tục tăng nghiêm ngặt."),
        Text("Giá trị p không phải xác suất $H_0$ đúng; chọn kiểm định z, t, $\\chi^2$ hay F theo giả thiết và cỡ mẫu, không theo kết quả mong muốn."),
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
        Object(&[("expr", Text("Integer(0)*Rational(1,5) + Integer(1)*Rational(1,2) + Integer(2)*Rational(3,10)")), ("expect", Text("Rational(11,10)"))]),
        Object(&[("expr", Text("Rational(17,10) - Rational(121,100)")), ("expect", Text("Rational(49,100)"))]),
        Object(&[("expr", Text("binomial(4,2)*Rational(1,16)")), ("expect", Text("Rational(3,8)"))]),
        Object(&[("expr", Text("Rational(14-10,2)")), ("expect", Text("2"))]),
        Object(&[("expr", Text("Integer(10)*Rational(1,2)")), ("expect", Text("5"))]),
        Object(&[("expr", Text("Integer(10)*Rational(1,2)*Rational(1,2)")), ("expect", Text("Rational(5,2)"))]),
        Object(&[("expr", Text("Rational(1,5)+Rational(1,2)+Rational(3,10)")), ("expect", Text("1"))]),
        Object(&[("expr", Text("Integer(3)*Rational(1,2)*Rational(1,2)")), ("expect", Text("Rational(3,4)"))]),
        Object(&[("expr", Text("binomial(10,0)*Rational(1,2)**10 + binomial(10,1)*Rational(1,2)**10")), ("expect", Text("Rational(11, 1024)"))]),
        Object(&[("expr", Text("1 - (binomial(10,0)*Rational(1,2)**10 + binomial(10,1)*Rational(1,2)**10)")), ("expect", Text("Rational(1013, 1024)"))]),
        Object(&[("expr", Text("Rational(52-50, 10/sqrt(100))")), ("expect", Text("2"))]),
        Object(&[("expr", Text("1 - exp(-Rational(1,5)*5)")), ("expect", Text("1 - exp(-1)"))]),
        Object(&[("expr", Text("Rational(7,10) - Rational(2,10)")), ("expect", Text("Rational(1,2)"))]),
    ])),
]);
