use super::{Node, Node::*};

pub(super) static LOP11: Node = Object(&[
    ("grade", Int(11)),
    ("band", Text(r####"thpt"####)),
    ("title", Text(r####"Lượng giác, dãy số, giới hạn, mũ, logarit và đạo hàm."####)),
    ("titleEn", Text(r####"Trigonometry, sequences, limits, exponentials, logarithms and derivatives."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"luong-giac"####)),
            ("title", Text(r####"Lượng giác"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"goc-lg"####)),
                    ("title", Text(r####"Góc lượng giác"####)),
                    ("summary", Text(r####"Một góc lượng giác có cạnh đầu và cạnh cuối. Trên đường tròn đơn vị, sin là tung độ và côsin là hoành độ. Hai góc hơn kém bội của $2\pi$ có cùng sin và cùng côsin."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin\frac{5\pi}{6}$ và $\cos\frac{5\pi}{6}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Sin bằng $\sin\frac{\pi}{6}=\frac{1}{2}$."####)),
                                    ("why", Text(r####"Góc $\frac{5\pi}{6}$ và góc $\frac{\pi}{6}$ bù nhau. Sin của góc bù bằng sin của góc đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Côsin bằng $-\frac{\sqrt{3}}{2}$."####)),
                                    ("why", Text(r####"Cùng một cặp góc bù, côsin đổi dấu. Góc này ở góc phần tư thứ hai nên côsin âm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Sin bằng $\frac{1}{2}$ và côsin bằng $-\frac{\sqrt{3}}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(5*pi/6)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"cos(5*pi/6)"####)),
                                    ("expect", Text(r####"-sqrt(3)/2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin\frac{\pi}{2}$."####)),
                            ("answer", Text(r####"Sin bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/2)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cạnh cuối nằm trên trục tung dương của đường tròn đơn vị, nên tung độ bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\cos\frac{7\pi}{6}$."####)),
                            ("answer", Text(r####"Côsin bằng $-\frac{\sqrt{3}}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"cos(7*pi/6)"####)),
                                    ("expect", Text(r####"-sqrt(3)/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc này hơn $\pi$ và chưa tới $\frac{3\pi}{2}$, nên ở góc phần tư thứ ba, côsin âm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai góc $\frac{\pi}{3}$ và $\frac{7\pi}{3}$ có cùng sin hay không?"####)),
                            ("answer", Text(r####"Có, vì hai góc hơn nhau đúng $2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/3)-sin(7*pi/3)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thêm một vòng $2\pi$ không đổi tung độ trên đường tròn đơn vị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $\sin x=\frac35$ và $\frac{\pi}{2}<x<\pi$. Giá trị của $\cos x$ là bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $-\frac45$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-sqrt(1-Rational(3,5)**2)"####)),
                                    ("expect", Text(r####"Rational(-4,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ $\sin^2x+\cos^2x=1$ suy ra $\cos^2x=\frac{16}{25}$; góc thuộc góc phần tư thứ hai nên côsin mang dấu âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$-\frac45$"####),
                                    Text(r####"$\frac45$"####),
                                    Text(r####"$-\frac35$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính $\sin\frac{4\pi}{3}$ như sau: góc $\frac{4\pi}{3}$ có góc tham chiếu $\frac{\pi}{3}$ nên $\sin\frac{4\pi}{3}=\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Sin bằng $-\frac{\sqrt3}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(4*pi/3)"####)),
                                    ("expect", Text(r####"-sqrt(3)/2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sin(pi/3)+sin(4*pi/3)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc $\frac{4\pi}{3}$ nằm ở góc phần tư thứ ba, nơi tung độ âm, nên sin của nó là số âm. Bạn kia dùng góc tham chiếu nhưng quên dấu âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac{\sqrt3}{2}$"####),
                                    Text(r####"$-\frac{\sqrt3}{2}$"####),
                                    Text(r####"$-\frac12$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Trigonometric angles"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"trig"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Text(r####"unit-circle"####)),
                ]),
                Object(&[
                    ("id", Text(r####"cong-thuc"####)),
                    ("title", Text(r####"Công thức cộng, nhân đôi và biến đổi tổng thành tích"####)),
                    ("summary", Text(r####"Công thức cộng: $\sin(a+b)=\sin a\cos b+\cos a\sin b$. Nhân đôi: $\cos 2a=2\cos^2 a-1$. Tổng thành tích: $\sin a+\sin b=2\sin\frac{a+b}{2}\cos\frac{a-b}{2}$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin 75^\circ$ bằng công thức cộng của $45^\circ$ và $30^\circ$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Khai triển $\sin 45^\circ\cos 30^\circ+\cos 45^\circ\sin 30^\circ$."####)),
                                    ("why", Text(r####"Công thức cộng áp dụng đúng cho tổng hai góc. Mỗi số hạng là một tích sin với côsin."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giá trị bằng $\frac{\sqrt{6}+\sqrt{2}}{4}$."####)),
                                    ("why", Text(r####"Thay $\sin 45^\circ=\cos 45^\circ=\frac{\sqrt{2}}{2}$, $\cos 30^\circ=\frac{\sqrt{3}}{2}$ và $\sin 30^\circ=\frac{1}{2}$, rồi quy đồng mẫu $4$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Sin của $75^\circ$ bằng $\frac{\sqrt{6}+\sqrt{2}}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/4)*cos(pi/6)+cos(pi/4)*sin(pi/6)"####)),
                                    ("expect", Text(r####"(sqrt(6)+sqrt(2))/4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Dùng $\cos 2a=2\cos^2 a-1$ để tính $\cos\frac{\pi}{3}$ từ $\cos\frac{\pi}{6}$."####)),
                            ("answer", Text(r####"Côsin bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*cos(pi/6)**2-1"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân đôi góc $\frac{\pi}{6}$ được $\frac{\pi}{3}$. Công thức nhân đôi cho đúng côsin của góc mới."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin\frac{\pi}{3}+\sin\frac{\pi}{6}$ bằng biến đổi tổng thành tích, rồi đối chiếu giá trị."####)),
                            ("answer", Text(r####"Tổng bằng $\frac{\sqrt{3}+1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/3)+sin(pi/6)"####)),
                                    ("expect", Text(r####"(sqrt(3)+1)/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biến đổi tổng thành tích không đổi giá trị. Cộng trực tiếp hai sin cũng ra cùng một số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\sin\frac{\pi}{2}$ bằng công thức cộng của $\frac{\pi}{6}$ và $\frac{\pi}{3}$."####)),
                            ("answer", Text(r####"Sin bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/6)*cos(pi/3)+cos(pi/6)*sin(pi/3)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng hai góc là góc vuông. Công thức cộng phải ra sin của góc vuông."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $a$, $b$ là hai góc nhọn với $\sin a=\frac45$ và $\cos b=\frac{5}{13}$. Tính $\sin(a+b)$."####)),
                            ("answer", Text(r####"Giá trị bằng $\frac{56}{65}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,5)*Rational(5,13)+sqrt(1-Rational(4,5)**2)*sqrt(1-Rational(5,13)**2)"####)),
                                    ("expect", Text(r####"Rational(56,65)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai góc nhọn nên $\cos a=\frac35$ và $\sin b=\frac{12}{13}$, do đó $\sin(a+b)=\frac45\cdot\frac{5}{13}+\frac35\cdot\frac{12}{13}=\frac{56}{65}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính $\cos 2a$ khi $\sin a=\frac13$ như sau: $\cos 2a=2\sin^2a-1=\frac29-1=-\frac79$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Côsin bằng $\frac79$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-2*Rational(1,3)**2"####)),
                                    ("expect", Text(r####"Rational(7,9)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2*(1-Rational(1,3)**2)-1"####)),
                                    ("expect", Text(r####"Rational(7,9)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công thức nhân đôi theo sin là $\cos 2a=1-2\sin^2a=1-\frac29=\frac79$. Bạn kia đã dùng nhầm công thức $2\cos^2a-1$ cho $\sin a$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$-\frac79$"####),
                                    Text(r####"$\frac19$"####),
                                    Text(r####"$\frac79$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Addition, double-angle and sum-to-product formulas"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"trig"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"do-thi-lg"####)),
                    ("title", Text(r####"Hàm số lượng giác và đồ thị"####)),
                    ("summary", Text(r####"Hàm $y=\sin x$ có tập giá trị $[-1;1]$ và chu kỳ $2\pi$. Hàm $y=a\sin x$ với $a>0$ có giá trị lớn nhất $a$ và giá trị nhỏ nhất $-a$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tìm giá trị lớn nhất và giá trị nhỏ nhất của $y=2\sin x$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì $-1\le\sin x\le 1$, nhân với $2$ được $-2\le 2\sin x\le 2$."####)),
                                    ("why", Text(r####"Nhân một bất đẳng thức với số dương thì giữ chiều. Hệ số $2$ là biên độ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giá trị $2$ đạt khi $\sin x=1$, và $-2$ đạt khi $\sin x=-1$."####)),
                                    ("why", Text(r####"Cả hai mốc đều thuộc tập giá trị của sin, nên cả hai biên đều đạt được."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Giá trị lớn nhất bằng $2$ và giá trị nhỏ nhất bằng $-2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*sin(pi/2)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2*sin(3*pi/2)"####)),
                                    ("expect", Text(r####"-2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giá trị lớn nhất của $y=3\cos x$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị lớn nhất bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*cos(0)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Côsin đạt $1$, nên biên độ $3$ là giá trị lớn nhất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Chu kỳ của $y=\sin x$ bằng bao nhiêu radian?"####)),
                            ("answer", Text(r####"Chu kỳ bằng $2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(0)-sin(2*pi)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Sau một vòng $2\pi$, sin trở lại cùng giá trị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tập giá trị của $y=\sin x$ có chứa số $2$ không?"####)),
                            ("answer", Text(r####"Không chứa, vì sin chỉ nhận giá trị trong $[-1;1]$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solveset(sin(x)-2, x, S.Reals)"####)),
                                    ("expect", Text(r####"EmptySet"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phương trình $\sin x=2$ vô nghiệm trên số thực, nên $2$ không thuộc tập giá trị."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho hàm số $y=2\cos 3x-1$. Xét tính đúng sai của từng ý."####)),
                            ("answer", Text(r####"Ý a đúng, ý b đúng, ý c sai, ý d sai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*cos(3*(2*pi/3))-1"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Vì $-1\le\cos 3x\le1$ nên $y\in[-3;\ 1]$, chu kỳ là $\frac{2\pi}{3}$, hàm số là hàm chẵn và giá trị lớn nhất chỉ bằng $1$ chứ không bằng $2$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"truefalse"####)),
                                ("statements", List(&[
                                    Text(r####"Tập giá trị của hàm số là $[-3;\ 1]$."####),
                                    Text(r####"Hàm số tuần hoàn với chu kỳ $\frac{2\pi}{3}$."####),
                                    Text(r####"Hàm số là hàm lẻ."####),
                                    Text(r####"Giá trị lớn nhất của hàm số bằng $2$."####),
                                ])),
                                ("truth", List(&[
                                    Bool(true),
                                    Bool(true),
                                    Bool(false),
                                    Bool(false),
                                ])),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tìm giá trị lớn nhất của $y=3-2\cos x$ như sau: lấy $\cos x=1$ nên $y=3-2=1$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị lớn nhất bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3-2*cos(pi)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3-2*cos(0)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số của $\cos x$ là số âm, nên $y$ lớn nhất khi $\cos x=-1$, cho $y=3+2=5$. Bạn kia đã lấy $\cos x=1$, là lúc $y$ nhỏ nhất bằng $1$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$5$"####),
                                    Text(r####"$1$"####),
                                    Text(r####"$3$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Trigonometric functions and their graphs"####)),
                    ("figure", Text(r####"sine-curve"####)),
                    ("topicId", Text(r####"trig"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"pt-lg"####)),
                    ("title", Text(r####"Phương trình lượng giác"####)),
                    ("summary", Text(r####"Nếu $\sin\alpha=m$ với $m\in[-1;1]$ thì $\sin x=m$ có nghiệm tổng quát $x=\alpha+k\cdot 2\pi$ và $x=\pi-\alpha+k\cdot 2\pi$, $k\in\mathbb{Z}$. Nếu $\cos\alpha=m$ với $m\in[-1;1]$ thì $\cos x=m$ có nghiệm $x=\pm\alpha+k\cdot 2\pi$. Nếu $\tan\alpha=m$ thì $\tan x=m$ có nghiệm $x=\alpha+k\pi$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $\sin x=\frac{1}{2}$, với $\alpha=\frac{\pi}{6}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì $\sin\frac{\pi}{6}=\frac{1}{2}$, hai họ nghiệm là $x=\frac{\pi}{6}+k\cdot 2\pi$ và $x=\pi-\frac{\pi}{6}+k\cdot 2\pi$."####)),
                                    ("why", Text(r####"Công thức nghiệm tổng quát của sin gồm góc $\alpha$ và góc bù $\pi-\alpha$, mỗi họ cộng thêm bội của $2\pi$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Trên $[0;2\pi)$, hai nghiệm là $x=\frac{\pi}{6}$ và $x=\frac{5\pi}{6}$."####)),
                                    ("why", Text(r####"Lấy $k=0$ ở họ thứ nhất. Họ thứ hai với $k=0$ cho $\frac{5\pi}{6}$, vẫn nằm trong một vòng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nghiệm tổng quát là $x=\frac{\pi}{6}+k\cdot 2\pi$ và $x=\frac{5\pi}{6}+k\cdot 2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/6+2*pi)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sin(pi-pi/6)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $\sin x=\frac{\sqrt{2}}{2}$ với $\alpha=\frac{\pi}{4}$. Viết nghiệm tổng quát."####)),
                            ("answer", Text(r####"Hai họ là $x=\frac{\pi}{4}+k\cdot 2\pi$ và $x=\frac{3\pi}{4}+k\cdot 2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sin(pi/4+2*pi)"####)),
                                    ("expect", Text(r####"sqrt(2)/2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"sin(pi-pi/4)"####)),
                                    ("expect", Text(r####"sqrt(2)/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng công thức $x=\alpha+k\cdot 2\pi$ và $x=\pi-\alpha+k\cdot 2\pi$. Sin không đổi khi cộng $2\pi$ hoặc khi lấy góc bù."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $\cos x=\frac{1}{2}$ với $\alpha=\frac{\pi}{3}$."####)),
                            ("answer", Text(r####"Nghiệm tổng quát là $x=\pm\frac{\pi}{3}+k\cdot 2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"cos(pi/3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"cos(-pi/3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Côsin là hàm chẵn trên một vòng đối xứng qua trục hoành, nên cả $\alpha$ và $-\alpha$ đều là nghiệm, rồi cộng $k\cdot 2\pi$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $\tan x=1$ với $\alpha=\frac{\pi}{4}$."####)),
                            ("answer", Text(r####"Nghiệm tổng quát là $x=\frac{\pi}{4}+k\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"tan(pi/4)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"tan(pi/4+pi)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tang có chu kỳ $\pi$. Cộng thêm $k\pi$ vào một nghiệm cho toàn bộ nghiệm tổng quát."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $\sin 2x=\frac{\sqrt3}{2}$. Tính tổng các nghiệm thuộc đoạn $[0;\ \pi]$."####)),
                            ("answer", Text(r####"Tổng các nghiệm bằng $\frac{\pi}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"asin(sqrt(3)/2)/2+(pi-asin(sqrt(3)/2))/2"####)),
                                    ("expect", Text(r####"pi/2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $2x=\frac{\pi}{3}+k2\pi$ hoặc $2x=\frac{2\pi}{3}+k2\pi$ nên $x=\frac{\pi}{6}+k\pi$ hoặc $x=\frac{\pi}{3}+k\pi$; trong $[0;\ \pi]$ chỉ còn $\frac{\pi}{6}$ và $\frac{\pi}{3}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn giải $\cos x=-\frac12$ và viết nghiệm $x=\pm\frac{\pi}{3}+k\cdot 2\pi$ với $k$ nguyên. Nghiệm đúng là gì?"####)),
                            ("answer", Text(r####"Nghiệm là $x=\pm\frac{2\pi}{3}+k\cdot 2\pi$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"cos(2*pi/3)"####)),
                                    ("expect", Text(r####"-Rational(1,2)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"cos(pi/3)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $\cos\frac{2\pi}{3}=-\frac12$ nên $\alpha=\frac{2\pi}{3}$ và nghiệm là $x=\pm\frac{2\pi}{3}+k\cdot 2\pi$. Bạn kia đã dùng góc $\frac{\pi}{3}$ có côsin bằng $\frac12$, quên dấu âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$x=\pm\frac{\pi}{3}+k\cdot 2\pi$"####),
                                    Text(r####"$x=\pm\frac{2\pi}{3}+k\cdot 2\pi$"####),
                                    Text(r####"$x=\pm\frac{5\pi}{6}+k\cdot 2\pi$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Trigonometric equations"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"trig"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Trigonometry"####)),
        ]),
        Object(&[
            ("id", Text(r####"day-so"####)),
            ("title", Text(r####"Dãy số"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"cap-so"####)),
                    ("title", Text(r####"Cấp số cộng và cấp số nhân hữu hạn"####)),
                    ("summary", Text(r####"Cấp số cộng có $u_n=u_1+(n-1)d$ và $S_n=\frac{n}{2}(u_1+u_n)$. Cấp số nhân hữu hạn, khi $q\neq 1$, có $S_n=u_1\frac{1-q^n}{1-q}$. Tổng vô hạn không thuộc bài này."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cấp số cộng $u_1=3$, $d=4$. Tính $u_{10}$ và $S_{10}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số hạng thứ mười bằng $3+9\cdot 4=39$."####)),
                                    ("why", Text(r####"Từ hạng đầu đến hạng thứ mười có chín công sai."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tổng mười số hạng bằng $\frac{10}{2}(3+39)=210$."####)),
                                    ("why", Text(r####"Công thức tổng hai đầu dùng đúng mười số hạng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là $u_{10}=39$ và $S_{10}=210$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3+9*4"####)),
                                    ("expect", Text(r####"39"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"10*(3+39)/2"####)),
                                    ("expect", Text(r####"210"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cấp số nhân $u_1=2$, $q=3$. Tính $S_5$."####)),
                            ("answer", Text(r####"Tổng hữu hạn bằng $242$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(1-3**5)/(1-3)"####)),
                                    ("expect", Text(r####"242"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công bội khác $1$ nên dùng tổng hữu hạn. Chưa xét tổng vô hạn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cấp số cộng $u_1=2$, $d=3$. Tính $u_5$."####)),
                            ("answer", Text(r####"Số hạng thứ năm bằng $14$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+4*3"####)),
                                    ("expect", Text(r####"14"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số bước từ hạng đầu đến hạng thứ năm là bốn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $2+4+8+16$."####)),
                            ("answer", Text(r####"Tổng bốn số hạng bằng $30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*(1-2**4)/(1-2)"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đây là tổng hữu hạn của cấp số nhân, công bội bằng $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cấp số cộng $(u_n)$ có $u_1+u_5=14$ và $u_2\cdot u_4=45$, công sai $d>0$. Tìm $u_1$."####)),
                            ("answer", Text(r####"Số hạng đầu bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7-2*sqrt(49-45)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Vì $u_1+u_5=2u_3$ nên $u_3=7$; khi đó $u_2u_4=(7-d)(7+d)=49-d^2=45$ cho $d=2$ và $u_1=7-2d=3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cấp số cộng có $u_1=3$ và $d=2$. Một bạn tính $u_{10}=3+10\cdot2=23$ rồi $S_{10}=\frac{10}{2}(3+23)=130$. Kết quả đúng của $S_{10}$ là bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $120$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10*(3+(3+9*2))/2"####)),
                                    ("expect", Text(r####"120"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"3+9*2"####)),
                                    ("expect", Text(r####"21"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số hạng thứ mười là $u_{10}=u_1+9d=3+18=21$, không phải $3+10d$. Khi đó $S_{10}=\frac{10}{2}(3+21)=120$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$130$"####),
                                    Text(r####"$240$"####),
                                    Text(r####"$120$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Finite arithmetic and geometric sequences"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"sequence"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"don-dieu"####)),
                    ("title", Text(r####"Dãy tăng, dãy giảm và dãy bị chặn"####)),
                    ("summary", Text(r####"Dãy tăng khi $u_{n+1}>u_n$ với mọi số nguyên dương $n$, và dãy giảm khi $u_{n+1}<u_n$ với mọi $n$. Dãy bị chặn khi có cả một cận dưới và một cận trên không phụ thuộc $n$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Xét $u_n=1-\frac{1}{n}$. Dãy có tăng không, và có bị chặn không?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hiệu $u_{n+1}-u_n=\frac{1}{n(n+1)}>0$, nên dãy tăng."####)),
                                    ("why", Text(r####"Tử và mẫu đều dương với mọi số nguyên dương $n$. Dấu lớn hơn chặt đúng với định nghĩa dãy tăng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Với mọi $n\ge 1$, $0\le u_n<1$."####)),
                                    ("why", Text(r####"Số hạng đầu bằng $0$. Các số hạng sau dương và nhỏ hơn $1$, nên cả dãy nằm trong $[0;1)$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Dãy tăng và bị chặn, cụ thể $0\le u_n<1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/n-1/(n+1)"####)),
                                    ("expect", Text(r####"1/(n*(n+1))"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1-1/1"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Dãy $u_n=2+\frac{1}{n}$ tăng hay giảm?"####)),
                            ("answer", Text(r####"Dãy giảm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/n-1/(n+1)"####)),
                                    ("expect", Text(r####"1/(n*(n+1))"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu số hạng trước trừ số hạng sau dương, nên dãy đi xuống theo dấu nhỏ hơn chặt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy $u_n=n$. Với cận $4$, số hạng $u_5$ có vượt cận không?"####)),
                            ("answer", Text(r####"Có, $u_5=5$ lớn hơn $4$, nên cận $4$ không chặn được dãy."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5-4"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số hạng chính là chỉ số. Một cận bị một số hạng vượt qua thì không phải cận trên của cả dãy."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số hạng đầu của $u_n=1-\frac{1}{n}$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Số hạng đầu bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-1"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cận dưới $0$ đạt tại số hạng đầu, nên bất đẳng thức bên trái không chặt."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy $u_n=\frac{an+1}{n+2}$ với $a$ nguyên. Tìm giá trị nhỏ nhất của $a$ để dãy là dãy tăng."####)),
                            ("answer", Text(r####"Giá trị nhỏ nhất là $a=1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"floor(Rational(1,2))+1"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tính được $u_{n+1}-u_n=\frac{2a-1}{(n+2)(n+3)}$ nên dãy tăng khi $2a-1>0$, tức $a>\frac12$; số nguyên nhỏ nhất là $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn xét dãy $u_n=\frac{n+2}{n+1}$ và kết luận dãy tăng vì tử và mẫu cùng tăng. Kết luận nào đúng?"####)),
                            ("answer", Text(r####"Dãy giảm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,3)-Rational(3,2)"####)),
                                    ("expect", Text(r####"-Rational(1,6)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"1+Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(3,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $u_n=1+\frac{1}{n+1}$ và $\frac{1}{n+1}$ giảm khi $n$ tăng nên dãy giảm; chẳng hạn $u_1=\frac32>u_2=\frac43$. Tử và mẫu cùng tăng chưa đủ để kết luận về chiều biến thiên của thương."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"Dãy giảm, vì $u_n=1+\frac{1}{n+1}$"####),
                                    Text(r####"Dãy tăng, vì tử và mẫu cùng tăng"####),
                                    Text(r####"Dãy không tăng cũng không giảm, vì tử hơn mẫu một đơn vị"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Increasing, decreasing and bounded sequences"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"sequence"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-11"####)),
                    ("title", Text(r####"Dãy phần dư trong boosting"####)),
                    ("titleEn", Text(r####"Residual sequences in boosting"####)),
                    ("summary", Text(r####"Giả sử mỗi cây bù đúng một nửa phần dư hiện tại. Phần dư tạo thành cấp số nhân có công bội 1/2."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. So sánh hai tốc độ học trong mô phỏng với cùng số cây."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phần dư ban đầu là 24. Sau 3 cây, phần dư còn bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Sau cây đầu tiên, phần dư còn 12."####)),
                                    ("why", Text(r####"Lấy phần dư ban đầu làm số hạng ở bước 0."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 24 ÷ (2^3) = 3."####)),
                                    ("why", Text(r####"Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"24/2**3"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phần dư ban đầu là 12. Sau 1 cây, phần dư còn bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 6."####)),
                            ("why", Text(r####"Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 12 ÷ (2^1) = 6."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12/2**1"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Lấy phần dư ban đầu làm số hạng ở bước 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(6)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Phần dư ban đầu là 40. Sau 3 cây, phần dư còn bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 5."####)),
                            ("why", Text(r####"Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 40 ÷ (2^3) = 5."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"40/2**3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Lấy phần dư ban đầu làm số hạng ở bước 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Phần dư ban đầu là 96. Sau 5 cây, phần dư còn bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 3."####)),
                            ("why", Text(r####"Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 96 ÷ (2^5) = 3."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"96/2**5"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Lấy phần dư ban đầu làm số hạng ở bước 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(3)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Sequences"####)),
        ]),
        Object(&[
            ("id", Text(r####"gioi-han"####)),
            ("title", Text(r####"Giới hạn"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"gh-day"####)),
                    ("title", Text(r####"Giới hạn của dãy số"####)),
                    ("summary", Text(r####"Nếu $|q|<1$ thì dãy các tổng riêng của cấp số nhân $u_1+u_1q+u_1q^2+\cdots$ tiến tới $\frac{u_1}{1-q}$. Điều kiện $|q|<1$ là cần để tổng vô hạn ấy hữu hạn khi $u_1\neq 0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính tổng vô hạn $1+\frac{1}{2}+\frac{1}{4}+\cdots$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Công bội $q=\frac{1}{2}$ có trị tuyệt đối nhỏ hơn $1$."####)),
                                    ("why", Text(r####"Đây là điều kiện để các tổng riêng tiến tới một số hữu hạn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $\frac{1}{1-\frac{1}{2}}=2$."####)),
                                    ("why", Text(r####"Công thức tổng của dãy các tổng riêng. Số hạng đầu bằng $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tổng vô hạn bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1/(1-Rational(1,2))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"limit((Rational(1,2))**n, n, oo)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tổng vô hạn $3+\frac{3}{2}+\frac{3}{4}+\cdots$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tổng bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3/(1-Rational(1,2))"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Công bội một nửa có trị tuyệt đối nhỏ hơn $1$, nên dùng tổng của các tổng riêng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dãy $u_n=\frac{1}{n}$ tiến tới bao nhiêu?"####)),
                            ("answer", Text(r####"Dãy tiến tới $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(1/n, n, oo)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tử cố định và mẫu ra dương vô cực, nên thương tiến tới $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cấp số nhân $u_1=1$, $q=2$ có tổng vô hạn hữu hạn không?"####)),
                            ("answer", Text(r####"Không, vì $|2|=2$ không nhỏ hơn $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(2)<1"####)),
                                    ("expect", Text(r####"False"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điều kiện để tổng vô hạn hữu hạn là trị tuyệt đối của công bội nhỏ hơn $1$. Với công bội $2$, điều kiện này sai."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\lim\left(\sqrt{n^2+3n}-n\right)$."####)),
                            ("answer", Text(r####"Giới hạn bằng $\frac32$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(sqrt(n**2+3*n)-n, n, oo)"####)),
                                    ("expect", Text(r####"Rational(3,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân liên hợp được $\frac{3n}{\sqrt{n^2+3n}+n}=\frac{3}{\sqrt{1+\frac3n}+1}$, và biểu thức này tiến tới $\frac32$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn kết luận $\lim\frac{2n^2+1}{n^2+n}=+\infty$ vì tử và mẫu cùng tiến tới $+\infty$. Giới hạn đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Giới hạn bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((2*x**2+1)/(x**2+x), x, oo)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia cả tử và mẫu cho $n^2$ được $\frac{2+\frac{1}{n^2}}{1+\frac1n}$, tiến tới $\frac21=2$. Hai đại lượng cùng tiến tới vô cực chưa cho biết giới hạn của thương."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$+\infty$"####),
                                    Text(r####"$1$"####),
                                    Text(r####"$2$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Limits of sequences"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"limit"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"gh-ham"####)),
                    ("title", Text(r####"Giới hạn hàm số một bên và tại vô cực"####)),
                    ("summary", Text(r####"Giới hạn bên phải và bên trái là hai câu hỏi riêng. Giới hạn khi $x$ ra dương vô cực và khi $x$ ra âm vô cực cũng được tính riêng. Dạng $\frac{0}{0}$ cần rút nhân tử chung trước khi kết luận."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\lim_{x\to 2}\frac{x^2-4}{x-2}$ và $\lim_{x\to +\infty}\frac{2x+1}{x}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Với $x\neq 2$, thương thứ nhất bằng $x+2$, nên giới hạn tại $2$ bằng $4$."####)),
                                    ("why", Text(r####"Rút nhân tử $x-2$. Hàm $x+2$ liên tục tại $2$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Chia tử và mẫu của thương thứ hai cho $x$ được $2+\frac{1}{x}$, giới hạn phía dương vô cực bằng $2$."####)),
                                    ("why", Text(r####"Số hạng $\frac{1}{x}$ tiến tới $0$ khi $x$ ra dương vô cực. Phía này phải được nêu riêng."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Giới hạn tại $2$ bằng $4$. Giới hạn khi $x$ ra dương vô cực bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x**2-4)/(x-2), x, 2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"limit((2*x+1)/x, x, oo)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính giới hạn bên phải của $\frac{x-2}{|x-2|}$ tại $2$."####)),
                            ("answer", Text(r####"Giới hạn bên phải bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x-2)/Abs(x-2), x, 2, dir='+')"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bên phải của $2$, biểu thức trong trị tuyệt đối dương, nên thương bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính giới hạn bên trái của $\frac{x-2}{|x-2|}$ tại $2$."####)),
                            ("answer", Text(r####"Giới hạn bên trái bằng $-1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x-2)/Abs(x-2), x, 2, dir='-')"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Bên trái, trị tuyệt đối đổi dấu của hiệu, nên thương bằng $-1$. Hai giới hạn một bên khác nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $\lim_{x\to +\infty}\frac{2x+500}{x}$."####)),
                            ("answer", Text(r####"Giới hạn bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((2*x+500)/x, x, oo)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tách thành $2+\frac{500}{x}$. Phần phân số tiến tới $0$ khi $x$ ra dương vô cực."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tìm $a$ để $\lim_{x\to2}\frac{x^2+ax-6}{x-2}$ là một số hữu hạn, rồi tính giới hạn đó."####)),
                            ("answer", Text(r####"Có $a=1$ và giới hạn bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x**2+((6-4)/2)*x-6)/(x-2), x, 2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tử phải triệt tiêu tại $x=2$ nên $4+2a-6=0$ và $a=1$; khi đó $x^2+x-6=(x-2)(x+3)$ và giới hạn bằng $2+3=5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính $\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}{x}$ như sau: $\sqrt{x^2+1}\approx x$ khi $|x|$ lớn nên giới hạn bằng $1$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Giới hạn bằng $-1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(sqrt(x**2+1)/x, x, -oo)"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Với $x<0$ ta có $\sqrt{x^2+1}\approx|x|=-x$, nên tỉ số tiến tới $\frac{-x}{x}=-1$. Căn bậc hai luôn không âm, không thể xấp xỉ $x$ khi $x$ âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$-1$"####),
                                    Text(r####"$1$"####),
                                    Text(r####"$0$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"One-sided limits and limits at infinity"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"limit"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"lien-tuc"####)),
                    ("title", Text(r####"Hàm số liên tục"####)),
                    ("summary", Text(r####"Hàm số liên tục tại $x_0$ khi giới hạn tại $x_0$ tồn tại, hữu hạn và bằng giá trị hàm tại $x_0$. Đa thức liên tục tại mọi điểm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hàm $f(x)=x^2$ có liên tục tại $x=3$ không?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Giới hạn của $x^2$ khi $x$ tiến tới $3$ bằng $9$."####)),
                                    ("why", Text(r####"Đa thức có giới hạn tại mọi điểm hữu hạn bằng giá trị thay vào."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giá trị $f(3)$ cũng bằng $9$, nên hàm liên tục tại $3$."####)),
                                    ("why", Text(r####"Điều kiện đủ là giới hạn bằng đúng giá trị hàm. Cả hai vế đều bằng $9$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hàm liên tục tại $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(x**2, x, 3)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $f(2)$ với $f(x)=x+1$, rồi so với giới hạn tại $2$."####)),
                            ("answer", Text(r####"Cả giá trị hàm và giới hạn đều bằng $3$, nên hàm liên tục tại $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(x+1, x, 2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giới hạn của đa thức bậc nhất bằng giá trị thay vào điểm đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giới hạn của $\frac{x^2-1}{x-1}$ khi $x$ tiến tới $1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Giới hạn bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x**2-1)/(x-1), x, 1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Rút nhân tử $x-1$ khi $x$ khác $1$. Hàm $x+1$ cho giới hạn $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hàm hằng $f(x)=4$ có liên tục tại $0$ không?"####)),
                            ("answer", Text(r####"Có, vì giới hạn và giá trị hàm đều bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(4, x, 0)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hằng số không đổi khi $x$ tiến tới $0$, nên giới hạn bằng chính hằng số đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hàm số $f(x)=\frac{x^2-x-6}{x-3}$ khi $x\ne3$ và $f(3)=2m+1$. Tìm $m$ để $f$ liên tục tại $x=3$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $m=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(2*m+1-limit((x**2-x-6)/(x-3), x, 3), m))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Với $x\ne3$ ta có $f(x)=x+2$ nên giới hạn tại $3$ bằng $5$; liên tục khi $2m+1=5$, tức $m=2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hàm số $f(x)=\frac{x^2-4}{x-2}$ khi $x\ne2$ và $f(2)=m$. Một bạn tính $\lim_{x\to2}f(x)=\lim(x-2)=0$ nên chọn $m=0$ để $f$ liên tục tại $2$. Giá trị đúng của $m$ là bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị cần tìm là $m=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((x**2-4)/(x-2), x, 2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $x^2-4=(x-2)(x+2)$ nên $f(x)=x+2$ với $x\ne2$ và giới hạn tại $2$ bằng $4$. Hàm liên tục khi $m=4$; bạn kia đã rút gọn sai thành $x-2$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$m=0$"####),
                                    Text(r####"$m=4$"####),
                                    Text(r####"$m=2$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Continuous functions"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"limit"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Limits"####)),
        ]),
        Object(&[
            ("id", Text(r####"mu-log"####)),
            ("title", Text(r####"Hàm số mũ và logarit"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"phep-tinh-log"####)),
                    ("title", Text(r####"Phép tính mũ và logarit"####)),
                    ("summary", Text(r####"Với $a>0$, $a\neq 1$ và $b>0$, $\log_a b=\frac{\ln b}{\ln a}$. Đặc biệt $\log_a(a^n)=n$. Lũy thừa $a^m\cdot a^n=a^{m+n}$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\log_3 81$ và $2^5$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì $81=3^4$, logarit bằng $4$."####)),
                                    ("why", Text(r####"Định nghĩa: cơ số $3$ mũ $4$ ra đúng $81$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Lũy thừa $2^5$ bằng $32$."####)),
                                    ("why", Text(r####"Năm thừa số $2$ nhân với nhau. Đây là phép tính mũ, chưa phải phương trình."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Logarit bằng $4$ và lũy thừa bằng $32$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"log(81)/log(3)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2**5"####)),
                                    ("expect", Text(r####"32"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $\log_2 32$."####)),
                            ("answer", Text(r####"Logarit bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"log(32)/log(2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Vì $32=2^5$, định nghĩa logarit trả lại đúng số mũ."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $3^2\cdot 3^3$."####)),
                            ("answer", Text(r####"Tích bằng $3^5=243$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3**2*3**3"####)),
                                    ("expect", Text(r####"243"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng cơ số thì cộng số mũ. Năm thừa số $3$ cho $243$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $9^{\frac{1}{2}}$."####)),
                            ("answer", Text(r####"Căn bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"9**Rational(1,2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Lũy thừa $\frac{1}{2}$ là căn bậc hai số học, lấy giá trị không âm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $a=\log_23$. Biểu diễn $\log_{12}18$ theo $a$."####)),
                            ("answer", Text(r####"Ta có $\log_{12}18=\frac{1+2a}{2+a}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"floor(10**6*log(18)/log(12))"####)),
                                    ("expect", Text(r####"floor(10**6*(1+2*log(3,2))/(2+log(3,2)))"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đổi sang cơ số $2$: $\log_218=1+2\log_23=1+2a$ và $\log_212=2+\log_23=2+a$, nên thương là $\frac{1+2a}{2+a}$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac{1+2a}{2+a}$"####),
                                    Text(r####"$\frac{2+a}{1+2a}$"####),
                                    Text(r####"$\frac{1+a}{2+a}$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính $\log_3 18-\log_3 2$ như sau: $\log_3 18-\log_3 2=\frac{\log_3 18}{\log_3 2}=\log_2 18$. Giá trị đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"log(Rational(18,2), 3)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"simplify(log(18,3)-log(2,3))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu hai logarit cùng cơ số bằng logarit của thương: $\log_3\frac{18}{2}=\log_39=2$. Công thức đổi cơ số dùng cho một logarit, không dùng cho hiệu của hai logarit."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\log_2 18$"####),
                                    Text(r####"$16$"####),
                                    Text(r####"$2$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Working with powers and logarithms"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"exp"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"ham-mu"####)),
                    ("title", Text(r####"Hàm số mũ và hàm số logarit"####)),
                    ("summary", Text(r####"Hàm $y=a^x$ với $a>1$ đồng biến trên $\mathbb{R}$. Hàm $y=\log_a x$ với $a>1$ xác định khi $x>0$ và cũng đồng biến. Hai hàm này đảo nhau trên miền tương ứng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $2^3$ và $\log_2 8$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Lũy thừa $2^3$ bằng $8$."####)),
                                    ("why", Text(r####"Ba thừa số $2$ nhân lại. Điểm này nằm trên đồ thị hàm mũ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Logarit $\log_2 8$ bằng $3$."####)),
                                    ("why", Text(r####"Hàm logarit cơ số $2$ đảo hàm mũ cơ số $2$, nên trả lại đúng số mũ $3$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai giá trị là $8$ và $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2**3"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"log(8)/log(2)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $5^0$."####)),
                            ("answer", Text(r####"Giá trị bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5**0"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mọi cơ số dương khác $0$ mũ $0$ bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Số $\log_2 \frac{1}{2}$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Logarit bằng $-1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"log(Rational(1,2))/log(2)"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Vì $2^{-1}$ bằng $\frac{1}{2}$. Đối số vẫn dương nên logarit xác định."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $10^2$."####)),
                            ("answer", Text(r####"Giá trị bằng $100$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10**2"####)),
                                    ("expect", Text(r####"100"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai thừa số $10$ cho một trăm. Điểm $(2;100)$ thuộc đồ thị hàm mũ cơ số $10$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hàm số $y=\log_3(x^2-2x+m)$ có tập xác định là $\mathbb{R}$ khi và chỉ khi $m$ thỏa điều kiện nào?"####)),
                            ("answer", Text(r####"Điều kiện là $m>1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(2**2-4*m, m))"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cần $x^2-2x+m>0$ với mọi $x$, tức $\Delta'=1-m<0$; với $m=1$ biểu thức bằng $(x-1)^2$ vẫn bằng $0$ tại $x=1$ nên phải loại."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$m>1$"####),
                                    Text(r####"$m\ge1$"####),
                                    Text(r####"$m<1$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tìm tập xác định của $y=\log_2(x^2-4x+3)$: giải $x^2-4x+3>0$ rồi kết luận $1<x<3$. Tập xác định đúng là gì?"####)),
                            ("answer", Text(r####"Tập xác định là $(-\infty;\ 1)\cup(3;\ +\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(x**2-4*x+3, x))"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2**2-4*2+3"####)),
                                    ("expect", Text(r####"-1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tam thức $x^2-4x+3=(x-1)(x-3)$ dương khi $x<1$ hoặc $x>3$, tức nằm ngoài khoảng hai nghiệm. Khoảng $(1;\ 3)$ là nơi tam thức âm."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$(-\infty;\ 1)\cup(3;\ +\infty)$"####),
                                    Text(r####"$(1;\ 3)$"####),
                                    Text(r####"$(-\infty;\ 1]\cup[3;\ +\infty)$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Exponential and logarithmic functions"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"exp"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"pt-log"####)),
                    ("title", Text(r####"Phương trình và bất phương trình mũ, logarit"####)),
                    ("summary", Text(r####"Với cơ số lớn hơn $1$, hàm mũ và hàm logarit đồng biến, nên bất phương trình giữ chiều khi đặt cùng một hàm ở hai vế. Phương trình $\log_a x=b$ cần $x>0$ và có nghiệm $x=a^b$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $2^x=8$ và $\log_2 x=3$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì $8=2^3$, nghiệm của phương trình mũ là $x=3$."####)),
                                    ("why", Text(r####"Hàm mũ cơ số $2$ đơn ánh, nên số mũ được xác định duy nhất."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Nghiệm của phương trình logarit là $x=2^3=8$."####)),
                                    ("why", Text(r####"Đối số phải dương. Giá trị $8$ dương và đúng là lũy thừa cơ số $2$ mũ $3$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phương trình mũ có nghiệm $x=3$. Phương trình logarit có nghiệm $x=8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(2**x-8, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"solve(log(x)/log(2)-3, x)[0]"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $2^x>4$."####)),
                            ("answer", Text(r####"Tập nghiệm là $(2;+\infty)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve_univariate_inequality(2**x-4>0, x, relational=False)"####)),
                                    ("expect", Text(r####"Interval.open(2, oo)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cơ số lớn hơn $1$ nên hàm mũ đồng biến. Bất phương trình chặt loại nghiệm $x=2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $\log_3 x=2$."####)),
                            ("answer", Text(r####"Nghiệm là $x=9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(log(x)/log(3)-2, x)[0]"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đối số $9$ dương. Cơ số $3$ mũ $2$ bằng $9$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $3^x=1$."####)),
                            ("answer", Text(r####"Nghiệm là $x=0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3**x-1, x)[0]"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mọi cơ số dương khác $1$ mũ $0$ bằng $1$, và đây là nghiệm duy nhất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải phương trình $\log_2(x-1)+\log_2(x+1)=3$."####)),
                            ("answer", Text(r####"Nghiệm là $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(x**2-1-2**3, x))"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điều kiện $x>1$; gộp logarit được $x^2-1=8$ nên $x=3$ hoặc $x=-3$, và $x=-3$ không thỏa điều kiện."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn giải $\log_{\frac12}x>1$ như sau: giữ nguyên chiều bất phương trình nên $x>\frac12$. Tập nghiệm đúng là gì?"####)),
                            ("answer", Text(r####"Tập nghiệm là $\left(0;\ \frac12\right)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"log(Rational(1,4), Rational(1,2))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"log(1, Rational(1,2))"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cơ số $\frac12$ nằm giữa $0$ và $1$ nên hàm logarit nghịch biến và bất phương trình đổi chiều: $x<\left(\frac12\right)^1=\frac12$. Kết hợp điều kiện $x>0$ được $0<x<\frac12$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\left(\frac12;\ +\infty\right)$"####),
                                    Text(r####"$\left(0;\ \frac12\right)$"####),
                                    Text(r####"$\left(-\infty;\ \frac12\right)$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Exponential and logarithmic equations and inequalities"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"exp"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-11"####)),
                    ("title", Text(r####"Từ logarit đến trọng số Softmax"####)),
                    ("titleEn", Text(r####"From logarithms to softmax weights"####)),
                    ("summary", Text(r####"Với nhiệt độ 1, Softmax lấy hàm mũ cơ số e của từng điểm rồi chia cho tổng các giá trị mũ. Cộng cùng một hằng số vào mọi điểm không làm đổi tỉ lệ."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Giữ q dương rồi tăng nhiệt độ. Theo dõi trọng số lớn nhất."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai điểm là ln(3) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai giá trị mũ là 3 và 1, tổng bằng 4."####)),
                                    ("why", Text(r####"Với số dương a, exp(ln(a)) = a."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 100 × 3 ÷ (3+1) = 75."####)),
                                    ("why", Text(r####"Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 75 %."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*3/(3+1)"####)),
                                    ("expect", Text(r####"75"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai điểm là ln(1) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 50 %."####)),
                            ("why", Text(r####"Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 1 ÷ (1+1) = 50."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*1/(1+1)"####)),
                                    ("expect", Text(r####"50"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Với số dương a, exp(ln(a)) = a."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai điểm là ln(2) và ln(8). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 20 %."####)),
                            ("why", Text(r####"Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 2 ÷ (2+8) = 20."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*2/(2+8)"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Với số dương a, exp(ln(a)) = a."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai điểm là ln(7) và ln(13). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số."####)),
                            ("answer", Text(r####"Kết quả là 35 %."####)),
                            ("why", Text(r####"Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 7 ÷ (7+13) = 35."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"100*7/(7+13)"####)),
                                    ("expect", Text(r####"35"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Với số dương a, exp(ln(a)) = a."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(35)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Exponential and logarithmic functions"####)),
        ]),
        Object(&[
            ("id", Text(r####"dao-ham"####)),
            ("title", Text(r####"Đạo hàm"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"dinh-nghia-dh"####)),
                    ("title", Text(r####"Định nghĩa đạo hàm"####)),
                    ("summary", Text(r####"Đạo hàm của $f$ tại $x_0$ là giới hạn của $\frac{f(x_0+h)-f(x_0)}{h}$ khi $h$ tiến tới $0$, nếu giới hạn đó hữu hạn. Hằng số có đạo hàm bằng $0$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính đạo hàm của $f(x)=x^2$ tại $x=3$ bằng định nghĩa."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tỉ số là $\frac{(3+h)^2-9}{h}=6+h$ khi $h\neq 0$."####)),
                                    ("why", Text(r####"Khai triển bình phương rồi rút $h$ ở tử và mẫu. Bước này đúng trước khi lấy giới hạn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Giới hạn khi $h$ tiến tới $0$ bằng $6$."####)),
                                    ("why", Text(r####"Phần $h$ tiến tới $0$. Giới hạn hữu hạn này chính là đạo hàm tại $3$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đạo hàm tại $3$ bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(((3+h)**2-9)/h, h, 0)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của hằng số $5$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(5, x)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hằng số có đạo hàm bằng $0$, vì tỉ số gia không đổi khi biến tăng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x^2$ tại $x=1$, tính bằng định nghĩa, bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(((1+h)**2-1)/h, h, 0)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng cách rút $h$ trong tỉ số gia, rồi cho $h$ tiến tới $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x$ tại mọi điểm bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x, x)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tỉ số gia của hàm đồng nhất bằng $1$ với mọi số gia khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Dùng định nghĩa, tính đạo hàm của $f(x)=\frac1x$ tại $x=2$."####)),
                            ("answer", Text(r####"Đạo hàm bằng $-\frac14$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit((1/(2+h)-1/2)/h, h, 0)"####)),
                                    ("expect", Text(r####"Rational(-1,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $\frac{f(2+h)-f(2)}{h}=\frac{\frac{1}{2+h}-\frac12}{h}=\frac{-1}{2(2+h)}$, và khi $h\to0$ giá trị này tiến tới $-\frac14$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính đạo hàm của $f(x)=x^2$ tại $x=1$ bằng định nghĩa: $\frac{(1+h)^2-1}{h}=\frac{1+h^2-1}{h}=h$, tiến tới $0$ khi $h\to0$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"limit(((1+x)**2-1)/x, x, 0)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Phải khai triển $(1+h)^2=1+2h+h^2$, nên tử số là $2h+h^2$ và thương bằng $2+h$, tiến tới $2$. Bạn kia đã bỏ mất số hạng $2h$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$2$"####),
                                    Text(r####"$0$"####),
                                    Text(r####"$1$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Definition of the derivative"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"derivative"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tich-thuong"####)),
                    ("title", Text(r####"Đạo hàm của tích, thương và hàm hợp"####)),
                    ("summary", Text(r####"Đạo hàm của tích $uv$ là $u'v+uv'$. Đạo hàm của thương $\frac{u}{v}$ là $\frac{u'v-uv'}{v^2}$ khi $v\neq 0$. Hàm hợp $f(g(x))$ có đạo hàm $f'(g(x))g'(x)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính đạo hàm của $(2x+1)^2$ tại $x=1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm hàm hợp bằng $2(2x+1)\cdot 2=4(2x+1)$."####)),
                                    ("why", Text(r####"Đạo hàm phía ngoài theo hàm trong, rồi nhân với đạo hàm của hàm trong."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tại $x=1$, đạo hàm bằng $4\cdot 3=12$."####)),
                                    ("why", Text(r####"Thay hoành độ sau khi đã có công thức đạo hàm. Không thay số trước khi đạo hàm."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đạo hàm tại $1$ bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff((2*x+1)**2, x).subs(x,1)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $x\cdot x$ tại $x=2$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x*x, x).subs(x,2)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Quy tắc tích cho $1\cdot x+x\cdot 1=2x$. Tại $2$, giá trị bằng $4$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $\frac{x}{x+1}$ tại $x=1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $\frac{1}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x/(x+1), x).subs(x,1)"####)),
                                    ("expect", Text(r####"Rational(1,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Quy tắc thương. Mẫu $x+1$ tại $x=1$ khác $0$ nên đạo hàm tồn tại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $(x^2+1)^3$ tại $x=0$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff((x**2+1)**3, x).subs(x,0)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm hợp có thừa số $2x$ từ đạo hàm hàm trong. Thừa số này bằng $0$ tại $x=0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $f(x)=\frac{ax+1}{x-1}$. Tìm $a$ để $f'(2)=-4$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $a=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve(diff((a*x+1)/(x-1), x).subs(x, 2)+4, a))"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm của thương cho $f'(x)=\frac{a(x-1)-(ax+1)}{(x-1)^2}=\frac{-a-1}{(x-1)^2}$, nên $f'(2)=-a-1=-4$ và $a=3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính $y'(1)$ của $y=\frac{x^2}{x+1}$ như sau: $y'=\frac{2x(x+1)-x^2}{x+1}$ nên $y'(1)=\frac{4-1}{2}=\frac32$. Kết quả đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $\frac34$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**2/(x+1), x).subs(x, 1)"####)),
                                    ("expect", Text(r####"Rational(3,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu của đạo hàm thương phải là $v^2=(x+1)^2$, nên $y'(1)=\frac{4-1}{2^2}=\frac34$. Bạn kia đã quên bình phương mẫu."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac32$"####),
                                    Text(r####"$\frac34$"####),
                                    Text(r####"$\frac54$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Derivatives of products, quotients and composite functions"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"derivative"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"dh-lg-mu"####)),
                    ("title", Text(r####"Đạo hàm lượng giác, mũ và logarit"####)),
                    ("summary", Text(r####"Đạo hàm của $\sin x$ là $\cos x$, của $\cos x$ là $-\sin x$. Đạo hàm của $e^x$ là $e^x$. Đạo hàm của $\ln x$ trên $(0;+\infty)$ là $\frac{1}{x}$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính đạo hàm của $\sin x$ tại $0$ và đạo hàm của $\ln x$ tại $1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm của $\sin x$ tại $0$ bằng $\cos 0=1$."####)),
                                    ("why", Text(r####"Công thức đạo hàm sin là côsin. Côsin của $0$ bằng $1$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Đạo hàm của $\ln x$ tại $1$ bằng $\frac{1}{1}=1$."####)),
                                    ("why", Text(r####"Điểm $1$ thuộc miền $(0;+\infty)$. Đạo hàm là nghịch đảo của đối số."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cả hai đạo hàm đều bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(sin(x), x).subs(x,0)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"diff(log(x), x).subs(x,1)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $\cos x$ tại $0$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(cos(x), x).subs(x,0)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm của côsin là trừ sin. Sin của $0$ bằng $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $e^x$ tại $0$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(exp(x), x).subs(x,0)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm mũ cơ số $e$ có đạo hàm trùng chính nó. Giá trị tại $0$ bằng $1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm của $\ln x$ tại $e$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm bằng $\frac{1}{e}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(log(x), x).subs(x, E)"####)),
                                    ("expect", Text(r####"1/E"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đối số $e$ dương. Đạo hàm là nghịch đảo của đối số đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính đạo hàm của $y=\ln(\sin x)$ tại $x=\frac{\pi}{6}$."####)),
                            ("answer", Text(r####"Đạo hàm bằng $\sqrt3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(log(sin(x)), x).subs(x, pi/6)"####)),
                                    ("expect", Text(r####"sqrt(3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm hàm hợp cho $y'=\frac{\cos x}{\sin x}=\cot x$, và $\cot\frac{\pi}{6}=\sqrt3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn tính đạo hàm của $y=\sin 3x$ là $y'=\cos 3x$. Giá trị đúng của $y'(0)$ là bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm tại $0$ bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(sin(3*x), x).subs(x, 0)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hàm hợp có $y'=\cos 3x\cdot(3x)'=3\cos 3x$, nên $y'(0)=3$. Bạn kia đã quên nhân với đạo hàm của $3x$ nên ra $1$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$1$"####),
                                    Text(r####"$-3$"####),
                                    Text(r####"$3$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Derivatives of trigonometric, exponential and logarithmic functions"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"derivative"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"cap-hai"####)),
                    ("title", Text(r####"Đạo hàm cấp hai và tiếp tuyến"####)),
                    ("summary", Text(r####"Đạo hàm cấp hai là đạo hàm của đạo hàm cấp một. Tiếp tuyến của đồ thị tại điểm có hoành độ $x_0$ là $y=f(x_0)+f'(x_0)(x-x_0)$, khi $f'(x_0)$ tồn tại."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $f(x)=x^2$. Viết tiếp tuyến tại $x=1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ta có $f(1)=1$ và $f'(1)=2$."####)),
                                    ("why", Text(r####"Đạo hàm của $x^2$ là $2x$. Thay hoành độ $1$ vào cả hàm và đạo hàm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tiếp tuyến là $y=1+2(x-1)$, tức $y=2x-1$."####)),
                                    ("why", Text(r####"Công thức tiếp tuyến dùng đúng giá trị hàm và đúng hệ số góc tại điểm đó."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tiếp tuyến là $y=2x-1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**2, x).subs(x,1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đạo hàm cấp hai của $x^3-3x$ tại $x=1$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Đạo hàm cấp hai bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x, x, 2).subs(x,1)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đạo hàm cấp một là $3x^2-3$. Đạo hàm tiếp của $3x^2$ là $6x$, và tại $1$ bằng $6$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tiếp tuyến của $y=x^2$ tại $x=1$ có hệ số góc bao nhiêu?"####)),
                            ("answer", Text(r####"Hệ số góc bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**2, x).subs(x,1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số góc của tiếp tuyến là đạo hàm tại hoành độ của tiếp điểm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Thay $x=1$ vào tiếp tuyến $y=2x-1$. Tung độ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tung độ bằng $1$, trùng tung độ của đồ thị tại tiếp điểm."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*1-1"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tiếp tuyến và đồ thị cắt nhau tại tiếp điểm, nên cùng một tung độ tại hoành độ đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $y=x^3-3x^2+2$. Tính hệ số góc của tiếp tuyến tại điểm có $y''=0$."####)),
                            ("answer", Text(r####"Hệ số góc bằng $-3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x**2+2, x).subs(x, Max(*solve(diff(x**3-3*x**2+2, x, 2), x)))"####)),
                                    ("expect", Text(r####"-3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $y''=6x-6=0$ tại $x=1$, và $y'=3x^2-6x$ cho $y'(1)=-3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một bạn viết tiếp tuyến của $y=x^3-3x$ tại $x=2$ là $y=9(x-2)$, tức $y=9x-18$. Phương trình đúng là gì?"####)),
                            ("answer", Text(r####"Tiếp tuyến là $y=9x-16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"diff(x**3-3*x, x).subs(x, 2)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"2**3-3*2"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tiếp tuyến là $y=f(2)+f'(2)(x-2)$ với $f(2)=8-6=2$ và $f'(2)=3\cdot4-3=9$, nên $y=9(x-2)+2=9x-16$. Bạn kia đã bỏ số hạng $f(2)$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$y=9x-18$"####),
                                    Text(r####"$y=9x-16$"####),
                                    Text(r####"$y=3x-4$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Second derivatives and tangent lines"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"derivative"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Derivatives"####)),
        ]),
        Object(&[
            ("id", Text(r####"khong-gian"####)),
            ("title", Text(r####"Quan hệ song song và vuông góc trong không gian"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"song-song"####)),
                    ("title", Text(r####"Quan hệ song song"####)),
                    ("summary", Text(r####"Nếu mặt phẳng $(P)$ chứa một đường thẳng song song với đường thẳng $d$ và $d$ không nằm trong $(P)$ thì $d$ song song với $(P)$. Hai mặt phẳng phân biệt không có điểm chung thì song song. Trong tam giác, đường trung bình song song với cạnh thứ ba và bằng nửa cạnh ấy."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Trên các cạnh $SA$ và $SB$ của tam giác $SAB$, lấy $M$ và $N$ lần lượt là trung điểm. Biết $AB=8$. Tính $MN$ và nêu quan hệ của $MN$ với $AB$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đoạn $MN$ là đường trung bình của tam giác $SAB$."####)),
                                    ("why", Text(r####"Hai đầu mút là trung điểm của hai cạnh. Đường trung bình nằm trong mặt phẳng của tam giác."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Vậy $MN$ song song với $AB$ và $MN=\frac{8}{2}=4$."####)),
                                    ("why", Text(r####"Đường trung bình song song với cạnh thứ ba và có độ dài bằng nửa cạnh đó."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Đoạn $MN$ song song với $AB$ và dài $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường trung bình của tam giác có cạnh đáy $10$. Đường đó dài bao nhiêu?"####)),
                            ("answer", Text(r####"Đường trung bình dài $5$ và song song với đáy."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10/2"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Độ dài đường trung bình bằng nửa cạnh thứ ba. Quan hệ song song đi cùng hệ thức độ dài này."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mặt phẳng $(P)$ chứa đường $a$. Đường $d$ song song với $a$ và không nằm trong $(P)$. Đường $d$ và mặt phẳng $(P)$ song song hay cắt nhau?"####)),
                            ("answer", Text(r####"Đường $d$ song song với $(P)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"8/2"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một đường song song với một đường nằm trong mặt phẳng, và không nằm trong mặt phẳng đó, thì song song với mặt phẳng. Số $4$ là độ dài đường trung bình ứng với cạnh $8$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $AB=12$ và $M, N$ là trung điểm của $SA, SB$. Tính $MN$."####)),
                            ("answer", Text(r####"Đoạn $MN$ dài $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"12/2"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng định lí đường trung bình trong mặt phẳng của tam giác $SAB$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Parallel lines and planes"####)),
                    ("figure", Text(r####"prism"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"vuong-goc"####)),
                    ("title", Text(r####"Quan hệ vuông góc"####)),
                    ("summary", Text(r####"Đường thẳng vuông góc với mặt phẳng khi nó vuông góc với hai đường cắt nhau nằm trong mặt phẳng. Định lí ba đường vuông góc: nếu $AH$ vuông góc với mặt phẳng, $H$ thuộc mặt phẳng, và một đường $d$ của mặt phẳng đi qua $B$ thì $d$ vuông góc với $AB$ khi và chỉ khi $d$ vuông góc với hình chiếu $HB$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Đường $AH$ vuông góc với mặt phẳng tại $H$, $HB$ nằm trong mặt phẳng, $AH=6$ và $HB=8$. Tính $AB$. Nếu đường $d$ trong mặt phẳng đi qua $B$ và vuông góc với $HB$, $d$ quan hệ thế nào với $AB$?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tam giác $AHB$ vuông tại $H$, nên $AB=\sqrt{6^2+8^2}=10$."####)),
                                    ("why", Text(r####"Đường vuông góc với mặt phẳng thì vuông góc với mọi đường của mặt phẳng đi qua chân đường vuông góc, trong đó có $HB$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Đường $d$ vuông góc với $AB$."####)),
                                    ("why", Text(r####"Định lí ba đường vuông góc: $d$ vuông góc với hình chiếu $HB$ nên $d$ vuông góc với đường xiên $AB$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Độ dài $AB$ bằng $10$, và $d$ vuông góc với $AB$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(6**2+8**2)"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $AH$ vuông góc với mặt phẳng, $AH=5$ và $HB=12$. Tính $AB$."####)),
                            ("answer", Text(r####"Độ dài $AB$ bằng $13$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(5**2+12**2)"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tam giác $AHB$ vuông tại chân đường vuông góc. Cạnh xiên là cạnh huyền."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $AH=9$ và $AB=15$, với $AH$ vuông góc mặt phẳng, hình chiếu $HB$ dài bao nhiêu?"####)),
                            ("answer", Text(r####"Hình chiếu $HB$ dài $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(15**2-9**2)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ tam giác vuông tại $H$, bình phương hình chiếu bằng hiệu hai bình phương còn lại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đường $d$ trong mặt đáy vuông góc với hình chiếu $HB$. Theo định lí ba đường vuông góc, $d$ có vuông góc với $AB$ không?"####)),
                            ("answer", Text(r####"Có. Điều kiện vuông góc với hình chiếu là điều kiện cần và đủ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(8**2+15**2)"####)),
                                    ("expect", Text(r####"17"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một bộ số $8$, $15$, $17$ chỉ xác nhận tam giác vuông của đường xiên. Kết luận vuông góc giữa $d$ và $AB$ là nội dung định lí."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Perpendicular lines and planes"####)),
                    ("figure", Text(r####"cube"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"goc-kc"####)),
                    ("title", Text(r####"Góc nhị diện và khoảng cách"####)),
                    ("summary", Text(r####"Góc phẳng của góc nhị diện là góc tạo bởi hai đường thẳng cùng vuông góc với giao tuyến tại một điểm trên giao tuyến, mỗi đường nằm trong một mặt. Khoảng cách giữa hai mặt đáy song song của một lăng trụ bằng chiều cao của lăng trụ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp đều có đáy là hình vuông cạnh $4$, chân đường cao $O$ là tâm đáy và $SO=2$. Gọi $M$ là trung điểm của một cạnh đáy, nên $OM=2$. Tính tang của góc phẳng của nhị diện giữa mặt bên và mặt đáy, biết góc phẳng đó là góc $\widehat{SMO}$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì $SO$ vuông góc với đáy và $OM$ vuông góc với cạnh đáy tại $M$, góc $\widehat{SMO}$ là một góc phẳng của nhị diện."####)),
                                    ("why", Text(r####"Đường $OM$ và đường $SM$ cùng vuông góc với giao tuyến tại $M$, mỗi đường nằm trong một mặt."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tam giác $SOM$ vuông tại $O$, nên $\tan\widehat{SMO}=\frac{SO}{OM}=\frac{2}{2}=1$. Góc bằng $45^\circ$."####)),
                                    ("why", Text(r####"Cạnh đối của góc tại $M$ là $SO$, cạnh kề là $OM$. Tang bằng $1$ cho góc $45^\circ$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tang của góc phẳng bằng $1$, nên góc nhị diện bằng $45^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"atan(2/2)"####)),
                                    ("expect", Text(r####"pi/4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cùng hình chóp, nếu $SO=6$ và $OM=3$, tang của góc phẳng bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tang bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6/3"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tang của góc phẳng bằng chiều cao chia cho khoảng cách từ tâm đáy đến cạnh đáy."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Lăng trụ có hai đáy song song và chiều cao $9$. Khoảng cách giữa hai mặt đáy bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng cách bằng $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(9)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khoảng cách giữa hai mặt phẳng song song của hai đáy chính là chiều cao hạ vuông góc xuống đáy kia."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $SO=OM=5$, góc phẳng $\widehat{SMO}$ bằng bao nhiêu độ?"####)),
                            ("answer", Text(r####"Góc bằng $45^\circ$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"atan(5/5)"####)),
                                    ("expect", Text(r####"pi/4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tang bằng $1$ khi hai cạnh góc vuông của tam giác phẳng bằng nhau."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mặt phẳng $(P)$ song song với $(Q)$ và hai mặt phẳng cách nhau $6$. Điểm $A$ thuộc $(P)$ cách $(Q)$ bao nhiêu?"####)),
                            ("answer", Text(r####"Khoảng cách bằng $6$."####)),
                            ("why", Text(r####"Mọi điểm trên một mặt phẳng đều cách mặt phẳng song song kia cùng một khoảng."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Abs(6)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $2$ và chiều cao $SO=1$ với $O$ là tâm đáy. Một bạn tính tang góc giữa mặt bên $(SCD)$ và đáy bằng $\frac{SO}{OA}=\frac{1}{\sqrt2}$. Giá trị đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Tang bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Integer(1)/(Integer(2)/2)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Góc phẳng của nhị diện là góc $\widehat{SMO}$ với $M$ là trung điểm của $CD$, nên $\tan=\frac{SO}{OM}=\frac11=1$ vì $OM$ bằng nửa cạnh đáy. Đoạn $OA$ không vuông góc với giao tuyến $CD$ nên bạn kia dùng sai."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac{\sqrt2}{2}$"####),
                                    Text(r####"$1$"####),
                                    Text(r####"$\sqrt2$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Dihedral angles and distances"####)),
                    ("figure", Text(r####"pyramid"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"the-tich-11"####)),
                    ("title", Text(r####"Thể tích lăng trụ và hình chóp"####)),
                    ("summary", Text(r####"Bài này xét lăng trụ và hình chóp có đáy là đa giác. Thể tích lăng trụ bằng diện tích đáy nhân chiều cao. Thể tích hình chóp bằng một phần ba tích đó. Chiều cao vuông góc với mặt đáy. Khối có đáy là hình tròn không phải hình chóp."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lăng trụ đứng có đáy là tam giác vuông các cạnh góc vuông $3$ và $4$, chiều cao $6$. Tính thể tích lăng trụ và thể tích hình chóp cùng đáy cùng chiều cao."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích đáy bằng $\frac{1}{2}\cdot 3\cdot 4=6$. Thể tích lăng trụ bằng $6\cdot 6=36$."####)),
                                    ("why", Text(r####"Đáy là đa giác, ở đây là tam giác vuông. Lăng trụ lấy đủ tích của diện tích đáy với chiều cao."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích hình chóp bằng $\frac{1}{3}\cdot 6\cdot 6=12$."####)),
                                    ("why", Text(r####"Cùng đáy đa giác và cùng chiều cao, hình chóp bằng một phần ba lăng trụ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Lăng trụ có thể tích $36$ và hình chóp có thể tích $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(Rational(1,2)*3*4)*6"####)),
                                    ("expect", Text(r####"36"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*6*6"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Lăng trụ có đáy là tam giác diện tích $10$ và chiều cao $4$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $40$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10*4"####)),
                                    ("expect", Text(r####"40"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đáy đa giác. Lăng trụ không chia ba."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp có cùng đáy diện tích $10$ và cùng chiều cao $4$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $\frac{40}{3}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*10*4"####)),
                                    ("expect", Text(r####"Rational(40,3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình chóp đáy đa giác lấy một phần ba tích đáy với chiều cao."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp có đáy hình vuông cạnh $6$ và chiều cao $5$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $60$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*6*6*5"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích đáy đa giác bằng $36$. Một phần ba của $36\cdot 5$ bằng $60$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Volumes of prisms and pyramids"####)),
                    ("figure", Text(r####"prism"####)),
                    ("topicId", Text(r####"triangle"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Parallel and perpendicular lines and planes in space"####)),
        ]),
        Object(&[
            ("id", Text(r####"tk-11"####)),
            ("title", Text(r####"Thống kê mẫu ghép nhóm"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"tb-nhom"####)),
                    ("title", Text(r####"Số trung bình và trung vị của mẫu ghép nhóm"####)),
                    ("summary", Text(r####"Số trung bình của mẫu ghép nhóm dùng giá trị đại diện của mỗi nhóm nhân với tần số, rồi chia cho cỡ mẫu. Nhóm chứa trung vị là nhóm mà tần số tích lũy lần đầu đạt ít nhất một nửa cỡ mẫu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba nhóm có giá trị đại diện $5, 15, 25$ và tần số $2, 3, 5$. Tính số trung bình và chỉ nhóm chứa trung vị."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Số trung bình bằng $\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$."####)),
                                    ("why", Text(r####"Cỡ mẫu là $2+3+5=10$. Mỗi giá trị đại diện được nhân với tần số của nhóm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Một nửa cỡ mẫu là $5$. Tần số tích lũy $2$ rồi $2+3=5$, nên nhóm chứa trung vị là nhóm thứ hai."####)),
                                    ("why", Text(r####"Tần số tích lũy lần đầu đạt $5$ tại nhóm có giá trị đại diện $15$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Số trung bình bằng $18$. Nhóm chứa trung vị là nhóm thứ hai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2*5+3*15+5*25,10)"####)),
                                    ("expect", Text(r####"18"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với cùng bảng tần số, tần số tích lũy sau hai nhóm đầu bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tần số tích lũy bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+3"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cộng lần lượt các tần số. Mốc này vừa bằng một nửa cỡ mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cỡ mẫu của các tần số $2, 3, 5$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cỡ mẫu bằng $10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+3+5"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cỡ mẫu là tổng tần số, dùng làm mẫu số của số trung bình."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giá trị đại diện $25$ đóng góp bao nhiêu vào tử của số trung bình, với tần số $5$?"####)),
                            ("answer", Text(r####"Đóng góp bằng $125$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*25"####)),
                                    ("expect", Text(r####"125"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mỗi nhóm đóng góp tích của giá trị đại diện với tần số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu ghép nhóm có các nhóm $[0;\ 10)$, $[10;\ 20)$, $[20;\ 30)$ với tần số $3$, $x$, $5$. Biết số trung bình là $17$, tìm $x$."####)),
                            ("answer", Text(r####"Giá trị cần tìm là $x=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(*solve((5*3+15*x+25*5)/(3+x+5)-17, x))"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giá trị đại diện là $5$, $15$, $25$ nên trung bình là $\frac{15+15x+125}{8+x}=17$, suy ra $140+15x=136+17x$ và $x=2$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Mean and median of grouped data"####)),
                    ("figure", Text(r####"bar"####)),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"tu-phan-vi-11"####)),
                    ("title", Text(r####"Tứ phân vị và mốt của mẫu ghép nhóm"####)),
                    ("summary", Text(r####"Nhóm chứa mốt là nhóm có tần số lớn nhất. Nhóm chứa tứ phân vị thứ nhất là nhóm mà tần số tích lũy lần đầu đạt ít nhất một phần tư cỡ mẫu. Nhóm chứa tứ phân vị thứ ba ứng với ba phần tư cỡ mẫu."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cỡ mẫu $10$, các tần số $2, 3, 5$. Nhóm nào chứa mốt, và tần số tích lũy nào chạm mốc một phần tư?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tần số lớn nhất là $5$, nên nhóm thứ ba chứa mốt."####)),
                                    ("why", Text(r####"Mốt của mẫu ghép nhóm nằm ở nhóm có tần số cao nhất. Có đúng một nhóm đạt tần số $5$."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Một phần tư của $10$ là $2{,}5$. Tần số tích lũy nhóm đầu bằng $2$, chưa đủ, nên mốc nằm ở nhóm thứ hai."####)),
                                    ("why", Text(r####"Tần số tích lũy phải đạt ít nhất $2{,}5$. Nhóm đầu chỉ mới $2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nhóm chứa mốt là nhóm thứ ba. Nhóm chứa tứ phân vị thứ nhất là nhóm thứ hai."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(2,3,5)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Ba phần tư của cỡ mẫu $10$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Mốc bằng $7{,}5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,4)*10"####)),
                                    ("expect", Text(r####"Rational(15,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tứ phân vị thứ ba dùng mốc ba phần tư cỡ mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tần số tích lũy $2+3+5$ có đạt mốc $7{,}5$ không?"####)),
                            ("answer", Text(r####"Có, vì tổng bằng $10$, lớn hơn $7{,}5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2+3+5"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tần số tích lũy cuối cùng phải bằng cả cỡ mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong các tần số $4, 4, 1$, có một nhóm tần số lớn nhất duy nhất không?"####)),
                            ("answer", Text(r####"Không, có hai nhóm cùng tần số $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(4,4,1)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khi hai nhóm cùng tần số lớn nhất, không có một nhóm chứa mốt duy nhất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Mẫu ghép nhóm gồm các nhóm $[0;\ 10)$, $[10;\ 20)$, $[20;\ 30)$ với tần số $4$, $8$, $8$. Tính tứ phân vị thứ nhất."####)),
                            ("answer", Text(r####"Tứ phân vị thứ nhất bằng $11{,}25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"10+(Rational(20,4)-4)/8*10"####)),
                                    ("expect", Text(r####"Rational(45,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cỡ mẫu là $20$ nên $\frac{20}{4}=5$ nằm trong nhóm $[10;\ 20)$, và $Q_1=10+\frac{5-4}{8}\cdot10=11{,}25$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Quartiles and mode of grouped data"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"combo"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Statistics for grouped data"####)),
        ]),
        Object(&[
            ("id", Text(r####"xs-11"####)),
            ("title", Text(r####"Xác suất"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"hop-giao"####)),
                    ("title", Text(r####"Biến cố hợp và biến cố giao"####)),
                    ("summary", Text(r####"Biến cố hợp $A\cup B$ xảy ra khi ít nhất một trong hai biến cố xảy ra. Biến cố giao $A\cap B$ xảy ra khi cả hai cùng xảy ra. Nếu $A$ và $B$ xung khắc thì giao là biến cố rỗng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $P(A)=0{,}3$, $P(B)=0{,}4$ và $P(A\cap B)=0{,}1$. Tính $P(A\cup B)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Dùng $P(A\cup B)=P(A)+P(B)-P(A\cap B)$."####)),
                                    ("why", Text(r####"Phần giao bị tính hai lần nếu chỉ cộng hai xác suất, nên phải trừ một lần."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Kết quả bằng $0{,}3+0{,}4-0{,}1=0{,}6$."####)),
                                    ("why", Text(r####"Ba số đã cho đủ cho công thức. Xác suất hợp nằm trong $[0;1]$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất hợp bằng $0{,}6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,10)+Rational(4,10)-Rational(1,10)"####)),
                                    ("expect", Text(r####"Rational(3,5)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai biến cố xung khắc có $P(A)=0{,}3$ và $P(B)=0{,}4$. Xác suất hợp bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất hợp bằng $0{,}7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,10)+Rational(4,10)"####)),
                                    ("expect", Text(r####"Rational(7,10)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giao rỗng nên không trừ phần giao. Quy tắc cộng của hai biến cố xung khắc chỉ còn phép cộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $P(A)=0{,}2$ và $P(B)=0{,}5$, hai biến cố xung khắc. Xác suất hợp bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất hợp bằng $0{,}7$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,10)+Rational(5,10)"####)),
                                    ("expect", Text(r####"Rational(7,10)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giao có xác suất $0$ khi hai biến cố xung khắc, nên quy tắc cộng không trừ thêm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Cho $P(A\cup B)=0{,}6$, $P(A)=0{,}3$ và $P(B)=0{,}4$. Tính $P(A\cap B)$."####)),
                            ("answer", Text(r####"Xác suất giao bằng $0{,}1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,10)+Rational(4,10)-Rational(6,10)"####)),
                                    ("expect", Text(r####"Rational(1,10)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đảo công thức hợp để tìm giao. Kết quả không âm và không vượt quá mỗi xác suất thành phần."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm chia hết cho $3$. Tính $P(A\cup B)$."####)),
                            ("answer", Text(r####"Xác suất bằng $\frac23$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,6)+Rational(2,6)-Rational(1,6)"####)),
                                    ("expect", Text(r####"Rational(2,3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Ta có $P(A)=\frac36$, $P(B)=\frac26$ và $A\cap B=\{6\}$ nên $P(A\cap B)=\frac16$, do đó $P(A\cup B)=\frac36+\frac26-\frac16=\frac23$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Rút ngẫu nhiên một thẻ trong $10$ thẻ đánh số từ $1$ đến $10$. Gọi $A$ là biến cố số chia hết cho $2$ và $B$ là biến cố số chia hết cho $5$. Một bạn nói hai biến cố xung khắc nên $P(A\cup B)=\frac{5}{10}+\frac{2}{10}=\frac{7}{10}$. Giá trị đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac35$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,10)+Rational(2,10)-Rational(1,10)"####)),
                                    ("expect", Text(r####"Rational(3,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thẻ số $10$ vừa chia hết cho $2$ vừa chia hết cho $5$ nên $A$ và $B$ không xung khắc. Do đó $P(A\cup B)=\frac{5}{10}+\frac{2}{10}-\frac{1}{10}=\frac35$, ứng với các thẻ $2;\ 4;\ 5;\ 6;\ 8;\ 10$."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac{7}{10}$"####),
                                    Text(r####"$\frac35$"####),
                                    Text(r####"$\frac{1}{10}$"####),
                                ])),
                                ("correct", Int(1)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Union and intersection of events"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"quy-tac-cong"####)),
                    ("title", Text(r####"Quy tắc cộng xác suất"####)),
                    ("summary", Text(r####"Với hai biến cố bất kì, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Nếu chúng xung khắc thì $P(A\cup B)=P(A)+P(B)$. Quy tắc này là công thức, không phải ước lượng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Một biến cố có xác suất $\frac{1}{4}$, biến cố xung khắc với nó có xác suất $\frac{1}{2}$. Xác suất hợp bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hai biến cố xung khắc nên cộng trực tiếp hai xác suất."####)),
                                    ("why", Text(r####"Giao không đóng góp phần trừ. Quy tắc cộng rút gọn thành một tổng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tổng bằng $\frac{1}{4}+\frac{1}{2}=\frac{3}{4}$."####)),
                                    ("why", Text(r####"Quy đồng mẫu $4$. Xác suất hợp vẫn không vượt quá $1$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất hợp bằng $\frac{3}{4}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,4)+Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(3,4)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cộng $\frac{1}{5}$ và $\frac{2}{5}$ cho hai biến cố xung khắc."####)),
                            ("answer", Text(r####"Xác suất hợp bằng $\frac{3}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,5)+Rational(2,5)"####)),
                                    ("expect", Text(r####"Rational(3,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Cùng mẫu thì cộng tử. Hai biến cố xung khắc không bị trừ giao."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A)=0{,}2$, $P(B)=0{,}5$ và $P(A\cap B)=0{,}1$, tính $P(A\cup B)$."####)),
                            ("answer", Text(r####"Xác suất hợp bằng $0{,}6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,10)+Rational(5,10)-Rational(1,10)"####)),
                                    ("expect", Text(r####"Rational(6,10)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chưa xung khắc nên phải trừ xác suất giao."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $P(A)+P(\overline A)$ khi hai xác suất là $\frac{2}{5}$ và $\frac{3}{5}$."####)),
                            ("answer", Text(r####"Tổng bằng $1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,5)+Rational(3,5)"####)),
                                    ("expect", Text(r####"1"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một biến cố và biến cố đối của nó xung khắc và có hợp là toàn bộ không gian mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Một hộp có $5$ bi đỏ, $3$ bi xanh và $2$ bi vàng. Lấy ngẫu nhiên $2$ bi cùng lúc. Tính xác suất có ít nhất một bi đỏ."####)),
                            ("answer", Text(r####"Xác suất bằng $\frac79$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"1-binomial(5,2)/binomial(10,2)"####)),
                                    ("expect", Text(r####"Rational(7,9)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Biến cố đối là không có bi đỏ, tức chọn $2$ bi trong $5$ bi còn lại, có xác suất $\frac{\binom52}{\binom{10}{2}}=\frac{10}{45}=\frac29$, nên đáp số là $1-\frac29=\frac79$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai biến cố độc lập $A$ và $B$ có $P(A)=0{,}5$ và $P(B)=0{,}6$. Một bạn tính $P(A\cup B)=0{,}5+0{,}6=1{,}1$. Giá trị đúng là bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $0{,}8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(5,10)+Rational(6,10)-Rational(5,10)*Rational(6,10)"####)),
                                    ("expect", Text(r####"Rational(4,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai biến cố độc lập không xung khắc nên phải trừ phần giao $P(A\cap B)=0{,}5\cdot0{,}6=0{,}3$, được $P(A\cup B)=1{,}1-0{,}3=0{,}8$. Xác suất không thể lớn hơn $1$, nên kết quả $1{,}1$ chắc chắn sai."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$0{,}8$"####),
                                    Text(r####"$1{,}1$"####),
                                    Text(r####"$0{,}3$"####),
                                ])),
                                ("correct", Int(0)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"The addition rule for probability"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"doc-lap"####)),
                    ("title", Text(r####"Biến cố độc lập và quy tắc nhân"####)),
                    ("summary", Text(r####"Nếu $A$ và $B$ độc lập thì $P(A\cap B)=P(A)P(B)$. Quy tắc nhân này là điều kiện được dùng khi đề đã cho sự độc lập. Không suy độc lập chỉ từ một tích số tình cờ."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai biến cố độc lập có $P(A)=\frac{1}{2}$ và $P(B)=\frac{1}{5}$. Tính $P(A\cap B)$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Vì độc lập, giao có xác suất bằng tích hai xác suất."####)),
                                    ("why", Text(r####"Định nghĩa đang dùng lấy tích làm xác suất giao. Điều kiện độc lập phải có trong đề."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Tích bằng $\frac{1}{2}\cdot\frac{1}{5}=\frac{1}{10}$."####)),
                                    ("why", Text(r####"Nhân tử với tử và mẫu với mẫu. Kết quả là xác suất của giao."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Xác suất giao bằng $\frac{1}{10}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*Rational(1,5)"####)),
                                    ("expect", Text(r####"Rational(1,10)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hai lần rút có hoàn lại được xem là độc lập, xác suất mỗi lần được bi đỏ là $\frac{3}{5}$. Xác suất cả hai lần đều đỏ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $\frac{9}{25}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(3,5)**2"####)),
                                    ("expect", Text(r####"Rational(9,25)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Có hoàn lại và độc lập nên nhân hai xác suất. Không liệt kê lại toàn bộ không gian mẫu."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu $P(A)=\frac{1}{4}$ và $A$ độc lập với một biến cố có xác suất $\frac{1}{2}$, xác suất để cả hai cùng xảy ra bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tích bằng $\frac{1}{8}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,4)*Rational(1,2)"####)),
                                    ("expect", Text(r####"Rational(1,8)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Quy tắc nhân của hai biến cố độc lập là tích hai xác suất."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Xác suất giao $\frac{1}{10}$ và $P(B)=\frac{1}{5}$. Nếu độc lập thì $P(A)$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất $P(A)$ bằng $\frac{1}{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,10)/Rational(1,5)"####)),
                                    ("expect", Text(r####"Rational(1,2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ tích đã biết, chia cho xác suất khác $0$ để tìm thừa số còn lại."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai xạ thủ bắn độc lập, xác suất trúng đích lần lượt là $0{,}8$ và $0{,}7$. Tính xác suất để có đúng một xạ thủ bắn trúng."####)),
                            ("answer", Text(r####"Xác suất bằng $0{,}38$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(8,10)*Rational(3,10)+Rational(2,10)*Rational(7,10)"####)),
                                    ("expect", Text(r####"Rational(19,50)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Có hai trường hợp xung khắc: người thứ nhất trúng và người thứ hai trượt, hoặc ngược lại, nên xác suất là $0{,}8\cdot0{,}3+0{,}2\cdot0{,}7=0{,}38$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm lẻ. Một bạn tính $P(A\cap B)=P(A)P(B)=\frac12\cdot\frac12=\frac14$. Giá trị đúng của $P(A\cap B)$ là bao nhiêu?"####)),
                            ("answer", Text(r####"Xác suất bằng $0$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(0,6)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"Rational(3,6)*Rational(3,6)"####)),
                                    ("expect", Text(r####"Rational(1,4)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Một mặt không thể vừa chẵn vừa lẻ nên $A\cap B$ là biến cố rỗng và $P(A\cap B)=0$. Vì $0\ne\frac14=P(A)P(B)$ nên $A$ và $B$ không độc lập, không được dùng quy tắc nhân."####)),
                            ("ask", Object(&[
                                ("kind", Text(r####"choice"####)),
                                ("options", List(&[
                                    Text(r####"$\frac14$"####),
                                    Text(r####"$\frac12$"####),
                                    Text(r####"$0$"####),
                                ])),
                                ("correct", Int(2)),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Independent events and the multiplication rule"####)),
                    ("figure", Undefined),
                    ("topicId", Text(r####"probability"####)),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Probability"####)),
        ]),
    ])),
]);
