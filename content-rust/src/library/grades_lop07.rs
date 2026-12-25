use super::{Node, Node::*};

pub(super) static LOP07: Node = Object(&[
    ("grade", Int(7)),
    ("band", Text("thcs")),
    ("title", Text("Số hữu tỉ, tỉ lệ thuận, đa thức một biến và tam giác bằng nhau.")),
    ("titleEn", Text("Rational numbers, direct proportion, polynomials in one variable and congruent triangles.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("huu-ti")),
            ("title", Text("Số hữu tỉ và số thực")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("huu-ti-bai")),
                    ("title", Text("Phép tính với số hữu tỉ")),
                    ("summary", Text("Số hữu tỉ viết được thành phân số có tử và mẫu nguyên, mẫu khác $0$. Các quy tắc dấu của số nguyên vẫn dùng khi nhân và cộng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\left(-\\frac{1}{2}\\right)+\\frac{3}{4}$ và $\\left(-\\frac{2}{5}\\right)\\cdot\\left(-\\frac{5}{2}\\right)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng bằng $-\\frac{2}{4}+\\frac{3}{4}=\\frac{1}{4}$.")),
                                    ("why", Text("Quy đồng mẫu $4$ rồi cộng tử. Tử $-2+3$ bằng $1$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích bằng $1$.")),
                                    ("why", Text("Hai số âm nhân với nhau ra số dương, và các thừa số $2$ cùng $5$ được rút gọn hết.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $\\frac{1}{4}$ và tích bằng $1$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Rational(-1,2)+Rational(3,4)")), ("expect", Text("Rational(1,4)"))]),
                                Object(&[("expr", Text("Rational(-2,5)*Rational(-5,2)")), ("expect", Text("1"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\frac{5}{6}-\\frac{1}{6}$.")),
                            ("answer", Text("Hiệu bằng $\\frac{2}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(5,6)-Rational(1,6)")), ("expect", Text("Rational(2,3)"))])])),
                            ("why", Text("Cùng mẫu thì trừ tử. Hiệu $\\frac{4}{6}$ rút gọn thành $\\frac{2}{3}$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\left(-\\frac{3}{4}\\right)\\cdot\\frac{2}{3}$.")),
                            ("answer", Text("Tích bằng $-\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-3,4)*Rational(2,3)")), ("expect", Text("Rational(-1,2)"))])])),
                            ("why", Text("Hai thừa số trái dấu nên tích âm. Sau khi rút gọn các thừa số $3$ và $2$, giá trị tuyệt đối của tích là $\\frac{1}{2}$. Nhớ đặt dấu trừ trước phân số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\frac{7}{2}+\\left(-\\frac{1}{2}\\right)$.")),
                            ("answer", Text("Tổng bằng $3$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(7,2)+Rational(-1,2)")), ("expect", Text("3"))])])),
                            ("why", Text("Cùng mẫu, cộng tử $7+(-1)$ được $6$. Phân số $\\frac{6}{2}$ bằng $3$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Operations with rational numbers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-thuc")),
                    ("title", Text("Số thực và căn bậc hai số học")),
                    ("summary", Text("Mỗi số hữu tỉ là một số thực. Căn bậc hai số học của một số không âm là số thực không âm có bình phương bằng số đó. Căn của một số chính phương là một số nguyên.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sqrt{16}$ và $\\left(\\sqrt{2}\\right)^2$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Căn bậc hai số học của $16$ bằng $4$.")),
                                    ("why", Text("Bình phương của $4$ bằng $16$ và $4$ không âm. Đây là số hữu tỉ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Bình phương của $\\sqrt{2}$ bằng $2$.")),
                                    ("why", Text("Theo định nghĩa, bình phương của căn bậc hai số học trả lại đúng số trong căn.")),
                                ]),
                            ])),
                            ("ket", Text("Căn của $16$ bằng $4$ và bình phương của $\\sqrt{2}$ bằng $2$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("sqrt(16)")), ("expect", Text("4"))]),
                                Object(&[("expr", Text("sqrt(2)**2")), ("expect", Text("2"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\sqrt{36}$.")),
                            ("answer", Text("Căn bậc hai số học bằng $6$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(36)")), ("expect", Text("6"))])])),
                            ("why", Text("Bình phương của $6$ bằng $36$ và $6$ không âm, nên đúng là căn số học.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\sqrt{9}+\\sqrt{4}$.")),
                            ("answer", Text("Tổng bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("sqrt(9)+sqrt(4)")), ("expect", Text("5"))])])),
                            ("why", Text("Mỗi căn của số chính phương là một số nguyên. Cộng $3$ với $2$ được $5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $-\\sqrt{4}$ có phải căn bậc hai số học của $4$ không?")),
                            ("answer", Text("Không. Căn số học bằng $2$, còn $-\\sqrt{4}$ bằng $-2$.")),
                            ("checks", List(&[Object(&[("expr", Text("-sqrt(4)")), ("expect", Text("-2"))])])),
                            ("why", Text("Căn bậc hai số học được quy ước không âm. Số âm có bình phương bằng $4$ nhưng không phải căn số học.")),
                        ]),
                    ])),
                    ("titleEn", Text("Real numbers and square roots")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Rational and real numbers")),
        ]),
        Object(&[
            ("id", Text("ti-le")),
            ("title", Text("Tỉ lệ thức và đại lượng tỉ lệ")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("ti-le-thuc")),
                    ("title", Text("Tính chất cơ bản của tỉ lệ thức")),
                    ("summary", Text("Tỉ lệ thức $\\frac{a}{b}=\\frac{c}{d}$ với $b,d\\neq 0$ tương đương $ad=bc$. Từ một tích đã biết và một thừa số khác $0$, tìm được thừa số còn lại.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cho $\\frac{2}{3}=\\frac{x}{12}$. Tìm $x$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tích chéo cho $3x=2\\cdot 12=24$.")),
                                    ("why", Text("Hai tích chéo của một tỉ lệ thức bằng nhau. Đây là điều kiện cần và đủ khi các mẫu khác $0$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $3\\neq 0$, ta được $x=8$.")),
                                    ("why", Text("Chia cả hai vế cho $3$. Thử lại: $\\frac{2}{3}$ và $\\frac{8}{12}$ cùng bằng một số sau khi rút gọn.")),
                                ]),
                            ])),
                            ("ket", Text("Giá trị $x$ bằng $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(3*x-24, x)[0]")), ("expect", Text("8"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cho $\\frac{4}{5}=\\frac{y}{20}$. Tìm $y$.")),
                            ("answer", Text("Giá trị $y$ bằng $16$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(5*y-80, y)[0]")), ("expect", Text("16"))])])),
                            ("why", Text("Tích chéo cho $5y=80$. Hệ số của $y$ khác $0$ nên chia được.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $ab=24$ và $a=6$, tìm $b$.")),
                            ("answer", Text("Giá trị $b$ bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(6*b-24, b)[0]")), ("expect", Text("4"))])])),
                            ("why", Text("Từ tích hai thừa số, chia cho thừa số khác $0$ để tìm thừa số còn lại.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cho $\\frac{3}{x}=\\frac{1}{4}$ với $x\\neq 0$. Tìm $x$.")),
                            ("answer", Text("Giá trị $x$ bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("solve(x-12, x)[0]")), ("expect", Text("12"))])])),
                            ("why", Text("Tích chéo cho $x=12$. Thử lại, cả hai vế của tỉ lệ thức bằng $\\frac{1}{4}$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Basic properties of proportions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("dai-luong-ti-le")),
                    ("title", Text("Đại lượng tỉ lệ thuận và tỉ lệ nghịch")),
                    ("summary", Text("Hai đại lượng dương tỉ lệ thuận khi thương của chúng không đổi, tỉ lệ nghịch khi tích của chúng không đổi. Dùng một cặp giá trị để tìm hằng số tỉ lệ. Khi biết một giá trị của cặp mới, ta tính được giá trị kia.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một xe đi đều $60$ kilômét trong $2$ giờ. Hỏi trong $3$ giờ xe đi bao nhiêu kilômét? Sáu người làm xong một việc trong $4$ ngày. Tám người làm việc đó trong bao nhiêu ngày, nếu năng suất mỗi người như nhau?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Quãng đường tỉ lệ thuận với thời gian, nên trong $3$ giờ xe đi $\\frac{60}{2}\\cdot 3=90$ kilômét.")),
                                    ("why", Text("Thương quãng đường chia cho thời gian là vận tốc, không đổi khi xe đi đều.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số người tỉ lệ nghịch với số ngày, nên tám người làm trong $\\frac{6\\cdot 4}{8}=3$ ngày.")),
                                    ("why", Text("Tích số người với số ngày không đổi khi khối lượng việc và năng suất mỗi người không đổi.")),
                                ]),
                            ])),
                            ("ket", Text("Xe đi $90$ kilômét, và tám người làm trong $3$ ngày.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("60/2*3")), ("expect", Text("90"))]),
                                Object(&[("expr", Text("6*4/8")), ("expect", Text("3"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một vòi chảy đều được $15$ lít trong $5$ phút. Trong $8$ phút vòi chảy được bao nhiêu lít?")),
                            ("answer", Text("Vòi chảy được $24$ lít.")),
                            ("checks", List(&[Object(&[("expr", Text("15/5*8")), ("expect", Text("24"))])])),
                            ("why", Text("Lượng nước tỉ lệ thuận với thời gian. Lưu lượng $3$ lít mỗi phút nhân với $8$ phút.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Bốn máy làm xong một lô hàng trong $6$ giờ. Ba máy cùng năng suất làm trong bao nhiêu giờ?")),
                            ("answer", Text("Ba máy làm trong $8$ giờ.")),
                            ("checks", List(&[Object(&[("expr", Text("4*6/3")), ("expect", Text("8"))])])),
                            ("why", Text("Số máy tỉ lệ nghịch với số giờ. Tích $4\\cdot 6$ giữ nguyên, rồi chia cho $3$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Giá trị $y$ tỉ lệ thuận với $x$ và $y=12$ khi $x=3$. Tìm $y$ khi $x=5$.")),
                            ("answer", Text("Giá trị $y$ bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("12/3*5")), ("expect", Text("20"))])])),
                            ("why", Text("Thương $y$ chia cho $x$ bằng $4$, không đổi. Nhân $4$ với $5$ được $20$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Direct and inverse proportion")),
                    ("figure", Text("proportion")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-7")),
                    ("title", Text("Tìm đủ tài liệu liên quan")),
                    ("titleEn", Text("Retrieval recall")),
                    ("summary", Text("RAG tìm tài liệu trước khi tạo câu trả lời. Độ bao phủ đo phần tài liệu liên quan đã tìm được.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tăng số tài liệu lấy ra. Khi nào độ bao phủ giữ nguyên?")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Kho có 8 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 6 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Có 6 trong 8 tài liệu liên quan được tìm thấy.")),
                                    ("why", Text("Chỉ đếm tài liệu liên quan trong kết quả.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được 6 × 100 ÷ 8 = 75.")),
                                    ("why", Text("Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 75 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("6*100/8")),
                                    ("expect", Text("75")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Kho có 4 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 2 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?")),
                            ("answer", Text("Kết quả là 50 %.")),
                            ("why", Text("Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 2 × 100 ÷ 4 = 50.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*100/4")),
                                    ("expect", Text("50")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Chỉ đếm tài liệu liên quan trong kết quả."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Kho có 20 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 7 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?")),
                            ("answer", Text("Kết quả là 35 %.")),
                            ("why", Text("Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 7 × 100 ÷ 20 = 35.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("7*100/20")),
                                    ("expect", Text("35")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Chỉ đếm tài liệu liên quan trong kết quả."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(35)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Kho có 25 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 9 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?")),
                            ("answer", Text("Kết quả là 36 %.")),
                            ("why", Text("Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 9 × 100 ÷ 25 = 36.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("9*100/25")),
                                    ("expect", Text("36")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Chỉ đếm tài liệu liên quan trong kết quả."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(36)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-7")),
                    ("title", Text("Tìm đúng trong những gì đã lấy")),
                    ("titleEn", Text("Precision of retrieved results")),
                    ("summary", Text("Precision đo phần tài liệu hữu ích trong nhóm đã lấy. Recall đo phần tìm được trong toàn bộ tài liệu liên quan.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tăng số tài liệu lấy đến khi gặp một tài liệu không liên quan. So sánh hai tỉ lệ.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Máy lấy 5 tài liệu, trong đó 4 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trong 5 tài liệu đã lấy có 4 tài liệu đúng.")),
                                    ("why", Text("Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được 100 × 4 ÷ 5 = 80.")),
                                    ("why", Text("Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 80 %.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*4/5")),
                                    ("expect", Text("80")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Máy lấy 4 tài liệu, trong đó 1 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 25 %.")),
                            ("why", Text("Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 1 ÷ 4 = 25.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*1/4")),
                                    ("expect", Text("25")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(25)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Máy lấy 8 tài liệu, trong đó 6 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 75 %.")),
                            ("why", Text("Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 6 ÷ 8 = 75.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*6/8")),
                                    ("expect", Text("75")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(75)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Máy lấy 20 tài liệu, trong đó 13 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.")),
                            ("answer", Text("Kết quả là 65 %.")),
                            ("why", Text("Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 13 ÷ 20 = 65.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("100*13/20")),
                                    ("expect", Text("65")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(65)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Proportions and proportional quantities")),
        ]),
        Object(&[
            ("id", Text("dai-so")),
            ("title", Text("Biểu thức đại số và đa thức một biến")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("gia-tri-bt")),
                    ("title", Text("Giá trị của biểu thức")),
                    ("summary", Text("Thay số vào mỗi chữ rồi tính theo đúng thứ tự phép tính. Hai chữ khác nhau có thể nhận hai giá trị khác nhau.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính giá trị của $2x+3$ khi $x=4$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Thay $x=4$ được $2\\cdot 4+3$.")),
                                    ("why", Text("Mỗi chỗ có chữ $x$ đều nhận cùng giá trị $4$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Nhân trước rồi cộng: $8+3=11$.")),
                                    ("why", Text("Thứ tự nhân trước cộng sau vẫn giữ khi đã thay số.")),
                                ]),
                            ])),
                            ("ket", Text("Giá trị của biểu thức bằng $11$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*4+3")), ("expect", Text("11"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $x^2-1$ khi $x=5$.")),
                            ("answer", Text("Giá trị bằng $24$.")),
                            ("checks", List(&[Object(&[("expr", Text("5**2-1")), ("expect", Text("24"))])])),
                            ("why", Text("Thay đúng một giá trị vào mọi chỗ có $x$. Bình phương $5$ rồi trừ $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Cộng đơn thức $3x+5x$.")),
                            ("answer", Text("Tổng bằng $8x$.")),
                            ("checks", List(&[Object(&[("expr", Text("3+5")), ("expect", Text("8"))])])),
                            ("why", Text("Hai đơn thức cùng biến và cùng số mũ thì cộng hệ số. Biến $x$ được giữ nguyên.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $a+b$ khi $a=2$ và $b=-7$.")),
                            ("answer", Text("Tổng bằng $-5$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+(-7)")), ("expect", Text("-5"))])])),
                            ("why", Text("Hai chữ khác nhau nhận hai giá trị khác nhau. Cộng $2$ với $-7$ được $-5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Evaluating an expression")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("da-thuc")),
                    ("title", Text("Đa thức một biến")),
                    ("summary", Text("Đa thức một biến là tổng các đơn thức của cùng biến đó. Cộng đa thức thì cộng các hệ số của cùng số mũ. Nhân hai đa thức thì nhân từng số hạng rồi cộng các tích.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $(2x+1)+(3x-4)$ và kiểm tra khi $x=2$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cộng hệ số của $x$ và các hạng tử tự do: $(2+3)x+(1-4)=5x-3$.")),
                                    ("why", Text("Chỉ cộng các số hạng cùng bậc. Hạng tử tự do là số hạng không chứa biến.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Khi $x=2$, giá trị bằng $5\\cdot 2-3=7$.")),
                                    ("why", Text("Thay số sau khi đã thu gọn. Cùng kết quả nếu thay vào tổng ban đầu.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng là đa thức $5x-3$, và giá trị tại $x=2$ bằng $7$.")),
                            ("checks", List(&[Object(&[("expr", Text("(2+3)*2+(1-4)")), ("expect", Text("7"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Viết gọn $(x+2)(x+3)$ rồi tính tại $x=1$.")),
                            ("answer", Text("Đa thức là $x^2+5x+6$, và giá trị tại $x=1$ bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("(1+2)*(1+3)")), ("expect", Text("12"))])])),
                            ("why", Text("Nhân từng số hạng được $x^2+3x+2x+6$. Tại $x=1$, tích hai thừa số $3$ và $4$ cũng bằng $12$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $4x-x$ khi $x=6$.")),
                            ("answer", Text("Giá trị bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("(4-1)*6")), ("expect", Text("18"))])])),
                            ("why", Text("Hiệu hai đơn thức cùng bậc là đơn thức hệ số $3$. Nhân $3$ với $6$ được $18$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đa thức $x^2-4$ tại $x=3$ bằng bao nhiêu?")),
                            ("answer", Text("Giá trị bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**2-4")), ("expect", Text("5"))])])),
                            ("why", Text("Thay $3$ vào biến. Bình phương bằng $9$, trừ $4$ còn $5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Polynomials in one variable")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Algebraic expressions and polynomials in one variable")),
        ]),
        Object(&[
            ("id", Text("tam-giac")),
            ("title", Text("Tam giác")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("tong-goc")),
                    ("title", Text("Tổng ba góc trong của một tam giác")),
                    ("summary", Text("Tổng số đo ba góc trong của một tam giác bằng $180^\\circ$. Biết hai góc thì góc còn lại bằng $180^\\circ$ trừ tổng hai góc đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác có hai góc $50^\\circ$ và $60^\\circ$. Góc thứ ba bằng bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng hai góc đã biết bằng $110^\\circ$.")),
                                    ("why", Text("Cộng đúng hai số đo đã cho, chưa trừ khỏi $180^\\circ$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Góc thứ ba bằng $180^\\circ-110^\\circ=70^\\circ$.")),
                                    ("why", Text("Tổng ba góc trong bằng $180^\\circ$. Góc còn lại bằng $180^\\circ$ trừ tổng hai góc đã biết.")),
                                ]),
                            ])),
                            ("ket", Text("Góc thứ ba bằng $70^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180-50-60")), ("expect", Text("70"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác đều có mỗi góc bằng bao nhiêu độ?")),
                            ("answer", Text("Mỗi góc bằng $60^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180/3")), ("expect", Text("60"))])])),
                            ("why", Text("Ba góc bằng nhau và có tổng $180^\\circ$. Chia đều cho ba góc.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tam giác vuông có một góc nhọn $35^\\circ$. Góc nhọn còn lại bằng bao nhiêu độ?")),
                            ("answer", Text("Góc còn lại bằng $55^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("90-35")), ("expect", Text("55"))])])),
                            ("why", Text("Hai góc nhọn của tam giác vuông có tổng $90^\\circ$. Góc vuông đã chiếm $90^\\circ$ trong tổng $180^\\circ$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tam giác có các góc $40^\\circ$, $60^\\circ$ và $80^\\circ$. Tổng ba góc bằng bao nhiêu độ?")),
                            ("answer", Text("Tổng bằng $180^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("40+60+80")), ("expect", Text("180"))])])),
                            ("why", Text("Cộng đủ ba số đo. Kết quả khớp định lí tổng ba góc trong.")),
                        ]),
                    ])),
                    ("titleEn", Text("Angle sum of a triangle")),
                    ("figure", Text("triangle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bang-nhau")),
                    ("title", Text("Tam giác bằng nhau")),
                    ("summary", Text("Hai tam giác bằng nhau khi các cạnh và các góc tương ứng bằng nhau. Trường hợp cạnh-cạnh-cạnh: nếu ba cạnh của tam giác này lần lượt bằng ba cạnh của tam giác kia thì hai tam giác bằng nhau.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác $ABC$ có các cạnh $5$, $6$ và $7$. Tam giác $DEF$ có các cạnh $5$, $6$ và $7$. Hai tam giác có bằng nhau không, và chu vi mỗi tam giác bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ba cặp cạnh tương ứng bằng nhau, nên hai tam giác bằng nhau theo trường hợp cạnh-cạnh-cạnh.")),
                                    ("why", Text("Đủ ba cạnh, không cần thêm một góc. Các góc tương ứng khi đó cũng bằng nhau.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Chu vi mỗi tam giác bằng $5+6+7=18$.")),
                                    ("why", Text("Hai tam giác bằng nhau có chu vi bằng nhau vì các cạnh tương ứng bằng nhau.")),
                                ]),
                            ])),
                            ("ket", Text("Hai tam giác bằng nhau và mỗi tam giác có chu vi $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("5+6+7")), ("expect", Text("18"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác bằng nhau với tam giác có các cạnh $5$, $6$ và $7$. Chu vi của tam giác kia bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("5+6+7")), ("expect", Text("18"))])])),
                            ("why", Text("Tam giác bằng nhau thì các cạnh tương ứng bằng nhau, nên chu vi bằng tổng đúng ba cạnh đã cho.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tam giác có các cạnh $3$, $4$ và $5$. Chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("3+4+5")), ("expect", Text("12"))])])),
                            ("why", Text("Chu vi là tổng ba cạnh. Bộ ba này cũng là một trường hợp dùng được cho cạnh-cạnh-cạnh khi tam giác kia có cùng ba cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hai tam giác có các cạnh $7$, $8$, $9$ và $7$, $8$, $9$. Chúng bằng nhau theo trường hợp nào, và chu vi mỗi tam giác bằng bao nhiêu?")),
                            ("answer", Text("Bằng nhau theo cạnh-cạnh-cạnh. Chu vi bằng $24$.")),
                            ("checks", List(&[Object(&[("expr", Text("7+8+9")), ("expect", Text("24"))])])),
                            ("why", Text("Đủ ba cặp cạnh tương ứng bằng nhau thì dùng cạnh-cạnh-cạnh. Chu vi là tổng ba cạnh.")),
                        ]),
                    ])),
                    ("titleEn", Text("Congruent triangles")),
                    ("figure", Text("triangle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("can-deu")),
                    ("title", Text("Tam giác cân và tam giác đều")),
                    ("summary", Text("Tam giác cân có hai cạnh bên bằng nhau và hai góc đáy bằng nhau. Tam giác đều có ba cạnh bằng nhau và mỗi góc bằng $60^\\circ$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác cân có góc ở đỉnh bằng $40^\\circ$. Mỗi góc đáy bằng bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai góc đáy cộng lại bằng $180^\\circ-40^\\circ=140^\\circ$.")),
                                    ("why", Text("Tổng ba góc trong bằng $180^\\circ$. Góc đỉnh đã biết nên phần còn lại thuộc hai góc đáy.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hai góc đáy bằng nhau, nên mỗi góc bằng $70^\\circ$.")),
                                    ("why", Text("Tam giác cân có hai góc đáy bằng nhau. Chia $140^\\circ$ cho $2$ ra $70^\\circ$.")),
                                ]),
                            ])),
                            ("ket", Text("Mỗi góc đáy bằng $70^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("(180-40)/2")), ("expect", Text("70"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác đều cạnh $6$ có chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("6*3")), ("expect", Text("18"))])])),
                            ("why", Text("Ba cạnh của tam giác đều bằng nhau. Nhân độ dài một cạnh với $3$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tam giác cân có hai góc đáy, mỗi góc $50^\\circ$. Góc ở đỉnh bằng bao nhiêu độ?")),
                            ("answer", Text("Góc ở đỉnh bằng $80^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180-50-50")), ("expect", Text("80"))])])),
                            ("why", Text("Hai góc đáy bằng nhau. Phần còn lại của tổng $180^\\circ$ là góc đỉnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Góc ngoài kề bù với một góc trong $50^\\circ$ bằng bao nhiêu độ?")),
                            ("answer", Text("Góc kề bù bằng $130^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180-50")), ("expect", Text("130"))])])),
                            ("why", Text("Hai góc kề bù có tổng $180^\\circ$. Biết một góc thì góc kia là phần bù đến $180^\\circ$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Isosceles and equilateral triangles")),
                    ("figure", Text("triangle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Triangles")),
        ]),
        Object(&[
            ("id", Text("thong-ke")),
            ("title", Text("Thống kê và xác suất")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("doan-thang")),
                    ("title", Text("Biểu đồ đoạn thẳng")),
                    ("summary", Text("Biểu đồ đoạn thẳng nối các điểm theo thứ tự thời gian. Đoạn đi lên khi số liệu tăng, đi xuống khi số liệu giảm. Hiệu hai mốc liên tiếp là mức thay đổi.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Nhiệt độ ba buổi là $20^\\circ\\mathrm{C}$, $26^\\circ\\mathrm{C}$ và $23^\\circ\\mathrm{C}$. Từ buổi một sang buổi hai, nhiệt độ tăng bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Hai mốc liên tiếp là $20$ và $26$.")),
                                    ("why", Text("Biểu đồ đoạn thẳng đọc theo đúng thứ tự các mốc, không nhảy cóc.")),
                                ]),
                                Object(&[("claim", Text("Mức tăng bằng $26-20=6$ độ.")), ("why", Text("Hiệu dương nghĩa là đoạn thẳng đi lên."))]),
                            ])),
                            ("ket", Text("Nhiệt độ tăng $6$ độ.")),
                            ("checks", List(&[Object(&[("expr", Text("26-20")), ("expect", Text("6"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Từ $26^\\circ\\mathrm{C}$ xuống $23^\\circ\\mathrm{C}$, nhiệt độ giảm bao nhiêu độ?")),
                            ("answer", Text("Nhiệt độ giảm $3$ độ.")),
                            ("checks", List(&[Object(&[("expr", Text("26-23")), ("expect", Text("3"))])])),
                            ("why", Text("Hiệu của mốc trước trừ mốc sau là mức giảm. Đoạn thẳng tương ứng đi xuống.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đoạn thẳng trên biểu đồ nối mốc $4$ với mốc $9$. Mức tăng bằng bao nhiêu?")),
                            ("answer", Text("Mức tăng bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("9-4")), ("expect", Text("5"))])])),
                            ("why", Text("Đi từ trái sang phải theo thời gian. Mốc sau lớn hơn mốc trước nên đoạn đi lên.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba mốc $2, 5, 5$. Đoạn thứ hai đi lên, đi xuống hay nằm ngang?")),
                            ("answer", Text("Đoạn thứ hai nằm ngang.")),
                            ("checks", List(&[Object(&[("expr", Text("5-5")), ("expect", Text("0"))])])),
                            ("why", Text("Hai mốc bằng nhau thì hiệu bằng $0$. Đoạn thẳng nằm ngang.")),
                        ]),
                    ])),
                    ("titleEn", Text("Line graphs")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("quat-tron")),
                    ("title", Text("Biểu đồ quạt tròn")),
                    ("summary", Text("Một biểu đồ quạt tròn dùng cả hình tròn, tức $360^\\circ$, để biểu diễn toàn bộ nhóm khảo sát. Góc ở tâm của mỗi hình quạt bằng tỉ phần của nhóm tương ứng nhân với $360^\\circ$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một lớp $40$ bạn có $10$ bạn chọn môn A. Quạt của môn A có số đo bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phần của môn A là $\\frac{10}{40}=\\frac{1}{4}$.")),
                                    ("why", Text("Tử đếm bạn chọn môn A. Mẫu đếm cả lớp, tức cả hình tròn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Số đo quạt bằng $\\frac{1}{4}\\cdot 360^\\circ=90^\\circ$.")),
                                    ("why", Text("Nhân phần đó với một vòng $360^\\circ$. Quạt vuông là một phần tư hình tròn.")),
                                ]),
                            ])),
                            ("ket", Text("Quạt của môn A là $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(10,40)*360")), ("expect", Text("90"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một nửa hình tròn ứng với bao nhiêu độ?")),
                            ("answer", Text("Một nửa là $180^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,2)*360")), ("expect", Text("180"))])])),
                            ("why", Text("Một nửa của $360^\\circ$ là góc bẹt. Quạt này chiếm nửa biểu đồ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nhóm chiếm $\\frac{1}{5}$ số bạn. Quạt đó bao nhiêu độ?")),
                            ("answer", Text("Quạt là $72^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,5)*360")), ("expect", Text("72"))])])),
                            ("why", Text("Nhân phần của nhóm với $360^\\circ$. Một phần năm của $360$ là $72$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba quạt $90^\\circ$, $120^\\circ$ và phần còn lại. Phần còn lại bao nhiêu độ?")),
                            ("answer", Text("Phần còn lại là $150^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("360-90-120")), ("expect", Text("150"))])])),
                            ("why", Text("Tổng các quạt của một biểu đồ đủ nhóm bằng $360^\\circ$. Trừ hai quạt đã biết.")),
                        ]),
                    ])),
                    ("titleEn", Text("Pie charts")),
                    ("figure", Text("circle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("xs-bien-co")),
                    ("title", Text("Xác suất của biến cố")),
                    ("summary", Text("Khi các kết quả đồng khả năng, xác suất của biến cố $A$ là $\\frac{n(A)}{n(\\Omega)}$. Tử đếm kết quả thuận lợi. Mẫu đếm mọi kết quả có thể.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Túi có $3$ bi đỏ và $2$ bi xanh, các bi cùng khả năng được rút. Xác suất rút được bi đỏ bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Có $5$ bi, nên $n(\\Omega)=5$. Có $3$ bi đỏ.")),
                                    ("why", Text("Mỗi bi là một kết quả. Bi đỏ là kết quả thuận lợi của biến cố đang xét.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Xác suất bằng $\\frac{3}{5}$.")),
                                    ("why", Text("Chia số kết quả thuận lợi cho số kết quả có thể. Phân số này đã tối giản.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất rút được bi đỏ bằng $\\frac{3}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)")), ("expect", Text("3/5"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một xúc xắc cân đối có $6$ mặt. Xác suất ra mặt $6$ bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{1}{6}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,6)")), ("expect", Text("1/6"))])])),
                            ("why", Text("Có một mặt thuận lợi trong sáu mặt đồng khả năng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Túi $3$ bi đỏ và $2$ bi xanh. Xác suất rút được bi xanh bằng bao nhiêu?")),
                            ("answer", Text("Xác suất bằng $\\frac{2}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,5)")), ("expect", Text("2/5"))])])),
                            ("why", Text("Hai bi xanh trên năm bi. Đây là biến cố còn lại so với biến cố rút bi đỏ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Xác suất bi đỏ $\\frac{3}{5}$ và xác suất bi xanh $\\frac{2}{5}$. Tổng hai xác suất bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)+Rational(2,5)")), ("expect", Text("1"))])])),
                            ("why", Text("Hai biến cố này không xảy ra cùng lúc và phủ hết các bi trong túi.")),
                        ]),
                    ])),
                    ("titleEn", Text("Probability of an event")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Statistics and probability")),
        ]),
        Object(&[
            ("id", Text("khoi-7")),
            ("title", Text("Hình khối trong thực tiễn")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("hop-lap-phuong-7")),
                    ("title", Text("Hình hộp chữ nhật và hình lập phương")),
                    ("summary", Text("Hình hộp chữ nhật có hai đáy kích thước $a, b$ và chiều cao $h$ có diện tích xung quanh $2(a+b)h$ và thể tích $abh$. Với hình lập phương cạnh $a$, thể tích là $a^3$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình hộp chữ nhật có đáy $4$ và $3$, chiều cao $5$. Tính diện tích xung quanh và thể tích.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích xung quanh bằng $2(4+3)\\cdot 5=70$.")),
                                    ("why", Text("Chu vi đáy bằng $2(4+3)=14$, nhân với chiều cao $5$ được $70$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Thể tích bằng $4\\cdot 3\\cdot 5=60$.")),
                                    ("why", Text("Thể tích hình hộp chữ nhật bằng tích ba kích thước dài, rộng và cao.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích xung quanh bằng $70$ và thể tích bằng $60$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("2*(4+3)*5")), ("expect", Text("70"))]),
                                Object(&[("expr", Text("4*3*5")), ("expect", Text("60"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $4$ có thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $64$.")),
                            ("checks", List(&[Object(&[("expr", Text("4**3")), ("expect", Text("64"))])])),
                            ("why", Text("Lập phương độ dài cạnh cho thể tích hình lập phương.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình hộp chữ nhật đáy $5$ và $2$, cao $3$ có diện tích xung quanh bằng bao nhiêu?")),
                            ("answer", Text("Diện tích xung quanh bằng $42$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*(5+2)*3")), ("expect", Text("42"))])])),
                            ("why", Text("Lấy chu vi đáy nhân với chiều cao.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình hộp chữ nhật có diện tích đáy $12$ và chiều cao $6$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $72$.")),
                            ("checks", List(&[Object(&[("expr", Text("12*6")), ("expect", Text("72"))])])),
                            ("why", Text("Thể tích bằng diện tích đáy nhân chiều cao tương ứng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Cuboids and cubes")),
                    ("figure", Text("cube")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("lang-tru-dung-7")),
                    ("title", Text("Hình lăng trụ đứng tam giác và tứ giác")),
                    ("summary", Text("Hình lăng trụ đứng có các mặt bên là hình chữ nhật vuông góc với hai đáy. Diện tích xung quanh bằng chu vi đáy nhân chiều cao, còn thể tích bằng diện tích đáy nhân chiều cao.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Lăng trụ đứng có đáy là tam giác vuông cạnh góc vuông $3$ và $4$, cạnh huyền $5$, chiều cao $6$. Tính diện tích xung quanh và thể tích.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Chu vi đáy là $3+4+5=12$, nên diện tích xung quanh bằng $12\\cdot 6=72$.")),
                                    ("why", Text("Diện tích xung quanh của lăng trụ đứng bằng chu vi đáy nhân chiều cao.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Diện tích đáy là $\\frac{1}{2}\\cdot 3\\cdot 4=6$, nên thể tích bằng $6\\cdot 6=36$.")),
                                    ("why", Text("Thể tích lăng trụ đứng bằng diện tích mặt đáy nhân với chiều cao.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích xung quanh bằng $72$ và thể tích bằng $36$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("(3+4+5)*6")), ("expect", Text("72"))]),
                                Object(&[("expr", Text("Rational(1,2)*3*4*6")), ("expect", Text("36"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Lăng trụ đứng có chu vi đáy $15$ và chiều cao $4$. Diện tích xung quanh bằng bao nhiêu?")),
                            ("answer", Text("Diện tích xung quanh bằng $60$.")),
                            ("checks", List(&[Object(&[("expr", Text("15*4")), ("expect", Text("60"))])])),
                            ("why", Text("Nhân chu vi đáy với chiều cao của hình lăng trụ đứng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Lăng trụ đứng có diện tích đáy $18$ và chiều cao $5$. Thể tích bằng bao nhiêu?")),
                            ("answer", Text("Thể tích bằng $90$.")),
                            ("checks", List(&[Object(&[("expr", Text("18*5")), ("expect", Text("90"))])])),
                            ("why", Text("Nhân diện tích đáy với chiều cao để tìm thể tích.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Lăng trụ đứng đáy vuông cạnh $3$ và chiều cao $7$. Diện tích xung quanh bằng bao nhiêu?")),
                            ("answer", Text("Diện tích xung quanh bằng $84$.")),
                            ("checks", List(&[Object(&[("expr", Text("4*3*7")), ("expect", Text("84"))])])),
                            ("why", Text("Chu vi đáy vuông bằng $4\\cdot 3=12$, nhân chiều cao $7$ được $84$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Right triangular and quadrilateral prisms")),
                    ("figure", Text("prism")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("3D solids in practice")),
        ]),
        Object(&[
            ("id", Text("kinh-te-7")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("nang-suat-in")),
                    ("title", Text("Năng suất và thời gian sản xuất")),
                    ("titleEn", Text("Productivity and production time")),
                    ("summary", Text("Với cùng một đơn hàng, số máy và thời gian tỉ lệ nghịch nếu các máy chạy đều, nhanh như nhau và chia việc được đều.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Có 3 máy in xong một đơn hàng trong 8 giờ. Dùng 4 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đơn hàng cần 3 × 8 = 24 giờ máy.")),
                                    ("why", Text("Tổng số giờ máy cần cho đơn hàng không đổi. Hai máy chạy một giờ làm được bằng một máy chạy hai giờ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $3\\times 8\\div 4=6$.")),
                                    ("why", Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 6 giờ.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3*8/4")),
                                    ("expect", Text("6")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Có 2 máy in xong một đơn hàng trong 6 giờ. Dùng 3 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?")),
                            ("answer", Text("Kết quả là 4 giờ.")),
                            ("why", Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $2\\times 6\\div 3=4$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2*6/3")),
                                    ("expect", Text("4")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(4)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 5 máy in xong một đơn hàng trong 6 giờ. Dùng 2 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?")),
                            ("answer", Text("Kết quả là 15 giờ.")),
                            ("why", Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $5\\times 6\\div 2=15$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("5*6/2")),
                                    ("expect", Text("15")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(15)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Có 6 máy in xong một đơn hàng trong 14 giờ. Dùng 7 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?")),
                            ("answer", Text("Kết quả là 12 giờ.")),
                            ("why", Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $6\\times 14\\div 7=12$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("6*14/7")),
                                    ("expect", Text("12")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(12)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("gia-ti-le")),
                    ("title", Text("Đơn hàng và tỉ lệ thuận")),
                    ("titleEn", Text("Orders and direct proportion")),
                    ("summary", Text("Nếu đơn giá không đổi và không có phụ phí thì tổng tiền tỉ lệ thuận với số sản phẩm.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một đơn giá 180 nghìn đồng cho 3 áo. Cùng đơn giá, mua 5 áo hết bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Giá mỗi áo là 180 ÷ 3 = 60 nghìn đồng.")),
                                    ("why", Text("Chia tổng tiền cho số sản phẩm dương luôn cho cùng một đơn giá.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $180\\div 3\\times 5=300$.")),
                                    ("why", Text("Tìm giá một áo rồi nhân với số áo mới.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 300 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("180/3*5")),
                                    ("expect", Text("300")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Một đơn giá 120 nghìn đồng cho 4 áo. Cùng đơn giá, mua 6 áo hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 180 nghìn đồng.")),
                            ("why", Text("Tìm giá một áo rồi nhân với số áo mới. Ta tính được $120\\div 4\\times 6=180$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("120/4*6")),
                                    ("expect", Text("180")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Tìm giá một áo rồi nhân với số áo mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(180)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đơn giá 315 nghìn đồng cho 7 áo. Cùng đơn giá, mua 9 áo hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 405 nghìn đồng.")),
                            ("why", Text("Tìm giá một áo rồi nhân với số áo mới. Ta tính được $315\\div 7\\times 9=405$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("315/7*9")),
                                    ("expect", Text("405")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Tìm giá một áo rồi nhân với số áo mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(405)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Một đơn giá 450 nghìn đồng cho 12 áo. Cùng đơn giá, mua 8 áo hết bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 300 nghìn đồng.")),
                            ("why", Text("Tìm giá một áo rồi nhân với số áo mới. Ta tính được $450\\div 12\\times 8=300$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("450/12*8")),
                                    ("expect", Text("300")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Tìm giá một áo rồi nhân với số áo mới."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(300)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
