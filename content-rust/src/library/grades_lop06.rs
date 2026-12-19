use super::{Node, Node::*};

pub(super) static LOP06: Node = Object(&[
    ("grade", Int(6)),
    ("band", Text("thcs")),
    ("title", Text("Số tự nhiên, số nguyên tố, phân số âm, hỗn số, ước lượng và hình đều.")),
    ("titleEn", Text("Natural numbers, prime numbers, negative fractions, mixed numbers, estimation and regular shapes.")),
    ("chapters", List(&[
        Object(&[
            ("id", Text("so-tu-nhien")),
            ("title", Text("Số tự nhiên")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("thu-tu-tinh")),
                    ("title", Text("Thứ tự thực hiện phép tính")),
                    ("summary", Text("Trong một dãy tính, làm trong ngoặc trước, rồi nhân và chia, sau đó mới cộng và trừ. Các phép cùng mức làm từ trái sang phải.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $2+3\\cdot 4$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Nhân trước: $3\\cdot 4=12$.")),
                                    ("why", Text("Phép nhân đứng trước phép cộng khi không có ngoặc.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng sau: $2+12=14$.")),
                                    ("why", Text("Chỉ cộng sau khi đã có tích. Làm $2+3$ trước sẽ ra một kết quả khác.")),
                                ]),
                            ])),
                            ("ket", Text("Giá trị của biểu thức bằng $14$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+3*4")), ("expect", Text("14"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $(2+3)\\cdot 4$.")),
                            ("answer", Text("Giá trị bằng $20$.")),
                            ("checks", List(&[Object(&[("expr", Text("(2+3)*4")), ("expect", Text("20"))])])),
                            ("why", Text("Ngoặc bắt buộc cộng hai số trước. Tổng $5$ nhân với $4$ bằng $20$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $20-6\\div 2$.")),
                            ("answer", Text("Giá trị bằng $17$.")),
                            ("checks", List(&[Object(&[("expr", Text("20-6/2")), ("expect", Text("17"))])])),
                            ("why", Text("Phép chia đứng trước phép trừ. Thương $3$ được trừ khỏi $20$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $8\\div 2+1$.")),
                            ("answer", Text("Giá trị bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("8/2+1")), ("expect", Text("5"))])])),
                            ("why", Text("Chia trước được $4$, rồi cộng $1$. Không cộng $2$ với $1$ trước khi chia.")),
                        ]),
                    ])),
                    ("titleEn", Text("Order of operations")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("luy-thua")),
                    ("title", Text("Lũy thừa với số mũ tự nhiên")),
                    ("summary", Text("Với số mũ nguyên dương, $a^n$ là tích của $n$ thừa số bằng $a$. Đặc biệt, $a^1=a$. Số mũ cho biết có bao nhiêu thừa số $a$ trong tích.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $2^5$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Năm thừa số $2$ nhân với nhau: $2\\cdot 2\\cdot 2\\cdot 2\\cdot 2$.")),
                                    ("why", Text("Số mũ $5$ đếm số thừa số, không phải cộng thêm $5$.")),
                                ]),
                                Object(&[("claim", Text("Tích bằng $32$.")), ("why", Text("Nhân lần lượt được $4$, $8$, $16$, rồi $32$."))]),
                            ])),
                            ("ket", Text("Giá trị bằng $32$.")),
                            ("checks", List(&[Object(&[("expr", Text("2**5")), ("expect", Text("32"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $3^3$.")),
                            ("answer", Text("Giá trị bằng $27$.")),
                            ("checks", List(&[Object(&[("expr", Text("3**3")), ("expect", Text("27"))])])),
                            ("why", Text("Ba thừa số $3$ nhân với nhau. Tích $3\\cdot 3\\cdot 3$ bằng $27$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $10^2$.")),
                            ("answer", Text("Giá trị bằng $100$.")),
                            ("checks", List(&[Object(&[("expr", Text("10**2")), ("expect", Text("100"))])])),
                            ("why", Text("Bình phương của $10$ là tích của hai thừa số $10$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $5^1$.")),
                            ("answer", Text("Giá trị bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("5**1")), ("expect", Text("5"))])])),
                            ("why", Text("Số mũ $1$ nghĩa là còn đúng một thừa số, bằng chính cơ số.")),
                        ]),
                    ])),
                    ("titleEn", Text("Powers with natural-number exponents")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Natural numbers")),
        ]),
        Object(&[
            ("id", Text("chia-het")),
            ("title", Text("Tính chia hết")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("ucln")),
                    ("title", Text("Ước chung lớn nhất và bội chung nhỏ nhất")),
                    ("summary", Text("Ước chung lớn nhất của hai số nguyên dương là số nguyên dương lớn nhất mà cả hai số cùng chia hết cho nó. Bội chung nhỏ nhất là số nguyên dương nhỏ nhất chia hết cho cả hai số.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tìm ước chung lớn nhất và bội chung nhỏ nhất của $12$ và $18$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ước chung lớn nhất bằng $6$.")),
                                    ("why", Text("Số $6$ là ước của cả $12$ và $18$. Không có ước chung nào lớn hơn.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Bội chung nhỏ nhất bằng $36$.")),
                                    ("why", Text("Tích hai số chia cho ước chung lớn nhất cũng ra $36$. Đây là bội chung dương nhỏ nhất.")),
                                ]),
                            ])),
                            ("ket", Text("Ước chung lớn nhất bằng $6$ và bội chung nhỏ nhất bằng $36$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("gcd(12,18)")), ("expect", Text("6"))]),
                                Object(&[("expr", Text("lcm(12,18)")), ("expect", Text("36"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tìm ước chung lớn nhất của $8$ và $12$.")),
                            ("answer", Text("Ước chung lớn nhất bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("gcd(8,12)")), ("expect", Text("4"))])])),
                            ("why", Text("Số $4$ là ước của cả $8$ và $12$. Không có ước chung dương nào lớn hơn.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tìm bội chung nhỏ nhất của $4$ và $6$.")),
                            ("answer", Text("Bội chung nhỏ nhất bằng $12$.")),
                            ("checks", List(&[Object(&[("expr", Text("lcm(4,6)")), ("expect", Text("12"))])])),
                            ("why", Text("Số $12$ là bội chung dương nhỏ nhất của $4$ và của $6$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $135$ có chia hết cho $9$ không? Hãy dùng tổng các chữ số.")),
                            ("answer", Text("Có, vì tổng chữ số bằng $9$ và $135=9\\cdot 15$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+3+5")), ("expect", Text("9"))])])),
                            ("why", Text("Một số chia hết cho $9$ khi tổng các chữ số của nó chia hết cho $9$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Highest common factor and lowest common multiple")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-nguyen-to")),
                    ("title", Text("Số nguyên tố và phân tích thừa số nguyên tố")),
                    ("summary", Text("Số nguyên tố là số nguyên lớn hơn $1$, chỉ có hai ước dương là $1$ và chính nó. Hợp số có ước khác hai ước đó. Mọi hợp số viết được thành tích các số nguyên tố.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số $13$ là số nguyên tố hay hợp số? Phân tích $12$ thành tích các số nguyên tố.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số $13$ là số nguyên tố.")),
                                    ("why", Text("Số $13$ lớn hơn $1$ và không chia hết cho $2$, $3$ hay $5$, tức không có ước dương nào khác $1$ và $13$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $12=2^2\\cdot 3$.")),
                                    ("why", Text("Tách $12=2\\cdot 6$, rồi $6=2\\cdot 3$. Các thừa số $2$ và $3$ đều là số nguyên tố.")),
                                ]),
                            ])),
                            ("ket", Text("Số $13$ là số nguyên tố và $12=2^2\\cdot 3$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("isprime(13)")), ("expect", Text("True"))]),
                                Object(&[("expr", Text("2**2*3")), ("expect", Text("12"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số $15$ có phải số nguyên tố không?")),
                            ("answer", Text("Không. Số $15$ là hợp số vì $15=3\\cdot 5$.")),
                            ("checks", List(&[Object(&[("expr", Text("isprime(15)")), ("expect", Text("False"))])])),
                            ("why", Text("Số $15$ có ước $3$ khác $1$ và khác chính nó, nên không phải số nguyên tố.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số $2$ có phải số nguyên tố không?")),
                            ("answer", Text("Có. Số $2$ là số nguyên tố chẵn duy nhất.")),
                            ("checks", List(&[Object(&[("expr", Text("isprime(2)")), ("expect", Text("True"))])])),
                            ("why", Text("Số $2$ lớn hơn $1$ và chỉ có hai ước dương là $1$ và $2$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Kiểm tra phân tích $18=2\\cdot 3^2$.")),
                            ("answer", Text("Phân tích đúng, vì $2\\cdot 9=18$.")),
                            ("checks", List(&[Object(&[("expr", Text("2*3**2")), ("expect", Text("18"))])])),
                            ("why", Text("Mỗi thừa số đều là số nguyên tố. Bình phương của $3$ đếm hai lần thừa số $3$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Prime numbers and prime factorisation")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Divisibility")),
        ]),
        Object(&[
            ("id", Text("so-nguyen")),
            ("title", Text("Số nguyên")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("cong-tru-nguyen")),
                    ("title", Text("Cộng và nhân số nguyên")),
                    ("summary", Text("Cộng một số âm là trừ trị tuyệt đối của số đó. Tích hai số cùng dấu thì dương, khác dấu thì âm.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $(-3)+5$ và $(-4)\\cdot(-3)$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng $(-3)+5$ bằng $2$.")),
                                    ("why", Text("Từ $-3$ đi thêm $5$ đơn vị về phía dương thì tới $2$.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tích $(-4)\\cdot(-3)$ bằng $12$.")),
                                    ("why", Text("Hai thừa số cùng dấu âm, nên tích dương và bằng tích các trị tuyệt đối.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $2$ và tích bằng $12$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("-3+5")), ("expect", Text("2"))]),
                                Object(&[("expr", Text("(-4)*(-3)")), ("expect", Text("12"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $7+(-10)$.")),
                            ("answer", Text("Tổng bằng $-3$.")),
                            ("checks", List(&[Object(&[("expr", Text("7+(-10)")), ("expect", Text("-3"))])])),
                            ("why", Text("Cộng một số âm là trừ trị tuyệt đối của số đó khỏi $7$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $(-6)\\cdot 2$.")),
                            ("answer", Text("Tích bằng $-12$.")),
                            ("checks", List(&[Object(&[("expr", Text("(-6)*2")), ("expect", Text("-12"))])])),
                            ("why", Text("Hai thừa số trái dấu nên tích âm. Giá trị tuyệt đối của tích bằng $6\\cdot 2$, vì vậy tích bằng −12.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $(-8)-(-3)$.")),
                            ("answer", Text("Hiệu bằng $-5$.")),
                            ("checks", List(&[Object(&[("expr", Text("-8-(-3)")), ("expect", Text("-5"))])])),
                            ("why", Text("Trừ một số âm là cộng trị tuyệt đối của số đó. Từ $-8$ cộng $3$ được $-5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Adding and multiplying integers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("tri-tuyet-doi")),
                    ("title", Text("Trị tuyệt đối và so sánh số nguyên")),
                    ("summary", Text("Trị tuyệt đối của một số nguyên là khoảng cách từ số đó đến $0$ trên trục số. Số nào nằm bên phải thì lớn hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $|-7|$ và so sánh $-7$ với $-2$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Trị tuyệt đối $|-7|$ bằng $7$.")),
                                    ("why", Text("Khoảng cách từ $-7$ đến $0$ bằng $7$ đơn vị. Trị tuyệt đối không âm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta có $-7<-2$, vì $-7$ nằm bên trái $-2$.")),
                                    ("why", Text("Trên trục số, số bên trái nhỏ hơn số bên phải.")),
                                ]),
                            ])),
                            ("ket", Text("Trị tuyệt đối bằng $7$ và $-7<-2$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(-7)")), ("expect", Text("7"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $|4|$ và $|-4|$.")),
                            ("answer", Text("Cả hai trị tuyệt đối đều bằng $4$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(-4)")), ("expect", Text("4"))])])),
                            ("why", Text("Hai số đối nhau có cùng khoảng cách đến $0$, nên cùng trị tuyệt đối.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $-10$ hay $-1$?")),
                            ("answer", Text("Số $-1$ lớn hơn số $-10$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(-10)-Abs(-1)")), ("expect", Text("9"))])])),
                            ("why", Text("Số $-1$ nằm bên phải $-10$ trên trục số. Hiệu hai trị tuyệt đối cho khoảng cách giữa chúng.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $|-3|+|2|$.")),
                            ("answer", Text("Tổng bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(-3)+Abs(2)")), ("expect", Text("5"))])])),
                            ("why", Text("Mỗi trị tuyệt đối là số không âm. Cộng $3$ với $2$ được $5$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Absolute value and comparing integers")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hoc-may-6")),
                    ("title", Text("Sai số có dấu")),
                    ("titleEn", Text("Signed residuals")),
                    ("summary", Text("Phần dư bằng giá trị thật trừ dự đoán. Dấu của nó cho biết máy dự đoán cao hay thấp.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Thay đổi độ dốc và tìm một điểm nằm dưới đường dự đoán.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Nhiệt độ thật là -2 °C, dự báo là -5 °C. Phần dư bằng bao nhiêu độ C?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phép trừ cần tính là −2 − (−5).")),
                                    ("why", Text("Viết nhiệt độ thật trước dấu trừ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được -2-(-5) = 3.")),
                                    ("why", Text("Trừ số âm tương đương cộng số đối của nó.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 3 °C.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("-2-(-5)")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Nhiệt độ thật là 6 °C, dự báo là 8 °C. Phần dư bằng bao nhiêu độ C?")),
                            ("answer", Text("Kết quả là -2 °C.")),
                            ("why", Text("Trừ một số là cộng với số đối của nó. Ta tính được 6-(8) = -2.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("6-(8)")),
                                    ("expect", Text("-2")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Viết nhiệt độ thật trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-2)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Nhiệt độ thật là -3 °C, dự báo là 4 °C. Phần dư bằng bao nhiêu độ C?")),
                            ("answer", Text("Kết quả là -7 °C.")),
                            ("why", Text("Trừ một số là cộng với số đối của nó. Ta tính được -3-(4) = -7.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("-3-(4)")),
                                    ("expect", Text("-7")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Viết nhiệt độ thật trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-7)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Nhiệt độ thật là -9 °C, dự báo là -2 °C. Phần dư bằng bao nhiêu độ C?")),
                            ("answer", Text("Kết quả là -7 °C.")),
                            ("why", Text("Trừ số âm tương đương cộng số đối của nó. Ta tính được -9-(-2) = -7.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("-9-(-2)")),
                                    ("expect", Text("-7")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Viết nhiệt độ thật trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-7)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("hoc-may-tiep-6")),
                    ("title", Text("Tìm biên ảnh bằng phép trừ")),
                    ("titleEn", Text("Detecting edges by subtraction")),
                    ("summary", Text("Trong ảnh nhị phân, ô sáng mang giá trị 1, ô tối mang giá trị 0. Bộ lọc lấy tổng cột phải trừ tổng cột trái của khung 3 × 3.")),
                    ("dataNote", Text("Thử trên mô phỏng với bộ số riêng. Tìm vị trí cho kết quả lớn nhất rồi kiểm tra hai cột ngoài.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Cột trái có 3 ô sáng, cột phải có 1 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tổng phải là 1 và tổng trái là 3.")),
                                    ("why", Text("Viết số bên phải trước dấu trừ.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được 1-3 = -2.")),
                                    ("why", Text("Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là -2.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("1-3")),
                                    ("expect", Text("-2")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Cột trái có 0 ô sáng, cột phải có 3 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là 3.")),
                            ("why", Text("Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 3-0 = 3.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("3-0")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Viết số bên phải trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Cột trái có 2 ô sáng, cột phải có 2 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là 0.")),
                            ("why", Text("Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 2-2 = 0.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("2-2")),
                                    ("expect", Text("0")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Viết số bên phải trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Cột trái có 3 ô sáng, cột phải có 0 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?")),
                            ("answer", Text("Kết quả là -3.")),
                            ("why", Text("Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 0-3 = -3.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("0-3")),
                                    ("expect", Text("-3")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Viết số bên phải trước dấu trừ."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-3)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
            ("titleEn", Text("Integers")),
        ]),
        Object(&[
            ("id", Text("phan-so")),
            ("title", Text("Phân số âm và hỗn số")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("phan-am")),
                    ("title", Text("Phân số âm")),
                    ("summary", Text("Phân số âm là số đối của một phân số dương. Cộng một phân số âm là trừ trị tuyệt đối của phân số đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\left(-\\frac{1}{2}\\right)+\\frac{3}{4}$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Quy đồng mẫu $4$: $-\\frac{2}{4}+\\frac{3}{4}$.")),
                                    ("why", Text("Mẫu chung của $2$ và $4$ là $4$. Phân số âm giữ dấu trừ ở tử.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng bằng $\\frac{1}{4}$.")),
                                    ("why", Text("Cộng tử $-2+3$ được $1$. Kết quả dương vì trị tuyệt đối của số hạng dương lớn hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $\\frac{1}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-1,2)+Rational(3,4)")), ("expect", Text("Rational(1,4)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $\\frac{2}{5}+\\left(-\\frac{1}{5}\\right)$.")),
                            ("answer", Text("Tổng bằng $\\frac{1}{5}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(2,5)+Rational(-1,5)")), ("expect", Text("Rational(1,5)"))])])),
                            ("why", Text("Cùng mẫu thì cộng tử. Tử $2+(-1)$ bằng $1$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $\\left(-\\frac{3}{4}\\right)\\cdot\\frac{2}{3}$.")),
                            ("answer", Text("Tích bằng $-\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-3,4)*Rational(2,3)")), ("expect", Text("Rational(-1,2)"))])])),
                            ("why", Text("Một phân số âm nhân với một phân số dương cho tích âm. Rút gọn được âm một phần hai.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số đối của $-\\frac{5}{6}$ bằng bao nhiêu?")),
                            ("answer", Text("Số đối bằng $\\frac{5}{6}$.")),
                            ("checks", List(&[Object(&[("expr", Text("-Rational(-5,6)")), ("expect", Text("Rational(5,6)"))])])),
                            ("why", Text("Số đối của một số âm là số dương có cùng trị tuyệt đối.")),
                        ]),
                    ])),
                    ("titleEn", Text("Negative fractions")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hon-so")),
                    ("title", Text("Hỗn số")),
                    ("summary", Text("Hỗn số gồm phần nguyên và một phân số nhỏ hơn $1$. Hỗn số $n\\frac{a}{b}$ bằng $n+\\frac{a}{b}$, với $b\\neq 0$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Viết hỗn số $2\\frac{1}{3}$ thành phân số.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Phần nguyên $2$ bằng $\\frac{6}{3}$.")),
                                    ("why", Text("Đổi phần nguyên về phân số cùng mẫu với phần phân số.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Cộng $\\frac{6}{3}+\\frac{1}{3}=\\frac{7}{3}$.")),
                                    ("why", Text("Hỗn số là tổng của phần nguyên và phần phân số. Tử $6+1$ bằng $7$.")),
                                ]),
                            ])),
                            ("ket", Text("Hỗn số bằng $\\frac{7}{3}$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+Rational(1,3)")), ("expect", Text("Rational(7,3)"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Viết $1\\frac{1}{4}$ thành phân số.")),
                            ("answer", Text("Phân số là $\\frac{5}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("1+Rational(1,4)")), ("expect", Text("Rational(5,4)"))])])),
                            ("why", Text("Một đơn vị là bốn phần tư. Thêm một phần tư được năm phần tư.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Phân số $\\frac{11}{4}$ viết thành hỗn số có phần nguyên nào?")),
                            ("answer", Text("Phần nguyên là $2$, vì $\\frac{11}{4}=2\\frac{3}{4}$.")),
                            ("checks", List(&[Object(&[("expr", Text("11//4")), ("expect", Text("2"))])])),
                            ("why", Text("Chia tử cho mẫu. Thương nguyên là phần nguyên của hỗn số, dư là tử của phần phân số.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $3\\frac{1}{2}+1\\frac{1}{2}$.")),
                            ("answer", Text("Tổng bằng $5$.")),
                            ("checks", List(&[Object(&[("expr", Text("(3+Rational(1,2))+(1+Rational(1,2))")), ("expect", Text("5"))])])),
                            ("why", Text("Cộng phần nguyên với nhau và phần phân số với nhau. Một nửa cộng một nửa thành một đơn vị.")),
                        ]),
                    ])),
                    ("titleEn", Text("Mixed numbers")),
                    ("figure", Text("mixed-number")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Negative fractions and mixed numbers")),
        ]),
        Object(&[
            ("id", Text("thap-phan")),
            ("title", Text("Số thập phân âm và ước lượng")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("thap-phan-am")),
                    ("title", Text("Số thập phân âm")),
                    ("summary", Text("Số thập phân âm nằm bên trái số $0$ trên trục số. Cộng một số thập phân âm là đi về phía âm một đoạn bằng trị tuyệt đối của số đó.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Tính $-1{,}5+2{,}5$.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đổi $-1{,}5=-\\frac{3}{2}$ và $2{,}5=\\frac{5}{2}$.")),
                                    ("why", Text("Trong ví dụ này, cả hai số đều viết được dưới dạng phân số mẫu $2$ bằng cách rút gọn phân số mẫu $10$ cho 5.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Tổng bằng $\\frac{2}{2}=1$.")),
                                    ("why", Text("Cùng mẫu thì cộng tử $-3+5$. Kết quả là số nguyên $1$.")),
                                ]),
                            ])),
                            ("ket", Text("Tổng bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-3,2)+Rational(5,2)")), ("expect", Text("1"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tính $-2{,}5+1$.")),
                            ("answer", Text("Tổng bằng $-1{,}5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-5,2)+1")), ("expect", Text("Rational(-3,2)"))])])),
                            ("why", Text("Từ $-2{,}5$ đi về phía dương một đơn vị thì tới $-1{,}5$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số nào lớn hơn, $-0{,}4$ hay $-0{,}7$?")),
                            ("answer", Text("Số $-0{,}4$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(-4,10)-Rational(-7,10)")), ("expect", Text("Rational(3,10)"))])])),
                            ("why", Text("Trên trục số, $-0{,}4$ nằm bên phải $-0{,}7$. Hiệu dương xác nhận chiều so sánh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tính $|-1{,}5|$.")),
                            ("answer", Text("Trị tuyệt đối bằng $1{,}5$.")),
                            ("checks", List(&[Object(&[("expr", Text("Abs(Rational(-3,2))")), ("expect", Text("Rational(3,2)"))])])),
                            ("why", Text("Trị tuyệt đối của số thập phân âm là số thập phân dương đối với nó.")),
                        ]),
                    ])),
                    ("titleEn", Text("Negative decimals")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("uoc-luong")),
                    ("title", Text("Ước lượng kết quả")),
                    ("summary", Text("Ước lượng một phép tính bằng cách làm tròn từng số tới hàng đang dùng, rồi tính trên các số đã làm tròn. Kết quả ước lượng gần kết quả đúng, và dùng để kiểm tra phép tính.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ước lượng $48+37$ bằng cách làm tròn đến hàng chục.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Làm tròn $48$ thành $50$ và $37$ thành $40$.")),
                                    ("why", Text("Chữ số hàng đơn vị từ $5$ trở lên thì tăng hàng chục. Cả hai số đều được làm tròn lên.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ước lượng bằng $50+40=90$.")),
                                    ("why", Text("Cộng hai số đã làm tròn. Tổng đúng $48+37=85$ nằm gần $90$.")),
                                ]),
                            ])),
                            ("ket", Text("Ước lượng bằng $90$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(48,-1)+round(37,-1)")), ("expect", Text("90"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Làm tròn $46$ và $23$ đến hàng chục, rồi ước lượng tổng.")),
                            ("answer", Text("Ước lượng bằng $50+20=70$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(46,-1)+round(23,-1)")), ("expect", Text("70"))])])),
                            ("why", Text("Số $46$ làm tròn thành $50$, số $23$ làm tròn thành $20$. Cộng hai số tròn chục.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Tổng đúng của $48$ và $37$ bằng bao nhiêu?")),
                            ("answer", Text("Tổng đúng bằng $85$.")),
                            ("checks", List(&[Object(&[("expr", Text("48+37")), ("expect", Text("85"))])])),
                            ("why", Text("Ước lượng $90$ chỉ để đối chiếu. Phép cộng đúng vẫn tính trên hai số ban đầu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ước lượng $62-18$ đến hàng chục.")),
                            ("answer", Text("Ước lượng bằng $60-20=40$.")),
                            ("checks", List(&[Object(&[("expr", Text("round(62,-1)-round(18,-1)")), ("expect", Text("40"))])])),
                            ("why", Text("Làm tròn từng số trước khi trừ. Hiệu của hai số tròn chục là ước lượng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Estimating results")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Negative decimals and estimation")),
        ]),
        Object(&[
            ("id", Text("ti-so-pt")),
            ("title", Text("Tỉ số phần trăm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("ti-so-phan-tram")),
                    ("title", Text("Đổi một tỉ số thành phần trăm")),
                    ("summary", Text("Tỉ số phần trăm của $a$ so với $b$, với $b\\neq 0$, là $\\frac{a}{b}\\cdot 100\\%$. Kết quả cho biết $a$ bằng bao nhiêu phần trăm của $b$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một lớp $60$ bạn có $15$ bạn đạt giải. Tỉ số phần trăm bạn đạt giải bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Tỉ số là $\\frac{15}{60}=\\frac{1}{4}$.")),
                                    ("why", Text("Tử đếm bạn đạt giải, mẫu đếm cả lớp.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Phần trăm bằng $\\frac{1}{4}\\cdot 100\\%=25\\%$.")),
                                    ("why", Text("Nhân tỉ số với $100$ để đổi sang phần trăm.")),
                                ]),
                            ])),
                            ("ket", Text("Tỉ số phần trăm bằng $25\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(15,60)*100")), ("expect", Text("25"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Đổi tỉ số $\\frac{3}{5}$ thành phần trăm.")),
                            ("answer", Text("Tỉ số bằng $60\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)*100")), ("expect", Text("60"))])])),
                            ("why", Text("Nhân phân số với $100$. Ba phần năm là sáu mươi phần trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("So sánh $60\\%$ và $50\\%$. Hiệu bằng bao nhiêu điểm phần trăm?")),
                            ("answer", Text("Hiệu bằng $10$ điểm phần trăm, nên $60\\%$ lớn hơn.")),
                            ("checks", List(&[Object(&[("expr", Text("60-50")), ("expect", Text("10"))])])),
                            ("why", Text("Hai tỉ số đã đổi về cùng cách viết phần trăm thì trừ các số phần trăm.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong $40$ bạn có $8$ bạn chọn môn A. Tỉ số phần trăm bằng bao nhiêu?")),
                            ("answer", Text("Tỉ số bằng $20\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(8,40)*100")), ("expect", Text("20"))])])),
                            ("why", Text("Chia $8$ cho $40$ được $\\frac{1}{5}$, rồi nhân $100$.")),
                        ]),
                    ])),
                    ("titleEn", Text("Writing a ratio as a percentage")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("so-sanh-ti-so")),
                    ("title", Text("So sánh hai tỉ số bằng phần trăm")),
                    ("summary", Text("Muốn so sánh hai tỉ số, đổi cả hai thành phần trăm rồi so sánh hai số phần trăm. Tỉ số nào có phần trăm lớn hơn thì lớn hơn.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("So sánh $\\frac{3}{5}$ và $\\frac{1}{2}$ bằng phần trăm.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Ta có $\\frac{3}{5}=60\\%$ và $\\frac{1}{2}=50\\%$.")),
                                    ("why", Text("Mỗi tỉ số nhân với $100$ cho một số phần trăm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Vì $60>50$, tỉ số $\\frac{3}{5}$ lớn hơn.")),
                                    ("why", Text("Cùng đơn vị phần trăm thì số lớn hơn ứng với tỉ số lớn hơn.")),
                                ]),
                            ])),
                            ("ket", Text("Tỉ số $\\frac{3}{5}$ lớn hơn tỉ số $\\frac{1}{2}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,5)*100-Rational(1,2)*100")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tỉ số $\\frac{1}{4}$ bằng bao nhiêu phần trăm?")),
                            ("answer", Text("Bằng $25\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(1,4)*100")), ("expect", Text("25"))])])),
                            ("why", Text("Một phần tư của $100$ là $25$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong hai tỉ số $\\frac{4}{5}$ và $\\frac{3}{4}$, tỉ số nào lớn hơn?")),
                            ("answer", Text("Tỉ số $\\frac{4}{5}$ lớn hơn, vì $80\\%>75\\%$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(4,5)*100-Rational(3,4)*100")), ("expect", Text("5"))])])),
                            ("why", Text("Đổi cả hai tỉ số ra phần trăm. Hiệu $5$ điểm phần trăm cho biết chiều so sánh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Nếu $25\\%$ của một số bằng $10$, cả số bằng bao nhiêu?")),
                            ("answer", Text("Cả số bằng $40$.")),
                            ("checks", List(&[Object(&[("expr", Text("10/Rational(25,100)")), ("expect", Text("40"))])])),
                            ("why", Text("Biết một phần trăm thì chia cho tỉ số phần trăm đó để tìm cả số.")),
                        ]),
                    ])),
                    ("titleEn", Text("Comparing two ratios using percentages")),
                    ("figure", Undefined),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Percentages")),
        ]),
        Object(&[
            ("id", Text("hinh")),
            ("title", Text("Góc và hình đều")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("so-do-goc")),
                    ("title", Text("Góc và số đo góc")),
                    ("summary", Text("Một góc có đỉnh và hai cạnh. Số đo góc tính bằng độ. Hai góc kề nhau có chung đỉnh và một cạnh, số đo của góc gộp bằng tổng hai số đo.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hai góc kề nhau có số đo $50^\\circ$ và $70^\\circ$. Góc gộp bằng bao nhiêu độ?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cộng hai số đo đã cho.")),
                                    ("why", Text("Góc gộp gồm đúng hai góc kề, không tính trùng cạnh chung.")),
                                ]),
                                Object(&[("claim", Text("Tổng bằng $120^\\circ$.")), ("why", Text("Phép cộng $50+70$ cho số đo của góc lớn."))]),
                            ])),
                            ("ket", Text("Góc gộp bằng $120^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("50+70")), ("expect", Text("120"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hai góc kề bù nhau. Một góc $35^\\circ$. Góc kia bằng bao nhiêu độ?")),
                            ("answer", Text("Góc kia bằng $145^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("180-35")), ("expect", Text("145"))])])),
                            ("why", Text("Hai góc kề bù có tổng số đo $180^\\circ$. Góc còn lại bằng $180^\\circ$ trừ góc đã biết.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Chia góc $90^\\circ$ thành hai góc, trong đó một góc bằng $40^\\circ$. Góc còn lại bằng bao nhiêu độ?")),
                            ("answer", Text("Góc còn lại bằng $50^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("90-40")), ("expect", Text("50"))])])),
                            ("why", Text("Tổng hai góc thành phần bằng số đo góc ban đầu. Trừ góc $40^\\circ$ khỏi góc vuông.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Ba góc kề nhau $20^\\circ$, $30^\\circ$ và $40^\\circ$ gộp lại bằng bao nhiêu độ?")),
                            ("answer", Text("Góc gộp bằng $90^\\circ$.")),
                            ("checks", List(&[Object(&[("expr", Text("20+30+40")), ("expect", Text("90"))])])),
                            ("why", Text("Cộng lần lượt ba số đo. Tổng này đúng bằng một góc vuông.")),
                        ]),
                    ])),
                    ("titleEn", Text("Angles and measuring angles")),
                    ("figure", Text("angle")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hinh-deu")),
                    ("title", Text("Hình đều và trục đối xứng")),
                    ("summary", Text("Hình đều có các cạnh bằng nhau và các góc bằng nhau. Trục đối xứng chia hình thành hai phần trùng nhau khi gấp. Hình vuông có $4$ trục đối xứng. Tam giác đều có $3$ trục đối xứng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Hình vuông cạnh $5$ có chu vi bao nhiêu, và có mấy trục đối xứng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Chu vi bằng $4\\cdot 5=20$.")),
                                    ("why", Text("Hình vuông có bốn cạnh bằng nhau. Chu vi là tổng độ dài bốn cạnh.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Hình vuông có $4$ trục đối xứng.")),
                                    ("why", Text("Hai trục đi qua trung điểm các cạnh đối, hai trục đi theo hai đường chéo.")),
                                ]),
                            ])),
                            ("ket", Text("Chu vi bằng $20$ và có $4$ trục đối xứng.")),
                            ("checks", List(&[Object(&[("expr", Text("4*5")), ("expect", Text("20"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Tam giác đều cạnh $6$ có chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $18$.")),
                            ("checks", List(&[Object(&[("expr", Text("3*6")), ("expect", Text("18"))])])),
                            ("why", Text("Ba cạnh của tam giác đều bằng nhau. Nhân độ dài một cạnh với $3$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình đều $6$ cạnh, mỗi cạnh dài $4$. Chu vi bằng bao nhiêu?")),
                            ("answer", Text("Chu vi bằng $24$.")),
                            ("checks", List(&[Object(&[("expr", Text("6*4")), ("expect", Text("24"))])])),
                            ("why", Text("Hình đều có mọi cạnh bằng nhau. Chu vi bằng số cạnh nhân độ dài một cạnh.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình vuông có $4$ trục đối xứng, tam giác đều có $3$ trục. Hiệu số trục bằng bao nhiêu?")),
                            ("answer", Text("Hiệu bằng $1$ trục.")),
                            ("checks", List(&[Object(&[("expr", Text("4-3")), ("expect", Text("1"))])])),
                            ("why", Text("Lấy số trục của hình vuông trừ số trục của tam giác đều.")),
                        ]),
                    ])),
                    ("titleEn", Text("Regular shapes and lines of symmetry")),
                    ("figure", Text("rect")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("diem-duong")),
                    ("title", Text("Điểm, đường thẳng, tia và đoạn thẳng")),
                    ("summary", Text("Điểm không có kích thước. Qua hai điểm phân biệt có đúng một đường thẳng. Tia có một gốc và đi về một phía. Đoạn thẳng có hai đầu mút.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Ba điểm không thẳng hàng xác định bao nhiêu đoạn thẳng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Mỗi cặp điểm cho một đoạn thẳng.")),
                                    ("why", Text("Hai điểm phân biệt xác định đúng một đoạn nối chúng.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ba điểm cho $3$ đoạn.")),
                                    ("why", Text("Số cặp chọn từ ba điểm bằng $3$. Ba đoạn này là ba cạnh của một tam giác.")),
                                ]),
                            ])),
                            ("ket", Text("Ba điểm xác định $3$ đoạn thẳng.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(3,2)")), ("expect", Text("3"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Bốn điểm, không có ba điểm nào thẳng hàng, xác định bao nhiêu đoạn thẳng?")),
                            ("answer", Text("Có $6$ đoạn thẳng.")),
                            ("checks", List(&[Object(&[("expr", Text("binomial(4,2)")), ("expect", Text("6"))])])),
                            ("why", Text("Mỗi cặp điểm cho một đoạn. Số cặp chọn từ bốn điểm bằng $6$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Đoạn $AB$ dài $9$ xentimét, điểm $M$ nằm giữa và $AM=4$ xentimét. Đoạn $MB$ dài bao nhiêu?")),
                            ("answer", Text("Đoạn $MB$ dài $5$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("9-4")), ("expect", Text("5"))])])),
                            ("why", Text("Điểm nằm giữa hai đầu mút thì cả đoạn bằng tổng hai đoạn nhỏ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một tia có một gốc. Hai tia khác gốc có tất cả bao nhiêu gốc?")),
                            ("answer", Text("Có $2$ gốc.")),
                            ("checks", List(&[Object(&[("expr", Text("1+1")), ("expect", Text("2"))])])),
                            ("why", Text("Mỗi tia có đúng một gốc. Hai tia khác gốc thì có hai gốc.")),
                        ]),
                    ])),
                    ("titleEn", Text("Points, lines, rays and line segments")),
                    ("figure", Text("segment")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("hinh-hop-6")),
                    ("title", Text("Hình hộp chữ nhật và hình lập phương")),
                    ("summary", Text("Hình hộp chữ nhật và hình lập phương đều có $6$ mặt, $12$ cạnh và $8$ đỉnh. Mọi mặt của hình lập phương là hình vuông bằng nhau nên diện tích toàn phần bằng $6a^2$ với cạnh $a$.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Một hình lập phương có cạnh $3$ xentimét. Tính diện tích một mặt và diện tích toàn phần.")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Diện tích một mặt vuông là $3^2=9$ xentimét vuông.")),
                                    ("why", Text("Mỗi mặt của hình lập phương là hình vuông cạnh $3$ xentimét.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Diện tích toàn phần là $6\\cdot 9=54$ xentimét vuông.")),
                                    ("why", Text("Hình lập phương có sáu mặt vuông bằng nhau nên nhân diện tích một mặt với $6$.")),
                                ]),
                            ])),
                            ("ket", Text("Diện tích một mặt bằng $9$ xentimét vuông và diện tích toàn phần bằng $54$ xentimét vuông.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("3**2")), ("expect", Text("9"))]),
                                Object(&[("expr", Text("6*3**2")), ("expect", Text("54"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Hình lập phương cạnh $4$ xentimét có diện tích toàn phần bằng bao nhiêu?")),
                            ("answer", Text("Diện tích toàn phần bằng $96$ xentimét vuông.")),
                            ("checks", List(&[Object(&[("expr", Text("6*4**2")), ("expect", Text("96"))])])),
                            ("why", Text("Sáu mặt đều là hình vuông cạnh $4$, nên diện tích toàn phần là $6\\cdot 16$.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Một hình hộp chữ nhật có $6$ mặt và $8$ đỉnh. Tổng số mặt và số đỉnh bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $14$.")),
                            ("checks", List(&[Object(&[("expr", Text("6+8")), ("expect", Text("14"))])])),
                            ("why", Text("Cộng số mặt và số đỉnh của hình hộp chữ nhật.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Hình lập phương có tổng độ dài $12$ cạnh bằng $36$ xentimét. Mỗi cạnh dài bao nhiêu?")),
                            ("answer", Text("Mỗi cạnh dài $3$ xentimét.")),
                            ("checks", List(&[Object(&[("expr", Text("36/12")), ("expect", Text("3"))])])),
                            ("why", Text("Mười hai cạnh của hình lập phương bằng nhau nên chia tổng độ dài cho $12$.")),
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
            ])),
            ("titleEn", Text("Angles and regular shapes")),
        ]),
        Object(&[
            ("id", Text("tk-xs-6")),
            ("title", Text("Thống kê và xác suất thực nghiệm")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("thu-thap")),
                    ("title", Text("Thu thập dữ liệu")),
                    ("summary", Text("Số liệu giả định. Thu thập là ghi lại từng giá trị đã quan sát. Cỡ mẫu là số giá trị đã ghi. Tổng các lần đếm bằng cỡ mẫu.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Một nhóm ghi $4$ lần giá trị A, $3$ lần giá trị B và $3$ lần giá trị C. Cỡ mẫu bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Cộng các lần đã ghi: $4+3+3$.")),
                                    ("why", Text("Mỗi lần quan sát được tính một lần, không bỏ nhóm nào.")),
                                ]),
                                Object(&[("claim", Text("Cỡ mẫu bằng $10$.")), ("why", Text("Tổng các lần đếm là số giá trị trong mẫu."))]),
                            ])),
                            ("ket", Text("Cỡ mẫu bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("4+3+3")), ("expect", Text("10"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Ba nhóm được đếm $2$, $5$ và $1$ lần. Cỡ mẫu bằng bao nhiêu?")),
                            ("answer", Text("Cỡ mẫu bằng $8$.")),
                            ("checks", List(&[Object(&[("expr", Text("2+5+1")), ("expect", Text("8"))])])),
                            ("why", Text("Cộng đủ ba lần đếm. Kết quả là số quan sát đã thu.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Mẫu $12$ giá trị, đã ghi $7$ giá trị loại một. Còn bao nhiêu giá trị loại khác?")),
                            ("answer", Text("Còn $5$ giá trị.")),
                            ("checks", List(&[Object(&[("expr", Text("12-7")), ("expect", Text("5"))])])),
                            ("why", Text("Phần còn lại bằng cỡ mẫu trừ số đã đếm ở loại một.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Hai người cùng đếm một mẫu và cùng ra $9$. Hiệu hai lần đếm bằng bao nhiêu?")),
                            ("answer", Text("Hiệu bằng $0$, hai lần đếm khớp nhau.")),
                            ("checks", List(&[Object(&[("expr", Text("9-9")), ("expect", Text("0"))])])),
                            ("why", Text("Hai lần thu thập cùng một mẫu cho cùng một số thì hiệu bằng không.")),
                        ]),
                    ])),
                    ("titleEn", Text("Collecting data")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("bieu-dien-6")),
                    ("title", Text("Biểu diễn dữ liệu")),
                    ("summary", Text("Số liệu giả định. Biểu đồ cột dùng độ cao để biểu diễn số lần. Cột cao nhất là giá trị gặp nhiều nhất. Tổng độ cao các cột bằng cỡ mẫu khi mỗi đơn vị là một lần.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Ba cột có tần số lần lượt là $2$, $6$ và $4$. Cột nào biểu diễn giá trị xuất hiện nhiều nhất? Cỡ mẫu bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[("claim", Text("Cột cao nhất là cột $6$.")), ("why", Text("So sánh ba độ cao. Số $6$ lớn hơn $2$ và $4$."))]),
                                Object(&[("claim", Text("Cỡ mẫu bằng $2+6+4=12$.")), ("why", Text("Cộng các lần được biểu diễn. Không bỏ một cột."))]),
                            ])),
                            ("ket", Text("Giá trị của cột $6$ gặp nhiều nhất. Cỡ mẫu bằng $12$.")),
                            ("checks", List(&[
                                Object(&[("expr", Text("Max(2,6,4)")), ("expect", Text("6"))]),
                                Object(&[("expr", Text("2+6+4")), ("expect", Text("12"))]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Cột $8$ cao hơn cột $3$ bao nhiêu đơn vị?")),
                            ("answer", Text("Cao hơn $5$ đơn vị.")),
                            ("checks", List(&[Object(&[("expr", Text("8-3")), ("expect", Text("5"))])])),
                            ("why", Text("Hiệu hai độ cao là phần chênh trên biểu đồ.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Ba cột $1$, $1$ và $5$. Có một cột cao nhất duy nhất không?")),
                            ("answer", Text("Có. Cột $5$ là cột cao nhất duy nhất.")),
                            ("checks", List(&[Object(&[("expr", Text("Max(1,1,5)")), ("expect", Text("5"))])])),
                            ("why", Text("Hai cột cùng cao $1$, cột còn lại cao hơn nên là cột cao nhất duy nhất.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Các cột $3$, $3$ và $4$ có tổng bằng bao nhiêu?")),
                            ("answer", Text("Tổng bằng $10$.")),
                            ("checks", List(&[Object(&[("expr", Text("3+3+4")), ("expect", Text("10"))])])),
                            ("why", Text("Cộng các số đọc trên biểu đồ. Hai cột cùng độ cao đều được cộng.")),
                        ]),
                    ])),
                    ("titleEn", Text("Representing data")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
                Object(&[
                    ("id", Text("xs-thuc-nghiem")),
                    ("title", Text("Xác suất thực nghiệm")),
                    ("summary", Text("Số liệu giả định. Xác suất thực nghiệm của một việc bằng số lần việc đó xảy ra chia cho số lần thử. Số này thay đổi khi mẫu thử còn nhỏ, và được dùng như ước lượng.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Gieo một đồng xu $20$ lần và được $9$ lần mặt ngửa. Xác suất thực nghiệm của mặt ngửa bằng bao nhiêu?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Số lần thuận là $9$, số lần thử là $20$.")),
                                    ("why", Text("Tử của ước lượng là số lần quan sát được việc. Mẫu số là cỡ của thí nghiệm.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Xác suất thực nghiệm bằng $\\frac{9}{20}$.")),
                                    ("why", Text("Chia số lần thuận cho số lần thử. Chưa rút gọn được nữa.")),
                                ]),
                            ])),
                            ("ket", Text("Xác suất thực nghiệm bằng $\\frac{9}{20}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(9,20)")), ("expect", Text("9/20"))])])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Thử $10$ lần, việc xảy ra $3$ lần. Xác suất thực nghiệm bằng bao nhiêu?")),
                            ("answer", Text("Bằng $\\frac{3}{10}$.")),
                            ("checks", List(&[Object(&[("expr", Text("Rational(3,10)")), ("expect", Text("3/10"))])])),
                            ("why", Text("Chia số lần xảy ra cho số lần thử.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Thử $20$ lần, mặt ngửa $9$ lần. Mặt sấp xảy ra bao nhiêu lần nếu mỗi lần ra đúng một mặt?")),
                            ("answer", Text("Mặt sấp xảy ra $11$ lần.")),
                            ("checks", List(&[Object(&[("expr", Text("20-9")), ("expect", Text("11"))])])),
                            ("why", Text("Mỗi lần thử ra đúng một mặt. Phần còn lại là mặt sấp.")),
                        ]),
                        Object(&[
                            ("prompt", Text("Số liệu giả định. Thử $5$ lần và cả $5$ lần đều thuận. Xác suất thực nghiệm bằng bao nhiêu?")),
                            ("answer", Text("Bằng $1$.")),
                            ("checks", List(&[Object(&[("expr", Text("5/5")), ("expect", Text("1"))])])),
                            ("why", Text("Mọi lần thử đều thuận thì ước lượng bằng một. Mẫu lớn hơn có thể cho số khác.")),
                        ]),
                    ])),
                    ("titleEn", Text("Experimental probability")),
                    ("figure", Text("bar")),
                    ("topicId", Undefined),
                    ("whyTrue", Undefined),
                    ("pitfalls", Undefined),
                    ("dataNote", Undefined),
                    ("widget", Undefined),
                ]),
            ])),
            ("titleEn", Text("Statistics and experimental probability")),
        ]),
        Object(&[
            ("id", Text("kinh-te-6")),
            ("title", Text("Toán và kinh tế trong đời sống")),
            ("titleEn", Text("Everyday maths and economics")),
            ("lessons", List(&[
                Object(&[
                    ("id", Text("don-gia")),
                    ("title", Text("So sánh giá theo khối lượng")),
                    ("titleEn", Text("Comparing unit prices")),
                    ("summary", Text("Để so hai gói cùng chất lượng, quy giá về cùng một khối lượng. Giá mỗi ki-lô-gam bằng giá gói chia cho số ki-lô-gam dương.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Gói A giá 48 nghìn đồng nặng 2 kg. Gói B giá 63 nghìn đồng nặng 3 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Đơn giá A và B lần lượt là 24 và 21 nghìn đồng mỗi kg.")),
                                    ("why", Text("Nhân đơn giá với khối lượng ban đầu sẽ thu lại giá gói.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $48\\div 2-63\\div 3=3$.")),
                                    ("why", Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là 3 nghìn đồng mỗi kg.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("48/2-63/3")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Gói A giá 30 nghìn đồng nặng 2 kg. Gói B giá 42 nghìn đồng nặng 3 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 1 nghìn đồng mỗi kg.")),
                            ("why", Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $30\\div 2-42\\div 3=1$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("30/2-42/3")),
                                    ("expect", Text("1")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(1)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Gói A giá 84 nghìn đồng nặng 3 kg. Gói B giá 125 nghìn đồng nặng 5 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 3 nghìn đồng mỗi kg.")),
                            ("why", Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $84\\div 3-125\\div 5=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("84/3-125/5")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Gói A giá 135 nghìn đồng nặng 6 kg. Gói B giá 78 nghìn đồng nặng 4 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 3 nghìn đồng mỗi kg.")),
                            ("why", Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $135\\div 6-78\\div 4=3$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("135/6-78/4")),
                                    ("expect", Text("3")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(3)),
                            ])),
                        ]),
                    ])),
                ]),
                Object(&[
                    ("id", Text("so-du-quy")),
                    ("title", Text("Số nguyên và thay đổi số dư")),
                    ("titleEn", Text("Integers and balance changes")),
                    ("summary", Text("Ghi thu là số dương và chi là số âm. Thay đổi ròng bằng tổng có dấu của các khoản này.")),
                    ("dataNote", Text("Số liệu giả định.")),
                    ("examples", List(&[
                        Object(&[
                            ("prompt", Text("Trong ngày quỹ thu 35 nghìn đồng và chi 50 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?")),
                            ("steps", List(&[
                                Object(&[
                                    ("claim", Text("Khoản chi được ghi là −50 nghìn đồng.")),
                                    ("why", Text("Một khoản chi làm số dư giảm đúng bằng số tiền đã chi.")),
                                ]),
                                Object(&[
                                    ("claim", Text("Ta tính được $35-50=-15$.")),
                                    ("why", Text("Lấy tổng thu trừ tổng chi trong ngày.")),
                                ]),
                            ])),
                            ("ket", Text("Kết quả là -15 nghìn đồng.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("35-50")),
                                    ("expect", Text("-15")),
                                ]),
                            ])),
                        ]),
                    ])),
                    ("drills", List(&[
                        Object(&[
                            ("prompt", Text("Trong ngày quỹ thu 80 nghìn đồng và chi 30 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 50 nghìn đồng.")),
                            ("why", Text("Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $80-30=50$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("80-30")),
                                    ("expect", Text("50")),
                                ]),
                            ])),
                            ("stars", Int(1)),
                            ("hints", List(&[
                                Text("Lấy tổng thu trừ tổng chi trong ngày."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(50)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong ngày quỹ thu 45 nghìn đồng và chi 45 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là 0 nghìn đồng.")),
                            ("why", Text("Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $45-45=0$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("45-45")),
                                    ("expect", Text("0")),
                                ]),
                            ])),
                            ("stars", Int(2)),
                            ("hints", List(&[
                                Text("Lấy tổng thu trừ tổng chi trong ngày."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(0)),
                            ])),
                        ]),
                        Object(&[
                            ("prompt", Text("Trong ngày quỹ thu 67 nghìn đồng và chi 105 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?")),
                            ("answer", Text("Kết quả là -38 nghìn đồng.")),
                            ("why", Text("Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $67-105=-38$.")),
                            ("checks", List(&[
                                Object(&[
                                    ("expr", Text("67-105")),
                                    ("expect", Text("-38")),
                                ]),
                            ])),
                            ("stars", Int(3)),
                            ("hints", List(&[
                                Text("Lấy tổng thu trừ tổng chi trong ngày."),
                            ])),
                            ("ask", Object(&[
                                ("kind", Text("number")),
                                ("value", Int(-38)),
                            ])),
                        ]),
                    ])),
                ]),
            ])),
        ]),
    ])),
]);
