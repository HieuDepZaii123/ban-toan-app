use super::{Node, Node::*};

pub(super) static LOP08: Node = Object(&[
    ("grade", Int(8)),
    ("band", Text(r####"thcs"####)),
    ("title", Text(r####"Hằng đẳng thức, phân thức, hàm số bậc nhất, Pythagore, tứ giác và hình chóp đều."####)),
    ("titleEn", Text(r####"Algebraic identities, algebraic fractions, linear functions, Pythagoras, quadrilaterals and regular pyramids."####)),
    ("chapters", List(&[
        Object(&[
            ("id", Text(r####"dang-thuc"####)),
            ("title", Text(r####"Hằng đẳng thức, phân tích đa thức và phân thức"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"binh-phuong-tong"####)),
                    ("title", Text(r####"Bình phương của tổng và của hiệu"####)),
                    ("summary", Text(r####"Với mọi số $a, b$, $(a+b)^2=a^2+2ab+b^2$ và $(a-b)^2=a^2-2ab+b^2$. Hiệu hai bình phương là $a^2-b^2=(a-b)(a+b)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $(10+3)^2$ và $(10-3)^2$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ta có $(10+3)^2=100+60+9=169$."####)),
                                    ("why", Text(r####"Ba số hạng là bình phương số thứ nhất, hai lần tích, và bình phương số thứ hai."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $(10-3)^2=100-60+9=49$."####)),
                                    ("why", Text(r####"Bình phương của hiệu đổi dấu số hạng $2ab$. Kết quả trùng $7^2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai giá trị lần lượt bằng $169$ và $49$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(10+3)**2"####)),
                                    ("expect", Text(r####"169"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(10-3)**2"####)),
                                    ("expect", Text(r####"49"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $(8-3)^2$."####)),
                            ("answer", Text(r####"Giá trị bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(8-3)**2"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khai triển $64-48+9$. Tổng này bằng bình phương của $5$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $17^2-3^2$ bằng $(17-3)(17+3)$."####)),
                            ("answer", Text(r####"Hiệu bằng $280$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(17-3)*(17+3)"####)),
                                    ("expect", Text(r####"280"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hiệu hai bình phương bằng tích của hiệu và tổng. Tích $14$ với $20$ bằng $280$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $(a-b)^2$ khi $a=6$ và $b=1$."####)),
                            ("answer", Text(r####"Giá trị bằng $25$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6**2-2*6*1+1**2"####)),
                                    ("expect", Text(r####"25"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Số hạng giữa mang dấu trừ. Phép $36-12+1$ bằng $25$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Square of a sum and of a difference"####)),
                    ("figure", Text(r####"area-model"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hieu-binh"####)),
                    ("title", Text(r####"Lập phương và hiệu, tổng hai lập phương"####)),
                    ("summary", Text(r####"Hằng đẳng thức $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ và $(a-b)^3=a^3-3a^2b+3ab^2-b^3$. Ngoài ra $a^3+b^3=(a+b)(a^2-ab+b^2)$ và $a^3-b^3=(a-b)(a^2+ab+b^2)$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $(2+1)^3$ và $5^3-2^3$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Ta có $(2+1)^3=8+3\cdot 4\cdot 1+3\cdot 2\cdot 1+1=27$."####)),
                                    ("why", Text(r####"Bốn số hạng là lập phương, ba lần bình phương thứ nhất nhân số thứ hai, ba lần số thứ nhất nhân bình phương thứ hai, và lập phương số thứ hai."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta có $5^3-2^3=(5-2)(25+10+4)=117$."####)),
                                    ("why", Text(r####"Hiệu hai lập phương tách thành hiệu nhân với tổng bình phương và tích."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Lập phương của tổng bằng $27$ và hiệu hai lập phương bằng $117$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2+1)**3"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"(5-2)*(5**2+5*2+2**2)"####)),
                                    ("expect", Text(r####"117"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính $(4-1)^3$."####)),
                            ("answer", Text(r####"Giá trị bằng $27$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(4-1)**3"####)),
                                    ("expect", Text(r####"27"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Khi chuyển từ lập phương của tổng sang lập phương của hiệu, các hạng tử chứa lũy thừa lẻ của số thứ hai đổi dấu. Kết quả bằng $3^3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $3^3+1^3$ bằng $(3+1)(9-3+1)$."####)),
                            ("answer", Text(r####"Tổng hai lập phương bằng $28$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3+1)*(3**2-3*1+1**2)"####)),
                                    ("expect", Text(r####"28"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tổng hai lập phương bằng tổng hai số nhân với phần còn lại sau khi lấy tổng hai bình phương trừ tích hai số."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính $6^3-3^3$."####)),
                            ("answer", Text(r####"Hiệu bằng $189$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6**3-3**3"####)),
                                    ("expect", Text(r####"189"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Có thể tính $216-27$, hoặc $(6-3)(36+18+9)$. Cả hai cách cùng ra $189$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Cubes, and the sum and difference of two cubes"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"phan-tich"####)),
                    ("title", Text(r####"Phân tích đa thức thành nhân tử"####)),
                    ("summary", Text(r####"Phân tích thành nhân tử là viết đa thức thành tích các đa thức bậc nhỏ hơn. Đặt thừa số chung ra ngoài ngoặc, hoặc dùng hằng đẳng thức, rồi có thể tách tiếp."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phân tích $x^2-5x+6$ và $2x^2+4x$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tam thức $x^2-5x+6$ bằng $(x-2)(x-3)$."####)),
                                    ("why", Text(r####"Hai số $-2$ và $-3$ có tổng $-5$ và tích $6$. Đây là cách tách thành hai nhân tử bậc nhất."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Đa thức $2x^2+4x$ bằng $2x(x+2)$."####)),
                                    ("why", Text(r####"Thừa số chung của hai số hạng là $2x$. Trong ngoặc còn $x+2$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Hai phân tích là $(x-2)(x-3)$ và $2x(x+2)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"factor(x**2-5*x+6)"####)),
                                    ("expect", Text(r####"(x-2)*(x-3)"####)),
                                ]),
                                Object(&[
                                    ("expr", Text(r####"factor(2*x**2+4*x)"####)),
                                    ("expect", Text(r####"2*x*(x+2)"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Phân tích $x^2-9$."####)),
                            ("answer", Text(r####"Dạng nhân tử là $(x-3)(x+3)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"factor(x**2-9)"####)),
                                    ("expect", Text(r####"(x-3)*(x+3)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đây là hiệu hai bình phương. Hai nhân tử là hiệu và tổng của $x$ với $3$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính giá trị của $(x-2)(x-3)$ khi $x=4$."####)),
                            ("answer", Text(r####"Giá trị bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(4-2)*(4-3)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đa thức đã tách nhân tử thì thay số vào từng nhân tử rồi nhân. Tích $2\cdot 1$ bằng $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đặt thừa số chung của $6x+9$. Hệ số trong ngoặc của hạng tử không chứa $x$, khi đã đặt $3$, bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hạng tử đó là $3$, và đa thức bằng $3(2x+3)$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"factor(6*x+9).subs(x,1)"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thừa số chung bằng $3$. Thay $x=1$ vào đa thức gốc được $15$, trùng giá trị của dạng đã phân tích."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Factorising polynomials"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"phan-thuc"####)),
                    ("title", Text(r####"Phân thức đại số"####)),
                    ("summary", Text(r####"Phân thức đại số là thương của hai đa thức, mẫu không phải đa thức không. Rút gọn được khi tử và mẫu có nhân tử chung, và giá trị làm mẫu bằng $0$ bị loại khỏi điều kiện xác định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\frac{x^2-1}{x-1}$ với $x\neq 1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tử là $(x-1)(x+1)$."####)),
                                    ("why", Text(r####"Hiệu hai bình phương tách được nhân tử $x-1$, cùng nhân tử với mẫu."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Với $x\neq 1$, phân thức bằng $x+1$."####)),
                                    ("why", Text(r####"Chia tử và mẫu cho nhân tử chung $x-1$. Điều kiện $x\neq 1$ giữ nguyên sau khi rút gọn."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Phân thức rút gọn thành $x+1$ khi $x\neq 1$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"simplify((x**2-1)/(x-1))"####)),
                                    ("expect", Text(r####"x+1"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính giá trị của phân thức đã rút gọn $x+1$ tại $x=2$."####)),
                            ("answer", Text(r####"Giá trị bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(2**2-1)/(2-1)"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Điểm $x=2$ không làm mẫu bằng $0$. Giá trị của phân thức gốc trùng $2+1$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Rút gọn $\frac{x^2-4}{x-2}$ với $x\neq 2$."####)),
                            ("answer", Text(r####"Phân thức bằng $x+2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"simplify((x**2-4)/(x-2))"####)),
                                    ("expect", Text(r####"x+2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Tử có nhân tử $x-2$. Sau khi chia, còn $x+2$, với điều kiện mẫu khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tại $x=3$, phân thức $\frac{x^2-4}{x-2}$ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Giá trị bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(3**2-4)/(3-2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Mẫu tại $x=3$ khác $0$. Thay vào dạng rút gọn $x+2$ cũng được $5$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Algebraic fractions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Identities, factorising and algebraic fractions"####)),
        ]),
        Object(&[
            ("id", Text(r####"pt-ham"####)),
            ("title", Text(r####"Phương trình bậc nhất và hàm số bậc nhất"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"pt-bac-nhat"####)),
                    ("title", Text(r####"Phương trình bậc nhất một ẩn"####)),
                    ("summary", Text(r####"Phương trình $ax+b=0$ với $a\neq 0$ có nghiệm duy nhất $x=-\frac{b}{a}$. Nếu $a=0$ thì không dùng công thức này."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $3x-12=0$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Hệ số của $x$ bằng $3$, khác $0$."####)),
                                    ("why", Text(r####"Đây là điều kiện để phương trình bậc nhất có đúng một nghiệm."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Nghiệm là $x=4$."####)),
                                    ("why", Text(r####"Chuyển số hạng không chứa $x$ rồi chia cho hệ số của $x$. Thử lại, vế trái bằng $0$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Nghiệm duy nhất là $x=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3*x-12, x)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Giải $2x+8=0$."####)),
                            ("answer", Text(r####"Nghiệm là $x=-4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(2*x+8, x)[0]"####)),
                                    ("expect", Text(r####"-4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số của $x$ khác $0$. Chia $-8$ cho $2$ được nghiệm âm."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $5x=15$."####)),
                            ("answer", Text(r####"Nghiệm là $x=3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(5*x-15, x)[0]"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chuyển về $5x-15=0$ rồi chia cho hệ số khác $0$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Giải $4x-8=0$."####)),
                            ("answer", Text(r####"Nghiệm là $x=2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(4*x-8, x)[0]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nghiệm duy nhất là số đối của hạng tử tự do, chia cho hệ số của $x$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Linear equations in one unknown"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"ham-bac-nhat"####)),
                    ("title", Text(r####"Hàm số bậc nhất"####)),
                    ("summary", Text(r####"Đồ thị của hàm số $y=ax+b$ với $a\neq 0$ là đường thẳng. Hệ số góc là $a$. Khi $x$ tăng $1$ đơn vị, độ biến thiên của $y$ bằng $a$."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $y=2x+1$. Tính $y$ khi $x=3$, và độ tăng của $y$ khi $x$ tăng thêm $1$."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Thay $x=3$ được $y=2\cdot 3+1=7$."####)),
                                    ("why", Text(r####"Mỗi giá trị của $x$ cho đúng một giá trị của $y$ trên đường thẳng."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Khi $x$ tăng $1$, $y$ tăng thêm $2$."####)),
                                    ("why", Text(r####"Hệ số góc chính là $a=2$. Đây là mức thay đổi của tung độ trên mỗi đơn vị hoành độ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Tại $x=3$, tung độ bằng $7$, và hệ số góc bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*3+1"####)),
                                    ("expect", Text(r####"7"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cho $y=-x+4$. Tính $y$ khi $x=1$."####)),
                            ("answer", Text(r####"Tung độ bằng $3$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-1+4"####)),
                                    ("expect", Text(r####"3"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Thay hoành độ vào đúng hàm đã cho. Hệ số góc âm nên đường thẳng đi xuống."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đồ thị của $y=3x-6$ cắt trục hoành tại điểm có hoành độ bao nhiêu?"####)),
                            ("answer", Text(r####"Hoành độ giao điểm bằng $2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(3*x-6, x)[0]"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Giao với trục hoành là điểm có tung độ bằng $0$. Giải phương trình bậc nhất đó."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai điểm trên đồ thị $y=2x$ có hoành độ $1$ và $4$. Hiệu tung độ bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Hiệu tung độ bằng $6$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*4-2*1"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hệ số góc $2$ nhân với hiệu hoành độ $3$ cũng ra hiệu tung độ $6$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Linear functions"####)),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-8"####)),
                    ("title", Text(r####"Dự đoán bằng đường thẳng"####)),
                    ("titleEn", Text(r####"Predicting with a line"####)),
                    ("summary", Text(r####"Mô hình tuyến tính dự đoán theo quy tắc y = wx + b. Tăng x một đơn vị làm dự đoán thay đổi w đơn vị."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Đổi độ dốc rồi quan sát giao điểm với trục tung."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với w = 2 và b = 3, giá trị dự đoán tại x = 4 là bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Phần phụ thuộc vào x là 2 × 4 = 8."####)),
                                    ("why", Text(r####"Thay đầu vào bằng 4 rồi nhân với hệ số góc."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được 2 × 4+(3) = 11."####)),
                                    ("why", Text(r####"Cộng hệ số tự do sau phép nhân."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 11."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"2*4+(3)"####)),
                                    ("expect", Text(r####"11"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Với w = 3 và b = 1, giá trị dự đoán tại x = 4 là bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 13."####)),
                            ("why", Text(r####"Cộng hệ số tự do sau phép nhân. Ta tính được 3 × 4+(1) = 13."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*4+(1)"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Thay đầu vào bằng 4 rồi nhân với hệ số góc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(13)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với w = 5 và b = -7, giá trị dự đoán tại x = 4 là bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 13."####)),
                            ("why", Text(r####"Cộng hệ số tự do sau phép nhân. Ta tính được 5 × 4+(-7) = 13."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"5*4+(-7)"####)),
                                    ("expect", Text(r####"13"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Thay đầu vào bằng 4 rồi nhân với hệ số góc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(13)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Với w = -2 và b = 12, giá trị dự đoán tại x = 4 là bao nhiêu?"####)),
                            ("answer", Text(r####"Kết quả là 4."####)),
                            ("why", Text(r####"Cộng hệ số tự do sau phép nhân. Ta tính được -2 × 4+(12) = 4."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"-2*4+(12)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Thay đầu vào bằng 4 rồi nhân với hệ số góc."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(4)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"hoc-may-tiep-8"####)),
                    ("title", Text(r####"Khi nào nơ-ron bật?"####)),
                    ("titleEn", Text(r####"When does a neuron activate?"####)),
                    ("summary", Text(r####"Hàm ReLU giữ nguyên số dương và đưa các giá trị còn lại về 0. Với đầu vào x − 1, đồ thị nằm ngang bên trái mốc 1 rồi đi lên."####)),
                    ("dataNote", Text(r####"Thử trên mô phỏng với bộ số riêng. Theo dõi riêng nhánh x − 1 khi kéo x qua 1. So sánh với tổng hai nhánh."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính ReLU(x − 1) khi x = -2."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Đầu vào của ReLU là −2 − 1 = −3."####)),
                                    ("why", Text(r####"Trừ 1 trước, sau đó so sánh với 0."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được max(0, -2 − 1) = 0."####)),
                                    ("why", Text(r####"Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 0."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(0,-2-1)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tính ReLU(x − 1) khi x = 3."####)),
                            ("answer", Text(r####"Kết quả là 2."####)),
                            ("why", Text(r####"Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 3 − 1) = 2."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(0,3-1)"####)),
                                    ("expect", Text(r####"2"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Trừ 1 trước, sau đó so sánh với 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính ReLU(x − 1) khi x = 1."####)),
                            ("answer", Text(r####"Kết quả là 0."####)),
                            ("why", Text(r####"Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 1 − 1) = 0."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(0,1-1)"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Trừ 1 trước, sau đó so sánh với 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tính ReLU(x − 1) khi x = 9."####)),
                            ("answer", Text(r####"Kết quả là 8."####)),
                            ("why", Text(r####"Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 9 − 1) = 8."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Max(0,9-1)"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Trừ 1 trước, sau đó so sánh với 0."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(8)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text(r####"Linear equations and linear functions"####)),
        ]),
        Object(&[
            ("id", Text(r####"tam-giac"####)),
            ("title", Text(r####"Tam giác đồng dạng và định lí Pythagore"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"ti-so-dong-dang"####)),
                    ("title", Text(r####"Tỉ số đồng dạng"####)),
                    ("summary", Text(r####"Hai tam giác đồng dạng có các cạnh tương ứng tỉ lệ. Nếu tỉ số đồng dạng bằng $k$ thì mỗi cạnh của tam giác này bằng $k$ lần cạnh tương ứng của tam giác kia."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tam giác nhỏ đồng dạng với tam giác lớn theo tỉ số $\frac{2}{3}$. Cạnh tương ứng của tam giác lớn dài $12$. Cạnh của tam giác nhỏ dài bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Cạnh nhỏ bằng $\frac{2}{3}\cdot 12$."####)),
                                    ("why", Text(r####"Tỉ số đồng dạng nhân với cạnh của tam giác lấy làm gốc so sánh."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Kết quả bằng $8$."####)),
                                    ("why", Text(r####"Rút gọn $\frac{2}{3}$ nhân $12$ được $8$. Đơn vị đo theo đề không đổi."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cạnh của tam giác nhỏ dài $8$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(2,3)*12"####)),
                                    ("expect", Text(r####"8"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tỉ số đồng dạng bằng $3$. Cạnh gốc dài $5$. Cạnh tương ứng bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh tương ứng dài $15$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"3*5"####)),
                                    ("expect", Text(r####"15"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nhân tỉ số đồng dạng với cạnh gốc. Cạnh ảnh dài gấp ba cạnh gốc."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hai đoạn $4$ và $10$ có tỉ số bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Tỉ số bằng $\frac{2}{5}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(4,10)"####)),
                                    ("expect", Text(r####"Rational(2,5)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia độ dài đoạn nhỏ cho đoạn lớn rồi rút gọn. Ước chung của $4$ và $10$ là $2$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Trong tam giác $ABC$, một đường thẳng song song với $BC$ cắt $AB$ và $AC$. Trên mỗi cạnh, đoạn từ $A$ đến giao điểm dài bằng $\frac{1}{2}$ độ dài cả cạnh. Biết $BC=18$, tính độ dài đoạn nối hai giao điểm."####)),
                            ("answer", Text(r####"Đoạn đó dài $9$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18*Rational(1,2)"####)),
                                    ("expect", Text(r####"9"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đường thẳng song song với cạnh thứ ba nên ta áp dụng định lí Thales. Theo giả thiết, tỉ số đồng dạng là một phần hai nên đoạn chắn dài bằng nửa cạnh $BC$."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Similarity ratio"####)),
                    ("figure", Text(r####"triangle"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"pitago"####)),
                    ("title", Text(r####"Định lí Pythagore"####)),
                    ("summary", Text(r####"Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Cạnh huyền là cạnh đối diện góc vuông. Căn lấy khi tìm độ dài là căn không âm."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tam giác vuông có hai cạnh góc vuông $3$ và $4$. Tính cạnh huyền."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Tổng hai bình phương bằng $9+16=25$."####)),
                                    ("why", Text(r####"Định lí Pythagore cộng bình phương hai cạnh góc vuông, chưa lấy căn."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Cạnh huyền bằng $\sqrt{25}=5$."####)),
                                    ("why", Text(r####"Độ dài là căn không âm của tổng vừa tính. Bộ $3, 4, 5$ là một tam giác vuông."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cạnh huyền bằng $5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(3**2+4**2)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Cạnh huyền bằng $13$, một cạnh góc vuông bằng $5$. Cạnh góc vuông còn lại bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh còn lại bằng $12$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(13**2-5**2)"####)),
                                    ("expect", Text(r####"12"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ định lí Pythagore, bình phương cạnh còn lại bằng hiệu hai bình phương. Căn không âm bằng $12$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tam giác vuông cân có cạnh góc vuông $1$. Cạnh huyền bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Cạnh huyền bằng $\sqrt{2}$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"sqrt(1**2+1**2)"####)),
                                    ("expect", Text(r####"sqrt(2)"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hai cạnh góc vuông bằng nhau. Tổng hai bình phương bằng $2$, căn không âm là $\sqrt{2}$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Kiểm tra bộ độ dài $6, 8, 10$ có phải tam giác vuông không."####)),
                            ("answer", Text(r####"Có, vì $6^2+8^2=10^2$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6**2+8**2-10**2"####)),
                                    ("expect", Text(r####"0"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đảo định lí Pythagore: nếu bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác vuông tại góc giữa hai cạnh đó."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Pythagoras' theorem"####)),
                    ("figure", Text(r####"pythagorean"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Similar triangles and Pythagoras' theorem"####)),
        ]),
        Object(&[
            ("id", Text(r####"tu-giac"####)),
            ("title", Text(r####"Tứ giác và hình chóp đều"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"binh-hanh"####)),
                    ("title", Text(r####"Hình bình hành và hình chữ nhật"####)),
                    ("summary", Text(r####"Hình bình hành có các cặp cạnh đối song song và bằng nhau. Diện tích bằng đáy nhân chiều cao tương ứng. Hình chữ nhật là hình bình hành có một góc vuông, diện tích bằng dài nhân rộng."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình bình hành có đáy $6$ và chiều cao tương ứng $4$. Tính diện tích. Hình chữ nhật dài $6$ và rộng $4$ thì diện tích bằng bao nhiêu?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích hình bình hành bằng $6\cdot 4=24$."####)),
                                    ("why", Text(r####"Chiều cao phải vuông góc với đường chứa đáy đã chọn. Nhân đúng cặp đáy và cao đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích hình chữ nhật cùng số đo cũng bằng $24$."####)),
                                    ("why", Text(r####"Hình chữ nhật dùng dài nhân rộng. Ở đây hai phép nhân cùng ra $24$."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Cả hai diện tích đều bằng $24$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"6*4"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình thoi có hai đường chéo $6$ và $8$. Diện tích bằng nửa tích hai đường chéo. Tính diện tích."####)),
                            ("answer", Text(r####"Diện tích bằng $24$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*6*8"####)),
                                    ("expect", Text(r####"24"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình thoi là một hình bình hành đặc biệt. Công thức đường chéo lấy một nửa tích hai đường chéo."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chữ nhật dài $7$ và rộng $3$ có diện tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích bằng $21$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"7*3"####)),
                                    ("expect", Text(r####"21"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích hình chữ nhật là tích chiều dài với chiều rộng."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình vuông cạnh $5$ có chu vi bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chu vi bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"4*5"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Parallelograms and rectangles"####)),
                    ("figure", Text(r####"rect"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"chop-deu"####)),
                    ("title", Text(r####"Hình chóp đều"####)),
                    ("summary", Text(r####"Hình chóp đều có đáy là đa giác đều và chân đường cao trùng với tâm của đáy. Thể tích bằng $\frac{1}{3}$ diện tích đáy nhân chiều cao."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp đều có đáy hình vuông cạnh $6$ và chiều cao $4$. Tính thể tích."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Diện tích đáy bằng $6\cdot 6=36$."####)),
                                    ("why", Text(r####"Đáy là hình vuông, một đa giác đều. Chân đường cao là tâm của hình vuông đó."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Thể tích bằng $\frac{1}{3}\cdot 36\cdot 4=48$."####)),
                                    ("why", Text(r####"Công thức hình chóp lấy một phần ba tích diện tích đáy với chiều cao."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Thể tích bằng $48$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*6*6*4"####)),
                                    ("expect", Text(r####"48"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp đều đáy vuông cạnh $4$, chiều cao $3$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $16$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*4*4*3"####)),
                                    ("expect", Text(r####"16"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Diện tích đáy bằng $16$. Một phần ba của $16\cdot 3$ bằng $16$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Đáy là tam giác đều có diện tích $12$, chiều cao chóp bằng $5$. Thể tích bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Thể tích bằng $20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,3)*12*5"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Đáy đa giác đều. Thể tích vẫn là một phần ba tích diện tích đáy với chiều cao."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Nếu thể tích hình chóp đều bằng $48$ và diện tích đáy bằng $36$, chiều cao bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Chiều cao bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"solve(Rational(1,3)*36*h-48, h)[0]"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Từ công thức thể tích, nhân $3$ rồi chia cho diện tích đáy khác $0$ để tìm chiều cao."####)),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Regular pyramids"####)),
                    ("figure", Text(r####"pyramid"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text(r####"chop-tu-giac-deu"####)),
                    ("title", Text(r####"Diện tích xung quanh hình chóp đều"####)),
                    ("summary", Text(r####"Mặt bên của hình chóp đều là các tam giác cân bằng nhau có chiều cao gọi là trung đoạn $d$. Diện tích xung quanh bằng nửa chu vi đáy nhân với trung đoạn."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tứ giác đều có cạnh đáy $6$ và trung đoạn $5$. Tính diện tích xung quanh."####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Chu vi đáy hình vuông bằng $4\cdot 6=24$."####)),
                                    ("why", Text(r####"Đáy là hình vuông cạnh $6$ nên chu vi bằng bốn lần độ dài cạnh."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Diện tích xung quanh bằng $\frac{1}{2}\cdot 24\cdot 5=60$."####)),
                                    ("why", Text(r####"Lấy nửa chu vi đáy nhân với trung đoạn $5$ của mặt bên."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Diện tích xung quanh bằng $60$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*(4*6)*5"####)),
                                    ("expect", Text(r####"60"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tam giác đều có cạnh đáy $4$ và trung đoạn $6$. Diện tích xung quanh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích xung quanh bằng $36$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*(3*4)*6"####)),
                                    ("expect", Text(r####"36"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chu vi đáy tam giác đều là $3\cdot 4=12$, lấy nửa chu vi nhân trung đoạn $6$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tứ giác đều có chu vi đáy $20$ và trung đoạn $7$. Diện tích xung quanh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích xung quanh bằng $70$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"Rational(1,2)*20*7"####)),
                                    ("expect", Text(r####"70"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Nửa chu vi đáy bằng $10$, nhân trung đoạn $7$ được $70$."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tứ giác đều cạnh đáy $6$ có diện tích xung quanh $48$. Trung đoạn bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Trung đoạn bằng $4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"48/(Rational(1,2)*4*6)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("why", Text(r####"Chia diện tích xung quanh cho nửa chu vi đáy bằng $12$ để tìm trung đoạn."####)),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Hình chóp tam giác đều có chu vi đáy $18$ và trung đoạn $5$. Diện tích xung quanh bằng bao nhiêu?"####)),
                            ("answer", Text(r####"Diện tích xung quanh bằng $45$."####)),
                            ("why", Text(r####"Lấy nửa chu vi đáy nhân với trung đoạn. Ta tính được $18\cdot 5: 2=45$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"18*5/2"####)),
                                    ("expect", Text(r####"45"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("titleEn", Text(r####"Lateral area of regular pyramids"####)),
                    ("figure", Text(r####"pyramid"####)),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text(r####"Quadrilaterals and regular pyramids"####)),
        ]),
        Object(&[
            ("id", Text(r####"kinh-te-8"####)),
            ("title", Text(r####"Toán và kinh tế trong đời sống"####)),
            ("titleEn", Text(r####"Everyday maths and economics"####)),
            ("lessons", List(&[
                Object(&[
                    ("id", Text(r####"chi-phi-in"####)),
                    ("title", Text(r####"Lập phương trình chi phí"####)),
                    ("titleEn", Text(r####"Writing a cost equation"####)),
                    ("summary", Text(r####"Một đơn in có phí thiết kế cố định và tiền in theo số tờ. Gọi x là số tờ, x là số nguyên không âm."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tổng tiền là 90 nghìn đồng, gồm phí thiết kế 30 nghìn đồng và 3 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Gọi x là số tờ, ta có $30+3x=90$."####)),
                                    ("why", Text(r####"Trừ phí cố định khỏi tổng tiền sẽ còn chi phí in. Chia phần này cho đơn giá dương để tìm số tờ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $(90-30)\div 3=20$."####)),
                                    ("why", Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 20 tờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(90-30)/3"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Tổng tiền là 60 nghìn đồng, gồm phí thiết kế 20 nghìn đồng và 2 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?"####)),
                            ("answer", Text(r####"Kết quả là 20 tờ."####)),
                            ("why", Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(60-20)\div 2=20$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(60-20)/2"####)),
                                    ("expect", Text(r####"20"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(20)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tổng tiền là 145 nghìn đồng, gồm phí thiết kế 25 nghìn đồng và 4 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?"####)),
                            ("answer", Text(r####"Kết quả là 30 tờ."####)),
                            ("why", Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(145-25)\div 4=30$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(145-25)/4"####)),
                                    ("expect", Text(r####"30"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(30)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tổng tiền là 255 nghìn đồng, gồm phí thiết kế 45 nghìn đồng và 6 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?"####)),
                            ("answer", Text(r####"Kết quả là 35 tờ."####)),
                            ("why", Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(255-45)\div 6=35$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(255-45)/6"####)),
                                    ("expect", Text(r####"35"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Trừ phí thiết kế rồi chia cho giá in mỗi tờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(35)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Tổng tiền là 190 nghìn đồng, gồm phí thiết kế 30 nghìn đồng và 5 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?"####)),
                            ("answer", Text(r####"Kết quả là 32 tờ."####)),
                            ("why", Text(r####"Trừ phí thiết kế rồi chia cho giá mỗi tờ. Ta tính được $(190-30): 5=32$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(190-30)/5"####)),
                                    ("expect", Text(r####"32"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text(r####"so-sanh-goi"####)),
                    ("title", Text(r####"So sánh hai gói thuê xe"####)),
                    ("titleEn", Text(r####"Comparing bike rentals"####)),
                    ("summary", Text(r####"Mỗi gói có phí ban đầu và tiền thuê theo giờ. Tìm thời gian hai gói có cùng tổng chi phí bằng cách lập phương trình."####)),
                    ("dataNote", Text(r####"Số liệu giả định."####)),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text(r####"Gói A thu trước 40 nghìn đồng và gói B thu trước 10 nghìn đồng. Mỗi giờ B thu 15 nghìn đồng còn A thu 10 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?"####)),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text(r####"Gọi x là số giờ, ta có $40+10x=10+15x$."####)),
                                    ("why", Text(r####"Khoản chênh lệch phí ban đầu được bù dần bằng phần tiết kiệm mỗi giờ."####)),
                                ]),
                                Object(&[
                                    ("claim", Text(r####"Ta tính được $(40-10)\div (15-10)=6$."####)),
                                    ("why", Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."####)),
                                ]),
                            ])),
                            ("ket", Text(r####"Kết quả là 6 giờ."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(40-10)/(15-10)"####)),
                                    ("expect", Text(r####"6"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text(r####"Gói A thu trước 30 nghìn đồng và gói B thu trước 10 nghìn đồng. Mỗi giờ B thu 12 nghìn đồng còn A thu 7 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?"####)),
                            ("answer", Text(r####"Kết quả là 4 giờ."####)),
                            ("why", Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(30-10)\div (12-7)=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(30-10)/(12-7)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gói A thu trước 55 nghìn đồng và gói B thu trước 15 nghìn đồng. Mỗi giờ B thu 18 nghìn đồng còn A thu 10 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?"####)),
                            ("answer", Text(r####"Kết quả là 5 giờ."####)),
                            ("why", Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(55-15)\div (18-10)=5$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(55-15)/(18-10)"####)),
                                    ("expect", Text(r####"5"####)),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(5)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gói A thu trước 78 nghìn đồng và gói B thu trước 18 nghìn đồng. Mỗi giờ B thu 25 nghìn đồng còn A thu 19 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?"####)),
                            ("answer", Text(r####"Kết quả là 10 giờ."####)),
                            ("why", Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(78-18)\div (25-19)=10$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(78-18)/(25-19)"####)),
                                    ("expect", Text(r####"10"####)),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text(r####"Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."####),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text(r####"number"####)),
                                ("value", Int(10)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text(r####"Gói A thu trước 40 nghìn đồng và gói B thu trước 16 nghìn đồng. Mỗi giờ B thu 14 nghìn đồng còn A thu 8 nghìn đồng. Sau mấy giờ hai gói có tổng chi phí bằng nhau?"####)),
                            ("answer", Text(r####"Kết quả là 4 giờ."####)),
                            ("why", Text(r####"Chia chênh lệch phí ban đầu cho chênh lệch giá mỗi giờ. Ta tính được $(40-16): (14-8)=4$."####)),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text(r####"(40-16)/(14-8)"####)),
                                    ("expect", Text(r####"4"####)),
                                ]),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
