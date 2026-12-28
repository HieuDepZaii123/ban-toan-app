use super::{Node, Node::*};

pub(super) static LOP11: Node = Object(&[
    ("grade", Int(11)),
    ("band", Text("thpt")),
    ("title", Text("Lượng giác, dãy số, giới hạn, mũ, logarit và đạo hàm.")),
    ("titleEn", Text("Trigonometry, sequences, limits, exponentials, logarithms and derivatives.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("luong-giac")),
            ("title", Text("Lượng giác")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("goc-lg")),
                    ("title", Text("Góc lượng giác")),
                    ("summary", Text("Một góc lượng giác có cạnh đầu và cạnh cuối. Trên đường tròn đơn vị, sin là tung độ và côsin là hoành độ. Hai góc hơn kém bội của $2\\pi$ có cùng sin và cùng côsin.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sin\\frac{5\\pi}{6}$ và $\\cos\\frac{5\\pi}{6}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Sin bằng $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$.")),
                                    ("why", Text("Góc $\\frac{5\\pi}{6}$ và góc $\\frac{\\pi}{6}$ bù nhau. Sin của góc bù bằng sin của góc đó.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Côsin bằng $-\\frac{\\sqrt{3}}{2}$.")),
                                    ("why", Text("Cùng một cặp góc bù, côsin đổi dấu. Góc này ở góc phần tư thứ hai nên côsin âm.")),
                                ]),
                            ])),
                            ("ket", Text("Sin bằng $\\frac{1}{2}$ và côsin bằng $-\\frac{\\sqrt{3}}{2}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sin(5*pi/6)")), ("expect", Text("Rational(1,2)"))]),
                                Object(&[("expr", Text("cos(5*pi/6)")), ("expect", Text("-sqrt(3)/2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sin\\frac{\\pi}{2}$.")),
                            ("answer", Text("Sin bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(pi/2)")), ("expect", Text("1"))])])),
                            ("why", Text("Cạnh cuối nằm trên trục tung dương của đường tròn đơn vị, nên tung độ bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\cos\\frac{7\\pi}{6}$.")),
                            ("answer", Text("Côsin bằng $-\\frac{\\sqrt{3}}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("cos(7*pi/6)")), ("expect", Text("-sqrt(3)/2"))])])),
                            ("why", Text("Góc này hơn $\\pi$ và chưa tới $\\frac{3\\pi}{2}$, nên ở góc phần tư thứ ba, côsin âm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai góc $\\frac{\\pi}{3}$ và $\\frac{7\\pi}{3}$ có cùng sin hay không?")),
                            ("answer", Text("Có, vì hai góc hơn nhau đúng $2\\pi$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(pi/3)-sin(7*pi/3)")), ("expect", Text("0"))])])),
                            ("why", Text("Thêm một vòng $2\\pi$ không đổi tung độ trên đường tròn đơn vị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Trigonometric angles")),
                    ("figure", Undefined),
                    ("topicId", Text("trig")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text("unit-circle")),
                ]),
                Object(&[
                    ("id", Text("cong-thuc")),
                    ("title", Text("Công thức cộng, nhân đôi và biến đổi tổng thành tích")),
                    ("summary", Text("Công thức cộng: $\\sin(a+b)=\\sin a\\cos b+\\cos a\\sin b$. Nhân đôi: $\\cos 2a=2\\cos^2 a-1$. Tổng thành tích: $\\sin a+\\sin b=2\\sin\\frac{a+b}{2}\\cos\\frac{a-b}{2}$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sin 75^\\circ$ bằng công thức cộng của $45^\\circ$ và $30^\\circ$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khai triển $\\sin 45^\\circ\\cos 30^\\circ+\\cos 45^\\circ\\sin 30^\\circ$.")),
                                    ("why", Text("Công thức cộng áp dụng đúng cho tổng hai góc. Mỗi số hạng là một tích sin với côsin.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị bằng $\\frac{\\sqrt{6}+\\sqrt{2}}{4}$.")),
                                    ("why", Text("Thay $\\sin 45^\\circ=\\cos 45^\\circ=\\frac{\\sqrt{2}}{2}$, $\\cos 30^\\circ=\\frac{\\sqrt{3}}{2}$ và $\\sin 30^\\circ=\\frac{1}{2}$, rồi quy đồng mẫu $4$.")),
                                ]),
                            ])),
                            ("ket", Text("Sin của $75^\\circ$ bằng $\\frac{\\sqrt{6}+\\sqrt{2}}{4}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sin(pi/4)*cos(pi/6)+cos(pi/4)*sin(pi/6)")), ("expect", Text("(sqrt(6)+sqrt(2))/4"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Dùng $\\cos 2a=2\\cos^2 a-1$ để tính $\\cos\\frac{\\pi}{3}$ từ $\\cos\\frac{\\pi}{6}$.")),
                            ("answer", Text("Côsin bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*cos(pi/6)**2-1")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Nhân đôi góc $\\frac{\\pi}{6}$ được $\\frac{\\pi}{3}$. Công thức nhân đôi cho đúng côsin của góc mới.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\sin\\frac{\\pi}{3}+\\sin\\frac{\\pi}{6}$ bằng biến đổi tổng thành tích, rồi đối chiếu giá trị.")),
                            ("answer", Text("Tổng bằng $\\frac{\\sqrt{3}+1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(pi/3)+sin(pi/6)")), ("expect", Text("(sqrt(3)+1)/2"))])])),
                            ("why", Text("Biến đổi tổng thành tích không đổi giá trị. Cộng trực tiếp hai sin cũng ra cùng một số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\sin\\frac{\\pi}{2}$ bằng công thức cộng của $\\frac{\\pi}{6}$ và $\\frac{\\pi}{3}$.")),
                            ("answer", Text("Sin bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(pi/6)*cos(pi/3)+cos(pi/6)*sin(pi/3)")), ("expect", Text("1"))])])),
                            ("why", Text("Tổng hai góc là góc vuông. Công thức cộng phải ra sin của góc vuông.")),
                        ]),
                    ])),
                    ("titleEn", Text("Addition, double-angle and sum-to-product formulas")),
                    ("figure", Undefined),
                    ("topicId", Text("trig")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("do-thi-lg")),
                    ("title", Text("Hàm số lượng giác và đồ thị")),
                    ("summary", Text("Hàm $y=\\sin x$ có tập giá trị $[-1;1]$ và chu kỳ $2\\pi$. Hàm $y=a\\sin x$ với $a>0$ có giá trị lớn nhất $a$ và giá trị nhỏ nhất $-a$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tìm giá trị lớn nhất và giá trị nhỏ nhất của $y=2\\sin x$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì $-1\\le\\sin x\\le 1$, nhân với $2$ được $-2\\le 2\\sin x\\le 2$.")),
                                    ("why", Text("Nhân một bất đẳng thức với số dương thì giữ chiều. Hệ số $2$ là biên độ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị $2$ đạt khi $\\sin x=1$, và $-2$ đạt khi $\\sin x=-1$.")),
                                    ("why", Text("Cả hai mốc đều thuộc tập giá trị của sin, nên cả hai biên đều đạt được.")),
                                ]),
                            ])),
                            ("ket", Text("Giá trị lớn nhất bằng $2$ và giá trị nhỏ nhất bằng $-2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("2*sin(pi/2)")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("2*sin(3*pi/2)")), ("expect", Text("-2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giá trị lớn nhất của $y=3\\cos x$ bằng bao nhiêu?")),
                            ("answer", Text("Giá trị lớn nhất bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*cos(0)")), ("expect", Text("3"))])])),
                            ("why", Text("Côsin đạt $1$, nên biên độ $3$ là giá trị lớn nhất.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Chu kỳ của $y=\\sin x$ bằng bao nhiêu radian?")),
                            ("answer", Text("Chu kỳ bằng $2\\pi$.")),
                            ("checks", List(&[Object(&[("expr", Text("sin(0)-sin(2*pi)")), ("expect", Text("0"))])])),
                            ("why", Text("Sau một vòng $2\\pi$, sin trở lại cùng giá trị.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tập giá trị của $y=\\sin x$ có chứa số $2$ không?")),
                            ("answer", Text("Không chứa, vì sin chỉ nhận giá trị trong $[-1;1]$.")),
                            ("checks", List(&[Object(&[("expr", Text("solveset(sin(x)-2, x, S.Reals)")), ("expect", Text("EmptySet"))])])),
                            ("why", Text("Phương trình $\\sin x=2$ vô nghiệm trên số thực, nên $2$ không thuộc tập giá trị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Trigonometric functions and their graphs")),
                    ("figure", Text("sine-curve")),
                    ("topicId", Text("trig")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("pt-lg")),
                    ("title", Text("Phương trình lượng giác")),
                    ("summary", Text("Nếu $\\sin\\alpha=m$ với $m\\in[-1;1]$ thì $\\sin x=m$ có nghiệm tổng quát $x=\\alpha+k\\cdot 2\\pi$ và $x=\\pi-\\alpha+k\\cdot 2\\pi$, $k\\in\\mathbb{Z}$. Nếu $\\cos\\alpha=m$ với $m\\in[-1;1]$ thì $\\cos x=m$ có nghiệm $x=\\pm\\alpha+k\\cdot 2\\pi$. Nếu $\\tan\\alpha=m$ thì $\\tan x=m$ có nghiệm $x=\\alpha+k\\pi$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Giải $\\sin x=\\frac{1}{2}$, với $\\alpha=\\frac{\\pi}{6}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$, hai họ nghiệm là $x=\\frac{\\pi}{6}+k\\cdot 2\\pi$ và $x=\\pi-\\frac{\\pi}{6}+k\\cdot 2\\pi$.")),
                                    ("why", Text("Công thức nghiệm tổng quát của sin gồm góc $\\alpha$ và góc bù $\\pi-\\alpha$, mỗi họ cộng thêm bội của $2\\pi$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trên $[0;2\\pi)$, hai nghiệm là $x=\\frac{\\pi}{6}$ và $x=\\frac{5\\pi}{6}$.")),
                                    ("why", Text("Lấy $k=0$ ở họ thứ nhất. Họ thứ hai với $k=0$ cho $\\frac{5\\pi}{6}$, vẫn nằm trong một vòng.")),
                                ]),
                            ])),
                            ("ket", Text("Nghiệm tổng quát là $x=\\frac{\\pi}{6}+k\\cdot 2\\pi$ và $x=\\frac{5\\pi}{6}+k\\cdot 2\\pi$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sin(pi/6+2*pi)")), ("expect", Text("Rational(1,2)"))]),
                                Object(&[("expr", Text("sin(pi-pi/6)")), ("expect", Text("Rational(1,2)"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giải $\\sin x=\\frac{\\sqrt{2}}{2}$ với $\\alpha=\\frac{\\pi}{4}$. Viết nghiệm tổng quát.")),
                            ("answer", Text("Hai họ là $x=\\frac{\\pi}{4}+k\\cdot 2\\pi$ và $x=\\frac{3\\pi}{4}+k\\cdot 2\\pi$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sin(pi/4+2*pi)")), ("expect", Text("sqrt(2)/2"))]),
                                Object(&[("expr", Text("sin(pi-pi/4)")), ("expect", Text("sqrt(2)/2"))]),
                            ])),
                            ("why", Text("Cùng công thức $x=\\alpha+k\\cdot 2\\pi$ và $x=\\pi-\\alpha+k\\cdot 2\\pi$. Sin không đổi khi cộng $2\\pi$ hoặc khi lấy góc bù.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $\\cos x=\\frac{1}{2}$ với $\\alpha=\\frac{\\pi}{3}$.")),
                            ("answer", Text("Nghiệm tổng quát là $x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("cos(pi/3)")), ("expect", Text("Rational(1,2)"))]),
                                Object(&[("expr", Text("cos(-pi/3)")), ("expect", Text("Rational(1,2)"))]),
                            ])),
                            ("why", Text("Côsin là hàm chẵn trên một vòng đối xứng qua trục hoành, nên cả $\\alpha$ và $-\\alpha$ đều là nghiệm, rồi cộng $k\\cdot 2\\pi$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $\\tan x=1$ với $\\alpha=\\frac{\\pi}{4}$.")),
                            ("answer", Text("Nghiệm tổng quát là $x=\\frac{\\pi}{4}+k\\pi$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("tan(pi/4)")), ("expect", Text("1"))]),
                                Object(&[("expr", Text("tan(pi/4+pi)")), ("expect", Text("1"))]),
                            ])),
                            ("why", Text("Tang có chu kỳ $\\pi$. Cộng thêm $k\\pi$ vào một nghiệm cho toàn bộ nghiệm tổng quát.")),
                        ]),
                    ])),
                    ("titleEn", Text("Trigonometric equations")),
                    ("figure", Undefined),
                    ("topicId", Text("trig")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Trigonometry")),
        ]),
        Object(&[
            ("id", Text("day-so")),
            ("title", Text("Dãy số")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("cap-so")),
                    ("title", Text("Cấp số cộng và cấp số nhân hữu hạn")),
                    ("summary", Text("Cấp số cộng có $u_n=u_1+(n-1)d$ và $S_n=\\frac{n}{2}(u_1+u_n)$. Cấp số nhân hữu hạn, khi $q\\neq 1$, có $S_n=u_1\\frac{1-q^n}{1-q}$. Tổng vô hạn không thuộc bài này.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cấp số cộng $u_1=3$, $d=4$. Tính $u_{10}$ và $S_{10}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số hạng thứ mười bằng $3+9\\cdot 4=39$.")),
                                    ("why", Text("Từ hạng đầu đến hạng thứ mười có chín công sai.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng mười số hạng bằng $\\frac{10}{2}(3+39)=210$.")),
                                    ("why", Text("Công thức tổng hai đầu dùng đúng mười số hạng.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là $u_{10}=39$ và $S_{10}=210$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3+9*4")), ("expect", Text("39"))]),
                                Object(&[("expr", Text("10*(3+39)/2")), ("expect", Text("210"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cấp số nhân $u_1=2$, $q=3$. Tính $S_5$.")),
                            ("answer", Text("Tổng hữu hạn bằng $242$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*(1-3**5)/(1-3)")), ("expect", Text("242"))])])),
                            ("why", Text("Công bội khác $1$ nên dùng tổng hữu hạn. Chưa xét tổng vô hạn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cấp số cộng $u_1=2$, $d=3$. Tính $u_5$.")),
                            ("answer", Text("Số hạng thứ năm bằng $14$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+4*3")), ("expect", Text("14"))])])),
                            ("why", Text("Số bước từ hạng đầu đến hạng thứ năm là bốn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $2+4+8+16$.")),
                            ("answer", Text("Tổng bốn số hạng bằng $30$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*(1-2**4)/(1-2)")), ("expect", Text("30"))])])),
                            ("why", Text("Đây là tổng hữu hạn của cấp số nhân, công bội bằng $2$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Finite arithmetic and geometric sequences")),
                    ("figure", Undefined),
                    ("topicId", Text("sequence")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("don-dieu")),
                    ("title", Text("Dãy tăng, dãy giảm và dãy bị chặn")),
                    ("summary", Text("Dãy tăng khi $u_{n+1}>u_n$ với mọi số nguyên dương $n$, và dãy giảm khi $u_{n+1}<u_n$ với mọi $n$. Dãy bị chặn khi có cả một cận dưới và một cận trên không phụ thuộc $n$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xét $u_n=1-\\frac{1}{n}$. Dãy có tăng không, và có bị chặn không?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hiệu $u_{n+1}-u_n=\\frac{1}{n(n+1)}>0$, nên dãy tăng.")),
                                    ("why", Text("Tử và mẫu đều dương với mọi số nguyên dương $n$. Dấu lớn hơn chặt đúng với định nghĩa dãy tăng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Với mọi $n\\ge 1$, $0\\le u_n<1$.")),
                                    ("why", Text("Số hạng đầu bằng $0$. Các số hạng sau dương và nhỏ hơn $1$, nên cả dãy nằm trong $[0;1)$.")),
                                ]),
                            ])),
                            ("ket", Text("Dãy tăng và bị chặn, cụ thể $0\\le u_n<1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("1/n-1/(n+1)")), ("expect", Text("1/(n*(n+1))"))]),
                                Object(&[("expr", Text("1-1/1")), ("expect", Text("0"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Dãy $u_n=2+\\frac{1}{n}$ tăng hay giảm?")),
                            ("answer", Text("Dãy giảm.")),
                            ("checks", List(&[Object(&[("expr", Text("1/n-1/(n+1)")), ("expect", Text("1/(n*(n+1))"))])])),
                            ("why", Text("Hiệu số hạng trước trừ số hạng sau dương, nên dãy đi xuống theo dấu nhỏ hơn chặt.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dãy $u_n=n$. Với cận $4$, số hạng $u_5$ có vượt cận không?")),
                            ("answer", Text("Có, $u_5=5$ lớn hơn $4$, nên cận $4$ không chặn được dãy.")),
                            ("checks", List(&[Object(&[("expr", Text("5-4")), ("expect", Text("1"))])])),
                            ("why", Text("Số hạng chính là chỉ số. Một cận bị một số hạng vượt qua thì không phải cận trên của cả dãy.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số hạng đầu của $u_n=1-\\frac{1}{n}$ bằng bao nhiêu?")),
                            ("answer", Text("Số hạng đầu bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("1-1")), ("expect", Text("0"))])])),
                            ("why", Text("Cận dưới $0$ đạt tại số hạng đầu, nên bất đẳng thức bên trái không chặt.")),
                        ]),
                    ])),
                    ("titleEn", Text("Increasing, decreasing and bounded sequences")),
                    ("figure", Undefined),
                    ("topicId", Text("sequence")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-11")),
                    ("title", Text("Dãy phần dư trong boosting")),
                    ("titleEn", Text("Residual sequences in boosting")),
                    ("summary", Text("Giả sử mỗi cây bù đúng một nửa phần dư hiện tại. Phần dư tạo thành cấp số nhân có công bội 1/2.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. So sánh hai tốc độ học trong mô phỏng với cùng số cây.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Phần dư ban đầu là 24. Sau 3 cây, phần dư còn bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Sau cây đầu tiên, phần dư còn 12.")),
                                    ("why", Text("Lấy phần dư ban đầu làm số hạng ở bước 0.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $24:2^3=3$.")),
                                    ("why", Text("Mỗi cây chia đôi phần dư nên sau $n$ cây ta chia cho $2^n$.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 3.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("24/2**3")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Phần dư ban đầu là 12. Sau 1 cây, phần dư còn bao nhiêu?")),
                            ("answer", Text("Kết quả là 6.")),
                            ("why", Text("Mỗi cây chia đôi phần dư nên sau $n$ cây ta chia cho $2^n$. Ta tính được $12:2^1=6$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("12/2**1")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy phần dư ban đầu làm số hạng ở bước 0."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Phần dư ban đầu là 40. Sau 3 cây, phần dư còn bao nhiêu?")),
                            ("answer", Text("Kết quả là 5.")),
                            ("why", Text("Mỗi cây chia đôi phần dư nên sau $n$ cây ta chia cho $2^n$. Ta tính được $40:2^3=5$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("40/2**3")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy phần dư ban đầu làm số hạng ở bước 0."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Phần dư ban đầu là 96. Sau 5 cây, phần dư còn bao nhiêu?")),
                            ("answer", Text("Kết quả là 3.")),
                            ("why", Text("Mỗi cây chia đôi phần dư nên sau $n$ cây ta chia cho $2^n$. Ta tính được $96:2^5=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("96/2**5")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy phần dư ban đầu làm số hạng ở bước 0."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Sequences")),
        ]),
        Object(&[
            ("id", Text("gioi-han")),
            ("title", Text("Giới hạn")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("gh-day")),
                    ("title", Text("Giới hạn của dãy số")),
                    ("summary", Text("Nếu $|q|<1$ thì dãy các tổng riêng của cấp số nhân $u_1+u_1q+u_1q^2+\\cdots$ tiến tới $\\frac{u_1}{1-q}$. Điều kiện $|q|<1$ là cần để tổng vô hạn ấy hữu hạn khi $u_1\\neq 0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính tổng vô hạn $1+\\frac{1}{2}+\\frac{1}{4}+\\cdots$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Công bội $q=\\frac{1}{2}$ có trị tuyệt đối nhỏ hơn $1$.")),
                                    ("why", Text("Đây là điều kiện để các tổng riêng tiến tới một số hữu hạn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng bằng $\\frac{1}{1-\\frac{1}{2}}=2$.")),
                                    ("why", Text("Công thức tổng của dãy các tổng riêng. Số hạng đầu bằng $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng vô hạn bằng $2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("1/(1-Rational(1,2))")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("limit((Rational(1,2))**n, n, oo)")), ("expect", Text("0"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tổng vô hạn $3+\\frac{3}{2}+\\frac{3}{4}+\\cdots$ bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("3/(1-Rational(1,2))")), ("expect", Text("6"))])])),
                            ("why", Text("Công bội một nửa có trị tuyệt đối nhỏ hơn $1$, nên dùng tổng của các tổng riêng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Dãy $u_n=\\frac{1}{n}$ tiến tới bao nhiêu?")),
                            ("answer", Text("Dãy tiến tới $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(1/n, n, oo)")), ("expect", Text("0"))])])),
                            ("why", Text("Tử cố định và mẫu ra dương vô cực, nên thương tiến tới $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cấp số nhân $u_1=1$, $q=2$ có tổng vô hạn hữu hạn không?")),
                            ("answer", Text("Không, vì $|2|=2$ không nhỏ hơn $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(2)<1")), ("expect", Text("False"))])])),
                            ("why", Text("Điều kiện để tổng vô hạn hữu hạn là trị tuyệt đối của công bội nhỏ hơn $1$. Với công bội $2$, điều kiện này sai.")),
                        ]),
                    ])),
                    ("titleEn", Text("Limits of sequences")),
                    ("figure", Undefined),
                    ("topicId", Text("limit")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("gh-ham")),
                    ("title", Text("Giới hạn hàm số một bên và tại vô cực")),
                    ("summary", Text("Giới hạn bên phải và bên trái là hai câu hỏi riêng. Giới hạn khi $x$ ra dương vô cực và khi $x$ ra âm vô cực cũng được tính riêng. Dạng $\\frac{0}{0}$ cần rút nhân tử chung trước khi kết luận.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$ và $\\lim_{x\\to +\\infty}\\frac{2x+1}{x}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Với $x\\neq 2$, thương thứ nhất bằng $x+2$, nên giới hạn tại $2$ bằng $4$.")),
                                    ("why", Text("Rút nhân tử $x-2$. Hàm $x+2$ liên tục tại $2$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chia tử và mẫu của thương thứ hai cho $x$ được $2+\\frac{1}{x}$, giới hạn phía dương vô cực bằng $2$.")),
                                    ("why", Text("Số hạng $\\frac{1}{x}$ tiến tới $0$ khi $x$ ra dương vô cực. Phía này phải được nêu riêng.")),
                                ]),
                            ])),
                            ("ket", Text("Giới hạn tại $2$ bằng $4$. Giới hạn khi $x$ ra dương vô cực bằng $2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("limit((x**2-4)/(x-2), x, 2)")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("limit((2*x+1)/x, x, oo)")), ("expect", Text("2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính giới hạn bên phải của $\\frac{x-2}{|x-2|}$ tại $2$.")),
                            ("answer", Text("Giới hạn bên phải bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit((x-2)/Abs(x-2), x, 2, dir='+')")), ("expect", Text("1"))])])),
                            ("why", Text("Bên phải của $2$, biểu thức trong trị tuyệt đối dương, nên thương bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính giới hạn bên trái của $\\frac{x-2}{|x-2|}$ tại $2$.")),
                            ("answer", Text("Giới hạn bên trái bằng $-1$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit((x-2)/Abs(x-2), x, 2, dir='-')")), ("expect", Text("-1"))])])),
                            ("why", Text("Bên trái, trị tuyệt đối đổi dấu của hiệu, nên thương bằng $-1$. Hai giới hạn một bên khác nhau.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\lim_{x\\to +\\infty}\\frac{2x+500}{x}$.")),
                            ("answer", Text("Giới hạn bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit((2*x+500)/x, x, oo)")), ("expect", Text("2"))])])),
                            ("why", Text("Tách thành $2+\\frac{500}{x}$. Phần phân số tiến tới $0$ khi $x$ ra dương vô cực.")),
                        ]),
                    ])),
                    ("titleEn", Text("One-sided limits and limits at infinity")),
                    ("figure", Undefined),
                    ("topicId", Text("limit")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lien-tuc")),
                    ("title", Text("Hàm số liên tục")),
                    ("summary", Text("Hàm số liên tục tại $x_0$ khi giới hạn tại $x_0$ tồn tại, hữu hạn và bằng giá trị hàm tại $x_0$. Đa thức liên tục tại mọi điểm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hàm $f(x)=x^2$ có liên tục tại $x=3$ không?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Giới hạn của $x^2$ khi $x$ tiến tới $3$ bằng $9$.")),
                                    ("why", Text("Đa thức có giới hạn tại mọi điểm hữu hạn bằng giá trị thay vào.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị $f(3)$ cũng bằng $9$, nên hàm liên tục tại $3$.")),
                                    ("why", Text("Điều kiện đủ là giới hạn bằng đúng giá trị hàm. Cả hai vế đều bằng $9$.")),
                                ]),
                            ])),
                            ("ket", Text("Hàm liên tục tại $x=3$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(x**2, x, 3)")), ("expect", Text("9"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $f(2)$ với $f(x)=x+1$, rồi so với giới hạn tại $2$.")),
                            ("answer", Text("Cả giá trị hàm và giới hạn đều bằng $3$, nên hàm liên tục tại $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(x+1, x, 2)")), ("expect", Text("3"))])])),
                            ("why", Text("Giới hạn của đa thức bậc nhất bằng giá trị thay vào điểm đó.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giới hạn của $\\frac{x^2-1}{x-1}$ khi $x$ tiến tới $1$ bằng bao nhiêu?")),
                            ("answer", Text("Giới hạn bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit((x**2-1)/(x-1), x, 1)")), ("expect", Text("2"))])])),
                            ("why", Text("Rút nhân tử $x-1$ khi $x$ khác $1$. Hàm $x+1$ cho giới hạn $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hàm hằng $f(x)=4$ có liên tục tại $0$ không?")),
                            ("answer", Text("Có, vì giới hạn và giá trị hàm đều bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(4, x, 0)")), ("expect", Text("4"))])])),
                            ("why", Text("Hằng số không đổi khi $x$ tiến tới $0$, nên giới hạn bằng chính hằng số đó.")),
                        ]),
                    ])),
                    ("titleEn", Text("Continuous functions")),
                    ("figure", Undefined),
                    ("topicId", Text("limit")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Limits")),
        ]),
        Object(&[
            ("id", Text("mu-log")),
            ("title", Text("Hàm số mũ và logarit")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("phep-tinh-log")),
                    ("title", Text("Phép tính mũ và logarit")),
                    ("summary", Text("Với $a>0$, $a\\neq 1$ và $b>0$, $\\log_a b=\\frac{\\ln b}{\\ln a}$. Đặc biệt $\\log_a(a^n)=n$. Lũy thừa $a^m\\cdot a^n=a^{m+n}$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\log_3 81$ và $2^5$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì $81=3^4$, logarit bằng $4$.")),
                                    ("why", Text("Định nghĩa: cơ số $3$ mũ $4$ ra đúng $81$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Lũy thừa $2^5$ bằng $32$.")),
                                    ("why", Text("Năm thừa số $2$ nhân với nhau. Đây là phép tính mũ, chưa phải phương trình.")),
                                ]),
                            ])),
                            ("ket", Text("Logarit bằng $4$ và lũy thừa bằng $32$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("log(81)/log(3)")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("2**5")), ("expect", Text("32"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\log_2 32$.")),
                            ("answer", Text("Logarit bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("log(32)/log(2)")), ("expect", Text("5"))])])),
                            ("why", Text("Vì $32=2^5$, định nghĩa logarit trả lại đúng số mũ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $3^2\\cdot 3^3$.")),
                            ("answer", Text("Tích bằng $3^5=243$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**2*3**3")), ("expect", Text("243"))])])),
                            ("why", Text("Cùng cơ số thì cộng số mũ. Năm thừa số $3$ cho $243$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $9^{\\frac{1}{2}}$.")),
                            ("answer", Text("Căn bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("9**Rational(1,2)")), ("expect", Text("3"))])])),
                            ("why", Text("Lũy thừa $\\frac{1}{2}$ là căn bậc hai số học, lấy giá trị không âm.")),
                        ]),
                    ])),
                    ("titleEn", Text("Working with powers and logarithms")),
                    ("figure", Undefined),
                    ("topicId", Text("exp")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("ham-mu")),
                    ("title", Text("Hàm số mũ và hàm số logarit")),
                    ("summary", Text("Hàm $y=a^x$ với $a>1$ đồng biến trên $\\mathbb{R}$. Hàm $y=\\log_a x$ với $a>1$ xác định khi $x>0$ và cũng đồng biến. Hai hàm này đảo nhau trên miền tương ứng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $2^3$ và $\\log_2 8$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Lũy thừa $2^3$ bằng $8$.")),
                                    ("why", Text("Ba thừa số $2$ nhân lại. Điểm này nằm trên đồ thị hàm mũ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Logarit $\\log_2 8$ bằng $3$.")),
                                    ("why", Text("Hàm logarit cơ số $2$ đảo hàm mũ cơ số $2$, nên trả lại đúng số mũ $3$.")),
                                ]),
                            ])),
                            ("ket", Text("Hai giá trị là $8$ và $3$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("2**3")), ("expect", Text("8"))]),
                                Object(&[("expr", Text("log(8)/log(2)")), ("expect", Text("3"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $5^0$.")),
                            ("answer", Text("Giá trị bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("5**0")), ("expect", Text("1"))])])),
                            ("why", Text("Mọi cơ số dương khác $0$ mũ $0$ bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $\\log_2 \\frac{1}{2}$ bằng bao nhiêu?")),
                            ("answer", Text("Logarit bằng $-1$.")),
                            ("checks", List(&[Object(&[("expr", Text("log(Rational(1,2))/log(2)")), ("expect", Text("-1"))])])),
                            ("why", Text("Vì $2^{-1}$ bằng $\\frac{1}{2}$. Đối số vẫn dương nên logarit xác định.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $10^2$.")),
                            ("answer", Text("Giá trị bằng $100$.")),
                            ("checks", List(&[Object(&[("expr", Text("10**2")), ("expect", Text("100"))])])),
                            ("why", Text("Hai thừa số $10$ cho một trăm. Điểm $(2;100)$ thuộc đồ thị hàm mũ cơ số $10$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Exponential and logarithmic functions")),
                    ("figure", Undefined),
                    ("topicId", Text("exp")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("pt-log")),
                    ("title", Text("Phương trình và bất phương trình mũ, logarit")),
                    ("summary", Text("Với cơ số lớn hơn $1$, hàm mũ và hàm logarit đồng biến, nên bất phương trình giữ chiều khi đặt cùng một hàm ở hai vế. Phương trình $\\log_a x=b$ cần $x>0$ và có nghiệm $x=a^b$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Giải $2^x=8$ và $\\log_2 x=3$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì $8=2^3$, nghiệm của phương trình mũ là $x=3$.")),
                                    ("why", Text("Hàm mũ cơ số $2$ đơn ánh, nên số mũ được xác định duy nhất.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Nghiệm của phương trình logarit là $x=2^3=8$.")),
                                    ("why", Text("Đối số phải dương. Giá trị $8$ dương và đúng là lũy thừa cơ số $2$ mũ $3$.")),
                                ]),
                            ])),
                            ("ket", Text("Phương trình mũ có nghiệm $x=3$. Phương trình logarit có nghiệm $x=8$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("solve(2**x-8, x)[0]")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("solve(log(x)/log(2)-3, x)[0]")), ("expect", Text("8"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Giải $2^x>4$.")),
                            ("answer", Text("Tập nghiệm là $(2;+\\infty)$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("solve_univariate_inequality(2**x-4>0, x, relational=False)")),
                                    ("expect", Text("Interval.open(2, oo)")),
                                ]),
                            ])),
                            ("why", Text("Cơ số lớn hơn $1$ nên hàm mũ đồng biến. Bất phương trình chặt loại nghiệm $x=2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $\\log_3 x=2$.")),
                            ("answer", Text("Nghiệm là $x=9$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(log(x)/log(3)-2, x)[0]")), ("expect", Text("9"))])])),
                            ("why", Text("Đối số $9$ dương. Cơ số $3$ mũ $2$ bằng $9$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giải $3^x=1$.")),
                            ("answer", Text("Nghiệm là $x=0$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(3**x-1, x)[0]")), ("expect", Text("0"))])])),
                            ("why", Text("Mọi cơ số dương khác $1$ mũ $0$ bằng $1$, và đây là nghiệm duy nhất.")),
                        ]),
                    ])),
                    ("titleEn", Text("Exponential and logarithmic equations and inequalities")),
                    ("figure", Undefined),
                    ("topicId", Text("exp")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-11")),
                    ("title", Text("Từ logarit đến trọng số Softmax")),
                    ("titleEn", Text("From logarithms to softmax weights")),
                    ("summary", Text("Với nhiệt độ 1, Softmax lấy hàm mũ cơ số e của từng điểm rồi chia cho tổng các giá trị mũ. Cộng cùng một hằng số vào mọi điểm không làm đổi tỉ lệ.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Giữ q dương rồi tăng nhiệt độ. Theo dõi trọng số lớn nhất.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai điểm là ln(3) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai giá trị mũ là 3 và 1, tổng bằng 4.")),
                                    ("why", Text("Với số dương $a$, $\\exp(\\ln a)=a$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $100\\cdot 3:(3+1)=75$.")),
                                    ("why", Text("Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 75 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*3/(3+1)")),
                                    ("expect", Text("75")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai điểm là ln(1) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 50 %.")),
                            ("why", Text("Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được $100\\cdot 1:(1+1)=50$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*1/(1+1)")),
                                    ("expect", Text("50")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Với số dương $a$, $\\exp(\\ln a)=a$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai điểm là ln(2) và ln(8). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 20 %.")),
                            ("why", Text("Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được $100\\cdot 2:(2+8)=20$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*2/(2+8)")),
                                    ("expect", Text("20")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Với số dương $a$, $\\exp(\\ln a)=a$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai điểm là ln(7) và ln(13). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 35 %.")),
                            ("why", Text("Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được $100\\cdot 7:(7+13)=35$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*7/(7+13)")),
                                    ("expect", Text("35")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Với số dương $a$, $\\exp(\\ln a)=a$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(35)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Exponential and logarithmic functions")),
        ]),
        Object(&[
            ("id", Text("dao-ham")),
            ("title", Text("Đạo hàm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("dinh-nghia-dh")),
                    ("title", Text("Định nghĩa đạo hàm")),
                    ("summary", Text("Đạo hàm của $f$ tại $x_0$ là giới hạn của $\\frac{f(x_0+h)-f(x_0)}{h}$ khi $h$ tiến tới $0$, nếu giới hạn đó hữu hạn. Hằng số có đạo hàm bằng $0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính đạo hàm của $f(x)=x^2$ tại $x=3$ bằng định nghĩa.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tỉ số là $\\frac{(3+h)^2-9}{h}=6+h$ khi $h\\neq 0$.")),
                                    ("why", Text("Khai triển bình phương rồi rút $h$ ở tử và mẫu. Bước này đúng trước khi lấy giới hạn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giới hạn khi $h$ tiến tới $0$ bằng $6$.")),
                                    ("why", Text("Phần $h$ tiến tới $0$. Giới hạn hữu hạn này chính là đạo hàm tại $3$.")),
                                ]),
                            ])),
                            ("ket", Text("Đạo hàm tại $3$ bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(((3+h)**2-9)/h, h, 0)")), ("expect", Text("6"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm của hằng số $5$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(5, x)")), ("expect", Text("0"))])])),
                            ("why", Text("Hằng số có đạo hàm bằng $0$, vì tỉ số gia không đổi khi biến tăng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x^2$ tại $x=1$, tính bằng định nghĩa, bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit(((1+h)**2-1)/h, h, 0)")), ("expect", Text("2"))])])),
                            ("why", Text("Cùng cách rút $h$ trong tỉ số gia, rồi cho $h$ tiến tới $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x$ tại mọi điểm bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x, x)")), ("expect", Text("1"))])])),
                            ("why", Text("Tỉ số gia của hàm đồng nhất bằng $1$ với mọi số gia khác $0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Definition of the derivative")),
                    ("figure", Undefined),
                    ("topicId", Text("derivative")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tich-thuong")),
                    ("title", Text("Đạo hàm của tích, thương và hàm hợp")),
                    ("summary", Text("Đạo hàm của tích $uv$ là $u'v+uv'$. Đạo hàm của thương $\\frac{u}{v}$ là $\\frac{u'v-uv'}{v^2}$ khi $v\\neq 0$. Hàm hợp $f(g(x))$ có đạo hàm $f'(g(x))g'(x)$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính đạo hàm của $(2x+1)^2$ tại $x=1$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đạo hàm hàm hợp bằng $2(2x+1)\\cdot 2=4(2x+1)$.")),
                                    ("why", Text("Đạo hàm phía ngoài theo hàm trong, rồi nhân với đạo hàm của hàm trong.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tại $x=1$, đạo hàm bằng $4\\cdot 3=12$.")),
                                    ("why", Text("Thay hoành độ sau khi đã có công thức đạo hàm. Không thay số trước khi đạo hàm.")),
                                ]),
                            ])),
                            ("ket", Text("Đạo hàm tại $1$ bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff((2*x+1)**2, x).subs(x,1)")), ("expect", Text("12"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x\\cdot x$ tại $x=2$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x*x, x).subs(x,2)")), ("expect", Text("4"))])])),
                            ("why", Text("Quy tắc tích cho $1\\cdot x+x\\cdot 1=2x$. Tại $2$, giá trị bằng $4$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $\\frac{x}{x+1}$ tại $x=1$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $\\frac{1}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x/(x+1), x).subs(x,1)")), ("expect", Text("Rational(1,4)"))])])),
                            ("why", Text("Quy tắc thương. Mẫu $x+1$ tại $x=1$ khác $0$ nên đạo hàm tồn tại.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $(x^2+1)^3$ tại $x=0$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff((x**2+1)**3, x).subs(x,0)")), ("expect", Text("0"))])])),
                            ("why", Text("Hàm hợp có thừa số $2x$ từ đạo hàm hàm trong. Thừa số này bằng $0$ tại $x=0$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Derivatives of products, quotients and composite functions")),
                    ("figure", Undefined),
                    ("topicId", Text("derivative")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("dh-lg-mu")),
                    ("title", Text("Đạo hàm lượng giác, mũ và logarit")),
                    ("summary", Text("Đạo hàm của $\\sin x$ là $\\cos x$, của $\\cos x$ là $-\\sin x$. Đạo hàm của $e^x$ là $e^x$. Đạo hàm của $\\ln x$ trên $(0;+\\infty)$ là $\\frac{1}{x}$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính đạo hàm của $\\sin x$ tại $0$ và đạo hàm của $\\ln x$ tại $1$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đạo hàm của $\\sin x$ tại $0$ bằng $\\cos 0=1$.")),
                                    ("why", Text("Công thức đạo hàm sin là côsin. Côsin của $0$ bằng $1$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Đạo hàm của $\\ln x$ tại $1$ bằng $\\frac{1}{1}=1$.")),
                                    ("why", Text("Điểm $1$ thuộc miền $(0;+\\infty)$. Đạo hàm là nghịch đảo của đối số.")),
                                ]),
                            ])),
                            ("ket", Text("Cả hai đạo hàm đều bằng $1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("diff(sin(x), x).subs(x,0)")), ("expect", Text("1"))]),
                                Object(&[("expr", Text("diff(log(x), x).subs(x,1)")), ("expect", Text("1"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm của $\\cos x$ tại $0$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(cos(x), x).subs(x,0)")), ("expect", Text("0"))])])),
                            ("why", Text("Đạo hàm của côsin là trừ sin. Sin của $0$ bằng $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $e^x$ tại $0$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(exp(x), x).subs(x,0)")), ("expect", Text("1"))])])),
                            ("why", Text("Hàm mũ cơ số $e$ có đạo hàm trùng chính nó. Giá trị tại $0$ bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $\\ln x$ tại $e$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $\\frac{1}{e}$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(log(x), x).subs(x, E)")), ("expect", Text("1/E"))])])),
                            ("why", Text("Đối số $e$ dương. Đạo hàm là nghịch đảo của đối số đó.")),
                        ]),
                    ])),
                    ("titleEn", Text("Derivatives of trigonometric, exponential and logarithmic functions")),
                    ("figure", Undefined),
                    ("topicId", Text("derivative")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("cap-hai")),
                    ("title", Text("Đạo hàm cấp hai và tiếp tuyến")),
                    ("summary", Text("Đạo hàm cấp hai là đạo hàm của đạo hàm cấp một. Tiếp tuyến của đồ thị tại điểm có hoành độ $x_0$ là $y=f(x_0)+f'(x_0)(x-x_0)$, khi $f'(x_0)$ tồn tại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $f(x)=x^2$. Viết tiếp tuyến tại $x=1$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta có $f(1)=1$ và $f'(1)=2$.")),
                                    ("why", Text("Đạo hàm của $x^2$ là $2x$. Thay hoành độ $1$ vào cả hàm và đạo hàm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tiếp tuyến là $y=1+2(x-1)$, tức $y=2x-1$.")),
                                    ("why", Text("Công thức tiếp tuyến dùng đúng giá trị hàm và đúng hệ số góc tại điểm đó.")),
                                ]),
                            ])),
                            ("ket", Text("Tiếp tuyến là $y=2x-1$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**2, x).subs(x,1)")), ("expect", Text("2"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm cấp hai của $x^3-3x$ tại $x=1$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm cấp hai bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**3-3*x, x, 2).subs(x,1)")), ("expect", Text("6"))])])),
                            ("why", Text("Đạo hàm cấp một là $3x^2-3$. Đạo hàm tiếp của $3x^2$ là $6x$, và tại $1$ bằng $6$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tiếp tuyến của $y=x^2$ tại $x=1$ có hệ số góc bao nhiêu?")),
                            ("answer", Text("Hệ số góc bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**2, x).subs(x,1)")), ("expect", Text("2"))])])),
                            ("why", Text("Hệ số góc của tiếp tuyến là đạo hàm tại hoành độ của tiếp điểm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Thay $x=1$ vào tiếp tuyến $y=2x-1$. Tung độ bằng bao nhiêu?")),
                            ("answer", Text("Tung độ bằng $1$, trùng tung độ của đồ thị tại tiếp điểm.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1-1")), ("expect", Text("1"))])])),
                            ("why", Text("Tiếp tuyến và đồ thị cắt nhau tại tiếp điểm, nên cùng một tung độ tại hoành độ đó.")),
                        ]),
                    ])),
                    ("titleEn", Text("Second derivatives and tangent lines")),
                    ("figure", Undefined),
                    ("topicId", Text("derivative")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Derivatives")),
        ]),
        Object(&[
            ("id", Text("khong-gian")),
            ("title", Text("Quan hệ song song và vuông góc trong không gian")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("song-song")),
                    ("title", Text("Quan hệ song song")),
                    ("summary", Text("Nếu mặt phẳng $(P)$ chứa một đường thẳng song song với đường thẳng $d$ và $d$ không nằm trong $(P)$ thì $d$ song song với $(P)$. Hai mặt phẳng phân biệt không có điểm chung thì song song. Trong tam giác, đường trung bình song song với cạnh thứ ba và bằng nửa cạnh ấy.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Trên các cạnh $SA$ và $SB$ của tam giác $SAB$, lấy $M$ và $N$ lần lượt là trung điểm. Biết $AB=8$. Tính $MN$ và nêu quan hệ của $MN$ với $AB$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đoạn $MN$ là đường trung bình của tam giác $SAB$.")),
                                    ("why", Text("Hai đầu mút là trung điểm của hai cạnh. Đường trung bình nằm trong mặt phẳng của tam giác.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vậy $MN$ song song với $AB$ và $MN=\\frac{8}{2}=4$.")),
                                    ("why", Text("Đường trung bình song song với cạnh thứ ba và có độ dài bằng nửa cạnh đó.")),
                                ]),
                            ])),
                            ("ket", Text("Đoạn $MN$ song song với $AB$ và dài $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đường trung bình của tam giác có cạnh đáy $10$. Đường đó dài bao nhiêu?")),
                            ("answer", Text("Đường trung bình dài $5$ và song song với đáy.")),
                            ("checks", List(&[Object(&[("expr", Text("10/2")), ("expect", Text("5"))])])),
                            ("why", Text("Độ dài đường trung bình bằng nửa cạnh thứ ba. Quan hệ song song đi cùng hệ thức độ dài này.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mặt phẳng $(P)$ chứa đường $a$. Đường $d$ song song với $a$ và không nằm trong $(P)$. Đường $d$ và mặt phẳng $(P)$ song song hay cắt nhau?")),
                            ("answer", Text("Đường $d$ song song với $(P)$.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2")), ("expect", Text("4"))])])),
                            ("why", Text("Một đường song song với một đường nằm trong mặt phẳng, và không nằm trong mặt phẳng đó, thì song song với mặt phẳng. Số $4$ là độ dài đường trung bình ứng với cạnh $8$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $AB=12$ và $M, N$ là trung điểm của $SA, SB$. Tính $MN$.")),
                            ("answer", Text("Đoạn $MN$ dài $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("12/2")), ("expect", Text("6"))])])),
                            ("why", Text("Cùng định lí đường trung bình trong mặt phẳng của tam giác $SAB$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Parallel lines and planes")),
                    ("figure", Text("prism")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("vuong-goc")),
                    ("title", Text("Quan hệ vuông góc")),
                    ("summary", Text("Đường thẳng vuông góc với mặt phẳng khi nó vuông góc với hai đường cắt nhau nằm trong mặt phẳng. Định lí ba đường vuông góc: nếu $AH$ vuông góc với mặt phẳng, $H$ thuộc mặt phẳng, và một đường $d$ của mặt phẳng đi qua $B$ thì $d$ vuông góc với $AB$ khi và chỉ khi $d$ vuông góc với hình chiếu $HB$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đường $AH$ vuông góc với mặt phẳng tại $H$, $HB$ nằm trong mặt phẳng, $AH=6$ và $HB=8$. Tính $AB$. Nếu đường $d$ trong mặt phẳng đi qua $B$ và vuông góc với $HB$, $d$ quan hệ thế nào với $AB$?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tam giác $AHB$ vuông tại $H$, nên $AB=\\sqrt{6^2+8^2}=10$.")),
                                    ("why", Text("Đường vuông góc với mặt phẳng thì vuông góc với mọi đường của mặt phẳng đi qua chân đường vuông góc, trong đó có $HB$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Đường $d$ vuông góc với $AB$.")),
                                    ("why", Text("Định lí ba đường vuông góc: $d$ vuông góc với hình chiếu $HB$ nên $d$ vuông góc với đường xiên $AB$.")),
                                ]),
                            ])),
                            ("ket", Text("Độ dài $AB$ bằng $10$, và $d$ vuông góc với $AB$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(6**2+8**2)")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cho $AH$ vuông góc với mặt phẳng, $AH=5$ và $HB=12$. Tính $AB$.")),
                            ("answer", Text("Độ dài $AB$ bằng $13$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(5**2+12**2)")), ("expect", Text("13"))])])),
                            ("why", Text("Tam giác $AHB$ vuông tại chân đường vuông góc. Cạnh xiên là cạnh huyền.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $AH=9$ và $AB=15$, với $AH$ vuông góc mặt phẳng, hình chiếu $HB$ dài bao nhiêu?")),
                            ("answer", Text("Hình chiếu $HB$ dài $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(15**2-9**2)")), ("expect", Text("12"))])])),
                            ("why", Text("Từ tam giác vuông tại $H$, bình phương hình chiếu bằng hiệu hai bình phương còn lại.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường $d$ trong mặt đáy vuông góc với hình chiếu $HB$. Theo định lí ba đường vuông góc, $d$ có vuông góc với $AB$ không?")),
                            ("answer", Text("Có. Điều kiện vuông góc với hình chiếu là điều kiện cần và đủ.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(8**2+15**2)")), ("expect", Text("17"))])])),
                            ("why", Text("Một bộ số $8$, $15$, $17$ chỉ xác nhận tam giác vuông của đường xiên. Kết luận vuông góc giữa $d$ và $AB$ là nội dung định lí.")),
                        ]),
                    ])),
                    ("titleEn", Text("Perpendicular lines and planes")),
                    ("figure", Text("cube")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("goc-kc")),
                    ("title", Text("Góc nhị diện và khoảng cách")),
                    ("summary", Text("Góc phẳng của góc nhị diện là góc tạo bởi hai đường thẳng cùng vuông góc với giao tuyến tại một điểm trên giao tuyến, mỗi đường nằm trong một mặt. Khoảng cách giữa hai mặt đáy song song của một lăng trụ bằng chiều cao của lăng trụ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình chóp đều có đáy là hình vuông cạnh $4$, chân đường cao $O$ là tâm đáy và $SO=2$. Gọi $M$ là trung điểm của một cạnh đáy, nên $OM=2$. Tính tang của góc phẳng của nhị diện giữa mặt bên và mặt đáy, biết góc phẳng đó là góc $\\widehat{SMO}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì $SO$ vuông góc với đáy và $OM$ vuông góc với cạnh đáy tại $M$, góc $\\widehat{SMO}$ là một góc phẳng của nhị diện.")),
                                    ("why", Text("Đường $OM$ và đường $SM$ cùng vuông góc với giao tuyến tại $M$, mỗi đường nằm trong một mặt.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tam giác $SOM$ vuông tại $O$, nên $\\tan\\widehat{SMO}=\\frac{SO}{OM}=\\frac{2}{2}=1$. Góc bằng $45^\\circ$.")),
                                    ("why", Text("Cạnh đối của góc tại $M$ là $SO$, cạnh kề là $OM$. Tang bằng $1$ cho góc $45^\\circ$.")),
                                ]),
                            ])),
                            ("ket", Text("Tang của góc phẳng bằng $1$, nên góc nhị diện bằng $45^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("atan(2/2)")), ("expect", Text("pi/4"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cùng hình chóp, nếu $SO=6$ và $OM=3$, tang của góc phẳng bằng bao nhiêu?")),
                            ("answer", Text("Tang bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("6/3")), ("expect", Text("2"))])])),
                            ("why", Text("Tang của góc phẳng bằng chiều cao chia cho khoảng cách từ tâm đáy đến cạnh đáy.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Lăng trụ có hai đáy song song và chiều cao $9$. Khoảng cách giữa hai mặt đáy bằng bao nhiêu?")),
                            ("answer", Text("Khoảng cách bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(9)")), ("expect", Text("9"))])])),
                            ("why", Text("Khoảng cách giữa hai mặt phẳng song song của hai đáy chính là chiều cao hạ vuông góc xuống đáy kia.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $SO=OM=5$, góc phẳng $\\widehat{SMO}$ bằng bao nhiêu độ?")),
                            ("answer", Text("Góc bằng $45^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("atan(5/5)")), ("expect", Text("pi/4"))])])),
                            ("why", Text("Tang bằng $1$ khi hai cạnh góc vuông của tam giác phẳng bằng nhau.")),
                        ]),
                    ])),
                    ("titleEn", Text("Dihedral angles and distances")),
                    ("figure", Text("pyramid")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("the-tich-11")),
                    ("title", Text("Thể tích lăng trụ và hình chóp")),
                    ("summary", Text("Bài này xét lăng trụ và hình chóp có đáy là đa giác. Thể tích lăng trụ bằng diện tích đáy nhân chiều cao. Thể tích hình chóp bằng một phần ba tích đó. Chiều cao vuông góc với mặt đáy. Khối có đáy là hình tròn không phải hình chóp.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lăng trụ đứng có đáy là tam giác vuông các cạnh góc vuông $3$ và $4$, chiều cao $6$. Tính thể tích lăng trụ và thể tích hình chóp cùng đáy cùng chiều cao.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích đáy bằng $\\frac{1}{2}\\cdot 3\\cdot 4=6$. Thể tích lăng trụ bằng $6\\cdot 6=36$.")),
                                    ("why", Text("Đáy là đa giác, ở đây là tam giác vuông. Lăng trụ lấy đủ tích của diện tích đáy với chiều cao.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thể tích hình chóp bằng $\\frac{1}{3}\\cdot 6\\cdot 6=12$.")),
                                    ("why", Text("Cùng đáy đa giác và cùng chiều cao, hình chóp bằng một phần ba lăng trụ.")),
                                ]),
                            ])),
                            ("ket", Text("Lăng trụ có thể tích $36$ và hình chóp có thể tích $12$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(Rational(1,2)*3*4)*6")), ("expect", Text("36"))]),
                                Object(&[("expr", Text("Rational(1,3)*6*6")), ("expect", Text("12"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Lăng trụ có đáy là tam giác diện tích $10$ và chiều cao $4$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $40$.")),
                            ("checks", List(&[Object(&[("expr", Text("10*4")), ("expect", Text("40"))])])),
                            ("why", Text("Đáy đa giác. Lăng trụ không chia ba.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chóp có cùng đáy diện tích $10$ và cùng chiều cao $4$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $\\frac{40}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,3)*10*4")), ("expect", Text("Rational(40,3)"))])])),
                            ("why", Text("Hình chóp đáy đa giác lấy một phần ba tích đáy với chiều cao.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình chóp có đáy hình vuông cạnh $6$ và chiều cao $5$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $60$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,3)*6*6*5")), ("expect", Text("60"))])])),
                            ("why", Text("Diện tích đáy đa giác bằng $36$. Một phần ba của $36\\cdot 5$ bằng $60$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Volumes of prisms and pyramids")),
                    ("figure", Text("prism")),
                    ("topicId", Text("triangle")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Parallel and perpendicular lines and planes in space")),
        ]),
        Object(&[
            ("id", Text("tk-11")),
            ("title", Text("Thống kê mẫu ghép nhóm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tb-nhom")),
                    ("title", Text("Số trung bình và trung vị của mẫu ghép nhóm")),
                    ("summary", Text("Số trung bình của mẫu ghép nhóm dùng giá trị đại diện của mỗi nhóm nhân với tần số, rồi chia cho cỡ mẫu. Nhóm chứa trung vị là nhóm mà tần số tích lũy lần đầu đạt ít nhất một nửa cỡ mẫu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba nhóm có giá trị đại diện $5;\\ 15;\\ 25$ và tần số $2;\\ 3;\\ 5$. Tính số trung bình và chỉ nhóm chứa trung vị.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số trung bình bằng $\\frac{2\\cdot 5+3\\cdot 15+5\\cdot 25}{10}=18$.")),
                                    ("why", Text("Cỡ mẫu là $2+3+5=10$. Mỗi giá trị đại diện được nhân với tần số của nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Một nửa cỡ mẫu là $5$. Tần số tích lũy $2$ rồi $2+3=5$, nên nhóm chứa trung vị là nhóm thứ hai.")),
                                    ("why", Text("Tần số tích lũy lần đầu đạt $5$ tại nhóm có giá trị đại diện $15$.")),
                                ]),
                            ])),
                            ("ket", Text("Số trung bình bằng $18$. Nhóm chứa trung vị là nhóm thứ hai.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2*5+3*15+5*25,10)")), ("expect", Text("18"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Với cùng bảng tần số, tần số tích lũy sau hai nhóm đầu bằng bao nhiêu?")),
                            ("answer", Text("Tần số tích lũy bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+3")), ("expect", Text("5"))])])),
                            ("why", Text("Cộng lần lượt các tần số. Mốc này vừa bằng một nửa cỡ mẫu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cỡ mẫu của các tần số $2;\\ 3;\\ 5$ bằng bao nhiêu?")),
                            ("answer", Text("Cỡ mẫu bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+3+5")), ("expect", Text("10"))])])),
                            ("why", Text("Cỡ mẫu là tổng tần số, dùng làm mẫu số của số trung bình.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giá trị đại diện $25$ đóng góp bao nhiêu vào tử của số trung bình, với tần số $5$?")),
                            ("answer", Text("Đóng góp bằng $125$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*25")), ("expect", Text("125"))])])),
                            ("why", Text("Mỗi nhóm đóng góp tích của giá trị đại diện với tần số.")),
                        ]),
                    ])),
                    ("titleEn", Text("Mean and median of grouped data")),
                    ("figure", Text("bar")),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tu-phan-vi-11")),
                    ("title", Text("Tứ phân vị và mốt của mẫu ghép nhóm")),
                    ("summary", Text("Nhóm chứa mốt là nhóm có tần số lớn nhất. Nhóm chứa tứ phân vị thứ nhất là nhóm mà tần số tích lũy lần đầu đạt ít nhất một phần tư cỡ mẫu. Nhóm chứa tứ phân vị thứ ba ứng với ba phần tư cỡ mẫu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cỡ mẫu $10$, các tần số $2;\\ 3;\\ 5$. Nhóm nào chứa mốt, và tần số tích lũy nào chạm mốc một phần tư?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tần số lớn nhất là $5$, nên nhóm thứ ba chứa mốt.")),
                                    ("why", Text("Mốt của mẫu ghép nhóm nằm ở nhóm có tần số cao nhất. Có đúng một nhóm đạt tần số $5$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Một phần tư của $10$ là $2{,}5$. Tần số tích lũy nhóm đầu bằng $2$, chưa đủ, nên mốc nằm ở nhóm thứ hai.")),
                                    ("why", Text("Tần số tích lũy phải đạt ít nhất $2{,}5$. Nhóm đầu chỉ mới $2$.")),
                                ]),
                            ])),
                            ("ket", Text("Nhóm chứa mốt là nhóm thứ ba. Nhóm chứa tứ phân vị thứ nhất là nhóm thứ hai.")),
                            ("checks", List(&[Object(&[("expr", Text("Max(2,3,5)")), ("expect", Text("5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ba phần tư của cỡ mẫu $10$ bằng bao nhiêu?")),
                            ("answer", Text("Mốc bằng $7{,}5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,4)*10")), ("expect", Text("Rational(15,2)"))])])),
                            ("why", Text("Tứ phân vị thứ ba dùng mốc ba phần tư cỡ mẫu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tần số tích lũy $2+3+5$ có đạt mốc $7{,}5$ không?")),
                            ("answer", Text("Có, vì tổng bằng $10$, lớn hơn $7{,}5$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+3+5")), ("expect", Text("10"))])])),
                            ("why", Text("Tần số tích lũy cuối cùng phải bằng cả cỡ mẫu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong các tần số $4;\\ 4;\\ 1$, có một nhóm tần số lớn nhất duy nhất không?")),
                            ("answer", Text("Không, có hai nhóm cùng tần số $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("Max(4,4,1)")), ("expect", Text("4"))])])),
                            ("why", Text("Khi hai nhóm cùng tần số lớn nhất, không có một nhóm chứa mốt duy nhất.")),
                        ]),
                    ])),
                    ("titleEn", Text("Quartiles and mode of grouped data")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Statistics for grouped data")),
        ]),
        Object(&[
            ("id", Text("xs-11")),
            ("title", Text("Xác suất")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("hop-giao")),
                    ("title", Text("Biến cố hợp và biến cố giao")),
                    ("summary", Text("Biến cố hợp $A\\cup B$ xảy ra khi ít nhất một trong hai biến cố xảy ra. Biến cố giao $A\\cap B$ xảy ra khi cả hai cùng xảy ra. Nếu $A$ và $B$ xung khắc thì giao là biến cố rỗng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $P(A)=0{,}3$, $P(B)=0{,}4$ và $P(A\\cap B)=0{,}1$. Tính $P(A\\cup B)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Dùng $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.")),
                                    ("why", Text("Phần giao bị tính hai lần nếu chỉ cộng hai xác suất, nên phải trừ một lần.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Kết quả bằng $0{,}3+0{,}4-0{,}1=0{,}6$.")),
                                    ("why", Text("Ba số đã cho đủ cho công thức. Xác suất hợp nằm trong $[0;1]$.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất hợp bằng $0{,}6$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(3,10)+Rational(4,10)-Rational(1,10)")), ("expect", Text("Rational(3,5)"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai biến cố xung khắc có $P(A)=0{,}3$ và $P(B)=0{,}4$. Xác suất hợp bằng bao nhiêu?")),
                            ("answer", Text("Xác suất hợp bằng $0{,}7$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,10)+Rational(4,10)")), ("expect", Text("Rational(7,10)"))])])),
                            ("why", Text("Giao rỗng nên không trừ phần giao. Quy tắc cộng của hai biến cố xung khắc chỉ còn phép cộng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $P(A)=0{,}2$ và $P(B)=0{,}5$, hai biến cố xung khắc. Xác suất hợp bằng bao nhiêu?")),
                            ("answer", Text("Xác suất hợp bằng $0{,}7$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,10)+Rational(5,10)")), ("expect", Text("Rational(7,10)"))])])),
                            ("why", Text("Giao có xác suất $0$ khi hai biến cố xung khắc, nên quy tắc cộng không trừ thêm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $P(A\\cup B)=0{,}6$, $P(A)=0{,}3$ và $P(B)=0{,}4$. Tính $P(A\\cap B)$.")),
                            ("answer", Text("Xác suất giao bằng $0{,}1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(3,10)+Rational(4,10)-Rational(6,10)")), ("expect", Text("Rational(1,10)"))]),
                            ])),
                            ("why", Text("Đảo công thức hợp để tìm giao. Kết quả không âm và không vượt quá mỗi xác suất thành phần.")),
                        ]),
                    ])),
                    ("titleEn", Text("Union and intersection of events")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("quy-tac-cong")),
                    ("title", Text("Quy tắc cộng xác suất")),
                    ("summary", Text("Với hai biến cố bất kì, $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$. Nếu chúng xung khắc thì $P(A\\cup B)=P(A)+P(B)$. Quy tắc này là công thức, không phải ước lượng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một biến cố có xác suất $\\frac{1}{4}$, biến cố xung khắc với nó có xác suất $\\frac{1}{2}$. Xác suất hợp bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai biến cố xung khắc nên cộng trực tiếp hai xác suất.")),
                                    ("why", Text("Giao không đóng góp phần trừ. Quy tắc cộng rút gọn thành một tổng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng bằng $\\frac{1}{4}+\\frac{1}{2}=\\frac{3}{4}$.")),
                                    ("why", Text("Quy đồng mẫu $4$. Xác suất hợp vẫn không vượt quá $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất hợp bằng $\\frac{3}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,4)+Rational(1,2)")), ("expect", Text("Rational(3,4)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cộng $\\frac{1}{5}$ và $\\frac{2}{5}$ cho hai biến cố xung khắc.")),
                            ("answer", Text("Xác suất hợp bằng $\\frac{3}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,5)+Rational(2,5)")), ("expect", Text("Rational(3,5)"))])])),
                            ("why", Text("Cùng mẫu thì cộng tử. Hai biến cố xung khắc không bị trừ giao.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $P(A)=0{,}2$, $P(B)=0{,}5$ và $P(A\\cap B)=0{,}1$, tính $P(A\\cup B)$.")),
                            ("answer", Text("Xác suất hợp bằng $0{,}6$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(2,10)+Rational(5,10)-Rational(1,10)")), ("expect", Text("Rational(6,10)"))]),
                            ])),
                            ("why", Text("Chưa xung khắc nên phải trừ xác suất giao.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $P(A)+P(\\overline A)$ khi hai xác suất là $\\frac{2}{5}$ và $\\frac{3}{5}$.")),
                            ("answer", Text("Tổng bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,5)+Rational(3,5)")), ("expect", Text("1"))])])),
                            ("why", Text("Một biến cố và biến cố đối của nó xung khắc và có hợp là toàn bộ không gian mẫu.")),
                        ]),
                    ])),
                    ("titleEn", Text("The addition rule for probability")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("doc-lap")),
                    ("title", Text("Biến cố độc lập và quy tắc nhân")),
                    ("summary", Text("Nếu $A$ và $B$ độc lập thì $P(A\\cap B)=P(A)P(B)$. Quy tắc nhân này là điều kiện được dùng khi đề đã cho sự độc lập. Không suy độc lập chỉ từ một tích số tình cờ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai biến cố độc lập có $P(A)=\\frac{1}{2}$ và $P(B)=\\frac{1}{5}$. Tính $P(A\\cap B)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Vì độc lập, giao có xác suất bằng tích hai xác suất.")),
                                    ("why", Text("Định nghĩa đang dùng lấy tích làm xác suất giao. Điều kiện độc lập phải có trong đề.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích bằng $\\frac{1}{2}\\cdot\\frac{1}{5}=\\frac{1}{10}$.")),
                                    ("why", Text("Nhân tử với tử và mẫu với mẫu. Kết quả là xác suất của giao.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất giao bằng $\\frac{1}{10}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*Rational(1,5)")), ("expect", Text("Rational(1,10)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai lần rút có hoàn lại được xem là độc lập, xác suất mỗi lần được bi đỏ là $\\frac{3}{5}$. Xác suất cả hai lần đều đỏ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{9}{25}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)**2")), ("expect", Text("Rational(9,25)"))])])),
                            ("why", Text("Có hoàn lại và độc lập nên nhân hai xác suất. Không liệt kê lại toàn bộ không gian mẫu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $P(A)=\\frac{1}{4}$ và $A$ độc lập với một biến cố có xác suất $\\frac{1}{2}$, xác suất để cả hai cùng xảy ra bằng bao nhiêu?")),
                            ("answer", Text("Tích bằng $\\frac{1}{8}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,4)*Rational(1,2)")), ("expect", Text("Rational(1,8)"))])])),
                            ("why", Text("Quy tắc nhân của hai biến cố độc lập là tích hai xác suất.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Xác suất giao $\\frac{1}{10}$ và $P(B)=\\frac{1}{5}$. Nếu độc lập thì $P(A)$ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất $P(A)$ bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,10)/Rational(1,5)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Từ tích đã biết, chia cho xác suất khác $0$ để tìm thừa số còn lại.")),
                        ]),
                    ])),
                    ("titleEn", Text("Independent events and the multiplication rule")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Probability")),
        ]),
    ])),
]);
