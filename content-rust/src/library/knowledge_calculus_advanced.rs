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
                    ("text", Text("Trên mặt $z=f(x,y)$, cắt theo mặt phẳng $y=b$. Độ dốc của đường cắt tại $x=a$ là $f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$ nếu giới hạn hữu hạn tồn tại. Giữ $x=a$ và thay đổi biến còn lại để tính $f_y(a,b)$.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Gradient")),
                    ("text", Text("Với $f$ khả vi tại $p$, đặt $\\nabla f(p)=(f_x(p),f_y(p))$. Theo vectơ đơn vị $u$, đạo hàm theo hướng là $D_u f(p)=\\nabla f(p)\\cdot u$. Nếu gradient khác không, hướng của nó cho tốc độ tăng lớn nhất $\\|\\nabla f(p)\\|$. Nếu gradient bằng không, mọi hướng có cùng tốc độ bậc nhất bằng không.")),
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
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Đạo hàm toàn phần và ma trận Jacobi")),
                    ("text", Text("Cho $F:\\mathbb R^n\\to\\mathbb R^m$. Khả vi tại $p$ nghĩa là có ánh xạ tuyến tính $L$ sao cho $F(p+h)=F(p)+Lh+r(h)$ với $\\|r(h)\\|/\\|h\\|\\to0$ khi $h\\to0$. Đạo hàm toàn phần là $L$, có ma trận $J_{ij}=\\partial F_i/\\partial x_j$ tại điểm đó. Mỗi hàng ứng với một đầu ra, mỗi cột ứng với một biến đầu vào.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Đạo hàm dọc theo một đường đi")),
                    ("text", Text("Nếu $f$ có các đạo hàm riêng liên tục trong lân cận thì hàm khả vi ở đó. Dọc đường khả vi $(x(t),y(t))$, quy tắc dây chuyền cho $\\frac{df}{dt}=f_x x'+f_y y'$. Cả hai đạo hàm riêng được tính tại điểm đang đi qua.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Tự kiểm độ dốc theo hướng")),
                    ("text", Text("Với $f=x^2+y^2$ tại $(1,2)$, đi theo vectơ $(3,4)$. Mỗi đơn vị quãng đường cho tốc độ tăng bao nhiêu? Chia vectơ cho độ dài $5$ rồi tính $(2,4)\\cdot(3/5,4/5)=22/5$. Nếu đi với vận tốc $(3,4)$ thì tốc độ thay đổi theo thời gian là $22$.")),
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
        Object(&[
            ("title", Text("Dãy đa thức Taylor và chuỗi Taylor")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Khớp giá trị và các đạo hàm")),
                    ("text", Text("Nếu $f$ có đạo hàm đến cấp $n$ tại $a$, đặt $T_n(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k$. Đa thức này khớp giá trị và các đạo hàm đến cấp đã chọn tại tâm. Với $a=0$ ta gọi đó là đa thức Maclaurin.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Chặn sai số bằng phần dư Lagrange")),
                    ("text", Text("Nếu $f$ có đạo hàm liên tục đến cấp $n+1$ trên đoạn nối $a$ với $x$ và $|f^{(n+1)}|\\le M$ ở đó thì $|f(x)-T_n(x)|\\le M|x-a|^{n+1}/(n+1)!$. Muốn đạt độ chính xác cho trước, tăng bậc đến khi cận này đủ nhỏ nếu có thể.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Điều kiện để chuỗi biểu diễn hàm")),
                    ("text", Text("Với hàm trơn vô hạn quanh tâm, các đa thức $T_0,T_1,\\ldots$ là dãy tổng riêng của chuỗi Taylor. Tại mỗi điểm đang xét, chuỗi biểu diễn đúng hàm khi và chỉ khi $f(x)-T_n(x)\\to0$. Có đủ mọi đạo hàm vẫn chưa bảo đảm điều đó.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Ước lượng hàm mũ có kiểm soát sai số")),
                    ("text", Text("Mọi đạo hàm của $e^x$ tại $0$ đều bằng $1$, nên $T_2(x)=1+x+x^2/2$. Tại $x=1/10$ ta được $T_2(1/10)=221/200$. Trên đoạn từ tâm đến điểm này, $e^x<2$, nên sai số nhỏ hơn $2(1/10)^3/6=1/3000$.")),
                ]),
                Object(&[
                    ("kind", Text("tinh-chat")),
                    ("title", Text("Chuỗi của hàm mũ")),
                    ("text", Text("Với mỗi $x$ thực cố định, có thể lấy $M=e^{|x|}$ cho mọi bậc. Vì $|x|^{n+1}/(n+1)!\\to0$, phần dư tiến về không. Do đó $e^x=\\sum_{k=0}^{\\infty}x^k/k!$ trên toàn trục số.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Tự kiểm với một tâm khác không")),
                    ("text", Text("Tìm xấp xỉ bậc hai của $f(x)=\\ln x$ quanh $a=1$. Vì $\\ln1=0$, $f'(1)=1$ và $f''(1)=-1$, ta được $T_2(x)=(x-1)-(x-1)^2/2$. Khi $x=1{,}1$ thì $\\ln x\\approx0{,}095$. Biến nhỏ ở đây là khoảng lệch so với tâm.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Phương trình vi phân tuyến tính")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Dạng tuyến tính cấp một")),
                    ("text", Text("Trong $a(x)y'+b(x)y=c(x)$, ẩn là hàm $y$. Trên từng khoảng có $a(x)\\ne0$, chia cho hệ số này để được $y'+p(x)y=q(x)$. Hệ số chỉ phụ thuộc biến độc lập. Các số hạng như $y^2$ hay $yy'$ làm mất tính tuyến tính.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Dùng nhân tử tích phân")),
                    ("text", Text("Nếu $p,q$ liên tục trên khoảng chứa $x_0$, đặt $\\mu(x)=e^{\\int_{x_0}^x p(t)\\,dt}>0$. Vì $\\mu'=p\\mu$, nhân hai vế với nhân tử này cho $(\\mu y)'=\\mu q$. Bây giờ có thể tích phân hai vế.")),
                ]),
                Object(&[
                    ("kind", Text("cong-thuc")),
                    ("title", Text("Điều kiện ban đầu")),
                    ("text", Text("Vì $\\mu(x_0)=1$, nghiệm duy nhất thỏa $y(x_0)=y_0$ là $y(x)=\\frac{y_0+\\int_{x_0}^x\\mu(t)q(t)\\,dt}{\\mu(x)}$. Không có điều kiện đầu thì giữ một hằng số tùy ý thay cho giá trị ban đầu.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Nhiệt độ tiến về nhiệt độ phòng")),
                    ("text", Text("Đo thời gian bằng phút và nhiệt độ bằng độ C. Giả sử $T'=-0{,}1(T-20)$ và $T(0)=80$. Nhân với $e^{0{,}1t}$ sau khi chuyển vế được $(e^{0{,}1t}T)'=2e^{0{,}1t}$. Tích phân cho $T(t)=20+60e^{-0{,}1t}$. Hiệu nhiệt độ giảm một nửa sau $10\\ln2$ phút.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Tự kiểm bằng phép thế")),
                    ("text", Text("Thay $t=0$ vào nghiệm thu được $20+60=80$. Lấy đạo hàm cho $T'=-6e^{-0{,}1t}$, đúng bằng $-0{,}1(T-20)$. Khi thời gian tăng vô hạn, số hạng mũ tiến về không nên nhiệt độ tiến về $20$ độ C.")),
                ]),
                Object(&[
                    ("kind", Text("cach-lam")),
                    ("title", Text("Cấp hai thuần nhất với hệ số hằng thực")),
                    ("text", Text("Với $y''+by'+cy=0$, thử $y=e^{rx}$ rồi giải $r^2+br+c=0$. Hai nghiệm thực phân biệt cho $y=Ae^{r_1x}+Be^{r_2x}$. Nghiệm kép cho $y=(A+Bx)e^{rx}$. Hai nghiệm $\\alpha\\pm i\\beta$ với $\\beta>0$ cho $y=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)$. Xác định hai hằng số từ giá trị hàm và đạo hàm tại cùng một điểm.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Nghiệm kép cần hai hàm độc lập")),
                    ("text", Text("Giải $y''-2y'+y=0$ với $y(0)=0$ và $y'(0)=1$. Phương trình đặc trưng $(r-1)^2=0$ cho $y=(A+Bx)e^x$. Hai điều kiện cho $A=0$ và $A+B=1$, suy ra $y=xe^x$. Nếu chỉ giữ hàm mũ thì không thể thỏa cả hai điều kiện.")),
                ]),
            ])),
        ]),
        Object(&[
            ("title", Text("Tối ưu và quy hoạch có ràng buộc")),
            ("items", List(&[
                Object(&[
                    ("kind", Text("dinh-nghia")),
                    ("title", Text("Miền khả thi")),
                    ("text", Text("Quy hoạch toán học chọn giá trị các biến quyết định để cực đại hoặc cực tiểu hàm mục tiêu $f$ trên miền thỏa tất cả ràng buộc. Nếu mục tiêu và ràng buộc đều tuyến tính theo biến thì đó là quy hoạch tuyến tính. Phải kiểm tra miền có điểm khả thi và giá trị tối ưu có đạt được hay không.")),
                ]),
                Object(&[
                    ("kind", Text("dinh-ly")),
                    ("title", Text("Phương pháp nhân tử Lagrange")),
                    ("text", Text("Giả sử $f,g$ có đạo hàm riêng liên tục gần một cực trị địa phương trên đường $g(x,y)=c$, không có ràng buộc khác đang hoạt động. Nếu $\\nabla g\\ne0$ tại đó thì $\\nabla f=\\lambda\\nabla g$ với một số thực $\\lambda$. Đạo hàm của mục tiêu dọc tiếp tuyến khả thi bằng không.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Chia nguồn lực giữa hai công đoạn")),
                    ("text", Text("Chia $12$ giờ cho hai công đoạn, $x+y=12$ với $x,y\\ge0$, để tối đa hóa chỉ số $f=xy$. Điều kiện $(y,x)=\\lambda(1,1)$ cho $x=y=6$. Thay biến được $f=x(12-x)=36-(x-6)^2\\le36$. Hai đầu mút cho $0$, nên chia đều đạt tối đa toàn cục.")),
                ]),
                Object(&[
                    ("kind", Text("vi-du")),
                    ("title", Text("Quy hoạch tuyến tính trên một tam giác")),
                    ("text", Text("Với $x,y\\ge0$ và $x+y\\le12$, tối đa hóa $P=3x+2y$. Dù $\\nabla P=(3,2)$ không bao giờ bằng không, ta có $P=3(x+y)-y\\le36$. Dấu bằng đạt tại $(12,0)$. Ở đây phương án tốt nhất nằm tại một đỉnh của miền khả thi.")),
                ]),
                Object(&[
                    ("kind", Text("luu-y")),
                    ("title", Text("Tự kiểm khi nguồn lực bị giới hạn")),
                    ("text", Text("Nếu công đoạn đầu chỉ được dùng $x\\le4$ giờ trong bài chia thời gian, phương án chia đều bị loại. Trên $[0,4]$ ta có $f'(x)=12-2x>0$, nên chọn $(4,8)$ và đạt $32$. Luôn xét thêm biên, góc và những điểm không thỏa điều kiện áp dụng nhân tử Lagrange.")),
                ]),
            ])),
        ]),
    ])),
    ("canNho", List(&[
        Text("Chuỗi hội tụ khi tổng riêng có giới hạn hữu hạn; $a_n\\to0$ chỉ là điều kiện cần."),
        Text("Chuỗi hình học $\\sum_{n=0}^{\\infty}r^n$ hội tụ khi $|r|<1$ và có tổng $\\frac{1}{1-r}$."),
        Text("Chuỗi p $\\sum_{n=1}^{\\infty}1/n^p$ hội tụ khi $p>1$ và phân kỳ khi $p\\le1$."),
        Text("Khi lấy đạo hàm riêng theo một biến, coi các biến còn lại là hằng."),
        Text("Với hàm khả vi, nếu gradient khác vectơ không thì nó chỉ hướng tăng nhanh nhất. Đạo hàm theo hướng đơn vị là hình chiếu có dấu của gradient lên hướng đó."),
        Text("Tích phân kép trên hình chữ nhật có thể đổi thứ tự khi điều kiện Fubini thỏa."),
        Text("Chuỗi Taylor biểu diễn hàm tại điểm xét khi phần dư tiến về không."),
        Text("Với phương trình tuyến tính cấp một, chuẩn hóa rồi tìm nhân tử tích phân và kiểm lại điều kiện đầu."),
        Text("Điều kiện Lagrange cho ứng viên. Muốn kết luận tối ưu toàn cục, cần xét toàn miền khả thi."),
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
        Object(&[("expr", Text("sqrt(3**2+4**2)")), ("expect", Text("5"))]),
        Object(&[("expr", Text("diff((1+3*t)**2+(2+4*t)**2,t).subs(t,0)")), ("expect", Text("22"))]),
        Object(&[("expr", Text("diff((1+3*t/5)**2+(2+4*t/5)**2,t).subs(t,0)")), ("expect", Text("Rational(22,5)"))]),
        Object(&[("expr", Text("series(exp(x),x,0,3).removeO()")), ("expect", Text("1+x+x**2/2"))]),
        Object(&[("expr", Text("series(exp(x),x,0,3).removeO().subs(x,Rational(1,10))")), ("expect", Text("Rational(221,200)"))]),
        Object(&[("expr", Text("2*Rational(1,10)**3/6")), ("expect", Text("Rational(1,3000)"))]),
        Object(&[("expr", Text("Abs(exp(Rational(1,10))-Rational(221,200)) < Rational(1,3000)")), ("expect", Text("True"))]),
        Object(&[("expr", Text("diff(20+60*exp(-t/10),t)")), ("expect", Text("-(20+60*exp(-t/10)-20)/10"))]),
        Object(&[("expr", Text("(20+60*exp(-t/10)).subs(t,0)")), ("expect", Text("80"))]),
        Object(&[("expr", Text("(20+60*exp(-t/10)).subs(t,10*log(2))")), ("expect", Text("50"))]),
        Object(&[("expr", Text("limit(20+60*exp(-t/10),t,oo)")), ("expect", Text("20"))]),
        Object(&[("expr", Text("solve(diff(x*(12-x),x),x)")), ("expect", Text("[6]"))]),
        Object(&[("expr", Text("expand(x*(12-x))")), ("expect", Text("36-(x-6)**2"))]),
        Object(&[("expr", Text("[(x*(12-x)).subs(x,0),(x*(12-x)).subs(x,6),(x*(12-x)).subs(x,12)]")), ("expect", Text("[0,36,0]"))]),
        Object(&[("expr", Text("3*12+2*0")), ("expect", Text("36"))]),
        Object(&[("expr", Text("4*(12-4)")), ("expect", Text("32"))]),
        Object(&[("expr", Text("series(log(x),x,1,3).removeO()")), ("expect", Text("(x-1)-(x-1)**2/2"))]),
        Object(&[("expr", Text("series(log(x),x,1,3).removeO().subs(x,Rational(11,10))")), ("expect", Text("Rational(19,200)"))]),
        Object(&[("expr", Text("diff(x*exp(x),x,2)-2*diff(x*exp(x),x)+x*exp(x)")), ("expect", Text("0"))]),
        Object(&[("expr", Text("(x*exp(x)).subs(x,0)")), ("expect", Text("0"))]),
        Object(&[("expr", Text("diff(x*exp(x),x).subs(x,0)")), ("expect", Text("1"))]),
    ])),
]);
