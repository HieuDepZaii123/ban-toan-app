use super::{Node, Node::*};

pub(super) static LOP12: Node = Object(&[
    ("grade", Int(12)),
    ("band", Text(r####"thpt"####)),
    ("title", Text(r####"Khảo sát hàm số, tích phân, tọa độ không gian, thống kê và xác suất."####)),
    ("titleEn", Text(r####"Studying functions, integrals, coordinates in space, statistics and probability."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"khao-sat"####)),
            ("title", Text(r####"Khảo sát hàm số"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"cuc-tri"####)),
                    ("title", Text(r####"Tính đơn điệu và cực trị"####)),
                    ("summary", Text(r####"Nếu $f$ khả vi tại một điểm cực trị nằm trong khoảng xét thì $f'(x)=0$ tại đó. Đây là điều kiện cần. Nếu hàm khả vi trong lân cận và $f'$ đổi dấu khi qua điểm này thì có cực trị. Nếu $f'$ cùng dương hoặc cùng âm ở hai phía thì không có cực trị tại đó."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét $f(x)=-x^2+4x$. Tìm điểm cực trị và loại điểm dừng của $g(x)=x^3$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ta có $f'(x)=-2x+4=0$ khi $x=2$. Đây là điều kiện cần."####)),
                                    ("why", Text(r####"Hàm đa thức có đạo hàm mọi nơi. Điểm cực trị, nếu có, phải làm đạo hàm bằng $0$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $f'(1)$ bằng $2>0$ và $f'(3)$ bằng $-2<0$. Vì $f'$ là hàm bậc nhất có nghiệm 2 nên đạo hàm đổi từ dương sang âm tại đó. Hàm số đạt cực đại tại $x=2$."####)),
                                    ("why", Text(r####"Đổi dấu của đạo hàm là điều kiện đủ. Với $g(x)=x^3$, $g'(0)=0$ nhưng $g'$ không đổi dấu, nên $x=0$ không phải cực trị."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hàm $f$ đạt cực đại tại $x=2$. Điểm $x=0$ của $g(x)=x^3$ không phải cực trị."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(diff(-x**2+4*x, x), x)[0]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(x**3, x).subs(x,0)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(x**3, x).subs(x,1)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x^3-3x$ bằng $0$ tại những điểm nào?"####)),
                            ("answer", Text(r####"Tại $x=-1$ và $x=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(diff(x**3-3*x, x), x)[0]"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(diff(x**3-3*x, x), x)[1]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điều kiện cần của cực trị là đạo hàm bằng $0$. Còn phải xét đổi dấu trước khi gọi tên cực trị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với $f(x)=-x^2+4x$, dấu của $f'(1)$ và $f'(3)$ cho biết điều gì?"####)),
                            ("answer", Text(r####"Đạo hàm $f'(1)$ dương và $f'(3)$ âm, nên $x=2$ là điểm cực đại."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(-x**2+4*x, x).subs(x,1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(-x**2+4*x, x).subs(x,3)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm đổi từ dương sang âm. Đó là điều kiện đủ của cực đại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $f(1)$ với $f(x)=-x^2+4x$."####)),
                            ("answer", Text(r####"Giá trị bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(1**2)+4*1"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay hoành độ vào hàm. Đây là một giá trị của hàm, chưa phải tung độ cực đại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hàm số $y=x^3-3x^2$ đạt cực tiểu tại $x$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hàm số đạt cực tiểu tại $x=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(3*x**2-6*x, x))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm $3x^2-6x=0$ cho $x=0$ hoặc $x=2$, và đạo hàm đổi dấu từ âm sang dương tại $x=2$ nên đó là điểm cực tiểu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải tìm cực trị của $y=x^3-3x^2$: bước 1, $y'=3x^2-6x$; bước 2, $y'=0$ cho $x=0$ hoặc $x=2$; bước 3, $y'$ đổi dấu từ âm sang dương tại $x=0$ nên $x=0$ là điểm cực tiểu. Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Bước 3 sai: $x=0$ là điểm cực đại."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x**2, x).subs(x, -1)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x**2, x).subs(x, 1)"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Với $y'=3x(x-2)$ ta có $y'(-1)=9>0$ và $y'(1)=-3<0$, nên $y'$ đổi dấu từ dương sang âm tại $x=0$. Đổi dấu từ dương sang âm cho cực đại, và $x=2$ mới là cực tiểu."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Bước 2 sai: phương trình $y'=0$ có nghiệm $x=1$ và $x=2$."####),
                                    Text(r####"Bước 3 sai: $x=0$ là điểm cực đại."####),
                                    Text(r####"Cả ba bước đều đúng, vì $y'=0$ tại $x=0$ nên $x=0$ là cực tiểu."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Monotonicity and extrema"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"survey"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"gtln"####)),
                    ("title", Text(r####"Giá trị lớn nhất và giá trị nhỏ nhất trên một đoạn"####)),
                    ("summary", Text(r####"Hàm liên tục trên đoạn $[a;b]$ đạt giá trị lớn nhất và nhỏ nhất. Hãy so sánh giá trị ở hai đầu mút và tại các điểm bên trong mà đạo hàm bằng $0$ hoặc không tồn tại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm giá trị lớn nhất và giá trị nhỏ nhất của $f(x)=-x^2+4x$ trên $[0;3]$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Điểm dừng $x=2$ nằm trong $[0;3]$."####)),
                                    ("why", Text(r####"Điều kiện cần $f'(x)=0$ cho $x=2$. Điểm này thuộc đoạn nên được đưa vào bảng so sánh."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ba giá trị là $f(0)=0$, $f(2)=4$ và $f(3)=3$."####)),
                                    ("why", Text(r####"Giá trị lớn nhất trên đoạn là $4$, giá trị nhỏ nhất là $0$. Hai đầu mút không được bỏ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Giá trị lớn nhất bằng $4$ và giá trị nhỏ nhất bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(2**2)+4*2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"-(3**2)+4*3"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"-(0**2)+4*0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trên $[0;3]$, $f(x)=-x^2+4x$ đạt giá trị nhỏ nhất tại đầu mút nào?"####)),
                            ("answer", Text(r####"Tại $x=0$, giá trị bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(0**2)+0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đã so với điểm dừng và đầu mút còn lại. Số $0$ là số nhỏ nhất trong ba giá trị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Điểm dừng của $f(x)=-x^2+4x$ có thuộc $[0;3]$ không?"####)),
                            ("answer", Text(r####"Có, vì $x=2$ nằm giữa $0$ và $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(diff(-x**2+4*x, x), x)[0]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm dừng nằm trong đoạn thì phải được so sánh cùng hai đầu mút."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $f(3)-f(0)$ với $f(x)=-x^2+4x$."####)),
                            ("answer", Text(r####"Hiệu bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-(3**2)+4*3)-0"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu hai đầu mút cho thấy giá trị tại $3$ lớn hơn giá trị tại $0$, nhưng cả hai đều nhỏ hơn giá trị tại điểm dừng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm $m$ để giá trị nhỏ nhất của $f(x)=x^2-2x+m$ trên đoạn $[0;\ 3]$ bằng $2$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $m=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(1**2-2*1+x-2, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm dừng $x=1$ thuộc đoạn nên giá trị nhỏ nhất là $f(1)=m-1$, nhỏ hơn $f(0)=m$ và $f(3)=m+3$. Từ $m-1=2$ suy ra $m=3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải tìm giá trị lớn nhất của $f(x)=x^3-3x$ trên $[0;\ 2]$: $f'(x)=3x^2-3=0$ cho $x=1$ (loại $x=-1$), $f(1)=-2$, nên giá trị lớn nhất bằng $-2$. Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai vì chưa xét hai đầu mút; giá trị lớn nhất là $f(2)=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(x**3-3*x).subs(x, 2)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Max((x**3-3*x).subs(x, 0), (x**3-3*x).subs(x, 1), (x**3-3*x).subs(x, 2))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Trên đoạn kín phải so sánh giá trị tại điểm dừng với giá trị tại hai đầu mút: $f(0)=0$, $f(1)=-2$ và $f(2)=2$. Giá trị lớn nhất là $2$, còn $-2$ là giá trị nhỏ nhất."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Sai vì phải xét cả điểm dừng $x=-1$, dù điểm này nằm ngoài đoạn."####),
                                    Text(r####"Đúng, vì điểm dừng trong đoạn luôn cho giá trị lớn nhất."####),
                                    Text(r####"Sai vì chưa xét hai đầu mút; giá trị lớn nhất là $f(2)=2$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Maximum and minimum values on a closed interval"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"survey"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tiem-can"####)),
                    ("title", Text(r####"Tiệm cận"####)),
                    ("summary", Text(r####"Đường $y=y_0$ là tiệm cận ngang khi giới hạn tại vô cực bằng $y_0$. Đường $x=x_0$ là tiệm cận đứng khi một giới hạn một bên tại $x_0$ là vô cực. Mỗi phía được viết thành một giới hạn một bên riêng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét $y=\frac{2x^2+1}{x^2-1}$. Tìm tiệm cận ngang và các tiệm cận đứng."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Giới hạn khi $x$ ra dương vô cực bằng $2$, nên $y=2$ là tiệm cận ngang."####)),
                                    ("why", Text(r####"Bậc tử và bậc mẫu bằng nhau. Tỉ số hai hệ số cao nhất là $2$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Khi $x\to 1^+$, tử tiến tới $3$ và mẫu $x^2-1=(x-1)(x+1)$ tiến tới $0$ vì $x-1\to 0^+$ còn $x+1\to 2>0$. Vậy $\lim_{x\to 1^+}\frac{2x^2+1}{x^2-1}=+\infty$. Khi $x\to 1^-$, mẫu tiến tới $0^-$, nên giới hạn bên trái bằng $-\infty$."####)),
                                    ("why", Text(r####"Nếu tử tiến tới một số hữu hạn lớn hơn $0$ và mẫu tiến tới $0$ từ một phía, thương tiến tới vô cực cùng dấu với mẫu."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Khi $x\to -1^-$, nhân tử $x+1\to 0^-$ và $x-1\to -2$, mẫu tiến tới $0^+$, tử tiến tới $3$, nên giới hạn bên trái bằng $+\infty$. Khi $x\to -1^+$, mẫu tiến tới $0^-$, nên giới hạn bên phải bằng $-\infty$."####)),
                                    ("why", Text(r####"Cả bốn giới hạn một bên đều vô cực. Vậy $x=1$ và $x=-1$ đều là tiệm cận đứng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đường $y=2$ là tiệm cận ngang. Hai tiệm cận đứng là $x=-1$ và $x=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(2*x**2+1, x, 1)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='-'))"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='+'))"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tiệm cận ngang của $y=\frac{3x+1}{x}$ khi $x$ ra dương vô cực là đường nào?"####)),
                            ("answer", Text(r####"Tiệm cận ngang là $y=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((3*x+1)/x, x, oo)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tách thành $3+\frac{1}{x}$. Phần phân số tiến tới $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giới hạn bên phải của $\frac{2x^2+1}{x^2-1}$ tại $1$ bằng $+\infty$ hay $-\infty$?"####)),
                            ("answer", Text(r####"Giới hạn bên phải bằng $+\infty$, vì tử tiến tới $3$ và mẫu tiến tới $0^+$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Dấu dương của giới hạn một bên này là dấu của $+\infty$. Mẫu $(x-1)(x+1)$ mang dấu của $x-1$ khi $x$ gần $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giới hạn bên trái của cùng hàm tại $-1$ bằng bao nhiêu, và hai tiệm cận đứng là gì?"####)),
                            ("answer", Text(r####"Giới hạn bên trái bằng $+\infty$. Hai tiệm cận đứng là $x=-1$ và $x=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phía bên trái của $-1$, mẫu tiến tới $0^+$. Cả $x=-1$ và $x=1$ đều có giới hạn một bên vô cực."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đồ thị $y=\frac{2x+1}{x-3}$ có tiệm cận đứng $x=a$. Tìm $a$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $a=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(x-3, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu bằng $0$ tại $x=3$ còn tử bằng $7$ khác $0$ ở đó, nên $x=3$ là tiệm cận đứng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải tìm tiệm cận đứng của $y=\frac{x^2-4}{x^2-3x+2}$: mẫu bằng $0$ tại $x=1$ và $x=2$ nên đồ thị có hai tiệm cận đứng $x=1$ và $x=2$. Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai vì tại $x=2$ giới hạn bằng $4$; chỉ có tiệm cận đứng $x=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x**2-4)/(x**2-3*x+2), x, 2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"limit((x**2-4)/(x**2-3*x+2), x, 1, '+')"####)),
                                    ("expect", Text(r####"oo"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Rút gọn: $y=\frac{(x-2)(x+2)}{(x-1)(x-2)}=\frac{x+2}{x-1}$ với $x\ne2$. Khi $x\to2$ thì $y\to4$ nên $x=2$ không phải tiệm cận đứng, còn khi $x\to1^+$ thì $y\to+\infty$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Sai vì phải có thêm tiệm cận đứng $x=-2$, là nghiệm của tử số."####),
                                    Text(r####"Đúng, vì mọi nghiệm của mẫu số đều cho một tiệm cận đứng."####),
                                    Text(r####"Sai vì tại $x=2$ giới hạn bằng $4$; chỉ có tiệm cận đứng $x=1$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Asymptotes"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"survey"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bbt"####)),
                    ("title", Text(r####"Bảng biến thiên và đồ thị"####)),
                    ("summary", Text(r####"Bảng biến thiên ghi các điểm làm đạo hàm bằng $0$, dấu của đạo hàm trên mỗi khoảng, chiều biến thiên và các giá trị đặc biệt. Đồ thị đi lên trên khoảng đạo hàm dương và đi xuống trên khoảng đạo hàm âm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với $f(x)=x^3-3x$, lập các mốc của bảng biến thiên."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm $f'(x)=3x^2-3$ bằng $0$ tại $x=-1$ và $x=1$."####)),
                                    ("why", Text(r####"Hai nghiệm này chia trục hoành thành ba khoảng. Đây là các cột mốc của bảng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trên $(-\infty;-1)$ và $(1;+\infty)$ đạo hàm dương, trên $(-1;1)$ đạo hàm âm."####)),
                                    ("why", Text(r####"Dấu của $3(x+1)(x-1)$ đổi tại mỗi nghiệm đơn. Đồ thị đi lên, rồi xuống, rồi lại đi lên."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hàm đồng biến trên $(-\infty;-1]$ và trên $[1;+\infty)$, nghịch biến trên $[-1;1]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(diff(x**3-3*x, x), x)[0]"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(diff(x**3-3*x, x), x)[1]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $f(-1)$ và $f(1)$ với $f(x)=x^3-3x$."####)),
                            ("answer", Text(r####"Giá trị là $2$ và $-2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-1)**3-3*(-1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1**3-3*1"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai giá trị này là tung độ các điểm cực trị, ghi vào hàng giá trị của bảng biến thiên."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x^3-3x$ tại $x=0$ âm hay dương?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $-3$, nên âm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x, x).subs(x,0)"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm $0$ nằm giữa hai nghiệm của đạo hàm. Dấu âm xác nhận chiều đi xuống trên khoảng giữa."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x^3-3x$ tại $x=2$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $9$, nên đồ thị đang đi lên."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x, x).subs(x,2)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm $2$ nằm bên phải $1$. Dấu dương khớp khoảng đồng biến bên phải."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho hàm số $y=-x^3+3x$. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b sai, ý c đúng, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-(-1)**3+3*(-1)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(-3*x**2+3, x)[1]"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $y'=-3x^2+3$ dương trên $(-1;\ 1)$ và âm ở hai phía ngoài, nên $x=-1$ là cực tiểu với $y(-1)=-2$, còn $x=1$ mới là cực đại."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Hàm số đồng biến trên khoảng $(-1;\ 1)$."####),
                                    Text(r####"Hàm số đồng biến trên khoảng $(1;\ +\infty)$."####),
                                    Text(r####"Giá trị cực tiểu của hàm số bằng $-2$."####),
                                    Text(r####"Hàm số đạt cực đại tại $x=-1$."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(false),
                                    Bool(true),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải đọc bảng biến thiên của $y=-x^3+3x$: "Vì $a=-1<0$ nên đồ thị đi lên rồi đi xuống, do đó $x=-1$ là điểm cực đại với $y(-1)=2$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Điểm cực tiểu $(-1;\ -2)$ và điểm cực đại $(1;\ 2)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(-x**3+3*x).subs(x, -1)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(-x**3+3*x, x).subs(x, 0)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $y'=-3x^2+3$ dương trên $(-1;\ 1)$ và âm bên ngoài, nên hàm số giảm, tăng rồi giảm. Do đó $x=-1$ là cực tiểu với $y(-1)=-2$ và $x=1$ là cực đại với $y(1)=2$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Điểm cực đại $(-1;\ 2)$ và điểm cực tiểu $(1;\ -2)$, như lời giải nêu."####),
                                    Text(r####"Điểm cực tiểu $(-1;\ -2)$ và điểm cực đại $(1;\ 2)$."####),
                                    Text(r####"Điểm cực đại $(-1;\ -2)$ và điểm cực tiểu $(1;\ 2)$, như lời giải nêu."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Variation tables and graphs"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"survey"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Studying functions and their graphs"####)),
        ]),
        Object(&[
            ("id", Text(r####"tich-phan"####)),
            ("title", Text(r####"Nguyên hàm và tích phân"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"nguyen-ham"####)),
                    ("title", Text(r####"Nguyên hàm"####)),
                    ("summary", Text(r####"Hàm $F$ là một nguyên hàm của $f$ trên một khoảng khi $F'(x)=f(x)$ tại mọi điểm của khoảng. Nếu $F$ là một nguyên hàm thì $F+C$ cũng là nguyên hàm, với $C$ là hằng số."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Chứng minh $F(x)=x^2$ là một nguyên hàm của $f(x)=2x$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm của $x^2$ bằng $2x$."####)),
                                    ("why", Text(r####"Công thức đạo hàm lũy thừa. Kết quả trùng hàm đã cho."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy $x^2$ là một nguyên hàm của $2x$, và $x^2+C$ cũng là nguyên hàm."####)),
                                    ("why", Text(r####"Đạo hàm của hằng số bằng $0$, nên cộng một hằng số không đổi đạo hàm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Một nguyên hàm của $2x$ là $x^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**2, x)-2*x"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $\frac{x^3}{3}$ có bằng $x^2$ không?"####)),
                            ("answer", Text(r####"Có, nên $\frac{x^3}{3}$ là một nguyên hàm của $x^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3/3, x)-x**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm trả lại đúng hàm ban đầu là điều kiện đủ để khẳng định nguyên hàm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x^2+7$ có trùng đạo hàm của $x^2$ không?"####)),
                            ("answer", Text(r####"Có, cả hai đạo hàm đều bằng $2x$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**2+7, x)-diff(x**2, x)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hằng số có đạo hàm bằng $0$. Hai nguyên hàm của cùng một hàm hơn kém một hằng số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một nguyên hàm của $3x^2$ là $x^3$. Đạo hàm của $x^3$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $3x^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3, x)"####)),
                                    ("expect", Text(r####"3*x**2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Kiểm tra nguyên hàm bằng cách đạo hàm trở lại."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Antiderivatives"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"integral"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tich-phan-bai"####)),
                    ("title", Text(r####"Tích phân"####)),
                    ("summary", Text(r####"Nếu $F$ là một nguyên hàm của $f$ thì $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$. Cận dưới và cận trên không được đảo nếu chưa đổi dấu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính tích phân từ $0$ đến $1$ của $3x^2\,\mathrm{d}x$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Một nguyên hàm của $3x^2$ là $x^3$."####)),
                                    ("why", Text(r####"Đạo hàm của $x^3$ bằng $3x^2$, nên nguyên hàm này dùng được."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hiệu hai cận bằng $1^3-0^3=1$."####)),
                                    ("why", Text(r####"Công thức Newton–Leibniz. Cận dưới đóng góp $0$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tích phân bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(3*x**2, (x,0,1))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\int_0^2 x\,\mathrm{d}x$."####)),
                            ("answer", Text(r####"Tích phân bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(x, (x,0,2))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nguyên hàm $\frac{x^2}{2}$ tại $2$ trừ giá trị tại $0$ bằng $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\int_0^1 1\,\mathrm{d}x$."####)),
                            ("answer", Text(r####"Tích phân bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(1, (x,0,1))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nguyên hàm của hằng số $1$ là $x$. Hiệu hai cận bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\int_1^3 2x\,\mathrm{d}x$."####)),
                            ("answer", Text(r####"Tích phân bằng $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(2*x, (x,1,3))"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nguyên hàm $x^2$ tại $3$ trừ tại $1$ bằng $9-1$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Definite integrals"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"integral"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"dien-tich"####)),
                    ("title", Text(r####"Ứng dụng tích phân: diện tích"####)),
                    ("summary", Text(r####"Nếu $f(x)\ge 0$ trên $[a;b]$ thì diện tích hình phẳng giới hạn bởi đồ thị, trục hoành và hai đường $x=a$, $x=b$ bằng $\int_a^b f(x)\,\mathrm{d}x$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính diện tích hình phẳng giới hạn bởi $y=x$, trục hoành và hai đường $x=0$, $x=2$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Trên $[0;2]$, hàm $y=x$ không âm."####)),
                                    ("why", Text(r####"Điều kiện để tích phân chính là diện tích, không phải diện tích đại số âm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích bằng $\int_0^2 x\,\mathrm{d}x=2$."####)),
                                    ("why", Text(r####"Đây cũng là diện tích tam giác đáy $2$ và cao $2$, bằng một nửa tích hai cạnh."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Diện tích bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(x, (x,0,2))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Diện tích dưới $y=1$ từ $0$ đến $3$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(1, (x,0,3))"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình là hình chữ nhật cao $1$ và rộng $3$. Tích phân cho cùng kết quả."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Diện tích dưới $y=2x$ từ $0$ đến $1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(2*x, (x,0,1))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm không âm trên đoạn. Nguyên hàm $x^2$ cho hiệu $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Diện tích dưới $y=3x^2$ từ $0$ đến $1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(3*x**2, (x,0,1))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm không âm trên đoạn. Tích phân vừa tính ở bài tích phân."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Applications of integrals: area"####)),
                    ("figure", Text(r####"integral-area"####)),
                    ("topicId", Text(r####"integral"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"the-tich-tp"####)),
                    ("title", Text(r####"Ứng dụng tích phân: thể tích"####)),
                    ("summary", Text(r####"Khi quay miền $0\le y\le f(x)$, $a\le x\le b$ quanh trục hoành, thể tích khối tròn xoay là $\pi\int_a^b \bigl(f(x)\bigr)^2\,\mathrm{d}x$ nếu $f$ liên tục và không âm trên đoạn đang xét."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình $0\le y\le x$ trên $[0;1]$ quay quanh trục hoành. Tính thể tích khối tròn xoay."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bình phương bán kính lát cắt là $x^2$."####)),
                                    ("why", Text(r####"Hàm biên là $y=x$, không âm trên đoạn. Công thức dùng bình phương hàm này."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $\pi\int_0^1 x^2\,\mathrm{d}x=\frac{\pi}{3}$."####)),
                                    ("why", Text(r####"Nguyên hàm của $x^2$ là $\frac{x^3}{3}$. Hiệu hai cận bằng $\frac{1}{3}$, rồi nhân với $\pi$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thể tích bằng $\frac{\pi}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*integrate(x**2, (x,0,1))"####)),
                                    ("expect", Text(r####"pi/3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\pi\int_0^1 1\,\mathrm{d}x$."####)),
                            ("answer", Text(r####"Thể tích bằng $\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*integrate(1, (x,0,1))"####)),
                                    ("expect", Text(r####"pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đây là hình trụ bán kính $1$ và chiều cao $1$. Tích phân xác nhận công thức trụ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\int_0^1 x^2\,\mathrm{d}x$ trước khi nhân $\pi$."####)),
                            ("answer", Text(r####"Tích phân bằng $\frac{1}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"integrate(x**2, (x,0,1))"####)),
                                    ("expect", Text(r####"Rational(1,3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân với $\pi$ sau khi đã có phần tích phân. Thứ tự này tránh nhầm hệ số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu hàm biên bằng $2$ trên $[0;1]$, thể tích khối tròn xoay bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $4\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"pi*integrate(4, (x,0,1))"####)),
                                    ("expect", Text(r####"4*pi"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bình phương bán kính là $4$. Tích phân của hằng số $4$ trên đoạn dài $1$ bằng $4$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Applications of integrals: volume"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"integral"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Antiderivatives and integrals"####)),
        ]),
        Object(&[
            ("id", Text(r####"oxyz"####)),
            ("title", Text(r####"Phương pháp tọa độ trong không gian"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"vecto-kg"####)),
                    ("title", Text(r####"Vectơ trong không gian"####)),
                    ("summary", Text(r####"Vectơ $\vec u=(x;y;z)$ có độ dài $\sqrt{x^2+y^2+z^2}$. Tổng và hiệu tính theo từng tọa độ. Tích vô hướng là $x_1x_2+y_1y_2+z_1z_2$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính độ dài vectơ $(1;2;2)$ và tích vô hướng của nó với $(2;-1;0)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Độ dài bằng $\sqrt{1+4+4}=3$ (đơn vị đo dài)."####)),
                                    ("why", Text(r####"Công thức độ dài trong không gian cộng đủ ba bình phương. Căn lấy giá trị không âm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích vô hướng bằng $1\cdot 2+2\cdot(-1)+2\cdot 0=0$."####)),
                                    ("why", Text(r####"Ba cặp tọa độ đều được nhân. Tích bằng $0$ nên hai vectơ vuông góc."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Độ dài bằng $3$ (đơn vị đo dài) và tích vô hướng bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(1**2+2**2+2**2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1*2+2*(-1)+2*0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Độ dài vectơ $(2;3;6)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Độ dài bằng $7$ (đơn vị đo dài)."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(2**2+3**2+6**2)"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng ba bình phương $4+9+36$ được $49$, căn không âm bằng $7$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $(1;0;2)+(3;4;-1)$."####)),
                            ("answer", Text(r####"Tổng bằng $(4;4;1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+3"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng từng tọa độ trong không gian, đủ cả cao độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tích vô hướng của $(1;1;1)$ và $(1;-1;0)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tích vô hướng bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1*1+1*(-1)+1*0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích bằng $0$ là điều kiện cần và đủ của hai vectơ vuông góc, khi dùng định nghĩa này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $A(1;\ 2;\ 0)$, $B(3;\ 1;\ 2)$ và $C(4;\ 4;\ 1)$. Tìm tọa độ điểm $D$ để $ABCD$ là hình bình hành."####)),
                            ("answer", Text(r####"Điểm $D(2;\ 5;\ -1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+4-3"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2+4-1"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"0+1-2"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình bình hành $ABCD$ có $\overrightarrow{AB}=\overrightarrow{DC}$ nên $D=A+C-B=(1+4-3;\ 2+4-1;\ 0+1-2)=(2;\ 5;\ -1)$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $\vec a=(1;\ 2;\ 2)$ và $\vec b=(2;\ 1;\ -2)$. Một lời giải viết: "$\vec a\cdot\vec b=1\cdot2+2\cdot1+2\cdot2=8$ nên hai vectơ không vuông góc". Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai ở dấu thành phần thứ ba: tích vô hướng bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Matrix([1,2,2]).dot(Matrix([2,1,-2]))"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2*(-2)"####)),
                                    ("expect", Text(r####"-4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thành phần thứ ba của $\vec b$ là $-2$ nên $2\cdot(-2)=-4$. Do đó $\vec a\cdot\vec b=2+2-4=0$ và hai vectơ vuông góc."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Đúng, vì $\vec a\cdot\vec b=8\ne0$ nên hai vectơ không vuông góc."####),
                                    Text(r####"Sai vì tích vô hướng của hai vectơ là một vectơ $(2;\ 2;\ -4)$."####),
                                    Text(r####"Sai ở dấu thành phần thứ ba: tích vô hướng bằng $0$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Vectors in space"####)),
                    ("figure", Text(r####"prism"####)),
                    ("topicId", Text(r####"analytic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"mat-phang"####)),
                    ("title", Text(r####"Phương trình mặt phẳng"####)),
                    ("summary", Text(r####"Mặt phẳng qua $M_0(x_0;y_0;z_0)$ và có pháp tuyến $\vec n=(a;b;c)$ khác vectơ không có phương trình $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Viết mặt phẳng qua $(1;0;0)$ và có pháp tuyến $(1;1;1)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phương trình là $1(x-1)+1(y-0)+1(z-0)=0$."####)),
                                    ("why", Text(r####"Mỗi tọa độ pháp tuyến nhân với hiệu tọa độ so với điểm đã cho."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Rút gọn được $x+y+z-1=0$."####)),
                                    ("why", Text(r####"Khai triển và chuyển số hạng sang một vế. Pháp tuyến vẫn là $(1;1;1)$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phương trình là $x+y+z-1=0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+0+0-1"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điểm $(1;2;-2)$ có thuộc mặt phẳng $x+y+z-1=0$ không?"####)),
                            ("answer", Text(r####"Có, vì biểu thức bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+2+(-2)-1"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm thuộc mặt phẳng khi và chỉ khi thỏa phương trình."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nêu tọa độ một vectơ pháp tuyến của mặt phẳng $2x-y+z+1=0$. Vectơ $(1;2;0)$ có vuông góc với pháp tuyến đó và do đó có phương song song với mặt phẳng không?"####)),
                            ("answer", Text(r####"Một pháp tuyến là $(2;-1;1)$, và vectơ $(1;2;0)$ vuông góc với pháp tuyến này."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1+(-1)*2+1*0"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba hệ số của $x, y, z$ là một pháp tuyến. Tích vô hướng bằng $0$ xác nhận một hướng nằm trong mặt phẳng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mặt phẳng $z=0$ có một pháp tuyến nào?"####)),
                            ("answer", Text(r####"Một pháp tuyến là $(0;0;1)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0*1+0*1+1*1"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mặt phẳng tọa độ ngang nhận trục cao làm một pháp tuyến."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Viết phương trình mặt phẳng trung trực của đoạn thẳng $AB$ với $A(0;\ 1;\ -1)$ và $B(2;\ -1;\ 1)$."####)),
                            ("answer", Text(r####"Phương trình là $x-y+z-1=0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(2**2+(-2)**2+2**2)"####)),
                                    ("expect", Text(r####"2*sqrt(3)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"-(1*Rational(0+2,2)-1*Rational(1+(-1),2)+1*Rational(-1+1,2))"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mặt phẳng đi qua trung điểm $M(1;\ 0;\ 0)$ và nhận $\overrightarrow{AB}=(2;\ -2;\ 2)$ làm pháp tuyến. Chọn pháp tuyến $(1;\ -1;\ 1)$ thì phương trình có dạng $x-y+z+d=0$ với $d=-1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải viết phương trình mặt phẳng đi qua $A(1;\ 2;\ 3)$ với vectơ pháp tuyến $(2;\ -1;\ 1)$: "$2x-y+z+D=0$, thế $A$ vào được $2-2+3+D=0$ nên $D=3$, mặt phẳng là $2x-y+z+3=0$". Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai ở dấu: $3+D=0$ cho $D=-3$, vậy $2x-y+z-3=0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2*x-y+z-3).subs({x:1, y:2, z:3})"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(2*x-y+z+3).subs({x:1, y:2, z:3})"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ $3+D=0$ ta có $D=-3$. Mặt phẳng là $2x-y+z-3=0$, và thế $A(1;\ 2;\ 3)$ vào cho $2-2+3-3=0$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Sai ở dấu: $3+D=0$ cho $D=-3$, vậy $2x-y+z-3=0$."####),
                                    Text(r####"Đúng, mặt phẳng cần tìm là $2x-y+z+3=0$ như lời giải nêu."####),
                                    Text(r####"Sai vì $D=-(2+1+3)=-6$ nên mặt phẳng là $2x-y+z-6=0$."####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Equations of a plane"####)),
                    ("figure", Text(r####"cube"####)),
                    ("topicId", Text(r####"analytic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"duong-cau"####)),
                    ("title", Text(r####"Đường thẳng và mặt cầu"####)),
                    ("summary", Text(r####"Đường thẳng qua $M_0$ với vectơ chỉ phương $\vec u\neq\vec 0$ có phương trình tham số theo $t$. Mặt cầu tâm $I$ bán kính $R>0$ gồm các điểm cách $I$ đúng $R$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường thẳng qua $(1;2;3)$ với chỉ phương $(1;0;0)$. Điểm ứng với $t=2$ là điểm nào? Mặt cầu tâm gốc bán kính $3$ có phương trình nào?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Điểm trên đường là $(1+2;2;3)=(3;2;3)$."####)),
                                    ("why", Text(r####"Cộng tham số nhân chỉ phương vào điểm mốc. Chỉ tung và cao độ không đổi vì hai tọa độ chỉ phương bằng $0$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Mặt cầu là $x^2+y^2+z^2=9$."####)),
                                    ("why", Text(r####"Tâm tại gốc nên không có số hạng bậc một. Vế phải là bình phương bán kính."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Điểm ứng với $t=2$ là $(3;2;3)$. Mặt cầu là $x^2+y^2+z^2=9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1+2"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3**2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Điểm $(1;2;2)$ có thuộc mặt cầu $x^2+y^2+z^2=9$ không?"####)),
                            ("answer", Text(r####"Có, vì tổng bình phương bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1**2+2**2+2**2"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm thuộc mặt cầu khi khoảng cách tới tâm bằng bán kính."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Bán kính của mặt cầu $x^2+y^2+z^2=9$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bán kính bằng $3$ (đơn vị đo dài)."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(9)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Căn không âm của vế phải là bán kính khi tâm ở gốc."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường qua $(0;0;0)$ với chỉ phương $(0;1;0)$, tại $t=4$, có tung độ bao nhiêu?"####)),
                            ("answer", Text(r####"Tung độ bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0+4*1"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chỉ tung độ của chỉ phương khác $0$, nên tham số cộng vào đúng tung độ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường thẳng $d:\ x=t,\ y=t,\ z=t$ cắt mặt cầu $x^2+y^2+z^2=12$ tại hai điểm. Tính khoảng cách giữa hai giao điểm."####)),
                            ("answer", Text(r####"Khoảng cách bằng $4\sqrt3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*sqrt(Rational(12,3))*sqrt(3)"####)),
                                    ("expect", Text(r####"4*sqrt(3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay vào phương trình mặt cầu được $3t^2=12$ nên $t=\pm2$. Hai giao điểm là $(2;\ 2;\ 2)$ và $(-2;\ -2;\ -2)$, cách nhau $\sqrt{3\cdot4^2}=4\sqrt3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải viết phương trình mặt cầu tâm $I(1;\ -2;\ 3)$ bán kính $4$: "$(x-1)^2+(y-2)^2+(z-3)^2=16$". Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai ở số hạng thứ hai: phải là $(y+2)^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"((x-1)**2+(y+2)**2+(z-3)**2).subs({x:1, y:-2, z:7})"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"((x-1)**2+(y-2)**2+(z-3)**2).subs({x:1, y:-2, z:3})"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phương trình mặt cầu là $(x-a)^2+(y-b)^2+(z-c)^2=R^2$. Với $b=-2$ ta có $(y-(-2))^2=(y+2)^2$, nên phương trình đúng là $(x-1)^2+(y+2)^2+(z-3)^2=16$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Đúng, vì mặt cầu có bán kính $4$ nên vế phải bằng $16$."####),
                                    Text(r####"Sai ở số hạng thứ hai: phải là $(y+2)^2$."####),
                                    Text(r####"Sai ở vế phải: phải bằng $4$ chứ không phải $16$."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Lines and spheres"####)),
                    ("figure", Text(r####"sphere"####)),
                    ("topicId", Text(r####"analytic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"goc-kc-12"####)),
                    ("title", Text(r####"Góc và khoảng cách trong không gian tọa độ"####)),
                    ("summary", Text(r####"Côsin góc giữa hai vectơ khác vectơ không là tích vô hướng chia cho tích hai độ dài. Khoảng cách từ điểm đến mặt phẳng dùng trị tuyệt đối của phương trình chia cho độ dài pháp tuyến."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính khoảng cách từ $(0;0;5)$ đến mặt phẳng $z=0$, và côsin góc giữa $(1;0;0)$ và $(1;1;0)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Khoảng cách bằng $5$ (đơn vị đo dài)."####)),
                                    ("why", Text(r####"Pháp tuyến $(0;0;1)$ có độ dài $1$. Tử là trị tuyệt đối của cao độ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích vô hướng bằng $1$, hai độ dài là $1$ và $\sqrt{2}$, nên côsin bằng $\frac{1}{\sqrt{2}}$."####)),
                                    ("why", Text(r####"Cả hai vectơ khác vectơ không nên được viết côsin. Kết quả thuộc $[-1;1]$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khoảng cách bằng $5$ (đơn vị đo dài). Côsin bằng $\frac{\sqrt{2}}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(5)/1"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1/sqrt(1**2+1**2)"####)),
                                    ("expect", Text(r####"sqrt(2)/2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Khoảng cách từ $(1;2;2)$ đến gốc bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng cách bằng $3$ (đơn vị đo dài)."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(1+4+4)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba bình phương cộng thành $9$. Căn không âm là khoảng cách tới gốc."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai vectơ $(1;0;0)$ và $(0;1;0)$ có côsin góc bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $0$, nên góc bằng $90^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"0/(1*1)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích vô hướng bằng $0$ và cả hai độ dài bằng $1$. Góc giữa hai vectơ là góc vuông."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Độ dài pháp tuyến $(0;0;2)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Độ dài bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(0+0+4)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu của công thức khoảng cách tới mặt phẳng là độ dài này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai vectơ $(1;1;0)$ và $(1;0;0)$ có côsin góc bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $\frac{\sqrt{2}}{2}$, nên góc bằng $45^\circ$."####)),
                            ("why", Text(r####"Tích vô hướng bằng $1$ và hai độ dài là $\sqrt{2}$ và $1$. Côsin bằng $\frac{1}{\sqrt{2}}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/(sqrt(2)*1)"####)),
                                    ("expect", Text(r####"sqrt(2)/2"####)),
                                ]),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một lời giải tính khoảng cách từ $M(1;\ 1;\ 1)$ đến mặt phẳng $x+2y+2z-8=0$: "$d=\frac{|1+2+2-8|}{1^2+2^2+2^2}=\frac39=\frac13$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Đáp án đúng: $d=1$, vì mẫu số phải là $\sqrt{1^2+2^2+2^2}=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(1+2+2-8)/sqrt(1**2+2**2+2**2)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sqrt(1**2+2**2+2**2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức khoảng cách có mẫu là $\sqrt{a^2+b^2+c^2}=\sqrt9=3$, không phải $9$. Do đó $d=\frac{|-3|}{3}=1$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$d=\frac13$, đúng như lời giải nêu."####),
                                    Text(r####"$d=1$, vì mẫu số phải là $\sqrt{1^2+2^2+2^2}=3$."####),
                                    Text(r####"$d=-1$, vì tử số $1+2+2-8=-3$ không lấy giá trị tuyệt đối."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Angles and distances with coordinates in space"####)),
                    ("figure", Text(r####"pyramid"####)),
                    ("topicId", Text(r####"analytic"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Coordinates in space"####)),
        ]),
        Object(&[
            ("id", Text(r####"tk-12"####)),
            ("title", Text(r####"Thống kê mẫu ghép nhóm"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"khoang-12"####)),
                    ("title", Text(r####"Khoảng biến thiên và khoảng tứ phân vị của mẫu ghép nhóm"####)),
                    ("summary", Text(r####"Mẫu ghép nhóm có các mút nhóm $a_1<a_2<\cdots<a_{k+1}$. Khoảng biến thiên là $R=a_{k+1}-a_1$. Tứ phân vị tính bằng nội suy trong nhóm chứa mốc: $Q_1=a+\frac{\frac{n}{4}-N}{n_i}h$ và $Q_3=a+\frac{\frac{3n}{4}-N}{n_i}h$, với $a$ là mút trái của nhóm, $N$ là tần số tích lũy trước nhóm, $n_i$ là tần số nhóm và $h$ là độ dài nhóm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $2, 3, 5$. Tính $R$, $Q_1$ và $Q_3$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Khoảng biến thiên $R=a_{k+1}-a_1=30-0=30$."####)),
                                    ("why", Text(r####"Mút trái của nhóm đầu là $0$, mút phải của nhóm cuối là $30$. Hiệu này là khoảng biến thiên của mẫu ghép nhóm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cỡ mẫu $n=10$. Mốc $\frac{n}{4}=2{,}5$ rơi vào nhóm $[10;20)$, nên $Q_1=10+\frac{2{,}5-2}{3}\cdot 10=\frac{35}{3}$. Mốc $\frac{3n}{4}=7{,}5$ rơi vào nhóm $[20;30)$, nên $Q_3=20+\frac{7{,}5-5}{5}\cdot 10=25$."####)),
                                    ("why", Text(r####"Nội suy dùng tần số tích lũy trước nhóm và tần số của chính nhóm. Không lấy trung bình hai số của mẫu rời."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Khoảng biến thiên bằng $30$, tứ phân vị thứ nhất bằng $\frac{35}{3}$ và tứ phân vị thứ ba bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30-0"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"10+(Rational(5,2)-2)/3*10"####)),
                                    ("expect", Text(r####"Rational(35,3)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"20+(Rational(15,2)-5)/5*10"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với cùng bảng, khoảng tứ phân vị $Q_3-Q_1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng tứ phân vị bằng $\frac{40}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25-Rational(35,3)"####)),
                                    ("expect", Text(r####"Rational(40,3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lấy tứ phân vị thứ ba trừ tứ phân vị thứ nhất vừa nội suy. Không trừ hai mút nhóm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tần số tích lũy trước nhóm $[20;30)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tần số tích lũy bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng tần số các nhóm đứng trước. Mốc $\frac{3n}{4}=7{,}5$ lớn hơn $5$ nên nằm trong nhóm cuối."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Độ dài mỗi nhóm của bảng trên bằng bao nhiêu, và $R$ bằng bao nhiêu lần độ dài đó?"####)),
                            ("answer", Text(r####"Độ dài nhóm bằng $10$ và khoảng biến thiên bằng $3$ lần độ dài nhóm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"30/10"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba nhóm kề nhau, mỗi nhóm dài $10$, phủ đoạn từ $0$ đến $30$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thời gian chạy (phút) của $20$ học sinh được ghép nhóm: $[0;\ 5)$ có $4$ học sinh, $[5;\ 10)$ có $8$ học sinh, $[10;\ 15)$ có $6$ học sinh và $[15;\ 20)$ có $2$ học sinh. Tính khoảng tứ phân vị."####)),
                            ("answer", Text(r####"Khoảng tứ phân vị bằng $\frac{55}{8}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(25,2)-(5+Rational(5-4,8)*5)"####)),
                                    ("expect", Text(r####"55/8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $Q_1=5+\frac{5-4}{8}\cdot5=\frac{45}{8}$ và $Q_3=10+\frac{15-12}{6}\cdot5=\frac{25}{2}$, nên $Q_3-Q_1=\frac{25}{2}-\frac{45}{8}=\frac{55}{8}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu ghép nhóm có bốn nhóm $[0;\ 5)$, $[5;\ 10)$, $[10;\ 15)$, $[15;\ 20)$ với tần số $4;\ 6;\ 6;\ 4$ ($n=20$). Một lời giải viết: "$Q_3$ thuộc nhóm $[10;\ 15)$ và $Q_3=10+\frac{15-6}{6}\cdot5=17{,}5$". Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai vì phải dùng tần số tích lũy $10$: $Q_3=\frac{85}{6}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10+Rational(15-10,6)*5"####)),
                                    ("expect", Text(r####"85/6"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"4+6"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức dùng tổng tần số của các nhóm đứng trước, tức $4+6=10$, không phải tần số của một nhóm. Do đó $Q_3=10+\frac{15-10}{6}\cdot5=\frac{85}{6}$, nằm trong nhóm $[10;\ 15)$; kết quả $17{,}5$ lại vượt khỏi nhóm này."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Đúng, vì $Q_3$ thuộc nhóm $[10;\ 15)$."####),
                                    Text(r####"Sai vì phải dùng tần số tích lũy $10$: $Q_3=\frac{85}{6}$."####),
                                    Text(r####"Sai vì $Q_3$ thuộc nhóm $[15;\ 20)$ nên $Q_3=\frac{85}{6}+5$."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Range and interquartile range of grouped data"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"lech-chuan"####)),
                    ("title", Text(r####"Phương sai và độ lệch chuẩn của mẫu ghép nhóm"####)),
                    ("summary", Text(r####"Với giá trị đại diện $c_i$ và tần số $n_i$, số trung bình là $\bar x=\frac{1}{n}\sum n_i c_i$. Phương sai là $\frac{1}{n}\sum n_i(c_i-\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cùng ba nhóm $[0;10)$, $[10;20)$, $[20;30)$, tần số $2, 3, 5$ và giá trị đại diện $5, 15, 25$. Tính số trung bình, phương sai và độ lệch chuẩn."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số trung bình bằng $\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$."####)),
                                    ("why", Text(r####"Mỗi giá trị đại diện nhân với tần số của nhóm, rồi chia cho cỡ mẫu $n=10$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Phương sai bằng $\frac{2(5-18)^2+3(15-18)^2+5(25-18)^2}{10}=61$. Độ lệch chuẩn bằng $\sqrt{61}$."####)),
                                    ("why", Text(r####"Độ lệch lấy theo giá trị đại diện, không theo từng số liệu gốc. Bình phương độ lệch rồi nhân với $n_i$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số trung bình bằng $18$, phương sai bằng $61$ và độ lệch chuẩn bằng $\sqrt{61}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2*5+3*15+5*25,10)"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(2*(5-18)**2+3*(15-18)**2+5*(25-18)**2,10)"####)),
                                    ("expect", Text(r####"61"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Độ lệch chuẩn của mẫu có phương sai $61$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Độ lệch chuẩn bằng $\sqrt{61}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(Rational(2*169+3*9+5*49,10))"####)),
                                    ("expect", Text(r####"sqrt(61)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Căn không âm của phương sai. Tử $2\cdot 13^2+3\cdot 3^2+5\cdot 7^2$ là tổng $n_i$ nhân bình phương độ lệch."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giá trị đại diện $25$ với tần số $5$ đóng góp bao nhiêu vào tử của số trung bình?"####)),
                            ("answer", Text(r####"Đóng góp bằng $125$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*25"####)),
                                    ("expect", Text(r####"125"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức số trung bình dùng tích $n_i c_i$. Nhóm này đóng góp $5$ lần $25$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Độ lệch của giá trị đại diện $5$ so với trung bình $18$, sau khi bình phương, bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bình phương độ lệch bằng $169$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(5-18)**2"####)),
                                    ("expect", Text(r####"169"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Độ lệch âm vẫn cho bình phương dương. Số $169$ được nhân với tần số $2$ trong tử của phương sai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thời gian chờ (phút) của khách được ghép nhóm: $[10;\ 20)$ có $5$ khách, $[20;\ 30)$ có $10$ khách và $[30;\ 40)$ có $5$ khách. Tính độ lệch chuẩn."####)),
                            ("answer", Text(r####"Độ lệch chuẩn bằng $5\sqrt2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(Rational(5*(15-25)**2+10*(25-25)**2+5*(35-25)**2,20))"####)),
                                    ("expect", Text(r####"5*sqrt(2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giá trị đại diện $15$, $25$, $35$ có trung bình $25$ nên phương sai là $\frac{5\cdot100+10\cdot0+5\cdot100}{20}=50$ và độ lệch chuẩn là $\sqrt{50}=5\sqrt2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu ghép nhóm có giá trị đại diện $2;\ 4;\ 6$ với tần số $1;\ 2;\ 1$. Một lời giải viết: "Số trung bình là $4$, phương sai là $s^2=\frac{4+0+4}{4}=2$, nên độ lệch chuẩn là $s=2$". Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai vì $s=\sqrt{s^2}=\sqrt2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(Rational(1*(2-4)**2+2*(4-4)**2+1*(6-4)**2,4))"####)),
                                    ("expect", Text(r####"sqrt(2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(2*1+4*2+6*1,4)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Độ lệch chuẩn là $s=\sqrt{s^2}=\sqrt2$, không bằng phương sai. Giá trị $s=2$ trùng với $s^2=2$ nên lời giải đã quên lấy căn."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Đúng, vì độ lệch chuẩn bằng phương sai của mẫu."####),
                                    Text(r####"Sai vì độ lệch chuẩn bằng nửa phương sai nên $s=1$."####),
                                    Text(r####"Sai vì $s=\sqrt{s^2}=\sqrt2$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Variance and standard deviation of grouped data"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"thong-ke"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-12"####)),
                    ("title", Text(r####"Một bước giảm theo đạo hàm"####)),
                    ("titleEn", Text(r####"One gradient descent step"####)),
                    ("summary", Text(r####"Xét hàm mất mát L(w) = (w − c)². Với tốc độ học 1/4, cập nhật bằng cách trừ một phần tư đạo hàm tại w."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đổi tốc độ học và tìm bước có lỗi xác thực thấp nhất trong ví dụ mô phỏng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ban đầu w = 10 và c = 2. Sau một bước, w mới bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm bằng 2 × (10 − 2) = 16."####)),
                                    ("why", Text(r####"Tính đạo hàm tại điểm hiện tại bằng 2(w − c)."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 10-2 × (10-2) ÷ 4 = 6."####)),
                                    ("why", Text(r####"Trừ một phần tư đạo hàm để đi về phía cực tiểu."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10-2*(10-2)/4"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ban đầu w = 6 và c = 0. Sau một bước, w mới bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 3."####)),
                            ("why", Text(r####"Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được 6-2 × (6-0) ÷ 4 = 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6-2*(6-0)/4"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Tính đạo hàm tại điểm hiện tại bằng 2(w − c)."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ban đầu w = 2 và c = 8. Sau một bước, w mới bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 5."####)),
                            ("why", Text(r####"Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được 2-2 × (2-8) ÷ 4 = 5."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2-2*(2-8)/4"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Tính đạo hàm tại điểm hiện tại bằng 2(w − c)."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ban đầu w = -6 và c = 4. Sau một bước, w mới bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là -1."####)),
                            ("why", Text(r####"Trừ một phần tư đạo hàm để đi về phía cực tiểu. Ta tính được -6-2 × (-6-4) ÷ 4 = -1."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-6-2*(-6-4)/4"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Tính đạo hàm tại điểm hiện tại bằng 2(w − c)."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(-1)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Statistics for grouped data"####)),
        ]),
        Object(&[
            ("id", Text(r####"kiem-dinh"####)),
            ("title", Text(r####"Kiểm định giả thuyết (mở rộng, ngoài chương trình)"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"z-test"####)),
                    ("title", Text(r####"Kiểm định z"####)),
                    ("summary", Text(r####"Kiểm định $z$ so sánh trung bình mẫu với một giá trị giả định $\mu_0$ khi đã biết độ lệch chuẩn tổng thể $\sigma$, hoặc khi mẫu lớn. Thống kê là $z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$. Với mức ý nghĩa $\alpha=5\%$ hai phía, ngưỡng là $1,96$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=36$ có trung bình $\bar x=7,5$. Giả thuyết $H_0$: $\mu_0=8$ và $\sigma=1$. Kiểm định ở mức $5\%$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Sai số chuẩn bằng $\sigma/\sqrt n=1/6$."####)),
                                    ("why", Text(r####"Sai số chuẩn đo độ dao động của trung bình mẫu, nhỏ hơn độ lệch chuẩn của từng quan sát."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thống kê $z=(7,5-8)/(1/6)=-3$."####)),
                                    ("why", Text(r####"Tử là khoảng cách từ trung bình mẫu tới giá trị giả định, mẫu là sai số chuẩn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vì $|z|=3>1,96$ nên bác bỏ $H_0$ ở mức $5\%$."####)),
                                    ("why", Text(r####"Ngưỡng hai phía $1,96$ ứng với $5\%$. Giá trị tuyệt đối vượt ngưỡng thì kết luận có khác biệt."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Trung bình khác $8$ ở mức ý nghĩa $5\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(Rational(15,2)-8)/(1/sqrt(36))"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=49$ có $\bar x=102$, $\mu_0=100$ và $\sigma=7$. Tính $z$."####)),
                            ("answer", Text(r####"Ta có $z=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(102-100)/(7/sqrt(49))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số chuẩn bằng $7/7=1$, tử bằng $2$, nên thống kê $z$ bằng $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=100$ có $\sigma=10$. Sai số chuẩn bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Sai số chuẩn bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/sqrt(100)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia độ lệch chuẩn cho căn bậc hai của cỡ mẫu, tức chia $10$ cho $10$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=64$ có $\bar x=48$, $\mu_0=50$ và $\sigma=8$. Tính $z$ và cho biết có bác bỏ $H_0$ ở mức $5\%$ không."####)),
                            ("answer", Text(r####"Ta có $z=-2$ nên bác bỏ $H_0$ vì $|z|>1,96$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(48-50)/(8/sqrt(64))"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Abs(-2)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số chuẩn bằng $8/8=1$. Giá trị tuyệt đối $2$ vượt ngưỡng $1,96$ nên bác bỏ."####)),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu có $\bar x=53$, $\mu_0=50$, $\sigma=5$ và $n=25$. Tính $z$."####)),
                            ("answer", Text(r####"Thống kê bằng $z=3$."####)),
                            ("why", Text(r####"Sai số chuẩn là $\frac{5}{\sqrt{25}}=1$, nên $z=\frac{53-50}{1}=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(53-50)/(5/sqrt(25))"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=25$ có $\bar x=105$, $\mu_0=100$ và $\sigma=10$. Một lời giải viết: "$z=\frac{\bar x-\mu_0}{\sigma}=\frac{5}{10}=\frac12$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Đáp án đúng: $z=\frac52$, vì mẫu số là $\frac{\sigma}{\sqrt n}=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(105-100)/(10/sqrt(25))"####)),
                                    ("expect", Text(r####"5/2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"10/sqrt(25)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thống kê kiểm định là $z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$. Sai số chuẩn là $\frac{10}{\sqrt{25}}=2$ nên $z=\frac52$. Lời giải sai đã quên chia cho $\sqrt n$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$z=\frac12$, đúng như lời giải nêu."####),
                                    Text(r####"$z=\frac52$, vì mẫu số là $\frac{\sigma}{\sqrt n}=2$."####),
                                    Text(r####"$z=\frac{25}{2}$, vì sai số chuẩn là $\frac{\sigma}{n}=\frac25$."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The z-test"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"thong-ke"####)),
                    ("whyTrue", Text(r####"Trung bình mẫu dao động quanh trung bình tổng thể theo phân phối chuẩn khi mẫu lớn. Chia khoảng lệch cho sai số chuẩn thì được một đại lượng so sánh được với ngưỡng chuẩn."####)),
                    ("pitfalls", Text(r####"Dùng kiểm định $z$ khi chưa biết $\sigma$ và mẫu nhỏ, hoặc quên nhân đôi mức ý nghĩa khi kiểm định hai phía. Trường hợp đó phải dùng kiểm định $t$."####)),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"t-test"####)),
                    ("title", Text(r####"Kiểm định t"####)),
                    ("summary", Text(r####"Kiểm định $t$ dùng khi chưa biết độ lệch chuẩn tổng thể và mẫu nhỏ. Thống kê là $t=\frac{\bar x-\mu_0}{s/\sqrt n}$ với $s$ là độ lệch chuẩn mẫu và bậc tự do $df=n-1$. So sánh $|t|$ với giá trị tới hạn $t_{\alpha/2,\,df}$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=16$ có $\bar x=52$ và $s=4$. Giả thuyết $H_0$: $\mu_0=50$. Kiểm định hai phía ở mức $5\%$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Bậc tự do bằng $df=16-1=15$."####)),
                                    ("why", Text(r####"Bậc tự do là số quan sát trừ một, vì đã dùng dữ liệu để tính trung bình mẫu."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thống kê $t=(52-50)/(4/\sqrt{16})=2$."####)),
                                    ("why", Text(r####"Sai số chuẩn bằng $4/4=1$, tử bằng $2$, nên thống kê $t$ bằng $2$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giá trị tới hạn $t_{0,025;\,15}=2,131$. Vì $2<2,131$ nên chưa bác bỏ $H_0$."####)),
                                    ("why", Text(r####"Với mẫu nhỏ, ngưỡng tới hạn lớn hơn $1,96$. Chưa đủ bằng chứng để kết luận trung bình khác $50$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Chưa bác bỏ $H_0$ ở mức ý nghĩa $5\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(52-50)/(4/sqrt(16))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"16-1"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=25$ có $\bar x=10,6$, $\mu_0=10$ và $s=3$. Tính $t$."####)),
                            ("answer", Text(r####"Ta có $t=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(Rational(53,5)-10)/(3/sqrt(25))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sai số chuẩn bằng $3/5$. Tử bằng $0,6$, nên thương bằng đúng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu có $n=25$. Bậc tự do của kiểm định $t$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bậc tự do bằng $24$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"25-1"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bậc tự do bằng cỡ mẫu trừ một. Giá trị này quyết định cột tra bảng tới hạn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một kiểm định cho $t=2,5$ với $df=20$; giá trị tới hạn hai phía ở $5\%$ là $2,086$. Kết luận thế nào?"####)),
                            ("answer", Text(r####"Bác bỏ $H_0$ vì $2,5>2,086$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(-5/2)"####)),
                                    ("expect", Text(r####"Rational(5,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(25,10)-Rational(2086,1000)"####)),
                                    ("expect", Text(r####"Rational(207,500)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"So sánh trị tuyệt đối của thống kê với ngưỡng. Hiệu dương nghĩa là thống kê vượt ngưỡng."####)),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=16$ có $\bar x=12$, $\mu_0=10$ và $s=4$. Tính $t$."####)),
                            ("answer", Text(r####"Thống kê bằng $t=2$."####)),
                            ("why", Text(r####"Sai số chuẩn là $\frac{4}{\sqrt{16}}=1$, nên $t=\frac{12-10}{1}=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(12-10)/(4/sqrt(16))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu $n=16$ cho $t=2{,}1$. Một lời giải viết: "$|t|=2{,}1>1{,}96$ nên bác bỏ $H_0$ ở mức $5\%$". Với $df=15$ giá trị tới hạn hai phía ở $5\%$ là $2{,}131$. Nhận xét nào đúng?"####)),
                            ("answer", Text(r####"Sai vì phải dùng $2{,}131$ nên chưa bác bỏ $H_0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(21,10)-Rational(2131,1000)"####)),
                                    ("expect", Text(r####"-31/1000"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"16-1"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Kiểm định $t$ phải dùng giá trị tới hạn của phân phối $t$ với $df=n-1=15$, tức $2{,}131$, không phải $1{,}96$ của phân phối chuẩn. Vì $2{,}1<2{,}131$ nên chưa bác bỏ $H_0$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Đúng, vì $2{,}1>1{,}96$ nên bác bỏ $H_0$."####),
                                    Text(r####"Sai vì phải so với $df=16$, nên giá trị tới hạn khác."####),
                                    Text(r####"Sai vì phải dùng $2{,}131$ nên chưa bác bỏ $H_0$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The t-test"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"thong-ke"####)),
                    ("whyTrue", Text(r####"Khi phương sai tổng thể chưa biết, ta thay bằng phương sai mẫu, nên thống kê dao động rộng hơn. Phân phối $t$ có đuôi dày hơn phân phối chuẩn và tiến về chuẩn khi bậc tự do tăng."####)),
                    ("pitfalls", Text(r####"Tra bảng $t$ với bậc tự do sai, hoặc dùng ngưỡng $1,96$ của phân phối chuẩn cho mẫu nhỏ. Bậc tự do phải là $n-1$ với kiểm định một mẫu."####)),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"f-test"####)),
                    ("title", Text(r####"Kiểm định F"####)),
                    ("summary", Text(r####"Kiểm định $F$ so sánh hai phương sai qua tỉ số $F=\frac{s_1^2}{s_2^2}$, với phương sai lớn hơn đặt ở tử. Bậc tự do là $df_1=n_1-1$ và $df_2=n_2-1$. Trong phân tích phương sai, $F$ so sánh phương sai giữa các nhóm với phương sai trong nhóm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai mẫu có $n_1=10$, $s_1^2=9$ và $n_2=13$, $s_2^2=3$. Kiểm định $H_0:\sigma_1^2=\sigma_2^2$ với $H_1:\sigma_1^2>\sigma_2^2$ ở mức $5\%$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tỉ số $F=9/3=3$."####)),
                                    ("why", Text(r####"Đặt phương sai lớn hơn ở tử để $Fge 1$. Tỉ số càng xa $1$ thì hai phương sai càng khác nhau."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Bậc tự do là $df_1=9$ và $df_2=12$."####)),
                                    ("why", Text(r####"Mỗi bậc tự do bằng cỡ mẫu tương ứng trừ một. Cần cả hai để tra bảng $F$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Với kiểm định một phía, giá trị tới hạn là $F_{0,05;\,9;\,12}=2,80$. Vì $3>2,80$ nên bác bỏ $H_0$."####)),
                                    ("why", Text(r####"Thống kê vượt ngưỡng tới hạn thì kết luận hai phương sai khác nhau có ý nghĩa."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phương sai thứ nhất lớn hơn phương sai thứ hai ở mức ý nghĩa $5\%$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(9,3)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"10-1"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"13-1"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai mẫu có $s_1^2=16$ và $s_2^2=4$. Tính $F$."####)),
                            ("answer", Text(r####"Ta có $F=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(16,4)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia phương sai lớn cho phương sai nhỏ. Tỉ số bằng $4$ nghĩa là phương sai thứ nhất gấp bốn lần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai mẫu cùng cỡ $n=11$. Mỗi bậc tự do bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Mỗi bậc tự do bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"11-1"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bậc tự do của mỗi phương sai bằng cỡ mẫu của nó trừ một. Hai mẫu cùng cỡ nên hai bậc tự do bằng nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong phân tích phương sai một yếu tố có $k=3$ nhóm và $n=30$ quan sát. Bậc tự do tử và bậc tự do mẫu bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Bậc tự do tử bằng $2$ và bậc tự do mẫu bằng $27$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3-1"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"30-3"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tử lấy số nhóm trừ một, mẫu lấy tổng số quan sát trừ số nhóm. Tổng hai bậc tự do bằng $n-1$."####)),
                            ("stars", Int(2)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai mẫu có $s_1^2=18$ và $s_2^2=6$. Tính $F$ với phương sai lớn hơn đặt ở tử."####)),
                            ("answer", Text(r####"Thống kê bằng $F=3$."####)),
                            ("why", Text(r####"Lấy phương sai lớn chia cho phương sai nhỏ. Ta tính được $F=\frac{18}{6}=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18/6"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai mẫu có $s_1^2=5$ và $s_2^2=25$. Một lời giải viết: "$F=\frac{s_1^2}{s_2^2}=\frac15$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Đáp án đúng: $F=5$, vì phương sai lớn ở tử."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(25,5)/Min(25,5)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Min(25,5)/Max(25,5)"####)),
                                    ("expect", Text(r####"1/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thống kê $F=\frac{s_1^2}{s_2^2}$ được lập với phương sai lớn hơn ở tử nên luôn $F\ge1$. Do đó $F=\frac{25}{5}=5$, không phải $\frac15$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$F=5$, vì phương sai lớn ở tử."####),
                                    Text(r####"$F=\frac15$, đúng như lời giải nêu về thống kê."####),
                                    Text(r####"$F=20$, vì lấy hiệu hai phương sai."####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The F-test"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"thong-ke"####)),
                    ("whyTrue", Text(r####"Nếu hai tổng thể có cùng phương sai thì tỉ số hai phương sai mẫu xấp xỉ $1$. Phân phối $F$ cho biết tỉ số lớn đến mức nào thì khó giải thích chỉ bằng dao động ngẫu nhiên."####)),
                    ("pitfalls", Text(r####"Đặt phương sai nhỏ ở tử rồi so với bảng một phía, hoặc quên rằng $F$ chỉ so sánh phương sai chứ không so sánh trung bình. Muốn so trung bình nhiều nhóm phải dùng phân tích phương sai."####)),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Hypothesis testing (extension, outside the national curriculum)"####)),
        ]),
        Object(&[
            ("id", Text(r####"xs-12"####)),
            ("title", Text(r####"Xác suất"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"co-dieu-kien"####)),
                    ("title", Text(r####"Xác suất có điều kiện"####)),
                    ("summary", Text(r####"Nếu $P(B)>0$ thì $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$. Mẫu là xác suất của điều kiện, không phải xác suất của toàn bộ không gian mẫu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Gieo độc lập hai xúc xắc cân đối, phân biệt được. Biết tổng bằng $8$, tính xác suất có một mặt bằng $6$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Các kết quả tổng $8$ là $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$ và $(6;2)$, có $5$ kết quả."####)),
                                    ("why", Text(r####"Điều kiện thu không gian mẫu còn năm kết quả đồng khả năng. Không dùng các tổng khác."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Hai kết quả có một mặt $6$, nên xác suất có điều kiện bằng $\frac{2}{5}$."####)),
                                    ("why", Text(r####"Tử đếm kết quả vừa thỏa điều kiện vừa thuộc biến cố. Mẫu là số kết quả của điều kiện."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất có điều kiện bằng $\frac{2}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,5)"####)),
                                    ("expect", Text(r####"2/(2+3)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A\cap B)=\frac{1}{4}$ và $P(B)=\frac{1}{2}$, tính $P(A\mid B)$."####)),
                            ("answer", Text(r####"Xác suất có điều kiện bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,4)/Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia xác suất giao cho xác suất của điều kiện, và mẫu khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong các cặp có tổng $8$, xét ba cặp $(3;5)$, $(4;4)$ và $(5;3)$. Kiểm tra tổng của mỗi cặp."####)),
                            ("answer", Text(r####"Mỗi kết quả có tổng bằng $8$, và đây là ba kết quả không có mặt $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3+5"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"4+4"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"5+3"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ba cặp này thỏa điều kiện tổng bằng $8$ và không chứa mặt $6$. Mỗi tổng được tính riêng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A\cap B)=\frac{1}{6}$ và $P(B)=\frac{1}{3}$, công thức có điều kiện cho kết quả bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất có điều kiện bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,6)/Rational(1,3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu $P(B)$ khác $0$ nên được chia. Nếu mẫu bằng $0$ thì công thức không dùng được."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gieo độc lập hai xúc xắc cân đối, phân biệt được. Biết tích hai số chấm là số chẵn, tính xác suất để tổng hai số chấm bằng $7$."####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{2}{9}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(6,36)/Rational(27,36)"####)),
                                    ("expect", Text(r####"2/9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích lẻ chỉ khi cả hai mặt đều lẻ, có $3\cdot3=9$ kết quả, nên tích chẵn có $36-9=27$ kết quả. Cả $6$ kết quả có tổng $7$ đều có một mặt chẵn nên xác suất là $\frac{6}{27}=\frac29$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $P(A\cap B)=\frac15$, $P(A)=\frac12$ và $P(B)=\frac25$. Một lời giải viết: "$P(A\mid B)=\frac{P(A\cap B)}{P(A)}=\frac{\frac15}{\frac12}=\frac25$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Đáp án đúng: $P(A\mid B)=\frac12$, vì phải chia cho $P(B)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,5)/Rational(2,5)"####)),
                                    ("expect", Text(r####"1/2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(1,5)/Rational(1,2)"####)),
                                    ("expect", Text(r####"2/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Xác suất của $A$ với điều kiện $B$ chia cho xác suất của điều kiện, tức $P(B)$: $P(A\mid B)=\frac{\frac15}{\frac25}=\frac12$. Lời giải sai đã chia cho $P(A)$, tính ra $P(B\mid A)$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$P(A\mid B)=\frac25$, đúng như lời giải nêu."####),
                                    Text(r####"$P(A\mid B)=\frac15\cdot\frac25=\frac{2}{25}$, vì phải nhân hai xác suất."####),
                                    Text(r####"$P(A\mid B)=\frac12$, vì phải chia cho $P(B)$."####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Conditional probability"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"toan-phan"####)),
                    ("title", Text(r####"Công thức xác suất toàn phần"####)),
                    ("summary", Text(r####"Nếu $B$ và $\overline B$ lập thành một hệ đầy đủ và $P(B)$, $P(\overline B)$ đều dương, thì $P(A)=P(A\mid B)P(B)+P(A\mid\overline B)P(\overline B)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $P(B)=\frac{1}{3}$, $P(A\mid B)=\frac{1}{2}$ và $P(A\mid\overline B)=\frac{1}{4}$. Tính $P(A)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Xác suất của biến cố đối là $1-\frac{1}{3}=\frac{2}{3}$."####)),
                                    ("why", Text(r####"Hai biến cố $B$ và biến cố đối lập thành hệ đầy đủ. Tổng hai xác suất bằng $1$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Công thức toàn phần cho $\frac{1}{2}\cdot\frac{1}{3}+\frac{1}{4}\cdot\frac{2}{3}=\frac{1}{3}$."####)),
                                    ("why", Text(r####"Cộng hai nhánh. Mỗi nhánh là xác suất có điều kiện nhân với xác suất của nhánh đó."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất toàn phần bằng $\frac{1}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(1,3)+Rational(1,4)*Rational(2,3)"####)),
                                    ("expect", Text(r####"Rational(1,3)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(B)=\frac{1}{4}$ thì $P(\overline B)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{3}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-Rational(1,4)"####)),
                                    ("expect", Text(r####"Rational(3,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biến cố đối lấy phần xác suất còn lại để đủ $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\frac{1}{2}\cdot\frac{1}{4}+\frac{1}{2}\cdot\frac{3}{4}$."####)),
                            ("answer", Text(r####"Tổng bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(1,4)+Rational(1,2)*Rational(3,4)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai nhánh của công thức toàn phần. Xác suất có điều kiện ở đây không đổi giữa hai nhánh."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một nhánh $\frac{2}{5}\cdot\frac{1}{2}$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Nhánh bằng $\frac{1}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,5)*Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(1,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân xác suất có điều kiện với xác suất của nhóm. Chưa cộng nhóm kia."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Ba phân xưởng sản xuất lần lượt $50\%$, $30\%$ và $20\%$ số sản phẩm, với tỉ lệ sản phẩm lỗi tương ứng là $1\%$, $2\%$ và $5\%$. Chọn ngẫu nhiên một sản phẩm. Tính xác suất sản phẩm đó bị lỗi."####)),
                            ("answer", Text(r####"Xác suất bằng $0{,}021$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(50,100)*Rational(1,100)+Rational(30,100)*Rational(2,100)+Rational(20,100)*Rational(5,100)"####)),
                                    ("expect", Text(r####"21/1000"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Theo công thức xác suất toàn phần, $P=0{,}5\cdot0{,}01+0{,}3\cdot0{,}02+0{,}2\cdot0{,}05=0{,}005+0{,}006+0{,}01=0{,}021$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hộp I có $3$ bi đỏ và $2$ bi xanh, hộp II có $1$ bi đỏ và $4$ bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi; gọi $D$ là biến cố lấy được bi đỏ. Một lời giải viết: "$P(D)=\frac35+\frac15=\frac45$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Đáp án đúng: $P(D)=\frac25$, vì mỗi nhánh nhân với $\frac12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(3,5)+Rational(1,2)*Rational(1,5)"####)),
                                    ("expect", Text(r####"2/5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)+Rational(1,5)"####)),
                                    ("expect", Text(r####"4/5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Theo công thức xác suất toàn phần, $P(D)=\frac12\cdot\frac35+\frac12\cdot\frac15=\frac25$. Lời giải sai đã bỏ hệ số $\frac12$ của việc chọn hộp."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$P(D)=\frac25$, vì mỗi nhánh nhân với $\frac12$."####),
                                    Text(r####"$P(D)=\frac45$, đúng như lời giải nêu."####),
                                    Text(r####"$P(D)=\frac{3}{25}$, vì phải nhân hai xác suất thành phần."####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The law of total probability"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"bayes"####)),
                    ("title", Text(r####"Công thức Bayes"####)),
                    ("summary", Text(r####"Nếu $P(A)>0$ và $P(B)>0$ thì $P(B\mid A)=\frac{P(A\mid B)P(B)}{P(A)}$. Tử là một nhánh của công thức toàn phần. Mẫu là xác suất toàn phần của $A$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $P(A\mid B)=\frac{1}{2}$, $P(B)=\frac{1}{3}$ và $P(A)=\frac{1}{3}$. Tính $P(B\mid A)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tử bằng $\frac{1}{2}\cdot\frac{1}{3}=\frac{1}{6}$."####)),
                                    ("why", Text(r####"Tử là xác suất giao khi đã có công thức nhân của xác suất có điều kiện."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chia cho $P(A)=\frac{1}{3}$ được $\frac{1}{2}$."####)),
                                    ("why", Text(r####"Mẫu khác $0$. Kết quả là xác suất của $B$ khi đã biết $A$ xảy ra."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất $P(B\mid A)$ bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(Rational(1,2)*Rational(1,3))/Rational(1,3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Nếu tử Bayes bằng $\frac{1}{6}$ và $P(A)=\frac{1}{3}$, kết quả bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,6)/Rational(1,3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia tử cho xác suất toàn phần của $A$. Mẫu khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $P(A\mid B)P(B)$ khi hai thừa số đều bằng $\frac{1}{2}$."####)),
                            ("answer", Text(r####"Tích bằng $\frac{1}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(1,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tích này là tử của công thức Bayes trước khi chia cho $P(A)$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A\mid B)=P(A)$, $P(B)>0$ và xác suất của A cũng dương, công thức Bayes cho $P(B\mid A)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả bằng $P(B)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(Rational(1,5)*Rational(2,5))/Rational(1,5)"####)),
                                    ("expect", Text(r####"Rational(2,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khi cả hai biến cố đều có xác suất dương và biết B không làm thay đổi xác suất của A, công thức Bayes cho kết quả $P(B)$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có $30\%$ học sinh học thêm. Trong nhóm học thêm có $80\%$ đạt loại khá, trong nhóm không học thêm có $50\%$ đạt loại khá. Chọn ngẫu nhiên một học sinh đạt loại khá. Xác suất học sinh đó có học thêm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{24}{59}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(30,100)*Rational(80,100)/(Rational(30,100)*Rational(80,100)+Rational(70,100)*Rational(50,100))"####)),
                                    ("expect", Text(r####"24/59"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Theo công thức Bayes, $P=\frac{0{,}3\cdot0{,}8}{0{,}3\cdot0{,}8+0{,}7\cdot0{,}5}=\frac{0{,}24}{0{,}59}=\frac{24}{59}$. Phương án $\frac45$ đảo ngược điều kiện, còn $\frac{6}{25}$ chỉ lấy tử số $0{,}24$ mà quên chia cho xác suất đạt khá."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac{24}{59}$"####),
                                    Text(r####"$\frac45$"####),
                                    Text(r####"$\frac{6}{25}$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Máy $A$ làm $40\%$ sản phẩm với tỉ lệ lỗi $5\%$, máy $B$ làm $60\%$ với tỉ lệ lỗi $2\%$. Gọi $L$ là biến cố sản phẩm bị lỗi. Một lời giải viết: "Sản phẩm bị lỗi thì xác suất do máy $A$ làm là $5\%$". Kết quả đúng là gì?"####)),
                            ("answer", Text(r####"Bằng $\frac58$, vì $5\%$ chỉ là $P(L\mid A)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,10)*Rational(5,100)/(Rational(4,10)*Rational(5,100)+Rational(6,10)*Rational(2,100))"####)),
                                    ("expect", Text(r####"5/8"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(4,10)*Rational(5,100)+Rational(6,10)*Rational(2,100)"####)),
                                    ("expect", Text(r####"4/125"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tỉ lệ $5\%$ là $P(L\mid A)$, không phải $P(A\mid L)$. Theo Bayes, $P(A\mid L)=\frac{0{,}4\cdot0{,}05}{0{,}4\cdot0{,}05+0{,}6\cdot0{,}02}=\frac{0{,}02}{0{,}032}=\frac58$."####)),
                            ("stars", Int(3)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Xác suất bằng $5\%$, đúng như lời giải nêu."####),
                                    Text(r####"Bằng $\frac58$, vì $5\%$ chỉ là $P(L\mid A)$."####),
                                    Text(r####"Xác suất bằng $40\%$, vì đó là tỉ lệ sản phẩm của máy $A$."####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Bayes' formula"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-12"####)),
                    ("title", Text(r####"Một từ khóa có đủ để kết luận?"####)),
                    ("titleEn", Text(r####"Is one keyword enough?"####)),
                    ("summary", Text(r####"Bộ lọc thư dùng xác suất có điều kiện. Khi biết thư có từ khóa, ta chỉ xét những thư chứa từ đó, kể cả thư thường."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đặt tỉ lệ thư rác ở 20% rồi so với ví dụ. Giảm xuống 1% và giải thích sự thay đổi."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Có 20 thư rác và 80 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Có 16 thư rác và 8 thư thường chứa từ khóa. Trong 24 thư này, 16/24 là thư rác."####)),
                                    ("why", Text(r####"Đếm số thư có từ khóa riêng trong mỗi nhóm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 100 × 8 × 20 ÷ (8 × 20+80) = 200/3."####)),
                                    ("why", Text(r####"Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 200/3 %."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*8*20/(8*20+80)"####)),
                                    ("expect", Text(r####"200/3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Có 10 thư rác và 80 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 50 %."####)),
                            ("why", Text(r####"Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được 100 × 8 × 10 ÷ (8 × 10+80) = 50."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*8*10/(8*10+80)"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Đếm số thư có từ khóa riêng trong mỗi nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có 15 thư rác và 40 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 75 %."####)),
                            ("why", Text(r####"Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được 100 × 8 × 15 ÷ (8 × 15+40) = 75."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*8*15/(8*15+40)"####)),
                                    ("expect", Text(r####"75"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Đếm số thư có từ khóa riêng trong mỗi nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(75)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Có 5 thư rác và 160 thư thường. Đúng 80% thư rác và 10% thư thường có từ khóa. Chọn đều một thư trong nhóm có từ khóa. Xác suất là thư rác bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 20 %."####)),
                            ("why", Text(r####"Chia số thư rác khớp cho tổng số thư khớp dương. Nhân cả tử và mẫu với 10 để bỏ số thập phân. Ta tính được 100 × 8 × 5 ÷ (8 × 5+160) = 20."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*8*5/(8*5+160)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Đếm số thư có từ khóa riêng trong mỗi nhóm."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Probability"####)),
        ]),
    ])),
]);
