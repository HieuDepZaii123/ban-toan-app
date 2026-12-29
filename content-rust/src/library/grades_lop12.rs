use super::{Node, Node::*};

pub(super) static LOP12: Node = Object(&[
    ("grade", Int(12)),
    ("band", Text("thpt")),
    ("title", Text("Khảo sát hàm số, tích phân, tọa độ không gian, thống kê và xác suất.")),
    ("titleEn", Text("Studying functions, integrals, coordinates in space, statistics and probability.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("khao-sat")),
            ("title", Text("Khảo sát hàm số")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("cuc-tri")),
                    ("title", Text("Tính đơn điệu và cực trị")),
                    ("summary", Text("Nếu $f$ khả vi tại một điểm cực trị nằm trong khoảng xét thì $f'(x)=0$ tại đó. Đây là điều kiện cần. Nếu hàm khả vi trong lân cận và $f'$ đổi dấu khi qua điểm này thì có cực trị. Nếu $f'$ cùng dương hoặc cùng âm ở hai phía thì không có cực trị tại đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xét $f(x)=-x^2+4x$. Tìm điểm cực trị và loại điểm dừng của $g(x)=x^3$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta có $f'(x)=-2x+4=0$ khi $x=2$. Đây là điều kiện cần.")),
                                    ("why", Text("Hàm đa thức có đạo hàm mọi nơi. Điểm cực trị, nếu có, phải làm đạo hàm bằng $0$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $f'(1)$ bằng $2>0$ và $f'(3)$ bằng $-2<0$. Vì $f'$ là hàm bậc nhất có nghiệm 2 nên đạo hàm đổi từ dương sang âm tại đó. Hàm số đạt cực đại tại $x=2$.")),
                                    ("why", Text("Đổi dấu của đạo hàm là điều kiện đủ. Với $g(x)=x^3$, $g'(0)=0$ nhưng $g'$ không đổi dấu, nên $x=0$ không phải cực trị.")),
                                ]),
                            ])),
                            ("ket", Text("Hàm $f$ đạt cực đại tại $x=2$. Điểm $x=0$ của $g(x)=x^3$ không phải cực trị.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("solve(diff(-x**2+4*x, x), x)[0]")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("diff(x**3, x).subs(x,0)")), ("expect", Text("0"))]),
                                Object(&[("expr", Text("diff(x**3, x).subs(x,1)")), ("expect", Text("3"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x^3-3x$ bằng $0$ tại những điểm nào?")),
                            ("answer", Text("Tại $x=-1$ và $x=1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("solve(diff(x**3-3*x, x), x)[0]")), ("expect", Text("-1"))]),
                                Object(&[("expr", Text("solve(diff(x**3-3*x, x), x)[1]")), ("expect", Text("1"))]),
                            ])),
                            ("why", Text("Điều kiện cần của cực trị là đạo hàm bằng $0$. Còn phải xét đổi dấu trước khi gọi tên cực trị.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Với $f(x)=-x^2+4x$, dấu của $f'(1)$ và $f'(3)$ cho biết điều gì?")),
                            ("answer", Text("Đạo hàm $f'(1)$ dương và $f'(3)$ âm, nên $x=2$ là điểm cực đại.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("diff(-x**2+4*x, x).subs(x,1)")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("diff(-x**2+4*x, x).subs(x,3)")), ("expect", Text("-2"))]),
                            ])),
                            ("why", Text("Đạo hàm đổi từ dương sang âm. Đó là điều kiện đủ của cực đại.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $f(1)$ với $f(x)=-x^2+4x$.")),
                            ("answer", Text("Giá trị bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("-(1**2)+4*1")), ("expect", Text("3"))])])),
                            ("why", Text("Thay hoành độ vào hàm. Đây là một giá trị của hàm, chưa phải tung độ cực đại.")),
                        ]),
                    ])),
                    ("titleEn", Text("Monotonicity and extrema")),
                    ("figure", Undefined),
                    ("topicId", Text("survey")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("gtln")),
                    ("title", Text("Giá trị lớn nhất và giá trị nhỏ nhất trên một đoạn")),
                    ("summary", Text("Hàm liên tục trên đoạn $[a;b]$ đạt giá trị lớn nhất và nhỏ nhất. Hãy so sánh giá trị ở hai đầu mút và tại các điểm bên trong mà đạo hàm bằng $0$ hoặc không tồn tại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tìm giá trị lớn nhất và giá trị nhỏ nhất của $f(x)=-x^2+4x$ trên $[0;3]$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Điểm dừng $x=2$ nằm trong $[0;3]$.")),
                                    ("why", Text("Điều kiện cần $f'(x)=0$ cho $x=2$. Điểm này thuộc đoạn nên được đưa vào bảng so sánh.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ba giá trị là $f(0)=0$, $f(2)=4$ và $f(3)=3$.")),
                                    ("why", Text("Giá trị lớn nhất trên đoạn là $4$, giá trị nhỏ nhất là $0$. Hai đầu mút không được bỏ.")),
                                ]),
                            ])),
                            ("ket", Text("Giá trị lớn nhất bằng $4$ và giá trị nhỏ nhất bằng $0$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("-(2**2)+4*2")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("-(3**2)+4*3")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("-(0**2)+4*0")), ("expect", Text("0"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Trên $[0;3]$, $f(x)=-x^2+4x$ đạt giá trị nhỏ nhất tại đầu mút nào?")),
                            ("answer", Text("Tại $x=0$, giá trị bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("-(0**2)+0")), ("expect", Text("0"))])])),
                            ("why", Text("Đã so với điểm dừng và đầu mút còn lại. Số $0$ là số nhỏ nhất trong ba giá trị.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Điểm dừng của $f(x)=-x^2+4x$ có thuộc $[0;3]$ không?")),
                            ("answer", Text("Có, vì $x=2$ nằm giữa $0$ và $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(diff(-x**2+4*x, x), x)[0]")), ("expect", Text("2"))])])),
                            ("why", Text("Điểm dừng nằm trong đoạn thì phải được so sánh cùng hai đầu mút.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $f(3)-f(0)$ với $f(x)=-x^2+4x$.")),
                            ("answer", Text("Hiệu bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("(-(3**2)+4*3)-0")), ("expect", Text("3"))])])),
                            ("why", Text("Hiệu hai đầu mút cho thấy giá trị tại $3$ lớn hơn giá trị tại $0$, nhưng cả hai đều nhỏ hơn giá trị tại điểm dừng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Maximum and minimum values on a closed interval")),
                    ("figure", Undefined),
                    ("topicId", Text("survey")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tiem-can")),
                    ("title", Text("Tiệm cận")),
                    ("summary", Text("Đường $y=y_0$ là tiệm cận ngang khi giới hạn tại vô cực bằng $y_0$. Đường $x=x_0$ là tiệm cận đứng khi một giới hạn một bên tại $x_0$ là vô cực. Mỗi phía được viết thành một giới hạn một bên riêng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Xét $y=\\frac{2x^2+1}{x^2-1}$. Tìm tiệm cận ngang và các tiệm cận đứng.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Giới hạn khi $x$ ra dương vô cực bằng $2$, nên $y=2$ là tiệm cận ngang.")),
                                    ("why", Text("Bậc tử và bậc mẫu bằng nhau. Tỉ số hai hệ số cao nhất là $2$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Khi $x\\to 1^+$, tử tiến tới $3$ và mẫu $x^2-1=(x-1)(x+1)$ tiến tới $0$ vì $x-1\\to 0^+$ còn $x+1\\to 2>0$. Vậy $\\lim_{x\\to 1^+}\\frac{2x^2+1}{x^2-1}=+\\infty$. Khi $x\\to 1^-$, mẫu tiến tới $0^-$, nên giới hạn bên trái bằng $-\\infty$.")),
                                    ("why", Text("Nếu tử tiến tới một số hữu hạn lớn hơn $0$ và mẫu tiến tới $0$ từ một phía, thương tiến tới vô cực cùng dấu với mẫu.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Khi $x\\to -1^-$, nhân tử $x+1\\to 0^-$ và $x-1\\to -2$, mẫu tiến tới $0^+$, tử tiến tới $3$, nên giới hạn bên trái bằng $+\\infty$. Khi $x\\to -1^+$, mẫu tiến tới $0^-$, nên giới hạn bên phải bằng $-\\infty$.")),
                                    ("why", Text("Cả bốn giới hạn một bên đều vô cực. Vậy $x=1$ và $x=-1$ đều là tiệm cận đứng.")),
                                ]),
                            ])),
                            ("ket", Text("Đường $y=2$ là tiệm cận ngang. Hai tiệm cận đứng là $x=-1$ và $x=1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("limit(2*x**2+1, x, 1)")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))")), ("expect", Text("1"))]),
                                Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='-'))")), ("expect", Text("-1"))]),
                                Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='+'))")), ("expect", Text("-1"))]),
                                Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))")), ("expect", Text("1"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tiệm cận ngang của $y=\\frac{3x+1}{x}$ khi $x$ ra dương vô cực là đường nào?")),
                            ("answer", Text("Tiệm cận ngang là $y=3$.")),
                            ("checks", List(&[Object(&[("expr", Text("limit((3*x+1)/x, x, oo)")), ("expect", Text("3"))])])),
                            ("why", Text("Tách thành $3+\\frac{1}{x}$. Phần phân số tiến tới $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giới hạn bên phải của $\\frac{2x^2+1}{x^2-1}$ tại $1$ bằng $+\\infty$ hay $-\\infty$?")),
                            ("answer", Text("Giới hạn bên phải bằng $+\\infty$, vì tử tiến tới $3$ và mẫu tiến tới $0^+$.")),
                            ("checks", List(&[Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))")), ("expect", Text("1"))])])),
                            ("why", Text("Dấu dương của giới hạn một bên này là dấu của $+\\infty$. Mẫu $(x-1)(x+1)$ mang dấu của $x-1$ khi $x$ gần $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giới hạn bên trái của cùng hàm tại $-1$ bằng bao nhiêu, và hai tiệm cận đứng là gì?")),
                            ("answer", Text("Giới hạn bên trái bằng $+\\infty$. Hai tiệm cận đứng là $x=-1$ và $x=1$.")),
                            ("checks", List(&[Object(&[("expr", Text("sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))")), ("expect", Text("1"))])])),
                            ("why", Text("Phía bên trái của $-1$, mẫu tiến tới $0^+$. Cả $x=-1$ và $x=1$ đều có giới hạn một bên vô cực.")),
                        ]),
                    ])),
                    ("titleEn", Text("Asymptotes")),
                    ("figure", Undefined),
                    ("topicId", Text("survey")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bbt")),
                    ("title", Text("Bảng biến thiên và đồ thị")),
                    ("summary", Text("Bảng biến thiên ghi các điểm làm đạo hàm bằng $0$, dấu của đạo hàm trên mỗi khoảng, chiều biến thiên và các giá trị đặc biệt. Đồ thị đi lên trên khoảng đạo hàm dương và đi xuống trên khoảng đạo hàm âm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Với $f(x)=x^3-3x$, lập các mốc của bảng biến thiên.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đạo hàm $f'(x)=3x^2-3$ bằng $0$ tại $x=-1$ và $x=1$.")),
                                    ("why", Text("Hai nghiệm này chia trục hoành thành ba khoảng. Đây là các cột mốc của bảng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Trên $(-\\infty;-1)$ và $(1;+\\infty)$ đạo hàm dương, trên $(-1;1)$ đạo hàm âm.")),
                                    ("why", Text("Dấu của $3(x+1)(x-1)$ đổi tại mỗi nghiệm đơn. Đồ thị đi lên, rồi xuống, rồi lại đi lên.")),
                                ]),
                            ])),
                            ("ket", Text("Hàm đồng biến trên $(-\\infty;-1]$ và trên $[1;+\\infty)$, nghịch biến trên $[-1;1]$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("solve(diff(x**3-3*x, x), x)[0]")), ("expect", Text("-1"))]),
                                Object(&[("expr", Text("solve(diff(x**3-3*x, x), x)[1]")), ("expect", Text("1"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $f(-1)$ và $f(1)$ với $f(x)=x^3-3x$.")),
                            ("answer", Text("Giá trị là $2$ và $-2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(-1)**3-3*(-1)")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("1**3-3*1")), ("expect", Text("-2"))]),
                            ])),
                            ("why", Text("Hai giá trị này là tung độ các điểm cực trị, ghi vào hàng giá trị của bảng biến thiên.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x^3-3x$ tại $x=0$ âm hay dương?")),
                            ("answer", Text("Đạo hàm bằng $-3$, nên âm.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**3-3*x, x).subs(x,0)")), ("expect", Text("-3"))])])),
                            ("why", Text("Điểm $0$ nằm giữa hai nghiệm của đạo hàm. Dấu âm xác nhận chiều đi xuống trên khoảng giữa.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x^3-3x$ tại $x=2$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $9$, nên đồ thị đang đi lên.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**3-3*x, x).subs(x,2)")), ("expect", Text("9"))])])),
                            ("why", Text("Điểm $2$ nằm bên phải $1$. Dấu dương khớp khoảng đồng biến bên phải.")),
                        ]),
                    ])),
                    ("titleEn", Text("Variation tables and graphs")),
                    ("figure", Undefined),
                    ("topicId", Text("survey")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Studying functions and their graphs")),
        ]),
        Object(&[
            ("id", Text("tich-phan")),
            ("title", Text("Nguyên hàm và tích phân")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("nguyen-ham")),
                    ("title", Text("Nguyên hàm")),
                    ("summary", Text("Hàm $F$ là một nguyên hàm của $f$ trên một khoảng khi $F'(x)=f(x)$ tại mọi điểm của khoảng. Nếu $F$ là một nguyên hàm thì $F+C$ cũng là nguyên hàm, với $C$ là hằng số.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Chứng minh $F(x)=x^2$ là một nguyên hàm của $f(x)=2x$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đạo hàm của $x^2$ bằng $2x$.")),
                                    ("why", Text("Công thức đạo hàm lũy thừa. Kết quả trùng hàm đã cho.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vậy $x^2$ là một nguyên hàm của $2x$, và $x^2+C$ cũng là nguyên hàm.")),
                                    ("why", Text("Đạo hàm của hằng số bằng $0$, nên cộng một hằng số không đổi đạo hàm.")),
                                ]),
                            ])),
                            ("ket", Text("Một nguyên hàm của $2x$ là $x^2$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**2, x)-2*x")), ("expect", Text("0"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đạo hàm của $\\frac{x^3}{3}$ có bằng $x^2$ không?")),
                            ("answer", Text("Có, nên $\\frac{x^3}{3}$ là một nguyên hàm của $x^2$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**3/3, x)-x**2")), ("expect", Text("0"))])])),
                            ("why", Text("Đạo hàm trả lại đúng hàm ban đầu là điều kiện đủ để khẳng định nguyên hàm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đạo hàm của $x^2+7$ có trùng đạo hàm của $x^2$ không?")),
                            ("answer", Text("Có, cả hai đạo hàm đều bằng $2x$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**2+7, x)-diff(x**2, x)")), ("expect", Text("0"))])])),
                            ("why", Text("Hằng số có đạo hàm bằng $0$. Hai nguyên hàm của cùng một hàm hơn kém một hằng số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một nguyên hàm của $3x^2$ là $x^3$. Đạo hàm của $x^3$ bằng bao nhiêu?")),
                            ("answer", Text("Đạo hàm bằng $3x^2$.")),
                            ("checks", List(&[Object(&[("expr", Text("diff(x**3, x)")), ("expect", Text("3*x**2"))])])),
                            ("why", Text("Kiểm tra nguyên hàm bằng cách đạo hàm trở lại.")),
                        ]),
                    ])),
                    ("titleEn", Text("Antiderivatives")),
                    ("figure", Undefined),
                    ("topicId", Text("integral")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tich-phan-bai")),
                    ("title", Text("Tích phân")),
                    ("summary", Text("Nếu $F$ là một nguyên hàm của $f$ thì $\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$. Cận dưới và cận trên không được đảo nếu chưa đổi dấu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính tích phân từ $0$ đến $1$ của $3x^2\\,\\mathrm{d}x$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Một nguyên hàm của $3x^2$ là $x^3$.")),
                                    ("why", Text("Đạo hàm của $x^3$ bằng $3x^2$, nên nguyên hàm này dùng được.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hiệu hai cận bằng $1^3-0^3=1$.")),
                                    ("why", Text("Công thức Newton–Leibniz. Cận dưới đóng góp $0$.")),
                                ]),
                            ])),
                            ("ket", Text("Tích phân bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(3*x**2, (x,0,1))")), ("expect", Text("1"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\int_0^2 x\\,\\mathrm{d}x$.")),
                            ("answer", Text("Tích phân bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(x, (x,0,2))")), ("expect", Text("2"))])])),
                            ("why", Text("Nguyên hàm $\\frac{x^2}{2}$ tại $2$ trừ giá trị tại $0$ bằng $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\int_0^1 1\\,\\mathrm{d}x$.")),
                            ("answer", Text("Tích phân bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(1, (x,0,1))")), ("expect", Text("1"))])])),
                            ("why", Text("Nguyên hàm của hằng số $1$ là $x$. Hiệu hai cận bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\int_1^3 2x\\,\\mathrm{d}x$.")),
                            ("answer", Text("Tích phân bằng $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(2*x, (x,1,3))")), ("expect", Text("8"))])])),
                            ("why", Text("Nguyên hàm $x^2$ tại $3$ trừ tại $1$ bằng $9-1$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Definite integrals")),
                    ("figure", Undefined),
                    ("topicId", Text("integral")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("dien-tich")),
                    ("title", Text("Ứng dụng tích phân: diện tích")),
                    ("summary", Text("Nếu $f(x)\\ge 0$ trên $[a;b]$ thì diện tích hình phẳng giới hạn bởi đồ thị, trục hoành và hai đường $x=a$, $x=b$ bằng $\\int_a^b f(x)\\,\\mathrm{d}x$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính diện tích hình phẳng giới hạn bởi $y=x$, trục hoành và hai đường $x=0$, $x=2$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trên $[0;2]$, hàm $y=x$ không âm.")),
                                    ("why", Text("Điều kiện để tích phân chính là diện tích, không phải diện tích đại số âm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Diện tích bằng $\\int_0^2 x\\,\\mathrm{d}x=2$.")),
                                    ("why", Text("Đây cũng là diện tích tam giác đáy $2$ và cao $2$, bằng một nửa tích hai cạnh.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(x, (x,0,2))")), ("expect", Text("2"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Diện tích dưới $y=1$ từ $0$ đến $3$ bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(1, (x,0,3))")), ("expect", Text("3"))])])),
                            ("why", Text("Hình là hình chữ nhật cao $1$ và rộng $3$. Tích phân cho cùng kết quả.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Diện tích dưới $y=2x$ từ $0$ đến $1$ bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(2*x, (x,0,1))")), ("expect", Text("1"))])])),
                            ("why", Text("Hàm không âm trên đoạn. Nguyên hàm $x^2$ cho hiệu $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Diện tích dưới $y=3x^2$ từ $0$ đến $1$ bằng bao nhiêu?")),
                            ("answer", Text("Diện tích bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(3*x**2, (x,0,1))")), ("expect", Text("1"))])])),
                            ("why", Text("Hàm không âm trên đoạn. Tích phân vừa tính ở bài tích phân.")),
                        ]),
                    ])),
                    ("titleEn", Text("Applications of integrals: area")),
                    ("figure", Text("integral-area")),
                    ("topicId", Text("integral")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("the-tich-tp")),
                    ("title", Text("Ứng dụng tích phân: thể tích")),
                    ("summary", Text("Khi quay miền $0\\le y\\le f(x)$, $a\\le x\\le b$ quanh trục hoành, thể tích khối tròn xoay là $\\pi\\int_a^b \\bigl(f(x)\\bigr)^2\\,\\mathrm{d}x$ nếu $f$ liên tục và không âm trên đoạn đang xét.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình $0\\le y\\le x$ trên $[0;1]$ quay quanh trục hoành. Tính thể tích khối tròn xoay.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bình phương bán kính lát cắt là $x^2$.")),
                                    ("why", Text("Hàm biên là $y=x$, không âm trên đoạn. Công thức dùng bình phương hàm này.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thể tích bằng $\\pi\\int_0^1 x^2\\,\\mathrm{d}x=\\frac{\\pi}{3}$.")),
                                    ("why", Text("Nguyên hàm của $x^2$ là $\\frac{x^3}{3}$. Hiệu hai cận bằng $\\frac{1}{3}$, rồi nhân với $\\pi$.")),
                                ]),
                            ])),
                            ("ket", Text("Thể tích bằng $\\frac{\\pi}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("pi*integrate(x**2, (x,0,1))")), ("expect", Text("pi/3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\pi\\int_0^1 1\\,\\mathrm{d}x$.")),
                            ("answer", Text("Thể tích bằng $\\pi$.")),
                            ("checks", List(&[Object(&[("expr", Text("pi*integrate(1, (x,0,1))")), ("expect", Text("pi"))])])),
                            ("why", Text("Đây là hình trụ bán kính $1$ và chiều cao $1$. Tích phân xác nhận công thức trụ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\int_0^1 x^2\\,\\mathrm{d}x$ trước khi nhân $\\pi$.")),
                            ("answer", Text("Tích phân bằng $\\frac{1}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("integrate(x**2, (x,0,1))")), ("expect", Text("Rational(1,3)"))])])),
                            ("why", Text("Nhân với $\\pi$ sau khi đã có phần tích phân. Thứ tự này tránh nhầm hệ số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu hàm biên bằng $2$ trên $[0;1]$, thể tích khối tròn xoay bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $4\\pi$.")),
                            ("checks", List(&[Object(&[("expr", Text("pi*integrate(4, (x,0,1))")), ("expect", Text("4*pi"))])])),
                            ("why", Text("Bình phương bán kính là $4$. Tích phân của hằng số $4$ trên đoạn dài $1$ bằng $4$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Applications of integrals: volume")),
                    ("figure", Undefined),
                    ("topicId", Text("integral")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Antiderivatives and integrals")),
        ]),
        Object(&[
            ("id", Text("oxyz")),
            ("title", Text("Phương pháp tọa độ trong không gian")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("vecto-kg")),
                    ("title", Text("Vectơ trong không gian")),
                    ("summary", Text("Vectơ $\\vec u=(x;y;z)$ có độ dài $\\sqrt{x^2+y^2+z^2}$. Tổng và hiệu tính theo từng tọa độ. Tích vô hướng là $x_1x_2+y_1y_2+z_1z_2$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính độ dài vectơ $(1;2;2)$ và tích vô hướng của nó với $(2;-1;0)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Độ dài bằng $\\sqrt{1+4+4}=3$ (đơn vị đo dài).")),
                                    ("why", Text("Công thức độ dài trong không gian cộng đủ ba bình phương. Căn lấy giá trị không âm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích vô hướng bằng $1\\cdot 2+2\\cdot(-1)+2\\cdot 0=0$.")),
                                    ("why", Text("Ba cặp tọa độ đều được nhân. Tích bằng $0$ nên hai vectơ vuông góc.")),
                                ]),
                            ])),
                            ("ket", Text("Độ dài bằng $3$ (đơn vị đo dài) và tích vô hướng bằng $0$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sqrt(1**2+2**2+2**2)")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("1*2+2*(-1)+2*0")), ("expect", Text("0"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Độ dài vectơ $(2;3;6)$ bằng bao nhiêu?")),
                            ("answer", Text("Độ dài bằng $7$ (đơn vị đo dài).")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(2**2+3**2+6**2)")), ("expect", Text("7"))])])),
                            ("why", Text("Cộng ba bình phương $4+9+36$ được $49$, căn không âm bằng $7$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $(1;0;2)+(3;4;-1)$.")),
                            ("answer", Text("Tổng bằng $(4;4;1)$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+3")), ("expect", Text("4"))])])),
                            ("why", Text("Cộng từng tọa độ trong không gian, đủ cả cao độ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tích vô hướng của $(1;1;1)$ và $(1;-1;0)$ bằng bao nhiêu?")),
                            ("answer", Text("Tích vô hướng bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("1*1+1*(-1)+1*0")), ("expect", Text("0"))])])),
                            ("why", Text("Tích bằng $0$ là điều kiện cần và đủ của hai vectơ vuông góc, khi dùng định nghĩa này.")),
                        ]),
                    ])),
                    ("titleEn", Text("Vectors in space")),
                    ("figure", Text("prism")),
                    ("topicId", Text("analytic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("mat-phang")),
                    ("title", Text("Phương trình mặt phẳng")),
                    ("summary", Text("Mặt phẳng qua $M_0(x_0;y_0;z_0)$ và có pháp tuyến $\\vec n=(a;b;c)$ khác vectơ không có phương trình $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Viết mặt phẳng qua $(1;0;0)$ và có pháp tuyến $(1;1;1)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phương trình là $1(x-1)+1(y-0)+1(z-0)=0$.")),
                                    ("why", Text("Mỗi tọa độ pháp tuyến nhân với hiệu tọa độ so với điểm đã cho.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Rút gọn được $x+y+z-1=0$.")),
                                    ("why", Text("Khai triển và chuyển số hạng sang một vế. Pháp tuyến vẫn là $(1;1;1)$.")),
                                ]),
                            ])),
                            ("ket", Text("Phương trình là $x+y+z-1=0$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+0+0-1")), ("expect", Text("0"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Điểm $(1;2;-2)$ có thuộc mặt phẳng $x+y+z-1=0$ không?")),
                            ("answer", Text("Có, vì biểu thức bằng $0$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+2+(-2)-1")), ("expect", Text("0"))])])),
                            ("why", Text("Điểm thuộc mặt phẳng khi và chỉ khi thỏa phương trình.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nêu tọa độ một vectơ pháp tuyến của mặt phẳng $2x-y+z+1=0$. Vectơ $(1;2;0)$ có vuông góc với pháp tuyến đó và do đó có phương song song với mặt phẳng không?")),
                            ("answer", Text("Một pháp tuyến là $(2;-1;1)$, và vectơ $(1;2;0)$ vuông góc với pháp tuyến này.")),
                            ("checks", List(&[Object(&[("expr", Text("2*1+(-1)*2+1*0")), ("expect", Text("0"))])])),
                            ("why", Text("Ba hệ số của $x, y, z$ là một pháp tuyến. Tích vô hướng bằng $0$ xác nhận một hướng nằm trong mặt phẳng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mặt phẳng $z=0$ có một pháp tuyến nào?")),
                            ("answer", Text("Một pháp tuyến là $(0;0;1)$.")),
                            ("checks", List(&[Object(&[("expr", Text("0*1+0*1+1*1")), ("expect", Text("1"))])])),
                            ("why", Text("Mặt phẳng tọa độ ngang nhận trục cao làm một pháp tuyến.")),
                        ]),
                    ])),
                    ("titleEn", Text("Equations of a plane")),
                    ("figure", Text("cube")),
                    ("topicId", Text("analytic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("duong-cau")),
                    ("title", Text("Đường thẳng và mặt cầu")),
                    ("summary", Text("Đường thẳng qua $M_0$ với vectơ chỉ phương $\\vec u\\neq\\vec 0$ có phương trình tham số theo $t$. Mặt cầu tâm $I$ bán kính $R>0$ gồm các điểm cách $I$ đúng $R$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Đường thẳng qua $(1;2;3)$ với chỉ phương $(1;0;0)$. Điểm ứng với $t=2$ là điểm nào? Mặt cầu tâm gốc bán kính $3$ có phương trình nào?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Điểm trên đường là $(1+2;2;3)=(3;2;3)$.")),
                                    ("why", Text("Cộng tham số nhân chỉ phương vào điểm mốc. Chỉ tung và cao độ không đổi vì hai tọa độ chỉ phương bằng $0$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Mặt cầu là $x^2+y^2+z^2=9$.")),
                                    ("why", Text("Tâm tại gốc nên không có số hạng bậc một. Vế phải là bình phương bán kính.")),
                                ]),
                            ])),
                            ("ket", Text("Điểm ứng với $t=2$ là $(3;2;3)$. Mặt cầu là $x^2+y^2+z^2=9$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("1+2")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("3**2")), ("expect", Text("9"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Điểm $(1;2;2)$ có thuộc mặt cầu $x^2+y^2+z^2=9$ không?")),
                            ("answer", Text("Có, vì tổng bình phương bằng $9$.")),
                            ("checks", List(&[Object(&[("expr", Text("1**2+2**2+2**2")), ("expect", Text("9"))])])),
                            ("why", Text("Điểm thuộc mặt cầu khi khoảng cách tới tâm bằng bán kính.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bán kính của mặt cầu $x^2+y^2+z^2=9$ bằng bao nhiêu?")),
                            ("answer", Text("Bán kính bằng $3$ (đơn vị đo dài).")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(9)")), ("expect", Text("3"))])])),
                            ("why", Text("Căn không âm của vế phải là bán kính khi tâm ở gốc.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đường qua $(0;0;0)$ với chỉ phương $(0;1;0)$, tại $t=4$, có tung độ bao nhiêu?")),
                            ("answer", Text("Tung độ bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("0+4*1")), ("expect", Text("4"))])])),
                            ("why", Text("Chỉ tung độ của chỉ phương khác $0$, nên tham số cộng vào đúng tung độ.")),
                        ]),
                    ])),
                    ("titleEn", Text("Lines and spheres")),
                    ("figure", Text("sphere")),
                    ("topicId", Text("analytic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("goc-kc-12")),
                    ("title", Text("Góc và khoảng cách trong không gian tọa độ")),
                    ("summary", Text("Côsin góc giữa hai vectơ khác vectơ không là tích vô hướng chia cho tích hai độ dài. Khoảng cách từ điểm đến mặt phẳng dùng trị tuyệt đối của phương trình chia cho độ dài pháp tuyến.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính khoảng cách từ $(0;0;5)$ đến mặt phẳng $z=0$, và côsin góc giữa $(1;0;0)$ và $(1;1;0)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khoảng cách bằng $5$ (đơn vị đo dài).")),
                                    ("why", Text("Pháp tuyến $(0;0;1)$ có độ dài $1$. Tử là trị tuyệt đối của cao độ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích vô hướng bằng $1$, hai độ dài là $1$ và $\\sqrt{2}$, nên côsin bằng $\\frac{1}{\\sqrt{2}}$.")),
                                    ("why", Text("Cả hai vectơ khác vectơ không nên được viết côsin. Kết quả thuộc $[-1;1]$.")),
                                ]),
                            ])),
                            ("ket", Text("Khoảng cách bằng $5$ (đơn vị đo dài). Côsin bằng $\\frac{\\sqrt{2}}{2}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Abs(5)/1")), ("expect", Text("5"))]),
                                Object(&[("expr", Text("1/sqrt(1**2+1**2)")), ("expect", Text("sqrt(2)/2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Khoảng cách từ $(1;2;2)$ đến gốc bằng bao nhiêu?")),
                            ("answer", Text("Khoảng cách bằng $3$ (đơn vị đo dài).")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(1+4+4)")), ("expect", Text("3"))])])),
                            ("why", Text("Ba bình phương cộng thành $9$. Căn không âm là khoảng cách tới gốc.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai vectơ $(1;0;0)$ và $(0;1;0)$ có côsin góc bằng bao nhiêu?")),
                            ("answer", Text("Côsin bằng $0$, nên góc bằng $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("0/(1*1)")), ("expect", Text("0"))])])),
                            ("why", Text("Tích vô hướng bằng $0$ và cả hai độ dài bằng $1$. Góc giữa hai vectơ là góc vuông.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Độ dài pháp tuyến $(0;0;2)$ bằng bao nhiêu?")),
                            ("answer", Text("Độ dài bằng $2$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(0+0+4)")), ("expect", Text("2"))])])),
                            ("why", Text("Mẫu của công thức khoảng cách tới mặt phẳng là độ dài này.")),
                        ]),
                    ])),
                    ("titleEn", Text("Angles and distances with coordinates in space")),
                    ("figure", Text("pyramid")),
                    ("topicId", Text("analytic")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Coordinates in space")),
        ]),
        Object(&[
            ("id", Text("tk-12")),
            ("title", Text("Thống kê mẫu ghép nhóm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("khoang-12")),
                    ("title", Text("Khoảng biến thiên và khoảng tứ phân vị của mẫu ghép nhóm")),
                    ("summary", Text("Mẫu ghép nhóm có các mút nhóm $a_1<a_2<\\cdots<a_{k+1}$. Khoảng biến thiên là $R=a_{k+1}-a_1$. Tứ phân vị tính bằng nội suy trong nhóm chứa mốc: $Q_1=a+\\frac{\\frac{n}{4}-N}{n_i}h$ và $Q_3=a+\\frac{\\frac{3n}{4}-N}{n_i}h$, với $a$ là mút trái của nhóm, $N$ là tần số tích lũy trước nhóm, $n_i$ là tần số nhóm và $h$ là độ dài nhóm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $2;\\ 3;\\ 5$. Tính $R$, $Q_1$ và $Q_3$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khoảng biến thiên $R=a_{k+1}-a_1=30-0=30$.")),
                                    ("why", Text("Mút trái của nhóm đầu là $0$, mút phải của nhóm cuối là $30$. Hiệu này là khoảng biến thiên của mẫu ghép nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cỡ mẫu $n=10$. Mốc $\\frac{n}{4}=2{,}5$ rơi vào nhóm $[10;20)$, nên $Q_1=10+\\frac{2{,}5-2}{3}\\cdot 10=\\frac{35}{3}$. Mốc $\\frac{3n}{4}=7{,}5$ rơi vào nhóm $[20;30)$, nên $Q_3=20+\\frac{7{,}5-5}{5}\\cdot 10=25$.")),
                                    ("why", Text("Nội suy dùng tần số tích lũy trước nhóm và tần số của chính nhóm. Không lấy trung bình hai số của mẫu rời.")),
                                ]),
                            ])),
                            ("ket", Text("Khoảng biến thiên bằng $30$, tứ phân vị thứ nhất bằng $\\frac{35}{3}$ và tứ phân vị thứ ba bằng $25$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("30-0")), ("expect", Text("30"))]),
                                Object(&[("expr", Text("10+(Rational(5,2)-2)/3*10")), ("expect", Text("Rational(35,3)"))]),
                                Object(&[("expr", Text("20+(Rational(15,2)-5)/5*10")), ("expect", Text("25"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Với cùng bảng, khoảng tứ phân vị $Q_3-Q_1$ bằng bao nhiêu?")),
                            ("answer", Text("Khoảng tứ phân vị bằng $\\frac{40}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("25-Rational(35,3)")), ("expect", Text("Rational(40,3)"))])])),
                            ("why", Text("Lấy tứ phân vị thứ ba trừ tứ phân vị thứ nhất vừa nội suy. Không trừ hai mút nhóm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tần số tích lũy trước nhóm $[20;30)$ bằng bao nhiêu?")),
                            ("answer", Text("Tần số tích lũy bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+3")), ("expect", Text("5"))])])),
                            ("why", Text("Cộng tần số các nhóm đứng trước. Mốc $\\frac{3n}{4}=7{,}5$ lớn hơn $5$ nên nằm trong nhóm cuối.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Độ dài mỗi nhóm của bảng trên bằng bao nhiêu, và $R$ bằng bao nhiêu lần độ dài đó?")),
                            ("answer", Text("Độ dài nhóm bằng $10$ và khoảng biến thiên bằng $3$ lần độ dài nhóm.")),
                            ("checks", List(&[Object(&[("expr", Text("30/10")), ("expect", Text("3"))])])),
                            ("why", Text("Ba nhóm kề nhau, mỗi nhóm dài $10$, phủ đoạn từ $0$ đến $30$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Range and interquartile range of grouped data")),
                    ("figure", Undefined),
                    ("topicId", Text("combo")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lech-chuan")),
                    ("title", Text("Phương sai và độ lệch chuẩn của mẫu ghép nhóm")),
                    ("summary", Text("Với giá trị đại diện $c_i$ và tần số $n_i$, số trung bình là $\\bar x=\\frac{1}{n}\\sum n_i c_i$. Phương sai là $\\frac{1}{n}\\sum n_i(c_i-\\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cùng ba nhóm $[0;10)$, $[10;20)$, $[20;30)$, tần số $2;\\ 3;\\ 5$ và giá trị đại diện $5;\\ 15;\\ 25$. Tính số trung bình, phương sai và độ lệch chuẩn.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số trung bình bằng $\\frac{2\\cdot 5+3\\cdot 15+5\\cdot 25}{10}=18$.")),
                                    ("why", Text("Mỗi giá trị đại diện nhân với tần số của nhóm, rồi chia cho cỡ mẫu $n=10$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Phương sai bằng $\\frac{2(5-18)^2+3(15-18)^2+5(25-18)^2}{10}=61$. Độ lệch chuẩn bằng $\\sqrt{61}$.")),
                                    ("why", Text("Độ lệch lấy theo giá trị đại diện, không theo từng số liệu gốc. Bình phương độ lệch rồi nhân với $n_i$.")),
                                ]),
                            ])),
                            ("ket", Text("Số trung bình bằng $18$, phương sai bằng $61$ và độ lệch chuẩn bằng $\\sqrt{61}$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(2*5+3*15+5*25,10)")), ("expect", Text("18"))]),
                                Object(&[("expr", Text("Rational(2*(5-18)**2+3*(15-18)**2+5*(25-18)**2,10)")), ("expect", Text("61"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Độ lệch chuẩn của mẫu có phương sai $61$ bằng bao nhiêu?")),
                            ("answer", Text("Độ lệch chuẩn bằng $\\sqrt{61}$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(Rational(2*169+3*9+5*49,10))")), ("expect", Text("sqrt(61)"))])])),
                            ("why", Text("Căn không âm của phương sai. Tử $2\\cdot 13^2+3\\cdot 3^2+5\\cdot 7^2$ là tổng $n_i$ nhân bình phương độ lệch.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giá trị đại diện $25$ với tần số $5$ đóng góp bao nhiêu vào tử của số trung bình?")),
                            ("answer", Text("Đóng góp bằng $125$.")),
                            ("checks", List(&[Object(&[("expr", Text("5*25")), ("expect", Text("125"))])])),
                            ("why", Text("Công thức số trung bình dùng tích $n_i c_i$. Nhóm này đóng góp $5$ lần $25$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Độ lệch của giá trị đại diện $5$ so với trung bình $18$, sau khi bình phương, bằng bao nhiêu?")),
                            ("answer", Text("Bình phương độ lệch bằng $169$.")),
                            ("checks", List(&[Object(&[("expr", Text("(5-18)**2")), ("expect", Text("169"))])])),
                            ("why", Text("Độ lệch âm vẫn cho bình phương dương. Số $169$ được nhân với tần số $2$ trong tử của phương sai.")),
                        ]),
                    ])),
                    ("titleEn", Text("Variance and standard deviation of grouped data")),
                    ("figure", Undefined),
                    ("topicId", Text("thong-ke")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-12")),
                    ("title", Text("Một bước giảm theo đạo hàm")),
                    ("titleEn", Text("One gradient descent step")),
                    ("summary", Text("Xét hàm mất mát $L(w)=(w-c)^2$. Với tốc độ học $\\frac{1}{4}$, cập nhật bằng cách trừ một phần tư đạo hàm tại $w$.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Đổi tốc độ học và tìm bước có lỗi xác thực thấp nhất trong ví dụ mô phỏng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ban đầu $w=10$ và $c=2$. Sau một bước, $w$ mới bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đạo hàm bằng $2\\cdot (10-2)=16$.")),
                                    ("why", Text("Tính đạo hàm tại điểm hiện tại bằng $2(w-c)$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $10-2\\cdot (10-2):4=6$.")),
                                    ("why", Text("Trừ một phần tư đạo hàm để đi về phía cực tiểu.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 6.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("10-2*(10-2)/4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Ban đầu $w=6$ và $c=0$. Sau một bước, $w$ mới bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là 3.")),
                            ("why", Text("Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được $6-2\\cdot (6-0):4=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("6-2*(6-0)/4")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Tính đạo hàm tại điểm hiện tại bằng $2(w-c)$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ban đầu $w=2$ và $c=8$. Sau một bước, $w$ mới bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là 5.")),
                            ("why", Text("Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được $2-2\\cdot (2-8):4=5$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2-2*(2-8)/4")),
                                    ("expect", Text("5")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Tính đạo hàm tại điểm hiện tại bằng $2(w-c)$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Ban đầu $w=-6$ và $c=4$. Sau một bước, $w$ mới bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là -1.")),
                            ("why", Text("Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được $-6-2\\cdot (-6-4):4=-1$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("-6-2*(-6-4)/4")),
                                    ("expect", Text("-1")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Tính đạo hàm tại điểm hiện tại bằng $2(w-c)$."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-1)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Statistics for grouped data")),
        ]),
        Object(&[
            ("id", Text("kiem-dinh")),
            ("title", Text("Kiểm định giả thuyết")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("z-test")),
                    ("title", Text("Kiểm định z")),
                    ("summary", Text("Kiểm định $z$ so sánh trung bình mẫu với một giá trị giả định $\\mu_0$ khi đã biết độ lệch chuẩn tổng thể $\\sigma$, hoặc khi mẫu lớn. Thống kê là $z=(\\bar x-\\mu_0):\\frac{\\sigma}{\\sqrt n}$. Với mức ý nghĩa $\\alpha=5\\%$ hai phía, ngưỡng là $1{,}96$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Mẫu $n=36$ có trung bình $\\bar x=7{,}5$. Giả thuyết $H_0$: $\\mu_0=8$ và $\\sigma=1$. Kiểm định ở mức $5\\%$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Sai số chuẩn bằng $\\frac{\\sigma}{\\sqrt n}=\\frac{1}{6}$.")),
                                    ("why", Text("Sai số chuẩn đo độ dao động của trung bình mẫu, nhỏ hơn độ lệch chuẩn của từng quan sát.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thống kê $z=(7{,}5-8):\\frac{1}{6}=-3$.")),
                                    ("why", Text("Tử là khoảng cách từ trung bình mẫu tới giá trị giả định, mẫu là sai số chuẩn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $|z|=3>1{,}96$ nên bác bỏ $H_0$ ở mức $5\\%$.")),
                                    ("why", Text("Ngưỡng hai phía $1{,}96$ ứng với $5\\%$. Giá trị tuyệt đối vượt ngưỡng thì kết luận có khác biệt.")),
                                ]),
                            ])),
                            ("ket", Text("Trung bình khác $8$ ở mức ý nghĩa $5\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("(Rational(15,2)-8)/(1/sqrt(36))")), ("expect", Text("-3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Mẫu $n=49$ có $\\bar x=102$, $\\mu_0=100$ và $\\sigma=7$. Tính $z$.")),
                            ("answer", Text("Ta có $z=2$.")),
                            ("checks", List(&[Object(&[("expr", Text("(102-100)/(7/sqrt(49))")), ("expect", Text("2"))])])),
                            ("why", Text("Sai số chuẩn bằng $\\frac{7}{7}=1$, tử bằng $2$, nên thống kê $z$ bằng $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mẫu $n=100$ có $\\sigma=10$. Sai số chuẩn bằng bao nhiêu?")),
                            ("answer", Text("Sai số chuẩn bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("10/sqrt(100)")), ("expect", Text("1"))])])),
                            ("why", Text("Chia độ lệch chuẩn cho căn bậc hai của cỡ mẫu, tức chia $10$ cho $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mẫu $n=64$ có $\\bar x=48$, $\\mu_0=50$ và $\\sigma=8$. Tính $z$ và cho biết có bác bỏ $H_0$ ở mức $5\\%$ không.")),
                            ("answer", Text("Ta có $z=-2$ nên bác bỏ $H_0$ vì $|z|>1{,}96$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(48-50)/(8/sqrt(64))")), ("expect", Text("-2"))]),
                                Object(&[("expr", Text("Abs(-2)")), ("expect", Text("2"))]),
                            ])),
                            ("why", Text("Sai số chuẩn bằng $\\frac{8}{8}=1$. Giá trị tuyệt đối $2$ vượt ngưỡng $1{,}96$ nên bác bỏ.")),
                            ("stars", Int(2)),
                        ]),
                    ])),
                    ("titleEn", Text("The z-test")),
                    ("figure", Undefined),
                    ("topicId", Text("thong-ke")),
                    ("whyTrue", Text("Trung bình mẫu dao động quanh trung bình tổng thể theo phân phối chuẩn khi mẫu lớn. Chia khoảng lệch cho sai số chuẩn thì được một đại lượng so sánh được với ngưỡng chuẩn.")),
                    ("pitfalls", Text("Dùng kiểm định $z$ khi chưa biết $\\sigma$ và mẫu nhỏ, hoặc quên nhân đôi mức ý nghĩa khi kiểm định hai phía. Trường hợp đó phải dùng kiểm định $t$.")),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("t-test")),
                    ("title", Text("Kiểm định t")),
                    ("summary", Text("Kiểm định $t$ dùng khi chưa biết độ lệch chuẩn tổng thể và mẫu nhỏ. Thống kê là $t=(\\bar x-\\mu_0):\\frac{s}{\\sqrt n}$ với $s$ là độ lệch chuẩn mẫu và bậc tự do $df=n-1$. So sánh $|t|$ với giá trị tới hạn $t_{\\alpha/2;\\,df}$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Mẫu $n=16$ có $\\bar x=52$ và $s=4$. Giả thuyết $H_0$: $\\mu_0=50$. Kiểm định hai phía ở mức $5\\%$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Bậc tự do bằng $df=16-1=15$.")),
                                    ("why", Text("Bậc tự do là số quan sát trừ một, vì đã dùng dữ liệu để tính trung bình mẫu.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thống kê $t=(52-50):\\frac{4}{\\sqrt{16}}=2$.")),
                                    ("why", Text("Sai số chuẩn bằng $\\frac{4}{4}=1$, tử bằng $2$, nên thống kê $t$ bằng $2$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị tới hạn $t_{0{,}025;\\,15}=2{,}131$. Vì $2<2{,}131$ nên chưa bác bỏ $H_0$.")),
                                    ("why", Text("Với mẫu nhỏ, ngưỡng tới hạn lớn hơn $1{,}96$. Chưa đủ bằng chứng để kết luận trung bình khác $50$.")),
                                ]),
                            ])),
                            ("ket", Text("Chưa bác bỏ $H_0$ ở mức ý nghĩa $5\\%$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(52-50)/(4/sqrt(16))")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("16-1")), ("expect", Text("15"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Mẫu $n=25$ có $\\bar x=10{,}6$, $\\mu_0=10$ và $s=3$. Tính $t$.")),
                            ("answer", Text("Ta có $t=1$.")),
                            ("checks", List(&[Object(&[("expr", Text("(Rational(53,5)-10)/(3/sqrt(25))")), ("expect", Text("1"))])])),
                            ("why", Text("Sai số chuẩn bằng $\\frac{3}{5}$. Tử bằng $0{,}6$, nên thương bằng đúng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Mẫu có $n=25$. Bậc tự do của kiểm định $t$ bằng bao nhiêu?")),
                            ("answer", Text("Bậc tự do bằng $24$.")),
                            ("checks", List(&[Object(&[("expr", Text("25-1")), ("expect", Text("24"))])])),
                            ("why", Text("Bậc tự do bằng cỡ mẫu trừ một. Giá trị này quyết định cột tra bảng tới hạn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một kiểm định cho $t=2{,}5$ với $df=20$; giá trị tới hạn hai phía ở $5\\%$ là $2{,}086$. Kết luận thế nào?")),
                            ("answer", Text("Bác bỏ $H_0$ vì $2{,}5>2{,}086$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Abs(-5/2)")), ("expect", Text("Rational(5,2)"))]),
                                Object(&[("expr", Text("Rational(25,10)-Rational(2086,1000)")), ("expect", Text("Rational(207,500)"))]),
                            ])),
                            ("why", Text("So sánh trị tuyệt đối của thống kê với ngưỡng. Hiệu dương nghĩa là thống kê vượt ngưỡng.")),
                            ("stars", Int(2)),
                        ]),
                    ])),
                    ("titleEn", Text("The t-test")),
                    ("figure", Undefined),
                    ("topicId", Text("thong-ke")),
                    ("whyTrue", Text("Khi phương sai tổng thể chưa biết, ta thay bằng phương sai mẫu, nên thống kê dao động rộng hơn. Phân phối $t$ có đuôi dày hơn phân phối chuẩn và tiến về chuẩn khi bậc tự do tăng.")),
                    ("pitfalls", Text("Tra bảng $t$ với bậc tự do sai, hoặc dùng ngưỡng $1{,}96$ của phân phối chuẩn cho mẫu nhỏ. Bậc tự do phải là $n-1$ với kiểm định một mẫu.")),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("f-test")),
                    ("title", Text("Kiểm định F")),
                    ("summary", Text("Kiểm định $F$ so sánh hai phương sai qua tỉ số $F=\\frac{s_1^2}{s_2^2}$, với phương sai lớn hơn đặt ở tử. Bậc tự do là $df_1=n_1-1$ và $df_2=n_2-1$. Trong phân tích phương sai, $F$ so sánh phương sai giữa các nhóm với phương sai trong nhóm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai mẫu có $n_1=10$, $s_1^2=9$ và $n_2=13$, $s_2^2=3$. Kiểm định hai phương sai bằng nhau ở mức $5\\%$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tỉ số $F=\\frac{9}{3}=3$.")),
                                    ("why", Text("Đặt phương sai lớn hơn ở tử để $Fge 1$. Tỉ số càng xa $1$ thì hai phương sai càng khác nhau.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Bậc tự do là $df_1=9$ và $df_2=12$.")),
                                    ("why", Text("Mỗi bậc tự do bằng cỡ mẫu tương ứng trừ một. Cần cả hai để tra bảng $F$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Giá trị tới hạn $F_{0{,}05;\\,9;\\,12}=2{,}80$. Vì $3>2{,}80$ nên bác bỏ $H_0$.")),
                                    ("why", Text("Thống kê vượt ngưỡng tới hạn thì kết luận hai phương sai khác nhau có ý nghĩa.")),
                                ]),
                            ])),
                            ("ket", Text("Hai phương sai khác nhau ở mức ý nghĩa $5\\%$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(9,3)")), ("expect", Text("3"))]),
                                Object(&[("expr", Text("10-1")), ("expect", Text("9"))]),
                                Object(&[("expr", Text("13-1")), ("expect", Text("12"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai mẫu có $s_1^2=16$ và $s_2^2=4$. Tính $F$.")),
                            ("answer", Text("Ta có $F=4$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(16,4)")), ("expect", Text("4"))])])),
                            ("why", Text("Chia phương sai lớn cho phương sai nhỏ. Tỉ số bằng $4$ nghĩa là phương sai thứ nhất gấp bốn lần.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai mẫu cùng cỡ $n=11$. Mỗi bậc tự do bằng bao nhiêu?")),
                            ("answer", Text("Mỗi bậc tự do bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("11-1")), ("expect", Text("10"))])])),
                            ("why", Text("Bậc tự do của mỗi phương sai bằng cỡ mẫu của nó trừ một. Hai mẫu cùng cỡ nên hai bậc tự do bằng nhau.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong phân tích phương sai một yếu tố có $k=3$ nhóm và $n=30$ quan sát. Bậc tự do tử và bậc tự do mẫu bằng bao nhiêu?")),
                            ("answer", Text("Bậc tự do tử bằng $2$ và bậc tự do mẫu bằng $27$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3-1")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("30-3")), ("expect", Text("27"))]),
                            ])),
                            ("why", Text("Tử lấy số nhóm trừ một, mẫu lấy tổng số quan sát trừ số nhóm. Tổng hai bậc tự do bằng $n-1$.")),
                            ("stars", Int(2)),
                        ]),
                    ])),
                    ("titleEn", Text("The F-test")),
                    ("figure", Undefined),
                    ("topicId", Text("thong-ke")),
                    ("whyTrue", Text("Nếu hai tổng thể có cùng phương sai thì tỉ số hai phương sai mẫu xấp xỉ $1$. Phân phối $F$ cho biết tỉ số lớn đến mức nào thì khó giải thích chỉ bằng dao động ngẫu nhiên.")),
                    ("pitfalls", Text("Đặt phương sai nhỏ ở tử rồi so với bảng một phía, hoặc quên rằng $F$ chỉ so sánh phương sai chứ không so sánh trung bình. Muốn so trung bình nhiều nhóm phải dùng phân tích phương sai.")),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Hypothesis testing")),
        ]),
        Object(&[
            ("id", Text("xs-12")),
            ("title", Text("Xác suất")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("co-dieu-kien")),
                    ("title", Text("Xác suất có điều kiện")),
                    ("summary", Text("Nếu $P(B)>0$ thì $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$. Mẫu là xác suất của điều kiện, không phải xác suất của toàn bộ không gian mẫu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Gieo độc lập hai xúc xắc cân đối, phân biệt được. Biết tổng bằng $8$, tính xác suất có một mặt bằng $6$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Các kết quả tổng $8$ là $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$ và $(6;2)$, có $5$ kết quả.")),
                                    ("why", Text("Điều kiện thu không gian mẫu còn năm kết quả đồng khả năng. Không dùng các tổng khác.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hai kết quả có một mặt $6$, nên xác suất có điều kiện bằng $\\frac{2}{5}$.")),
                                    ("why", Text("Tử đếm kết quả vừa thỏa điều kiện vừa thuộc biến cố. Mẫu là số kết quả của điều kiện.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất có điều kiện bằng $\\frac{2}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,5)")), ("expect", Text("2/(2+3)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nếu $P(A\\cap B)=\\frac{1}{4}$ và $P(B)=\\frac{1}{2}$, tính $P(A\\mid B)$.")),
                            ("answer", Text("Xác suất có điều kiện bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,4)/Rational(1,2)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Chia xác suất giao cho xác suất của điều kiện, và mẫu khác $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong các cặp có tổng $8$, xét ba cặp $(3;5)$, $(4;4)$ và $(5;3)$. Kiểm tra tổng của mỗi cặp.")),
                            ("answer", Text("Mỗi kết quả có tổng bằng $8$, và đây là ba kết quả không có mặt $6$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3+5")), ("expect", Text("8"))]),
                                Object(&[("expr", Text("4+4")), ("expect", Text("8"))]),
                                Object(&[("expr", Text("5+3")), ("expect", Text("8"))]),
                            ])),
                            ("why", Text("Ba cặp này thỏa điều kiện tổng bằng $8$ và không chứa mặt $6$. Mỗi tổng được tính riêng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $P(A\\cap B)=\\frac{1}{6}$ và $P(B)=\\frac{1}{3}$, công thức có điều kiện cho kết quả bao nhiêu?")),
                            ("answer", Text("Xác suất có điều kiện bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,6)/Rational(1,3)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Mẫu $P(B)$ khác $0$ nên được chia. Nếu mẫu bằng $0$ thì công thức không dùng được.")),
                        ]),
                    ])),
                    ("titleEn", Text("Conditional probability")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("toan-phan")),
                    ("title", Text("Công thức xác suất toàn phần")),
                    ("summary", Text("Nếu $B$ và $\\overline B$ lập thành một hệ đầy đủ và $P(B)$, $P(\\overline B)$ đều dương, thì $P(A)=P(A\\mid B)P(B)+P(A\\mid\\overline B)P(\\overline B)$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $P(B)=\\frac{1}{3}$, $P(A\\mid B)=\\frac{1}{2}$ và $P(A\\mid\\overline B)=\\frac{1}{4}$. Tính $P(A)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Xác suất của biến cố đối là $1-\\frac{1}{3}=\\frac{2}{3}$.")),
                                    ("why", Text("Hai biến cố $B$ và biến cố đối lập thành hệ đầy đủ. Tổng hai xác suất bằng $1$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Công thức toàn phần cho $\\frac{1}{2}\\cdot\\frac{1}{3}+\\frac{1}{4}\\cdot\\frac{2}{3}=\\frac{1}{3}$.")),
                                    ("why", Text("Cộng hai nhánh. Mỗi nhánh là xác suất có điều kiện nhân với xác suất của nhánh đó.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất toàn phần bằng $\\frac{1}{3}$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("Rational(1,2)*Rational(1,3)+Rational(1,4)*Rational(2,3)")),
                                    ("expect", Text("Rational(1,3)")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nếu $P(B)=\\frac{1}{4}$ thì $P(\\overline B)$ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{3}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1-Rational(1,4)")), ("expect", Text("Rational(3,4)"))])])),
                            ("why", Text("Biến cố đối lấy phần xác suất còn lại để đủ $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\frac{1}{2}\\cdot\\frac{1}{4}+\\frac{1}{2}\\cdot\\frac{3}{4}$.")),
                            ("answer", Text("Tổng bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("Rational(1,2)*Rational(1,4)+Rational(1,2)*Rational(3,4)")),
                                    ("expect", Text("Rational(1,2)")),
                                ]),
                            ])),
                            ("why", Text("Hai nhánh của công thức toàn phần. Xác suất có điều kiện ở đây không đổi giữa hai nhánh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một nhánh $\\frac{2}{5}\\cdot\\frac{1}{2}$ bằng bao nhiêu?")),
                            ("answer", Text("Nhánh bằng $\\frac{1}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,5)*Rational(1,2)")), ("expect", Text("Rational(1,5)"))])])),
                            ("why", Text("Nhân xác suất có điều kiện với xác suất của nhóm. Chưa cộng nhóm kia.")),
                        ]),
                    ])),
                    ("titleEn", Text("The law of total probability")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bayes")),
                    ("title", Text("Công thức Bayes")),
                    ("summary", Text("Nếu $P(A)>0$ và $P(B)>0$ thì $P(B\\mid A)=\\frac{P(A\\mid B)P(B)}{P(A)}$. Tử là một nhánh của công thức toàn phần. Mẫu là xác suất toàn phần của $A$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $P(A\\mid B)=\\frac{1}{2}$, $P(B)=\\frac{1}{3}$ và $P(A)=\\frac{1}{3}$. Tính $P(B\\mid A)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tử bằng $\\frac{1}{2}\\cdot\\frac{1}{3}=\\frac{1}{6}$.")),
                                    ("why", Text("Tử là xác suất giao khi đã có công thức nhân của xác suất có điều kiện.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chia cho $P(A)=\\frac{1}{3}$ được $\\frac{1}{2}$.")),
                                    ("why", Text("Mẫu khác $0$. Kết quả là xác suất của $B$ khi đã biết $A$ xảy ra.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất $P(B\\mid A)$ bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("(Rational(1,2)*Rational(1,3))/Rational(1,3)")), ("expect", Text("Rational(1,2)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nếu tử Bayes bằng $\\frac{1}{6}$ và $P(A)=\\frac{1}{3}$, kết quả bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,6)/Rational(1,3)")), ("expect", Text("Rational(1,2)"))])])),
                            ("why", Text("Chia tử cho xác suất toàn phần của $A$. Mẫu khác $0$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $P(A\\mid B)P(B)$ khi hai thừa số đều bằng $\\frac{1}{2}$.")),
                            ("answer", Text("Tích bằng $\\frac{1}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*Rational(1,2)")), ("expect", Text("Rational(1,4)"))])])),
                            ("why", Text("Tích này là tử của công thức Bayes trước khi chia cho $P(A)$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $P(A\\mid B)=P(A)$, $P(B)>0$ và xác suất của A cũng dương, công thức Bayes cho $P(B\\mid A)$ bằng bao nhiêu?")),
                            ("answer", Text("Kết quả bằng $P(B)$.")),
                            ("checks", List(&[Object(&[("expr", Text("(Rational(1,5)*Rational(2,5))/Rational(1,5)")), ("expect", Text("Rational(2,5)"))])])),
                            ("why", Text("Khi cả hai biến cố đều có xác suất dương và biết B không làm thay đổi xác suất của A, công thức Bayes cho kết quả $P(B)$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Bayes' formula")),
                    ("figure", Undefined),
                    ("topicId", Text("probability")),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-12")),
                    ("title", Text("Một từ khóa có đủ để kết luận?")),
                    ("titleEn", Text("Is one keyword enough?")),
                    ("summary", Text("Bộ lọc thư dùng xác suất có điều kiện. Khi biết thư có từ khóa, ta chỉ xét những thư chứa từ đó, kể cả thư thường.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Đặt tỉ lệ thư rác ở 20% rồi so với ví dụ. Giảm xuống 1% và giải thích sự thay đổi.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có 20 thư rác và 80 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Có 16 thư rác và 8 thư thường chứa từ khóa. Trong 24 thư này, 16/24 là thư rác.")),
                                    ("why", Text("Đếm số thư có từ khóa riêng trong mỗi nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $100\\cdot 8\\cdot 20:(8\\cdot 20+80)=\\frac{200}{3}$.")),
                                    ("why", Text("Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 200/3 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*8*20/(8*20+80)")),
                                    ("expect", Text("200/3")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Có 10 thư rác và 80 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 50 %.")),
                            ("why", Text("Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được $100\\cdot 8\\cdot 10:(8\\cdot 10+80)=50$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*8*10/(8*10+80)")),
                                    ("expect", Text("50")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Đếm số thư có từ khóa riêng trong mỗi nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 15 thư rác và 40 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 75 %.")),
                            ("why", Text("Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được $100\\cdot 8\\cdot 15:(8\\cdot 15+40)=75$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*8*15/(8*15+40)")),
                                    ("expect", Text("75")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Đếm số thư có từ khóa riêng trong mỗi nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(75)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 5 thư rác và 160 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 20 %.")),
                            ("why", Text("Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được $100\\cdot 8\\cdot 5:(8\\cdot 5+160)=20$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*8*5/(8*5+160)")),
                                    ("expect", Text("20")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Đếm số thư có từ khóa riêng trong mỗi nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(20)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Probability")),
        ]),
    ])),
]);
